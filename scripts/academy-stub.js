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
  async function api(path,body){
    const [route,query]=path.replace(/^\/api\//,'').split('?');
    switch(route){
      case 'session':return {staff:{login:'stub',branch:'시연'},branches:['시연'],dailyBranches:[]};
      case 'students':return people;
      case 'student':return people.find(p=>p.id===new URLSearchParams(query).get('id'));
      case 'materials':return {groups:['입시정보','수업자료'],tools:[],rows:[]};
      case 'admissions':return {schools:['가상대학교'],totals:{'가상대학교':{general:10,bachelor:5}}};
      case 'class/rooms':return ['오전반'];
      case 'class/board':return {people:people.map((p,i)=>({id:p.id,name:p.name,attendance:'출석',state:['재시험','통과','미응시'][i],scores:i===2?[]:[70+i*20]})),
        opened:false,today,entry:'',code:null,legacy:false,published:true,ranges:['가상 교재 1~30'],cutoff:80};
      case 'student/state':return state(sessionStorage.getItem('class:r'));
      case 'student/submit':return state('done');
    }
    throw Error('stub: '+route);
  }
  window.Academy={api,qr:()=>'',generator:()=>'#',diary:{roster:async()=>[],watch:()=>()=>{},share:async()=>''}};
})();
