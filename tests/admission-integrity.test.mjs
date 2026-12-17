import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createAdmissionCatalog,loadAdmissionCatalog,GUIDE_SCHOOLS} from '../admission-catalog.js';
import {prepareReport,validateVerdict,countsForSchool,schoolCutoffDistance} from '../report-units.js';
import {normalizeCampus,normalizeUnit,legacyRecordKey} from '../admission-identity.js';
import {assessHistoricalLink} from '../history-evidence.js';
import {createApplicationPolicy,confirmedKeys,planApplicationChange} from '../application-policy.js';
import {campuses} from '../unit-names.js';

const guides=new Map([...GUIDE_SCHOOLS.values()].flatMap(({slug,campusSlugs})=>[slug,...Object.values(campusSlugs??{})]).map(slug=>[slug,JSON.parse(readFileSync(new URL('../quotas/'+slug+'-2027.json',import.meta.url)))]));
const catalog=createAdmissionCatalog(guides);
const point=(value=90,low=70,high=80,subject='영어')=>({subject,low,high,value});
const row=(name,track='일반',campus='',band='안정',value=90)=>[name,'인문',campus,track,band,null,null,null,[point(value)]];
const school=(name,rows)=>({school:name,rows,reasons:rows.map(()=> '합성 검증 자료')});
const run=(...schools)=>prepareReport({schools,metrics:['90.0','80.0']},catalog);
// The board also includes current guide entries with no historical score.
const historicalRows=school=>school.rows.filter(r=>!r.admission.guideOnly);
const get=(name,rows)=>historicalRows(run(school(name,rows)).schools[0]);

test('nine previously excluded units and their current aliases are consistently closed',()=>{
  const examples=[
    ['경기대학교','전자물리학과','일반','수원'],['경기대학교','전자물리학과','학사','수원'],
    ...['러시아·유라시아학과','동아시아국제학부 일본학전공','중어중문학과','한국어문학부 국어국문학전공','미디어·광고학부 광고홍보학전공','영어영문학부 글로벌커뮤니케이션영어전공','교육학과'].map(n=>['국민대학교',n,'학사','서울']),
    ['이화여자대학교','융합전자반도체공학부 전자전기공학전공','학사','서울'],['이화여자대학교','독어독문학과','일반','서울'],
    ['서울시립대학교','경영학부','학사','서울']
  ];
  for(const [s,n,t,c] of examples){const [r]=get(s,[row(n,t,c)]);assert.equal(r.admission.status,'not_offered',s+n);assert.equal(r.admission.label,'미선발');assert.equal(countsForSchool(r),false);assert.equal(r.admission.canApply,false);}
});
test('closed rows cannot move the school median or distance; schools without a 2027 guide stay provisional',()=>{
  const closed=['교육학과','유라시아학과'].map(name=>{
    const item=row(name,'학사','','도전');
    item[8]=[point(90,95,99)];
    return item;
  });
  const data=run(school('국민대학교',[row('경영학부 경영학전공'),...closed]),
    school('연세대학교',[row('영어영문학과','일반','서울')]),school('가상대학교',[row('영어영문학과')]));
  for(const i of [0,1,2])assert.equal(data.views['전체|전체'].find(v=>v[0]===i)[1],'안정');
  assert.equal(schoolCutoffDistance(data.schools[0].rows),0);
  assert(data.schools[0].rows.some(r=>r.admission.guideOnly));
  assert(data.schools[0].rows.filter(r=>r.admission.guideOnly).every(r=>!countsForSchool(r)));
  const yonsei=historicalRows(data.schools[1])[0].admission;
  assert.equal(yonsei.status,'offered');assert.equal(yonsei.entries[0].seats,3);
  const provisional=historicalRows(data.schools[2])[0].admission;
  assert.equal(provisional.status,'unverified');assert.equal(provisional.provisional,true);
  assert.equal(data.integrity.ready,2);assert.equal(data.integrity.provisional,1);assert.equal(data.integrity.closed,2);assert.equal(data.integrity.review,0);
});
test('canonical and legacy finance names collapse to one complete source per track',()=>{
  const rows=['일반','학사'].flatMap(t=>['경영학부 경영학전공','재무금융회계학부/재무금융전공','파이낸스회계학부/파이낸스보험경영학전공'].map(n=>row(n,t)));
  const s=school('국민대학교',rows),result=run(s),reverse=run(school(s.school,rows.toReversed()));
  const resolved=historicalRows(result.schools[0]);
  assert.equal(resolved.length,2);assert.equal(result.integrity.duplicates,4);
  for(const r of resolved){assert.equal(r.admission.sources.length,3);assert.equal(r.admission.eligible,true);assert.equal(r[8].length,1);}
  const signature=d=>historicalRows(d.schools[0]).map(r=>[r.admission.id,r[8],r.admission.label]).sort();
  assert.deepEqual(signature(result),signature(reverse));assert.deepEqual(signature(run(...result.schools)),signature(result));
  assert.equal(s.rows.length,6,'input is immutable');
});
test('conflicting duplicate verdicts require review and cannot confirm a choice',()=>{
  const a=row('경영학부 경영학전공'),b=row('파이낸스회계학부/파이낸스보험경영학전공','일반','','도전');b[8]=[point(90,95,98)];
  const [r]=get('국민대학교',[a,b]);assert.equal(r.admission.eligible,false);assert.equal(r.admission.canApply,false);assert(r.admission.issues.some(i=>i.code==='conflicting-evidence'));
});
test('verified current applications can be recorded independently of the four historical reviews',()=>{
  const sejongReach=row('국제학부/영어영문학전공,일어일문학전공,중국통상학전공','일반','','도전');
  sejongReach[8]=[point(90,95,98)];
  const life=row('생명공학','학사');
  life[1]='자연';
  const cases=[
    ['서강대학교','국어국문학과','일반','short-name',1,[row('국어국문학')]],
    ['세종대학교','국제학부','일반','conflicting-evidence',8,[
      row('국제학부/영어영문학,일어일문학,중국통상학'),sejongReach]],
    ['가톨릭대학교','생명공학과','학사','missing-campus',14,[life]],
    ['중앙대학교','경제학부','학사','selection-method',4,[row('경제학부','학사')]]
  ];
  for(const [name,department,track,issue,seats,rows] of cases){
    const result=run(school(name,rows)).schools[0];
    const resolved=historicalRows(result).find(r=>r[0]===department&&r[3]===track);
    assert.ok(resolved,department);
    assert.equal(resolved.admission.status,'offered',department);
    assert.equal(resolved.admission.entries[0].seats,seats,department);
    assert.equal(resolved.admission.eligible,false,department);
    assert.ok(resolved.admission.issues.some(i=>i.code===issue),department);
    const record={school:name,department,track,campus:resolved[2],field:resolved[1],verdict:resolved.admission.label};
    const policy=createApplicationPolicy([result]);
    const [change]=planApplicationChange(record,true,new Set(),policy);
    assert.deepEqual(change,{row:{...record,verdict:'판정 자료 없음'},confirmed:true});
  }
});
test('renamed electronics are deduplicated for bachelor as well as general admission',()=>{
  const result=get('국민대학교',['일반','학사'].flatMap(t=>['전자공학부/지능전자공학전공','전자공학부/에너지전자융합전공'].map(n=>row(n,t))));
  assert.equal(result.length,2);for(const r of result){assert.equal(r.admission.duplicateCount,1);assert(r[0].includes('모빌리티전력전자융합전공'));}
});
test('all registry entries with mixed campuses remain excluded with an unspecified raw campus',()=>{
  let cases=0;
  for(const [s,items] of Object.entries(campuses))for(const [key,places] of Object.entries(items))if(places.length>1){
    const [t,n]=key.split('|'),result=get(s,[row(n,t)]);cases++;
    assert(result.length,s+key);
    for(const r of result){assert.equal(r.admission.eligible,false,s+key);assert.equal(r.admission.canApply,false);assert(r.admission.issues.some(i=>i.code==='mixed-campus'));}
  }
  assert(cases>=15);
});
test('explicit campus resolves mixed history; distinct campuses never merge',()=>{
  const mixed=row('경제학과');mixed[11]=['서울','수원'];
  const [held]=get('경기대학교',[mixed]);assert.equal(held.admission.eligible,false);
  const [clear]=get('경기대학교',[row('경제학과','일반','수원캠퍼스')]);assert.equal(clear.admission.eligible,true);
  const separate=get('한양대학교',[row('경영학부','일반','서울'),row('경영학부','일반','ERICA')]);assert.equal(separate.length,2);assert.notEqual(separate[0].admission.id,separate[1].admission.id);
  assert.deepEqual(separate.map(r=>[r.admission.currentCampus,r.admission.status]).sort(),[['ERICA','unverified'],['서울','offered']]);
  assert.equal(normalizeCampus('에리카 캠퍼스'),'ERICA');
});
test('medical campus symbols and campus suffixes normalize without losing their meaning',()=>{
  assert.equal(normalizeUnit('간호학과Ⓜ'),normalizeUnit('간호학과'));
  const entry=catalog.resolve('가천대학교','간호학과','일반','메디컬').entries[0];assert.equal(entry.status,'offered');assert.equal(entry.campus,'메디컬');
  assert.equal(catalog.resolve('단국대학교(천안)','국어국문학과','일반').status,'unknown');
  const cheonan=guides.get('dku-che'), general=cheonan.headers.indexOf('일반')+1;
  const enrolled=cheonan.rows.find(r=>Number.isFinite(r[general])&&r[general]>0);
  assert(enrolled);
  const cheonanEntry=catalog.resolve('단국대학교(천안)',enrolled[0],'일반').entries[0];
  assert.equal(cheonanEntry.status,'offered');assert.equal(cheonanEntry.campus,'천안');assert.equal(cheonanEntry.seats,enrolled[general]);
  assert.equal(catalog.resolve('단국대학교(죽전)','국어국문학과','일반').status,'offered');
});
test('school maximum and shared capacity retain their qualified meaning',()=>{
  const kw=catalog.resolve('광운대학교','전자공학과','학사','서울').entries[0];assert.equal(kw.seats,3);assert(kw.label.includes('최대'));
  const cuk=catalog.resolve('가톨릭대학교','국어국문학과','일반','성심').entries[0];assert.equal(cuk.seats,8);assert(cuk.label.includes('공동'));
  const kau=catalog.resolve('한국항공대학교','공과대학','일반').entries[0];assert.equal(kau.seats,31);assert.equal(kau.label,'공동 모집');
});
test('Myongji legacy campus labels restore valid verdicts without changing the field filter',()=>{
  const spatial=row('건축학부/공간디자인전공','일반','자연');
  spatial[1]='자연';
  const [business,mechanical,design]=get('명지대학교',[
    row('경영정보학과'),row('기계공학과'),spatial
  ]);
  assert.deepEqual([business[2],business.admission.entries[0].seats,business.admission.eligible],['서울',5,true]);
  assert.deepEqual([mechanical[0],mechanical[2],mechanical.admission.entries[0].seats,mechanical.admission.eligible],['기계시스템공학부 기계공학전공','용인',13,true]);
  assert.deepEqual([design[0],design[1],design[2],design.admission.entries[0].seats,design.admission.eligible],['공간디자인학과','인문','용인',3,false]);
  assert(design.admission.issues.some(i=>i.code==='selection-method'));
  assert.equal(catalog.resolve('명지대학교(자연캠퍼스)','경영정보학과','일반').status,'unknown');
  assert.equal(normalizeCampus('인문','경기대학교'),'인문');
});
test('Myongji physical education aliases retain one Yongin shared intake of eight',()=>{
  const data=run(school('명지대학교',['체육학부/체육학전공,사회체육학전공','체육학전공','스포츠산업학전공'].map(name=>row(name,'일반','자연'))));
  const group=data.schools[0].rows.filter(r=>r.admission.entries.some(e=>e.group&&e.seats===8));
  assert.equal(group.length,1);
  assert.equal(group[0][2],'용인');
  assert.equal(group[0].admission.entries[0].label,'공동 모집');
  assert.equal(group[0].admission.sources.length,3);
  assert.equal(group[0].admission.eligible,false);
});
test('verified Sahmyook and SeoulTech renames preserve quotas and ambiguous splits remain unlinked',()=>{
  const [english]=get('삼육대학교',[row('영어영문학부')]);
  assert.equal(english[0],'영어영문학과');
  assert.equal(english.admission.eligible,true);
  assert.equal(catalog.resolve('삼육대학교','동물생명자원학과','일반').status,'not_offered');
  const [food]=get('서울과학기술대학교',[row('식품공학과')]);
  assert.equal(food[0],'식품생명공학과');
  assert.equal(food.admission.status,'offered');
  assert.equal(food.admission.eligible,false);
  assert.equal(catalog.resolve('서울과학기술대학교','기계시스템디자인공학과','일반').status,'unknown');
  assert.equal(catalog.resolve('서울과학기술대학교','전자IT미디어공학과','일반').status,'unknown');
  assert.equal(catalog.resolve('서울과학기술대학교','전자IT미디어공학과/IT미디어공학프로그램','일반').entries[0].unit,'ICT융합공학과');
  assert.equal(catalog.resolve('서울과학기술대학교','건축학부/건축공학전공','일반').entries[0].match,'exact');
  assert.equal(catalog.resolve('명지대학교','미술사학과','일반','인문').status,'unknown');
});
test('Duksung uses verified 2027 regular and special seats and keeps non-written exams out of placement',()=>{
  const [english,pharmacy]=get('덕성여자대학교',[row('영어영문학과'),row('약학과')]);
  assert.deepEqual([english[0],english.admission.entries[0].seats,english.admission.eligible],['영어영문학전공',1,true]);
  assert.deepEqual([pharmacy.admission.entries[0].seats,pharmacy.admission.eligible],[13,false]);
  assert(pharmacy.admission.issues.some(i=>i.code==='selection-method'));
  const software=catalog.inventory.get('덕성여자대학교').units.filter(u=>u.name==='디지털소프트웨어공학부');
  assert.deepEqual(software.map(u=>[u.track,u.entries.map(e=>e.seats)]),[['일반',[7]],['특별전형',[1,6]]]);
  assert.equal(software[0].entries[0].naturalEnglish,true);
});
for(const [name,{slug:main,campuses:places,campusSlugs}] of GUIDE_SCHOOLS)test('official guide resolves exact entries: '+name,()=>{
  let checked=0;
  for(const slug of [main,...Object.values(campusSlugs??{})]){
    const guide=guides.get(slug),campusColumn=guide.headers.findIndex(h=>h==='캠퍼스'||h==='교정')+1;
    for(const [i,r] of guide.rows.entries())for(const [t,column] of [['일반',0],['학사',1]]){
      const campus=guide.campus||(campusColumn?r[campusColumn]:slug==='gachon'?(r[0].includes('Ⓜ')?'메디컬':'글로벌'):places[0]);
      const resolved=catalog.resolve(name,r[0],t,campus);
      assert(resolved.entries.length,[name,campus,r[0],t].join(' '));
      if(guide.counseling){
        const expected=guide.counseling[i][column], context=[name,campus,r[0],t].join(' ');
        assert.equal(resolved.status,expected&&expected.seats!==0?'offered':'not_offered',context);
        assert.equal(resolved.entries[0].campus,normalizeCampus(campus),context);
        if(expected)assert.equal(resolved.entries[0].seats,expected.seats,context);
      }
      checked++;
    }
  }
  assert(checked>10);
});
test('network failure holds all dependent decisions and a successful retry restores them',async()=>{
  const schools=[school('국민대학교',[row('경영학부 경영학전공')])];
  const unavailable=await loadAdmissionCatalog(schools,{fetchGuide:async()=>{throw Error('offline');}});
  const failed=prepareReport({schools,metrics:['90.0','80.0']},unavailable);
  assert.deepEqual(failed.integrity.guideErrors,['kookmin']);assert.equal(failed.integrity.ready,0);assert.equal(failed.schools[0].rows[0].admission.canApply,false);
  const retried=await loadAdmissionCatalog(schools,{refresh:true,fetchGuide:async slug=>guides.get(slug)});
  assert.equal(prepareReport({schools,metrics:['90.0','80.0']},retried).integrity.ready,1);
});
test('zero, boundaries and rounded metrics use precise comparison values',()=>{
  for(const [v,band] of [[0,'도전'],[70,'적정'],[80,'적정'],[80.0001,'안정']]){
    const r=row('가상', '일반','',band,v);assert.deepEqual(validateVerdict(r,[v.toFixed(1),null]),[]);
  }
  const mismatch=row('가상');assert(validateVerdict(mismatch,['0.0',null]).some(i=>i.code==='metric-mismatch'));
  const inverted=row('가상');inverted[8]=[point(90,80,70)];assert.equal(validateVerdict(inverted).at(0).code,'invalid-range');
  const gap=row('가상','일반','','도전',69.9999);gap.admission={eligible:true};assert.equal(schoolCutoffDistance([gap]),.0001);
});
test('weighted scores validate within display precision and missing metrics cannot become zero',()=>{
  const r=row('가상');r[15]=40;r[8]=[point(84,60,80,'영어 40% · 수학 60%')];
  assert.deepEqual(validateVerdict(r,['90.0','80.0']),[]);
  assert(validateVerdict(r,['90.0','—']).some(i=>i.code==='weighted-mismatch'));
  assert(validateVerdict(r,['50.0','50.0']).some(i=>i.code==='weighted-mismatch'));
});
const registry=[['경기대학교(수원)','일반','경제학과',{영어:{n:4,q1:70,q3:80,years:{2021:2,2022:2}}}],['경기대학교(서울)','일반','경제학과',{영어:{n:5,q1:60,q3:70,years:{2022:5}}}]];
const evidence=ids=>assessHistoricalLink({school:'경기대학교',campus:'수원',track:'일반',subject:'영어',ids,registry,range:[70,80]});
test('historical links expose full provenance and reject cross-campus, duplicate and invalid sources',()=>{
  const valid=evidence([0]);assert.equal(valid.usable,true);assert.equal(valid.count,4);assert.equal(valid.sources[0].campus,'수원');assert.deepEqual(valid.sources[0].years,{2021:2,2022:2});
  for(const ids of [[0,1],[0,0],[999],[],[-1]])assert.equal(evidence(ids).usable,false,JSON.stringify(ids));
  assert.equal(assessHistoricalLink({school:'경기대학교',campus:'',track:'학사',subject:'수학',ids:[0,1],registry,range:[60,80]}).usable,false);
});
test('a renamed saved choice stays confirmed and cancels its original document key',()=>{
  const old=row('파이낸스회계학부/파이낸스보험경영학전공'),data=run(school('국민대학교',[old]));
  const policy=createApplicationPolicy(data.schools),entry=[...policy.values()][0];
  const record={...entry.record,verdict:'안정',privateData:'must not be written'};
  const original=legacyRecordKey({school:'국민대학교',campus:'',department:old[0],field:'인문',track:'일반'}),records=new Set([original]);
  assert.deepEqual(confirmedKeys(record,records,policy),[original]);assert.deepEqual(planApplicationChange(record,true,records,policy),[]);
  const cancel=planApplicationChange(record,false,records,policy);assert.equal(cancel.length,1);assert.equal(legacyRecordKey(cancel[0].row),original);
  const save=planApplicationChange(record,true,new Set(),policy)[0];assert.deepEqual(Object.keys(save.row).sort(),['campus','department','field','school','track','verdict']);
});
test('all application plans reject blocked units while allowing cancellation of existing records',()=>{
  const data=run(school('국민대학교',[row('교육학과','학사')])),policy=createApplicationPolicy(data.schools),record={...[...policy.values()][0].record,verdict:'미선발'};
  assert.throws(()=>planApplicationChange(record,true,new Set(),policy),/확인/);
  const records=new Set([legacyRecordKey(record)]);assert.equal(planApplicationChange(record,false,records,policy).length,1);
});
test('one old department cannot automatically confirm two successor choices',()=>{
  const data=run(school('건국대학교',[row('건축학부','일반','서울')]));
  const successors=historicalRows(data.schools[0]);
  assert.equal(successors.length,2);
  const oldRecord={school:'건국대학교',campus:'서울',department:'건축학부',field:'인문',track:'일반',verdict:'이전 지원 기록'};
  const oldKey=legacyRecordKey(oldRecord),records=new Set([oldKey]),policy=createApplicationPolicy(data.schools);
  for(const successor of successors)assert(successor.admission.recordAliases.includes(oldKey));
  for(const entry of policy.values())assert.deepEqual(confirmedKeys(entry.record,records,policy),[]);
  assert.equal(planApplicationChange(oldRecord,false,records,policy).length,1);
});

test('missing campus and malformed points stay reviewable without inventing a campus',()=>{
  const unknown=get('경기대학교',[row('가상학과')])[0];assert(unknown.admission.issues.some(i=>i.code==='missing-campus'));assert.equal(unknown.admission.canApply,false);
  const broken=row('경영학부 경영학전공');broken[8]=[null,{value:80}];
  const result=get('국민대학교',[broken])[0];assert.equal(result.admission.eligible,false);assert.equal(result.admission.canApply,false);assert.deepEqual(result.admission.sources[0].points,[]);
});

test('identical score rows keep distinct historical explanations after deduplication',()=>{
  const s=school('국민대학교',[row('경영학부 경영학전공'),row('경영학부 경영학전공')]);s.reasons=['2021년 합성 4건','2022년 합성 5건'];
  const [r]=run(s).schools[0].rows;assert.equal(r.admission.sources.length,2);assert.deepEqual(r.admission.sources.map(s=>s.reason).sort(),s.reasons.sort());
});

test('Hankuk University of Foreign Studies applies campus, documented renames and bachelor maxima',()=>{
  const seoul=catalog.resolve('한국외국어대학교(서울)','인도어과','일반');
  assert.equal(seoul.status,'offered');
  assert.equal(seoul.entries[0].unit,'인도·남아시아학과');
  assert.equal(seoul.entries[0].campus,'서울');
  assert.equal(seoul.entries[0].seats,4);
  const global=catalog.resolve('한국외국어대학교(글로벌)','공과대학/정보통신공학과','학사');
  assert.equal(global.status,'offered');
  assert.equal(global.entries[0].unit,'AI로봇공학과');
  assert.equal(global.entries[0].label,'AI로봇공학과 최대');
  assert.equal(global.entries[0].seats,1);
  assert.equal(catalog.resolve('한국외국어대학교(서울)','AI로봇공학과','일반').status,'unknown');
  assert.equal(catalog.resolve('한국외국어대학교(글로벌)','우크라이나학과','일반').status,'not_offered');
});

test('Myongji keeps campuses separate and displays shared sports quota once',()=>{
  const one=catalog.resolve('명지대학교(용인)','컴퓨터정보통신공학부 컴퓨터공학전공','일반');
  assert.equal(one.entries[0].seats,11);
  assert.equal(one.entries[0].campus,'용인');
  assert.equal(catalog.resolve('명지대학교(서울)','컴퓨터정보통신공학부 컴퓨터공학전공','일반').status,'unknown');
  const sport=['체육학전공','스포츠산업학전공'].map(n=>catalog.resolve('명지대학교(용인)',n,'일반').entries[0]);
  assert.equal(sport[0].group,sport[1].group);
  assert.equal(sport[0].seats,8);
  assert.equal(catalog.inventory.get('명지대학교').units.filter(u=>u.name===sport[0].unit&&u.track==='일반').length,1);
});
test('Sahmyook and SeoulTech distinguish exam methods and non-applicable tracks',()=>{
  const comp=catalog.resolve('삼육대학교','컴퓨터공학부','일반','서울').entries[0];
  assert.equal(comp.naturalEnglish,true);
  assert.equal(comp.seats,9);
  const pharma=catalog.resolve('삼육대학교','약학과','일반','서울').entries[0];
  assert.equal(pharma.naturalEnglish,false);
  assert.match(pharma.scoreNote,/화학·생물/);
  const eng=catalog.resolve('서울과학기술대학교','산업공학과-산업정보시스템전공','일반','서울').entries[0];
  assert.equal(eng.seats,1);
  assert.match(eng.label,/대학수학/);
  assert.equal(catalog.resolve('서울과학기술대학교','컴퓨터공학과','학사','서울').status,'not_offered');
  assert(catalog.inventory.get('서울과학기술대학교').units.some(u=>u.name==='영어과'&&u.track==='특별전형'));
});
