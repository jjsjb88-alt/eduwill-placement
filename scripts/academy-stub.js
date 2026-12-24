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
  people[0].grades.push({kind:'주간',title:'가상 주간',subject:'영어',date:ago(4),attempt:1,school:'',year:'',score:70,maximum:100,percentile:null,population:null,origin:'직접 입력',branch:'시연'});
  // 출결: 이번 달 앞날은 비우고, 가상두리는 병결 하루·가상세찌는 자동으로 남긴 결석 하루
  const seen=(p,d,state,more={})=>{if(d.slice(0,7)===today.slice(0,7)||d>=ago(20))p.attendance.push({date:d,lesson:'오전반',branch:'시연',state,...(state==='출석'?{arrived:d+'T08:5'+(p.id.at(-1))+':00'}:{}),...more});};
  for(const n of [1,2,3])for(const [i,p] of people.entries())seen(p,ago(n),i===1&&n===2?'결석':i===2&&n===1?'결석':i===2&&n===3?'지각':'출석',i===1&&n===2?{reason:'병결'}:i===2&&n===1?{auto:true}:{});
  // 배치상담 명단(가상): 하나는 명부의 가상하나와 이름·뒷자리가 같고, 나머지는 아직 없는 학생
  people[0].tail='0001';people[2].tail='0003';
  const directory=[['1','가상하나','0001'],['2','가상넷','0004'],['3','가상다섯','0005'],['4','가상여섯','']].map(([k,name,tail])=>({id:k.repeat(64),name,tail}));
  const erased=new Set();  // 완전히 삭제한 학생의 배치상담 번호
  // 상담 학생('stub:leads'가 있을 때만): 이틀 지난 약속, 오늘 약속, 연락일 없는 최근 접수, 넉 달 전 접수, 미등록.
  // 재원생 가상세찌에는 예전 화면에서 등록해 지워지지 않은 상담 때의 약속이 남아 있다(연락할 학생으로 보이면 안 된다).
  if(localStorage.getItem('stub:leads'))people[2].lead={state:'등록 예정',next:ago(9)};
  if(localStorage.getItem('stub:leads'))for(const [id,name,days,lead,more] of [['L1','가상봄',12,{state:'등록 예정',next:ago(2)},{target:'가상대 경영',base:{school:'가상대학교',major:'경영학과',toeic:620,english:3}}],['L2','가상여름',5,{state:'상담 중',next:today},{target:'가상을대 영문'}],
    ['L3','가상가을',3,{state:'상담 중'},{}],['L4','가상겨울',120,undefined,{}],['L5','가상안개',40,{state:'미등록'},{}]])
    people.push({...mk(id,name,[]),classroom:'',status:'상담',created:ago(days)+'T10:00:00',intake:'가상 최초 상담',events:[{category:'신규상담',note:'가상 최초 상담',actor:'stub',day:ago(days)+'T10:00:00',branch:'시연'}],...(lead?{lead}:{}),...more});
  const find=id=>people.find(p=>p.id===id),note=(p,category,text)=>p.events.unshift({category,note:text,actor:'stub',day:today+'T10:00:00',branch:p.branch});
  // 숨긴 학생('stub:hidden'에 학생번호를 쉼표로): 닷새 전에 그만두어 숨겼다
  for(const id of (localStorage.getItem('stub:hidden')||'').split(',').filter(Boolean))Object.assign(find(id),{status:'퇴원',hidden:ago(5),leave:{state:'퇴원',date:ago(5),reason:'가상 이사'}});
  // 대학 일정(가상 시트 저장본)과 배치상담 지원 확정: 가상하나는 오늘 마감과 모레 겹치는 시험 두 건, 가상넷은 발표
  const plus=n=>new Date(Date.parse(today+'T00:00:00Z')+n*864e5).toISOString().slice(0,10);
  const calendar=()=>{
    const list=[[0,'원마','가상갑대','17:00 · 원서접수 마감'],[2,'필기','가상갑대','10:00~11:30'],[2,'필기','가상을대','11:00~12:20'],[3,'서마','가상을대','온라인 18:00'],[5,'최초합','가상병대','10:00'],[20,'추가합','가상병대','']];
    // 학년도는 시트 날짜에서 거꾸로 정한다(하반기면 다음 해 학년도)
    const year=Number(today.slice(0,4))+(Number(today.slice(5,7))>=7?1:0),rows=[['가상 '+year+'학년도 편입 일정'],['가상 기준'],[],[],[]];
    const start=new Date(Date.parse(today+'T00:00:00Z')-new Date(today+'T00:00:00Z').getUTCDay()*864e5).toISOString().slice(0,10);
    for(let w=0;w<5;w++){
      const days=Array.from({length:7},(_,i)=>new Date(Date.parse(start+'T00:00:00Z')+(w*7+i)*864e5).toISOString().slice(0,10)),hits=days.map(d=>list.filter(x=>plus(x[0])===d));
      rows.push(days.flatMap(d=>[Number(d.slice(5,7))+'월 '+Number(d.slice(8))+'일','','']));
      for(let k=0;k<Math.max(...hits.map(h=>h.length));k++)rows.push(hits.flatMap(h=>h[k]?[h[k][1],'',h[k][2]+(h[k][3]?'\n'+h[k][3]:'')]:['','','']));
    }
    return {id:'stub',gid:'0',checked:'가상',rows:rows.map(r=>Array.from({length:21},(_,i)=>r[i]||''))};
  };
  const picks={['1'.repeat(64)]:['가상갑대||가상경영|인문|일반','가상을대||가상영문|인문|일반'],['2'.repeat(64)]:['가상병대||가상전자|자연|학사']};
  const settled=(added=[],changed=[])=>({added,changed,failed:[]});
  // 반 출석부의 입실 방식: 가상세찌(0003)는 이름·뒷자리가 같은 학생이 또 있는 것으로 보고, late는 오늘 입실번호로 들어온 뒤 뒷자리를 넣은 학생이다.
  // 뒷자리를 읽고 찾는 규칙은 진짜(roster-plan.js)를 쓴다. 반 출석부는 이 파일을 싣지 않으므로 필요할 때 부른다.
  const rosterPlan=async()=>{if(!window.RosterPlan)await new Promise((done,fail)=>{const s=document.createElement('script');s.src='./roster-plan.js';s.onload=done;s.onerror=fail;document.head.append(s);});return window.RosterPlan;};
  const entryOf=p=>{const dup=p.id==='S0003'&&p.tail==='0003';return {tail:!!p.tail,dup,entry:p.tail&&!dup&&!p.late?'name':'pin'};};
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
      case 'session':return sessionStorage.getItem('stub:role')==='none'?{staff:null}:{staff:{login:'stub',branch:sessionStorage.getItem('stub:role')==='hq'?'본부':'시연'},branches:['시연'],dailyBranches:[]};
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
      case 'class/auto':log(route,body);return {opened:true};
      case 'class/settle':return;
      case 'class/day':return {day:localStorage.getItem('stub:day')||today};  // 서버 날짜('stub:day'로 PC 시계가 틀린 경우를 흉내)
      case 'class/sweep':log(route,body);return localStorage.getItem('stub:sweep')?JSON.parse(localStorage.getItem('stub:sweep')):[];
      case 'class/close':log(route,body);await new Promise(r=>setTimeout(r,Number(localStorage.getItem('stub:closeMs')||0)));return localStorage.getItem('stub:waiting')?{absent:[],waiting:2}:{absent:['가상세찌'],waiting:0};
      case 'class/absent':{log(route,body);const names=people.filter(p=>!p.attendance.some(a=>a.date===body.date&&a.state)).map(p=>{p.attendance=[...p.attendance.filter(a=>a.date!==body.date),{date:body.date,lesson:'오전반',branch:'시연',state:'결석'}];return p.name;});return {absent:names,waiting:0};}
      case 'diary':return calendar();
      case 'application':{log(route,body);const p=find(body.student),old=p.applications.find(a=>a.school===body.school&&a.department===body.department);if(old)Object.assign(old,body);else p.applications.unshift({...body,year:Number(body.year),revision:1,band:'배치상담'});return;}
      // 합격자 취합: 이름이 같은 학생마다 원서 후보를 돌려준다. 같은 모집단위 원서가 있으면 기존 원서로 본다.
      case 'outcome-preview':log(route,body);return body.text.split(/\r?\n/).filter(l=>l.trim()).map(l=>{const [name,department,result,track='일반']=l.split('\t'),found=people.filter(p=>p.name===name);
        return {name,department,result,ambiguous:found.length>1,issue:found.length?'':'학생 미등록 · 분원 확인',choices:found.map(p=>{const old=p.applications.find(a=>a.school===body.school&&a.department===department);
          return {student:p.id,name:p.name,branch:p.branch,classroom:p.classroom,year:body.year,school:body.school,campus:'',department,track,field:'',revision:old?.revision||0,...(old?{state:old.state,firstResult:old.firstResult}:{})};})};});
      case 'outcome-save':{log(route,body);let saved=0;
        for(const x of body.items){const p=find(x.student);let a=p.applications.find(a=>a.school===x.school&&a.department===x.department);
          if(!a){a={year:x.year,school:x.school,campus:'',department:x.department,track:x.track,field:'',state:'접수 완료',band:'직접 등록',revision:0};p.applications.unshift(a);}
          if(body.stage==='1차')a.firstResult=x.result;else a.state=x.result;a.revision++;saved++;}
        return {saved};}
      case 'roster-tails':{
        if(localStorage.getItem('stub:directory')==='down')throw Error('지원 명단이 아직 준비되지 않았습니다.');
        const plan=await rosterPlan(),branch=people.filter(p=>p.branch===body.branch),mine=branch.filter(p=>p.classroom===body.classroom),typed=plan.readTails(body.text,mine).found;
        const r=plan.findTails(mine.filter(p=>!p.tail),branch,[...directory,{id:'7'.repeat(64),name:'가상 두리',tail:'0002'}]);return {...r,found:r.found.map(p=>({...p,typed:typed.has(p.id)}))};}
      case 'roster-directory':if(localStorage.getItem('stub:directory')==='down')throw Error('지원 명단이 아직 준비되지 않았습니다.');return directory.map(p=>({...p,...(erased.has(p.id)?{erased:true}:{})}));
      case 'roster-save':{log(route,body);const r={added:0,moved:0,updated:0,same:0,gone:[]},names=[];
        for(const x of body.rows){if(x.name==='가상이관'){r.gone.push(x.name);continue;}  // 다른 분원으로 이관한 학생이 옛 명단에 남은 경우
          let p=x.id&&find(x.id);const kind=!p?'added':p.classroom!==x.classroom||p.status!=='등록'?'moved':'updated';
          if(!p){p=mk('N'+String(people.length+1).padStart(4,'0'),x.name,[]);people.push(p);}
          Object.assign(p,{classroom:x.classroom,status:'등록'});if(x.tail)p.tail=x.tail;if(x.placement)p.placement=x.placement;delete p.leave;delete p.hidden;r[kind]++;names.push(p.name);note(p,'수강반',x.classroom);}
        return {...r,today:settled(names)};}
      case 'roster-move':{log(route,body);const list=body.ids.map(find).filter(p=>p.classroom!==body.classroom||p.status!=='등록');for(const p of list){if(p.status!=='등록')delete p.lead;Object.assign(p,{classroom:body.classroom,status:'등록'});delete p.leave;delete p.hidden;note(p,'수강반',body.classroom);}return {count:list.length,today:settled(list.map(p=>p.name))};}
      case 'roster-lead':{log(route,body);let count=0;for(const p of body.ids.map(find)){const text=ConsultPlan.turn(p,body.state);if(text){note(p,'상담',text);count++;}}return {count};}
      case 'intake':{log(route,body);const id='I'+String(people.length+1).padStart(4,'0'),info=ConsultPlan.clean(body),base=Object.fromEntries(Object.entries(info).filter(([,v])=>v!==''));
        people.push({...mk(id,body.name,[]),classroom:'',status:'상담',created:today+'T10:00:00',track:body.track,target:body.target,tail:body.tail.slice(-4),intake:body.note,lead:{state:'상담 중',...(body.next?{next:body.next}:{})},...(Object.keys(base).length?{base}:{})});note(find(id),'신규상담',body.note||'접수');return {id};}
      case 'roster-leave':{log(route,body);for(const id of body.ids){const p=find(id);p.status=body.state;p.leave={state:body.state,date:today,reason:body.reason};note(p,body.state,body.reason);}return {count:body.ids.length};}
      case 'roster-hide':{log(route,body);let count=0;  // 실제와 같이, 퇴원 처리한다고 알리지 않은 재원·휴원 학생이 있으면 아무도 숨기지 않는다
        const untold=body.ids.map(find).find(p=>['등록','휴원'].includes(p.status)&&!body.quitting?.includes(p.id));if(untold)throw Error(untold.name+' 학생은 지금 재원 중이라 숨기면 퇴원 처리도 함께 됩니다. 숨기기를 다시 눌러 확인해 주세요.');
        for(const p of body.ids.map(find)){if(ConsultPlan.hidden(p))continue;
        if(['등록','휴원'].includes(p.status)){p.status='퇴원';p.leave={state:'퇴원',date:today,reason:body.reason};note(p,'퇴원',body.reason);}p.hidden=today;note(p,'숨김','명단에서 숨김');count++;}return {count};}
      case 'roster-unhide':{log(route,body);let count=0;for(const p of body.ids.map(find))if(p.hidden){delete p.hidden;note(p,'숨김 해제','명단에 다시 표시');count++;}return {count};}
      case 'roster-erase':{log(route,body);  // 실제와 같이 본부 계정과 숨긴 학생만
        if(sessionStorage.getItem('stub:role')!=='hq')throw Error('학생 기록 삭제는 본부 계정만 할 수 있습니다.');
        const list=body.ids.map(find).filter(Boolean);if(!list.every(ConsultPlan.hidden))throw Error('숨긴 학생이 아닙니다.');
        const stop=localStorage.getItem('stub:erase'),rows=stop?list.slice(0,Number(stop)):list;localStorage.removeItem('stub:erase');  // 'stub:erase': 이만큼만 지우고 멈춘 경우
        for(const p of rows){people.splice(people.indexOf(p),1);for(const m of directory)if(m.id===p.placement||m.tail&&m.tail===p.tail&&m.name===p.name)erased.add(m.id);}
        if(stop)throw Error((rows.length?'앞의 '+rows.length+'명은 삭제했고 나머지는 삭제하지 못했습니다. ':'')+'가상: 연결이 끊겼습니다.');return {count:rows.length};}
      case 'regrade':{log(route,body);const p=find(body.student),i=p.grades.findIndex(x=>x.title===body.title&&x.date===body.date);
        if(p.grades[i].score+'/'+p.grades[i].maximum!==body.was)throw Error('성적 기록이 바뀌었습니다. 학생을 다시 열어 확인하세요.');
        if(body.remove)p.grades.splice(i,1);else Object.assign(p.grades[i],{score:Number(body.score),maximum:Number(body.maximum)});return;}
      case 'tails':{localStorage.setItem('stub:tails',JSON.stringify(body));
        const {found,...rest}=(await rosterPlan()).readTails(body.text,people.filter(p=>p.branch===body.branch&&p.classroom===body.classroom));return {saved:found.size,...rest,dup:['가상세찌']};}
      case 'join':
        if(body.nonce==='eeeeeeeeeeeeeeee')throw Error('QR 유효 시간이 지났습니다. 입구 태블릿의 QR을 한 번 더 스캔하면 방금 입력한 내용으로 바로 입실됩니다.');  // 시간이 지난 QR
        sessionStorage.setItem('stub:join',JSON.stringify(body));return {token:'stub-token',state:{...state('done'),name:/^n:/.test(body.pin)?body.pin.split(':')[1]:'가상하나',room:body.room||'a'.repeat(40)}};  // 태블릿 QR 입실은 입실 기록이 반 주소를 알려 준다
      case 'students':return people;
      case 'student':{
        if(!body)return find(new URLSearchParams(query).get('id'));
        log(route,body);const p=find(body.student);
        if(body.action==='attendance'){
          const at=p.attendance.findIndex(a=>a.date===body.date);if(at>=0)p.attendance.splice(at,1);
          p.attendance.push({date:body.date,lesson:body.lesson,branch:'시연',state:body.state,...(body.reason?{reason:body.reason}:{})});  // 지운 출결은 state가 빈 기록으로 남는다
        }else if(body.action==='profile'){Object.assign(p,{name:body.name,track:body.track,target:body.target});note(p,'정보 수정','이름');return {today:settled([],[p.name])};}
        else if(body.action==='enroll'){Object.assign(p,{classroom:body.classroom,status:'등록'});delete p.leave;delete p.lead;delete p.hidden;return {today:settled([p.name])};}
        else if(body.action==='consult'||body.action==='note'){  // 연락 규칙은 실제 저장과 같은 함수를 쓴다
          if(body.info)ConsultPlan.clean(body.info);  // 잘못된 값이면 여기서 멈춘다(실제처럼 아무것도 저장하지 않는다)
          const data=body.action==='note'?{note:body.note}:body.talk,text=data?ConsultPlan.talk(p,data,today):'';
          if(!text&&!body.info)throw Error('바뀐 내용이 없습니다.');
          if(text)note(p,'상담',text);
          if(data?.next||data?.state)delete p.hidden;
          if(body.info){const labels=ConsultPlan.apply(p,body.info);if(labels.length)note(p,'정보 수정','상담 정보 · '+labels.join(', '));}
        }
        else if(body.action==='link'){if(body.placement){for(const x of people)if(x!==p&&x.placement===body.placement){if(!ConsultPlan.hidden(x))throw Error('이미 연결된 배치상담 기록입니다.');delete x.placement;}p.placement=body.placement;}else delete p.placement;}
        else if(body.action==='tail'){
          const digits=String(body.tail).replace(/\D/g,'');if(digits&&digits.length<4)throw Error('전화번호 뒷 4자리를 확인하세요.');
          p.late=!p.tail&&!localStorage.getItem('stub:absent');p.tail=digits.slice(-4);
          return {today:{...settled([],[p.name]),failed:localStorage.getItem('stub:today-fail')?['오전반 · 가상 사유']:[]}};
        }
        return {};
      }
      case 'materials':return {groups:['입시정보','수업자료'],tools:[],rows:[]};
      case 'admissions':{const ask=new URLSearchParams(query),late=localStorage.getItem('stub:rates-fail');
        if(late){await new Promise(r=>setTimeout(r,+late));throw Error('경쟁률 자료를 불러오지 못했습니다.');}
        if(ask.get('q'))return {year:Number(ask.get('year')),track:ask.get('track'),total:1,rows:[{school:'가상대',major:'가상경영학과',division:'',field:'',seats:5,apps:50,rate:10,asof:'가상 기준',guide:'',note:''}]};
        return {schools:['가상대학교'],totals:{'가상대학교':{general:10,bachelor:5}}};}
      case 'class/rooms':return ['오전반'];
      case 'class/board':{await new Promise(r=>setTimeout(r,Number(localStorage.getItem('stub:boardMs')||0)));const on=new URLSearchParams(query).get('date');return {people:people.filter(p=>p.status==='등록'&&p.classroom==='오전반').map((p,i)=>{
          const a=on===today&&!localStorage.getItem('stub:absent')&&!p.attendance.some(x=>x.date===on)?{state:'출석',arrived:today+'T08:5'+i+':00'}:p.attendance.find(x=>x.date===on);
          return {id:p.id,name:p.name,attendance:a?.state,reason:a?.reason||'',arrived:a?.arrived||'',auto:!!a?.auto,since:ago(30),elsewhere:localStorage.getItem('stub:elsewhere')===p.id?'새벽반':'',state:['재시험','통과','미응시'][i]||'미응시',scores:i>=2?[]:[70+i*20],...entryOf(p)};}),
        opened:localStorage.getItem('stub:opened')==='1',started:false,kiosk:false,today,entry:'',code:null,legacy:false,published:true,ranges:['가상 교재 1~30'],cutoff:80};}
      case 'class/pin':{const p=find(body.student);return {...entryOf(p),pin:'p0000000000'+people.indexOf(p),tail:p.tail||''};}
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
  // 실제 store.js처럼 버튼을 누르고 있는 동안에는 화면을 다시 그리지 않게 기다린다
  let press=null,free,timer;
  document.addEventListener('pointerdown',()=>{clearTimeout(timer);press||=new Promise(r=>{free=()=>{press=null;r();};});},true);
  document.addEventListener('pointerup',()=>{clearTimeout(timer);timer=setTimeout(free);},true);
  window.Academy={entryKey:(name,tail)=>'n:'+name.normalize('NFC').replace(/\s+/g,'').toLowerCase()+':'+tail,calm:()=>press||Promise.resolve(),signedIn:()=>sessionStorage.getItem('stub:role')!=='none',api,qr:()=>fakeQr,kiosk,generator:()=>'#',diary:{roster:async()=>directory.map(p=>({...p,branch:'시연'})),watch:(id,render)=>{setTimeout(()=>render(picks[id]||[]));return ()=>{};},share:async()=>'',
    choices:async(ids,progress)=>{window.__choices=(window.__choices||0)+ids.length;progress?.(ids.length,ids.length);return Object.fromEntries(ids.map(id=>[id,picks[id]||[]]));}}};
})();
