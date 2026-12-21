'use strict';
// 입구 태블릿: 태블릿 전용 계정으로 로그인해 두면 그날 출석 QR을 30초마다 바꿔 보여 준다.
(()=>{
  const $=id=>document.getElementById(id);
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const note=(t='')=>{$('notice').textContent=t;};
  let stop=null,timer=null,tick=null,lock=null,branch='',shownAt=0,last='';
  const every=()=>window.Academy?.kiosk?.every||30000;

  function loginView(message=''){
    $('kiosk').innerHTML='<form class="kiosk-login" id="login"><div class="brand"><strong>에듀윌</strong><span>편입</span></div>'+
      '<h1>입구 출석 태블릿</h1><p class="note">분원의 <b>입구 태블릿 전용 계정</b>으로 한 번 로그인하면 계속 유지됩니다. 교직원 계정은 쓸 수 없습니다.</p>'+
      '<label>태블릿 아이디<input name="login" required autocomplete="username"></label>'+
      '<label>암호<input name="password" type="password" required autocomplete="current-password"></label>'+
      '<button class="primary">로그인</button></form>';
    note(message);
    $('login').onsubmit=async e=>{
      e.preventDefault();
      const f=Object.fromEntries(new FormData(e.target));
      try{await Academy.api('login',f);await start();}catch(err){note(err.message);}
    };
  }
  function entryUrl(day){
    const url=new URL('student.html',location.href);
    url.search=new URLSearchParams({branch,v:'2',kiosk:'1'}).toString();
    url.hash=new URLSearchParams({code:day.code,n:day.nonce}).toString();
    return url.href;
  }
  function render(day){
    const date=new Intl.DateTimeFormat('ko-KR',{month:'long',day:'numeric',weekday:'long',timeZone:'Asia/Seoul'}).format(new Date());
    const foot='<div class="kiosk-foot"><span>'+esc(branch)+' 입구 태블릿 · '+esc(date)+'</span><button type="button" id="logout">태블릿 로그아웃</button></div>';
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
    // 바닥줄은 한 번만 만든다(30초마다 다시 그리면 로그아웃 암호를 입력하던 칸이 사라짐).
    const bar=document.querySelector('.kiosk-foot');
    if(bar)bar.querySelector('span').textContent=branch+' 입구 태블릿 · '+date;
    else{document.body.insertAdjacentHTML('beforeend',foot);$('logout').onclick=askLogout;}
  }
  // 로그아웃은 태블릿 계정 암호를 다시 입력해야 한다(지나가던 학생이 눌러 QR이 사라지는 일을 막는다).
  function askLogout(){
    if($('logout-form'))return;
    document.querySelector('.kiosk-foot').insertAdjacentHTML('beforeend','<form id="logout-form" class="logout-form"><label>태블릿 암호<input id="logout-password" type="password" required autocomplete="current-password"></label>'+
      '<button class="primary">로그아웃</button><button type="button" id="logout-cancel">취소</button></form>');
    const close=()=>$('logout-form')?.remove();
    $('logout-cancel').onclick=close;
    const timer=setTimeout(close,30000);
    $('logout-password').focus();
    $('logout-form').onsubmit=async e=>{
      e.preventDefault();
      try{await Academy.api('kiosk-logout',{password:$('logout-password').value});clearTimeout(timer);quit();loginView('로그아웃했습니다.');}
      catch(err){note(err.message);$('logout-password').value='';}
    };
  }
  function progress(){
    const left=$('left');if(!left)return;
    const rest=Math.max(0,every()-(Date.now()-shownAt));
    left.value=Math.round(100*rest/every());
    $('clock').textContent='다음 QR까지 '+Math.ceil(rest/1000)+'초';
  }
  async function keepAwake(){
    try{if(navigator.wakeLock&&!document.hidden)lock=await navigator.wakeLock.request('screen');}catch{}
  }
  function rotate(){Academy.kiosk.rotate(branch).then(()=>note()).catch(err=>note('QR을 바꾸지 못했습니다. 인터넷 연결을 확인하세요. '+err.message));}
  function quit(){stop?.();clearInterval(timer);clearInterval(tick);stop=null;lock?.release?.().catch(()=>{});document.querySelector('.kiosk-foot')?.remove();}
  async function start(){
    quit();
    const s=await Academy.api('session');
    if(!s.kiosk){loginView();return;}
    branch=s.kiosk.branch;note();
    stop=Academy.kiosk.watch(branch,render,err=>note('QR 정보를 받지 못했습니다. 인터넷 연결이나 태블릿 계정 권한을 확인하세요. '+(err.code||err.message)));
    rotate();
    timer=setInterval(rotate,every());
    tick=setInterval(progress,500);
    keepAwake();
  }
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&branch){keepAwake();rotate();}});
  start().catch(err=>loginView(err.message));
})();
