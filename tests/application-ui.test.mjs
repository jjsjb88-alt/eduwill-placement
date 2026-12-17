import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {createApplicationPolicy,confirmedKeys,canConfirm,planApplicationChange} from '../application-policy.js';

// A behavioral DOM harness for the real event handlers. Layout and navigation are
// checked separately in the synthetic browser preview; this never imports Firebase.
class Element{
  constructor(){this.dataset={};this.children=[];this.hidden=false;this.disabled=false;this.open=false;this.textContent='';this.attributes={};}
  append(...nodes){this.children.push(...nodes);}
  replaceChildren(...nodes){this.children=nodes;}
  setAttribute(k,v){this.attributes[k]=v;}
  removeAttribute(k){delete this.attributes[k];}
  querySelector(selector){if(selector==='b')return this.bold??=new Element();return this.children.flatMap(n=>[n,...n.children]).find(n=>n.className===selector.slice(1));}
  querySelectorAll(selector){return this.children.filter(n=>n.className===selector.slice(1));}
  get childElementCount(){return this.children.length;}
  showModal(){this.open=true;}
  close(){this.open=false;this.onclose?.();}
  focus(){}
  scrollIntoView(){}
}
const key=r=>[r.school,r.campus,r.department,r.field,r.track].join('|');
const tick=()=>new Promise(resolve=>setImmediate(resolve));
function harness({allowed=true,delay=false}={}){
  const nodes=new Map(),get=id=>{if(!nodes.has(id))nodes.set(id,new Element());return nodes.get(id);};
  const writes=[],subscribers=new Map(),sessions=new Map();let finish;
  const fakeStore={account:async()=>({email:'fixture@example.invalid'}),authorized:async()=>true,
    subscribe(student,next){subscribers.set(student,next);next(new Set());return ()=>subscribers.delete(student);},
    async save(student,row,confirmed){writes.push({student,row,confirmed});if(delay)await new Promise(resolve=>{finish=resolve;});}};
  const row=['합성학과','인문','서울','일반','안정'];row.admission={currentCampus:'서울',canApply:allowed,recordAliases:[]};
  const schools=[{school:'합성대학교',rows:[row]}];
  const record={school:'합성대학교',department:'합성학과',campus:'서울',field:'인문',track:'일반',verdict:allowed?'안정':'미선발'};
  const window={matchMedia:()=>({matches:false})};
  let script=readFileSync(new URL('../application-ui.js',import.meta.url),'utf8').replace(/^import[^\n]+\n/u,'');
  script=script.replace("await import('./application-store.js?v=20261217e')",'fakeStore');
  runInNewContext(script,{window,document:{getElementById:get,createElement:()=>new Element()},sessionStorage:{setItem:(k,v)=>sessions.set(k,v),getItem:k=>sessions.get(k),removeItem:k=>sessions.delete(k)},fakeStore,createApplicationPolicy,confirmedKeys,canConfirm,planApplicationChange});
  const ui=window.applicationRecords;
  function select(id='student-a'){
    ui.select(id,schools);const line=new Element(),box=new Element();line.className='dept';line.append(box);get('rows').replaceChildren(line);
    ui.bind(line,record,box,'합성 근거');line.onclick({detail:1});return line;
  }
  async function connect(){get('recordAccount').onclick();await tick();get('recordClose').onclick();}
  return {get,ui,select,connect,writes,record,subscribers,finish:()=>finish?.()};
}
test('explicit save persists once and toggles the visible confirmation',async()=>{
  const h=harness();h.select();await h.connect();h.get('panelSave').onclick();await tick();
  assert.equal(h.writes.length,1);assert.equal(h.writes[0].confirmed,true);assert.equal(h.get('panelSave').textContent,'확정 취소');
  h.get('panelSave').onclick();await tick();assert.equal(h.writes.length,2);assert.equal(h.writes[1].confirmed,false);
  assert.equal(h.get('panelSave').textContent,'지원 확정');
});
test('a confirmed scoreless unit keeps the stored verdict code without changing its display',()=>{
  const row=['합성학과','자연','서울','일반','판정 자료 없음'];
  row.admission={currentCampus:'서울',canApply:true,recordAliases:[]};
  const policy=createApplicationPolicy([{school:'가상대학교',rows:[row]}]);
  const input={school:'가상대학교',campus:'서울',department:'합성학과',field:'자연',track:'일반',verdict:'성적 자료 없음'};
  const [change]=planApplicationChange(input,true,new Set(),policy);
  assert.equal(change.row.verdict,'판정 자료 없음');
  assert.equal(input.verdict,'성적 자료 없음');
});
test('blocked rows cannot save even if a disabled button handler is invoked',async()=>{
  const h=harness({allowed:false});h.select();await h.connect();assert.equal(h.get('panelSave').disabled,true);
  h.get('panelSave').onclick();h.get('recordSave').onclick();await tick();assert.equal(h.writes.length,0);
});
test('double-clicking a department does not write an application',async()=>{
  const h=harness(),line=h.select();await h.connect();line.onclick({detail:1});line.onclick({detail:2});await tick();
  assert.equal(line.ondblclick,undefined);assert.equal(h.writes.length,0);
});
test('rapid duplicate saves and a student switch cannot write to the next student',async()=>{
  const h=harness({delay:true});h.select();await h.connect();h.get('panelSave').onclick();h.get('panelSave').onclick();
  assert.equal(h.writes.length,1);h.select('student-b');await tick();h.finish();await tick();
  assert.equal(h.writes[0].student,'student-a');assert.equal(h.get('panelSave').textContent,'지원 확정');assert.equal(h.get('panelStatus').textContent,'');
});
test('a stale subscription callback cannot mark the newly selected student',async()=>{
  const h=harness();h.select();await h.connect();const stale=h.subscribers.get('student-a');
  h.select('student-b');await tick();stale(new Set([key(h.record)]));
  assert.equal(h.get('panelSave').textContent,'지원 확정');assert.equal(h.writes.length,0);
});
