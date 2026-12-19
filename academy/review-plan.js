'use strict';
// 데일리 객관식 오답(grades[].wrong) → 날짜별 복습 계획. 순수 함수만 둔다(브라우저·Node 공용).
(function(root){
  const INTERVALS=[1,3,7];      // 마지막 오답일 기준 복습일(간격 반복)
  const REPEAT_WINDOW=14;       // 이 기간 안에 2회 이상 틀리면 '반복 오답'
  const DAY=86400000;
  const toTime=d=>Date.parse(d+'T00:00:00Z');
  const fromTime=t=>new Date(t).toISOString().slice(0,10);
  const addDays=(d,n)=>fromTime(toTime(d)+n*DAY);
  const valid=d=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d)&&!Number.isNaN(toTime(d));
  const clean=w=>String(w??'').trim();

  // 같은 날 1차·재시험에서 같은 단어를 틀리면 하루 1회로 센다.
  function misses(grades){
    const byWord=new Map();
    for(const g of grades||[]){
      if(!g||g.kind!=='데일리'||!Array.isArray(g.wrong)||!valid(g.date))continue;
      for(const raw of g.wrong){
        const word=clean(raw);
        if(!word)continue;
        if(!byWord.has(word))byWord.set(word,new Set());
        byWord.get(word).add(g.date);
      }
    }
    return byWord;
  }

  // 자동 채점이 남긴 정답 뜻(grades[].meanings). 최근 기록을 우선한다.
  function meaningsOf(grades,today){
    const found=new Map();
    for(const g of [...(grades||[])].filter(g=>g?.kind==='데일리'&&valid(g.date)&&g.date<=today).sort((a,b)=>b.date.localeCompare(a.date)))
      for(const [w,m] of Object.entries(g.meanings||{}))if(!found.has(clean(w))&&clean(m))found.set(clean(w),clean(m));
    return found;
  }

  function build(grades,today,{days=7}={}){
    if(!valid(today))throw Error('기준일 형식이 올바르지 않습니다.');
    const words=[],meaning=meaningsOf(grades,today);
    for(const [word,dates] of misses(grades)){
      const list=[...dates].filter(d=>d<=today).sort();
      if(!list.length)continue;
      const last=list.at(-1);
      const recent=list.filter(d=>toTime(today)-toTime(d)<REPEAT_WINDOW*DAY);
      const reviews=INTERVALS.map(n=>addDays(last,n));
      words.push({word,meaning:meaning.get(word)||'',count:list.length,first:list[0],last,repeat:recent.length>=2,reviews});
    }
    words.sort((a,b)=>b.count-a.count||b.last.localeCompare(a.last)||a.word.localeCompare(b.word,'ko'));
    const schedule=[];
    for(let i=0;i<days;i++){
      const date=addDays(today,i);
      const due=words.filter(w=>w.reviews.includes(date)||(i===0&&w.repeat&&!w.reviews.includes(date)));
      schedule.push({date,words:due.map(w=>w.word)});
    }
    return {
      today,words,schedule,
      repeat:words.filter(w=>w.repeat).map(w=>w.word),
      tests:new Set((grades||[]).filter(g=>g?.kind==='데일리'&&valid(g.date)&&g.date<=today).map(g=>g.date)).size
    };
  }

  // 반 단위: 최근 N일 오답 상위 단어와 학생별 오늘 복습 수
  function classSummary(people,today,{window=7,limit=10}={}){
    const counts=new Map(),students=[];
    const since=addDays(today,-(window-1));
    for(const p of people||[]){
      const plan=build(p.grades,today,{days:1});
      for(const [word,dates] of misses(p.grades))
        if([...dates].some(d=>d>=since&&d<=today))counts.set(word,(counts.get(word)||0)+1);
      students.push({id:p.id,name:p.name,due:plan.schedule[0].words.length,repeat:plan.repeat.length});
    }
    const top=[...counts].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],'ko')).slice(0,limit).map(([word,students])=>({word,students}));
    students.sort((a,b)=>b.due-a.due||a.name.localeCompare(b.name,'ko'));
    return {since,top,students};
  }

  const weekday=d=>'일월화수목금토'[new Date(toTime(d)).getUTCDay()];
  const label=d=>Number(d.slice(5,7))+'/'+Number(d.slice(8))+'('+weekday(d)+')';

  // 학생에게 메신저로 보낼 수 있는 일반 텍스트
  function message(name,plan){
    const lines=[name+' 학생 어휘 오답 복습 플래너 ('+label(plan.today)+' 기준)'];
    if(!plan.words.length)return lines.concat('기록된 데일리 오답이 없습니다. 지금처럼 유지하세요!').join('\n');
    const withMeaning=w=>{const m=plan.words.find(x=>x.word===w)?.meaning;return m?w+'('+m+')':w;};
    for(const [i,s] of plan.schedule.entries())if(s.words.length)lines.push('· '+label(s.date)+' '+s.words.map(i===0?withMeaning:w=>w).join(', '));
    if(plan.repeat.length)lines.push('★ 반복 오답(매일 확인): '+plan.repeat.join(', '));
    lines.push('뜻을 가리고 말해 본 뒤, 틀린 단어는 3번 써 보세요.');
    return lines.join('\n');
  }

  const api={INTERVALS,REPEAT_WINDOW,addDays,build,classSummary,message,label};
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.ReviewPlan=api;
})(this);
