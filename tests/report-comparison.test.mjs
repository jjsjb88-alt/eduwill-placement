import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
class Node{
  constructor(tag,text='',cls=''){this.tag=tag;this.text=String(text??'');this.className=cls;this.children=[];this.style={};this.classList={add:()=>{}};}
  get textContent(){return this.text+this.children.map(c=>c.textContent).join(' ');}
  set textContent(value){this.text=String(value);}
  append(...items){this.children.push(...items);}
  setAttribute(){}
  createTHead(){const n=new Node('thead');this.append(n);return n;}
  createTBody(){const n=new Node('tbody');this.append(n);return n;}
  insertRow(){const n=new Node('tr');this.append(n);return n;}
  insertCell(){const n=new Node('td');this.append(n);return n;}
}
const source=readFileSync(new URL('../report-view.js',import.meta.url),'utf8');
const snippet=source.slice(source.indexOf('  function renderCriteria('),source.indexOf('  async function showDepartmentTrend('));
const {renderComparison}=runInNewContext(snippet+';({renderComparison})',{el:(...args)=>new Node(...args),report:{metrics:[0,'—']}});
test('tiny upper-bound differences never render as zero higher',()=>{
  const r=['가상','인문','','일반','안정',null,null,null,[{subject:'영어',low:70,high:80,value:80.0001}]],root=new Node('div');
  renderComparison(root,r);assert.match(root.textContent,/0.01 미만 높습니다/);assert.doesNotMatch(root.textContent,/상한보다 0 높/);
});
test('numeric zero is retained in the missing-criteria presentation',()=>{
  const root=new Node('div');renderComparison(root,['가상','인문','','일반','판정 자료 없음']);
  assert.match(root.textContent,/영어 0/);assert.doesNotMatch(root.textContent,/영어 —/);
});
test('malformed historical points are omitted without crashing a review panel',()=>{
  const r=['가상','인문','','일반','안정',null,null,null,[null,{value:80},{subject:'영어',low:80,high:70,value:90}]],root=new Node('div');
  r.admission={eligible:false};assert.doesNotThrow(()=>renderComparison(root,r));assert.equal(root.children.length,1);
});

test('a guide-only entry explains that historical scores are unavailable',()=>{
  const row=['가상','인문','','일반','판정 자료 없음'],root=new Node('div');
  row.admission={guideOnly:true,eligible:false};
  renderComparison(root,row);
  assert.match(root.textContent,/과거 합격 성적 자료가 없습니다/);
});
