'use strict';
(() => {
  const $=id=>document.getElementById(id);
  const defaultLabels=['어휘력','문법·어법','독해','논리·추론','깊은 추론','고난도 어휘'];
  const percent=n=>Number.isFinite(n)&&n>=0&&n<=100;
  const count=n=>Number.isSafeInteger(n)&&n>=0;
  const sixAxes=axes=>Array.isArray(axes)&&axes.length===6?axes:[];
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
  function radarPlot(labels,student){
    const chart=svgElement('svg',{viewBox:'0 0 336 208',role:'img','aria-label':'학생의 영역별 관측 정답률, 0부터 100퍼센트. 문항 난도는 보정하지 않았습니다. 아래 영역별 수치에서 값을 확인할 수 있습니다.'});
    const point=(i,n)=>{const a=(i*60-90)*Math.PI/180;return [168+72*n*Math.cos(a),103+72*n*Math.sin(a)];};
    for(const scale of [.25,.5,.75,1])chart.append(svgElement('polygon',{points:labels.map((_,i)=>point(i,scale)).join(' '),class:'radarGrid'}));
    labels.forEach((label,i)=>{
      const [x,y]=point(i,1),[lx,ly]=point(i,1.18);
      chart.append(svgElement('line',{x1:168,y1:103,x2:x,y2:y,class:'radarGrid'}),
        svgElement('text',{x:lx,y:ly+4,'text-anchor':i%3===0?'middle':i<3?'start':'end'},label));
    });
    if(student.every(percent))chart.append(svgElement('polygon',{points:student.map((v,i)=>point(i,v/100)).join(' '),class:'studentShape'}));
    student.forEach((v,i)=>{
      if(!percent(v))return;
      const [x,y]=point(i,v/100);
      chart.append(svgElement('circle',{cx:x,cy:y,r:3,class:'studentShape'}));
    });
    return chart;
  }
  function evidenceTable(labels,title,values){
    const table=node('table'),head=table.createTHead().insertRow();
    for(const label of ['영역',title]){const th=node('th',label);th.setAttribute('scope','col');head.append(th);}
    const body=table.createTBody();
    labels.forEach((label,i)=>{const tr=body.insertRow(),th=node('th',label);th.setAttribute('scope','row');tr.append(th,node('td',values[i]));});
    return table;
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
    const charts=(Array.isArray(row[8])?row[8]:[]).filter(c=>c&&typeof c.subject==='string'&&[c.low,c.high,c.value].every(percent)&&c.low<=c.high);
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
    card.append(node('p','점은 학생의 최근 백분위, 색 띠는 이 학과·전형의 비교 구간입니다. 기출 난도 기준의 능력 비교는 이 판정에 반영하지 않습니다.','analysisEmpty'));
  }
  window.renderReportRadar=(report,school,row,name,field)=>{
    const host=$('radarCard'),focus=$('radarFocus'),data=report.radar;
    const suppliedLabels=report.profiles?.labels;
    const labels=Array.isArray(suppliedLabels)&&suppliedLabels.length===6&&suppliedLabels.every(v=>typeof v==='string'&&v.trim())&&new Set(suppliedLabels).size===6?suppliedLabels:defaultLabels;
    const group=['인문','자연'].includes(field)?field:'전체';
    const profiles=report.profiles?.fields?.[group]||{};
    const campus=row?.admission?.currentCampus||row?.[2]||(row?.[11]?.length===1?row[11][0]:'');
    const campusKey=campus?school+'('+campus+')':null;
    const key=campusKey&&profiles[campusKey]?campusKey:school;
    const profile=profiles[key];
    focus.hidden=true;focus.replaceChildren();
    const scope={school,campus,field:group};
    if(window.PlacementDifficulty?.render(host,report,scope)){renderPercentile(row,name);return;}
    const axes=sixAxes(data?.axes);
    const mine=labels.map((_,i)=>count(axes[i]?.[0])&&axes[i][0]>=10&&percent(axes[i][1])?axes[i][1]:null);
    host.replaceChildren(node('h3','대학 기출 난도 비교'));
    focus.hidden=true;focus.replaceChildren();
    const status=node('div',null,'radarPending');
    status.append(node('strong','난도 기준 비교 · 산출 전'),node('p','문항별 난도가 연결되어야 학생의 해결 수준과 대학 기출의 요구 수준을 비교할 수 있습니다. 현재 자료로는 충족·부족을 판단할 수 없습니다.'));
    if(data?.difficulty||report.profiles?.difficulty)status.append(node('p',window.PlacementDifficulty?.inspect(report,scope).reason||'난도 비교 모듈을 확인해 주세요.'));
    host.append(status,node('h4','학생의 영어 기출 풀이 기록','radarSubheading'));
    const legend=node('div',null,'radarLegend');
    legend.append(node('span','관측 정답률 · 난도 미보정','studentKey'));
    const samples=[count(data?.attempts)?data.attempts+'회':null,count(data?.questions)?data.questions.toLocaleString('ko-KR')+'문항':null].filter(Boolean);
    if(samples.length)legend.append(node('small',samples.join(' · ')));
    host.append(legend);
    if(data){
      if(mine.some(percent))host.append(radarPlot(labels,mine));
      const details=node('details'),summary=node('summary','학생 정답률과 응답 문항 수');
      const values=labels.map((_,i)=>{
        const n=axes[i]?.[0];
        return percent(mine[i])?Number(mine[i].toFixed(1))+'% ('+n+'문항)':count(n)&&n>0&&n<10?n+'문항 · 표본 부족':'자료 없음';
      });
      details.append(summary,evidenceTable(labels,'관측 정답률',values),node('p','영역별 10문항 이상 응답한 경우 표시합니다. 한 문항은 여러 영역에 해당할 수 있습니다. 쉬운 문제와 어려운 문제의 정답률은 같은 실력을 뜻하지 않습니다.'));
      host.append(details);
    }
    if(!data)host.append(node('p',data===false?'학생 기출 분석을 불러오지 못했습니다. 다시 조회해 주세요.':'이 학생에게 연결된 문항별 기출 답안이 없습니다.','analysisEmpty'));
    else if(mine.some(v=>v===null))host.append(node('p','응답이 10문항 미만이거나 유효한 정답률이 없는 영역은 점을 표시하지 않습니다.','analysisEmpty'));
    if(profile){
      // Legacy paper ranks and student accuracy are different quantities. Never
      // overlay, subtract, or derive a focus/fit verdict from these values.
      const details=node('details',null,'schoolReference'),paper=sixAxes(profile.axes);
      details.append(node('summary','학교 시험지 상대지수 · 참고 자료'),node('p','이 지수는 해당 연도 시험지 사이의 상대 순위를 평균한 값입니다. 문항 난도나 학생에게 필요한 실력 점수가 아니므로 학생 정답률과 직접 비교할 수 없습니다.'));
      const years=Array.isArray(profile.years)?profile.years.filter(v=>Number.isInteger(v)&&v>=1900&&v<=2200):[];
      details.append(node('p',key+' · '+group+' · '+(years.length?years.join('·')+'학년도':'연도 미확인')+' · '+(count(profile.papers)?profile.papers+'개 시험지':'시험지 수 미확인')));
      if(campusKey&&key!==campusKey)details.append(node('p','선택한 '+campus+' 캠퍼스의 개별 자료가 없어 대학 공통 자료를 표시합니다.','analysisEmpty'));
      details.append(evidenceTable(labels,'시험지 상대지수',labels.map((_,i)=>percent(paper[i])?String(paper[i]):'자료 없음')));
      host.append(details);
    }
    if(!profile)host.append(node('p',report.profiles===false?'학교 출제 자료를 불러오지 못했습니다.':'이 학교·계열에 연결된 영어 출제 자료가 없습니다.','analysisEmpty'));
    renderPercentile(row,name);
  };
})();
