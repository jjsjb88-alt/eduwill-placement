import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {syntheticBank,syntheticStudent} from '../scripts/synthetic-difficulty.mjs';

class Element{
  constructor(tag){this.tag=tag;this.children=[];this.attributes={};this.dataset={};this.text='';this.value='';}
  get textContent(){return this.text+this.children.map(c=>typeof c==='string'?c:c.textContent).join(' ');}
  set textContent(value){this.text=String(value);this.children=[];}
  append(...children){this.children.push(...children);}
  replaceChildren(...children){this.text='';this.children=children;}
  setAttribute(k,v){this.attributes[k]=String(v);}
  createTHead(){const e=new Element('thead');this.append(e);return e;}
  createTBody(){const e=new Element('tbody');this.append(e);return e;}
  insertRow(){const e=new Element('tr');this.append(e);return e;}
}
const all=e=>[e,...e.children.filter(c=>typeof c!=='string').flatMap(all)];
const window={};runInNewContext(readFileSync(new URL('../report-difficulty.js',import.meta.url),'utf8'),{window,document:{createElement:tag=>new Element(tag),createElementNS:(_,tag)=>new Element(tag)}});
const api=window.PlacementDifficulty,scope={school:'국민대학교',campus:'서울',field:'인문'};
const fixture=()=>({radar:{difficulty:syntheticStudent(),axes:Array(6).fill([20,99])},profiles:{difficulty:syntheticBank()}});

test('comparison uses calibrated ability and item requirements, never legacy accuracy or paper ranks',()=>{
  const report=fixture(),result=api.compare(report,scope,50);
  assert.equal(result.ready,true);assert.equal(result.rows[0].student,58);assert.equal(result.rows[0].required,51);
  report.radar.axes=Array(6).fill([20,0]);report.profiles.fields={인문:{국민대학교:{axes:Array(6).fill(100)}}};
  assert.deepEqual(api.compare(report,scope,50).rows,result.rows);
  assert.equal(result.rows[0].state,'above');assert.equal(result.rows[3].state,'uncertain');assert.equal(result.rows[4].state,'below');
});
test('a selected goal changes only university requirements, not the student ability estimate',()=>{
  const report=fixture(),before=JSON.stringify(report),low=api.compare(report,scope,50),high=api.compare(report,scope,80);
  for(let i=0;i<6;i++){assert.equal(low.rows[i].student,high.rows[i].student);assert(high.rows[i].required>low.rows[i].required);}
  assert.equal(JSON.stringify(report),before,'source data must remain immutable');
  for(const target of [0,60,'70',null])assert.equal(api.compare(report,scope,target).selected,false);
});
test('changing universities never rescales the student and changing students never rescales the school',()=>{
  const report=fixture(),a=api.compare(report,scope,70),b=api.compare(report,{school:'한양대학교',campus:'서울',field:'인문'},70);
  assert.deepEqual(a.rows.map(r=>r.student),b.rows.map(r=>r.student));
  report.radar.difficulty=syntheticStudent(false);const c=api.compare(report,scope,70);
  assert.deepEqual(a.rows.map(r=>r.required),c.rows.map(r=>r.required));
});
test('incompatible calibration, subjects, versions or unverified ranges block the whole comparison',()=>{
  for(const alter of [r=>r.radar.difficulty.bankId='other',r=>r.profiles.difficulty.axisVersion='other',r=>r.radar.difficulty.method='unknown',r=>r.radar.difficulty.subject='수학',r=>r.radar.difficulty.validation.status='draft',r=>r.radar.difficulty.validation.reference='',r=>r.radar.difficulty.intervalMethod='unknown',r=>r.radar.difficulty.axes[0].scaleId='other',r=>r.radar.difficulty.period.from='2030-01-01']){
    const r=fixture();alter(r);assert.equal(api.compare(r,scope,70).ready,false);
  }
});
test('campus and field must match exactly; a duplicate school profile is ambiguous',()=>{
  const r=fixture();assert.equal(api.inspect(r,{...scope,campus:'ERICA'}).ready,false);assert.equal(api.inspect(r,{...scope,field:'자연'}).ready,false);
  r.profiles.difficulty.schools.push(structuredClone(r.profiles.difficulty.schools[0]));assert.equal(api.inspect(r,scope).ready,false);
});
test('axis IDs determine pairing, while duplicate or unknown IDs are rejected',()=>{
  const r=fixture(),before=api.compare(r,scope,70).rows;
  r.radar.difficulty.axes.reverse();r.profiles.difficulty.schools[0].axes.reverse();
  assert.deepEqual(api.compare(r,scope,70).rows,before);
  r.radar.difficulty.axes[0].id=r.radar.difficulty.axes[1].id;assert.equal(api.inspect(r,scope).ready,false);
});
test('uncertain, undersampled and malformed axes never become favorable zero-filled gaps',()=>{
  const r=fixture();r.radar.difficulty.axes[0].n=19;r.radar.difficulty.axes[1].theta=NaN;
  r.radar.difficulty.axes[2].interval=[2,-2];r.profiles.difficulty.schools[0].axes[3].targets[80]=-10;
  const result=api.compare(r,scope,70);
  for(const row of result.rows.slice(0,3)){assert.equal(row.state,'student-missing');assert.equal(row.student,null);}
  assert.equal(result.rows[3].state,'school-missing');assert.equal(result.rows[3].required,null);
});
test('a true zero on the latent scale is preserved and exact uncertainty boundaries are conservative',()=>{
  const r=fixture(),a=r.radar.difficulty.axes[0],b=r.profiles.difficulty.schools[0].axes[0];
  a.theta=0;a.interval=[-.5,.5];b.targets={50:.5,70:1,80:2};
  const result=api.compare(r,scope,50);assert.equal(result.rows[0].student,50);assert.equal(result.rows[0].state,'uncertain');
});
test('the UI requests a goal, labels synthetic data, and renders both series only on a common scale',()=>{
  const host=new Element('div');assert.equal(api.render(host,fixture(),scope),true);
  assert.match(host.textContent,/합성 자료로 검수 중/);assert.equal(all(host).filter(e=>e.tag==='svg').length,0);
  const select=all(host).find(e=>e.tag==='select');select.value='70';select.onchange();
  assert.equal(all(host).filter(e=>e.tag==='polygon'&&e.attributes.class==='difficultySchool').length,1);
  assert.equal(all(host).filter(e=>e.tag==='polygon'&&e.attributes.class==='studentShape').length,1);
  assert.match(host.textContent,/대학 기출 70% 해결 기준/);assert.match(host.textContent,/보완 필요/);assert.match(host.textContent,/95% 범위/);
});
test('out-of-plot-range results retain the real values in the table without clipping the chart',()=>{
  const r=fixture();r.radar.difficulty.axes[0].theta=6;r.radar.difficulty.axes[0].interval=[5.5,6.5];
  const host=new Element('div');host.dataset.difficultyTarget='70';api.render(host,r,scope);
  assert.equal(all(host).filter(e=>e.tag==='svg').length,0);assert.match(host.textContent,/110/);assert.match(host.textContent,/그래프를 생략/);
});
test('missing or legacy-only data never gains an invented calibrated comparison',()=>{
  for(const r of [{},{radar:{axes:Array(6).fill([20,90])},profiles:{fields:{}}}]){
    const host=new Element('div');assert.equal(api.render(host,r,scope),false);assert.equal(host.children.length,0);
  }
});
