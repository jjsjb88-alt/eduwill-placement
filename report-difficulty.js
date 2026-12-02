'use strict';
// Only consumes calibrated, encrypted aggregates. Raw answers and calibration
// code stay in the private data pipeline. Legacy paper ranks never enter here.
(() => {
  const SCHEMA='placement-difficulty-v1';
  const AXES=[['vocabulary','어휘력'],['grammar','문법·어법'],['reading','독해'],['inference','논리·추론'],['deep-inference','깊은 추론'],['advanced-vocabulary','고난도 어휘']];
  const TARGETS=[50,70,80];
  const text=v=>typeof v==='string'&&v.trim().length>0;
  const positive=v=>Number.isSafeInteger(v)&&v>0;
  const finite=Number.isFinite;
  const theta=v=>finite(v)&&Math.abs(v)<=10;
  const score=theta=>50+10*theta;
  const fmt=value=>Number(value.toFixed(1)).toLocaleString('ko-KR');
  function metadata(value){
    return value?.schema===SCHEMA&&value.subject==='영어'&&text(value.bankId)&&text(value.axisVersion)&&
      value.method==='rasch-1pl'&&text(value.validation?.reference)&&['validated','synthetic'].includes(value.validation?.status);
  }
  function keyed(axes){
    if(!Array.isArray(axes)||axes.length!==6||new Set(axes.map(a=>a?.id)).size!==6)return null;
    const map=new Map(axes.map(a=>[a?.id,a]));
    return AXES.every(([id])=>map.has(id))?map:null;
  }
  function inspect(report,scope){
    const student=report.radar?.difficulty,bank=report.profiles?.difficulty;
    const fail=reason=>({ready:false,reason});
    if(!student||!bank)return fail('문항 난도 보정 자료가 아직 연결되지 않았습니다.');
    if(!metadata(student)||!metadata(bank))return fail('난도 모델의 검증 근거를 확인할 수 없습니다.');
    if(['bankId','axisVersion','method','subject'].some(k=>student[k]!==bank[k])||student.validation.status!==bank.validation.status||student.validation.reference!==bank.validation.reference)
      return fail('학생과 대학 자료의 난도 척도 또는 산출 버전이 다릅니다.');
    if(student.intervalMethod!=='conditional-posterior-95')return fail('학생 추정 범위의 산출 기준을 확인할 수 없습니다.');
    if(!text(student.period?.from)||!text(student.period?.to)||!finite(Date.parse(student.period.from))||!finite(Date.parse(student.period.to))||Date.parse(student.period.from)>Date.parse(student.period.to))
      return fail('학생 답안의 누적 기간을 확인할 수 없습니다.');
    const matching=Array.isArray(bank.schools)?bank.schools.filter(s=>s?.school===scope.school&&s?.campus===scope.campus&&s?.field===scope.field):[];
    if(matching.length!==1)return fail('선택한 대학·캠퍼스·계열에 일치하는 난도 자료가 없습니다.');
    const school=matching[0],mine=keyed(student.axes),required=keyed(school.axes);
    if(!mine||!required||!positive(school.papers)||!text(school.source)||!Array.isArray(school.years)||!school.years.length||!school.years.every(y=>Number.isInteger(y)&&y>=1900&&y<=2200))
      return fail('영역 정의 또는 대학 기출의 출처를 확인할 수 없습니다.');
    for(const [id] of AXES){
      const a=mine.get(id),b=required.get(id);
      if(!text(a.scaleId)||a.scaleId!==b.scaleId)return fail('영역별 공통 난도 척도가 일치하지 않습니다.');
    }
    return {ready:true,student,school,mine,required,synthetic:student.validation.status==='synthetic'};
  }
  function compare(report,scope,target){
    const data=inspect(report,scope);
    if(!data.ready||!TARGETS.includes(target))return {...data,selected:false,rows:[]};
    const rows=AXES.map(([id,label])=>{
      const a=data.mine.get(id),b=data.required.get(id),required=b.targets?.[String(target)];
      const validStudent=a.status==='estimated'&&positive(a.n)&&a.n>=20&&theta(a.theta)&&Array.isArray(a.interval)&&a.interval.length===2&&a.interval.every(theta)&&a.interval[0]<=a.theta&&a.theta<=a.interval[1];
      const validSchool=positive(b.n)&&b.n>=10&&TARGETS.every(t=>theta(b.targets?.[String(t)]))&&b.targets[50]<b.targets[70]&&b.targets[70]<b.targets[80];
      const state=!validStudent?'student-missing':!validSchool?'school-missing':a.interval[0]>=required?'above':a.interval[1]<required?'below':'uncertain';
      return {id,label,state,student:validStudent?score(a.theta):null,low:validStudent?score(a.interval[0]):null,high:validStudent?score(a.interval[1]):null,required:validSchool?score(required):null,n:positive(a.n)?a.n:0,items:positive(b.n)?b.n:0};
    });
    return {...data,selected:true,target,rows};
  }
  function el(tag,value,cls){const n=document.createElement(tag);if(value!=null)n.textContent=value;if(cls)n.className=cls;return n;}
  function svg(tag,attrs,value){const n=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const[k,v]of Object.entries(attrs))n.setAttribute(k,v);if(value!=null)n.textContent=value;return n;}
  function chart(rows){
    const node=svg('svg',{viewBox:'0 0 336 218',role:'img','aria-label':'같은 난도 척도의 학생 해결 수준과 선택한 목표 정답률에 필요한 대학 기출 수준. 범위와 근거는 아래 표에서 확인할 수 있습니다.'});
    const point=(i,v)=>{const angle=(i*60-90)*Math.PI/180;return [168+72*v/100*Math.cos(angle),106+72*v/100*Math.sin(angle)];};
    for(const v of [25,50,75,100])node.append(svg('polygon',{points:rows.map((_,i)=>point(i,v)).join(' '),class:'radarGrid'}));
    rows.forEach((row,i)=>{const[x,y]=point(i,100),[tx,ty]=point(i,119);node.append(svg('line',{x1:168,y1:106,x2:x,y2:y,class:'radarGrid'}),svg('text',{x:tx,y:ty+4,'text-anchor':i%3===0?'middle':i<3?'start':'end'},row.label));});
    for(const [key,cls] of [['required','difficultySchool'],['student','studentShape']]){
      if(rows.every(r=>finite(r[key])))node.append(svg('polygon',{points:rows.map((r,i)=>point(i,r[key])).join(' '),class:cls}));
      rows.forEach((r,i)=>{if(!finite(r[key]))return;const[x,y]=point(i,r[key]);node.append(svg('circle',{cx:x,cy:y,r:3,class:cls}));});
    }
    return node;
  }
  const status={above:'목표 이상',below:'보완 필요',uncertain:'추가 확인','student-missing':'학생 자료 부족','school-missing':'대학 자료 부족'};
  function render(host,report,scope){
    const available=inspect(report,scope);
    if(!available.ready)return false;
    host.replaceChildren(el('h3','대학 기출 난도 비교'));
    if(available.synthetic)host.append(el('p','합성 자료로 검수 중 · 실제 학생·대학의 능력값이 아닙니다.','difficultyDemo'));
    const control=el('label',null,'difficultyControl'),select=el('select');
    select.id='difficultyTarget';select.setAttribute('aria-label','풀이 목표');control.setAttribute('for',select.id);control.append(el('span','풀이 목표'));
    for(const [value,label]of [['','목표 정답률 선택'],...TARGETS.map(t=>[String(t),t+'% 해결 수준'])]){const option=el('option',label);option.value=value;select.append(option);}
    select.value=host.dataset.difficultyTarget||'';
    control.append(select);host.append(control,el('p','선택한 정답률을 얻는 데 필요한 실력을 비교합니다. 합격선이나 합격 확률을 뜻하지 않습니다.','analysisEmpty'));
    const body=el('div');host.append(body);
    function draw(){
      host.dataset.difficultyTarget=select.value;
      const result=compare(report,scope,Number(select.value));body.replaceChildren();
      if(!result.selected){body.append(el('p','풀이 목표를 선택하면 학생과 대학 기출을 같은 난도 척도로 비교합니다.','radarPending'));return;}
      const legend=el('div',null,'radarLegend');legend.append(el('span','학생 해결 수준','studentKey'),el('span','대학 기출 '+result.target+'% 해결 기준','difficultyKey'));body.append(legend);
      const canPlot=result.rows.every(r=>[r.student,r.required].every(v=>v==null||(v>=0&&v<=100)));
      if(canPlot)body.append(chart(result.rows));
      else body.append(el('p','표시 범위를 벗어난 값이 있어 그래프를 생략했습니다. 아래 표의 실제 지수를 확인하세요.','analysisEmpty'));
      body.append(el('p','난도 보정 지수 · 50은 공통 척도의 기준점입니다. 정답률·백분위가 아니며 영역별 지수를 서로 합산하지 않습니다.','analysisEmpty'));
      const summary=el('div',null,'difficultySummary');
      const below=result.rows.filter(r=>r.state==='below');
      summary.append(el('strong',below.length?'보완 필요 '+below.length+'개 영역':'영역별 근거 확인'),el('p',below.length?below.map(r=>r.label).join(' · '):'범위가 겹치거나 자료가 부족한 영역은 목표 충족을 단정하지 않습니다.'));
      body.append(summary);
      const table=el('table'),head=table.createTHead().insertRow();
      for(const title of ['영역','학생 · 95% 범위','대학 목표','해석']){const th=el('th',title);th.setAttribute('scope','col');head.append(th);}
      const tbody=table.createTBody();
      for(const r of result.rows){
        const tr=tbody.insertRow(),th=el('th',r.label);th.setAttribute('scope','row');
        const mine=el('td',r.student==null?'자료 부족':fmt(r.student));
        if(r.student!=null)mine.append(el('small',fmt(r.low)+'–'+fmt(r.high)),el('small',r.n+'문항'));
        const requirement=el('td',r.required==null?'자료 부족':fmt(r.required));if(r.required!=null)requirement.append(el('small',r.items+'문항'));
        tr.append(th,mine,requirement,el('td',status[r.state],'difficultyState '+r.state));
      }
      const scroll=el('div',null,'difficultyTable');scroll.append(table);body.append(scroll);
      const details=el('details');details.append(el('summary','난도 비교 근거'),el('p','학생 최초 응답 · '+result.student.period.from+'–'+result.student.period.to),el('p',[scope.school,scope.campus,scope.field,result.school.years.join('·')+'학년도',result.school.papers+'개 시험지'].filter(Boolean).join(' · ')),el('p','자료 출처: '+result.school.source),el('p','보정 검증: '+result.student.validation.reference),el('p','95% 범위는 제공된 문항 난도가 고정되어 있다는 가정 아래 학생 답안에서 산출한 범위입니다. 난도 자체의 오차까지 포함한 합격 예측 범위가 아닙니다.'));
      body.append(details);
    }
    select.onchange=draw;draw();return true;
  }
  window.PlacementDifficulty={inspect,compare,render};
})();
