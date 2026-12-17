'use strict';
globalThis.DiaryExams=(()=>{
  const schoolKey=s=>s.replace(/\s/g,'').replace(/\(예정\)$/,'').replace('대학교','대')
    .replace('여자대','여대').replace('한국외국어대','한국외대').replace('서울과학기술대','서울과기대')
    .replace(/한양대(?:\(?에리카\)?|\(?ERICA\)?)/i,'한양대(ERICA)');
  function matches(row,event){
    const school=schoolKey(row.school),key=schoolKey(event.name);
    const base=school.split('(')[0],campus=(school.match(/\((.+)\)/)?.[1]||row.campus).replace('캠퍼스','').trim();
    if(base!==key.split('(')[0])return false;
    const site=key.match(/\((.+)\)/)?.[1];
    if(base==='한양대')return site===(/에리카|ERICA|안산/i.test(campus)?'ERICA':'서울');
    if(base==='상명대')return !!campus&&site===campus;
    if(base==='홍익대'&&campus==='세종'&&event.tags.includes('필기')&&event.detail.includes('서울캠퍼스'))return false;
    if((base==='건국대'&&/글로컬|충주/.test(campus))||(base==='연세대'&&/미래|원주/.test(campus)))return false;
    return !site||site===campus||(!campus&&['서울','죽전'].includes(site));
  }
  const minutes=s=>Number(s.slice(0,2))*60+Number(s.slice(3));
  const clock=t=>String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0');
  const span=([a,b])=>clock(a)+'–'+clock(b);
  // Use explicit exam intervals only. Entry, upload and deadline times are not exams.
  function exam(e,r){
    const n=schoolKey(e.name),d=r.department,t=e.detail,f=r.field;
    if(!e.tags.some(k=>['필기','면접','실기'].includes(k)))return;
    if(!e.tags.includes('필기')){
      if(/군위탁편입|군위탁 편입학|군위탁 면접 영상|북한이탈주민 전형만/.test(t))return;
      if(/^(의학과|약학과|간호학과|체육학과|ICT디자인학부|음악학과|디자인학과|건축학부 건축학전공)( 면접|\n|$)/.test(t)&&
         !d.includes(t.split(/[\n ]/)[0].replace(/학[과부]$/,'')))return;
      if(n==='세종대'&&t==='체육학과'&&!d.includes('체육'))return;
      if(n==='삼육대'&&/^(미술|체육|음악)/.test(t)&&!d.includes(t.slice(0,2)))return;
      if(n==='한성대'&&/동양화·서양화·한국무용/.test(t)&&!/동양화|서양화|한국무용/.test(d))return;
      if(n==='중앙대'&&/약학부·우선선발/.test(t)&&!d.includes('약학'))return;
      if(n==='아주대'&&/자동차특성화/.test(t)&&!/의학|간호|약학|기계/.test(d))return;
      if(n==='성균관대'&&/학사 컴퓨터교육/.test(t)&&r.track==='학사'&&!d.includes('컴퓨터교육'))return;
      if(n==='덕성여대'&&/동·서양화/.test(t)&&!/동양화|서양화|미술/.test(d))return;
      if(n==='경희대'&&/의·약학/.test(t)&&!/의학|약학/.test(d))return;
      if(n==='경희대'&&/예술/.test(t)&&!/예술|음악|디자인|미술/.test(d))return;
      if(!t.startsWith('ICT디자인학부'))return null;
    }
    if(n==='가톨릭대'&&t.includes('신학과')&&(/신학과 제외/.test(t)===d.includes('신학과')))return;
    if(n==='세종대'&&t.includes('창의소프트')&&(/창의소프트학부 제외/.test(t)===d.includes('창의소프트')))return;
    if(n==='단국대(죽전)'&&/^(인문|자연)/.test(t)&&['인문','자연'].includes(f)&&!t.startsWith(f)&&!/체육교육/.test(d))return;
    if(/예정|미실시 가능/.test(e.name+t))return null;
    if(n==='성균관대'&&['인문','자연'].includes(f)){
      const test=t.match(/인문\s*(\d\d:\d\d)\s*·\s*자연\s*(\d\d:\d\d)\s*·\s*각\s*(\d+)분/);
      if(test){
        const start=minutes(test[f==='인문'?1:2]);
        return [start,start+Number(test[3])];
      }
    }
    let lines=t.split('\n').filter(l=>!/^.*(?:입실|서류|제출|출력|도착|공지)/.test(l.split(/\d\d:\d\d/)[0])&&!/도착 마감|제출 시작|수험표 출력/.test(l));
    if(n==='서강대'&&lines.some(l=>l.includes('학사')))lines=lines.filter(l=>l.includes(f)&&l.includes(r.track));
    else if(lines.some(l=>l.startsWith('인문'))&&lines.some(l=>l.startsWith('자연'))){
      const group=n==='한양대(서울)'&&/간호.*야/.test(d)?'인문':f;
      lines=lines.filter(l=>l.startsWith(group));
    }
    const ranges=lines.flatMap(l=>[...l.matchAll(/([01]\d:\d\d|2[0-3]:\d\d)\s*[~–-]\s*([01]\d:\d\d|2[0-3]:\d\d)/g)]);
    if(ranges.length!==1||/이내|선택|약학전공 제외/.test(t))return null;
    const [,a,b]=ranges[0];
    return minutes(a)<minutes(b)?[minutes(a),minutes(b)]:null;
  }
  function plan(events,choices){
    const rows=choices.map(key=>{
      const [school,campus,department,field,track]=key.split('|');
      return {school,campus,department,field,track};
    });
    const matched=new Set(),items=[],days=new Map(),warnings=new Map();
    for(const e of events){
      const applications=rows.filter(r=>matches(r,e));
      if(!applications.length)continue;
      const tests=[];
      for(const r of applications){
        matched.add(r);
        const range=exam(e,r);
        if(range!==undefined)tests.push({range,row:r});
      }
      const isExam=e.tags.some(t=>['필기','실기','면접'].includes(t));
      if(isExam&&!tests.length&&e.tags.every(t=>['필기','실기','면접'].includes(t)))continue;
      const item={...e,applications,tests};
      items.push(item);
      if(!tests.length)continue;
      if(!days.has(e.date))days.set(e.date,[]);
      days.get(e.date).push(item);
    }
    for(const [date,group] of days){
      let level=0;
      const names=new Set(),overlaps=new Set();
      for(const [i,a] of group.entries())for(const b of group.slice(i+1)){
        if(a.name===b.name)continue;
        names.add(a.name);names.add(b.name);
        for(const left of a.tests)for(const right of b.tests){
          const x=left.range,y=right.range;
          let severity=2;
          if(x&&y){
            const start=Math.max(x[0],y[0]),end=Math.min(x[1],y[1]);
            severity=start<end?3:1;
            if(severity===3)overlaps.add(a.name+' · '+b.name+' '+span([start,end]));
          }
          level=Math.max(level,severity);
          for(const item of [a,b])item.level=Math.max(item.level||0,severity);
        }
      }
      if(level)warnings.set(date,{level,names:[...names],overlaps:[...overlaps]});
    }
    return {items,warnings,missing:rows.filter(r=>!matched.has(r)),rows};
  }
  return {plan,span};
})();
