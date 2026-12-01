// Independent review regressions for PR #1. Synthetic rows only.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createAdmissionCatalog,GUIDE_SCHOOLS} from '../admission-catalog.js';
import {prepareReport,countsForSchool} from '../report-units.js';
import {legacyRecordKey} from '../admission-identity.js';
import {createApplicationPolicy,confirmedKeys,planApplicationChange} from '../application-policy.js';
import directory,{campuses} from '../unit-names.js';

const guides=new Map([...GUIDE_SCHOOLS.values()].map(({slug})=>[slug,JSON.parse(readFileSync(new URL('../quotas/'+slug+'-2027.json',import.meta.url)))]));
const catalog=createAdmissionCatalog(guides);
const point=(value=90,low=70,high=80,subject='영어')=>({subject,low,high,value});
const band=(v,low,high)=>v<low?'도전':v>high?'안정':'적정';
const row=(name,track='일반',campus='',value=90,low=70,high=80)=>[name,'인문',campus,track,band(value,low,high),null,null,null,[point(value,low,high)]];
const school=(name,rows)=>({school:name,rows,reasons:rows.map(()=> '합성 검증 자료')});
const run=(...schools)=>prepareReport({schools,metrics:['90.0','80.0']},catalog);

// Oracle: record key written by the released (main 93a4192) report-view for a raw row.
// Copied from the previous reconcileUnitNames + bind call, not from the new code.
function releasedKeys(schoolName,raw){
  const [name,field,campus,track]=raw,units=directory[schoolName]?.[track]||[];
  const targets=units.filter(u=>u.sources.includes(name)&&(!campus||u.campus===campus));
  if(!targets.length)return [legacyRecordKey({school:schoolName,campus,department:name,field,track})];
  return targets.map(unit=>legacyRecordKey({school:schoolName,campus:unit.sources.includes(unit.name)?campus:unit.campus||campus,
    department:unit.name,field:unit.field||field,track}));
}

test('schools without a structured 2027 guide keep a provisional verdict instead of being hidden',()=>{
  const data=run(school('덕성여자대학교',[row('영어영문학과'),row('사학과','일반','',90,95,99)]),school('국민대학교',[row('경영학부 경영학전공')]));
  const [eng,eco]=data.schools[0].rows;
  for(const r of [eng,eco]){
    assert.equal(r.admission.status,'unverified','admission must not be invented as offered');
    assert.equal(r.admission.provisional,true);assert.equal(r.admission.eligible,true);assert.equal(r.admission.canApply,true);
  }
  assert.equal(eng.admission.label,'안정');assert.equal(eco.admission.label,'도전');
  assert.notEqual(data.views['전체|전체'].find(v=>v[0]===0)[1],'판정 자료 없음');
  assert.equal(data.integrity.provisional,2);assert.equal(data.integrity.ready,1);
  const policy=createApplicationPolicy(data.schools),record={...policy.get(legacyRecordKey({school:'덕성여자대학교',campus:'',department:'영어영문학전공',field:'인문',track:'일반'})).record,verdict:'안정'};
  assert.equal(planApplicationChange(record,true,new Set(),policy).length,1);
});
test('provisional status never overrides guide-school uncertainty, closures or campus problems',()=>{
  const [unknown]=run(school('국민대학교',[row('존재하지않는가상학과')])).schools[0].rows;
  assert.equal(unknown.admission.eligible,false);assert.equal(unknown.admission.canApply,false);assert.equal(unknown.admission.label,'확인 필요');
  const [closed]=run(school('국민대학교',[row('교육학과','학사')])).schools[0].rows;assert.equal(closed.admission.label,'미선발');assert.equal(closed.admission.canApply,false);
  const multi=Object.keys(campuses).find(s=>![...GUIDE_SCHOOLS.keys()].includes(s));
  const [noCampus]=run(school(multi,[row('가상학과')])).schools[0].rows;
  assert.equal(noCampus.admission.eligible,false,multi);assert.equal(noCampus.admission.canApply,false);
  const [noScore]=run(school('연세대학교',[['가상학과','인문','','일반','판정 자료 없음']])).schools[0].rows;
  assert.equal(noScore.admission.eligible,false);assert.equal(countsForSchool(noScore),false);
});
test('every record key written by the released app is still recognised as confirmed',()=>{
  let checked=0;
  for(const [schoolName,tracks] of Object.entries(directory))for(const [track,units] of Object.entries(tracks))for(const unit of units)for(const source of unit.sources){
    const campus=unit.campus&&campuses[schoolName]?unit.campus:'';
    const raw=row(source,track,campus);
    const data=run(school(schoolName,[raw])),policy=createApplicationPolicy(data.schools);
    for(const key of releasedKeys(schoolName,raw)){
      const owners=[...policy.values()].filter(e=>e.aliases.has(key));
      if(owners.length===0){
        // Split departments must not auto-confirm several successors; they stay in Previous applications.
        const successors=data.schools[0].rows.filter(r=>r.admission.sources.some(s=>s.department===source));
        assert(successors.length>1,schoolName+' '+track+' '+source+' lost '+key);continue;
      }
      assert.equal(owners.length,1);
      assert.deepEqual(confirmedKeys(owners[0].record,new Set([key]),policy),[key],key);
      assert.deepEqual(planApplicationChange({...owners[0].record,verdict:'안정'},true,new Set([key]),policy),[],'no duplicate confirmation '+key);
      checked++;
    }
  }
  assert(checked>300,String(checked));
});
test('a department split into several current units is one data point in the school median',()=>{
  const konkuk=guides.get('konkuk');
  const data=run(school('건국대학교',[row('건축학부','일반','서울',90),row('가상도전학과','일반','서울',90,95,99)]));
  const split=data.schools[0].rows.filter(r=>r.admission.sources.some(s=>s.department==='건축학부'));
  assert.equal(split.length,2);
  // Two counted rows (안정 from the split source + one other) — not three.
  const offered=konkuk.rows.find(r=>r[0].includes('경영'));assert(offered);
  const mixed=run(school('건국대학교',[row('건축학부','일반','서울',90),row(offered[0],'일반','서울',90,95,99)]));
  assert.equal(mixed.views['전체|전체'][0][1],'도전','split rows must not outvote a single source');
});
