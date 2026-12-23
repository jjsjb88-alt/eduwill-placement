'use strict';
// 입구 태블릿: 로그인하지 않는다. 교직원 화면(반 출석부 → 입구 태블릿 연결)의 QR을 이 태블릿 카메라로 스캔하면 연결되고,
// 연결값을 이 기기에만 저장해 그날 출석 QR을 30초마다 바꿔 보여 준다.
(()=>{
  const $=id=>document.getElementById(id);
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const note=(t='',ok=false)=>{const n=$('notice');n.textContent=t;n.classList.toggle('ok',ok);};  // ok: 성공 안내(초록), 그 밖은 오류(빨강)
  // 연결 결과 안내는 20초 동안 남긴다(QR 교체가 바로 지우지 않게).
  let flashTimer=null,rotateNote='';
  const flash=(t,ok=false)=>{clearTimeout(flashTimer);note(t,ok);flashTimer=setTimeout(()=>{if($('notice').textContent===t)note();},20000);};
  const store='academy-kiosk';
  let stop=null,timer=null,tick=null,lock=null,retry=null,branch='',tablet='',shownAt=0,last='';
  const every=()=>window.Academy?.kiosk?.every||30000;
  const saved=()=>{try{const v=JSON.parse(localStorage.getItem(store)||'null');return v&&v.branch&&/^[0-9a-f]{32}$/.test(v.tablet||'')?v:null;}catch{return null;}};
  const today=()=>new Intl.DateTimeFormat('ko-KR',{month:'long',day:'numeric',weekday:'long',timeZone:'Asia/Seoul'}).format(new Date());

  function pairView(message=''){
    quit();
    $('kiosk').innerHTML='<div class="kiosk-wait kiosk-pair"><div class="brand"><strong>에듀윌</strong><span>편입</span></div><h1>입구 출석 태블릿 연결</h1>'+
      '<ol><li>교직원 PC에서 학사운영실 <b>반 출석부</b>를 엽니다.</li><li><b>입구 태블릿 연결</b>을 누릅니다.</li><li>화면에 나온 QR을 <b>이 태블릿의 카메라</b>로 스캔합니다.</li></ol>'+
      '<p>로그인은 필요 없습니다. 한 번 연결하면 이 태블릿에 저장되어 다시 켜도 그대로입니다.</p></div>';
    note(message);
  }
  // 연결이 바뀌면(교직원이 새로 연결) 이 태블릿의 저장값은 더 쓸 수 없다.
  // 다른 탭이 이미 새로 연결해 저장했으면 그 연결로 바꾸고, 저장값이 이 탭의 연결값일 때만 지운다.
  function disconnected(){
    const mine=tablet,kept=saved();
    if(kept&&kept.tablet!==mine){start(kept);return;}
    if(kept)localStorage.removeItem(store);
    pairView('연결이 끊겼습니다. 교직원이 다른 태블릿을 새로 연결했거나 연결을 바꿨습니다. 교직원 PC의 반 출석부에서 다시 연결하세요.');
  }
  function entryUrl(day){
    const url=new URL('student.html',location.href);
    url.search=new URLSearchParams({branch,v:'2',kiosk:'1'}).toString();
    url.hash=new URLSearchParams({code:day.code,n:day.nonce}).toString();
    return url.href;
  }
  function render(day){
    if(day.missing){disconnected();return;}
    const date=today();
    if(!day.code){
      last='';
      $('kiosk').innerHTML='<div class="kiosk-wait"><p class="over">'+esc(branch)+' · '+esc(date)+'</p><h1>오늘 출석이 아직 열리지 않았습니다</h1>'+
        '<p>교직원 PC에서 학사운영실 업무 홈이 열려 있으면(로그인하거나 켜 둔 화면의 날짜가 바뀌면) 오늘 수업 출석이 자동으로 열리고, 이 화면에 QR이 나타납니다.</p></div>';
    }else if(day.nonce!==last){
      last=day.nonce;shownAt=Date.now();
      $('kiosk').innerHTML='<div class="kiosk-board"><div><p class="over">'+esc(branch)+' · '+esc(date)+'</p><h1>휴대폰 카메라로<br>QR을 스캔하세요</h1>'+
        '<ol><li>처음 한 번만 <b>이름과 전화번호 뒷 4자리</b>를 입력하고 <b>이 폰 기억하기</b>를 켜 두세요.</li><li>다음부터는 이 QR을 스캔하고 <b>내 이름 버튼</b>만 누르면 출석됩니다.</li><li>QR은 30초마다 바뀝니다. 사진으로 찍은 QR은 곧 쓸 수 없습니다.</li></ol></div>'+
        '<div class="kiosk-qr"><img id="qr" alt="오늘 출석 QR"><progress id="left" max="100" value="100" aria-label="QR 교체까지 남은 시간"></progress><small id="clock"></small></div></div>';
      $('qr').src=Academy.qr(entryUrl(day));
    }
    const text=branch+' 입구 태블릿 · '+date,bar=document.querySelector('.kiosk-foot');
    if(bar)bar.textContent=text;
    else document.body.insertAdjacentHTML('beforeend','<div class="kiosk-foot">'+esc(text)+'</div>');
  }
  function progress(){
    const left=$('left');if(!left)return;
    const age=Date.now()-shownAt,rest=Math.max(0,every()-age);
    left.value=Math.round(100*rest/every());
    // 마지막 교체 뒤 75초가 지나면 입실할 수 없다(academy.rules). 그 전에 QR이 멈춘 것을 화면에 알린다.
    $('clock').textContent=age>2*every()?'QR이 바뀌지 않고 있습니다 · 인터넷 연결을 확인하세요':'다음 QR까지 '+Math.ceil(rest/1000)+'초';
  }
  async function keepAwake(){
    try{if(navigator.wakeLock&&!document.hidden)lock=await navigator.wakeLock.request('screen');}catch{}
  }
  function failed(err){
    if(err?.code==='permission-denied'){disconnected();return true;}
    return false;
  }
  function rotate(){
    if(!tablet)return;
    const mine=tablet;  // 늦게 끝난 이전 연결의 결과는 지금 연결에 쓰지 않는다
    // 다른 화면과 겹친 교체는 kiosk.js가 조용히 넘기고, 연결이 바뀐 것이 서버에서 확인된 거부만 여기로 온다.
    Academy.kiosk.rotate(branch,mine).then(()=>{if(mine!==tablet)return;if(rotateNote&&$('notice').textContent===rotateNote)note();rotateNote='';}).catch(err=>{
      if(mine!==tablet||failed(err))return;
      rotateNote='QR을 바꾸지 못했습니다. 인터넷 연결을 확인하세요. '+(err.code||err.message);note(rotateNote);
    });
  }
  function quit(){stop?.();clearInterval(timer);clearInterval(tick);clearTimeout(retry);stop=null;tablet='';lock?.release?.().catch(()=>{});document.querySelector('.kiosk-foot')?.remove();}
  function start(pairing){
    quit();
    branch=pairing.branch;tablet=pairing.tablet;last='';note();
    const mine=tablet;
    // 서버가 확인한 QR만 보여 주므로 받기 전에는 빈 화면 대신 안내를 둔다.
    $('kiosk').innerHTML='<div class="kiosk-wait"><p class="over">'+esc(branch)+' · '+esc(today())+'</p><h1>출석 QR을 불러오는 중입니다</h1><p>잠시 뒤에도 그대로이면 태블릿의 인터넷 연결을 확인하세요.</p></div>';
    stop=Academy.kiosk.watch(branch,render,err=>{
      if(mine!==tablet||failed(err))return;
      note('QR 정보를 받지 못했습니다. 인터넷 연결을 확인하세요. 잠시 후 다시 시도합니다. '+(err.code||err.message));
      const again=saved();retry=setTimeout(()=>{if(again)start(again);},30000);
    },tablet);
    rotate();
    timer=setInterval(rotate,every());
    tick=setInterval(progress,500);
    keepAwake();
  }
  // 교직원 화면의 연결 QR: kiosk.html#b=분원&p=토큰(2분 동안 한 번). 받은 연결값을 저장하고 주소창에서 토큰을 지운다.
  async function pair(b,p){
    history.replaceState(null,'',location.pathname+location.search);
    pairView('연결하는 중입니다…');
    try{
      const value={branch:b,tablet:await Academy.kiosk.claim(b,p)};
      localStorage.setItem(store,JSON.stringify(value));
      start(value);
      flash('이 태블릿을 '+b+' 입구 태블릿으로 연결했습니다.',true);
    }catch(err){
      const kept=saved();
      if(kept){start(kept);flash(err.message+' 기존 연결('+kept.branch+')로 계속 표시합니다.');}
      else pairView(err.message);
    }
  }
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&tablet){keepAwake();rotate();}});
  const hash=new URLSearchParams(location.hash.slice(1));
  if(hash.get('p'))pair(hash.get('b')||'',hash.get('p'));
  else if(saved())start(saved());
  else pairView();
})();
