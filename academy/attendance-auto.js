'use strict';
// 업무 홈의 자동 처리: 입구 태블릿 분원은 오늘 모든 반의 출석을 한 번 열고, 지난 수업은 입실하지 않은 학생을 결석으로 정리한다.
(()=>{
  const day=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul'}).format(new Date()),q=o=>new URLSearchParams(o).toString();
  const mine=session=>window.Academy&&session?.staff&&session.staff.branch!=='본부';
  // 로그인 직후의 자동 열기와 학생 등록 뒤의 열기가 겹치지 않게 한 줄로 세운다.
  let line=Promise.resolve();
  const queue=work=>{const run=line.then(work,work);line=run.catch(()=>{});return run;};
  // PC 날짜가 실제와 다르면 내일 수업을 열거나 오늘 수업을 지난 수업으로 정리하게 된다. 그럴 때는 멈추고 알린다.
  async function rightDay(branch){
    const real=(await Academy.api('class/day',{branch})).day;
    if(real!==day())throw Error('이 PC의 날짜('+day()+')가 실제 날짜('+real+')와 다릅니다. PC 시계를 맞춘 뒤 새로고침하세요.');
  }
  // 공유 진도의 오늘 시험 범위. 없거나 읽지 못하면 출석만 연다.
  async function shared(store,classroom,date){
    try{
      const room=await store.room(classroom),months=Object.keys(room.periods).sort();
      const month=months.find(k=>room.periods[k].first<=date&&date<=room.periods[k].last)||months.filter(k=>k<=date.slice(0,7)).at(-1)||months[0];
      if(!month)return {};
      const doc=await room.read(month);
      return {plan:doc.data.plan,batch:doc.data.batches.find(b=>b.first<=date&&date<=b.last)};
    }catch{return {};}
  }
  // 이미 열었거나 오늘 마감한 반은 건드리지 않는다. 같은 PC에서 오늘 이미 모두 열었으면 반복하지 않는다(force: 스위치를 켠 직후, 새 반을 만든 직후).
  window.autoOpenAttendance=(session,{force=false}={})=>queue(async()=>{
    if(!mine(session))return null;
    const branch=session.staff.branch,date=day(),doneKey='attendance-auto:'+branch;
    if(!force&&localStorage.getItem(doneKey)===date)return null;
    if(!(await Academy.api('kiosk-config?'+q({branch}))).enabled)return null;
    await rightDay(branch);
    const rooms=await Academy.api('class/rooms?'+q({branch})),result={opened:[],skipped:[],failed:[],manual:[]};
    let store=null;
    try{store=await dailyStore((await Academy.api('daily-settings')).key,branch);}catch{}
    for(const classroom of rooms){
      try{
        const r=await Academy.api('class/auto',{branch,classroom,...(store?await shared(store,classroom,date):{})});
        if(r.opened)result.opened.push(classroom);
        else{result.skipped.push(classroom);if(r.manual)result.manual.push(classroom);}  // manual: 태블릿을 켜기 전에 반별로 연 수업
      }catch(e){result.failed.push(classroom+' · '+e.message);}
    }
    if(!result.failed.length)localStorage.setItem(doneKey,date);
    return result;
  });
  // 어제까지 마감하지 않고 지나간 수업을 정리한다. 같은 PC에서 하루 한 번. 결석을 남긴 반을 알려 주고, 할 일이 없으면 빈 문자열.
  window.sweepAttendance=session=>queue(async()=>{
    if(!mine(session))return '';
    const branch=session.staff.branch,date=day(),key='attendance-sweep:'+branch;
    if(localStorage.getItem(key)===date)return '';
    await rightDay(branch);
    const done=await Academy.api('class/sweep',{branch});
    localStorage.setItem(key,date);
    if(!done.length)return '';
    const n=done.reduce((sum,x)=>sum+x.names.length,0),short=d=>Number(d.slice(5,7))+'/'+Number(d.slice(8));
    return '지난 수업에 입실하지 않은 '+n+'명을 결석으로 기록했습니다: '+done.slice(0,4).map(x=>short(x.date)+' '+x.classroom+' '+x.names.length+'명').join(', ')+(done.length>4?' 외':'')+'. 사유는 반 출석부에서 고를 수 있습니다.';
  });
  window.autoOpenSummary=r=>!r?'':[r.opened.length?'오늘 출석 자동 열기: '+r.opened.join(', '):'',
    r.failed.length?'열지 못한 반: '+r.failed.join(' / '):''].filter(Boolean).join(' · ');
})();
