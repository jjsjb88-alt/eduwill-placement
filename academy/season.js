'use strict';
// 우리 분원 학생의 입시 일정: 스마트 다이어리의 '우리 분원 학생'과 업무 홈의 '이번 주 입시 일정', 학생 원서 화면의 자동 채움.
// 배치상담 명단의 학생마다 지원 확정을 한 번씩 읽어야 하므로(학생 수만큼 조회) 같은 PC에서는 하루 한 번만 읽고 저장해 둔다.
// 저장하는 것은 배치상담 번호와 지원 대학뿐이고 이름은 넣지 않는다. 로그아웃하면 지운다.
window.SeasonView=(()=>{
  if(!window.Academy?.diary?.choices)return null;
  const P=SeasonPlan,LEVEL=['','이동 시간 확인','시간·대상 확인','시험 시간 겹침'];
  // data: {branch, date, at, ids:[그때 명부에 있던 학생번호], students:[{id,name,tail,erased,choices}], events}
  let data=null,loading=null,span='14',kind='',find='';
  const store=b=>'season:'+b,hq=()=>session.staff.branch==='본부';
  // 로그아웃하지 않고 창을 닫았어도 지난 날짜의 저장값은 남기지 않는다.
  for(const k of Object.keys(localStorage))if(k.startsWith('season:')){let old=true;try{old=JSON.parse(localStorage.getItem(k)).date!==day();}catch{}if(old)localStorage.removeItem(k);}
  const read=b=>{try{const v=JSON.parse(localStorage.getItem(store(b))||'null');return v?.date===day()?v:null;}catch{return null;}};
  const ours=b=>people.filter(p=>p.branch===b),idsOf=b=>new Set(ours(b).map(p=>p.id));
  async function load(branch,{force=false,progress}={}){
    if(!force&&data?.branch===branch&&data.date===day())return data;
    if(loading?.branch===branch&&!force)return loading.work;
    const work=(async()=>{
      const ids=idsOf(branch),[calendar,list]=await Promise.all([window.diaryEvents(),api('roster-directory',{branch})]);
      let saved=force?null:read(branch);
      if(!saved||list.some(p=>!saved.picks[p.id])){
        const picks=await Academy.diary.choices(list.map(p=>p.id),progress);
        saved={date:day(),at:new Date().toLocaleTimeString('ko-KR',{timeZone:'Asia/Seoul',hour:'2-digit',minute:'2-digit'}),picks};
        try{localStorage.setItem(store(branch),JSON.stringify(saved));}catch{}
      }
      return data={branch,date:day(),at:saved.at,ids,events:calendar.entries,students:list.map(p=>({...p,choices:saved.picks[p.id]||[]}))};
    })();
    loading={branch,work};
    try{return await work;}finally{if(loading?.work===work)loading=null;}
  }
  const forget=()=>{for(const k of Object.keys(localStorage))if(k.startsWith('season:'))localStorage.removeItem(k);};
  const range=()=>({from:day(),to:P.addDays(day(),Number(span)-1)});
  // 그만둔 학생(명부에서 숨겼거나 완전히 삭제한 학생)은 뺀다.
  const present=()=>RosterPlan.present(data.students,ours(data.branch));
  // 완전히 삭제한 학생은 명부에 흔적이 없다. 명단에서 사라진 학생이 있으면 배치상담 명단의 삭제 표시를 다시 읽는다.
  async function recheck(){
    const at=data,now=idsOf(at.branch);
    if([...at.ids].some(id=>!now.has(id))){
      const list=await api('roster-directory',{branch:at.branch}).catch(()=>null);
      if(!list)return;  // 읽지 못했으면 지금 아는 대로 보여 주고, 다음에 다시 읽는다
      const erased=new Set(list.filter(p=>p.erased).map(p=>p.id));
      at.students=at.students.map(p=>({...p,erased:erased.has(p.id)}));
    }
    at.ids=now;
  }
  const until=d=>{const n=Math.round((Date.parse(d)-Date.parse(day()))/864e5);return n===0?'오늘':n===1?'내일':n+'일 뒤';};
  const person=p=>'<button type="button" data-season-person="'+esc(p.id)+'" '+(p.level?'data-level="'+p.level+'" ':'')+'title="'+esc([p.units.join(', '),p.times.join(' / '),LEVEL[p.level]].filter(Boolean).join(' · '))+'">'+esc(p.name)+(p.level===3?' <em>시간 겹침</em>':'')+'</button>';
  const row=i=>'<tr><td><span class="season-kind" data-kind="'+i.kind+'">'+esc(i.labels.join('·'))+'</span></td><td><b>'+esc(i.name)+'</b><small>'+esc(i.detail.split('\n').slice(0,2).join(' / '))+'</small></td><td class="season-people"><strong>'+i.people.length+'명</strong> '+i.people.map(person).join('')+'</td></tr>';

  // ── 스마트 다이어리 › 우리 분원 학생
  const area=()=>$('season');
  const choices=()=>hq()?session.branches:[session.staff.branch];
  async function open(branch=choices()[0],force=false){
    const box=area();
    box.innerHTML='<p class="note" role="status" id="season-state">우리 분원 학생의 지원 확정을 불러오고 있습니다…</p>';
    try{
      await load(branch,{force,progress:(n,all)=>{const at=$('season-state');if(at)at.textContent='지원 확정을 불러오고 있습니다… '+n+' / '+all+'명';}});
      await recheck();
      if(area()&&!area().hidden)draw();
    }catch(e){box.innerHTML='<p class="note">'+esc(e.message||'지원 확정을 불러오지 못했습니다.')+'</p><button type="button" data-season="reload">다시 불러오기</button>';box.dataset.branch=branch;}
  }
  function view(){
    const term=find.trim().toLowerCase(),list=present().filter(p=>!term||p.name.toLowerCase().includes(term));
    return P.board(list,data.events,{...range(),kind});
  }
  function draw(){
    area().innerHTML='<div class="season-bar">'+(hq()?'<label>분원<select id="season-branch">'+options(session.branches,data.branch)+'</select></label>':'')+
      '<div class="roster-groups" role="group" aria-label="일정 종류">'+['',...P.KINDS].map(k=>'<button type="button" data-season-kind="'+k+'" aria-pressed="'+(k===kind)+'">'+(k||'전체')+'</button>').join('')+'</div>'+
      '<label>기간<select id="season-span">'+[['7','7일'],['14','14일'],['30','30일'],['120','끝까지']].map(([v,t])=>'<option value="'+v+'" '+(v===span?'selected':'')+'>'+t+'</option>').join('')+'</select></label>'+
      '<label>학생<input type="search" id="season-find" value="'+esc(find)+'" autocomplete="off" placeholder="이름"></label><button type="button" data-season="copy">글로 복사</button></div>'+
      '<p class="note" id="season-count"></p><div id="season-days"></div><div id="season-none"></div>';
    drawList();
  }
  // 명단이 바뀌면 위의 단추와 검색 칸은 두고 여기만 다시 그린다.
  function drawList(){
    const list=present(),done=list.filter(p=>p.choices.length),none=list.filter(p=>!p.choices.length),out=data.students.length-list.length;
    paint($('season-count'),'지원 확정이 있는 학생 <b>'+done.length+' / '+list.length+'명</b>'+(out?' · 명부에서 숨기거나 삭제한 학생 '+out+'명 제외':'')+' · '+esc(data.at)+' 조회 <button type="button" class="season-reload" data-season="reload">다시 불러오기</button>');
    paint($('season-none'),none.length?'<details class="season-none"><summary>지원 확정이 없는 학생 '+none.length+'명</summary><p class="note">배치상담에서 [지원 확정]을 누른 학생만 일정에 나옵니다.</p><p>'+none.map(p=>'<button type="button" data-season-person="'+esc(p.id)+'">'+esc(p.name)+'</button>').join('')+'</p></details>':'');
    drawDays();
  }
  function drawDays(){
    const days=view();
    paint($('season-days'),days.length?days.map(d=>'<section><h2>'+P.short(d.date)+' <small>'+until(d.date)+'</small></h2><table><tbody>'+d.items.map(row).join('')+'</tbody></table></section>').join(''):
      '<p class="empty">'+(present().some(p=>p.choices.length)?'이 기간에는 해당하는 일정이 없습니다.':'아직 지원 확정이 기록된 학생이 없습니다. 배치상담에서 학생의 대학을 [지원 확정]하면 마감·시험·발표가 여기에 모입니다.')+'</p>');
  }
  function go(id){
    const p=data?.students.find(x=>x.id===id),own=people.filter(x=>x.placement===id),on=x=>!ConsultPlan.hidden(x);
    // 숨긴 기록에 연결돼 있고 다니는 기록이 따로 있으면 다니는 쪽을 연다(거기서 연결을 옮길 수 있다).
    const mine=own.find(on)||own.length&&p&&ours(data.branch).find(x=>on(x)&&RosterPlan.samePerson(x,p))||own[0];
    if(mine){tab=studentStage=5;openStudent(mine.id).catch(e=>msg(e.message));return;}
    if(p)window.openDiaryStudent({id:p.id,name:p.name,tail:p.tail,branch:data.branch});
  }

  // ── 업무 홈 › 이번 주 입시 일정(분원 계정만). 앞으로 7일 안에 마감·시험·발표가 없는 시기에는 조회하지 않고 숨긴다.
  async function card(){
    const box=$('seasonCard');
    if(!box||hq())return;
    try{
      await refresh();  // 대학 일정을 다시 읽는 동안 그만둔 학생이 남아 있지 않게, 이미 읽어 둔 것부터 고친다
      const {entries}=await window.diaryEvents(),to=P.addDays(day(),6);
      if(!entries.some(e=>e.date>=day()&&e.date<=to&&P.labels(e.tags).length)){box.hidden=true;return;}
      await load(session.staff.branch);await recheck();
      await Academy.calm();
      drawCard(box);
    }catch{box.hidden=true;}  // 업무 홈의 다른 기능을 막지 않는다
  }
  function drawCard(box){
    const students=present(),days=P.board(students,data.events,{from:day(),to:P.addDays(day(),6)}),items=days.flatMap(d=>d.items),busy=items.filter(i=>i.people.length);
    box.hidden=false;
    paint(box,'<div class="shelf-title"><h2>이번 주 입시 일정</h2><button type="button" data-season="all">전체 보기</button></div>'+(busy.length?
      '<ul>'+busy.slice(0,6).map(i=>'<li><time>'+P.short(i.date)+'</time><span class="season-kind" data-kind="'+i.kind+'">'+esc(i.labels.join('·'))+'</span><b>'+esc(i.name)+'</b><small title="'+esc(i.people.map(p=>p.name).join(', '))+'">'+esc(i.people.slice(0,3).map(p=>p.name).join(', '))+(i.people.length>3?' 외 '+(i.people.length-3)+'명':'')+'</small></li>').join('')+'</ul>'+(busy.length>6?'<p class="note">외 '+(busy.length-6)+'건</p>':''):
      '<p class="note">'+(students.some(p=>p.choices.length)?'앞으로 7일 안에 우리 분원 학생의 마감·시험·발표가 없습니다.':'지원 확정이 기록된 학생이 없습니다. 배치상담에서 [지원 확정]을 누르면 여기에 모입니다.')+'</p>'));
  }
  // 명단이 바뀌면(숨김·완전 삭제·다시 등록) 보고 있는 일정에 바로 반영한다. 지원 확정과 일정은 새로 조회하지 않는다.
  async function refresh(){
    const home=!$('home').hidden,box=$(home?'seasonCard':'season-days');
    if(data?.date!==day()||!box||(home?hq()||box.hidden:$('diary').hidden||area().hidden))return;
    await recheck();await Academy.calm();
    if(box.isConnected)home?drawCard(box):drawList();
  }

  // ── 학생 원서·결과: 배치상담의 지원 확정과 일정을 자동으로 채운다
  let units=[];
  function student(){return s.placement?'<div id="confirmed"><p class="note">배치상담의 지원 확정을 불러오고 있습니다…</p></div>':'<div id="confirmed"></div>';}
  async function fill(){
    const id=s?.id,box=$('confirmed');if(!box)return;
    try{
      if(!s.placement){await suggest(box);return;}
      const [{entries},picks]=await Promise.all([window.diaryEvents(),Academy.diary.choices([s.placement])]);
      if(s?.id!==id||!box.isConnected)return;
      units=picks[s.placement].map(c=>({...P.parse(c),year:Number(currentYear),band:'',dates:P.unitDates(c,entries)}));
      const now=day(),of=u=>s.applications.find(a=>P.sameUnit(a,u));
      box.innerHTML='<h3>배치상담 지원 확정 '+units.length+'건 <button type="button" class="mini-link" data-season="unlink">연결 해제</button></h3>'+(units.length?table(['학교·모집단위','남은 일정','진행 상태',''],units.map((u,i)=>{
        const a=of(u),next=u.dates.items.filter(x=>x.date>=now).slice(0,4);
        return [esc(u.school+' '+u.campus)+'<br><strong>'+esc(u.department)+'</strong><br><small>'+esc(u.track+' '+u.field)+'</small>',next.map(x=>'<time>'+P.short(x.date)+'</time> '+esc(x.labels.join('·')+(x.times.length?' '+x.times.join('/'):''))).join('<br>')||'<small>'+(u.dates.items.length?'남은 일정 없음':'일정표에 없음')+'</small>',
          a?(a.firstResult?'1차 '+esc(a.firstResult)+'<br>':'')+'<strong>'+esc(a.state)+'</strong>':'기록 전',permitted()&&s.status==='등록'?'<button type="button" data-unit-record="'+i+'">'+(a?'수정':'기록')+'</button>':''];
      })):'<p class="note">아직 지원 확정한 대학이 없습니다. 배치상담에서 [지원 확정]을 누르면 여기에 나타납니다.</p>');
    }catch(e){if(box.isConnected)box.innerHTML='<p class="note">배치상담의 지원 확정을 불러오지 못했습니다. '+esc(e.message||'')+'</p>';}
  }
  // 아직 연결하지 않은 학생: 이름이 같은 배치상담 학생을 보여 주고 직원이 끝자리를 보고 고른다(이름만으로 자동 연결하지 않는다).
  async function suggest(box){
    if(!permitted())return;
    const holders=p=>people.filter(x=>x.placement===p.id),id=s.id,name=RosterPlan.norm(s.name);
    const list=(await api('roster-directory',{branch:s.branch})).filter(p=>RosterPlan.norm(p.name)===name&&holders(p).every(ConsultPlan.hidden));
    if(s?.id!==id||!box.isConnected||!list.length)return;
    box.innerHTML='<div class="season-link"><p><b>배치상담과 연결하면 지원 대학과 날짜가 자동으로 표시됩니다.</b></p>'+list.map(p=>'<button type="button" data-season-link="'+esc(p.id)+'">'+esc(p.name)+(p.tail?' · 끝 '+esc(p.tail):' · 끝자리 없음')+(p.tail&&p.tail===s.tail?' (뒷자리 같음)':'')+(holders(p).length?' · 숨긴 기록에서 옮겨 오기':'')+'</button>').join('')+'</div>';
  }
  async function relink(placement){
    if(pending)return;pending=true;const id=s.id;
    try{await api('student',{student:id,action:'link',placement});await reloadList();await openStudent(id);msg(placement?'배치상담과 연결했습니다.':'배치상담 연결을 해제했습니다.');}
    catch(e){msg(e.message);}finally{pending=false;}
  }

  document.addEventListener('click',async e=>{
    const b=e.target.closest('button');if(!b)return;
    const d=b.dataset;
    if(d.seasonKind!==undefined){kind=d.seasonKind;draw();}
    else if(d.seasonPerson)go(d.seasonPerson);
    else if(d.seasonLink)await relink(d.seasonLink);
    else if(d.unitRecord!==undefined){
      // 표기가 조금 다른 기존 원서가 있으면 그 원서를 고친다(같은 원서가 두 건이 되지 않게).
      const u=units[+d.unitRecord],a=s.applications.find(x=>P.sameUnit(x,u)),same=a?Object.fromEntries(['school','campus','department','track','field','year'].map(k=>[k,a[k]])):{};
      editApplication({...u,...u.dates,...same,items:undefined});
    }
    else if(d.season==='all')window.openSeason();
    else if(d.season==='unlink'){if(confirm('이 학생과 배치상담 기록의 연결을 끊을까요? 배치상담 기록은 지워지지 않습니다.'))await relink('');}
    else if(d.season==='reload')await open(data?.branch||area().dataset.branch||choices()[0],true);
    else if(d.season==='copy'){const days=view();msg(!days.length?'복사할 일정이 없습니다.':await ReviewView.copy(P.text(data.branch+' 입시 일정 ('+P.short(range().from)+'~'+P.short(range().to)+')',days))?'일정을 복사했습니다.':'복사하지 못했습니다.');}
  });
  document.addEventListener('change',e=>{
    if(e.target.id==='season-span'){span=e.target.value;drawDays();}
    if(e.target.id==='season-branch')open(e.target.value);
  });
  document.addEventListener('input',e=>{if(e.target.id==='season-find'){find=e.target.value;drawDays();}});
  return {open,card,refresh,student,fill,forget};
})();
