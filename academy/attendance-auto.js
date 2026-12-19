'use strict';
// 입구 태블릿을 쓰는 분원: 교직원이 업무 홈에 로그인하면 오늘 모든 반의 출석을 한 번 연다.
// 이미 열었거나 오늘 마감한 반은 건드리지 않는다. 공유 진도가 있으면 반 출석부의 '출석 열기'와 같이 먼저 연결한다.
window.autoOpenAttendance=async function(session){
  if(!window.Academy||!session?.staff||session.staff.branch==='본부')return null;
  const branch=session.staff.branch,q=o=>new URLSearchParams(o).toString();
  if(!(await Academy.api('kiosk-config?'+q({branch}))).enabled)return null;
  const date=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul'}).format(new Date());
  const rooms=await Academy.api('class/rooms?'+q({branch}));
  const result={opened:[],skipped:[],failed:[]};
  let store=null;
  for(const classroom of rooms){
    const data={branch,classroom,date};
    try{
      const board=await Academy.api('class/board?'+q(data));
      if(board.opened||board.started){result.skipped.push(classroom);continue;}
      try{
        store??=await dailyStore((await Academy.api('daily-settings')).key,branch);
        const room=await store.room(classroom);
        const months=Object.keys(room.periods).sort();
        const month=months.find(k=>room.periods[k].first<=date&&date<=room.periods[k].last)||months.filter(k=>k<=date.slice(0,7)).at(-1)||months[0];
        if(month){
          const doc=await room.read(month);
          const batch=doc.data.batches.find(b=>b.first<=date&&date<=b.last);
          await Academy.api('class/sync',{...data,group:classroom,version:doc.version,plan:doc.data.plan,batch});
        }
      }catch{}  // 공유 진도가 없으면 출석만 연다.
      await Academy.api('class/open',{...data,cutoff:80});
      result.opened.push(classroom);
    }catch(e){result.failed.push(classroom+' · '+e.message);}
  }
  return result;
};
window.autoOpenSummary=r=>!r?'':[r.opened.length?'오늘 출석 자동 열기: '+r.opened.join(', '):'',
  r.failed.length?'열지 못한 반: '+r.failed.join(' / '):''].filter(Boolean).join(' · ');
