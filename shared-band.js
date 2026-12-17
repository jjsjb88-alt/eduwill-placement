// Compare only released cohorts for the current guide's exact selection unit.
export function sharedBand(state,track,bands){
  if(state.status!=='offered'||state.entries.length!==1)return null;
  const entry=state.entries[0],group=entry.group||entry.pool?.replace(/ 공동 \d+명$/,'');
  if(!group||entry.individual)return null;
  const cohort=bands?.find(([slug,campus,t,label,names])=>slug===state.guideSlug&&
    (!campus||campus===state.currentCampus)&&track===t&&label===group&&names.includes(entry.unit));
  const quota=entry.pool&&entry.limit?[entry.pool,entry.limit].join(' · '):'';
  return {group,quota,subjects:cohort?.[5],failed:bands==null};
}

export function showSharedBand(el,comparison,metrics,englishOnly){
  const {group,quota,subjects,failed}=comparison;
  const box=el('section',null,'sharedBand');
  box.append(el('h3',group+' · 공동선발 참고'));
  if(quota)box.append(el('strong',quota));
  if(!subjects){
    box.append(el('p',failed?'공동선발 비교 자료를 불러오지 못했습니다. 다시 조회해 주세요.':
      '이 범위로 함께 선발한 해의 합격 자료가 충분하지 않습니다. 학과별 판정만 참고하세요.'));
    return box;
  }
  box.append(el('p','공동선발 연도의 합격자 모의고사 백분위 중간 50%입니다. 학과 판정에는 합산하지 않습니다.'));
  for(const [subject,count,units,years,low,high] of subjects){
    if(englishOnly&&subject==='수학')continue;
    const raw=metrics?.[subject==='영어'?0:1],score=Number(raw);
    const line=el('div'),span=el('strong',subject+' '+low.toFixed(1)+'–'+high.toFixed(1));
    line.append(span);
    if(raw!=null&&String(raw).trim()&&Number.isFinite(score)&&score>=0&&score<=100){
      const side=score<low?'하한 미만':score>high?'상한 초과':'구간 안';
      line.append(el('span','학생 '+score.toFixed(1)+' · '+side));
    }else line.append(el('span','학생 백분위 없음'));
    line.append(el('small',years.join('·')+'학년도 · '+units+'개 모집단위 · '+count+'건'+(count<10?' · 소표본':'')));
    box.append(line);
  }
  box.append(el('small','소속 학과와 모집인원은 해마다 달라질 수 있습니다. 이 구간은 상담용 참고치입니다.'));
  return box;
}
