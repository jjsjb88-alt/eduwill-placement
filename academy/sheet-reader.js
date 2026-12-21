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

// 표에서 이름·전화번호 열을 찾아 '이름 뒷4자리' 줄로 만든다. 머리글(이름/성명, 휴대폰/전화/연락처/뒷자리)이 있으면 그 열을 쓰고,
// 없으면 이름처럼 보이는 열과 숫자 4자리 이상인 열을 고른다. 보호자 번호 열은 건너뛴다.
window.tailLines=rows=>{
  const isName=v=>/^[가-힣]{2,6}$/.test(v.replace(/\s/g,''))||/^[A-Za-z][A-Za-z .'-]{1,40}$/.test(v);
  const digits=v=>String(v).replace(/\D/g,'');
  let head=-1,nameCol=-1,phoneCol=-1;
  for(let r=0;r<Math.min(rows.length,10)&&head<0;r++){
    const n=rows[r].findIndex(v=>/^(학생\s*)?(이름|성명)$|학생명/.test(v));
    if(n<0)continue;
    const p=rows[r].findIndex(v=>/휴대|핸드폰|전화|연락처|뒷\s*자리|뒷\s*4/.test(v)&&!/부모|보호자|모\)|부\)|가정/.test(v));
    if(p>=0){head=r;nameCol=n;phoneCol=p;}
  }
  if(head<0){
    const width=Math.max(0,...rows.map(r=>r.length)),score=f=>Array.from({length:width},(_,c)=>rows.filter(r=>f(r[c]||'')).length);
    const names=score(isName),phones=score(v=>digits(v).length>=4&&digits(v).length<=13&&!isName(v));
    nameCol=names.indexOf(Math.max(...names));
    phones[nameCol]=-1;phoneCol=phones.indexOf(Math.max(...phones));
    if(!names[nameCol]||phones[phoneCol]<=0)throw Error('이름 열과 전화번호 열을 찾지 못했습니다. 첫 줄에 "이름", "휴대폰" 머리글을 넣어 주세요.');
  }
  const lines=[],skipped=[];
  for(const r of rows.slice(head+1)){
    const name=(r[nameCol]||'').trim(),d=digits(r[phoneCol]||'');
    if(!name&&!d)continue;
    if(name&&d.length>=4)lines.push(name+' '+d.slice(-4));else skipped.push(name||'(이름 없음)');
  }
  return {lines,skipped};
};
