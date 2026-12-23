'use strict';
// 엑셀(.xlsx)·CSV 첫 시트를 표(문자열 2차원 배열)로 읽는다. 브라우저 안에서만 처리하고 어디에도 보내지 않는다.
// .xlsx는 zip 안의 XML이므로 DecompressionStream으로 풀어 첫 시트와 공유 문자열만 읽는다.
window.readSheet=(()=>{
  const u16=(b,o)=>b[o]|b[o+1]<<8, u32=(b,o)=>(b[o]|b[o+1]<<8|b[o+2]<<16|b[o+3]<<24)>>>0;
  function entries(b){
    let end=-1;
    for(let i=b.length-22;i>=Math.max(0,b.length-65557);i--)if(u32(b,i)===0x06054b50){end=i;break;}
    if(end<0)throw Error('엑셀 파일을 읽지 못했습니다. .xlsx로 저장한 파일인지 확인하세요.');
    const map=new Map();let p=u32(b,end+16);
    for(let n=u16(b,end+10);n>0;n--){
      if(u32(b,p)!==0x02014b50)break;
      const nameLen=u16(b,p+28),name=new TextDecoder().decode(b.subarray(p+46,p+46+nameLen));
      map.set(name,{method:u16(b,p+10),size:u32(b,p+20),local:u32(b,p+42)});
      p+=46+nameLen+u16(b,p+30)+u16(b,p+32);
    }
    return map;
  }
  async function read(b,map,name){
    const e=map.get(name);if(!e)return null;
    const start=e.local+30+u16(b,e.local+26)+u16(b,e.local+28),data=b.subarray(start,start+e.size);
    if(e.method===0)return new TextDecoder().decode(data);
    if(e.method!==8)throw Error('지원하지 않는 엑셀 압축 방식입니다.');
    return new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text();
  }
  const xml=t=>new DOMParser().parseFromString(t,'application/xml');
  const col=ref=>{let n=0;for(const c of ref.replace(/[0-9]/g,''))n=n*26+c.charCodeAt(0)-64;return n-1;};
  const text=node=>[...node.getElementsByTagName('t')].map(t=>t.textContent).join('');
  async function xlsx(file){
    const b=new Uint8Array(await file.arrayBuffer()),map=entries(b);
    const book=xml(await read(b,map,'xl/workbook.xml')||'<x/>');
    const first=book.getElementsByTagName('sheet')[0];
    let target='xl/worksheets/sheet1.xml';
    if(first){
      const id=first.getAttribute('r:id')||first.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships','id');
      const rels=xml(await read(b,map,'xl/_rels/workbook.xml.rels')||'<x/>');
      const rel=[...rels.getElementsByTagName('Relationship')].find(r=>r.getAttribute('Id')===id);
      if(rel){const t=rel.getAttribute('Target');target=t.startsWith('/')?t.slice(1):'xl/'+t.replace(/^\.\//,'');}
    }
    const sheet=await read(b,map,target);
    if(!sheet)throw Error('엑셀 첫 시트를 찾지 못했습니다.');
    const shared=[...xml(await read(b,map,'xl/sharedStrings.xml')||'<x/>').getElementsByTagName('si')].map(text);
    const rows=[];
    for(const row of xml(sheet).getElementsByTagName('row')){
      const cells=[];
      for(const c of row.getElementsByTagName('c')){
        const type=c.getAttribute('t'),v=c.getElementsByTagName('v')[0]?.textContent??'';
        const value=type==='s'?shared[Number(v)]??'':type==='inlineStr'?text(c):v;
        cells[c.getAttribute('r')?col(c.getAttribute('r')):cells.length]=String(value).trim();
      }
      rows.push(Array.from(cells,v=>v??''));
    }
    return rows;
  }
  async function csv(file){
    const bytes=await file.arrayBuffer();
    let t=new TextDecoder('utf-8').decode(bytes);
    if(t.includes('\uFFFD'))t=new TextDecoder('euc-kr').decode(bytes);  // 엑셀 한글 CSV 기본 인코딩
    const rows=[];let row=[],cell='',quoted=false;
    for(let i=0;i<t.length;i++){
      const ch=t[i];
      if(quoted){if(ch==='"'){if(t[i+1]==='"'){cell+='"';i++;}else quoted=false;}else cell+=ch;}
      else if(ch==='"')quoted=true;
      else if(ch===','||ch==='\t'){row.push(cell.trim());cell='';}
      else if(ch==='\n'||ch==='\r'){if(ch==='\r'&&t[i+1]==='\n')i++;row.push(cell.trim());rows.push(row);row=[];cell='';}
      else cell+=ch;
    }
    if(cell||row.length){row.push(cell.trim());rows.push(row);}
    return rows.map(r=>r.map(v=>v.replace(/^\uFEFF/,'')));
  }
  return async file=>{
    const name=file.name.toLowerCase();
    if(file.size>5000000)throw Error('5MB 이하 파일을 선택하세요.');
    if(/\.(csv|txt)$/.test(name))return csv(file);
    if(/\.xlsx$/.test(name))return xlsx(file);
    throw Error('엑셀(.xlsx) 또는 CSV 파일을 선택하세요. 오래된 .xls 파일은 엑셀에서 "다른 이름으로 저장 → .xlsx"로 바꿔 주세요.');
  };
})();

// 표에서 이름·전화번호 열을 찾는다. 머리글(이름/성명, 휴대폰/전화/연락처/뒷자리)이 있으면 그 열을 쓰고,
// 없으면 이름처럼 보이는 열과 숫자 4자리 이상인 열을 고른다. 보호자·부모 번호 열은 건너뛰고,
// 학생 번호 열을 확실히 고를 수 없으면(전화번호 열이 여럿) 추측하지 않고 머리글을 고쳐 달라고 안내한다.
(()=>{
  const isName=v=>/^[가-힣]{2,6}$/.test(v.replace(/\s/g,''))||/^[A-Za-z][A-Za-z .'-]{1,40}$/.test(v);
  const digits=v=>String(v).replace(/\D/g,'');
  const nameHead=v=>/^(학생\s*)?(이름|성명)$|학생명/.test(v);
  const tailHead=v=>/[뒷끝]\s*(번호\s*)?(자리|4|네)/.test(v);
  const phoneHead=v=>tailHead(v)||/휴대|핸드폰|전화|연락처|phone|mobile/i.test(v);
  // 뒷자리 열이 숫자 서식이면 엑셀이 앞의 0을 지운다(0012 → 12). 네 자리로 채운다.
  const tailIn=(v,head)=>{const d=digits(v||'');return d.length>=4?d.slice(-4):d&&tailHead(head)?d.padStart(4,'0'):'';};
  const family=v=>/부모|보호자|어머니|아버지|엄마|아빠|모친|부친|가족|가정|자택|집\s*전화|긴급|비상|parent|guardian|mother|father|[(（\s]?[부모][)）]|^\s*[부모]\s*(연락처|휴대|핸드폰|전화)/i.test(v);
  const own=v=>/학생|본인|student/i.test(v);
  const classHead=v=>/^(현재\s*|수강\s*|소속\s*)?(반|클래스|class)\s*(명|이름|name)?$/i.test(v.trim());
  const ask='학생 번호 열의 첫 줄을 "학생 휴대폰"처럼 바꾸거나 다른 번호 열을 지운 뒤 다시 선택하세요.';
  // needPhone: 전화번호 열이 꼭 있어야 하는지(명단 등록은 없어도 된다)
  function columns(rows,needPhone){
    let head=-1,nameCol=-1,phoneCol=-1,column='',titled=-1;
    for(let r=0;r<Math.min(rows.length,10)&&head<0;r++){
      const n=rows[r].findIndex(nameHead);
      if(n<0)continue;
      if(titled<0)titled=r;
      const found=rows[r].map((v,c)=>[v,c]).filter(([v,c])=>c!==n&&phoneHead(v)&&!family(v));
      if(!found.length)continue;
      const mine=found.filter(([v])=>own(v)),pick=mine.length===1?mine:found.length===1?found:null;
      if(!pick)throw Error('전화번호 열이 여러 개입니다('+found.map(([v])=>v).join(', ')+'). '+ask);
      head=r;nameCol=n;phoneCol=pick[0][1];column='"'+pick[0][0]+'" 열';
    }
    if(head<0&&titled>=0){
      if(needPhone)throw Error('학생 본인 전화번호 열을 찾지 못했습니다(보호자·부모 번호 열은 쓰지 않습니다). 첫 줄에 "학생 휴대폰" 머리글을 넣어 주세요.');
      head=titled;nameCol=rows[head].findIndex(nameHead);
    }
    if(head<0){
      const width=Math.max(0,...rows.map(r=>r.length)),score=f=>Array.from({length:width},(_,c)=>rows.filter(r=>f(r[c]||'')).length);
      const names=score(isName),phones=score(v=>digits(v).length>=4&&digits(v).length<=13&&!isName(v));
      for(let c=0;c<width;c++)if(rows.slice(0,10).some(r=>family(r[c]||'')))phones[c]=-1;  // 보호자 번호로 보이는 열은 제외
      nameCol=names.indexOf(Math.max(...names));
      phones[nameCol]=-1;const best=Math.max(...phones);phoneCol=phones.indexOf(best);
      if(!names[nameCol]||needPhone&&best<=0)throw Error(needPhone?'이름 열과 전화번호 열을 찾지 못했습니다. 첫 줄에 "이름", "학생 휴대폰" 머리글을 넣어 주세요.':'이름 열을 찾지 못했습니다. 첫 줄에 "이름", "학생 휴대폰", "반" 머리글을 넣어 주세요.');
      if(best>0&&phones.filter(n=>n>=best/2).length>1)throw Error('머리글이 없고 번호처럼 보이는 열이 여러 개라 학생 번호를 고를 수 없습니다. 첫 줄에 "이름", "학생 휴대폰" 머리글을 넣어 주세요.');
      if(best>0)column=(phoneCol+1)+'번째 열(머리글 없음)';else phoneCol=-1;
    }
    return {head,nameCol,phoneCol,column};
  }
  // 입실 확인용: '이름 뒷4자리' 줄
  window.tailLines=rows=>{
    const {head,nameCol,phoneCol,column}=columns(rows,true),lines=[],skipped=[];
    for(const r of rows.slice(head+1)){
      const name=(r[nameCol]||'').trim(),tail=tailIn(r[phoneCol],head<0?'':rows[head][phoneCol]);
      if(!name&&!tail)continue;
      if(name&&tail)lines.push(name+' '+tail);else skipped.push(name||'(이름 없음)');
    }
    return {lines,skipped,column};
  };
  // 명단 등록용: [{name,tail,classroom}]. 반 열이 없으면 classroom은 비워 두고 화면에서 고른 반을 쓴다.
  window.rosterRows=rows=>{
    const {head,nameCol,phoneCol,column}=columns(rows,false),classCol=head>=0?rows[head].findIndex((v,c)=>c!==nameCol&&classHead(v||'')):-1,list=[];
    for(const r of rows.slice(head+1)){
      const name=(r[nameCol]||'').trim(),classroom=classCol<0?'':(r[classCol]||'').trim();
      if(!name)continue;
      list.push({name,tail:phoneCol<0?'':tailIn(r[phoneCol],head<0?'':rows[head][phoneCol]),classroom});
    }
    return {list,column,classColumn:classCol<0?'':rows[head][classCol]};
  };
  // 붙여넣기: 한 줄에 '이름 전화번호 반'(탭·쉼표·공백). 숫자가 4자리 이상인 칸이 번호, 그 앞이 이름, 뒤가 반이다. 맨 앞의 순번은 뺀다.
  // 엑셀 표를 머리글까지 복사했으면 파일과 같은 방식으로 열을 찾는다(보호자 번호 열을 쓰지 않도록).
  window.rosterText=text=>{
    const lines=text.split(/\r?\n/).filter(l=>l.trim()),table=lines.map(l=>l.split('\t').map(v=>v.trim()));
    if(table[0]?.length>1&&table[0].some(nameHead))return window.rosterRows(table).list;
    const number=v=>/^[0-9+() .-]+$/.test(v)&&!!digits(v);
    return lines.map(line=>{
      const cells=(/[\t,]/.test(line)?line.split(/[\t,]/):line.trim().split(/\s+/)).map(v=>v.trim()).filter(Boolean),tidy=/[\t,]/.test(line);
      if(cells.some(nameHead)&&!cells.some(number))return null;  // 머리글 줄
      if(cells.length>1&&/^\d{1,3}[.)]?$/.test(cells[0])&&!number(cells[1]))cells.shift();
      for(let at=0;at<cells.length;at++){
        if(!number(cells[at]))continue;
        // '000 0000 0000'처럼 띄어 쓴 번호는 이어 붙여 전화번호 길이(10~12자리)가 될 때만 하나로 본다(번호 조각이 이름이나 반에 들어가지 않게).
        let end=at,all='';
        if(digits(cells[at]).length!==4)for(let n=at,joined='';n<cells.length&&number(cells[n])&&joined.length<12;n++){joined+=digits(cells[n]);if(joined.length>=10&&joined.length<=12){end=n;all=joined;break;}}
        if(!all&&digits(cells[at]).length>=4)all=digits(cells[at]);
        if(!all)continue;
        const rest=cells.slice(end+1),name=at?cells.slice(0,at).join(' '):rest.shift()||'';  // 번호가 맨 앞이면 다음 칸이 이름
        return {name,tail:all.slice(-4),classroom:rest.join(' ')};
      }
      return tidy?{name:cells[0]||'',tail:'',classroom:cells.slice(1).join(' ')}:{name:cells.join(' '),tail:'',classroom:''};
    }).filter(Boolean);
  };
})();
