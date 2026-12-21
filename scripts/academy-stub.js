// 학사운영실 화면 검사용 가짜 Academy. 합성 학생만 쓰고 Firebase·운영 계정에 연결하지 않는다.
// scripts/verify-academy.mjs가 임시 폴더의 academy.js를 이 파일로 바꿔 끼운다.
(()=>{
  const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul'}).format(new Date());
  const ago=n=>new Date(Date.parse(today+'T00:00:00Z')-n*864e5).toISOString().slice(0,10);
  const g=(d,wrong,score)=>({kind:'데일리',subject:'어휘',date:d,branch:'시연',title:'오전반 어휘 데일리',attempt:1,score,maximum:100,origin:'자동 채점',submitted:d+'T10:00:00',wrong,meanings:Object.fromEntries(wrong.map(w=>[w,{abate:'줄다',vivid:'선명한'}[w]]).filter(x=>x[1]))});
  const mk=(id,name,grades)=>({id,name,branch:'시연',classroom:'오전반',status:'등록',track:'일반',created:ago(30)+'T09:00:00',intake:'',target:'',attendance:[],grades,reports:[],applications:[],events:[]});
  const people=[
    mk('S0001','가상하나',[g(ago(1),['abate','vivid','candid'],90),g(ago(3),['vivid','obscure'],93),g(ago(7),['lucid'],97)]),
    mk('S0002','가상두리',[g(ago(1),['abate'],97)]),
    mk('S0003','가상세찌',[])
  ];
  const exam={id:1,number:1,questions:[{word:'abate',choices:['줄다','늘다','막다','열다']},{word:'vivid',choices:['선명한','흐린','작은','느린']}]};
  const state=mode=>({id:'S0001',name:'가상하나',day:today,classLabel:'시연 오전반',title:'어휘 데일리',room:'r',opened:true,
    count:mode==='exam'?2:30,arrived:today+'T09:00:00',submitted:mode==='exam'?null:today+'T09:20:00',
    scores:mode==='exam'?[]:[70],cutoff:80,pending:false,attempt:mode==='exam'?exam:null,
    review:mode==='exam'?[]:mode==='legacy'?[{word:'abate',chosen:'늘다',answer:null}]:[{word:'abate',chosen:'늘다',answer:'줄다'},{word:'<i>vivid</i>',chosen:null,answer:'선명한'}]});
  // 입구 태블릿 검사용 기록: localStorage 'stub:kiosk'(사용 여부)·'stub:calls'(출석 열기·연결 QR 호출)·'stub:gone'(연결 끊김 흉내), sessionStorage 'stub:role'.
  const log=(route,body)=>localStorage.setItem('stub:calls',JSON.stringify([...JSON.parse(localStorage.getItem('stub:calls')||'[]'),{route,body}]));
  const day={date:today,code:'135790',nonce:'0123456789abcdef'};
  async function api(path,body){
    const [route,query]=path.replace(/^\/api\//,'').split('?');
    switch(route){
      case 'session':return sessionStorage.getItem('stub:role')==='none'?{staff:null}:{staff:{login:'stub',branch:'시연'},branches:['시연'],dailyBranches:[]};
      case 'login':sessionStorage.setItem('stub:role','staff');return {};
      case 'logout':sessionStorage.setItem('stub:role','none');return {};
      case 'kiosk-pair':{  // 가상 연결 토큰. 'stub:pairMs'(쉼표 목록)가 있으면 호출마다 앞에서부터 유효 시간을 쓴다.
        log(route,body);
        const seq=(localStorage.getItem('stub:pairMs')||'').split(',').filter(Boolean);
        const ms=seq.length?Number(seq.shift()):120000;localStorage.setItem('stub:pairMs',seq.join(','));
        return {token:'ab'.repeat(16),ms};
      }
      case 'kiosk-config':
        if(body){localStorage.setItem('stub:kiosk',body.enabled?'1':'0');log(route,body);return {enabled:body.enabled};}
        if(localStorage.getItem('stub:kiosk')==='denied')return {enabled:false,unavailable:true};  // 운영 규칙 배포 전
        return {enabled:localStorage.getItem('stub:kiosk')==='1'};
      case 'class/open':case 'class/sync':log(route,body);return {};
      case 'tails':{localStorage.setItem('stub:tails',JSON.stringify(body));
        const names=people.map(p=>p.name),lines=body.text.split('\n');
        return {saved:lines.filter(l=>names.includes(l.split(' ')[0])&&/\d{4}/.test(l)).length,missing:lines.map(l=>l.split(' ')[0]).filter(n=>!names.includes(n)),ambiguous:[],invalid:lines.filter(l=>!/\d{4}/.test(l)),dup:['가상세찌']};}
      case 'join':
        if(body.nonce==='eeeeeeeeeeeeeeee')throw Error('QR 유효 시간이 지났습니다. 입구 태블릿의 QR을 한 번 더 스캔하면 방금 입력한 내용으로 바로 입실됩니다.');  // 시간이 지난 QR
        sessionStorage.setItem('stub:join',JSON.stringify(body));return {token:'stub-token',state:{...state('done'),name:/^n:/.test(body.pin)?body.pin.split(':')[1]:'가상하나',room:body.room||'a'.repeat(40)}};  // 태블릿 QR 입실은 입실 기록이 반 주소를 알려 준다
      case 'students':return people;
      case 'student':return people.find(p=>p.id===new URLSearchParams(query).get('id'));
      case 'materials':return {groups:['입시정보','수업자료'],tools:[],rows:[]};
      case 'admissions':return {schools:['가상대학교'],totals:{'가상대학교':{general:10,bachelor:5}}};
      case 'class/rooms':return ['오전반'];
      case 'class/board':return {people:people.map((p,i)=>({id:p.id,name:p.name,attendance:'출석',state:['재시험','통과','미응시'][i],scores:i===2?[]:[70+i*20],tail:i!==1,entry:i===0?'name':'pin',dup:i===2})),
        opened:false,started:false,kiosk:false,today,entry:'',code:null,legacy:false,published:true,ranges:['가상 교재 1~30'],cutoff:80};
      case 'class/pin':{const i=people.findIndex(p=>p.id===body.student);return {pin:'p0000000000'+i,tail:['0000','','0003'][i],entry:i===0?'name':'pin',dup:i===2};}
      case 'student/state':return state(sessionStorage.getItem('class:r'));
      case 'student/submit':return state('done');
    }
    throw Error('stub: '+route);
  }
  const fakeQr='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8" shape-rendering="crispEdges"><rect width="8" height="8" fill="#fff"/><path d="M0 0h3v3H0zM5 0h3v3H5zM0 5h3v3H0zM4 4h1v1H4zM6 5h1v2H6z"/></svg>');
  // 태블릿 연결: 토큰 'e'×32는 시간이 지난 연결 QR, 나머지는 가상 연결값을 준다. 'stub:gone'이면 연결이 끊긴 것처럼 거부한다.
  // 'stub:silent'이면 서버 응답이 없는 것처럼 아무것도 그리지 않고, 'stub:every'는 교체 간격(ms)을 줄인다.
  // window.__kioskFail(오류)로 구독 오류를 일으킬 수 있다(다른 탭이 새로 연결한 경우 등).
  const kiosk={every:Number(localStorage.getItem('stub:every'))||30000,pairMs:120000,
    claim:async(branch,token)=>{if(token==='e'.repeat(32))throw Error('연결 QR 시간이 지났거나 이미 사용한 QR입니다. 교직원 화면에서 새 연결 QR을 띄워 다시 스캔하세요.');window.__claimed={branch,token};return 'cd'.repeat(16);},
    watch:(branch,render,fail,tablet)=>{const gone=localStorage.getItem('stub:gone')==='1',silent=localStorage.getItem('stub:silent')==='1';
      setTimeout(()=>gone?fail?.(Object.assign(Error('denied'),{code:'permission-denied'})):silent||render(day));window.__watched={branch,tablet};window.__kioskFail=fail;return ()=>{};},
    rotate:async(branch,tablet)=>{window.__rotated=(window.__rotated||0)+1;window.__rotatedWith=tablet;}};
  window.Academy={api,qr:()=>fakeQr,kiosk,generator:()=>'#',diary:{roster:async()=>[],watch:()=>()=>{},share:async()=>''}};
})();
