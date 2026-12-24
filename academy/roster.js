'use strict';
// 학생 명부 화면(학생·상담에서 학생을 고르지 않았을 때)과 명단 불러오기.
// 무엇을 할지 정하는 계산은 roster-plan.js, 저장은 academic/members.js가 한다. 로컬 server.py판에는 없는 기능이다.
window.RosterView=(()=>{
  if(!window.Academy)return null;
  const P=RosterPlan,A=Attendance,C=ConsultPlan;
  // 상담은 진행 중인 학생만 센다. 미등록으로 끝난 학생은 진행 상태를 '미등록'으로 고르거나 전체에서 본다.
  // 숨긴 학생(그만둔 학생)은 '숨김'에서만 보인다. 상태가 재원인 학생은 숨긴 것으로 보지 않는다(consult-plan.js hidden).
  const GROUPS={재원:p=>p.status==='등록',상담:C.open,'휴원·퇴원':p=>!C.hidden(p)&&['휴원','퇴원'].includes(p.status),전체:p=>!C.hidden(p),숨김:C.hidden};
  const REASONS=['수강 종료','합격','개인 사정','환불','다른 학원'];
  let group='재원',room='',phase='',picked=new Set();
  const hq=()=>session.staff.branch==='본부';
  // 본부는 분원을 하나 고른 뒤에 여러 명을 함께 바꾼다(반 이름은 분원마다 다르다).
  const branch=()=>hq()?(session.branches.includes($('scope').value)?$('scope').value:''):session.staff.branch;
  const inScope=p=>{const b=$('scope').value;return b==='전 분원'||p.branch===b;};
  const scope=()=>{const term=$('search').value.toLowerCase();return people.filter(p=>inScope(p)&&(p.name+' '+p.id).toLowerCase().includes(term));};
  const rooms=b=>[...new Set(people.filter(p=>p.status==='등록'&&(!b||p.branch===b)).map(p=>p.classroom))].sort((a,c)=>a.localeCompare(c,'ko'));
  const datalist=(id,items)=>'<datalist id="'+id+'">'+items.map(v=>'<option value="'+esc(v)+'">').join('')+'</datalist>';
  const act=(text,name,css='',extra='')=>'<button type="button" data-roster="'+name+'" class="'+css+'" '+extra+'>'+text+'</button>';
  const visible=()=>group==='상담'?scope().filter(phase?p=>!C.hidden(p)&&C.stateOf(p)===phase:GROUPS.상담).sort(C.byNext):scope().filter(GROUPS[group]).filter(p=>!room||p.classroom===room);
  const rate=p=>{const ym=day().slice(0,7),n=A.stats(A.of(p,{branch:p.branch,from:ym+'-01',to:ym+'-31'}));return n.rate==null?'—':n.rate+'%'+(n.absent?' <small>결석 '+n.absent+'</small>':'');};

  const COLUMNS={
    재원:[['수강반',p=>esc(p.classroom)],['이번 달 출석률',rate],['전화 뒷자리',p=>p.tail?'등록':'<span class="todo">미등록</span>'],['배치상담',p=>p.placement?'연결':'—']],
    상담:[['진행 상태',p=>ConsultView.phase(p)],['다음 연락일',p=>ConsultView.nextOf(p)],['희망 대학·학과',p=>esc(p.target||'미정')],['시작할 때 실력·학력',p=>'<small>'+esc(C.summary(p.base)||'—')+'</small>'],['접수일',p=>esc((p.created||'').slice(0,10))]],
    '휴원·퇴원':[['상태',p=>esc(p.status)],['마지막 반',p=>esc(p.classroom||'—')],['날짜 · 사유',p=>esc([p.leave?.date,p.leave?.reason].filter(Boolean).join(' · ')||'—')]],
    전체:[['상태',p=>esc(p.status==='상담'?C.stateOf(p):p.status)],['수강반',p=>esc(p.classroom||'—')],['전화 뒷자리',p=>p.tail?'등록':'—']],
    숨김:[['숨긴 날',p=>esc(p.hidden)],['상태',p=>esc(p.status)],['마지막 반',p=>esc(p.classroom||'—')],['그만둔 날 · 사유',p=>esc([p.leave?.date,p.leave?.reason].filter(Boolean).join(' · ')||'—')]]
  };
  function show(){
    $('tabs').innerHTML='';
    $('panel').innerHTML='<div class="roster"><div class="roster-bar"></div><div class="roster-pick" hidden></div><div class="roster-list"></div></div>'+datalist('roster-rooms',[]);
    draw();
  }
  const box=q=>$('panel').querySelector('.roster'+(q||''));
  // 다른 화면의 입실·저장으로 명단이 바뀌면 다시 그린다. 옮길 반을 적는 중이면 칸을 벗어난 뒤에 그린다.
  let waiting=false;
  const typing=()=>!!document.activeElement?.closest?.('.roster')&&document.activeElement.matches('input:not([type=checkbox]),select');
  function refresh(){waiting=typing();if(!waiting)draw();}
  // 칸을 벗어나며 누른 단추가 다시 그리기에 밀려나지 않게, 누름이 끝난 뒤에 그린다.
  document.addEventListener('focusout',()=>setTimeout(async()=>{
    if(!waiting||typing())return;
    await Academy.calm();
    if(waiting&&!typing()){waiting=false;draw();}
  }));
  function draw(){
    if(!box()||s)return;
    const b=branch(),all=scope(),list=visible(),seats=rooms(b);
    if(room&&!list.length&&!seats.includes(room))room='';
    const talking=group==='상담',away=group==='숨김';
    // 숨긴 학생과 숨기지 않은 학생은 할 일이 다르므로 함께 고르지 않는다.
    picked=new Set([...picked].filter(id=>people.some(p=>p.id===id&&p.branch===b&&C.hidden(p)===away)));
    $('profile').innerHTML='<h1>학생 명부</h1><small>'+esc($('scope').value)+' · 재원생 '+all.filter(GROUPS.재원).length+'명</small>'+act('명단 불러오기','import','roster-import');
    $('roster-rooms').outerHTML=datalist('roster-rooms',seats);
    box('-bar').innerHTML='<div class="roster-groups" role="group" aria-label="상태별로 보기">'+Object.keys(GROUPS).filter(k=>k!=='숨김'||away||people.some(p=>C.hidden(p)&&inScope(p))).map(k=>
      '<button type="button" data-group-of="'+k+'" aria-pressed="'+(k===group)+'">'+k+' <b>'+all.filter(GROUPS[k]).length+'</b></button>').join('')+'</div>'+
      (talking?'<label>진행 상태<select id="roster-phase"><option value="">진행 중 전체</option>'+options(C.STATES,phase)+'</select></label>':
      '<label>수강반<select id="roster-room"><option value="">전체 반</option>'+options(seats,room)+'</select></label>');
    const columns=COLUMNS[group],pick=!!b;
    box().dataset.group=group;
    const at=box('-list'),left=at.querySelector('.scroll')?.scrollLeft||0;  // 폰에서 옆으로 넘겨 보던 자리를 지킨다
    paint(at,list.length?'<div class="scroll"><table><thead><tr>'+(pick?'<th><input type="checkbox" id="roster-all" aria-label="보이는 학생 모두 고르기"></th>':'')+
      '<th>학생</th>'+(hq()&&!b?'<th>분원</th>':'')+columns.map(([h])=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+list.map(p=>'<tr>'+
      (pick?'<td><input type="checkbox" data-pick="'+esc(p.id)+'" aria-label="'+esc(p.name)+' 고르기"></td>':'')+
      '<td><button type="button" class="roster-name" data-person="'+esc(p.id)+'"><b>'+esc(p.name)+'</b><small>'+esc(p.id)+'</small></button></td>'+(hq()&&!b?'<td>'+esc(p.branch)+'</td>':'')+
      columns.map(([,f])=>'<td>'+f(p)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'+
      (pick?'':'<p class="note">왼쪽에서 조회 분원을 고르면 여러 학생을 한 번에 '+(away?'되돌리거나 삭제할':'옮기거나 퇴원 처리할')+' 수 있습니다.</p>'):
      '<div class="roster-empty"><p>'+(all.some(GROUPS[group])||$('search').value?'조건에 맞는 학생이 없습니다.':group==='재원'?'아직 등록된 재원생이 없습니다.':'해당하는 학생이 없습니다.')+'</p>'+
      (group==='재원'&&!all.some(GROUPS.재원)&&!$('search').value?act('명단 불러오기','import','primary')+'<p class="note">엑셀 파일이나 배치상담 명단에서 한 번에 등록할 수 있습니다.</p>':'')+'</div>');
    if(left&&at.querySelector('.scroll'))at.querySelector('.scroll').scrollLeft=left;
    for(const c of at.querySelectorAll('[data-pick]'))c.checked=picked.has(c.dataset.pick);
    drawPick();
  }
  function drawPick(){
    const bar=box('-pick'),n=picked.size,shown=visible(),every=$('roster-all');
    if(every){const on=shown.filter(p=>picked.has(p.id)).length;every.checked=!!on&&on===shown.length;every.indeterminate=!!on&&on<shown.length;}
    bar.hidden=!n;
    if(!n){paint(bar,'');return;}
    // 적던 반과 고른 진행 상태는 그대로 둔다. 진행 상태는 미리 골라 두지 않는다(고른 줄 모르고 바꾸지 않게).
    const away=group==='숨김',kept=['roster-to','roster-state'].map(id=>[id,$(id)?.value]),talk=!away&&[...picked].every(id=>people.find(p=>p.id===id)?.status==='상담'),hidden=n-shown.filter(p=>picked.has(p.id)).length;
    paint(bar,'<strong>'+n+'명 선택</strong>'+(hidden?'<small>다른 목록에서 고른 '+hidden+'명 포함</small>':'')+
      (talk?'<label>진행 상태<select id="roster-state"><option value="">고르세요</option>'+options(C.STATES)+'</select></label>'+act('상태 바꾸기','lead'):'')+
      (away?act('숨김 해제','unhide'):'')+
      '<label>'+(talk||away?'등록할 반':'옮길 반')+'<input id="roster-to" list="roster-rooms" maxlength="60" autocomplete="off"></label>'+act(away?'다시 등록':talk?'등록':'반 이동','move','primary')+
      (away?hq()?act('완전히 삭제','erase','danger'):'':(talk?'':act('휴원','leave','','data-state="휴원"')+act('퇴원','leave','','data-state="퇴원"'))+act('숨기기','hide'))+act('선택 해제','clear','plain'));
    for(const [id,value] of kept)if(value&&$(id))$(id).value=value;
  }
  // 대화상자가 열려 있으면 아래쪽 알림이 가려지므로 그 안에 적는다.
  const note='<p class="note" id="import-note" role="status"></p>';
  function tell(text){const at=$('dialog').open&&$('import-note');if(at)at.textContent=text;else msg(text);}
  // 저장하고 나서 명단을 다시 읽는다(일부만 저장하고 멈춘 경우도). 앞의 오류 문구는 지우고, 1초 넘게 걸리면 저장 중이라고 알린다. 저장하지 못했으면 그 이유를 돌려준다.
  async function run(work,done){
    if(pending)return;
    pending=true;tell('');
    const slow=setTimeout(()=>tell('저장하고 있습니다. 이 창을 닫지 마세요.'),1000);
    try{const r=await work();await reloadList();clearTimeout(slow);done(r);return '';}
    catch(e){clearTimeout(slow);await reloadList().catch(()=>{});tell(e.message);return e.message;}
    finally{pending=false;}
  }
  // 본부가 분원 학생을 등록하거나 이관한 경우에도 그 분원의 새 반을 연다. 결과는 앞의 저장 안내 뒤에 이어 붙인다.
  function openRooms(b){
    const more=text=>msg([$('feedback').textContent.trim(),text].filter(Boolean).join(' '));
    window.autoOpenAttendance?.({staff:{branch:b}},{force:true}).then(r=>{
      const text=[r?.opened.length?'오늘 출석도 열었습니다: '+r.opened.join(', '):'',r?.failed.length?'오늘 출석을 열지 못한 반: '+r.failed.join(' / '):''].filter(Boolean).join(' · ');
      if(text)more(text+'.');
    }).catch(e=>more('오늘 출석을 열지 못했습니다. '+e.message));
  }
  const nowText=t=>!t?'':[t.added.length+t.changed.length?'오늘 이미 연 수업에도 바로 입실할 수 있습니다('+(t.added.length+t.changed.length)+'명).':'',
    t.failed.length?'오늘 연 수업에는 반영하지 못했습니다: '+t.failed.join(' / '):''].filter(Boolean).join(' ');
  const names=ids=>{const list=ids.map(id=>people.find(p=>p.id===id)?.name).filter(Boolean);return list[0]+(list.length>1?' 외 '+(list.length-1)+'명':'');};

  // ── 휴원·퇴원 확인
  function askLeave(ids,state){
    openDialog('<h2>'+state+' 처리</h2><p><b>'+esc(names(ids))+'</b> 학생을 '+state+' 처리합니다. 상담·출결·성적 기록은 그대로 남고 출석부와 시험 명단에서만 빠집니다. 다시 등록하면 이어집니다.</p>'+
      '<label>사유 (선택)<input id="leave-reason" list="leave-reasons" maxlength="200" autocomplete="off"></label>'+datalist('leave-reasons',REASONS)+note+act(state+' 처리','leave-go','primary','data-state="'+state+'"'));
    $('dialog').dataset.ids=JSON.stringify(ids);
  }

  // ── 숨기기(그만둔 학생) · 숨김 해제 · 완전 삭제(본부만)
  const rowsOf=ids=>ids.map(id=>people.find(p=>p.id===id)).filter(Boolean);
  const some=(list,n)=>list.slice(0,n).map(p=>p.name).join(', ')+(list.length>n?' 외 '+(list.length-n)+'명':'');
  // 저장하고 명부와 열어 둔 학생을 다시 그린다. 지운 학생이 열려 있었으면 명부로 돌아간다.
  function change(route,ids,more,done){
    const rows=rowsOf(ids);
    if(!rows.length)throw Error('학생 명단이 바뀌었습니다. 다시 골라 주세요.');
    return run(()=>api(route,{branch:rows[0].branch,ids:rows.map(p=>p.id),...more}),r=>{
      if($('dialog').open)$('dialog').close();
      picked.clear();
      if(s&&!people.some(p=>p.id===s.id)){s=null;chooseStudent(1);renderList();}else draw();
      msg(done(r.count));
      if(s)openStudent(s.id).catch(err=>msg(err.message));
    });
  }
  // 창이 열려 있으면 내용만 바꾼다.
  const ask=html=>{if($('dialog').open)$('dialogbody').innerHTML=html;else openDialog(html);};
  // 숨기면서 퇴원 처리까지 해야 하는 학생(재원·휴원)
  const leaving=ids=>rowsOf(ids).filter(p=>['등록','휴원'].includes(p.status));
  // 이미 퇴원했거나 상담만 한 학생은 되돌리기 쉬우므로 묻지 않고 숨긴다. 다니는 학생이 있으면 퇴원 처리까지 된다고 알리고 묻는다.
  // told: 그렇게 알린 학생번호. 그사이 다른 PC가 다시 등록해 알리지 않은 학생까지 퇴원시키게 되면, 저장하지 않고(academic/members.js hide) 다시 묻는다.
  async function hide(ids,told,reason=''){
    const more=()=>leaving(ids).some(p=>!told?.includes(p.id));
    let why=told?'그사이 명단이 바뀌었습니다. 함께 퇴원 처리할 학생을 다시 확인해 주세요.':'';
    if(!more()){
      why=await change('roster-hide',ids,{reason,quitting:told||[]},n=>n?n+'명을 숨겼습니다. 학생 명부의 [숨김]에서 언제든 되돌릴 수 있습니다.':'이미 숨긴 학생입니다.');
      if(!why||!more())return;
    }
    const list=rowsOf(ids).filter(p=>!C.hidden(p)).map(p=>p.id),on=leaving(list);
    ask('<h2>숨기기</h2><p><b>'+esc(names(list))+'</b> 학생을 명부와 학생 검색, 연락할 학생에서 뺍니다. 상담·출결·성적 기록은 그대로 남고, 학생 명부의 [숨김]에서 언제든 되돌릴 수 있습니다.</p>'+
      '<p class="todo">재원·휴원 중인 학생 '+on.length+'명은 퇴원 처리도 함께 합니다: '+esc(some(on,5))+'</p>'+
      '<label>그만둔 사유 (선택)<input id="hide-reason" list="leave-reasons" maxlength="200" autocomplete="off"></label>'+datalist('leave-reasons',REASONS)+note+act('숨기기','hide-go','primary'));
    $('hide-reason').value=reason;tell(why);
    Object.assign($('dialog').dataset,{ids:JSON.stringify(list),told:JSON.stringify(on.map(p=>p.id))});
  }
  function askErase(ids){
    const list=rowsOf(ids),won=list.filter(p=>p.applications.some(a=>['합격','추가합격'].includes(a.state)));
    ask('<h2>완전히 삭제</h2><p><b>'+esc(some(list,20))+'</b> 학생의 상담·출결·성적·원서 기록을 모두 지웁니다. <b>지운 기록은 되돌릴 수 없습니다.</b></p>'+
      (won.length?'<p class="todo">합격 기록이 있는 학생이 있습니다: '+esc(some(won,5))+'. 지우면 합격자 취합과 합격자 자료에서도 빠집니다.</p>':'')+
      '<p class="note">숨긴 학생은 지우지 않아도 명단에 나오지 않습니다. 배치상담 기록은 이 화면에서 지워지지 않습니다.</p>'+
      '<label><span>지우려면 <b>삭제</b>라고 적어 주세요</span><input id="erase-word" autocomplete="off" maxlength="10"></label>'+note+act(list.length+'명 완전히 삭제','erase-go','danger','disabled'));
    $('dialog').dataset.ids=JSON.stringify(ids);
  }
  async function eraseGo(){
    if($('erase-word').value.trim()!=='삭제')return;
    const ids=JSON.parse($('dialog').dataset.ids),why=await change('roster-erase',ids,{},n=>n?n+'명의 기록을 완전히 삭제했습니다.':'이미 삭제된 학생입니다.');
    // 일부만 지우고 멈췄거나 그사이 다시 등록한 학생이 있으면, 아직 지울 수 있는 학생으로 다시 묻는다.
    const rest=rowsOf(ids).filter(C.hidden).map(p=>p.id);
    if(!why||rest.length===ids.length)return;
    if(rest.length)askErase(rest);else $('dialog').close();
    tell(why);
  }

  // ── 명단 불러오기
  let draft=null;  // {branch, items, missing, request}
  const dialog=html=>{ask(html);$('dialog').classList.add('wide');};
  $('dialog').addEventListener('close',()=>{$('dialog').classList.remove('wide');delete $('dialog').dataset.ids;delete $('dialog').dataset.told;draft=null;});
  function source(tab='file'){
    const b=branch();
    if(!b){msg('왼쪽에서 조회 분원을 먼저 고르세요.');return;}
    dialog('<h2>명단 불러오기 <small>'+esc(b)+'</small></h2><div class="roster-groups" role="group" aria-label="불러올 곳">'+[['file','엑셀·붙여넣기'],['placement','배치상담 명단']].map(([k,label])=>
      '<button type="button" data-source="'+k+'" aria-pressed="'+(k===tab)+'">'+label+'</button>').join('')+'</div><div id="roster-source"></div>'+datalist('import-rooms',rooms(b)));
    if(tab==='file')$('roster-source').innerHTML='<p class="note">이름·학생 휴대폰·반 열을 읽습니다. 전적대학교, 학과, 수강기간, 토익, 수능 열이 있으면 함께 읽습니다. 전화번호는 뒷 4자리만 저장하고, 파일은 이 PC 밖으로 보내지 않습니다.</p>'+
      '<label>엑셀·CSV 파일<input type="file" id="import-file" accept=".xlsx,.csv,.txt"></label><div id="import-sheets"></div>'+
      '<label>또는 붙여넣기 <small>한 줄에 한 명: 이름 전화번호 반. 엑셀에서 머리글까지 복사해도 됩니다.</small><textarea id="import-text" rows="5" placeholder="가상하나 000-0000-0001 오전A반&#10;가상두리 0002 오전A반"></textarea></label>'+
      '<label>반이 적혀 있지 않은 학생의 반<input id="import-room" list="import-rooms" maxlength="60" autocomplete="off"></label>'+note+act('저장 전에 확인하기','check','primary');
    else directoryStep(b);
  }
  let directory=null;
  const loadDirectory=async b=>{if(directory?.branch!==b)directory={branch:b,list:await api('roster-directory',{branch:b})};return directory.list;};
  async function directoryStep(b){
    const area=$('roster-source');
    area.innerHTML='<p class="note">배치상담 명단을 불러오고 있습니다.</p>';
    let list;
    try{list=await loadDirectory(b);}catch(e){area.innerHTML='<p class="note">'+esc(e.message||'배치상담 명단에 연결하지 못했습니다.')+'</p>';return;}
    if(!area.isConnected)return;
    const mine=people.filter(p=>p.branch===b),linked=new Set(mine.map(p=>p.placement).filter(Boolean)),rest=list.filter(m=>!linked.has(m.id));
    // 그만둔 학생(명부에서 숨겼거나 완전히 삭제한 학생)은 따로 접어 두고 '모두 고르기'에 넣지 않는다. 다시 다니면 여기서 골라 등록할 수 있다.
    const stay=new Set(P.present(rest,mine)),shown=rest.filter(m=>stay.has(m)),quit=rest.filter(m=>!stay.has(m));
    const line=m=>{const same=mine.find(p=>P.samePerson(p,m));
      return '<label data-name="'+esc(P.norm(m.name))+'"><input type="checkbox" value="'+esc(m.id)+'"><b>'+esc(m.name)+'</b><small>'+esc([m.tail?'끝 '+m.tail:'끝자리 없음',same?'명부에 있음('+(C.hidden(same)?'숨긴 학생':same.classroom||same.status)+')':m.erased?'완전히 삭제한 학생':''].filter(Boolean).join(' · '))+'</small></label>';};
    area.innerHTML=rest.length?'<p class="note">'+(shown.length?'배치상담에 있는 '+esc(b)+' 학생 중 명부와 연결되지 않은 '+shown.length+'명입니다. 지금 다니는 학생을 고르고 반을 정하세요.':'배치상담 명단에서 다니는 학생은 모두 명부에 연결되어 있습니다.')+'</p>'+
      '<div class="roster-tools"><label>이름 찾기<input type="search" id="directory-find" autocomplete="off"></label><label>등록할 반<input id="import-room" list="import-rooms" maxlength="60" autocomplete="off"></label></div>'+
      (shown.length?'<label><input type="checkbox" id="directory-all">보이는 학생 모두 고르기</label><div class="roster-directory">'+shown.map(line).join('')+'</div>':'')+
      (quit.length?'<details class="roster-quit"><summary>그만둔 학생 '+quit.length+'명</summary><p class="note">명부에서 숨기거나 완전히 삭제한 학생입니다. 다시 다니는 학생만 고르세요.</p><div class="roster-directory">'+quit.map(line).join('')+'</div></details>':'')+
      note+act('저장 전에 확인하기','check-directory','primary'):'<p class="note">배치상담 명단의 학생이 모두 명부에 연결되어 있습니다.</p>';
  }
  // others: 학생으로 읽지 않은 줄(머리글 위의 제목, 합계)
  async function preview({list:rows,others=[]}){
    const b=branch(),fallback=$('import-room').value.trim(),list=rows.map(r=>({...r,classroom:r.classroom||fallback}));
    if(!list.length)return tell('읽은 학생이 없습니다. 파일이나 붙여넣은 내용을 확인하세요.');
    if(!fallback&&list.some(r=>!r.classroom)){tell('반이 없는 학생이 '+list.filter(r=>!r.classroom).length+'명 있습니다. 등록할 반을 적어 주세요.');$('import-room').focus();return;}
    const names=await loadDirectory(b).catch(()=>[]);  // 배치상담 명단을 못 읽어도 등록은 할 수 있다
    draft={branch:b,request:crypto.randomUUID?crypto.randomUUID():String(Date.now())+Math.random(),...P.plan(list,people.filter(p=>p.branch===b),names)};
    draft.origin=[...draft.items];draft.others=others;
    drawPreview();
  }
  const LABEL={new:'새 학생',enroll:'상담 → 등록',back:'다시 등록',move:'반 이동',update:'정보 추가',same:'그대로',ask:'확인 필요',skip:'건너뜀'};
  // 함께 읽은 상담 정보: 이미 있는 학생은 채울 칸만, 새 학생은 읽은 것 모두. 읽지 못한 칸도 알린다.
  const readInfo=x=>{
    const got=(x.adds||Object.entries(x.info||{})).map(([k,v])=>esc(C.LABEL[k]+' '+v)).join(' · ');
    return x.kind==='skip'?'':(got?'<small class="roster-read">'+got+'</small>':'')+(x.bad?'<small class="roster-read todo">읽지 못한 칸: '+esc(x.bad.join(', '))+'</small>':'');
  };
  function drawPreview(){
    const others=draft.others;
    const n=k=>draft.items.filter(x=>x.kind===k).length,ready=P.toSave(draft.items).length,ask=n('ask');
    const order=['ask','new','enroll','back','move','update','skip','same'];
    const list=[...draft.items].sort((a,b)=>order.indexOf(a.kind)-order.indexOf(b.kind)||a.row-b.row);
    dialog('<h2>저장 전 확인 <small>'+esc(draft.branch)+'</small></h2><p class="roster-sum">'+order.filter(n).map(k=>'<span data-kind="'+k+'">'+LABEL[k]+' <b>'+n(k)+'</b></span>').join('')+'</p>'+
      (others.length?'<p class="note" id="import-others">학생으로 읽지 않은 줄 '+others.length+'개: '+esc(others.slice(0,3).map(v=>v.length>40?v.slice(0,40)+'…':v).join(' / '))+(others.length>3?' 등':'')+'</p>':'')+
      (draft.items.some(x=>x.info)?'<p class="note">엑셀에서 함께 읽은 상담 정보도 저장합니다. 이미 적혀 있는 칸은 바꾸지 않습니다.</p>':'')+
      '<div class="scroll roster-preview"><table><thead><tr><th>학생</th><th>반</th><th>할 일</th></tr></thead><tbody>'+list.map(x=>{
        const first=draft.origin[x.row-1],pick=first.options.length?'<select data-choose="'+x.row+'" aria-label="'+esc(x.name)+' 처리 방법">'+
          (first.kind==='ask'?'<option value="">고르세요</option>':'')+[...first.options.map(o=>[o.id,'같은 학생: '+o.label]),['new','새 학생으로 등록'],['skip','건너뛰기']].map(([v,t])=>
          '<option value="'+esc(v)+'" '+((x.kind==='skip'?'skip':x.id||(x.kind==='new'?'new':''))===v?'selected':'')+'>'+esc(t)+'</option>').join('')+'</select>':'';
        return '<tr data-kind="'+x.kind+'"><td><b>'+esc(x.name||'(이름 없음)')+'</b><small>'+(x.tail?'끝 '+esc(x.tail):'뒷자리 없음')+'</small></td><td>'+esc(x.classroom||'—')+'</td><td><span class="roster-kind">'+LABEL[x.kind]+'</span> <small>'+esc(x.note)+'</small>'+readInfo(x)+pick+'</td></tr>';}).join('')+'</tbody></table></div>'+
      (draft.missing.length?'<details class="roster-missing"><summary>이 명단에 없는 재원생 '+draft.missing.length+'명</summary><p>'+draft.missing.map(p=>esc(p.name+'('+p.classroom+')')).join(', ')+'</p>'+act('명부에서 이 학생들 고르기','missing')+'<p class="note">그만둔 학생이면 명부에서 퇴원 처리하세요.</p></details>':'')+
      note+'<div class="roster-go">'+act(ready+'명 저장','save','primary',ready?'':'disabled')+(ask?'<small>확인 필요 '+ask+'명은 저장하지 않습니다.</small>':'')+act('다시 고르기','back','plain')+'</div>');
  }
  async function saveDraft(){
    const {branch:b,items,request}=draft,rows=P.toSave(items);
    if(!rows.length)return;
    await run(()=>api('roster-save',{branch:b,rows,request}),r=>{
      $('dialog').close();directory=null;group='재원';draw();openRooms(b);
      const did=[[r.added,'새 학생'],[r.moved,'반 이동·등록'],[r.updated,'정보 추가']].filter(([n])=>n).map(([n,t])=>t+' '+n+'명').join(' · ');
      msg((did?did+'을 저장했습니다. ':'이미 모두 저장된 명단입니다. ')+(r.gone?.length?'다른 분원으로 이관된 학생은 건너뛰었습니다: '+r.gone.join(', ')+'(다른 사람이면 신규상담 접수로 등록하세요). ':'')+nowText(r.today));
    });
  }
  // 시트가 여러 장이면 고르게 한다. '재원생 현황' 같은 이름을 먼저 골라 두고, 바꿀 수 있다.
  let sheets=Promise.resolve();
  async function askSheet(file){
    const at=$('import-sheets');at.innerHTML='';
    const names=file?await readSheet.sheets(file).catch(()=>[]):[];  // 읽지 못하는 파일은 확인을 누를 때 이유를 알린다
    if(names.length>1&&$('import-file')?.files[0]===file)at.innerHTML='<label>읽을 시트<select id="import-sheet">'+options(names,P.rosterSheet(names))+'</select></label>';
  }
  const readRows=async()=>{
    const file=$('import-file').files[0],text=$('import-text').value.trim();
    if(text)return rosterText(text);
    if(!file)throw Error('엑셀 파일을 고르거나 명단을 붙여 넣으세요.');
    await sheets;
    return rosterRows(await readSheet(file,$('import-sheet')?.value));
  };

  document.addEventListener('click',async e=>{
    const b=e.target.closest('button');if(!b)return;
    if(b.dataset.groupOf){open(b.dataset.groupOf);draw();return;}
    if(b.dataset.source){source(b.dataset.source);return;}
    const go=b.dataset.roster;if(!go||pending)return;
    try{
      if(go==='import'){directory=null;source();}  // 그사이 연결하거나 삭제한 학생이 있을 수 있으므로 배치상담 명단도 새로 읽는다
      else if(go==='back')source();
      else if(go==='check')await preview(await readRows());
      else if(go==='check-directory'){
        const ids=new Set([...$('roster-source').querySelectorAll('input:checked')].map(x=>x.value));
        if(!ids.size)return tell('등록할 학생을 고르세요.');
        await preview({list:directory.list.filter(m=>ids.has(m.id)).map(m=>({name:m.name,tail:m.tail,classroom:'',placement:m.id}))});
      }
      else if(go==='save')await saveDraft();
      else if(go==='missing'){picked=new Set(draft.missing.map(p=>p.id));open('재원');$('dialog').close();draw();}
      else if(go==='clear'){picked.clear();draw();}
      else if(go==='move'){
        const ids=[...picked],to=$('roster-to').value.trim();
        if(!to){msg('옮길 반을 고르거나 적어 주세요.');$('roster-to').focus();return;}
        const b1=branch();
        await run(()=>api('roster-move',{branch:b1,ids,classroom:to}),r=>{picked.clear();draw();openRooms(b1);msg((r.count?r.count+'명을 '+to+'으로 옮겼습니다. ':'이미 '+to+' 학생입니다. ')+nowText(r.today));});
      }
      else if(go==='lead'){
        const ids=[...picked],state=$('roster-state').value,b1=branch();
        if(!state){msg('바꿀 진행 상태를 고르세요.');$('roster-state').focus();return;}
        await run(()=>api('roster-lead',{branch:b1,ids,state}),r=>{picked.clear();draw();msg(r.count?r.count+'명의 진행 상태를 바꿨습니다: '+state:'이미 '+state+' 상태입니다.');});
      }
      else if(go==='regrade-go'||go==='regrade-del')await sendGrade(go==='regrade-del');
      else if(go==='hidden'){  // 검색한 이름 그대로 숨긴 학생 목록을 연다
        if(!$('home').hidden){$('search').value=$('quickStudent').value.trim();$('scope').selectedIndex=0;}
        open('숨김');$('goRoster').click();
      }
      else if(go==='hide')await hide([...picked]);
      else if(go==='hide-one')await hide([b.dataset.id]);
      else if(go==='hide-go')await hide(JSON.parse($('dialog').dataset.ids),JSON.parse($('dialog').dataset.told),$('hide-reason').value);
      else if(go==='unhide'||go==='unhide-one')await change('roster-unhide',b.dataset.id?[b.dataset.id]:[...picked],{},n=>n?n+'명의 숨김을 풀었습니다. 다시 다니는 학생이면 수강반에 등록해 주세요.':'이미 숨김을 푼 학생입니다.');
      else if(go==='erase')askErase([...picked]);
      else if(go==='erase-one')askErase([b.dataset.id]);
      else if(go==='erase-go')await eraseGo();
      else if(go==='leave')askLeave([...picked],b.dataset.state);
      else if(go==='leave-one')askLeave([b.dataset.id],b.dataset.state);
      else if(go==='leave-go')await change('roster-leave',JSON.parse($('dialog').dataset.ids),{state:b.dataset.state,reason:$('leave-reason').value},n=>n+'명을 '+b.dataset.state+' 처리했습니다. 휴원·퇴원 목록에서 다시 등록할 수 있습니다.');
    }catch(err){tell(err.message);}
  });
  document.addEventListener('change',e=>{
    const t=e.target;
    if(t.id==='roster-room'){room=t.value;draw();}
    else if(t.id==='roster-phase'){phase=t.value;draw();}
    else if(t.id==='import-file')sheets=askSheet(t.files[0]);
    else if(t.id==='directory-all'){for(const x of $('roster-source').querySelectorAll(':scope>.roster-directory label:not([hidden]) input'))x.checked=t.checked;}
    else if(t.id==='roster-all'){for(const p of visible())t.checked?picked.add(p.id):picked.delete(p.id);draw();}
    else if(t.dataset.pick){t.checked?picked.add(t.dataset.pick):picked.delete(t.dataset.pick);drawPick();}
    else if(t.dataset.choose){
      const at=draft.items.findIndex(x=>x.row===+t.dataset.choose),mine=people.filter(p=>p.branch===draft.branch);
      const other=t.value&&draft.items.some((x,i)=>i!==at&&x.id===t.value&&x.kind!=='skip');
      if(other){drawPreview();tell('이미 다른 줄이 그 학생입니다.');return;}
      draft.items[at]=P.choose(draft.origin[at],t.value,mine);drawPreview();
    }
  });
  document.addEventListener('input',e=>{
    if(e.target.id==='erase-word')$('dialog').querySelector('[data-roster=erase-go]').disabled=e.target.value.trim()!=='삭제';
    if(e.target.id!=='directory-find')return;
    const q=P.norm(e.target.value);
    for(const l of $('roster-source').querySelectorAll('.roster-directory label'))l.hidden=!l.dataset.name.includes(q);
    const quit=$('roster-source').querySelector('.roster-quit');
    if(quit&&q)quit.open=!!quit.querySelector('label:not([hidden])');  // 접힌 곳에만 있으면 펼쳐 보여 준다
  });

  // ── 학생 상세(학생관리)
  const place=()=>{const ym=day().slice(0,7);return A.of(s,{branch:s.branch,from:ym+'-01',to:ym+'-31'});};
  function student(){
    const can=permitted(),on=s.status==='등록',left=['휴원','퇴원'].includes(s.status),n=A.stats(place()),away=C.hidden(s),id='data-id="'+esc(s.id)+'"';
    const sorted=s.attendance.filter(a=>a.state).sort((a,b)=>b.date.localeCompare(a.date));
    return (away?'<section class="hidden-student"><p><b>숨긴 학생입니다.</b> '+esc(s.hidden)+'에 숨겼고, 기록은 그대로 있습니다. 반에 다시 등록하거나 다음 연락일을 정하면 숨김이 풀립니다.</p>'+
        (can?'<div class="buttons">'+act('숨김 해제','unhide-one','',id)+(hq()?act('완전히 삭제','erase-one','danger',id):'')+'</div>':'')+'</section>':'')+
      '<section><h2>수강 · 출결</h2>'+(left?'<p class="readonly"><b>'+esc(s.status)+'</b> '+esc([s.leave?.date,s.leave?.reason,s.classroom?'마지막 반 '+s.classroom:''].filter(Boolean).join(' · '))+'</p>':'')+
      (can?'<form id="enroll"><div class="grid">'+input('수강반','classroom','text',s.classroom,'required maxlength="60" list="student-rooms" autocomplete="off"')+'</div><button>'+(on?'수강반 저장':left?'다시 등록':'이 반에 등록')+'</button></form>'+datalist('student-rooms',rooms(s.branch))+
      '<form id="tail"><div class="grid">'+input('전화번호 뒷 4자리 <small>학생은 이름과 이 4자리로 입실</small>','tail','text',s.tail||'','inputmode="numeric" maxlength="13" autocomplete="off"')+'</div><button>입실 확인 저장</button></form>':'')+
      (can&&on?'<form id="att"><div class="grid">'+input('수업일','date','date',day(),'required')+input('수업','lesson','text',s.classroom,'required')+'<label>출결<select name="state">'+options(['출석','지각','결석','보강'])+'<option value="">미확인(기록 지우기)</option></select></label>'+
        '<label>결석 사유<select name="reason"><option value="">없음</option>'+options(A.REASONS)+'</select></label></div><button>출결 기록</button></form>':'')+
      (n.days?'<p class="note">이번 달 출석률 <b>'+(n.rate==null?'—':n.rate+'%')+'</b> · 출석 '+(n.present+n.makeup)+' · 지각 '+n.late+' · 결석 '+n.absent+(n.excused?' · 사유 있는 결석 '+n.excused:'')+'</p>':'')+
      table(['수업일','수업','출결','분원'],sorted.map(a=>[esc(a.date),esc(a.lesson),esc(a.state)+(a.reason?' · '+esc(a.reason):'')+(a.arrived?' <small>'+esc(a.arrived.slice(11,16))+'</small>':'')+(a.auto?' <small>자동 기록</small>':''),esc(a.branch)]))+'</section>'+
      (can?'<section><form id="note"><label>다음 상담자에게 남길 메모<textarea name="note" required></textarea></label><button>메모 기록</button></form>'+
      '<details><summary>이름·전형 고치기</summary><form id="basic"><div class="grid">'+input('학생 이름','name','text',s.name,'required maxlength="50"')+select('지원 전형','track',['미정','일반','학사'],s.track)+input('희망 대학·학과','target','text',s.target||'','maxlength="200"')+'</div><button>고친 내용 저장</button></form></details>'+
      (!['퇴원','상담'].includes(s.status)?'<details><summary>휴원 · 퇴원</summary><p class="note">기록은 남기고 출석부와 시험 명단에서만 뺍니다.</p><div class="buttons">'+(left?'':act('휴원 처리','leave-one','',id+' data-state="휴원"'))+act('퇴원 처리','leave-one','',id+' data-state="퇴원"')+'</div></details>':'')+
      (away?'':'<details><summary>그만둔 학생 숨기기</summary><p class="note">명부와 학생 검색, 연락할 학생에서도 뺍니다. 기록은 남고 학생 명부의 [숨김]에서 언제든 되돌릴 수 있습니다.'+(on||s.status==='휴원'?' 퇴원 처리도 함께 합니다.':'')+'</p><div class="buttons">'+act('숨기기','hide-one','',id)+'</div></details>')+
      (hq()?'<details><summary>다른 분원으로 이관</summary><form id="transfer"><div class="grid">'+select('인계 분원','branch',session.branches.filter(b=>b!==s.branch))+input('새 반','classroom')+input('인계 사유','note','text','','required')+'</div><button>이관 저장</button></form></details>':'')+'</section>':'')+logView();
  }
  // 저장 뒤 안내. 새 반에 등록하거나 이관했으면 태블릿 분원은 오늘 출석도 연다.
  function saved(r,form){if(form==='enroll'||form==='transfer'&&s.classroom)openRooms(s.branch);return nowText(r?.today);}

  // ── 성적 고치기
  function regrade(g){
    const keep=['kind','title','subject','date','attempt','school','year'];
    openDialog('<h2>성적 고치기</h2><p><b>'+esc(g.date+' '+g.title)+'</b> '+esc(g.subject)+' · '+g.attempt+'차</p><div class="grid" id="regrade">'+
      input('원점수','score','number',g.score,'step="any" min="0"')+input('시험 만점','maximum','number',g.maximum,'step="any" min="0"')+input('실측 백분위','percentile','number',g.percentile??'','step="any" min="0" max="100"')+input('응시인원','population','number',g.population??'','min="1"')+'</div>'+note+
      '<div class="roster-go">'+act('고친 점수 저장','regrade-go','primary')+act('이 성적 지우기','regrade-del')+'</div>');
    grading={...Object.fromEntries(keep.map(k=>[k,g[k]??''])),was:g.score+'/'+g.maximum};
  }
  let grading=null;
  async function sendGrade(remove){
    if(remove&&!confirm('이 성적을 지울까요? 지운 점수는 변경 이력에만 남습니다.'))return;
    const id=s.id,values=Object.fromEntries([...$('regrade').querySelectorAll('input')].map(x=>[x.name,x.value]));
    await run(()=>api('regrade',{student:id,...grading,...values,...(remove?{remove:true}:{})}),async()=>{$('dialog').close();msg(remove?'성적을 지웠습니다.':'성적을 고쳤습니다.');await openStudent(id);});
  }
  function open(name){group=name;room='';phase='';}
  return {show,refresh,open,student,saved,regrade,sendGrade};
})();
