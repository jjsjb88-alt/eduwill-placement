// Read-only evidence for a prepared department row. Keep the stored verdict and rank independent.
export const signalGuide=[
  ['도전 추천','서로 다른 두 달 이상 적정 하한에 도달'],
  ['고점 가능성','상위 3회 평균을 반영하면 적정 하한에 도달'],
  ['최근 상승세','월별 성적이 두 번 연속 올라 하한에 가까워지거나 도달'],
  ['상향 도전','세 달과 고점을 모두 비교했으나 위 조건에 해당하지 않음']
];

function recent(months){
  const byMonth=new Map();
  for(const {month,value,exams} of months||[]){
    if(!Number.isFinite(value))continue;
    const tests=new Map();
    for(const [date,type,score] of exams||[]){
      if(date&&type&&Number.isFinite(score))tests.set(date+'|'+type,score);
    }
    if(tests.size)byMonth.set(month,{value,tests});
  }
  return byMonth;
}

function median(values){
  const sorted=values.slice().sort((a,b)=>a-b),i=Math.floor(sorted.length/2);
  return sorted.length%2?sorted[i]:(sorted[i-1]+sorted[i])/2;
}

export function challengeSignals(row,report){
  if(!row.admission?.eligible||row[4]!=='도전')return null;
  const points=row[8],share=row[15],exam=row.admission.exam;
  if(!points?.length||!points.every(p=>Number.isFinite(p.low)))return null;
  const single=points.length===1&&['영어','수학'].includes(points[0].subject)?points[0].subject:null;
  const weighted=!single&&points.length===1&&Number.isFinite(share)&&share>0&&share<100;
  const english=points.find(p=>p.subject==='영어'),math=points.find(p=>p.subject==='수학');
  const separate=points.length===2&&english&&math;
  if(!single&&!weighted&&!separate)return null;
  if(exam&&(single||'영어·수학')!==exam)return null;

  const first=recent(report.basis?.[single||'영어']);
  const second=single?null:recent(report.basis?.수학);
  const low=points[0].low;
  const gap=(a,b)=>single?a-low:weighted?(a*share+b*(100-share))/100-low:Math.min(a-english.low,b-math.low);
  const months=[];
  for(const month of [...first.keys()].sort().slice(-3)){
    const a=first.get(month),b=second?.get(month),gaps=[];
    for(const [id,value] of a.tests){
      if(single||b?.tests.has(id))gaps.push(gap(value,b?.tests.get(id)));
    }
    if(!gaps.length)continue;
    months.push({month,margin:single?a.value-low:median(gaps),reached:gaps.some(g=>g>=0)});
  }

  const peaks=report.subjectPeaks;
  const refs=points.map(p=>({subject:p.subject,low:p.low,value:weighted?p.reference:peaks?.[p.subject]??p.reference}));
  const known=refs.every(p=>Number.isFinite(p.value));
  const hits=months.filter(m=>m.reached).length;
  const rising=months.length===3&&months[0].margin<0&&months[0].margin<months[1].margin&&months[1].margin<months[2].margin;
  const flags=[hits>=2,known&&refs.every(p=>p.value>=p.low),rising];
  flags.push(months.length===3&&known&&!flags.some(Boolean));
  const labels=signalGuide.filter((_,i)=>flags[i]).map(([label])=>label);
  return {labels,hits,months,refs,single,weighted};
}
