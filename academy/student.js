'use strict';
const query=new URLSearchParams(location.search), room=query.get('room')||'', storeKey='class:'+room, legacyKey='bupyeong:'+room;
const fixed=window.Academy&&query.get('v')==='2';
const hashed=new URLSearchParams(location.hash.slice(1));
let scanned=fixed&&hashed.get('code'), nonce=fixed&&/^[0-9a-f]{16}$/.test(hashed.get('n')||'')?hashed.get('n'):'';
// 이 폰 기억하기: 분원별로 반 고정 링크와 입실 확인값을 이 기기에만 저장한다(입구 태블릿 QR을 스캔하고 이름 버튼 한 번으로 입실).
const deviceKey='academy-device:'+(query.get('branch')||'');
const rememberedNow=()=>{try{const v=JSON.parse(localStorage.getItem(deviceKey)||'null');return v&&/^[0-9a-f]{40}$/.test(v.room)&&v.pin?v:null;}catch{return null;}};
// 입구 태블릿 QR에는 반 정보가 없다. 이름·뒷자리(또는 기억된 값)로 입실하면 입실 기록이 반을 알려 주고, 그 반 화면으로 옮긴다.
const kioskEntry=fixed&&!room&&query.get('kiosk')==='1'&&!!nonce;
// QR 시간이 지나 다시 스캔하면(카메라 앱은 새 탭을 연다) 방금 입력한 값을 3분 동안 이어 써서 바로 입실한다.
const draftKey='academy-draft:'+(query.get('branch')||'');
function readDraft(){try{const v=JSON.parse(localStorage.getItem(draftKey)||'null');if(v&&v.pin&&Date.now()-v.at<180000)return v;}catch{}localStorage.removeItem(draftKey);return null;}
let autoTried=false;
if(fixed&&location.hash)history.replaceState(null,'',location.pathname+location.search);
// 이전 저장 키로 입실한 학생이 다시 입실하지 않도록 한 번 옮긴다.
if(!sessionStorage.getItem(storeKey)&&sessionStorage.getItem(legacyKey))sessionStorage.setItem(storeKey,sessionStorage.getItem(legacyKey));
sessionStorage.removeItem(legacyKey);
let token=sessionStorage.getItem(storeKey)||'', current=null, busy=false;
function intro(label,title){return '<p class="over">'+esc(label)+'</p><h1>'+esc(title)+'</h1>';}
// 입실 확인: 기본은 이름 + 전화번호 뒷 4자리('n:이름:뒷자리'. 학사운영실과 같은 계산을 쓴다).
// 뒷자리가 등록되지 않았거나 반에 같은 이름·뒷자리가 있으면 선생님이 알려 준 개인 입실번호로 입실한다.
const credential=(name,tail)=>Academy.entryKey(name,tail);
let byPin=!window.Academy;  // 로컬 server.py는 기존 입실번호 방식
// 기억하기: 다른 학생으로 기억된 폰이면 바꾸기 전에 묻는다(친구 폰을 빌려 입실한 경우).
// label: 입실 기록의 이름(입실번호로 기억한 폰도 '○○ 학생으로 입실' 버튼에 이름이 보이게).
const shown=v=>v?.label||v?.name||'';
function rememberDevice(link,ident,keep,label){
  let cur=null;try{cur=JSON.parse(localStorage.getItem(deviceKey)||'null');}catch{}
  const same=cur&&(cur.pin===ident.pin||!!cur.name&&!!ident.name&&credential(cur.name,cur.tail)===ident.pin);
  if(!keep){if(same)localStorage.removeItem(deviceKey);return;}
  if(cur&&!same&&!confirm('이 폰은 '+(shown(cur)||'다른 학생')+' 학생으로 기억되어 있습니다. '+(label||ident.name||'지금 입실한 학생')+' 학생으로 바꿀까요?\n친구 폰을 빌렸다면 [취소]를 누르세요.'))return;
  localStorage.setItem(deviceKey,JSON.stringify({room:link,...ident,...(label?{label}:{})}));
}
function deviceNote(){
  if(!fixed)return;
  let v=null;try{v=JSON.parse(localStorage.getItem(deviceKey)||'null');}catch{}
  if(!v||v.room!==room)return;
  $('content').insertAdjacentHTML('beforeend','<p class="device-note">이 폰은 <b>'+esc(shown(v)||'입실번호')+'</b>(으)로 기억되어 있어 입구 태블릿 QR을 스캔하고 버튼 한 번으로 입실합니다. <button type="button" class="link-button" id="forget">내가 아니면 기억 지우기</button></p>');
  $('forget').onclick=()=>{localStorage.removeItem(deviceKey);$('forget').parentElement.textContent='이 폰의 기억을 지웠습니다. 다음에는 이름과 전화번호 뒷자리를 입력하세요.';};
}
let other=false;  // '다른 학생이에요': 기억된 값 대신 빈 입력 칸
function login(){
  const remembered=rememberedNow(),draft=kioskEntry?readDraft():null;
  const mem=other?null:kioskEntry?remembered:remembered?.room===room?remembered:null,saved=draft||mem;
  if(saved&&!saved.pin.startsWith('n:'))byPin=true;
  // 기억된 폰은 이름이 적힌 버튼을 한 번 눌러 입실한다(친구 폰을 빌려 쓴 경우 엉뚱한 학생으로 바로 입실되지 않게).
  const quick=!!(mem&&!draft&&fixed&&nonce&&/^[0-9]{6}$/.test(scanned||''));
  const who=byPin?'<label>개인 입실번호<input id="pin" autocomplete="off" maxlength="12" required></label>':
    '<label>이름<input id="name" autocomplete="name" maxlength="50" required></label><label>전화번호 뒷 4자리<input id="tail" inputmode="numeric" autocomplete="off" maxlength="4" pattern="[0-9]{4}" required></label>';
  const ask=byPin?'개인 입실번호':'이름과 전화번호 뒷 4자리';
  $('content').innerHTML=intro('출석 확인','오늘 수업 입실')+'<p class="lead">'+ask+'를 입력하세요.</p><form class="studentcard" id="login">'+who+
    (fixed?'<label class="remember"><input type="checkbox" id="remember" checked> 이 폰 기억하기 <small>내 폰일 때만 · 다음부터 QR 스캔 후 버튼 한 번</small></label>':'')+
    '<button type="submit" class="primary">입실하고 출석 기록</button><button type="button" class="link-button" id="switch-mode"'+(window.Academy?'':' hidden')+'>'+(byPin?'이름과 전화번호 뒷자리로 입실':'선생님께 받은 입실번호로 입실')+'</button></form>';
  $('switch-mode').onclick=()=>{byPin=!byPin;const code=$('attendance-code')?.value;scanned=code||scanned;login();};
  if(saved){if(byPin){if(!saved.pin.startsWith('n:'))$('pin').value=saved.pin;}else if(saved.name){$('name').value=saved.name;$('tail').value=saved.tail||'';}}
  if(saved&&saved===draft&&$('remember'))$('remember').checked=!!draft.keep;
  // 다른 학생이 이미 기억된 폰을 빌려 쓰는 경우: 기본으로 기억하지 않는다(주인 폰의 기억을 덮어쓰지 않음).
  if(other&&remembered&&$('remember'))$('remember').checked=false;
  if(fixed){
    const valid=/^[0-9]{6}$/.test(scanned);
    $('content').querySelector('.lead').textContent=valid?'교실 QR을 읽었습니다. '+ask+'를 입력하세요.':ask+'와 교실 화면의 인증번호를 입력하세요.';
    $('login').querySelector('button[type=submit]').insertAdjacentHTML('beforebegin','<label>오늘의 출석 인증번호<input id="attendance-code" inputmode="numeric" autocomplete="off" maxlength="6" pattern="[0-9]{6}" placeholder="인증번호 6자리" required></label>');
    if(valid)$('attendance-code').value=scanned;
    if(nonce)$('content').querySelector('.lead').textContent='입구 태블릿 QR을 읽었습니다.'+(draft?' 입실 중입니다…':quick?'':' '+ask+'를 입력하세요.');
    scanned=null;
  }
  if(quick){
    const form=$('login');
    form.classList.add('quick');
    form.querySelectorAll('label').forEach(l=>{l.hidden=true;});
    form.querySelector('button[type=submit]').textContent=(shown(mem)||'기억된 학생')+' 학생으로 입실';
    $('switch-mode').textContent='다른 학생이에요';
    $('switch-mode').onclick=()=>{other=true;byPin=false;scanned=$('attendance-code').value||scanned;notice();login();};
    $('content').querySelector('.lead').textContent='입구 태블릿 QR을 읽었습니다. 이 폰에 기억된 학생이 맞으면 아래 버튼을 누르세요.';
  }
  $('login').onsubmit=async e=>{e.preventDefault();if(busy)return;busy=true;try{
    const name=byPin?'':$('name').value.trim(),tail=byPin?'':$('tail').value.trim();
    const pin=byPin?$('pin').value:credential(name,tail),ident=byPin?{pin}:{pin,name,tail},keep=!!$('remember')?.checked;
    if(kioskEntry)localStorage.setItem(draftKey,JSON.stringify({...ident,keep,at:Date.now()}));
    let res;
    try{res=await api('/api/join',{room,entry:query.get('entry'),pin,...(fixed?{code:$('attendance-code').value,...(nonce?{nonce}:{})}:{})});}
    catch(err){if(!/QR 유효 시간/.test(err.message))localStorage.removeItem(draftKey);throw err;}
    localStorage.removeItem(draftKey);
    const link=/^[0-9a-f]{40}$/.test(res.state.room||'')?res.state.room:room;
    if(fixed)rememberDevice(link,ident,keep,res.state.name);
    nonce='';
    if(link!==room){  // 태블릿 QR로 입실: 내 반 화면으로 옮긴다
      sessionStorage.setItem('class:'+link,res.token);
      location.replace(location.pathname+'?'+new URLSearchParams({branch:query.get('branch'),room:link,v:'2'}));
      return;
    }
    token=res.token;sessionStorage.setItem(storeKey,token);notice();render(res.state);
  }catch(e){notice(e.message);}finally{busy=false;}};
  // QR 시간이 지나 다시 스캔한 경우: 방금 입력한 값으로 바로 입실한다(기억된 폰은 위 버튼으로).
  if(!autoTried&&fixed&&nonce&&draft&&$('attendance-code').value){autoTried=true;$('login').requestSubmit();}
}
// 채점 직후 오답 확인. 구형 정답표 수업은 통과 전까지 정답 뜻이 비어 온다.
function reviewCard(items){
  const day=n=>{const d=new Date(Date.now()+n*864e5);return new Intl.DateTimeFormat('ko-KR',{month:'numeric',day:'numeric',weekday:'short',timeZone:'Asia/Seoul'}).format(d);};
  const plan='<p class="muted">복습 일정: '+[1,3,7].map(day).join(' · ')+' (틀린 단어를 뜻을 가리고 다시 확인하세요)</p>';
  if(!items.length)return '<p class="muted">틀린 단어는 오답 복습 플래너에 자동으로 담깁니다.</p>'+plan;
  return '<div class="review-list"><p class="over">틀린 단어 '+items.length+'개</p><ul>'+items.map(r=>'<li><b>'+esc(r.word)+'</b>'+
    (r.answer?' <span>정답 '+esc(r.answer)+'</span>':'')+(r.chosen?' <small>내 답 '+esc(r.chosen)+'</small>':' <small>미응답</small>')+'</li>').join('')+'</ul>'+
    (items.some(r=>!r.answer)?'<p class="muted">재시험을 통과하면 정답 뜻이 표시됩니다.</p>':'')+'</div>'+plan;
}
function render(s){
  current=s;
  const attempt=s.attempt,last=s.scores.at(-1);
  const head=intro((s.classLabel||'어휘 데일리 수업')+' · '+s.day,(attempt||s.title)?(s.title||'어휘 데일리'):'오늘 수업')+'<p class="lead"><b>'+esc(s.name)+'</b> <small>'+esc(s.id)+'</small> · '+ktime(s.arrived)+' 출석'+(s.submitted?' · '+ktime(s.submitted)+' 제출 완료':'')+'</p>';
  if(s.pending){
    $('content').innerHTML=head+'<div class="studentcard"><h2>'+(s.submitted?'답안 저장 완료':'출석 접수 완료')+'</h2><p>교직원 화면과 연결되면 결과가 자동으로 표시됩니다.</p></div>';
    deviceNote();
  }else if(attempt && s.opened){
    $('content').innerHTML=head+'<form id="exam"><div class="testmeta"><b>'+attempt.number+'차 응시</b><span>'+s.count+'문항 · '+s.cutoff+'점 이상 통과</span><span id="answered" aria-live="polite">0 / '+s.count+'</span><progress max="'+s.count+'" value="0" aria-label="응답 문항 수"></progress></div>'+attempt.questions.map((q,i)=>'<fieldset><legend><small>'+String(i+1).padStart(2,'0')+'</small>'+esc(q.word)+'</legend><div class="answers">'+q.choices.map((c,j)=>'<label><input type="radio" required name="q'+i+'" value="'+j+'">'+esc(c)+'</label>').join('')+'</div></fieldset>').join('')+'<button class="primary" type="submit">답안 제출하고 채점</button></form>';
    // 새로고침·화면 갱신으로 고른 답이 사라지지 않도록 이 탭에 임시 저장한다(같은 문항일 때만 복원).
    const draft='draft:'+room+':'+s.id+':'+attempt.id,words=attempt.questions.map(q=>q.word).join('|');
    try{
      const saved=JSON.parse(sessionStorage.getItem(draft)||'null');
      if(saved&&saved.words===words)saved.answers.forEach((v,i)=>{if(!Number.isInteger(v))return;const box=$('exam').querySelector('input[name="q'+i+'"][value="'+Number(v)+'"]');if(box)box.checked=true;});
    }catch{sessionStorage.removeItem(draft);}
    $('exam').onchange=()=>{
      const values=new FormData($('exam'));
      sessionStorage.setItem(draft,JSON.stringify({words,answers:attempt.questions.map((_,i)=>values.has('q'+i)?Number(values.get('q'+i)):null)}));
      const n=$('exam').querySelectorAll('input:checked').length;
      $('answered').textContent=n+' / '+s.count;
      $('exam').querySelector('progress').value=n;
    };
    $('exam').onchange();
    $('exam').onsubmit=async e=>{e.preventDefault();const values=new FormData(e.target);
      if(await run('submit',{attemptId:attempt.id,answers:attempt.questions.map((_,i)=>Number(values.get('q'+i)))}))sessionStorage.removeItem(draft);};
  }else{
    const pass=last!==undefined && last>=s.cutoff;
    const title=last!==undefined?(pass?'통과했습니다':'재시험 대상입니다'):(s.title?'시험을 시작할 수 있습니다':'출석했습니다');
    const sub=!s.opened?'오늘 입실·응시가 마감됐습니다.':last!==undefined?('통과 기준 '+s.cutoff+'점'):s.title?(s.count+'문항 · '+s.cutoff+'점 이상 통과'):'선생님이 시험을 열면 이 화면에 표시됩니다.';
    $('content').innerHTML=head+'<div class="studentcard"><p class="over">'+(last!==undefined?'채점 결과':'수업 안내')+'</p>'+(last!==undefined?'<strong class="result-score">'+last+'<small>점</small></strong>':'')+'<h2>'+esc(title)+'</h2><p>'+esc(sub)+'</p>'+(last!==undefined&&last<100?reviewCard(s.review||[]):'')+(s.scores.length>1?'<p class="muted">응시 기록 '+s.scores.map((x,i)=>(i+1)+'차 '+x+'점').join(' · ')+'</p>':'')+(s.opened&&s.title&&!pass?'<button id="start" class="primary">'+(last!==undefined?'재시험 시작':'시험 시작')+'</button>':'')+'</div>';
    deviceNote();
    if($('start'))$('start').onclick=()=>run('start',{});
  }
}
async function run(action,payload){
  if(busy)return;busy=true;
  try{const s=await api('/api/student/'+action,payload,token);notice();render(s);window.scrollTo(0,0);return true;}catch(e){notice(e.message);return false;}finally{busy=false;}
}
async function restore(){
  if(!token){login();return;}
  try{const s=await api('/api/student/state',undefined,token);if(s.room!==room)throw new Error('입실 QR을 확인하세요.');render(s);}
  catch(e){if(fixed){sessionStorage.removeItem(storeKey);token='';}login();if(!fixed||/반이 바뀌었습니다/.test(e.message))notice(e.message);}
}
if(kioskEntry)login();else restore();
if(window.Academy){
  // 같은 탭에서 태블릿 QR을 다시 스캔한 경우(주소의 # 부분만 바뀜): 새 확인값으로 다시 시도한다.
  if(kioskEntry)window.addEventListener('hashchange',()=>{
    const next=new URLSearchParams(location.hash.slice(1));
    history.replaceState(null,'',location.pathname+location.search);
    if(busy||!/^[0-9]{6}$/.test(next.get('code')||'')||!/^[0-9a-f]{16}$/.test(next.get('n')||''))return;
    scanned=next.get('code');nonce=next.get('n');autoTried=false;notice();login();
  });
  if(fixed&&!kioskEntry)window.addEventListener('hashchange',()=>{
    const next=new URLSearchParams(location.hash.slice(1));
    history.replaceState(null,'',location.pathname+location.search);
    if(!token&&/^[0-9]{6}$/.test(next.get('code'))){scanned=next.get('code');nonce=/^[0-9a-f]{16}$/.test(next.get('n')||'')?next.get('n'):'';notice();login();}
  });
  window.addEventListener('academy-student',e=>{
    if(!busy&&JSON.stringify(e.detail)!==JSON.stringify(current))render(e.detail);
  });
  window.addEventListener('academy-closed',e=>{sessionStorage.removeItem(storeKey);token='';current=null;login();notice(e.detail||'수업이 마감되었습니다.');});
}else if(!window.Academy)setInterval(async()=>{if(!token||busy||!current||current.attempt)return;
  try{const s=await api('/api/student/state',undefined,token);if(!busy&&JSON.stringify(s)!==JSON.stringify(current))render(s);}catch(e){notice(e.message);}
},3000);
