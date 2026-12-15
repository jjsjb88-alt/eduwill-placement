'use strict';
const query=new URLSearchParams(location.search), room=query.get('room')||'', storeKey='bupyeong:'+room;
let token=sessionStorage.getItem(storeKey)||'', current=null, busy=false;
function intro(label,title){return '<p class="over">'+esc(label)+'</p><h1>'+esc(title)+'</h1>';}
function login(){
  $('content').innerHTML=intro('편입 학습실','오늘 수업 입실')+'<p class="lead">선생님께 받은 개인 입실번호를 입력하세요.</p><form class="studentcard" id="login"><label>개인 입실번호<input id="pin" autocomplete="off" maxlength="12" required></label><button type="submit" class="primary">입실하고 출석 기록</button></form>';
  $('login').onsubmit=async e=>{e.preventDefault();if(busy)return;busy=true;try{
    const res=await api('/api/join',{room,entry:query.get('entry'),pin:$('pin').value});
    token=res.token;sessionStorage.setItem(storeKey,token);notice();render(res.state);
  }catch(e){notice(e.message);}finally{busy=false;}};
}
function render(s){
  current=s;
  const attempt=s.attempt,last=s.scores.at(-1);
  const head=intro((s.classLabel||'부평 오전반')+' · '+s.day,(attempt||s.title)?(s.title||'어휘 데일리'):'오늘 수업')+'<p class="lead">응시자 <b>'+esc(s.name)+'</b> #'+esc(s.id)+' · '+ktime(s.arrived)+' 출석'+(s.submitted?' · '+ktime(s.submitted)+' 제출 완료':'')+'</p>';
  if(s.pending){
    $('content').innerHTML=head+'<div class="studentcard"><h2>'+(s.submitted?'답안 저장 완료':'출석 접수 완료')+'</h2><p>교직원 화면과 연결되면 결과가 자동으로 표시됩니다.</p></div>';
  }else if(attempt && s.opened){
    $('content').innerHTML=head+'<form id="exam"><div class="testmeta"><b>'+attempt.number+'차 응시</b><span>'+s.count+'문항 · '+s.cutoff+'점 이상 통과</span></div>'+attempt.questions.map((q,i)=>'<fieldset><legend><small>'+String(i+1).padStart(2,'0')+'</small>'+esc(q.word)+'</legend><div class="answers">'+q.choices.map((c,j)=>'<label><input type="radio" required name="q'+i+'" value="'+j+'">'+esc(c)+'</label>').join('')+'</div></fieldset>').join('')+'<button class="primary" type="submit">답안 제출하고 채점</button></form>';
    $('exam').onsubmit=e=>{e.preventDefault();const values=new FormData(e.target);run('submit',{attemptId:attempt.id,answers:attempt.questions.map((_,i)=>Number(values.get('q'+i)))});};
  }else{
    const pass=last!==undefined && last>=s.cutoff;
    const title=last!==undefined?(pass?'통과했습니다':'재시험 대상입니다'):(s.title?'시험을 시작할 수 있습니다':'출석했습니다');
    const sub=!s.opened?'오늘 입실·응시가 마감됐습니다.':last!==undefined?('최근 '+last+'점 · 통과 기준 '+s.cutoff+'점'):s.title?(s.count+'문항 · '+s.cutoff+'점 이상 통과'):'선생님이 시험을 열면 이 화면에 표시됩니다.';
    $('content').innerHTML=head+'<div class="studentcard"><p class="over">'+(last!==undefined?'채점 결과':'수업 안내')+'</p><h2>'+esc(title)+'</h2><p>'+esc(sub)+'</p>'+(s.scores.length>1?'<p class="muted">응시 기록 '+s.scores.map((x,i)=>(i+1)+'차 '+x+'점').join(' · ')+'</p>':'')+(s.opened&&s.title&&!pass?'<button id="start" class="primary">'+(last!==undefined?'재시험 시작':'시험 시작')+'</button>':'')+'</div>';
    if($('start'))$('start').onclick=()=>run('start',{});
  }
}
async function run(action,payload){
  if(busy)return;busy=true;
  try{const s=await api('/api/student/'+action,payload,token);notice();render(s);window.scrollTo(0,0);}catch(e){notice(e.message);}finally{busy=false;}
}
async function restore(){
  if(!token){login();return;}
  try{const s=await api('/api/student/state',undefined,token);if(s.room!==room)throw new Error('입실 QR을 확인하세요.');render(s);}
  catch(e){notice(e.message);login();}
}
restore();
if(window.Academy){
  window.addEventListener('academy-student',e=>{
    if(!busy&&JSON.stringify(e.detail)!==JSON.stringify(current))render(e.detail);
  });
  window.addEventListener('academy-closed',()=>{sessionStorage.removeItem(storeKey);login();notice('수업이 마감되었습니다.');});
}else setInterval(async()=>{if(!token||busy||!current||current.attempt)return;
  try{const s=await api('/api/student/state',undefined,token);if(!busy&&JSON.stringify(s)!==JSON.stringify(current))render(s);}catch(e){notice(e.message);}
},3000);
