import directory,{campuses,pendingNames} from './unit-names.js?v=20261126-admission-unitssejong';
import {ADMISSION_YEAR,MODEL_VERSION,normalizeTrack,normalizeUnit,normalizeCampus,campusList,schoolIdentity,unitIdentity,legacyRecordKey} from './admission-identity.js?v=20261208-department-links';

const order=['도전','적정','안정'];
const multipleCampusSchools=new Set([...Object.keys(campuses),'가천대학교','가톨릭대학교','상명대학교']);
const indices=new Map(),campusIndices=new Map(),pendingIndices=new Map(),releasedIndices=new Map();
for(const [school,tracks] of Object.entries(directory)){
  const index=new Map();
  for(const [track,units] of Object.entries(tracks))for(const unit of units){
    for(const source of [unit.name,...unit.sources]){
      const key=normalizeTrack(track)+'|'+normalizeUnit(source);
      if(!index.has(key))index.set(key,[]);
      if(!index.get(key).includes(unit))index.get(key).push(unit);
    }
  }
  indices.set(school,index);
  // Exact track|name lookup of the previous release; only used to find its saved record keys.
  const released=new Map();
  for(const [track,units] of Object.entries(tracks))for(const unit of units)for(const source of unit.sources){
    const key=track+'|'+source;if(!released.has(key))released.set(key,[]);released.get(key).push(unit);
  }
  releasedIndices.set(school,released);
}
for(const [school,keys] of Object.entries(campuses)){
  const normalized=new Map();
  for(const [key,places] of Object.entries(keys)){
    const [track,name]=key.split('|'),id=normalizeTrack(track)+'|'+normalizeUnit(name);
    normalized.set(id,[...new Set([...(normalized.get(id)||[]),...campusList(places)])]);
  }
  campusIndices.set(school,normalized);
}
for(const [school,keys] of Object.entries(pendingNames))pendingIndices.set(school,new Map(Object.entries(keys).map(([key,value])=>{
  const [track,name]=key.split('|');return [normalizeTrack(track)+'|'+normalizeUnit(name),value];
})));
const closed=new Map([
  ['경기대학교',new Set(['일반|전자물리학과','학사|전자물리학과'])],
  ['국민대학교',new Set(['유라시아학과','러시아·유라시아학과','일본학과','동아시아국제학부 일본학전공','중국학부/중국어문전공','중어중문학과',
    '한국어문학부/국어국문학전공','언론정보학부/광고홍보학전공','미디어·광고학부 광고홍보학전공','영어영문학부/글로벌커뮤니케이션영어전공','교육학과'].map(n=>'학사|'+normalizeUnit(n)))],
  ['이화여자대학교',new Set(['학사|전자공학과','학사|'+normalizeUnit('융합전자반도체공학부 전자전기공학전공'),'일반|독어독문학과'])]
]);
export const countsForSchool=row=>row.admission?row.admission.eligible:
  !row[12]?.length&&!row[14]&&campusList(row[11]).length<2&&!(row[9]?.year===2027&&!(Number(row[9].seats)>0))&&order.includes(row[4]);
// One historical source split into several current units is a single data point.
export function schoolRows(rows){
  const seen=new Set();
  return rows.filter(row=>{
    if(!countsForSchool(row))return false;
    const source=row.admission?.primarySource;
    if(!source)return true;
    const key=source+'|'+row[4]+'|'+JSON.stringify(row[8]);
    if(seen.has(key))return false;
    seen.add(key);return true;
  });
}
export function schoolCutoffDistance(rows){
  const margins=schoolRows(rows).map(row=>row[8]?.length&&row[8].every(p=>Number.isFinite(p.value)&&Number.isFinite(p.low))?Math.min(...row[8].map(p=>p.value-p.low)):null).filter(n=>n!==null);
  if(!margins.length)return null;
  margins.sort((a,b)=>a-b);
  return Math.max(0,-Number(margins[Math.floor((margins.length-1)/2)].toFixed(10)));
}
const problem=(code,text)=>({code,text});
function numericMetric(value){
  if(value==null||value===''||value==='—'||!Number.isFinite(Number(value)))return null;
  const decimals=typeof value==='string'?(value.split('.')[1]?.length||0):null;
  return {value:Number(value),tolerance:decimals===null?1e-8:.5*10**-decimals+1e-8};
}
export function validateVerdict(row,metrics){
  const points=row[8],issues=[];
  if(!order.includes(row[4]))return [problem('no-score','판정에 필요한 성적 자료가 부족합니다.')];
  if(!Array.isArray(points)||!points.length)return [problem('missing-criteria','판정에 사용한 비교 구간을 확인해야 합니다.')];
  if(points.some(p=>!p||typeof p.subject!=='string'||![p.low,p.high,p.value].every(n=>Number.isFinite(n)&&n>=0&&n<=100)||p.high<p.low))
    return [problem('invalid-range','백분위 또는 비교 구간이 유효하지 않습니다.')];
  const expected=order[Math.min(...points.map(p=>p.value<p.low?0:p.value>p.high?2:1))];
  if(row[4]!==expected)issues.push(problem('verdict-mismatch','저장된 판정과 비교 구간의 결과가 다릅니다.'));
  if(metrics)for(const point of points){
    const i=['영어','수학'].indexOf(point.subject);
    if(i>=0){
      const m=numericMetric(metrics[i]);
      if(!m||Math.abs(m.value-point.value)>m.tolerance)issues.push(problem('metric-mismatch',point.subject+' 백분위와 학과 비교값이 일치하지 않습니다.'));
    }else{
      const weights=/^영어 (\d+(?:\.\d+)?)% · 수학 (\d+(?:\.\d+)?)%$/u.exec(point.subject);
      const share=Number.isFinite(row[15])?row[15]:weights?Number(weights[1]):null;
      if(share!=null){
        const en=numericMetric(metrics[0]),ma=numericMetric(metrics[1]);
        if(share<0||share>100||!en||!ma||Math.abs(point.value-(en.value*share+ma.value*(100-share))/100)>(en.tolerance*share+ma.tolerance*(100-share))/100+1e-8)
          issues.push(problem('weighted-mismatch','과목별 백분위와 가중 비교값을 확인해야 합니다.'));
      }
    }
  }
  return issues;
}
// For these verified current units, the official intake can be recorded even
// when the abbreviated or conflicting historical score link is still held.
const verifiedCurrentApplications=new Set([
  unitIdentity('서강대학교','서울','일반','국어국문학과'),
  unitIdentity('세종대학교','서울','일반','국제학부'),
  unitIdentity('가톨릭대학교','성심','학사','생명공학과')
]);

function fallbackAdmission(school,row,unit){
  if(closed.get(school)?.has(normalizeTrack(row[3])+'|'+normalizeUnit(row[0]))||row[14])return {status:'not_offered',entries:[{unit:unit?.name||row[0],status:'not_offered',label:'미선발'}]};
  if(unit?.year===ADMISSION_YEAR)return {status:unit.seats>0?'offered':'not_offered',entries:[{unit:unit.name,seats:unit.seats,status:unit.seats>0?'offered':'not_offered',label:unit.seats>0?'':'미선발',campus:unit.campus}]};
  return {status:'unverified',entries:[],label:'올해 모집 확인 전'};
}
// Keys the previous release wrote for this source row. They stay readable so a
// confirmed choice is recognised (and cancellable) after the display name changes.
function releasedRecordKeys(school,row){
  const [name,field,campus,track]=row,targets=releasedIndices.get(school)?.get(track+'|'+name)?.filter(u=>!campus||u.campus===campus);
  if(!targets?.length)return [];
  return targets.map(unit=>({department:unit.name,key:legacyRecordKey({school,campus:unit.sources.includes(unit.name)?campus||'':unit.campus||campus||'',
    department:unit.name,field:unit.field||field,track})}));
}
function sourceFor(school,row,reason){
  return {school,campus:row[2]||'',track:row[3],department:row[0],field:row[1],band:row[4],reason:reason||'',
    points:Array.isArray(row[8])?row[8].filter(p=>p&&typeof p.subject==='string'):[],quotaBasis:row[7],recordKey:legacyRecordKey({school,campus:row[9]?.recordCampus??row[2]??'',department:row[0],field:row[1],track:row[3]})};
}
// Only compare the subject specified by the current intake. A combined score
// cannot be split, and a missing subject must not fall back to the other one.
function applyExam(row,exam,peaks){
  if(!exam||exam==='영어·수학')return null;
  const single=exam==='영어'||exam==='수학';
  const points=row[8];
  if(points!=null&&(!Array.isArray(points)||points.some(p=>!p||typeof p.subject!=='string'||![p.value,p.low,p.high].every(Number.isFinite))))return null;
  const point=single&&points?.find(p=>p.subject===exam);
  if(point&&points.length===1){
    if(exam==='수학'&&Number.isFinite(peaks?.수학)){
      row[8]=[{...point,reference:peaks.수학}];
      row[5]=row[4]==='도전'&&peaks.수학>=point.low?'peak3':null;
    }
    return null;
  }
  row[5]=null;
  row[15]=null;
  if(!point){
    row[4]='판정 자료 없음';row[8]=[];
    return single?exam+' 단독 전형입니다. 해당 과목의 학생 백분위와 비교 구간이 모두 있어야 판정합니다.':
      (exam==='별도 전형'?'별도 전형입니다.':'필기 과목은 '+exam+'입니다.')+' 영어·수학 모의고사로 판정하지 않습니다.';
  }
  row[15]=exam==='영어'?100:0;
  if(row[7])row[7]=[row[7][0],exam==='영어'?1:2];
  const reference=peaks?.[exam]??point.reference??null;
  row[8]=[{...point,reference}];
  row[4]=point.value<point.low?'도전':point.value>point.high?'안정':'적정';
  if(row[4]==='도전'&&Number.isFinite(reference)&&reference>=point.low)row[5]='peak3';
  return exam+' 단독 · 백분위 '+point.value.toFixed(1)+' · 비교 구간 '+point.low.toFixed(1)+'~'+point.high.toFixed(1)+' · '+row[4];
}
export function reconcileSchool(school,catalog,metrics,peaks){
  const schoolInfo=schoolIdentity(school.school),base=schoolInfo.school,index=indices.get(base);
  school._originalRows??=school.rows.map((row,i)=>({row:row.slice(),reason:school.reasons?.[i]||''}));
  const groups=new Map();
  for(const {row:original,reason} of school._originalRows){
    const track=normalizeTrack(original[3]),lookupKey=track+'|'+normalizeUnit(original[0]);
    const evidence=campusList(original[2]||schoolInfo.campus||original[11]||campusIndices.get(base)?.get(lookupKey)||[],base);
    const explicit=campusList(original[2]||schoolInfo.campus,base);
    const targets=index?.get(lookupKey)?.filter(u=>!explicit.length||!u.campus||explicit.includes(normalizeCampus(u.campus)))||[];
    for(const unit of targets.length?targets:[null]){
      const place=evidence.length===1?evidence[0]:normalizeCampus(unit?.campus||schoolInfo.campus);
      const candidate=unit?.name||original[0];
      let resolution=catalog?.resolve(base,candidate,track,evidence.length>1?'':place)||fallbackAdmission(base,original,unit||original[9]);
      if(catalog&&resolution.status==='unknown'&&candidate!==original[0]){
        const direct=catalog.resolve(base,original[0],track,evidence.length>1?'':place);
        if(direct.status!=='unknown')resolution=direct;
      }
      const entries=resolution.entries.length?resolution.entries:[{unit:candidate,campus:place,status:resolution.status,label:resolution.label}];
      for(const entry of entries){
        const row=original.slice(),name=entry.target||entry.unit||candidate,currentCampus=normalizeCampus(entry.campus||place),issues=[];
        row[0]=name;row[1]=unit?.field||entry.field||row[1];row[2]=currentCampus;row[3]=track;
        if(unit)row[9]={...unit,recordCampus:original[9]?.recordCampus??original[2]};
        row[11]=evidence;row[12]=undefined;row[14]=entry.status==='not_offered'||entry.status==='restricted';
        if(!evidence.length&&multipleCampusSchools.has(base))issues.push(problem('missing-campus','과거 기록의 캠퍼스가 없어 현재 모집단위와의 연결을 확인해야 합니다.'));
        if(evidence.length>1)issues.push(problem('mixed-campus','과거 기록의 캠퍼스가 '+evidence.join('·')+'에 걸쳐 있습니다.'));
        if(evidence.length===1&&currentCampus&&evidence[0]!==currentCampus)issues.push(problem('campus-mismatch','과거 캠퍼스와 현재 모집 캠퍼스가 다릅니다.'));
        const waiting=pendingIndices.get(base)?.get(lookupKey);
        if(waiting&&(!catalog||!['exact','verified'].includes(entry.match)))issues.push(problem('pending-name','현재 모집단위와의 연결 근거를 확인해야 합니다.'));
        if(entry.match==='short')issues.push(problem('short-name','축약 학과명만 일치하여 명칭 연결을 확인해야 합니다.'));
        const status=entry.status||resolution.status;
        if(!['offered','not_offered','restricted'].includes(status))issues.push(problem(status==='unavailable'?'guide-load':status==='unverified'?'unverified-guide':'unknown-admission',resolution.label||'올해 모집 여부를 확인해야 합니다.'));
        const id=unitIdentity(base,currentCampus||evidence.join('·'),track,name);
        const exam=status==='offered'?(catalog?.exams?.get(id)??catalog?.exams?.get(unitIdentity(base,currentCampus,track,entry.unit))):null;
        const message=applyExam(row,exam,peaks);
        const scoreIssues=message&&!row[8].length?[problem('exam-subject',message)]:validateVerdict(row,metrics);
        if(entry.status==='offered'&&entry.scoreNote)scoreIssues.push(problem('selection-method',entry.scoreNote));
        if(base==='한성대학교'&&entry.status==='offered'&&entry.label.endsWith('영어·수학')&&
          (!Array.isArray(row[8])||!row[8].some(point=>point?.subject?.includes('수학'))))
          scoreIssues.push(problem('selection-method','일반편입 영어·수학 전형은 수학 비교 자료도 필요합니다.'));
        if(base==='명지대학교'&&status==='offered'&&entry.field==='인문'&&original[1]==='자연')
          scoreIssues.push(problem('selection-method','2027학년도 영어 필기 전형과 과거 자연계열 성적은 직접 비교할 수 없습니다.'));
        const source=sourceFor(school.school,original,message||reason);
        if(message)Object.assign(source,{points:row[8],band:row[4],quotaBasis:row[7]});
        const state={id,exam,year:ADMISSION_YEAR,version:MODEL_VERSION,status,entries:[entry],placement:resolution.placement,
          currentCampus,evidenceCampuses:evidence,match:normalizeUnit(name)!==normalizeUnit(original[0])?'alias':'direct',
          issues:[...issues,...scoreIssues],sources:[source],guideSlug:resolution.slug,
          recordAliases:[source.recordKey,...releasedRecordKeys(school.school,original).filter(k=>k.department===unit?.name||normalizeUnit(k.department)===normalizeUnit(name)).map(k=>k.key)]};
        // No structured 2027 guide yet: keep the historical verdict as a provisional
        // reference instead of hiding the school. It is never shown as confirmed intake.
        state.provisional=status==='unverified';
        const usable=status==='offered'||state.provisional,blocking=state.issues.filter(i=>i.code!=='unverified-guide');
        state.eligible=usable&&!blocking.length;
        state.canApply=usable&&!issues.some(i=>i.code!=='unverified-guide');
        state.label=['not_offered','restricted'].includes(status)?'미선발':state.eligible?row[4]:'확인 필요';
        row.admission=state;
        const groupKey=id+(evidence.length>1?'|mixed:'+evidence.join(','):'');
        if(!groups.has(groupKey))groups.set(groupKey,[]);
        groups.get(groupKey).push({row,reason:message||reason,unit,original});
      }
    }
  }
  school.rows=[];school.reasons=[];
  for(const items of groups.values()){
    items.sort((a,b)=>{
      const rank=x=>(order.includes(x.row[4])?0:10000)+(normalizeUnit(x.original[0])===normalizeUnit(x.row[0])?-100:(x.unit?.sources.indexOf(x.original[0])??100));
      return rank(a)-rank(b)||a.original[0].localeCompare(b.original[0],'ko');
    });
    const {row,reason}=items[0],state=row.admission;
    state.naturalEnglish=state.status==='offered'&&(state.entries.some(entry=>entry.naturalEnglish)||(state.exam==='영어'&&row[1]==='자연'));
    state.sources=[...new Map(items.map(x=>x.row.admission.sources[0]).map(s=>[JSON.stringify([s.recordKey,s.band,s.points,s.reason,s.quotaBasis]),s])).values()];
    state.recordAliases=[...new Set(items.flatMap(x=>x.row.admission.recordAliases))];
    state.primarySource=state.sources[0]?.recordKey;
    state.duplicateCount=items.length-1;
    const grades=new Set(items.map(x=>x.row[4]).filter(b=>order.includes(b)));
    if(grades.size>1){
      state.issues.push(problem('conflicting-evidence','같은 모집단위에 연결된 과거 자료의 판정이 서로 다릅니다.'));
      state.eligible=false;state.canApply=false;state.label='확인 필요';
    }
    const serious=items.flatMap(x=>x.row.admission.issues).filter(x=>['missing-campus','mixed-campus','campus-mismatch','metric-mismatch','weighted-mismatch','invalid-range','verdict-mismatch'].includes(x.code));
    state.issues=[...new Map([...state.issues,...serious].map(x=>[x.code,x])).values()];
    if(serious.length){state.eligible=false;state.canApply=false;if(!row[14])state.label='확인 필요';}
    if(!state.canApply&&!row[14]&&state.status==='offered'&&verifiedCurrentApplications.has(state.id)){
      const current=catalog?.resolve(base,row[0],row[3],state.currentCampus);
      state.canApply=current?.entries.some(entry=>entry.status==='offered'&&entry.seats>0&&
        normalizeCampus(entry.campus)===state.currentCampus&&normalizeUnit(entry.unit)===normalizeUnit(row[0])&&
        ['exact','verified'].includes(entry.match))??false;
    }
    if(row[14])state.label='미선발';
    school.rows.push(row);school.reasons.push(reason);
  }
  school.modelVersion=MODEL_VERSION;
  return true;
}

export const matchesTrack=(track,row)=>track==='전체'||normalizeTrack(row[3])===normalizeTrack(track);
export function matchesField(field,school,row){
  const actual=schoolIdentity(school).school==='한국항공대학교'&&row[0]==='항공·경영대학'?'인문':row[1];
  return field==='전체'||field===actual||actual==='이학·사회'||
    (row.admission?.naturalEnglish&&(field==='인문'||field==='자연'));
}
function fillPublishedUnits(schools,catalog){
  if(!catalog.inventory)return;
  const schoolsByIdentity=new Map(),covered=new Set();
  for(const school of schools){
    const {school:base,campus}=schoolIdentity(school.school);
    schoolsByIdentity.set(JSON.stringify([base,campus]),school);
    for(const row of school.rows){
      const state=row.admission;
      if(state.status==='offered')covered.add(state.id);
    }
  }
  for(const [name,{units,majors}] of catalog.inventory){
    const baseKey=JSON.stringify([name,'']);
    for(const {name:unit,field,campus,track,entries,slug} of units){
      const id=unitIdentity(name,campus,track,unit);
      if(covered.has(id))continue;
      const key=JSON.stringify([name,campus]);
      let school=schoolsByIdentity.get(key)||schoolsByIdentity.get(baseKey);
      if(!school){
        school={school:name,rows:[],reasons:[]};
        schools.push(school);schoolsByIdentity.set(baseKey,school);
      }
      const row=[unit,field,campus,track,'판정 자료 없음',null,null,null,[]];
      row.admission={id,year:ADMISSION_YEAR,version:MODEL_VERSION,status:'offered',entries,currentCampus:campus,
        evidenceCampuses:[],match:'direct',issues:[problem('guide-only','배치 판정에 사용할 과거 합격 성적 자료가 없습니다.')],
        sources:[],recordAliases:[],duplicateCount:0,guideSlug:slug,guideOnly:true,eligible:false,canApply:track!=='특별전형',
        exam:catalog.exams?.get(id),naturalEnglish:entries.some(entry=>entry.naturalEnglish),label:'성적 자료 없음'};
      school.rows.push(row);school.reasons.push('');
      covered.add(id);
    }
    for(const [key,school] of schoolsByIdentity)if(JSON.parse(key)[0]===name)
      school.majors={...majors,...school.majors};
  }
}

export function prepareReport(original,catalog){
  const data=structuredClone(original);data.views={};data.integrity={ready:0,provisional:0,review:0,guideOnly:0,closed:0,duplicates:0,guideErrors:catalog.errors||[]};
  for(const school of data.schools)reconcileSchool(school,catalog,data.metrics,data.subjectPeaks);
  fillPublishedUnits(data.schools,catalog);
  for(const school of data.schools){
    for(const row of school.rows){
      data.integrity[row.admission.guideOnly?'guideOnly':row.admission.eligible?(row.admission.provisional?'provisional':'ready'):['not_offered','restricted'].includes(row.admission.status)?'closed':'review']++;
      data.integrity.duplicates+=row.admission.duplicateCount;
    }
  }
  for(const field of ['전체','인문','자연'])for(const track of ['전체','일반','학사']){
    const view=[];
    for(const [i,school] of data.schools.entries()){
      const rows=school.rows.filter(r=>matchesField(field,school.school,r)&&matchesTrack(track,r));
      if(!rows.length)continue;
      const grades=schoolRows(rows).map(r=>order.indexOf(r[4])).sort((a,b)=>a-b);
      const band=grades.length?order[grades[Math.floor((grades.length-1)/2)]]:'판정 자료 없음';
      view.push([i,band,band==='도전'?schoolCutoffDistance(rows):null]);
    }
    const priority=['적정','안정','도전','판정 자료 없음'];
    data.views[field+'|'+track]=view.sort((a,b)=>priority.indexOf(a[1])-priority.indexOf(b[1])||(a[1]==='도전'?(a[2]??Infinity)-(b[2]??Infinity):0)||data.schools[a[0]].school.localeCompare(data.schools[b[0]].school,'ko'));
  }
  return data;
}
