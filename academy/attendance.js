'use strict';
// 출결 기록 → 출석률과 월별 출석표. 순수 함수만 둔다(브라우저·Node 공용).
// 출석률 = (출석+지각+보강) ÷ (출석+지각+보강+결석). 병결·공결·개인사정·입시·기타처럼 사유가 있는 결석은 계산에서 뺀다.
// 사유가 없거나 통보만 한 결석은 결석으로 센다(기존 구글시트 출석현황과 같은 기준).
(function(root){
  const REASONS=['통보','병결','공결','개인사정','입시','기타'],EXCUSED=REASONS.slice(1);
  const SHORT={출석:'O',지각:'지',보강:'보',결석:'X',통보:'통',병결:'병',공결:'공',개인사정:'개',입시:'입',기타:'기'};
  const text=a=>!a?.state?'':a.state==='결석'&&a.reason?a.reason:a.state;
  // state가 빈 기록은 직원이 '미확인'으로 지운 것이다. 기록이 없는 것과 같이 본다.
  const kind=a=>!a?.state?'none':a.state==='결석'?(EXCUSED.includes(a.reason)?'excused':'absent'):a.state==='지각'?'late':'present';
  function stats(records){
    const n={present:0,late:0,makeup:0,absent:0,excused:0};
    for(const a of records){
      const k=kind(a);
      if(a.state==='보강')n.makeup++;else if(k!=='none')n[k]++;
    }
    const came=n.present+n.late+n.makeup,base=came+n.absent;
    return {...n,days:base+n.excused,rate:base?Math.round(1000*came/base)/10:null};
  }
  // 한 학생의 기록 중 이 반·이 기간 것만
  const of=(p,{branch,classroom,from,to})=>(p.attendance||[]).filter(a=>a.state&&a.date>=from&&a.date<=to&&(!classroom||a.lesson===classroom)&&(!branch||a.branch===branch));
  // 월별 출석표: 그 달에 한 명이라도 출결이 있는 날만 열로 만든다. 그 달에 다녔지만 지금은 반에 없는 학생도 함께 보여 준다(left).
  function month(people,{branch,classroom,ym}){
    const range={branch,classroom,from:ym+'-01',to:ym+'-31'},days=new Set(),rows=[];
    for(const p of people){
      if(p.branch!==branch)continue;
      const now=p.status==='등록'&&p.classroom===classroom,records=of(p,range);
      if(!now&&!records.length)continue;
      const cells={};
      for(const a of records){cells[a.date]=a;days.add(a.date);}
      rows.push({id:p.id,name:p.name,left:!now,cells,stats:stats(records)});
    }
    rows.sort((a,b)=>a.left-b.left||a.name.localeCompare(b.name,'ko'));
    return {days:[...days].sort(),rows};
  }
  const cell=v=>{const s=String(v??'');return '"'+(/^[=+\-@\t]/.test(s)?"'"+s:s).replace(/"/g,'""')+'"';};  // 엑셀이 수식으로 읽지 않게
  function csv(sheet){
    const head=['이름','학생번호',...sheet.days,'출석','지각','보강','결석','사유 결석','출석률(%)'];
    return '\ufeff'+[head,...sheet.rows.map(r=>[r.name,r.id,...sheet.days.map(d=>text(r.cells[d])),r.stats.present,r.stats.late,r.stats.makeup,r.stats.absent,r.stats.excused,r.stats.rate??''])]
      .map(line=>line.map(cell).join(',')).join('\r\n')+'\r\n';
  }
  const api={REASONS,EXCUSED,SHORT,text,kind,stats,of,month,csv,short:a=>SHORT[text(a)]||''};
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.Attendance=api;
})(this);
