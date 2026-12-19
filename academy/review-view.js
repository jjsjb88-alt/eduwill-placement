'use strict';
// 오답 복습 플래너 화면·인쇄·복사. review-plan.js 다음에 불러온다.
(()=>{
  const P=window.ReviewPlan;
  const h=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul'}).format(new Date());
  const meaningOf=(plan,w)=>plan.words.find(x=>x.word===w)?.meaning||'';
  const chips=words=>words.length?words.map(w=>'<span class="rv-word">'+h(w)+'</span>').join(''):'<span class="rv-none">—</span>';

  function scheduleTable(plan){
    return '<table class="rv-table"><thead><tr><th scope="col">날짜</th><th scope="col">복습 단어</th></tr></thead><tbody>'+
      plan.schedule.map((s,i)=>'<tr'+(i===0?' class="rv-today"':'')+'><th scope="row">'+h(P.label(s.date))+(i===0?' 오늘':'')+'</th><td>'+chips(s.words)+'</td></tr>').join('')+
      '</tbody></table>';
  }

  // 학생 상세(성적관리) 섹션
  function section(person,day=today()){
    const plan=P.build(person.grades,day);
    const body=plan.words.length?
      '<p class="note">데일리 '+plan.tests+'회 · 오답 단어 '+plan.words.length+'개 · 반복 오답 '+plan.repeat.length+'개. 마지막으로 틀린 날부터 1·3·7일 뒤에 다시 봅니다.</p>'+
      scheduleTable(plan)+
      (plan.repeat.length?'<p class="rv-repeat"><b>반복 오답</b> '+chips(plan.repeat)+'</p>':'')+
      '<div class="rv-actions"><button type="button" data-act="review-print">복습지 인쇄</button><button type="button" data-act="review-copy">학생 전달 문구 복사</button></div>':
      '<p class="note">자동 채점된 데일리 오답이 아직 없습니다. 출석부에서 어휘 데일리를 진행하면 여기에 복습 계획이 만들어집니다.</p>';
    return '<section class="review-plan"><h3>오답 복습 플래너</h3>'+body+'</section>';
  }

  function sheet(person,day){
    const plan=P.build(person.grades,day);
    const words=[...new Set([...plan.schedule[0].words,...plan.repeat])];
    const rows=words.length?words:plan.words.slice(0,10).map(w=>w.word);
    return '<article class="rv-sheet"><header><h1>어휘 오답 복습지</h1><p>'+h(person.name)+' · '+h([person.branch,person.classroom].filter(Boolean).join(' '))+' · '+h(P.label(day))+'</p></header>'+
      (rows.length?'<h2>오늘의 셀프 테스트</h2><table class="rv-table rv-test"><thead><tr><th scope="col">번호</th><th scope="col">단어</th><th scope="col">뜻 쓰기</th><th scope="col">확인</th></tr></thead><tbody>'+
        rows.map((w,i)=>'<tr><td>'+(i+1)+'</td><td>'+h(w)+'</td><td></td><td>□</td></tr>').join('')+'</tbody></table>':
        '<p>복습할 오답이 없습니다.</p>')+
      '<h2>7일 복습 플래너</h2>'+scheduleTable(plan)+
      (rows.some(w=>meaningOf(plan,w))?'<h2>정답 확인 (셀프 테스트 후)</h2><p class="rv-key">'+rows.map((w,i)=>(i+1)+'. '+h(w)+' — '+h(meaningOf(plan,w)||'뜻 기록 없음')).join('　')+'</p>':'')+
      '<p class="rv-tip">뜻을 가리고 말해 본 뒤, 틀린 단어는 3번 써 보세요.</p></article>';
  }

  function print(people,day=today()){
    document.getElementById('review-print')?.remove();
    const box=document.createElement('div');
    box.id='review-print';
    box.innerHTML=people.map(p=>sheet(p,day)).join('');
    document.body.append(box);
    document.body.classList.add('printing-review');
    const done=()=>{document.body.classList.remove('printing-review');box.remove();window.removeEventListener('afterprint',done);};
    window.addEventListener('afterprint',done);
    window.print();
  }

  async function copy(text){
    try{await navigator.clipboard.writeText(text);return true;}
    catch{
      const area=document.createElement('textarea');
      area.value=text;area.className='rv-copy';document.body.append(area);area.select();
      const ok=document.execCommand?.('copy');area.remove();return !!ok;
    }
  }
  const messageFor=(person,day=today())=>P.message(person.name,P.build(person.grades,day));

  // 반 출석부 요약
  function classSection(people,day=today()){
    if(!people.length)return '<p class="note">이 반에 등록된 학생이 없습니다.</p>';
    const r=P.classSummary(people,day);
    const due=r.students.filter(s=>s.due);
    return '<p class="note">'+h(P.label(r.since))+'부터 오늘까지 반 전체 오답</p>'+
      (r.top.length?'<ol class="rv-top">'+r.top.map(t=>'<li><span class="rv-word">'+h(t.word)+'</span><small>'+t.students+'명</small></li>').join('')+'</ol>':'<p class="note">최근 7일 오답이 없습니다.</p>')+
      '<p class="note">오늘 복습 대상 '+due.length+'명'+(due.length?' · '+due.slice(0,8).map(s=>h(s.name)+' '+s.due+'개').join(', ')+(due.length>8?' 외':''):'')+'</p>';
  }

  window.ReviewView={section,print,copy,messageFor,classSection,today};
})();
