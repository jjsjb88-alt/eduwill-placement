import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

// Exercise the production renderer without student files or an application key.
class Element{
  constructor(tag){this.tag=tag;this.children=[];this.attributes={};this.style={};this.hidden=false;this.text='';}
  get textContent(){return this.text+this.children.map(c=>typeof c==='string'?c:c.textContent).join(' ');}
  set textContent(v){this.text=String(v);this.children=[];}
  append(...children){this.children.push(...children);}
  replaceChildren(...children){this.text='';this.children=children;}
  setAttribute(k,v){this.attributes[k]=String(v);}
  createTHead(){const item=new Element('thead');this.append(item);return item;}
  createTBody(){const item=new Element('tbody');this.append(item);return item;}
  insertRow(){const item=new Element('tr');this.append(item);return item;}
}
const walk=e=>[e,...e.children.filter(c=>typeof c!=='string').flatMap(walk)];
const source=readFileSync(new URL('../report-radar.js',import.meta.url),'utf8');
function harness(){
  const nodes=new Map(),get=id=>{if(!nodes.has(id))nodes.set(id,new Element('div'));return nodes.get(id);};
  const window={};
  runInNewContext(source,{window,document:{getElementById:get,createElement:tag=>new Element(tag),createElementNS:(_,tag)=>new Element(tag)}});
  const render=(report=fixture(),row=department())=>window.renderReportRadar(report,'합성대학교',row,row?.[0],'인문');
  return {get,render};
}
function fixture(){return {
  radar:{attempts:4,questions:120,axes:Array.from({length:6},()=>[20,85]),focus:{인문:{합성대학교:0}},fitFields:{인문:['합성대학교']}},
  profiles:{fields:{인문:{합성대학교:{papers:3,years:[2024,2025],axes:[20,25,30,35,40,45]}}}}
};}
function department(){return ['합성학과','인문','','일반','적정',null,null,null,[{subject:'영어',value:75,low:70,high:80}]];}

test('high raw accuracy and low paper ranks never become a requirement or gap verdict',()=>{
  const h=harness();h.render();
  const card=h.get('radarCard'),nodes=walk(card),charts=nodes.filter(n=>n.tag==='svg');
  assert.equal(charts.length,1);assert.equal(walk(charts[0]).filter(n=>n.tag==='polygon'&&n.attributes.class==='studentShape').length,1);
  assert.equal(nodes.filter(n=>n.attributes.class==='paperShape').length,0);
  assert.match(card.textContent,/난도 기준 비교 · 산출 전/);assert.match(card.textContent,/관측 정답률 · 난도 미보정/);
  assert.doesNotMatch(card.textContent,/우선 보완|학교 출제 요구도|학교 요구도/);
  assert.equal(h.get('radarFocus').hidden,true);assert.equal(h.get('radarFocus').textContent,'');
  const tables=nodes.filter(n=>n.tag==='table');assert.equal(tables.length,2);
  assert.match(tables[0].textContent,/85%/);assert.doesNotMatch(tables[0].textContent,/상대지수/);
  assert.match(tables[1].textContent,/시험지 상대지수/);assert.doesNotMatch(tables[1].textContent,/%/);
});
test('only valid observations appear; zero is preserved and missing axes are not zero-filled',()=>{
  const h=harness(),report=fixture();
  report.radar.axes=[[10,0],[9,95],[20,-1],[20,101],[20,'80'],[20,NaN]];
  h.render(report);
  const card=h.get('radarCard'),nodes=walk(card);
  assert.match(card.textContent,/0% \(10문항\)/);assert.match(card.textContent,/9문항 · 표본 부족/);
  assert.equal(nodes.filter(n=>n.tag==='circle').length,1);
  assert.equal(nodes.filter(n=>n.tag==='polygon'&&n.attributes.class==='studentShape').length,0);
  assert.doesNotMatch(card.textContent,/NaN|undefined|101%|-1%/);
});
test('invalid counts and incomplete axis arrays cannot produce a complete student shape',()=>{
  for(const axes of [[[20,90]],Array(7).fill([20,90]),Array(6).fill(['20',90]),Array(6).fill([10.5,90]),{}]){
    const h=harness(),report=fixture();report.radar.axes=axes;
    assert.doesNotThrow(()=>h.render(report));
    assert.equal(walk(h.get('radarCard')).filter(n=>n.tag==='circle').length,0);
  }
});
test('missing metadata and load failures do not prevent the percentile panel from rendering',()=>{
  for(const report of [{},{radar:false,profiles:false},{radar:{axes:null},profiles:{labels:'bad',fields:{인문:{합성대학교:{axes:[1],years:'2025'}}}}}]){
    const h=harness();assert.doesNotThrow(()=>h.render(report));
    assert.match(h.get('percentileCard').textContent,/구간 안/);
    assert.doesNotMatch(h.get('radarCard').textContent,/undefined|NaN/);
  }
});
test('campus-specific evidence takes precedence and university-wide fallback is labeled',()=>{
  const h=harness(),report=fixture(),row=department();row.admission={eligible:true,currentCampus:'분교'};
  h.render(report,row);assert.match(h.get('radarCard').textContent,/선택한 분교 캠퍼스의 개별 자료가 없어 대학 공통 자료/);
  report.profiles.fields.인문['합성대학교(분교)']={papers:1,years:[2023],axes:Array(6).fill(99)};
  h.render(report,row);assert.match(h.get('radarCard').textContent,/합성대학교\(분교\) · 인문 · 2023학년도/);
  assert.doesNotMatch(h.get('radarCard').textContent,/대학 공통 자료/);
});
test('school-only data never draws a student radar or a requirements polygon',()=>{
  const h=harness(),report=fixture();delete report.radar;h.render(report);
  assert.equal(walk(h.get('radarCard')).filter(n=>n.tag==='svg').length,0);
  assert.match(h.get('radarCard').textContent,/시험지 상대지수/);
});
test('switching reports clears old focus, figures, and school evidence',()=>{
  const h=harness();h.get('radarFocus').textContent='우선 보완';h.get('radarFocus').hidden=false;
  h.render();h.render({});
  assert.equal(h.get('radarFocus').hidden,true);assert.equal(h.get('radarFocus').textContent,'');
  assert.equal(walk(h.get('radarCard')).filter(n=>n.tag==='svg'||n.tag==='table').length,0);
});
test('percentile comparisons retain zero, exact boundaries and small gaps',()=>{
  for(const [value,expected] of [[0,/하한보다 70점 낮음/],[70,/구간 안/],[80,/구간 안/],[80.0001,/상한보다 0.01점 미만 높음/]]){
    const h=harness(),row=department();row[8][0].value=value;h.render(fixture(),row);
    assert.match(h.get('percentileCard').textContent,expected);
  }
});
test('invalid percentile series are withheld without blocking valid series',()=>{
  const h=harness(),row=department();row[8].unshift(null,{value:75},{subject:'영어',value:75,low:90,high:70});
  h.render(fixture(),row);assert.match(h.get('percentileCard').textContent,/구간 안/);
  row[8]={};assert.doesNotThrow(()=>h.render(fixture(),row));assert.match(h.get('percentileCard').textContent,/구간을 확인할 수 없습니다/);
});
test('radar-derived fit badges are withheld when the radar supplement is active',()=>{
  const script=readFileSync(new URL('../report-view.js',import.meta.url),'utf8');
  const start=script.indexOf('    if(access.examRadar)original.examFit=');
  const snippet=script.slice(start,script.indexOf('    original.pastScores=',start));
  const radar={attempts:4,fitFields:{전체:['합성대학교']}};
  const original={examFit:{fields:{전체:['기존 추천']}}};
  runInNewContext(snippet,{access:{examRadar:true},original,radar});assert.equal(original.examFit,undefined);
  const legacy={};const examFit={attempts:3,fields:{전체:['기존 기출 궁합']}};
  runInNewContext(snippet,{access:{examRadar:false},original:legacy,examFit});assert.equal(legacy.examFit,examFit);
});
