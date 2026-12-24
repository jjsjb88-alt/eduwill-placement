import {guideInventory,examRouteEntry} from './guide-inventory.js?v=20261217-pools';
import {seatLookup} from './quotas/counseling-seats.js?v=20261217-pools';
import {currentName} from './quotas/trend.js?v=20261201-integrity-1';
import {writtenExam} from './written-subjects.js?v=20261224-exam';
import {unitIdentity,normalizeCampus,normalizeTrack,normalizeUnit,schoolIdentity} from './admission-identity.js?v=20261208-department-links';

export const GUIDE_SCHOOLS=new Map([
  ['한성대학교',{slug:'hansung',campuses:['서울']}],
  ['상명대학교',{slug:'smu-seoul',campuses:['서울','천안'],campusSlugs:{천안:'smu-cheonan'}}],
  ['성균관대학교',{slug:'skku',campuses:['인문사회과학','자연과학']}],
  ['덕성여자대학교',{slug:'duksung',campuses:['서울']}],
  ['명지대학교',{slug:'myongji',campuses:['서울','용인']}],
  ['삼육대학교',{slug:'syu',campuses:['서울']}],
  ['서울과학기술대학교',{slug:'seoultech',campuses:['서울']}],
  ['한국외국어대학교',{slug:'hufs',campuses:['서울','글로벌']}],
  ['서울여자대학교',{slug:'swu',campuses:['서울']}],
  ["중앙대학교",{"slug":"cau","campuses":["서울","다빈치"]}],
  ["한국공학대학교",{"slug":"tuk","campuses":["시흥"]}],
  ["동국대학교",{"slug":"dgu","campuses":["서울","바이오메디"]}],
  ['한양대학교',{slug:'hanyang',campuses:['서울']}],['서강대학교',{slug:'sogang',campuses:['서울']}],
  ['고려대학교',{slug:'kor',campuses:['서울']}],['아주대학교',{slug:'aju',campuses:['수원']}],
  ['세종대학교',{slug:'sejong',campuses:['서울']}],['경희대학교',{slug:'khu',campuses:['서울','국제']}],
  ['인하대학교',{slug:'inha',campuses:["인천"]}],
  ['홍익대학교',{slug:'hongik',campuses:["서울", "세종"]}],
  ['수원대학교',{slug:'suwon',campuses:["화성"]}],
  ['연세대학교',{slug:'yonsei',campuses:["서울"]}],
  ['숭실대학교',{slug:'ssu',campuses:['서울']}],
  ['동덕여자대학교',{slug:'ddu',campuses:['서울']}],
  ['광운대학교',{slug:'kw',campuses:['서울']}],['가톨릭대학교',{slug:'cuk',campuses:['성심','성의','성신']}],
  ['단국대학교',{slug:'dku',campuses:['죽전','천안'],campusSlugs:{천안:'dku-che'}}],['서울시립대학교',{slug:'uos',campuses:['서울']}],
  ['숙명여자대학교',{slug:'sookmyung',campuses:['서울']}],['건국대학교',{slug:'konkuk',campuses:['서울']}],
  ['경기대학교',{slug:'kyonggi',campuses:['서울','수원']}],['국민대학교',{slug:'kookmin',campuses:['서울']}],
  ['이화여자대학교',{slug:'ewha',campuses:['서울']}],['가천대학교',{slug:'gachon',campuses:['글로벌','메디컬']}],
  ['한국항공대학교',{slug:'kau',campuses:['고양']}]
]);
const guideSlugs=config=>config?[config.slug,...Object.values(config.campusSlugs??{})]:[];
function simpleLookup(guide,slug){
  const units=new Map(guide.rows.map(r=>[normalizeUnit(r[0]),r]));
  return (name,track,campus)=>{
    const column=guide.headers.indexOf(normalizeTrack(track))+1;
    if(!column)return [{status:'unknown',label:'전형 확인 필요'}];
    const clean=name.replace(/[*★Ⓜ❖]+$/u,''), target=slug==='gachon'?currentName(clean):clean;
    const parent=slug==='kau'?Object.entries(guide.majors||{}).find(([,majors])=>majors.some(n=>normalizeUnit(n)===normalizeUnit(target)))?.[0]:null;
    const row=units.get(normalizeUnit(parent||target));
    if(!row)return [{status:'unknown',label:'모집단위 확인 필요'}];
    const place=slug==='gachon'?(row[0].includes('Ⓜ')?'메디컬':'글로벌'):'고양';
    if(campus&&normalizeCampus(campus)!==place)return [{status:'unknown',label:'캠퍼스 확인 필요'}];
    const seats=row[column],shared=!!guide.majors?.[row[0]];
    return [{unit:row[0].replace(/[*★Ⓜ❖]+$/u,''),campus:place,seats,group:shared?row[0]:undefined,
      match:target===clean?'exact':'verified',status:Number.isFinite(seats)&&seats>0?'offered':'not_offered',
      label:seats==null||seats===0?'미선발':shared?'공동 모집':''}];
  };
}
// 일반·학사 2027 모집요강의 필답 과목표. 공식 모집표의 모집단위명으로만 조회한다.
// 전체 전형 점수에는 대학에 따라 서류, 전적대 성적, 면접 등이 따로 반영된다.
function naturalEnglishUnit(slug,row){
  const name=row[0].replace(/[*★Ⓜ❖]+$/u,'');
  switch(slug){
    case 'gachon': return ['응용통계학과','도시계획학전공','조경학전공','식품생명공학과','식품영양학과','간호학과','치위생학과','물리치료학과','방사선학과'].includes(name);
    case 'sookmyung': return ['생명시스템학부','인공지능공학부','컴퓨터과학전공','데이터사이언스전공','의류학과','식품영양학과'].includes(name);
    case 'kookmin': return ['산림기후환경학과','식품영양학과'].includes(name);
    case 'kw': return ['건축학과(5년제)','스포츠융합과학과'].includes(name);
    case 'cau': return name==='간호학과';
    case 'cuk': return name==='간호학과';
    case 'uos': return name==='조경학과';
    case 'ssu': return name==='건축학부 실내건축전공';
    case 'ewha': return (row[1]==='신산업융합대학'&&row[2]==='자연')||row[1]==='간호대학';
    case 'suwon': return row[1]==='자연';
    case 'swu': return row[1]==='자연';
    case 'ddu': return row[1]==='자연'&&row[3]==='영어필답';
    case 'kau': return name==='자유전공학부(이학/사회적성)';
    default: return false;
  }
}
export function createAdmissionCatalog(guides=new Map(),errors=new Set()){
  const lookups=new Map(),englishUnits=new Map(),inventory=new Map(),exams=new Map();
  for(const [school,config] of GUIDE_SCHOOLS)for(const slug of guideSlugs(config)){
    const guide=guides instanceof Map?guides.get(slug):guides[slug];
    if(!guide)continue;
    lookups.set(slug,['gachon','kau'].includes(slug)?simpleLookup(guide,slug):seatLookup(guide,slug));
    const recorded=inventory.get(school)||{units:[],majors:{}};
    const units=guideInventory(guide,slug,config,row=>naturalEnglishUnit(slug,row));
    for(const u of units){
      const exam=writtenExam(u);
      if(exam)exams.set(unitIdentity(school,u.campus,u.track,u.name),exam);
    }
    recorded.units.push(...units);
    Object.assign(recorded.majors,guide.majors);
    inventory.set(school,recorded);
    englishUnits.set(slug,new Set(guide.rows.filter(row=>naturalEnglishUnit(slug,row)).map(row=>normalizeUnit(row[0]))));
  }
  return {
    errors:[...errors],inventory,exams,
    publishedGuides(school){
      return guideSlugs(GUIDE_SCHOOLS.get(school)).flatMap(slug=>{
        const guide=guides instanceof Map?guides.get(slug):guides[slug];
        return guide?[guide]:[];
      });
    },
    resolve(school,name,track,campus=''){
      const parsed=schoolIdentity(school),config=GUIDE_SCHOOLS.get(parsed.school),place=normalizeCampus(campus||parsed.campus,parsed.school);
      if(!config)return {status:'unverified',label:'올해 모집 확인 전',entries:[]};
      if(parsed.school==='동국대학교'&&place==='WISE')return {status:'unverified',label:'WISE 올해 확정 모집 확인 전',entries:[]};
      if(parsed.school==='한양대학교'&&place==='ERICA')return {status:'unverified',label:'ERICA 올해 확정 모집 확인 전',entries:[]};
      if(parsed.school==='상명대학교'&&!place)return {status:'unknown',label:'서울·천안 캠퍼스 확인 필요',entries:[]};
      if(place&&!config.campuses.includes(place))return {status:'unknown',label:'해당 캠퍼스 모집 확인 필요',entries:[]};
      const slug=config.campusSlugs?.[place]??config.slug;
      const lookup=lookups.get(slug);
      if(!lookup)return {status:'unavailable',label:'모집표를 불러오지 못함',entries:[],slug};
      if(!place&&['dku','yonsei'].includes(config.slug))return {status:'unknown',label:'과거 기록의 캠퍼스 확인 필요',entries:[]};
      const normalized=normalizeTrack(track);
      if(!['일반','학사'].includes(normalized))return {status:'unknown',label:'해당 전형 모집 확인 필요',entries:[]};
      const lane=slug==='tuk'&&normalized==='일반'?/_(영어|수학|면접|포트폴리오)$/u.exec(name):null;
      const query=lane?name.slice(0,-lane[0].length):name;
      const entries=(lookup(query,normalized,place)||[]).map(entry=>{
        if(!lane||entry.status!=='offered')return entry;
        const label=lane[1]==='면접'?'포트폴리오':lane[1];
        const route=entry.routes?.find(item=>item.label===label);
        return route?examRouteEntry(entry,route):{...entry,seats:null,label:label+' 미선발',status:'not_offered'};
      });
      const placement=lookup.describe?.(name,normalized,place);
      const clean=entries.map(entry=>{
        const status=entry.status||(/미선발/u.test(entry.label||'')?'not_offered':/재직자만/u.test(entry.label||'')?'restricted':'unknown');
        const naturalEnglish=status==='offered'&&(entry.naturalEnglish??englishUnits.get(slug).has(normalizeUnit(entry.unit||name)));
        return {...entry,status,naturalEnglish,unit:entry.unit||name,target:placement?.name&&!placement.name.includes(' · ')?placement.name:entry.unit||name,
          campus:normalizeCampus(entry.campus||placement?.campus||place||(config.campuses.length===1?config.campuses[0]:'')),
          label:entry.label||'',match:entry.match||'verified'};
      });
      if(!clean.length)return {status:'unknown',label:'모집단위 확인 필요',entries:[],slug};
      return {status:clean.some(e=>e.status==='offered')?'offered':clean.every(e=>['not_offered','restricted'].includes(e.status))?'not_offered':'unknown',
        label:clean.find(e=>e.status==='unknown'&&e.label)?.label||'2027 모집표',entries:clean,placement,slug};
    }
  };
}

const cache=new Map();
export async function loadAdmissionCatalog(schools,{fetchGuide,refresh=false,includeAll=false}={}){
  const slugs=includeAll?[...GUIDE_SCHOOLS.values()].flatMap(guideSlugs):
    [...new Set(schools.flatMap(s=>guideSlugs(GUIDE_SCHOOLS.get(schoolIdentity(s.school).school))))];
  const guides=new Map(),errors=new Set();
  await Promise.all(slugs.map(async slug=>{
    try{
      if(refresh)cache.delete(slug);
      let guide=fetchGuide?null:cache.get(slug);
      if(!guide){
        if(fetchGuide)guide=await fetchGuide(slug);
        else{
          const response=await fetch(new URL('./quotas/'+slug+'-2027.json',import.meta.url),{cache:'no-cache',signal:AbortSignal.timeout(12000)});
          if(!response.ok)throw Error('모집표 로딩 실패');
          guide=await response.json();
        }
        if(!Array.isArray(guide.rows)||!Array.isArray(guide.headers))throw Error('모집표 형식 오류');
        if(!fetchGuide)cache.set(slug,guide);
      }
      guides.set(slug,guide);
    }catch{errors.add(slug);}
  }));
  return createAdmissionCatalog(guides,errors);
}
