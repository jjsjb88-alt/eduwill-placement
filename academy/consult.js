'use strict';
// 상담 화면: 신규상담 접수 항목, 학생별 상담 기록과 시작할 때 실력·학력, 업무 홈의 '연락할 학생'.
// 계산은 consult-plan.js, 저장은 academic/consult.js가 한다. 로컬 server.py판에는 없는 기능이다.
window.ConsultView=(()=>{
  if(!window.Academy)return null;
  const C=ConsultPlan;
  const later=n=>new Date(Date.parse(day()+'T00:00:00Z')+n*864e5).toISOString().slice(0,10);
  const short=d=>Number(d.slice(5,7))+'/'+Number(d.slice(8))+'('+'일월화수목금토'[new Date(d+'T00:00:00Z').getUTCDay()]+')';
  const lateness=d=>{const n=Math.round((Date.parse(day())-Date.parse(d))/864e5);return n>0?n+'일 지남':n===0?'오늘':-n+'일 뒤';};
  const pick=(label,key,items,value,blank)=>'<label>'+label+'<select name="'+key+'"><option value="">'+blank+'</option>'+items.map(v=>'<option value="'+esc(v)+'" '+(String(v)===String(value??'')?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select></label>';
  const GRADES=[1,2,3,4,5,6,7,8,9];
  const datalist=(id,items)=>'<datalist id="'+id+'">'+items.map(v=>'<option value="'+esc(v)+'">').join('')+'</datalist>';
  const schools=()=>[...new Set(people.map(p=>p.base?.school).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'ko')).slice(0,300);
  // 접수와 수정이 함께 쓰는 칸
  const fields=(b={})=>input('전적대','school','text',b.school||'','maxlength="80" list="prior-schools" autocomplete="off" placeholder="대학 이름"')+input('전적대 학과','major','text',b.major||'','maxlength="80" autocomplete="off"')+
    pick('학력','path',C.PATHS,b.path,'모름')+input('평점','gpa','text',b.gpa||'','maxlength="9" placeholder="3.8/4.5" autocomplete="off"')+
    input('토익 점수','toeic','number',b.toeic??'','min="10" max="990" step="5" placeholder="모르면 비움"')+pick('수능 영어 등급','english',GRADES,b.english,'모름')+pick('수능 수학 등급','math',GRADES,b.math,'모름')+
    input('기타 베이스','other','text',b.other||'','maxlength="200" list="prior-others" autocomplete="off"')+datalist('prior-schools',schools())+datalist('prior-others',['노베이스','토익 응시한 적 없음','편입 수강 경험 있음','영어 전공','해외 거주 경험']);
  const nextField=value=>'<div class="next"><label>다음 연락일<input name="next" type="date" min="'+day()+'" value="'+esc(value||'')+'"></label><span>'+[[1,'내일'],[3,'3일 뒤'],[7,'1주 뒤'],['','없음']].map(([n,t])=>'<button type="button" class="mini-link" data-next="'+n+'">'+t+'</button>').join('')+'</span></div>';

  // ── 신규상담 접수
  function intake(){
    return '<section><form id="intake"><div class="grid">'+input('학생 이름','name','text','','required maxlength="50" autocomplete="off"')+select('상담 분원','branch',session.staff.branch==='본부'?session.branches:[session.staff.branch])+select('지원 전형','track',['미정','일반','학사'])+
      input('희망 대학·학과','target','text','','maxlength="200"')+input('전화 뒷 4자리(입실용)','tail','text','','inputmode="numeric" maxlength="13" autocomplete="off"')+'</div><div id="same-name" aria-live="polite"></div>'+
      '<label>상담 내용<textarea name="note" maxlength="2000"></textarea></label>'+nextField('')+
      '<details open class="start-info"><summary>시작할 때 실력·학력 <small>아는 것만 적어 주세요. 나중에 상담 화면에서 채울 수 있습니다.</small></summary><div class="grid">'+fields()+'</div></details>'+
      '<button class="primary">접수하고 학생번호 발급</button></form></section>';
  }
  // 이름을 적는 동안 같은 이름의 학생을 보여 준다(다시 등록하러 온 학생을 새로 만들지 않게).
  function sameName(form){
    const key=RosterPlan.norm(form.elements.namedItem('name').value),branch=form.elements.namedItem('branch').value,box=$('same-name');
    const list=key?people.filter(p=>p.branch===branch&&RosterPlan.norm(p.name)===key):[];
    box.innerHTML=list.length?'<p>이름이 같은 학생이 있습니다. 같은 학생이면 새로 접수하지 말고 기록을 열어 이어 가세요.</p>'+list.slice(0,5).map(p=>'<button type="button" data-talk="'+esc(p.id)+'">'+esc(RosterPlan.describe(p))+'</button>').join(''):'';
  }

  // ── 학생별 상담
  // 상담과 실력·학력은 한 양식이다. 어느 단추를 눌러도 이 화면에서 바꾼 것을 모두 저장한다(통화하며 두 곳에 적어도 잃지 않게).
  const talks=p=>p.events.filter(e=>['상담','신규상담'].includes(e.category));
  function student(){
    const can=permitted(),wait=s.status==='상담',next=C.nextOf(s),list=talks(s),info=C.summary(s.base);
    return (can?'<form id="consult">':'')+'<section class="consult"><div class="shelf-title"><h2>상담</h2>'+(can&&wait?'<button type="button" data-tab="1">반에 등록하기</button>':'')+'</div>'+
      '<p class="consult-now">'+(wait?'<span class="phase" data-phase="'+esc(C.stateOf(s))+'">'+esc(C.stateOf(s))+'</span>':'')+(next?'<span'+(next<=day()?' class="todo"':'')+'>다음 연락 '+short(next)+' · '+lateness(next)+'</span>':'')+
      '<small>'+esc(s.created.slice(0,10))+' 접수 · 희망 '+esc(s.target||'미정')+'</small></p>'+
      (can?'<label>상담 내용<textarea name="note" maxlength="2000" placeholder="통화나 방문에서 나눈 이야기"></textarea></label><div class="consult-row">'+nextField(next>day()?next:'')+
        (wait?'<label>진행 상태<select name="state">'+options(C.STATES,C.stateOf(s))+'</select></label>':'')+'<button class="primary">상담 기록 저장</button></div>':'')+
      '<h3>상담 기록</h3>'+(list.length?'<ul class="log">'+list.slice(0,12).map(e=>'<li>'+(e.category==='신규상담'?'<b>최초 상담</b> ':'')+esc(e.note)+'<br><small>'+esc(e.day.slice(0,16).replace('T',' '))+' · '+esc(e.actor)+'</small></li>').join('')+'</ul>'+(list.length>12?'<p class="note">이전 기록은 학생관리의 변경 이력에 있습니다.</p>':''):'<p class="note">아직 상담 기록이 없습니다.</p>')+'</section>'+
      '<section><h2>시작할 때 실력·학력</h2><p class="note">편입 준비를 시작할 때의 점수와 등급입니다. 모르는 칸은 비워 두세요. 합격하면 합격자 자료에 그대로 이어집니다.</p>'+
      (can?'<div class="grid">'+fields(s.base)+input('수강 시작월','started','month',s.base?.started||'')+'</div><button>실력·학력 저장</button>'+(!s.base?.started&&C.startOf(s)?'<p class="note">수강 시작월을 비워 두면 처음 반에 등록한 '+esc(C.startOf(s))+'로 봅니다.</p>':''):'<p>'+esc(info||'적힌 내용이 없습니다.')+'</p>')+'</section>'+(can?'</form>':'');
  }
  // 이 화면에서 바꾼 칸. 지난 연락일은 칸이 비어 보이므로, 약속이 있는 학생에게 [없음]을 누른 것도 바꾼 것으로 본다.
  const was=el=>el.tagName==='SELECT'?([...el.options].find(o=>o.defaultSelected)||el.options[0]).value:el.defaultValue;
  const edits=form=>[...form.elements].filter(el=>el.name&&(el.value!==was(el)||el.dataset.touched&&!el.value&&C.nextOf(s)));
  // 바꾼 것만 모아 보낸다(그사이 다른 PC에서 바꾼 칸을 되돌리지 않게).
  function written(form){
    const TALK=['note','next','state'],edited=edits(form),take=list=>Object.fromEntries(list.map(el=>[el.name,el.value]));
    const talk=edited.filter(el=>TALK.includes(el.name)),info=edited.filter(el=>!TALK.includes(el.name));
    if(!edited.length)throw Error('바뀐 내용이 없습니다. 상담 내용을 적거나 칸을 채워 주세요.');
    return {...(talk.length?{talk:take(talk)}:{}),...(info.length?{info:take(info)}:{})};
  }
  let enrolling=false;  // [반에 등록하기]로 저장하는 중
  async function save(form){
    const id=s.id,data=written(form),on=enrolling;
    await api('student',{student:id,action:'consult',...data});await reloadList();
    if(on)tab=studentStage=1;
    await openStudent(id);
    msg([data.talk&&'상담 기록',data.info&&'실력·학력'].filter(Boolean).join(', ')+'을 저장했습니다.'+(on?' 이어서 수강반을 정해 주세요.':''));
  }
  // 저장하지 않은 상담·접수·메모가 있으면 다른 화면으로 넘어가기 전에 한 번 묻는다. [반에 등록하기]는 묻지 않고 먼저 저장한다.
  const unsaved=()=>{const f=$('consult')||$('intake')||$('note');return f?.dataset.edited&&edits(f).length?f:null;};
  document.addEventListener('click',e=>{
    const b=e.target.closest('header button,aside button,[data-tab]'),form=b&&!pending&&unsaved();
    if(!form)return;
    const enroll=b.closest('#consult');
    if(!enroll&&confirm('저장하지 않은 내용이 있습니다. 저장하지 않고 넘어갈까요?')){delete form.dataset.edited;return;}
    e.preventDefault();e.stopImmediatePropagation();
    if(enroll){enrolling=true;form.requestSubmit();enrolling=false;}
  },true);
  // 창을 닫거나 새로 고칠 때도 묻는다. 권한이 바뀌어 로그아웃될 때는 묻지 않는다(학생 정보가 화면에 남지 않게).
  window.addEventListener('beforeunload',e=>{if(Academy.signedIn()&&unsaved())e.preventDefault();});
  // 접어 둔 칸에 잘못된 값이 있으면 펼친다(펼치지 않으면 저장 단추가 아무 반응이 없다).
  document.addEventListener('invalid',e=>{const d=e.target.closest('details');if(d)d.open=true;},true);
  // 편입정보에서 고른 대학을 적던 상담 내용 뒤에 붙인다(저장은 단추를 누를 때 한다).
  function addNote(text){
    const at=$('consult').elements.namedItem('note');
    at.value+=(at.value?'\n':'')+text;at.form.dataset.edited='1';
    msg('상담 내용에 담았습니다. [상담 기록 저장]을 누르면 저장됩니다.');
  }

  // ── 업무 홈 › 연락할 학생(분원 계정만). 오늘까지 연락하기로 한 학생과, 최근 접수했는데 다음 연락일이 없는 학생 수
  const dueRow=p=>{const at=C.nextOf(p);return '<li><button type="button" data-talk="'+esc(p.id)+'"><time'+(at<day()?' class="todo"':'')+'>'+lateness(at)+'</time><b>'+esc(p.name)+'</b><small>'+esc([C.stateOf(p)||p.classroom||p.status,p.target].filter(Boolean).join(' · '))+'</small></button></li>';};
  function card(){
    const box=$('consultCard');
    if(!box||!session?.staff||session.staff.branch==='본부')return;
    const mine=people.filter(p=>p.branch===session.staff.branch),due=C.due(mine,day()),bare=C.undated(mine,day());
    box.hidden=!due.length&&!bare.length;
    if(box.hidden)return;
    const more=box.querySelector('details')?.open;
    paint(box,'<div class="shelf-title"><h2>연락할 학생'+(due.length?' <b>'+due.length+'</b>':'')+'</h2><button type="button" data-talks="list">상담 목록</button></div>'+(due.length?
      '<ul>'+due.slice(0,6).map(dueRow).join('')+'</ul>'+(due.length>6?'<details><summary>외 '+(due.length-6)+'명</summary><ul>'+due.slice(6).map(dueRow).join('')+'</ul></details>':''):'')+
      (bare.length?'<p class="note">최근 접수한 학생 중 '+bare.length+'명은 다음 연락일이 없습니다. '+bare.slice(0,3).map(p=>'<button type="button" class="mini-link" data-talk="'+esc(p.id)+'">'+esc(p.name)+'</button>').join('')+'</p>':''));
    if(more&&box.querySelector('details'))box.querySelector('details').open=true;  // 펼쳐 둔 목록은 다시 그려도 그대로
  }
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!$('home').hidden)card();});
  document.addEventListener('input',e=>{
    const f=e.target.closest('#intake');if(f&&['name','branch'].includes(e.target.name))sameName(f);
    if(e.target.closest('#consult .next'))e.target.dataset.touched='1';
  });
  // 접수하다가 같은 학생을 찾으면 적던 내용을 그 학생의 상담 화면으로 옮긴다(저장은 확인하고 누른다). 이미 적혀 있는 칸은 그대로 두고 알린다.
  async function carry(id){
    const typed=Object.fromEntries([...$('intake').elements].filter(el=>el.name&&el.value).map(el=>[el.name,el.value.trim()]));
    tab=studentStage=0;await openStudent(id);
    const form=$('consult');if(!form)return;
    if(typed.target&&typed.target!==s.target)typed.note=[typed.note,'희망 '+typed.target].filter(Boolean).join('\n');  // 상담 화면에는 희망 대학 칸이 없다
    const kept=[];let moved=0;
    for(const [k,v] of Object.entries(typed)){
      const el=!['name','branch','track','target','tail'].includes(k)&&form.elements.namedItem(k);
      if(!el||el.value===v)continue;
      if(el.value)kept.push(el.dataset.label||C.LABEL[k]||'다음 연락일');
      else{el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}));moved++;}
    }
    const left=[typed.tail&&RosterPlan.tailOf(typed.tail)!==(s.tail||'')&&'전화 뒷자리',!['미정',s.track].includes(typed.track)&&'지원 전형'].filter(Boolean);  // 상담 화면에 없는 칸
    if(moved||kept.length||left.length)msg([moved&&'적던 내용을 옮겼습니다. 확인하고 저장하세요.',kept.length&&'이미 적혀 있는 칸은 그대로 두었습니다: '+kept.join(', '),
      left.length&&'옮기지 않은 칸은 학생관리에서 고칠 수 있습니다: '+left.join(', ')].filter(Boolean).join(' '));
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    const d=b.dataset;
    if(d.next!==undefined){const at=b.closest('.next').querySelector('input');at.value=d.next===''?'':later(+d.next);at.dispatchEvent(new Event('input',{bubbles:true}));}
    else if(d.talk!==undefined&&!pending){const go=b.closest('#same-name')?carry(d.talk):(tab=studentStage=0,openStudent(d.talk));go.catch(err=>msg(err.message));}
    else if(d.talks==='list'){$('search').value='';RosterView.open('상담');$('goRoster').click();}  // 앞에서 찾던 이름이 남아 있으면 목록이 비어 보인다
  });

  // ── 명부의 상담 목록
  const phase=p=>'<span class="phase" data-phase="'+esc(C.stateOf(p))+'">'+esc(C.stateOf(p))+'</span>';
  const nextOf=p=>{const at=C.nextOf(p);return !at?'—':'<span'+(at<=day()?' class="todo"':'')+'>'+short(at)+'</span>'+(at<=day()?' <small>'+lateness(at)+'</small>':'');};
  return {intake,student,save,addNote,card,phase,nextOf};
})();
