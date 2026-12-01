import {normalizeTrack,schoolIdentity,normalizeCampus,campusList} from './admission-identity.js?v=20261201-integrity-1';

// A precomputed link is evidence to check, not permission to pool unrelated cohorts.
export function assessHistoricalLink({school,campus,track,subject,ids,registry,range}){
  const issues=[],sources=[],seen=new Set(),target=schoolIdentity(school);
  const targetCampus=normalizeCampus(campus||target.campus);
  if(!Array.isArray(ids)||!ids.length)issues.push('연결된 합격 기록이 없습니다.');
  for(const id of Array.isArray(ids)?ids:[]){
    if(!Number.isInteger(id)||id<0||id>=registry.length){issues.push('원장 연결 번호가 유효하지 않습니다.');continue;}
    if(seen.has(id)){issues.push('같은 원장 기록이 중복 연결되어 있습니다.');continue;}
    seen.add(id);
    const row=registry[id],source=schoolIdentity(row[0]),data=row[3]?.[subject];
    const years=data&&typeof data.years==='object'&&data.years?data.years:{};
    sources.push({school:source.school,campus:source.campus,track:row[1],department:row[2],subject,n:data?.n,years});
    if(source.school!==target.school)issues.push('다른 대학의 기록이 연결되어 있습니다.');
    if(normalizeTrack(row[1])!==normalizeTrack(track))issues.push('다른 전형의 기록이 연결되어 있습니다.');
    if(targetCampus&&source.campus!==targetCampus)issues.push(source.campus?'대상과 다른 캠퍼스의 기록이 연결되어 있습니다.':'출처 캠퍼스가 없어 연결을 확인해야 합니다.');
    if(!data||!Number.isInteger(data.n)||data.n<0||Object.values(years).some(n=>!Number.isInteger(n)||n<0)||Object.values(years).reduce((sum,n)=>sum+n,0)!==data?.n)issues.push('과목별 표본 건수를 확인해야 합니다.');
  }
  if(!targetCampus&&campusList(sources.map(s=>s.campus)).length>1)issues.push('여러 캠퍼스의 기록이 섞여 있습니다.');
  if(!Array.isArray(range)||range.length!==2||!range.every(n=>Number.isFinite(n)&&n>=0&&n<=100)||range[0]>range[1])issues.push('합격자 비교 구간이 유효하지 않습니다.');
  return {usable:!issues.length,issues:[...new Set(issues)],sources,count:sources.reduce((n,s)=>n+(Number.isInteger(s.n)?s.n:0),0)};
}
