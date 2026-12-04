import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const source=readFileSync(new URL('../quotas/quota.js',import.meta.url),'utf8').replace(/^import .*\r?\n/gm,'');
function quotaPage(){
  const nodes=new Map();
  const node=id=>{
    if(!nodes.has(id))nodes.set(id,{replaceChildren(){},removeAttribute(){}});
    return nodes.get(id);
  };
  class BrowserURL extends URL{
    static createObjectURL(){return 'blob:fixture';}
  }
  const app=runInNewContext(source+'\n;({verified,showSchedule,pageNumbers})',{
    document:{getElementById:node,querySelector:()=>node('notes')},URL:BrowserURL,URLSearchParams,
    location:{search:''},Option:class {},tableRow:()=>({}),
    crypto:{subtle:{digest:async(algorithm,bytes)=>bytes}}
  });
  return {app,node};
}
test('known single- and multiple-page admissions PDFs prefill the correct page numbers',async()=>{
  for(const [name,expected] of [['가천대학교','4'],['중앙대학교','6, 7']]){
    const {app,node}=quotaPage(),guide=app.verified[name];
    node('file').files=[{arrayBuffer:async()=>Uint8Array.from(guide.hash.match(/../g),pair=>parseInt(pair,16)).buffer}];
    await node('file').onchange();
    assert.equal(node('college').value,name);
    assert.equal(node('source').value,guide.source);
    assert.equal(String(node('pages').value),expected);
    assert.equal(Array.from(app.pageNumbers(node('pages').value,30)).join(', '),expected);
  }
});
test('changing schools updates the schedule source link and its label together',()=>{
  const {app,node}=quotaPage();
  node('scheduleSource').textContent='입학처 필답시험 일정 공지 ↗';
  app.showSchedule('한국항공대학교','https://ibhak.kau.ac.kr/upload/GUIDES/20261123145318001.pdf#page=7',[]);
  assert.equal(node('scheduleSource').textContent,'입학처 일정 안내 ↗');
  assert.match(node('scheduleSource').href,/ibhak\.kau\.ac\.kr/);
});
