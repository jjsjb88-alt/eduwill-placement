'use strict';
// 입구 태블릿을 쓰는 분원: 교직원이 업무 홈에 로그인하면 오늘 모든 반의 출석을 한 번 연다.
// 이미 열었거나 오늘 마감한 반은 건드리지 않는다. 공유 진도가 있으면 반 출석부의 '출석 열기'와 같이 먼저 연결한다.
// 같은 PC에서 오늘 이미 모두 열었으면 업무 홈을 다시 열어도 반복하지 않는다(force: 반 출석부 스위치).
window.autoOpenAttendance=async function(session,{force=false}={}){
  if(!window.Academy||!session?.staff||session.staff.branch==='본부')return null;
  const branch=session.staff.branch,q=o=>new URLSearchParams(o).toString();
  const date=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul'}).format(new Date());
  const doneKey='attendance-auto:'+branch;
  if(!force&&localStorage.getItem(doneKey)===date)return null;
  if(!(await Academy.api('kiosk-config?'+q({branch}))).enabled)return null;
  const rooms=await Academy.api('class/rooms?'+q({branch}));
  const result={opened:[],skipped:[],failed:[],manual:[]};
  let store=null;
  for(const classroom of rooms){
    const data={branch,classroom,date};
    try{
      const board=await Academy.api('class/board?'+q(data));
      if(board.opened||board.started){
        result.skipped.push(classroom);
        if(board.opened&&!board.kiosk)result.manual.push(classroom);  // 태블릿을 켜기 전에 반별로 연 수업
        continue;
      }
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
    }catch(e){
      // 다른 교직원이 같은 반을 동시에 연 경우는 실패가 아니다.
      try{const again=await Academy.api('class/board?'+q(data));if(again.opened||again.started){result.skipped.push(classroom);continue;}}catch{}
      result.failed.push(classroom+' · '+e.message);
    }
  }
  if(!result.failed.length)localStorage.setItem(doneKey,date);
  return result;
};
// 어제까지 마감하지 않고 지나간 수업을 정리한다: 시험이 있었거나 절반 이상 입실한 수업은 입실하지 않은 학생을 결석으로 남기고 닫는다.
// 같은 PC에서 하루 한 번. 결석을 남긴 반을 알려 주고, 할 일이 없으면 빈 문자열.
window.sweepAttendance=async function(session){
  if(!window.Academy||!session?.staff||session.staff.branch==='본부')return '';
  const branch=session.staff.branch,date=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul'}).format(new Date()),key='attendance-sweep:'+branch;
  if(localStorage.getItem(key)===date)return '';
  const done=await Academy.api('class/sweep',{branch});
  localStorage.setItem(key,date);
  if(!done.length)return '';
  const n=done.reduce((sum,x)=>sum+x.names.length,0),short=d=>Number(d.slice(5,7))+'/'+Number(d.slice(8));
  return '지난 수업에 입실하지 않은 '+n+'명을 결석으로 기록했습니다: '+done.slice(0,4).map(x=>short(x.date)+' '+x.classroom+' '+x.names.length+'명').join(', ')+(done.length>4?' 외':'')+'. 사유는 반 출석부에서 고를 수 있습니다.';
};
window.autoOpenSummary=r=>!r?'':[r.opened.length?'오늘 출석 자동 열기: '+r.opened.join(', '):'',
  r.failed.length?'열지 못한 반: '+r.failed.join(' / '):''].filter(Boolean).join(' · ');
