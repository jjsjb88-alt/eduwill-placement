'use strict';
// 상담 접수 항목(시작할 때 실력·학력), 다음 연락일, 합격자 자료 양식의 계산. 순수 함수만 둔다(브라우저·academic 모듈·Node 공용).
// 칸 이름과 값은 기존 합격자 로데이터(2024~2026)의 정의를 따른다. 토익·수능은 '편입 준비를 시작할 때'의 점수와 등급이고, 모르는 값은 비워 둔다.
(function(root){
  const PATHS=['4년제 재학·수료','4년제 졸업(예정)','전문대 재학','전문대 졸업(예정)','학점은행제','해외 대학'];
  const STATES=['상담 중','등록 예정','보류','미등록'];  // 상담 학생의 진행 상태. 반에 등록하면 지운다.
  const LABEL={school:'전적대',major:'전적대 학과',path:'학력',gpa:'평점',toeic:'토익',english:'수능 영어',math:'수능 수학',other:'기타 베이스',started:'수강 시작월'};
  const half=v=>String(v??'').normalize('NFKC'),tidy=v=>String(v??'').normalize('NFC').trim().replace(/\s+/g,' ');
  const words=(max,what)=>v=>{
    const s=tidy(v);
    if(s.length>max)throw Error(what+'은 '+max+'자까지 적을 수 있습니다.');
    if(/(^|\D)0\d{1,2}[\s.)\-]*\d{3,4}[\s.\-]*\d{4}(?!\d)|\d{9}/.test(half(s)))throw Error(what+' 칸에 전화번호가 섞여 있습니다.');
    return s;
  };
  const whole=(ok,help)=>v=>{const s=half(v).replace(/[\s,]|점|등급/g,'');if(!s)return '';const n=Number(s);if(!Number.isInteger(n)||!ok(n))throw Error(help);return n;};
  const month=v=>{const s=half(v).trim();if(!s)return '';if(!/^20\d\d-(0[1-9]|1[0-2])$/.test(s))throw Error('수강 시작월은 2026-03처럼 적어 주세요.');return s;};
  const CHECK={
    school:words(80,'전적대'),major:words(80,'전적대 학과'),other:words(200,'기타 베이스'),
    path:v=>{const s=tidy(v);if(s&&!PATHS.includes(s))throw Error('학력을 목록에서 골라 주세요.');return s;},
    gpa:v=>{const s=half(v).replace(/\s/g,'');if(!s)return '';const [,got,,full]=/^(\d{1,3}(\.\d{1,2})?)(?:\/(4\.5|4\.3|4\.0|4|100))?$/.exec(s)||[];
      if(!got||Number(got)>Number(full||100))throw Error('평점은 3.8/4.5처럼 적어 주세요.');return s;},
    toeic:whole(n=>n>=10&&n<=990&&n%5===0,'토익은 10~990점, 5점 단위로 적어 주세요.'),
    english:whole(n=>n>=1&&n<=9,'수능 등급은 1~9로 적어 주세요.'),math:whole(n=>n>=1&&n<=9,'수능 등급은 1~9로 적어 주세요.'),started:month
  };
  // 받은 칸만 확인해 돌려준다. 잘못된 값이면 멈춘다. 빈 값은 ''.
  const clean=info=>Object.fromEntries(Object.keys(CHECK).filter(k=>info?.[k]!==undefined).map(k=>[k,CHECK[k](info[k])]));
  // 지금 기록에 넣을 내용: 바뀔 칸만. fill이면 비어 있는 칸만 채운다(엑셀에서 불러올 때 직원이 적은 값을 덮지 않게).
  function changes(row,info,fill){
    const had=row?.base||{};
    return Object.entries(clean(info)).filter(([k,v])=>(had[k]??'')!==v&&(!fill||v!==''&&(had[k]??'')===''));
  }
  // 학생 기록(row)에 넣고 바뀐 칸의 이름을 돌려준다.
  function apply(row,info,fill){
    const list=changes(row,info,fill),base={...row.base};
    for(const [k,v] of list)if(v==='')delete base[k];else base[k]=v;
    if(Object.keys(base).length)row.base=base;else delete row.base;
    return list.map(([k])=>LABEL[k]);
  }
  // 엑셀 칸의 글자를 접수 항목으로 읽는다. 읽지 못한 칸은 bad로 알려 준다.
  // '25.3~26.1', '2025-03-02', '2025년 3월' → 2025-03 (수강기간은 첫 달만 쓴다). 날짜 서식 칸은 엑셀 일련번호로 온다.
  function startMonth(v){
    const s=half(v).trim();
    if(/^\d\d\.1$/.test(s))return null;  // 숫자 칸에 25.10을 적으면 25.1로 저장된다. 1월인지 10월인지 알 수 없다.
    if(/^\d{5}(\.\d+)?$/.test(s)){const d=new Date(Math.round((Number(s)-25569)*864e5));return d.toISOString().slice(0,7);}
    const m=/(?:^|\D)(\d{4}|\d{2})\s*[.\-\/년]\s*(\d{1,2})(?!\d)/.exec(s);
    if(!m||+m[2]<1||+m[2]>12)return null;
    return (m[1].length===2?'20'+m[1]:m[1])+'-'+m[2].padStart(2,'0');
  }
  function read(raw){
    const info={},bad=[],put=(k,v)=>{try{const x=CHECK[k](v);if(x!=='')info[k]=x;}catch{bad.push(LABEL[k]);}};
    const none=v=>/^(없음|무|x|-|0|미확인|모름|해당\s*없음)?$/i.test(half(v).trim());
    for(const [k,v] of Object.entries(raw||{})){
      if(none(v))continue;
      if(k==='started'){const m=startMonth(v);if(m)put('started',m);else bad.push(LABEL.started);}
      else if(k==='csat'){  // '영3 수4', '영어 3등급/수학 4등급'. 과목을 알 수 없으면 기타 베이스에 그대로 남긴다.
        const s=half(v),en=/영(?:어)?\s*[:\-]?\s*([1-9])(?!\d)/.exec(s),ma=/수(?:학)?\s*[:\-]?\s*([1-9])(?!\d)/.exec(s);
        if(en)put('english',en[1]);if(ma)put('math',ma[1]);
        if(!en&&!ma)put('other',[raw.other&&!none(raw.other)?tidy(raw.other):'','수능 '+tidy(v)].filter(Boolean).join(' · '));
      }else if(k==='path'){
        const s=tidy(v),hit=PATHS.find(p=>p===s)||(/학점\s*은행|학은제/.test(s)?'학점은행제':/전문|2년제|3년제/.test(s)?(/졸/.test(s)?'전문대 졸업(예정)':'전문대 재학'):/해외|외국/.test(s)?'해외 대학':/4년|대졸|학사|대학/.test(s)?(/졸|학사/.test(s)?'4년제 졸업(예정)':'4년제 재학·수료'):'');
        if(hit)put('path',hit);else bad.push(LABEL.path);
      }else if(CHECK[k]&&!(k==='other'&&info.other))put(k,v);
    }
    return {info,bad};
  }

  const csat=b=>[b?.english&&'영어 '+b.english,b?.math&&'수학 '+b.math].filter(Boolean).join(' · ');
  // 한 줄 요약: 전적대 · 토익 · 수능
  const summary=b=>!b?'':[[b.school,b.major].filter(Boolean).join(' '),b.path,b.gpa&&'평점 '+b.gpa,b.toeic&&'토익 '+b.toeic,csat(b)&&'수능 '+csat(b),b.other].filter(Boolean).join(' · ');
  const stateOf=p=>p.status==='상담'?p.lead?.state||'상담 중':'';
  const open=p=>p.status==='상담'&&stateOf(p)!=='미등록';
  const byNext=(a,b)=>(a.lead?.next||'9999').localeCompare(b.lead?.next||'9999')||(b.created||'').localeCompare(a.created||'')||a.name.localeCompare(b.name,'ko');
  // 오늘까지 연락하기로 한 학생(늦은 것부터)과, 진행 중인데 다음 연락일이 없는 상담 학생
  const due=(people,today)=>people.filter(p=>p.lead?.next&&p.lead.next<=today&&p.lead.state!=='미등록').sort(byNext);
  // 두 달 넘은 예전 접수는 세지 않는다(정리하지 않은 옛 기록이 계속 뜨지 않게).
  const undated=(people,today)=>{
    const since=new Date(Date.parse(today+'T00:00:00Z')-60*864e5).toISOString().slice(0,10);
    return people.filter(p=>['상담 중','등록 예정'].includes(stateOf(p))&&!p.lead?.next&&(p.created||'').slice(0,10)>=since).sort(byNext);
  };

  // ── 합격자 자료 양식(합격 대학·학과 한 건에 한 줄). 기존 합격자 로데이터의 건별 CSV와 같은 칸, 같은 순서다.
  const HEAD=['분원','합격연도','이름','폰_네자리','토익','수능','기타','수강개월','시작월','전적대','학과','합격순번','합격대학','합격학과','합격대학_원문','출처'];
  // 수강 시작월: 적어 둔 값, 없으면 이 시스템에서 접수부터 한 학생만 처음 반에 등록한 달. 명단으로 한꺼번에 올린 학생은 알 수 없다(추정하지 않는다).
  const startOf=p=>p.base?.started||((p.events||[]).some(e=>e.category==='신규상담')?(p.events.filter(e=>e.category==='수강반').at(-1)?.day||'').slice(0,7):'');
  // 시작한 달부터 그만둔 달(다니는 중이면 이번 달, 늦어도 합격연도 1월)까지 센다. 1~36개월이 아니면 비운다.
  function monthsOf(p,year,today){
    const start=startOf(p),end=[year+'-01',today.slice(0,7),p.status==='등록'?'':(p.leave?.date||'').slice(0,7)].filter(Boolean).sort()[0];
    if(!start)return '';
    const n=(+end.slice(0,4)-+start.slice(0,4))*12+ +end.slice(5)-+start.slice(5)+1;
    return n>=1&&n<=36?n:'';
  }
  // 대학 이름은 기존 자료처럼 정식 이름과 '(○○캠퍼스)'로 적는다. 적힌 그대로는 '합격대학_원문'에 둔다.
  function official(v,campus=''){
    const s=tidy(v),m=/^(.*?대(?:학교)?)\s*\(([^)]+)\)$/.exec(s)||/^(.*?대(?:학교)?)\s(\S+)$/.exec(s),place=tidy(campus)||m?.[2]||'';
    const full=(m?.[1]||s).replace(/^학은제.*$/,'학점은행제').replace(/^(서울)?시립대$/,'서울시립대').replace(/^외대$/,'한국외대').replace(/외대$/,'외국어대').replace(/과기대$/,'과학기술대').replace(/여대$/,'여자대').replace(/대$/,'대학교');
    return full+(place?'('+place.replace(/\s*캠퍼스$/,'')+'캠퍼스)':'');
  }
  function results(people,year,today){
    const rows=[];
    for(const p of [...people].sort((a,b)=>a.branch.localeCompare(b.branch,'ko')||a.name.localeCompare(b.name,'ko')||a.id.localeCompare(b.id))){
      const b=p.base||{},won=(p.applications||[]).filter(a=>a.year===year&&['합격','추가합격'].includes(a.state)).reverse()  // 먼저 기록한 원서부터
        .map(a=>[official(a.school,a.campus),a.department||'미확인',a.school+(a.campus?' '+a.campus:'')]).filter((x,i,all)=>all.findIndex(y=>y[0]===x[0]&&y[1]===x[1])===i);  // 전형만 다른 같은 대학·학과는 한 건
      won.forEach(([school,unit,raw],i)=>rows.push([p.branch,year,p.name,p.tail||'',b.toeic||'',csat(b),b.other||'미확인',monthsOf(p,year,today),startOf(p)?+startOf(p).slice(5):'',
        b.school?official(b.school):b.path==='학점은행제'?b.path:'미확인',b.major||'미확인',i+1,school,unit,raw,'학사운영실 '+today]));
    }
    return [HEAD,...rows];
  }
  const cell=x=>'"'+String(x??'').replace(/^(\s*[=+@-])/,"'$1").replaceAll('"','""')+'"';
  const csv=rows=>'\ufeff'+rows.map(r=>r.map(cell).join(',')).join('\r\n');

  const api={PATHS,STATES,LABEL,clean,changes,apply,read,csat,summary,stateOf,open,byNext,due,undated,startOf,monthsOf,official,results,csv};
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.ConsultPlan=api;
})(typeof globalThis==='object'?globalThis:this);
