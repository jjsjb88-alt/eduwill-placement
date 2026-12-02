import {seatLookup} from './quotas/counseling-seats.js?v=20261202-all-guides';
import {currentName} from './quotas/trend.js?v=20261201-integrity-1';
import {normalizeCampus,normalizeTrack,normalizeUnit,schoolIdentity} from './admission-identity.js?v=20261201-integrity-1';

export const GUIDE_SCHOOLS=new Map([
  ['인하대학교',{slug:'inha',campuses:["인천"]}],
  ['홍익대학교',{slug:'hongik',campuses:["서울", "세종"]}],
  ['수원대학교',{slug:'suwon',campuses:["화성"]}],
  ['연세대학교',{slug:'yonsei',campuses:["서울"]}],
  ['숭실대학교',{slug:'ssu',campuses:['서울']}],
  ['동덕여자대학교',{slug:'ddu',campuses:['서울']}],
  ['광운대학교',{slug:'kw',campuses:['서울']}],['가톨릭대학교',{slug:'cuk',campuses:['성심','성의','성신']}],
  ['단국대학교',{slug:'dku',campuses:['죽전']}],['서울시립대학교',{slug:'uos',campuses:['서울']}],
  ['숙명여자대학교',{slug:'sookmyung',campuses:['서울']}],['건국대학교',{slug:'konkuk',campuses:['서울']}],
  ['경기대학교',{slug:'kyonggi',campuses:['서울','수원']}],['국민대학교',{slug:'kookmin',campuses:['서울']}],
  ['이화여자대학교',{slug:'ewha',campuses:['서울']}],['가천대학교',{slug:'gachon',campuses:['글로벌','메디컬']}],
  ['한국항공대학교',{slug:'kau',campuses:['고양']}]
]);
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
export function createAdmissionCatalog(guides=new Map(),errors=new Set()){
  const lookups=new Map();
  for(const {slug} of GUIDE_SCHOOLS.values()){
    const guide=guides instanceof Map?guides.get(slug):guides[slug];
    if(guide)lookups.set(slug,['gachon','kau'].includes(slug)?simpleLookup(guide,slug):seatLookup(guide,slug));
  }
  return {
    errors:[...errors],
    resolve(school,name,track,campus=''){
      const parsed=schoolIdentity(school),config=GUIDE_SCHOOLS.get(parsed.school),place=normalizeCampus(campus||parsed.campus);
      if(!config)return {status:'unverified',label:'올해 모집 확인 전',entries:[]};
      if(place&&!config.campuses.includes(place))return {status:'unknown',label:'해당 캠퍼스 모집 확인 필요',entries:[]};
      const lookup=lookups.get(config.slug);
      if(!lookup)return {status:'unavailable',label:'모집표를 불러오지 못함',entries:[],slug:config.slug};
      if(!place&&['dku','yonsei'].includes(config.slug))return {status:'unknown',label:'과거 기록의 캠퍼스 확인 필요',entries:[]};
      const normalized=normalizeTrack(track);
      if(!['일반','학사'].includes(normalized))return {status:'unknown',label:'해당 전형 모집 확인 필요',entries:[]};
      const entries=lookup(name,normalized,place)||[];
      const placement=lookup.describe?.(name,normalized,place);
      const clean=entries.map(entry=>{
        const status=entry.status||(/미선발/u.test(entry.label||'')?'not_offered':/재직자만/u.test(entry.label||'')?'restricted':'unknown');
        return {...entry,status,unit:entry.unit||name,target:placement?.name&&!placement.name.includes(' · ')?placement.name:entry.unit||name,
          campus:normalizeCampus(entry.campus||placement?.campus||place||(config.campuses.length===1?config.campuses[0]:'')),
          label:entry.label||'',match:entry.match||'verified'};
      });
      if(!clean.length)return {status:'unknown',label:'모집단위 확인 필요',entries:[],slug:config.slug};
      return {status:clean.some(e=>e.status==='offered')?'offered':clean.every(e=>['not_offered','restricted'].includes(e.status))?'not_offered':'unknown',
        label:clean.find(e=>e.status==='unknown'&&e.label)?.label||'2027 모집표',entries:clean,placement,slug:config.slug};
    }
  };
}

const cache=new Map();
export async function loadAdmissionCatalog(schools,{fetchGuide,refresh=false}={}){
  const slugs=[...new Set(schools.map(s=>GUIDE_SCHOOLS.get(schoolIdentity(s.school).school)?.slug).filter(Boolean))];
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
