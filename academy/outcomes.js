'use strict';
if(window.Academy){
  $('goOutcomes').hidden=false;
  $('goOutcomes').onclick=()=>{
    if(pending)return;
    const branches=session.staff.branch==='본부'?['전 분원',...session.branches]:session.branches;
    openDialog(`<div id="outcomes">
      <h2>합격자 취합</h2>
      <div class="out-controls">
        <label>학년도<input id="outYear" type="number" min="2000" max="2100" value="2027"></label>
        <label>분원<select id="outBranch">${options(branches)}</select></label>
        <label>학생·대학·모집단위<input type="search" id="outQuery" placeholder="이름 또는 대학 검색"></label>
        <label>결과<select id="outFilter">${options(['전체','1차 합격','1차 불합격','최종 합격','추가합격','예비','최종 불합격','결과 미입력'])}</select></label>
        <button id="outExport">조회 목록 CSV</button>
        <button id="outRecords" title="기존 합격자 로데이터와 같은 칸으로 저장합니다">합격자 자료 양식</button>
        <button id="outOpen" class="primary" aria-expanded="false">명단 붙여넣기</button>
      </div>
      <div id="outImport" hidden>
        <div class="out-controls">
          <label>지원 대학<input id="outSchool" placeholder="예) 이화여자대학교" maxlength="80"></label>
          <label>발표 단계<select id="outStage"><option>1차</option><option>최종</option></select></label>
          <button id="outPreview">학생·원서 대조</button>
        </div>
        <label>엑셀에서 제목 행을 빼고 복사해 주세요. 한 번에 한 대학씩 최대 200행을 입력할 수 있습니다.
          <textarea id="outPaste" rows="3" placeholder="학생명 또는 학생번호　　모집단위　　결과　　전형(선택)　　캠퍼스(선택)"></textarea></label>
        <div class="note">1차는 합격·불합격, 최종은 합격·추가합격·예비·불합격으로 입력하세요. 전형은 일반·학사·미확인 중 선택합니다. 각 열은 탭으로 구분합니다.</div>
        <div id="outReview"></div>
      </div>
      <p id="outMessage" role="status"></p>
      <div id="outStats"></div>
      <div id="outRows"></div>
      <p class="note">1차와 최종 결과를 별도로 집계합니다. 학생 수는 학생번호별 한 명, 합격 건수는 원서별 한 건입니다. 최종 합격에는 추가합격을 포함합니다.</p>
    </div>`);
    let filtered=[],preview=[];
    const branch=()=>$('outBranch').value;
    const year=()=>Number($('outYear').value);
    const message=text=>$('outMessage').textContent=text;
    const last=a=>['예비','합격','추가합격','불합격'].includes(a.state)?a.state:'';
    const pass=a=>['합격','추가합격'].includes(last(a));
    const first=a=>a.firstResult||'';
    const filters={
      '전체':()=>true,'1차 합격':a=>first(a)==='합격','1차 불합격':a=>first(a)==='불합격',
      '최종 합격':pass,'추가합격':a=>last(a)==='추가합격','예비':a=>last(a)==='예비',
      '최종 불합격':a=>last(a)==='불합격','결과 미입력':a=>!first(a)&&!last(a)
    };
    function refresh(){
      const q=$('outQuery').value.trim().toLowerCase().replace(/\s/g,'');
      filtered=[];
      for(const p of people){
        if(branch()!=='전 분원'&&p.branch!==branch())continue;
        for(const a of p.applications){
          if(a.year!==year()||['취소','상담 추천'].includes(a.state)||!filters[$('outFilter').value](a))continue;
          const text=[p.name,p.id,p.classroom,a.school,a.campus,a.department,a.track].join(' ').toLowerCase().replace(/\s/g,'');
          if(text.includes(q)||text.replace(/여자대학교/g,'여대').replace(/대학교/g,'대').includes(q))filtered.push({p,a});
        }
      }
      const summary=test=>{
        const list=filtered.filter(({a})=>test(a));
        return new Set(list.map(x=>x.p.id)).size+'명 · '+list.length+'건';
      };
      const stats=[['조회 원서',summary(filters['전체'])],['1차 합격',summary(filters['1차 합격'])],
        ['1차 불합격',summary(filters['1차 불합격'])],['최종 합격',summary(pass)],['예비',summary(filters['예비'])],['최종 불합격',summary(filters['최종 불합격'])]];
      $('outStats').innerHTML=stats.map(([label,n])=>'<div>'+label+'<strong>'+n+'</strong></div>').join('');
      $('outExport').disabled=!filtered.length;
      $('outRows').innerHTML=filtered.length?table(['분원 · 반','학생','대학 · 전형','모집단위','상담 판정','1차','최종','관리'],
        filtered.map(({p,a},i)=>[esc([p.branch,p.classroom].filter(Boolean).join(' · ')),esc(p.name)+'<small>'+esc(p.id)+(ConsultPlan.hidden(p)?' · 숨긴 학생':'')+'</small>',
          esc([a.school,a.campus,a.track].filter(Boolean).join(' · ')),esc(a.department),esc(['직접 등록','배치상담'].includes(a.band)?'—':a.band),
          esc(first(a)||'—'),esc(last(a)||'—'),'<button data-out-edit="'+i+'">정정</button>'])):
        '<p class="note">조회된 원서가 없습니다. 학생·상담에 등록한 학생은 명단 붙여넣기로 원서와 결과를 함께 추가할 수 있습니다.</p>';
    }
    $('outRows').onclick=async e=>{
      const i=e.target.dataset.outEdit;
      if(i===undefined||pending)return;
      const {p,a}=filtered[i];
      $('dialog').close();tab=studentStage=5;
      try{
        await openStudent(p.id);
        const current=s?.id===p.id&&s.applications.find(x=>['year','school','campus','department','track','field'].every(k=>x[k]===a[k]));
        if(current)editApplication(current);else msg('원서를 다시 확인하세요.');
      }catch(err){msg(err.message);}
    };
    $('outExport').onclick=()=>{
      const rows=[['학년도','분원','반','학생번호','학생명','대학','캠퍼스','모집단위','전형','상담 판정','1차','최종'],
        ...filtered.map(({p,a})=>[a.year,p.branch,p.classroom,p.id,p.name,a.school,a.campus,a.department,a.track,a.band,first(a),last(a)])];
      const cell=x=>'"'+String(x??'').replace(/^([\s]*[=+@-])/,"'$1").replaceAll('"','""')+'"';
      const csv=rows.map(row=>row.map(cell).join(',')).join('\r\n');
      const a=document.createElement('a');
      a.href=URL.createObjectURL(new Blob(['\uFEFF'+csv],{type:'text/csv;charset=utf-8;'}));
      a.download=year()+'_전형결과.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
    };
    // 고른 학년도·분원의 합격(추가합격 포함)을 기존 합격자 로데이터의 건별 양식으로 저장한다. 칸 정의는 consult-plan.js.
    $('outRecords').onclick=()=>{
      const list=people.filter(p=>branch()==='전 분원'||p.branch===branch()),rows=ConsultPlan.results(list,year(),day());
      if(rows.length===1)return message(year()+'학년도에 최종 합격이나 추가합격으로 기록된 원서가 없습니다.');
      const a=document.createElement('a');
      a.href=URL.createObjectURL(new Blob([ConsultPlan.csv(rows)],{type:'text/csv;charset=utf-8;'}));
      a.download=year()+'_합격자_자료.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
      const won=list.filter(p=>p.applications.some(x=>x.year===year()&&pass(x))),bare=won.filter(p=>!p.base);
      message('합격 '+(rows.length-1)+'건을 저장했습니다. 이름과 전화 뒷자리가 들어 있으니 외부로 보내지 마세요.'+(bare.length?' 시작할 때 실력·학력이 비어 있는 합격자 '+bare.length+'명: '+bare.slice(0,5).map(p=>p.name).join(', ')+(bare.length>5?' 외':''):''));
    };
    function reset(){preview=[];$('outReview').replaceChildren();message('');}
    for(const id of ['outQuery','outFilter'])$(id).oninput=refresh;
    for(const id of ['outBranch','outYear'])$(id).oninput=()=>{reset();refresh();};
    for(const id of ['outSchool','outStage','outPaste'])$(id).oninput=reset;
    $('outOpen').onclick=()=>{
      const hide=!$('outImport').hidden;
      $('outImport').hidden=hide;$('outOpen').setAttribute('aria-expanded',String(!hide));
      $('outOpen').textContent=hide?'명단 붙여넣기':'입력 접기';
      if(!hide)$('outSchool').focus();
    };
    function selection(){
      const items=[];
      $('outReview').querySelectorAll('select').forEach((el,i)=>{
        if(el.value!=='')items.push({...preview[i].choices[Number(el.value)],result:preview[i].result});
      });
      return items;
    }
    function picked(){
      const n=selection().length;
      $('outSave').disabled=!n;
      $('outSave').textContent=$('outStage').value+' 결과 '+n+'행 저장';
      message('총 '+preview.length+'행 중 '+(preview.length-n)+'행 보류 · 학생번호와 전형을 확인한 행만 저장하세요.');
    }
    $('outPreview').onclick=async()=>{
      reset();
      if(branch()==='전 분원')return message('등록할 분원 한 곳을 선택하세요.');
      try{
        const stage=$('outStage').value;
        preview=await api('outcome-preview',{branch:branch(),year:year(),school:$('outSchool').value,stage,text:$('outPaste').value});
        const rows=preview.map(({name,department,result,choices,issue,ambiguous},i)=>{
          const auto=!ambiguous&&choices.length===1&&choices[0].revision>0;
          const opts=choices.map((a,j)=>{
            const info=[a.name,ConsultPlan.hidden(people.find(p=>p.id===a.student)||{})&&'숨긴 학생',a.classroom,a.student,a.campus,a.track,a.revision?'기존 원서':'새 원서',a.firstResult&&'1차 '+a.firstResult,last(a)&&'최종 '+a.state];
            return '<option value="'+j+'" '+(auto?'selected':'')+'>'+esc(info.filter(Boolean).join(' · '))+'</option>';
          });
          const menu='<select aria-label="'+(i+1)+'행 원서 선택"><option value="">보류'+(ambiguous?' · 동명이인 확인':'')+'</option>'+opts.join('')+'</select>';
          return [i+1,esc(name),esc(department),esc(result),issue?esc(issue)+menu:menu];
        });
        $('outReview').innerHTML=table(['행','학생','모집단위',esc(stage),'학생번호 · 전형 · 원서 확인'],rows)+'<button id="outSave" class="primary"></button>';
        $('outReview').onchange=picked;$('outSave').onclick=save;picked();
      }catch(err){message(err.message);}
    };
    async function save(){
      const items=selection(),stage=$('outStage').value;
      if(!items.length||pending)return;
      const remaining=preview.length-items.length;
      const menus=$('outReview').querySelectorAll('select');
      const held=$('outPaste').value.split(/\r?\n/).filter(l=>l.trim())
        .filter((_,i)=>menus[i].value==='');
      pending=true;$('outcomes').inert=true;
      try{
        const {saved}=await api('outcome-save',{stage,items});
        reset();
        $('outPaste').value=held.join('\n');
        if(!remaining)$('outOpen').click();
        $('outFilter').value='전체';$('outQuery').value='';
        await reloadList();refresh();
        if(s&&items.some(a=>a.student===s.id)&&!$('panel').querySelector('form[data-edited]')){
          s=people.find(p=>p.id===s.id);if(s)render();
        }
        message(stage+' 결과 '+saved+'건 저장 · 중복 '+(items.length-saved)+'행 제외 · 보류 '+remaining+'행');
      }catch(err){message(err.message);}
      finally{pending=false;if($('outcomes'))$('outcomes').inert=false;}
    }
    const sync=()=>{if(!pending&&$('outcomes'))refresh();};
    window.addEventListener('academy-changed',sync);
    $('dialog').addEventListener('close',()=>{
      window.removeEventListener('academy-changed',sync);
      $('outcomes')?.remove();
    },{once:true});
    refresh();
  };
}
