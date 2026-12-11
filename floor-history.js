// Aggregate data are loaded only after the consultation room is unlocked.
const textKey=s=>String(s||'').normalize('NFKC').replace(/\s/g,'');
const campus=s=>s.match(/\(([^()]*)\)$/)?.[1]||'';
const base=s=>s.split('(')[0].trim();
const point=n=>(n>0?'+':'')+n.toFixed(1);
const yearText=ys=>ys.length===1?ys[0]+'년':ys[0]+'–'+ys.at(-1)+'년 중 '+ys.length+'개년';

export function matchedFloors(rows,school,unit) {
  const a=unit.admission;
  const location=a?.currentCampus||unit[2]||campus(school);
  const names=new Set([unit[0],...(a?.sources||[]).filter(x=>base(x.school)===base(school)&&x.track===unit[3]&&(!location||!x.campus||x.campus===location)).map(x=>x.department)].map(textKey));
  const exact=rows.filter(([s,t,d])=>base(s)===base(school)&&t===unit[3]&&names.has(textKey(d))&&(!campus(s)||campus(s)===location));
  return exact.filter(r=>!campus(r[0])||location);
}

export function floorPanels(el,load){
  let request;
  const fetchData=()=>request??=load().catch(error=>{request=null;throw error;});
  function table(headers,rows){
    const wrapper=el('div',null,'floorScroll'),tbl=el('table'),head=el('thead'),tr=el('tr'),body=el('tbody');
    headers.forEach(h=>tr.append(el('th',h)));head.append(tr);
    for(const row of rows){
      const line=el('tr');
      row.forEach(v=>line.append(el('td',v)));body.append(line);
    }
    tbl.append(head,body);wrapper.append(tbl);return wrapper;
  }
  function note(root){
    root.append(el('p','하단은 합격 사례를 백분위순으로 정렬했을 때 아래에서 25% 부근의 값입니다. 한 사례의 최근 응시월 최대 3개의 중앙값을 사용합니다. 대학의 합격 최저점과는 다릅니다.','floorNote'),
      el('p','2015–2022 합격자 원장 · 학교·전형·과목별 5건 이상. 예비번호는 2019–2022 내부 예비순위표와 가천대 2022 대학 발표에서 같은 학년도·전형·학과로 확인한 값입니다. 번호는 충원 인원과 다를 수 있습니다. 판정에 가산하지 않습니다.','floorNote'));
  }
  function details(root,rows){
    for(const [s,t,d,sub,n,q,school,ys,pairs,field,peer,size] of rows){
      const block=el('div',null,'floorUnit');
      block.append(el('b',d+' · '+sub+' 백분위'),el('small',s+' · '+t+' · '+yearText(ys)+' · '+n+'건'));
      const stats=el('dl');
      for(const [k,v] of [['학과 하단',q.toFixed(1)],['대학 하단',school.toFixed(1)],...(peer==null?[]:[[field+' 하단',peer.toFixed(1)],['계열 대비',point(q-peer)+'p']])]){
        const item=el('div');item.append(el('dt',k),el('dd',v));stats.append(item);
      }
      block.append(stats);
      if(peer!=null)block.append(el('small','같은 대학·전형·과목에서 계열이 확인된 '+size+'건 기준'));
      if(pairs.length){
        block.append(table(['학년도','표본','학과 하단','모집','최종 예비','출처'],pairs.map(([y,c,v,seats,r])=>[y,c+'건',v==null?'3건 미만':v.toFixed(1),seats+'명',r===0?'0번':r+'번',s==='가천대학교'&&y===2022?'대학 발표':'내부 취합'])));
      }else block.append(el('small','동일 연도 예비번호 미확인 · 충원 규모는 판단 보류'));
      root.append(block);
    }
  }
  function panel(title,render){
    const box=el('details',null,'floorPanel'),body=el('div');box.append(el('summary',title),body);
    box.addEventListener('toggle',async()=>{
      if(!box.open||body.dataset.done)return;
      body.textContent='자료를 확인하고 있습니다.';
      try{
        const data=await fetchData();body.replaceChildren();render(body,data);note(body);body.dataset.done='1';
      }catch{body.textContent='자료를 열지 못했습니다. 접었다가 다시 열어주세요.';}
    });
    return box;
  }
  function assessment(school,row){
    return panel('합격자 백분위 하단과 최종 예비번호',(root,data)=>{
      const found=matchedFloors(data.rows,school,row);
      if(found.length)details(root,found);
      else root.append(el('p','이 모집단위에 직접 연결할 표본이 부족합니다. 과거 합격 백분위에서 대학별 기록을 확인할 수 있습니다.'));
    });
  }
  function archive(school,track,matches){
    return panel('대학별 하단 비교 · 학과별 예비번호',(root,data)=>{
      const keep=([s,t])=>base(s)===school&&(track==='전체'||t===track);
      const list=data.schools.filter(keep);
      if(list.length)root.append(table(['대학·캠퍼스','전형','과목','표본','하단'],list.map(([s,t,sub,n,q])=>[s,t,sub,n+'건',q.toFixed(1)])));
      const filter=el('select');filter.setAttribute('aria-label','비교 과목');
      for(const sub of ['영어','수학'])filter.add(new Option(sub+' 백분위',sub));
      const result=el('div');root.append(filter,result);
      function draw(){
        const rows=data.rows.filter(r=>keep(r)&&matches(r[2])&&r[3]===filter.value);
        rows.sort((a,b)=>a[5]-b[5]||a[2].localeCompare(b[2],'ko'));
        result.replaceChildren(el('p',rows.length+'개 학과·전형 · 하단이 낮은 순서입니다. 학과를 열면 연도별 예비번호가 표시됩니다.'));
        for(const r of rows){
          const line=el('details',null,'floorLine');
          line.append(el('summary',[r[2],campus(r[0]),r[1],r[5].toFixed(1)+' · '+r[4]+'건',r[8].length?'예비 '+r[8].length+'개년':''].filter(Boolean).join('  ·  ')));
          line.addEventListener('toggle',()=>{if(line.open&&line.children.length===1)details(line,[r]);});
          result.append(line);
        }
      }
      filter.onchange=draw;draw();
      const guide=el('details',null,'floorGuide');
      guide.append(el('summary','백분위 하단이 낮으면 예비번호도 더 많이 돌까요?'),
        el('p','대학·캠퍼스, 전형, 학년도와 계열을 맞춰 비교해도 일관된 경향을 확인하기 어려웠습니다. 예비번호는 해당 모집단위의 실제 기록을 참고하세요.'),
        table(['일반편입','학과 수','계열 대비 하단','대조 건수','예비번호 ÷ 모집'],data.group.filter(r=>r[1]!=='기타').map(([f,g,n,v,c,x])=>[g,n,v==null?'—':point(v)+'p',c,c>=5?x.toFixed(2):'표본 부족'])),
        el('p','인문은 영어, 자연은 수학 기준입니다. 차이는 2개년 이상 학과의 중앙값이고, 예비번호 ÷ 모집인원은 같은 해 백분위 표본 3건 이상인 학과의 중앙값입니다. 지원 가능성을 뜻하지 않습니다.','floorNote'));
      guide.append(table(['일반편입','학과·연도 수','순위 상관'],data.corr.filter(r=>r[1]==='일반').map(([f,t,n,v])=>[f,n,v==null?'—':(v>0?'+':'')+v.toFixed(3)])),
        el('p','같은 대학·캠퍼스의 같은 해, 전형, 계열에서 학과 하단과 최종 예비번호 ÷ 모집인원의 순위를 비교했습니다. 하단이 낮을수록 예비번호가 크면 음수가 됩니다. 두 계열 모두 약한 양의 관계였습니다.','floorNote'),
        el('p','해당 연도 학과 3건·대학 10건 이상이며 비교 가능한 학과가 3개 이상인 집단을 사용했습니다. 모집인원이 불분명하거나 예비번호가 모집인원의 15배를 넘는 기록은 제외했습니다.','floorNote'));
      root.append(guide);
    });
  }
  return {archive,assessment};
}
