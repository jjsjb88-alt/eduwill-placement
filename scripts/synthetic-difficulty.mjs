// Hand-selected display fixtures only. These are not calibrated real values or
// evidence of the model's accuracy. Every consuming view must show synthetic.
const axes=['vocabulary','grammar','reading','inference','deep-inference','advanced-vocabulary'];
const base={schema:'placement-difficulty-v1',subject:'영어',method:'rasch-1pl',bankId:'synthetic-bank-display-only-v1',axisVersion:'synthetic-six-v1',validation:{status:'synthetic',reference:'합성 화면 검수 · 실측 난도 모델 아님'}};
const profile=(school,campus,field,b)=>({school,campus,field,years:[2024,2025,2026],papers:3,source:'합성 시험지 · 표시 동작 검수용',axes:axes.map((id,i)=>({id,scaleId:'synthetic-'+id,n:30,targets:{50:b[i],70:b[i]+Math.log(7/3),80:b[i]+Math.log(4)}}))});
export function syntheticBank(){
  return {...structuredClone(base),schools:[
    profile('국민대학교','서울','인문',[.1,-1,-.5,.7,1.2,.5]),
    profile('경기대학교','수원','인문',[-1.2,-1.2,-1.5,-.7,-.5,-1]),
    profile('가천대학교','메디컬','인문',[-.6,-.9,-.4,.1,.6,-.2]),
    profile('한양대학교','서울','인문',[.8,.9,1,1.2,1.5,1.4]),
    profile('한양대학교','ERICA','인문',[.2,.3,.5,.6,.7,.8])
  ]};
}
export function syntheticStudent(strong=true){
  const values=strong?[.8,1.1,.6,.2,.1,.9]:[-.8,-1.8,-.5,-1.2,-.7,-.9];
  return {...structuredClone(base),period:{from:'2026-09-01',to:'2026-11-30'},intervalMethod:'conditional-posterior-95',axes:axes.map((id,i)=>({id,scaleId:'synthetic-'+id,n:strong?45:i===3?9:35,status:!strong&&i===3?'insufficient':'estimated',theta:values[i],interval:[values[i]-.6,values[i]+.6]}))};
}
