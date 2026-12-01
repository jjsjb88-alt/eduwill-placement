'use strict';
(() => {
  const $=id=>document.getElementById(id);
  const rangeGap=n=>n<.01?'0.01점 미만':Number(n.toFixed(2))+'점';
  function node(tag,text,cls){
    const item=document.createElement(tag);
    if(text!=null)item.textContent=text;
    if(cls)item.className=cls;
    return item;
  }
  function svgElement(tag,attributes,text){
    const item=document.createElementNS('http://www.w3.org/2000/svg',tag);
    for(const [key,value] of Object.entries(attributes))item.setAttribute(key,value);
    if(text!=null)item.textContent=text;
    return item;
  }
  function radarPlot(labels,student,school){
    const chart=svgElement('svg',{viewBox:'0 0 336 208',role:'img','aria-label':'여섯 영역의 학생 정답률과 대학 출제 요구도. 아래 영역별 수치에서 값을 확인할 수 있습니다.'});
    const point=(i,n)=>{const a=(i*60-90)*Math.PI/180;return [168+72*n*Math.cos(a),103+72*n*Math.sin(a)];};
    for(const scale of [.25,.5,.75,1])chart.append(svgElement('polygon',{points:labels.map((_,i)=>point(i,scale)).join(' '),class:'radarGrid'}));
    labels.forEach((label,i)=>{
      const [x,y]=point(i,1),[lx,ly]=point(i,1.18);
      chart.append(svgElement('line',{x1:168,y1:103,x2:x,y2:y,class:'radarGrid'}),
        svgElement('text',{x:lx,y:ly+4,'text-anchor':i%3===0?'middle':i<3?'start':'end'},label));
    });
    for(const [values,cls] of [[school,'paperShape'],[student,'studentShape']]){
      if(values.every(Number.isFinite))chart.append(svgElement('polygon',{points:values.map((v,i)=>point(i,v/100)).join(' '),class:cls}));
      values.forEach((v,i)=>{
        if(!Number.isFinite(v))return;
        const [x,y]=point(i,v/100);
        chart.append(svgElement('circle',{cx:x,cy:y,r:cls==='studentShape'?3:2.5,class:cls}));
      });
    }
    return chart;
  }
  function renderPercentile(row,name){
    const card=$('percentileCard');card.replaceChildren(node('h3','학과별 백분위'));
    if(!row){card.append(node('p','선택 조건에 맞는 학과가 없습니다.'));return;}
    const head=node('div',null,'analysisGrade');
    const state=row.admission,grade=state&&!state.eligible?state.label:row[4]==='판정 자료 없음'?'판정 미산출':row[4];
    head.append(node('strong',name),node('span',grade,'band '+grade));
    card.append(head);
    if(state&&!state.eligible){
      card.append(node('p',row[14]?'올해 이 전형은 선발하지 않습니다.':state.issues.map(i=>i.text).join(' ')||'현재 판정에 필요한 자료를 확인 중입니다.'));
      return;
    }
    if(state?.provisional)card.append(node('p','과거 합격 구간 기준 참고 판정 · 올해 모집 여부 확인 전','analysisEmpty'));
    const charts=(row[8]||[]).filter(c=>[c.low,c.high,c.value].every(v=>Number.isFinite(v)&&v>=0&&v<=100)&&c.low<=c.high);
    if(!charts.length){card.append(node('p','이 학과·전형에서 비교할 백분위 구간을 확인할 수 없습니다.'));return;}
    for(const c of charts){
      const range=row[6]?'추정 구간':c.subject.includes('%')?'가중 비교 구간':'합격자 기준 구간';
      const item=node('div',null,'analysisRange');
      const caption=node('p');caption.append(node('b',c.subject),' · 최근 백분위 ',node('strong',c.value.toFixed(1)));
      item.append(caption);
      const rail=node('div',null,'analysisRail'),zone=node('i'),dot=node('b');
      rail.setAttribute('aria-hidden','true');zone.style.left=c.low+'%';zone.style.width=(c.high-c.low)+'%';dot.style.left=c.value+'%';
      rail.append(zone,dot);item.append(rail);
      const ticks=node('div',null,'analysisTicks');ticks.setAttribute('aria-hidden','true');
      ticks.append(...['0','50','100'].map(v=>node('span',v)));item.append(ticks);
      item.append(node('small',range+' '+Number(c.low.toFixed(4))+'–'+Number(c.high.toFixed(4))+' · '+(c.value<c.low?'하한보다 '+rangeGap(c.low-c.value)+' 낮음':
        c.value>c.high?'상한보다 '+rangeGap(c.value-c.high)+' 높음':'구간 안')));
      card.append(item);
    }
    card.append(node('p','점은 학생의 최근 백분위, 색 띠는 이 학과·전형의 비교 구간입니다. 기출 6개 영역은 보완할 유형을 찾을 때 참고합니다.','analysisEmpty'));
  }
  window.renderReportRadar=(report,school,row,name,field)=>{
    const host=$('radarCard'),focus=$('radarFocus'),data=report.radar;
    const labels=report.profiles?.labels||['어휘력','문법·어법','독해','논리·추론','깊은 추론','고난도 어휘'];
    const group=['인문','자연'].includes(field)?field:'전체';
    const profiles=report.profiles?.fields?.[group]||{};
    const campus=row?.admission?.currentCampus||row?.[2]||(row?.[11]?.length===1?row[11][0]:'');
    const key=campus&&profiles[school+'('+campus+')']?school+'('+campus+')':school;
    const profile=profiles[key];
    const mine=labels.map((_,i)=>data?.axes?.[i]?.[0]>=10?data.axes[i][1]:null);
    const paper=profile?.axes||labels.map(()=>null);
    host.replaceChildren(node('h3','영어 기출 6개 영역'));
    focus.hidden=true;focus.replaceChildren();
    const legend=node('div',null,'radarLegend');
    if(data)legend.append(node('span','학생 정답률 · '+data.attempts+'회 '+data.questions.toLocaleString('ko-KR')+'문항','studentKey'));
    if(profile)legend.append(node('span','학교 출제 요구도 · '+profile.papers+'개 시험지','paperKey'));
    host.append(legend);
    if(data||profile){
      host.append(radarPlot(labels,mine,paper));
      const details=node('details'), summary=node('summary','영역별 수치와 자료 기준'), table=node('table');
      const head=table.createTHead().insertRow();
      for(const title of ['영역','학생 정답률','학교 요구도'])head.append(node('th',title));
      const body=table.createTBody();
      labels.forEach((label,i)=>{
        const tr=body.insertRow(),n=data?.axes?.[i]?.[0]||0;
        tr.append(node('th',label),node('td',n>=10?mine[i]+'% ('+n+'문항)':n?n+'문항 · 표본 부족':'자료 없음'),
          node('td',Number.isFinite(paper[i])?String(paper[i]):'자료 없음'));
      });
      details.append(summary,table,node('p','학생은 영역별 10문항 이상 응답한 경우 정답률을 표시합니다. 한 문항은 여러 영역에 해당할 수 있습니다.'));
      if(profile)details.append(node('p',key+' · '+group+' 기준 · '+profile.years.join('·')+'학년도. 학교 요구도는 해당 연도 시험지 사이의 상대 순위를 평균한 값입니다.'));
      host.append(details);
    }
    if(!data)host.append(node('p',data===false?'학생 기출 분석을 불러오지 못했습니다. 다시 조회해 주세요.':'이 학생에게 연결된 문항별 기출 답안이 없습니다.','analysisEmpty'));
    else if(mine.some(v=>v===null))host.append(node('p','응답이 10문항 미만인 영역은 학생 점을 생략했습니다.','analysisEmpty'));
    if(!profile)host.append(node('p',report.profiles===false?'학교 출제 자료를 불러오지 못했습니다.':'이 학교·계열에 연결된 영어 출제 자료가 없습니다.','analysisEmpty'));
    const idx=data?.focus?.[group]?.[key];
    if(Number.isInteger(idx)&&Number.isFinite(mine[idx])&&Number.isFinite(paper[idx])){
      focus.append(node('strong','우선 보완　'+labels[idx]),'　학생 정답률 '+mine[idx]+'% · 학교 출제 요구도 '+paper[idx]);
      focus.hidden=false;
    }
    renderPercentile(row,name);
  };
})();
