import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {loadAdmissionCatalog} from '../admission-catalog.js';
import {pastSelection,selectionText} from '../quotas/selection.js';
import {prepareReport} from '../report-units.js';
import {compareSchools} from '../strategy-school-model.js';

const data=name=>JSON.parse(readFileSync(new URL('../quotas/'+name+'.json',import.meta.url)));
const catalog=await loadAdmissionCatalog([],{includeAll:true,fetchGuide:slug=>data(slug+'-2027')});
catalog.history=data('selection-history');
const find=(s,m,t='일반',c)=>catalog.resolve(s,m,t,c).entries[0];
test('인하대 6개 공동 정원은 각 한 번만 더하고 일반 개별 10개와 학사 전형을 구분한다',()=>{
  const school='인하대학교',units=catalog.inventory.get(school).units;
  const track=t=>units.filter(u=>u.track===t).map(u=>u.entries[0]);
  const general=track('일반'),pools=new Set(general.map(e=>e.pool).filter(Boolean));
  assert.deepEqual([...pools],['공과대학 공동 12명','자연과학대학 공동 2명','사회과학대학 공동 3명','문과대학 공동 4명','예술체육대학 공동 2명','바이오융합대학 공동 2명']);
  const own=general.filter(e=>!e.limit);
  assert.equal(own.length,10);
  assert.equal(general.length-own.length,37);
  assert.equal(own.reduce((a,e)=>a+e.seats,0),47);
  assert.equal(47+[...pools].reduce((a,p)=>a+Number(p.match(/\d+/)[0]),0),72);
  assert.equal(track('학사').reduce((a,e)=>a+e.seats,0),70);
  assert.equal(selectionText(find(school,'기계공학과')),'계열선발 · 공과대학 공동 12명 · 학과 최대 7명');
  assert.equal(find(school,'조선해양공학과').pool,'공과대학 공동 12명');
  assert.equal(find(school,'항공우주공학과').seats,5);
  assert.equal(find(school,'항공우주공학과').pool,undefined);
  assert.equal(find(school,'기계공학과','학사').seats,4);
  assert.equal(find(school,'기계공학과','학사').limit,undefined);
});

test('모집표의 모든 최대 인원에 상위 선발 범위를 붙이고 전형·캠퍼스와 학부 공동 상한을 보존한다',()=>{
  const schools=new Set();
  for(const [s,{units}] of catalog.inventory){
    for(const {entries} of units)for(const e of entries)if(e.label?.includes('최대')){
      assert(e.pool&&e.limit,s+' '+e.unit);
      assert(selectionText(e).includes('최대 '+e.seats+'명'));
      schools.add(s);
    }
  }
  assert.equal(schools.size,6);
  assert.equal(find('상명대학교','수학교육과','일반','서울').pool,'사범계열 공동 13명');
  assert.equal(find('상명대학교','그린스마트시티학과','학사','천안').pool,'자연계열 공동 5명');
  assert.equal(find('광운대학교','전자공학과','학사').pool,'전자정보공과대학 공동 8명');
  assert.equal(find('광운대학교','컴퓨터정보공학부 지능정보전공','학사').limit,'컴퓨터정보공학부 공동 최대 2명');
  assert.equal(find('한국외국어대학교','철학과','학사','글로벌').pool,'글로벌 인문계열 공동 18명');
  assert.equal(find('이화여자대학교','식품영양학과','학사').pool,'자연계열 공동 23명');
  assert.equal(find('연세대학교','기계공학부','학사','서울').pool,'공과대학 15명 내외');
});

test('2025·2026 집계에 2027 상한을 소급하지 않고 지원전략에서 상한과 정원 간 증감을 생략한다',()=>{
  const school='인하대학교';
  assert.deepEqual(pastSelection(catalog.history,school,'인천','일반','기계공학과'),['모집단위 집계 13명','개별 모집 4명']);
  assert.deepEqual(pastSelection(catalog.history,school,'인천','학사','기계공학과'),['모집단위 집계 2명','개별 모집 2명']);
  const report=prepareReport({schools:[{school,rows:[]}]},catalog);
  const item=compareSchools(report,catalog,'일반',[{school:'인하대',campus:'인천',track:'일반',major:'사학과',prior:4,seats:1,delta:-3}]).find(s=>s.school===school).units.find(u=>u.major==='사학과');
  assert.equal(item.pool,'문과대학 공동 4명');
  assert.equal(item.change,null);
});
