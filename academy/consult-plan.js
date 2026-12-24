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
      if(!got||Number(got)>Number(full||4.5))throw Error('평점은 3.8/4.5처럼 적어 주세요. 100점 만점이면 92/100처럼 만점까지 적습니다.');return s;},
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
  // 맨 앞의 숫자가 연도일 때만 읽는다. '3.2~12.1'은 연도가 없는 월.일이므로 읽지 않는다(두 자리는 월로 볼 수 없는 15~39만 연도다).
  function startMonth(v){
    const s=half(v).trim();
    if(/^\d\d\.1$/.test(s))return null;  // 숫자 칸에 25.10을 적으면 25.1로 저장된다. 1월인지 10월인지 알 수 없다.
    if(/^\d{5}(\.\d+)?$/.test(s)){const d=new Date(Math.round((Number(s)-25569)*864e5));return d.toISOString().slice(0,7);}
    const m=/^\D*(\d{4}|\d{2})\s*(?:[.\-\/]|년도?)\s*(\d{1,2})(?!\d)/.exec(s);
    if(!m||+m[2]<1||+m[2]>12||m[1].length===2&&(+m[1]<15||+m[1]>39))return null;
    return (m[1].length===2?'20'+m[1]:m[1])+'-'+m[2].padStart(2,'0');
  }
  function read(raw){
    const info={},bad=[],put=(k,v)=>{try{const x=CHECK[k](v);if(x!=='')info[k]=x;}catch{bad.push(LABEL[k]);}};
    const none=v=>/^(없음|무|x|-|0|미확인|모름|해당\s*없음)?$/i.test(half(v).trim());
    for(const [k,v] of Object.entries(raw||{})){
      if(none(v))continue;
      if(k==='started'){const m=startMonth(v);if(m)put('started',m);else bad.push(LABEL.started);}
      else if(k==='csat'){  // '영3 수4', '영어 3등급/수학 4등급'. 과목을 알 수 없는 숫자가 남으면 기타 베이스에 원문을 그대로 남긴다.
        const s=half(v),grade=subject=>new RegExp('(^|[^가-힣])'+subject+'\\s*[:\\-]?\\s*([1-9])(?!\\d)').exec(s),en=grade('영(?:어)?'),ma=grade('수(?:학)?');  // '점수 3'의 '수'는 과목이 아니다
        if(en)put('english',en[2]);if(ma)put('math',ma[2]);
        const rest=[en,ma].reduce((left,m)=>m?left.replace(m[0],m[1]):left,s);
        if(!en&&!ma||!(en&&ma)&&/\d/.test(rest))put('other',[raw.other&&!none(raw.other)?tidy(raw.other):'','수능 '+tidy(v)].filter(Boolean).join(' · '));
      }else if(k==='path'){  // 목록에 없는 학력(중퇴, 대학원 등)은 가까운 것으로 짐작하지 않는다
        const s=tidy(v),hit=PATHS.find(p=>p===s)||(/중퇴|자퇴|제적|대학원|석사|박사/.test(s)?'':/학점\s*은행|학은제/.test(s)?'학점은행제':/전문|2년제|3년제/.test(s)?(/졸|전문학사/.test(s)?'전문대 졸업(예정)':'전문대 재학'):/해외|외국/.test(s)?'해외 대학':/4년|대졸|학사|대학/.test(s)?(/졸|학사/.test(s)?'4년제 졸업(예정)':'4년제 재학·수료'):'');
        if(hit)put('path',hit);else bad.push(LABEL.path);
      }else if(CHECK[k]&&!(k==='other'&&info.other))put(k,v);
    }
    return {info,bad};
  }

  const csat=b=>[b?.english&&'영어 '+b.english,b?.math&&'수학 '+b.math].filter(Boolean).join(' · ');
  // 한 줄 요약: 전적대 · 토익 · 수능
  const summary=b=>!b?'':[[b.school,b.major].filter(Boolean).join(' '),b.path,b.gpa&&'평점 '+b.gpa,b.toeic&&'토익 '+b.toeic,csat(b)&&'수능 '+csat(b),b.other].filter(Boolean).join(' · ');
  // 숨긴 학생(hidden: 숨긴 날): 그만둔 학생을 명부·검색·연락할 학생에서 뺀 것이다. 기록은 그대로 있다.
  // 재원생이면 표시가 남아 있어도 숨긴 것이 아니다(숨김을 모르는 예전 화면에서 다시 등록한 경우). 그 학생이 다시 휴원·퇴원해도 마찬가지다:
  // 숨긴 뒤에 반을 정한 기록(수강반)이 있으면 옛 표시로 본다(이력은 새 것이 앞에 있다).
  const hidden=p=>!!p.hidden&&p.status!=='등록'&&(p.events||[]).find(e=>e.category==='숨김'||e.category==='수강반')?.category!=='수강반';
  const stateOf=p=>p.status==='상담'?p.lead?.state||'상담 중':'';
  const open=p=>!hidden(p)&&p.status==='상담'&&stateOf(p)!=='미등록';
  // 다음 연락일. 상담 학생이 아닌데 진행 상태(state)가 남아 있으면, 예전 화면에서 등록해 지워지지 않은 상담 때의 약속이므로 없는 것으로 본다.
  const kept=p=>p.status!=='상담'&&p.lead?.state||stateOf(p)==='미등록'?'':p.lead?.next||'';  // 적어 둔 약속(숨긴 학생의 것도)
  const nextOf=p=>hidden(p)?'':kept(p);
  const byNext=(a,b)=>(nextOf(a)||'9999').localeCompare(nextOf(b)||'9999')||(b.created||'').localeCompare(a.created||'')||a.name.localeCompare(b.name,'ko');
  // 오늘까지 연락하기로 한 학생(늦은 것부터)과, 진행 중인데 다음 연락일이 없는 상담 학생
  const due=(people,today)=>people.filter(p=>nextOf(p)&&nextOf(p)<=today).sort(byNext);
  // 두 달 넘은 예전 접수는 세지 않는다(정리하지 않은 옛 기록이 계속 뜨지 않게).
  const undated=(people,today)=>{
    const since=new Date(Date.parse(today+'T00:00:00Z')-60*864e5).toISOString().slice(0,10);
    return people.filter(p=>!hidden(p)&&['상담 중','등록 예정'].includes(stateOf(p))&&!nextOf(p)&&(p.created||'').slice(0,10)>=since).sort(byNext);
  };

  // ── 연락 기록과 진행 상태. row를 고치고 이력에 남길 글을 돌려준다. 바뀐 것이 없으면 ''.
  const short=d=>Number(d.slice(5,7))+'/'+Number(d.slice(8));
  function nextDay(v,today){
    const day=String(v||'').trim();
    if(day&&(!/^20\d\d-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(day)||day<today))throw Error('다음 연락일은 오늘이나 그 뒤로 정해 주세요.');
    return day;
  }
  // 미등록이면 다음 연락일을 지운다. 상담 학생이 아니면 진행 상태는 없다.
  function setLead(row,state,next){
    const now={...(state?{state}:{}),...(next&&state!=='미등록'?{next}:{})};
    if(Object.keys(now).length)row.lead=now;else delete row.lead;
  }
  // 화면에서 바꾼 것만 받는다(note, next, state). 보내지 않은 칸은 지금 기록을 그대로 둔다(그사이 다른 PC에서 바꾼 것을 되돌리지 않게).
  // 연락일이 되었거나 지난 학생에게 상담 내용을 남기면 그 약속은 끝난 것으로 보고 지운다.
  function talk(row,data,today){
    const note=String(data.note||'').normalize('NFC').trim(),was=kept(row),from=stateOf(row);
    if(note.length>2000)throw Error('상담 내용은 2,000자까지 적을 수 있습니다.');
    if(data.state&&!STATES.includes(data.state))throw Error('진행 상태를 확인하세요.');
    const next=data.next!==undefined?nextDay(data.next,today):note&&was<=today?'':was;
    // 미등록으로 끝낸 학생에게 연락일을 잡으면 상담을 다시 시작한 것이다. 그사이 등록한 학생이면 진행 상태 없이 내용만 남긴다.
    const state=from&&(data.state||(from==='미등록'&&data.next?STATES[0]:from));
    if(state==='미등록'&&data.next)throw Error('미등록으로 끝내면 다음 연락일을 둘 수 없습니다. 날짜를 지우거나 진행 상태를 보류로 고르세요.');
    const text=[note,state!==from?from+' → '+state:'',data.next!==undefined&&next!==was?(next?'다음 연락 '+short(next):'다음 연락일 지움'):''].filter(Boolean);
    if(text.length)setLead(row,state,next);
    return text.join(' · ');
  }
  // 여러 명의 진행 상태를 한꺼번에 바꿀 때. 다음 연락일은 그대로 둔다(미등록이면 지운다).
  function turn(row,state){
    const from=stateOf(row);
    if(!from||from===state)return '';
    setLead(row,state,kept(row));
    return from+' → '+state;
  }

  // ── 합격자 자료 양식(합격 대학·학과 한 건에 한 줄). 기존 합격자 로데이터의 건별 CSV와 같은 칸, 같은 순서다.
  const HEAD=['분원','합격연도','이름','폰_네자리','토익','수능','기타','수강개월','시작월','전적대','학과','합격순번','합격대학','합격학과','합격대학_원문','출처'];
  // 수강 시작월: 적어 둔 값, 없으면 이 시스템에서 접수부터 한 학생만 처음 반에 등록한 달. 명단으로 한꺼번에 올린 학생은 알 수 없다(추정하지 않는다).
  // 분원을 옮기며 반을 비운 기록('미배정')은 등록이 아니다.
  const startOf=p=>p.base?.started||((p.events||[]).some(e=>e.category==='신규상담')?(p.events.filter(e=>e.category==='수강반'&&e.note!=='미배정').at(-1)?.day||'').slice(0,7):'');
  // 시작한 달부터 그만둔 달(다니는 중이면 이번 달, 늦어도 합격연도 1월)까지 센다. 1~36개월이 아니면 비운다.
  function monthsOf(p,year,today){
    const start=startOf(p),end=[year+'-01',today.slice(0,7),p.status==='등록'?'':(p.leave?.date||'').slice(0,7)].filter(Boolean).sort()[0];
    if(!start)return '';
    const n=(+end.slice(0,4)-+start.slice(0,4))*12+ +end.slice(5)-+start.slice(5)+1;
    return n>=1&&n<=36?n:'';
  }
  // 대학 이름은 기존 자료처럼 정식 이름과 '(○○캠퍼스)'로 적는다. 합격대학은 적힌 그대로를 '합격대학_원문'에도 둔다.
  // 전적대는 원문 칸이 없으므로 확실한 줄임말만 풀고, 나머지(학과까지 적은 것, 이대·성대·○○공대 등)는 적힌 그대로 둔다.
  const SHORT={건대:'건국대',외대:'한국외대',시립대:'서울시립대',항공대:'한국항공대',방통대:'한국방송통신대',방송대:'한국방송통신대',신구전문대:'신구대',동양미래:'동양미래대',인하공전:'인하공업전문대학'};
  const KEEP=/^(전문|사이버|지방|해외|외국|국립|사립|일반|여자|경찰|장신|감신|서울신)대$|([^항]공|[^동]의|체)대$/;
  const PLACE=/^(서울|글로벌|글로컬|국제|미래|천안|죽전|세종|안성|다빈치|용인|수원|원주|WISE|ERICA)$/i,SAME={글:'글로벌',와이즈:'WISE',에리카:'ERICA'};
  const place=v=>{const s=tidy(v).replace(/\s*캠(퍼스)?$/,'');return SAME[s]||(/^(wise|erica)$/i.test(s)?s.toUpperCase():s);};
  function fullName(v){
    const s=SHORT[v]||v;
    if(!/^[가-힣A-Za-z]{2,}대$/.test(s)||KEEP.test(s))return s;
    return s.replace(/(전문|폴리텍)대$/,'$1대학').replace(/여대$/,'여자대').replace(/외대$/,'외국어대').replace(/과기대$/,'과학기술대').replace(/교대$/,'교육대').replace(/예대$/,'예술대').replace(/대$/,'대학교');
  }
  function official(v,campus=''){
    const s=tidy(v).replace(/카톨릭/g,'가톨릭').replace(/\s*\([234]년제\)$/,'');
    if(/^(학은제|학점\s*은행)/.test(s))return '학점은행제';
    // '건국대(글로컬)', '건국대 글로컬', '건국대글로컬캠퍼스'. 아는 캠퍼스이거나 '캠퍼스'라고 적은 것만 캠퍼스로 본다(학과 이름을 캠퍼스로 만들지 않게).
    const m=/^(.+?대(?:학교)?)\s*\(?\s*([가-힣A-Za-z0-9]+?)(\s*캠(?:퍼스)?)?\s*\)?$/.exec(s),at=m&&(m[3]||PLACE.test(place(m[2])))?place(m[2]):'';
    const where=place(campus)||at;
    return fullName(at?m[1]:s)+(where?'('+where+'캠퍼스)':'');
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

  const api={PATHS,STATES,LABEL,clean,changes,apply,read,csat,summary,hidden,stateOf,nextOf,open,byNext,due,undated,nextDay,talk,turn,startOf,monthsOf,official,results,csv};
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.ConsultPlan=api;
})(typeof globalThis==='object'?globalThis:this);
