'use strict';
// 학생들의 지원 확정(배치상담)과 대학 일정(스마트 다이어리)을 합쳐 날짜별로 모은다. 순수 함수만 둔다(브라우저·Node 공용).
// 어느 학과의 일정인지, 시험 시간이 겹치는지는 diary-exams.js의 plan()이 정한다.
(function(root){
  const KINDS=[['마감',['원마','서마','서확','서류확인','학계','전형료','등록']],['시험',['필기','실기','면접']],['발표',['1단계','2단계','최초합','추가합']],['안내',['고사장']]];
  const LABEL={원마:'원서 마감',서마:'서류 마감',서확:'서류 확인',서류확인:'서류 확인',학계:'학업계획서 마감',전형료:'전형료 납부',등록:'등록',필기:'필기',실기:'실기',면접:'면접','1단계':'1단계 발표','2단계':'2단계 발표',최초합:'최초 합격 발표',추가합:'추가 합격',고사장:'고사장 확인'};
  const kindsOf=tags=>KINDS.filter(([,list])=>tags.some(t=>list.includes(t))).map(([k])=>k);
  const labels=tags=>tags.filter(t=>LABEL[t]).map(t=>LABEL[t]);
  const addDays=(d,n)=>new Date(Date.parse(d+'T00:00:00Z')+n*864e5).toISOString().slice(0,10);
  const week=d=>'일월화수목금토'[new Date(d+'T00:00:00Z').getUTCDay()];
  const short=d=>Number(d.slice(5,7))+'/'+Number(d.slice(8))+'('+week(d)+')';
  // students: [{id,name,choices:['학교|캠퍼스|학과|계열|전형']}], events: 일정표 항목. 날짜 from~to 안의 일정만.
  function board(students,events,{from,to,kind=''}={}){
    const near=events.filter(e=>e.date>=from&&e.date<=to&&kindsOf(e.tags).length&&(!kind||kindsOf(e.tags).includes(kind))),map=new Map();
    // 시험 겹침은 그날의 다른 시험까지 봐야 하므로 시험은 종류를 거르기 전에 함께 계산한다.
    const wanted=new Set(near),scope=events.filter(e=>e.date>=from&&e.date<=to&&(wanted.has(e)||kindsOf(e.tags).includes('시험')));
    for(const p of students){
      if(!p.choices?.length)continue;
      for(const e of root.DiaryExams.plan(scope,p.choices).items){
        const kinds=kindsOf(e.tags);
        if(kind&&!kinds.includes(kind))continue;
        const key=[e.date,e.name,e.tags.join('/'),e.detail].join('|');
        if(!map.has(key))map.set(key,{date:e.date,name:e.name,tags:e.tags,labels:labels(e.tags),kind:kinds[0],detail:e.detail,people:[]});
        map.get(key).people.push({id:p.id,name:p.name,units:[...new Set(e.applications.map(a=>a.department))],
          times:[...new Set(e.tests.filter(t=>t.range).map(t=>root.DiaryExams.span(t.range)))],level:e.level||0});
      }
    }
    const rank=k=>KINDS.findIndex(([x])=>x===k),days=new Map();
    for(const item of [...map.values()].sort((a,b)=>a.date.localeCompare(b.date)||rank(a.kind)-rank(b.kind)||a.name.localeCompare(b.name,'ko'))){
      item.people.sort((a,b)=>b.level-a.level||a.name.localeCompare(b.name,'ko'));
      if(!days.has(item.date))days.set(item.date,[]);
      days.get(item.date).push(item);
    }
    return [...days].map(([date,items])=>({date,items}));
  }
  // 한 학생이 지원한 모집단위 하나의 일정: 원서 관리에 채울 날짜와 남은 일정
  function unitDates(choice,events){
    const items=root.DiaryExams.plan(events,[choice]).items,by=tags=>items.filter(e=>e.tags.some(t=>tags.includes(t))).map(e=>e.date).sort();
    return {deadline:by(['원마']).at(-1)||'',documents:by(['서마'])[0]||'',exam:by(['필기'])[0]||by(['면접','실기'])[0]||'',
      items:items.filter(e=>kindsOf(e.tags).length).map(e=>({date:e.date,labels:labels(e.tags),times:[...new Set(e.tests.filter(t=>t.range).map(t=>root.DiaryExams.span(t.range)))]}))};
  }
  const parse=choice=>{const [school,campus,department,field,track]=choice.split('|');return {school,campus,department,field,track};};
  // 이미 기록한 원서인지: 합격자 취합(academic/outcomes.js)과 같이 '대학교/대', '여자대/여대', 띄어쓰기 차이는 같은 것으로 본다.
  // 캠퍼스와 계열은 양쪽에 모두 적혔을 때만 비교한다(취합으로 넣은 원서에는 비어 있을 수 있다).
  const flat=x=>String(x??'').normalize('NFC').replace(/\s/g,''),schoolKey=x=>flat(x).replace(/대학교$/,'대').replace(/여자대$/,'여대');
  const sameUnit=(a,u)=>a.year===u.year&&a.track===u.track&&schoolKey(a.school)===schoolKey(u.school)&&flat(a.department)===flat(u.department)&&
    ['campus','field'].every(k=>!a[k]||!u[k]||flat(a[k])===flat(u[k]));
  // 메신저로 보낼 수 있는 글
  function text(title,days){
    return [title,...days.flatMap(d=>['',short(d.date),...d.items.map(i=>'· '+i.name+' '+i.labels.join('·')+' — '+i.people.map(p=>p.name+(p.level===3?'(시간 겹침)':'')).join(', '))])].join('\n');
  }
  const api={KINDS:KINDS.map(([k])=>k),board,unitDates,parse,sameUnit,text,short,addDays,labels};
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.SeasonPlan=api;
})(typeof globalThis==='object'?globalThis:this);
