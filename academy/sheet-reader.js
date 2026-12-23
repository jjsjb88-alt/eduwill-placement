'use strict';
// 엑셀(.xlsx)·CSV 한 시트(따로 고르지 않으면 숨기지 않은 첫 시트)를 표(문자열 2차원 배열)로 읽는다. 브라우저 안에서만 처리하고 어디에도 보내지 않는다.
// .xlsx는 zip 안의 XML이므로 DecompressionStream으로 풀어 고른 시트와 공유 문자열만 읽는다.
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
  // 통합 문서의 표 시트들: [{name, hidden, target}]
  async function book(file){
    const b=new Uint8Array(await file.arrayBuffer()),map=entries(b);
    const rels=[...xml(await read(b,map,'xl/_rels/workbook.xml.rels')||'<x/>').getElementsByTagName('Relationship')];
    const sheets=[...xml(await read(b,map,'xl/workbook.xml')||'<x/>').getElementsByTagName('sheet')].map(el=>{
      const id=el.getAttribute('r:id')||el.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships','id');
      const t=rels.find(r=>r.getAttribute('Id')===id)?.getAttribute('Target')||'';
      return {name:el.getAttribute('name')||'',hidden:/hidden/i.test(el.getAttribute('state')||''),target:!t?'':t.startsWith('/')?t.slice(1):'xl/'+t.replace(/^\.\//,'')};
    }).filter(s=>!/chartsheets\//.test(s.target));
    return {b,map,sheets};
  }
  async function xlsx(file,name){
    const {b,map,sheets}=await book(file),pick=name?sheets.find(s=>s.name===name):sheets.find(s=>!s.hidden)||sheets[0];
    if(name&&!pick)throw Error('고른 시트를 찾지 못했습니다. 파일을 다시 선택하세요.');
    const sheet=await read(b,map,pick?.target||'xl/worksheets/sheet1.xml');
    if(!sheet)throw Error('엑셀 시트를 찾지 못했습니다.');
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
  const readSheet=async(file,sheet)=>{
    const name=file.name.toLowerCase();
    if(file.size>5000000)throw Error('5MB 이하 파일을 선택하세요.');
    if(/\.(csv|txt)$/.test(name))return csv(file);
    if(/\.xlsx$/.test(name))return xlsx(file,sheet);
    throw Error('엑셀(.xlsx) 또는 CSV 파일을 선택하세요. 오래된 .xls 파일은 엑셀에서 "다른 이름으로 저장 → .xlsx"로 바꿔 주세요.');
  };
  // 고를 수 있는 시트 이름(숨긴 시트 제외). 엑셀이 아니면 없음
  readSheet.sheets=async file=>/\.xlsx$/i.test(file.name)&&file.size<=5000000?(await book(file)).sheets.filter(s=>!s.hidden).map(s=>s.name):[];
  return readSheet;
})();

// 표에서 이름·전화번호 열을 찾는다. 머리글(이름/성명, 휴대폰/전화/연락처/뒷자리)이 있으면 그 열을 쓰고,
// 없으면 이름처럼 보이는 열과 숫자 4자리 이상인 열을 고른다. 보호자·부모 번호 열은 건너뛰고,
// 학생 번호 열을 확실히 고를 수 없으면(전화번호 열이 여럿) 추측하지 않고 머리글을 고쳐 달라고 안내한다.
(()=>{
  const isName=v=>/^[가-힣]{2,6}$/.test(v.replace(/\s/g,''))||/^[A-Za-z][A-Za-z .'-]{1,40}$/.test(v);
  // 번호를 찾을 때만 전각 숫자·기호는 반각으로, 긴 줄표·'ㅡ'·가운뎃점은 하이픈으로 바꿔 본다. 글자 수가 그대로라 찾은 자리로 원래 글을 자를 수 있다.
  const half=v=>String(v??'').replace(/[０-９（）＋．－]/g,c=>String.fromCharCode(c.charCodeAt(0)-0xFEE0)).replace(/[‐-―−ㅡ~·]/g,'-');
  const digits=v=>half(v).replace(/\D/g,'');
  const nameHead=v=>/^(학생\s*)?(이름|성명)$|학생명/.test(v);
  const tailHead=v=>/[뒤뒷끝]\s*(번호\s*)?(자리|4|네)/.test(v);
  const phoneHead=v=>tailHead(v)||/휴대|핸드폰|전화|연락처|phone|mobile/i.test(v);
  // 뒷자리 열이 숫자 서식이면 엑셀이 앞의 0을 지운다(0012 → 12). 네 자리로 채운다.
  // 보호자 번호로 표시했거나 번호가 둘 이상인 칸은 쓰지 않는다.
  const tailIn=(v,head)=>{const d=digits(v||'');return d.length>13||family(v||'')?'':d.length>=4?d.slice(-4):d&&tailHead(head)?d.padStart(4,'0'):'';};
  const family=v=>/부모|보호자|어머니|아버지|엄마|아빠|모친|부친|가족|가정|자택|집\s*전화|긴급|비상|parent|guardian|mother|father|[(（\s]?[부모][)）]|^\s*[부모]\s*(연락처|휴대|핸드폰|전화)/i.test(v);
  const own=v=>/학생|본인|student/i.test(v);
  const classHead=v=>/^(현재\s*|수강\s*|소속\s*)?(반|클래스|class)\s*(명|이름|name)?$/i.test(v.trim());
  // 함께 읽을 상담 정보 열(머리글이 있을 때만). '학과'는 전적대 열이 있을 때만 전적대 학과로 본다(희망 학과와 섞이지 않게).
  const INFO=[['school',/^(전적|출신)\s*대(학교?)?\s*명?$/],['major',/^(전적|출신)\s*대(학교?)?\s*(학과|전공)\s*명?$/],['major',/^(학과|전공|학부)\s*명?$/],['path',/^(최종\s*)?학력$|^학적$/],['gpa',/^(전적대\s*)?(평점|학점|성적\s*평점)(\s*평균)?$|gpa/i],
    ['toeic',/토익|toeic/i],['english',/수능.*영어|영어.*수능/],['math',/수능.*수학|수학.*수능/],['csat',/^수능(\s*등급|\s*성적)?$/],['other',/베이스/],['started',/수강\s*(기간|시작)|개강\s*(일|월)?$|첫\s*수강/]];
  function infoColumns(row,used){
    const cols={};
    for(const [key,test] of INFO){
      if(key in cols)continue;
      let hits=row.map((v,c)=>[String(v||'').trim(),c]).filter(([v,c])=>v&&!used.includes(c)&&!/희망|지원|목표|현재|최근/.test(v)&&test.test(v));
      if(hits.length>1)hits=hits.filter(([v])=>/시작|입학|최초|초기/.test(v));  // 같은 칸이 여럿이면 시작할 때 것이 분명할 때만 쓴다
      if(hits.length===1&&!(key==='major'&&/^(학과|전공|학부)/.test(hits[0][0])&&!('school' in cols)))cols[key]=hits[0][1];
    }
    return cols;
  }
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
  // 학생이 아닌 줄(합계, 기준일, 담임 등)의 이름 칸이나 첫 낱말
  const total=v=>/^(전체|합계|소계|계|인원|정원|재원생?|기준일?|작성일?|담당자?|담임|강사|교사|분원|학원|날짜|일자|구분|비고)(?=$|[\s\d:])|^총\s*(원|인원|계)/.test(v);
  const line=cells=>cells.map(v=>(v||'').trim()).filter(Boolean).join(' ');
  // 명단 등록용: [{name,tail,classroom}]. 반 열이 없으면 classroom은 비워 두고 화면에서 고른 반을 쓴다.
  // 머리글 위에도 학생이 있을 수 있으므로(표를 이어 붙인 경우) 이름과 번호나 반이 있는 줄은 같은 열로 읽는다.
  // others: 학생으로 읽지 않은 줄(제목, 합계). 빠뜨린 학생이 없는지 화면에서 보여 준다.
  window.rosterRows=rows=>{
    const {head,nameCol,phoneCol,column}=columns(rows,false),classCol=head>=0?rows[head].findIndex((v,c)=>c!==nameCol&&classHead(v||'')):-1,list=[],others=[],more=head>=0?infoColumns(rows[head],[nameCol,phoneCol,classCol]):{};
    rows.forEach((r,i)=>{
      const name=(r[nameCol]||'').trim(),classroom=classCol<0?'':(r[classCol]||'').trim();
      if(i===head||nameHead(name))return;  // 머리글(표를 이어 붙이면 여러 번 나온다)
      const tail=phoneCol<0?'':tailIn(r[phoneCol],head<0?'':rows[head][phoneCol]),all=line(r),apart=total(name)||total(all);
      // '정원' 같은 이름의 학생이 있을 수 있으므로 머리글 아래에서는 번호가 없을 때만 합계 줄로 본다.
      if(i<head?!isName(name)||apart||!tail&&!classroom:!tail&&apart){if(all)others.push(all);return;}
      const info=Object.fromEntries(Object.entries(more).map(([k,c])=>[k,(r[c]||'').trim()]).filter(([,v])=>v));
      if(name||tail||classroom)list.push({name,tail,classroom,...(Object.keys(info).length?{info}:{})});  // 이름이 빈 줄도 저장 전 확인에서 '이름 없음'으로 보여 준다
    });
    return {list,others,column,classColumn:classCol<0?'':rows[head][classCol]};
  };
  // 붙여넣기: 한 줄에 '이름 전화번호 반'(탭·쉼표·공백). 번호 앞이 이름, 뒤가 반이다. 맨 앞의 순번은 뺀다.
  // 엑셀 표를 머리글까지 복사했으면 파일과 같은 방식으로 열을 찾는다(보호자 번호 열을 쓰지 않도록).
  const PHONE=/(^|[^\d])(\+?82[\s.-]*0?\d{2}|\(?0\d{1,2}\)?)[\s.-]*\d{3,4}[\s.-]*\d{4}(?!\d)/;      // 010·02 같은 앞자리부터 이어지는 번호(띄어 써도 하나로 본다)
  const EIGHT=/(^|[^\d])(?!(?:19|20)\d{6}(?!\d))\d{4}[.-]?\d{4}(?!\d)/;                                  // 앞자리 없이 쓴 여덟 자리(생년월일은 아님)
  const LABEL=/^(모|부|어머니|아버지|엄마|아빠|보호자|부모님?|본인|학생|휴대폰|핸드폰|전화|연락처)$/;
  function numberIn(line,tidy){
    const m=PHONE.exec(line)||EIGHT.exec(line)||(tidy?/(^|\t)\s*\d{4}(?=\s*(?:\t|\(|$))/:/(^|\s)\d{4}(?=\s|\(|$)/).exec(line);
    if(!m)return null;
    const at=m.index+m[1].length,end=m.index+m[0].length,all=digits(m[0]);
    // '1111 0003 A반': 번호를 띄어 쓴 것인지 뒷자리와 반인지 알 수 없다.
    return {at,end,tail:all.slice(-4),odd:!tidy&&all.length===4&&/^\s+\d{4}(?!\d)/.test(line.slice(end))};
  }
  const TAIL=/(^|[\s,])(?!20\d\d(?!\d))\d{4}(?=[\s,(]|$)/;                                                  // 따로 적힌 뒷자리(연도는 아님)
  // {list, others}. 머리글이 있으면 파일처럼 열로 읽는다. 머리글 위에 칸 수가 다르게 적힌 줄은 번호가 있을 때만 한 줄씩 읽는다.
  window.rosterText=text=>{
    const lines=text.split(/\r?\n/).filter(l=>l.trim()),table=lines.map(l=>l.split('\t').map(v=>v.trim())),at=table.slice(0,10).findIndex(r=>r.length>1&&r.some(nameHead));
    if(at<0)return {list:lines.map(student).filter(Boolean),others:[]};
    const first=[],titles=[],{list,others}=window.rosterRows(table.filter((r,i)=>{
      if(i>=at||r.length===table[at].length)return true;
      const one=[PHONE,EIGHT,TAIL].some(x=>x.test(half(lines[i])))&&student(lines[i]);
      if(one&&isName(one.name)&&!total(one.name))first.push(one);else titles.push(line(r));
      return false;
    }));
    return {list:[...first,...list],others:[...titles,...others]};
  };
  function student(raw){
    const tidy=/[\t,]/.test(raw),line=raw.includes('\t')?raw:raw.replace(/,/g,'\t'),cut=s=>s.split(tidy?/\t/:/\s+/).map(v=>v.trim()).filter(Boolean);
    const cells=cut(line),even=half(line),n=numberIn(even,tidy),order=v=>/^\d{1,3}[.)]?$/.test(v||'');
    if(!n){
      if(cells.some(nameHead))return null;  // 머리글 줄
      if(cells.length>1&&order(cells[0]))cells.shift();
      // 번호 없이 띄어 쓴 줄은 '…반'으로 끝날 때만 첫 칸을 이름, 나머지를 반으로 나눈다.
      return tidy||cells.length>1&&/반$/.test(cells.at(-1))?{name:cells[0]||'',tail:'',classroom:cells.slice(1).join(' ')}:{name:cells.join(' '),tail:'',classroom:''};
    }
    const before=cut(line.slice(0,n.at)),note=/^\s*\(([^)]*)\)/.exec(even.slice(n.end)),after=cut(line.slice(n.end+(note?note[0].length:0))),marks=[note?.[1]||''];
    if(order(before[0]))before.shift();
    if(before.length>1&&LABEL.test(before.at(-1)))marks.push(before.pop());
    if(LABEL.test(after[0]||''))marks.push(after.shift());
    const name=before.length?before.join(' '):after.shift()||'',theirs=marks.some(v=>v&&family('('+v+')'));  // 보호자 번호로 표시한 번호는 쓰지 않는다
    return {name,tail:theirs||n.odd?'':n.tail,classroom:n.odd?after.join(' ').replace(/\p{Nd}/gu,'*'):after.join(' '),...(n.odd?{odd:true}:{}),...(theirs?{theirs:true}:{})};
  }
})();
