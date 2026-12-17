import {selectionText,pastSelection} from './quotas/selection.js?v=20261217-pools';
import {schoolPanel} from './strategy-school-view.js?v=20261217-pools';

const el = (tag, text, cls) => {
  const node = document.createElement(tag);
  if (text != null) node.textContent = text;
  if (cls) node.className = cls;
  return node;
};
const link = (label, url) => {
  const a = el('a', label);
  a.href = url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  return a;
};
const signed = n => (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n).toFixed(1);
const deltaText = n => n > 0 ? '+'+n+'명' : n < 0 ? '−'+Math.abs(n)+'명' : '유지';
const deltaTone = n => n > 0 ? 'up' : n < 0 ? 'down' : 'same';
const name = row => row.school+' '+row.major;
const seatText = row => row.seatText || (row.kind === '최대 모집인원' ? '최대 ' : '')+row.seats+'명';
const quotaText = row => (row.delta == null ? '' : row.prior+' → ')+seatText(row);
const route = row => row.track+'편입'+(row.kind === '유형1' ? ' 유형1' : '');
const title = (id, text) => {
  const h = el('h2', text);
  h.id = id;
  return h;
};
const section = (heading, note) => {
  const s = el('section', null, 'strat-panel');
  s.append(el('h3', heading));
  if (note) s.append(el('p', note, 'strat-note'));
  return s;
};

function chart(rows) {
  const panel = section('내 점수와 적정 하한', '영어 백분위 격차(%p) · 0을 기준으로 왼쪽은 부족, 오른쪽은 여유');
  const scale = Math.max(10, Math.ceil(Math.max(...rows.map(r => Math.abs(r.gap))) / 10) * 10);
  const axis = el('div', null, 'strat-axis');
  axis.setAttribute('aria-hidden', 'true');
  axis.append(el('span', '−'+scale), el('span', '0'), el('span', '+'+scale));
  panel.append(axis);
  const lines = el('ol', null, 'strat-chart');
  for (const row of rows) {
    const line = el('li');
    const label = el('div', null, 'strat-chart-label');
    label.append(el('strong', name(row)), el('span', seatText(row)+(row.delta ? ' · '+deltaText(row.delta) : ''), 'strat-note'));
    const meter = el('div', null, 'strat-meter');
    meter.setAttribute('aria-hidden', 'true');
    const fill = el('span', null, row.gap < 0 ? 'below' : 'above');
    fill.style.width = Math.abs(row.gap) / scale * 50 + '%';
    meter.append(fill);
    line.append(label, meter, el('strong', signed(row.gap), 'strat-value '+(row.gap < 0 ? 'below' : 'above')));
    lines.append(line);
  }
  panel.append(lines);
  return panel;
}

function choices(rows) {
  const panel = section('지원 순서를 바꾸는 변수');
  const general = rows.filter(row => row.track==='일반'&&!row.closed);
  const best = general.find(row=>row.gap>=0);
  const near = general.filter(row=>row.gap<0&&!row.seatText&&row.seats>1&&row.kind!=='최대 모집인원').sort((a,b)=>b.gap-a.gap)[0];
  const expanded = general.filter(row=>row.delta>0&&row!==best&&row!==near).sort((a,b)=>b.delta-a.delta||b.gap-a.gap)[0];
  const sgg = rows.filter(row=>row.school==='서강대');
  const notes = [];
  if (best) notes.push(['먼저 확보', name(best), signed(best.gap)+'%p · '+seatText(best)+(best.delta ? ' · '+deltaText(best.delta) : '')]);
  if (near) notes.push([best?'가까운 상향':'격차가 작은 후보', name(near), signed(near.gap)+'%p · '+seatText(near)+(near.delta ? ' · '+deltaText(near.delta) : '')]);
  if (expanded) notes.push([expanded.kind==='최대 모집인원'?'모집 상한 증가':'정원 증가', name(expanded), quotaText(expanded)+' · '+signed(expanded.gap)+'%p']);
  if (sgg.length === 2) {
    const [generalRow, bachelorRow] = sgg;
    notes.push(['전형 선택', '서강대 경영학부',
      '일반 '+signed(generalRow.gap)+'%p · '+seatText(generalRow)+' / 학사 '+signed(bachelorRow.gap)+'%p · '+seatText(bachelorRow)]);
  }
  const list = el('ul', null, 'strat-insights');
  for (const [label, heading, text] of notes) {
    const item = el('li');
    item.append(el('span',label), el('strong',heading), el('small',text));
    list.append(item);
  }
  panel.append(list);
  return panel;
}

const filters = [
  ['전체', () => true],
  ['도전', r => r.band==='도전'],
  ['정원 증가', r => r.delta>0],
  ['정원 감소', r => r.delta<0],
  ['학사', r => r.track==='학사'],
];
const sorts = [
  ['지원 우선순위', null],
  ['백분위 격차', (a,b)=>b.gap-a.gap],
  ['2027 모집인원', (a,b)=>(b.seatText?0:b.seats)-(a.seatText?0:a.seats)],
  ['모집인원 증가폭', (a,b)=>(b.delta??-Infinity)-(a.delta??-Infinity)],
];

function shortlist(rows) {
  const panel = section('학과별 지원 비교',
    '지원 순서는 판정과 격차, 1명 모집 여부와 정원 증가를 반영합니다. 자격·전공 의향·응시 일정까지 보고 최종 선택하세요.');
  const controls = el('div', null, 'strat-controls');
  const buttons = el('div', null, 'strat-filters');
  buttons.setAttribute('role','group');
  buttons.setAttribute('aria-label','후보 필터');
  const orderLabel = el('label', '정렬');
  const order = el('select');
  for (const [i,[label]] of sorts.entries()) order.append(new Option(label, i));
  orderLabel.append(order);
  const count = el('p', null, 'strat-result');
  count.setAttribute('aria-live','polite');
  controls.append(buttons, orderLabel);
  const table = el('table', null, 'strat-table');
  table.setAttribute('aria-label','학과별 모집인원과 지원 전략');
  const head = table.createTHead().insertRow();
  for(const label of ['학교 · 학과','영어 격차','2026 → 2027','지원 판단 · 원서']) {
    const th = el('th',label);
    th.scope = 'col';
    head.append(th);
  }
  const body = table.createTBody();
  let filterIndex = 0;
  function update() {
    const visible = rows.filter(filters[filterIndex][1]);
    const compare = sorts[Number(order.value)][1];
    if (compare) visible.sort(compare);
    count.textContent = visible.length ? visible.length+'개 모집단위·전형' : '이 조건의 후보가 없습니다.';
    table.hidden = !visible.length;
    body.replaceChildren(...visible.map(row=>{
      const tr = el('tr');
      const unit = el('th');
      unit.scope = 'row';
      unit.append(el('span', row.school+' · '+row.campus, 'strat-unit-school'), link(row.major,row.guide),
        el('small',route(row)+(row.exam ? ' · 필기 '+row.exam : '')));
      const gap = el('td', null, 'strat-gap');
      gap.append(el('span',row.band,'strat-badge '+(row.band==='도전'?'below':'above')),
        el('strong',signed(row.gap)+'%p',row.gap<0?'below':'above'),
        el('small','적정 하한 '+row.floor.toFixed(1)+(row.estimated?' · 예상 기준':'')));
      const quota = el('td',null,'strat-quota');
      quota.append(el('strong',quotaText(row)));
      quota.append(el('span',row.delta==null?'증감 미비교':row.prior===0?'일반 신설':deltaText(row.delta),
        'strat-badge '+(row.delta==null?'same':deltaTone(row.delta))));
      if (row.total) quota.append(el('small','일반 합계 '+row.total+'명'));
      if (row.priorUrl) {
        const source = link(row.priorRatio ? '2026 경쟁률 '+row.priorRatio+':1' : '2026 모집 자료',row.priorUrl);
        source.className = 'strat-source';
        quota.append(source);
      }
      const next = el('td', row.action);
      if (row.confirms) next.append(el('small',row.confirms));
      if (row.deadline) next.append(el('small',row.closed?'마감 '+row.deadline:'원서 '+row.deadline+' 마감','strat-deadline'));
      tr.append(unit,gap,quota,next);
      return tr;
    }));
  }
  for (const [i,[label]] of filters.entries()) {
    const button = el('button',label);
    button.type = 'button';
    button.setAttribute('aria-pressed', String(i===0));
    button.onclick = () => {
      filterIndex = i;
      for (const [j,control] of [...buttons.children].entries()) control.setAttribute('aria-pressed',String(i===j));
      update();
    };
    buttons.append(button);
  }
  order.onchange = update;
  panel.append(controls,count,table);
  update();
  return panel;
}

function timeline(schedule) {
  const panel = section('시험이 겹치는 날', '같은 계열 응시 기준 · 이동 후 시간은 배정 고사장과 실제 퇴실 시각에 따라 달라집니다.');
  const list = el('ol', null, 'strat-timeline');
  for (const row of schedule) {
    const card = el('li');
    const heading = el('div', null, 'strat-time-heading');
    heading.append(el('span', row.date, 'strat-date'), el('span',row.status,'strat-badge '+row.tone));
    card.append(heading,el('h4',row.title),el('p',row.detail));
    if (row.evidence) card.append(el('p',row.evidence,'strat-schedule-evidence'));
    card.append(el('p',row.decision,'strat-decision'));
    list.append(card);
  }
  panel.append(list);
  return panel;
}

export function renderStrategyDocument(report, strategy, catalog) {
  const header = el('header', null, 'strat-hero');
  const heading = title('strategyTitle',report.name+' 지원 전략');
  header.append(el('p','2027학년도 · 인문 편입', 'strat-kicker'),heading,
    el('p', strategy.summary, 'strat-summary'),
    el('p',strategy.date+' 상담안 · 영어 백분위 '+strategy.scoreBasis,'strat-basis'));
  const {analysis} = strategy;
  if (!analysis?.rows?.length) return [header,...['first','reach','overlap','checks'].map((key,i)=>{
    const panel=section(['먼저 확보할 지원','추가 지원','시험 일정','상담 확인'][i]);
    const list=el('ul');
    list.append(...strategy[key].map(line=>el('li',line)));
    panel.append(list);
    return panel;
  })];

  const {schedule} = analysis;
  const rows=analysis.rows.map(row=>{
    const item=report.schools.find(s=>s.school.replace('대학교','대')===row.school);
    const entry=item?.rows.find(r=>r[0]===row.major&&r[2]===row.campus&&r[3]===row.track)?.admission.entries[0];
    const text=entry&&selectionText(entry);
    if(text)return {...row,seatText:text,delta:null};
    const prior=pastSelection(catalog?.history,item?.school||row.school,row.campus,row.track,entry?.unit||row.major)[1];
    if(/공동|최대|미확인/.test(prior))return {...row,delta:null};
    return row.kind==='최대 모집인원'?{...row,seatText:seatText(row),delta:null}:row;
  });
  const open = rows.filter(row=>!row.closed&&row.track==='일반');
  const comparisons = rows.filter(r=>r.delta!=null);
  const metrics = el('dl', null, 'strat-metrics');
  for (const [label,value,detail] of [
    ['안정·적정',open.filter(r=>r.gap>=0).length+'개','접수 마감 전 일반편입 후보'],
    ['도전',open.filter(r=>r.gap<0).length+'개','접수 마감 전 일반편입 후보'],
    ['모집인원 증가',comparisons.filter(r=>r.delta>0).length+'개','비교 가능 '+comparisons.length+'개 중 · 공동 정원과 상한 제외'],
  ]) {
    const stat=el('div');
    const description=el('dd');
    description.append(el('strong',value),el('small',detail));
    stat.append(el('dt',label),description);
    metrics.append(stat);
  }
  const feature = el('div',null,'strat-feature');
  feature.append(chart(analysis.chart.map(i=>rows[i])),choices(rows));
  const follow = el('details',null,'strat-details');
  const checks = el('ul');
  checks.append(...strategy.checks.map(line=>el('li',line)));
  follow.append(el('summary','상담 전 확인 사항'),checks);
  const alternatives = strategy.first.filter(line=>line.includes('전적대학 성적 100%'));
  const optional = [];
  if (alternatives.length) {
    const alternate=section('영어 필기 외 지원');
    alternate.append(...alternatives.map(line=>el('p',line,'strat-note')));
    optional.push(alternate);
  }
  const overview=el('div');
  overview.id='strategyOverview';
  overview.append(metrics,feature,...optional,timeline(schedule),shortlist(rows),follow,evidenceFooter());
  const {panel,countTotal}=schoolPanel(report,catalog,rows);
  panel.hidden=true;
  const navigation=el('nav',null,'strat-tabs');
  navigation.setAttribute('aria-label','지원 전략 보기 전환');
  const overviewTab=el('button','추천 요약');
  const schoolsTab=el('button','대학 전체 비교 '+countTotal+'개');
  overviewTab.setAttribute('aria-controls',overview.id);
  schoolsTab.setAttribute('aria-controls',panel.id);
  for(const button of [overviewTab,schoolsTab])button.type='button';
  function showSchools(active){
    overview.hidden=active;
    panel.hidden=!active;
    overviewTab.setAttribute('aria-pressed',String(!active));
    schoolsTab.setAttribute('aria-pressed',String(active));
  }
  overviewTab.onclick=()=>showSchools(false);
  schoolsTab.onclick=()=>showSchools(true);
  navigation.append(overviewTab,schoolsTab);
  showSchools(false);
  return [header,navigation,overview,panel];
}
function evidenceFooter() {
  const footer = el('footer',null,'strat-foot');
  footer.append(el('p','백분위 격차는 최근 영어 백분위에서 배치상담 앱의 학과별 과거 합격자 구간 하한을 뺀 값입니다. 전년도 경쟁률은 참고값이며 올해 결과에 따라 달라집니다.'),
    el('p','인원 증감은 같은 캠퍼스·모집단위·전형에 한해 계산했습니다. 개별 모집, 최대 인원, 공동 선발과 유형별 인원을 구분했습니다. 모집요강은 학과명을 누르면 열립니다.'));
  return footer;
}

