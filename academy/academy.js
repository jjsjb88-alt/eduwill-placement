(()=>{var Tw=Object.create;var Nf=Object.defineProperty;var bw=Object.getOwnPropertyDescriptor;var Aw=Object.getOwnPropertyNames;var Sw=Object.getPrototypeOf,Rw=Object.prototype.hasOwnProperty;var ao=(n,e)=>()=>(e||n((e={exports:{}}).exports,e),e.exports);var kw=(n,e,t,r)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of Aw(e))!Rw.call(n,i)&&i!==t&&Nf(n,i,{get:()=>e[i],enumerable:!(r=bw(e,i))||r.enumerable});return n};var Tn=(n,e,t)=>(t=n!=null?Tw(Sw(n)):{},kw(e||!n||!n.__esModule?Nf(t,"default",{value:n,enumerable:!0}):t,n));var Io=ao((vp,wo)=>{"use strict";(function(n){let e=["4\uB144\uC81C \uC7AC\uD559\xB7\uC218\uB8CC","4\uB144\uC81C \uC878\uC5C5(\uC608\uC815)","\uC804\uBB38\uB300 \uC7AC\uD559","\uC804\uBB38\uB300 \uC878\uC5C5(\uC608\uC815)","\uD559\uC810\uC740\uD589\uC81C","\uD574\uC678 \uB300\uD559"],t=["\uC0C1\uB2F4 \uC911","\uB4F1\uB85D \uC608\uC815","\uBCF4\uB958","\uBBF8\uB4F1\uB85D"],r={school:"\uC804\uC801\uB300",major:"\uC804\uC801\uB300 \uD559\uACFC",path:"\uD559\uB825",gpa:"\uD3C9\uC810",toeic:"\uD1A0\uC775",english:"\uC218\uB2A5 \uC601\uC5B4",math:"\uC218\uB2A5 \uC218\uD559",other:"\uAE30\uD0C0 \uBCA0\uC774\uC2A4",started:"\uC218\uAC15 \uC2DC\uC791\uC6D4"},i=S=>String(S??"").normalize("NFKC"),s=S=>String(S??"").normalize("NFC").trim().replace(/\s+/g," "),a=(S,R)=>F=>{let G=s(F);if(G.length>S)throw Error(R+"\uC740 "+S+"\uC790\uAE4C\uC9C0 \uC801\uC744 \uC218 \uC788\uC2B5\uB2C8\uB2E4.");if(/(^|\D)0\d{1,2}[\s.)\-]*\d{3,4}[\s.\-]*\d{4}(?!\d)|\d{9}/.test(i(G)))throw Error(R+" \uCE78\uC5D0 \uC804\uD654\uBC88\uD638\uAC00 \uC11E\uC5EC \uC788\uC2B5\uB2C8\uB2E4.");return G},c=(S,R)=>F=>{let G=i(F).replace(/[\s,]|점|등급/g,"");if(!G)return"";let B=Number(G);if(!Number.isInteger(B)||!S(B))throw Error(R);return B},u=S=>{let R=i(S).trim();if(!R)return"";if(!/^20\d\d-(0[1-9]|1[0-2])$/.test(R))throw Error("\uC218\uAC15 \uC2DC\uC791\uC6D4\uC740 2026-03\uCC98\uB7FC \uC801\uC5B4 \uC8FC\uC138\uC694.");return R},l={school:a(80,"\uC804\uC801\uB300"),major:a(80,"\uC804\uC801\uB300 \uD559\uACFC"),other:a(200,"\uAE30\uD0C0 \uBCA0\uC774\uC2A4"),path:S=>{let R=s(S);if(R&&!e.includes(R))throw Error("\uD559\uB825\uC744 \uBAA9\uB85D\uC5D0\uC11C \uACE8\uB77C \uC8FC\uC138\uC694.");return R},gpa:S=>{let R=i(S).replace(/\s/g,"");if(!R)return"";let[,F,,G]=/^(\d{1,3}(\.\d{1,2})?)(?:\/(4\.5|4\.3|4\.0|4|100))?$/.exec(R)||[];if(!F||Number(F)>Number(G||4.5))throw Error("\uD3C9\uC810\uC740 3.8/4.5\uCC98\uB7FC \uC801\uC5B4 \uC8FC\uC138\uC694. 100\uC810 \uB9CC\uC810\uC774\uBA74 92/100\uCC98\uB7FC \uB9CC\uC810\uAE4C\uC9C0 \uC801\uC2B5\uB2C8\uB2E4.");return R},toeic:c(S=>S>=10&&S<=990&&S%5===0,"\uD1A0\uC775\uC740 10~990\uC810, 5\uC810 \uB2E8\uC704\uB85C \uC801\uC5B4 \uC8FC\uC138\uC694."),english:c(S=>S>=1&&S<=9,"\uC218\uB2A5 \uB4F1\uAE09\uC740 1~9\uB85C \uC801\uC5B4 \uC8FC\uC138\uC694."),math:c(S=>S>=1&&S<=9,"\uC218\uB2A5 \uB4F1\uAE09\uC740 1~9\uB85C \uC801\uC5B4 \uC8FC\uC138\uC694."),started:u},p=S=>Object.fromEntries(Object.keys(l).filter(R=>S?.[R]!==void 0).map(R=>[R,l[R](S[R])]));function y(S,R,F){let G=S?.base||{};return Object.entries(p(R)).filter(([B,Q])=>(G[B]??"")!==Q&&(!F||Q!==""&&(G[B]??"")===""))}function A(S,R,F){let G=y(S,R,F),B={...S.base};for(let[Q,ee]of G)ee===""?delete B[Q]:B[Q]=ee;return Object.keys(B).length?S.base=B:delete S.base,G.map(([Q])=>r[Q])}function b(S){let R=i(S).trim();if(/^\d\d\.1$/.test(R))return null;if(/^\d{5}(\.\d+)?$/.test(R))return new Date(Math.round((Number(R)-25569)*864e5)).toISOString().slice(0,7);let F=/^\D*(\d{4}|\d{2})\s*(?:[.\-\/]|년도?)\s*(\d{1,2})(?!\d)/.exec(R);return!F||+F[2]<1||+F[2]>12||F[1].length===2&&(+F[1]<15||+F[1]>39)?null:(F[1].length===2?"20"+F[1]:F[1])+"-"+F[2].padStart(2,"0")}function k(S){let R={},F=[],G=(Q,ee)=>{try{let J=l[Q](ee);J!==""&&(R[Q]=J)}catch{F.push(r[Q])}},B=Q=>/^(없음|무|x|-|0|미확인|모름|해당\s*없음)?$/i.test(i(Q).trim());for(let[Q,ee]of Object.entries(S||{}))if(!B(ee))if(Q==="started"){let J=b(ee);J?G("started",J):F.push(r.started)}else if(Q==="csat"){let J=i(ee),ae=Re=>new RegExp("(^|[^\uAC00-\uD7A3])"+Re+"\\s*[:\\-]?\\s*([1-9])(?!\\d)").exec(J),le=ae("\uC601(?:\uC5B4)?"),Ee=ae("\uC218(?:\uD559)?");le&&G("english",le[2]),Ee&&G("math",Ee[2]);let at=[le,Ee].reduce((Re,De)=>De?Re.replace(De[0],De[1]):Re,J);(!le&&!Ee||!(le&&Ee)&&/\d/.test(at))&&G("other",[S.other&&!B(S.other)?s(S.other):"","\uC218\uB2A5 "+s(ee)].filter(Boolean).join(" \xB7 "))}else if(Q==="path"){let J=s(ee),ae=e.find(le=>le===J)||(/중퇴|자퇴|제적|대학원|석사|박사/.test(J)?"":/학점\s*은행|학은제/.test(J)?"\uD559\uC810\uC740\uD589\uC81C":/전문|2년제|3년제/.test(J)?/졸|전문학사/.test(J)?"\uC804\uBB38\uB300 \uC878\uC5C5(\uC608\uC815)":"\uC804\uBB38\uB300 \uC7AC\uD559":/해외|외국/.test(J)?"\uD574\uC678 \uB300\uD559":/4년|대졸|학사|대학/.test(J)?/졸|학사/.test(J)?"4\uB144\uC81C \uC878\uC5C5(\uC608\uC815)":"4\uB144\uC81C \uC7AC\uD559\xB7\uC218\uB8CC":"");ae?G("path",ae):F.push(r.path)}else l[Q]&&!(Q==="other"&&R.other)&&G(Q,ee);return{info:R,bad:F}}let P=S=>[S?.english&&"\uC601\uC5B4 "+S.english,S?.math&&"\uC218\uD559 "+S.math].filter(Boolean).join(" \xB7 "),O=S=>S?[[S.school,S.major].filter(Boolean).join(" "),S.path,S.gpa&&"\uD3C9\uC810 "+S.gpa,S.toeic&&"\uD1A0\uC775 "+S.toeic,P(S)&&"\uC218\uB2A5 "+P(S),S.other].filter(Boolean).join(" \xB7 "):"",U=S=>!!S.hidden&&S.status!=="\uB4F1\uB85D"&&(S.events||[]).find(R=>R.category==="\uC228\uAE40"||R.category==="\uC218\uAC15\uBC18")?.category!=="\uC218\uAC15\uBC18",C=S=>S.status==="\uC0C1\uB2F4"?S.lead?.state||"\uC0C1\uB2F4 \uC911":"",N=S=>!U(S)&&S.status==="\uC0C1\uB2F4"&&C(S)!=="\uBBF8\uB4F1\uB85D",D=S=>S.status!=="\uC0C1\uB2F4"&&S.lead?.state||C(S)==="\uBBF8\uB4F1\uB85D"?"":S.lead?.next||"",V=S=>U(S)?"":D(S),v=(S,R)=>(V(S)||"9999").localeCompare(V(R)||"9999")||(R.created||"").localeCompare(S.created||"")||S.name.localeCompare(R.name,"ko"),g=(S,R)=>S.filter(F=>V(F)&&V(F)<=R).sort(v),f=(S,R)=>{let F=new Date(Date.parse(R+"T00:00:00Z")-5184e6).toISOString().slice(0,10);return S.filter(G=>!U(G)&&["\uC0C1\uB2F4 \uC911","\uB4F1\uB85D \uC608\uC815"].includes(C(G))&&!V(G)&&(G.created||"").slice(0,10)>=F).sort(v)},d=S=>Number(S.slice(5,7))+"/"+Number(S.slice(8));function _(S,R){let F=String(S||"").trim();if(F&&(!/^20\d\d-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(F)||F<R))throw Error("\uB2E4\uC74C \uC5F0\uB77D\uC77C\uC740 \uC624\uB298\uC774\uB098 \uADF8 \uB4A4\uB85C \uC815\uD574 \uC8FC\uC138\uC694.");return F}function w(S,R,F){let G={...R?{state:R}:{},...F&&R!=="\uBBF8\uB4F1\uB85D"?{next:F}:{}};Object.keys(G).length?S.lead=G:delete S.lead}function I(S,R,F){let G=String(R.note||"").normalize("NFC").trim(),B=D(S),Q=C(S);if(G.length>2e3)throw Error("\uC0C1\uB2F4 \uB0B4\uC6A9\uC740 2,000\uC790\uAE4C\uC9C0 \uC801\uC744 \uC218 \uC788\uC2B5\uB2C8\uB2E4.");if(R.state&&!t.includes(R.state))throw Error("\uC9C4\uD589 \uC0C1\uD0DC\uB97C \uD655\uC778\uD558\uC138\uC694.");let ee=R.next!==void 0?_(R.next,F):G&&B<=F?"":B,J=Q&&(R.state||(Q==="\uBBF8\uB4F1\uB85D"&&R.next?t[0]:Q));if(J==="\uBBF8\uB4F1\uB85D"&&R.next)throw Error("\uBBF8\uB4F1\uB85D\uC73C\uB85C \uB05D\uB0B4\uBA74 \uB2E4\uC74C \uC5F0\uB77D\uC77C\uC744 \uB458 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uB0A0\uC9DC\uB97C \uC9C0\uC6B0\uAC70\uB098 \uC9C4\uD589 \uC0C1\uD0DC\uB97C \uBCF4\uB958\uB85C \uACE0\uB974\uC138\uC694.");let ae=[G,J!==Q?Q+" \u2192 "+J:"",R.next!==void 0&&ee!==B?ee?"\uB2E4\uC74C \uC5F0\uB77D "+d(ee):"\uB2E4\uC74C \uC5F0\uB77D\uC77C \uC9C0\uC6C0":""].filter(Boolean);return ae.length&&w(S,J,ee),ae.join(" \xB7 ")}function E(S,R){let F=C(S);return!F||F===R?"":(w(S,R,D(S)),F+" \u2192 "+R)}let $=["\uBD84\uC6D0","\uD569\uACA9\uC5F0\uB3C4","\uC774\uB984","\uD3F0_\uB124\uC790\uB9AC","\uD1A0\uC775","\uC218\uB2A5","\uAE30\uD0C0","\uC218\uAC15\uAC1C\uC6D4","\uC2DC\uC791\uC6D4","\uC804\uC801\uB300","\uD559\uACFC","\uD569\uACA9\uC21C\uBC88","\uD569\uACA9\uB300\uD559","\uD569\uACA9\uD559\uACFC","\uD569\uACA9\uB300\uD559_\uC6D0\uBB38","\uCD9C\uCC98"],z=S=>S.base?.started||((S.events||[]).some(R=>R.category==="\uC2E0\uADDC\uC0C1\uB2F4")?(S.events.filter(R=>R.category==="\uC218\uAC15\uBC18"&&R.note!=="\uBBF8\uBC30\uC815").at(-1)?.day||"").slice(0,7):"");function ne(S,R,F){let G=z(S),B=[R+"-01",F.slice(0,7),S.status==="\uB4F1\uB85D"?"":(S.leave?.date||"").slice(0,7)].filter(Boolean).sort()[0];if(!G)return"";let Q=(+B.slice(0,4)-+G.slice(0,4))*12+ +B.slice(5)-+G.slice(5)+1;return Q>=1&&Q<=36?Q:""}let Z={\uAC74\uB300:"\uAC74\uAD6D\uB300",\uC678\uB300:"\uD55C\uAD6D\uC678\uB300",\uC2DC\uB9BD\uB300:"\uC11C\uC6B8\uC2DC\uB9BD\uB300",\uD56D\uACF5\uB300:"\uD55C\uAD6D\uD56D\uACF5\uB300",\uBC29\uD1B5\uB300:"\uD55C\uAD6D\uBC29\uC1A1\uD1B5\uC2E0\uB300",\uBC29\uC1A1\uB300:"\uD55C\uAD6D\uBC29\uC1A1\uD1B5\uC2E0\uB300",\uC2E0\uAD6C\uC804\uBB38\uB300:"\uC2E0\uAD6C\uB300",\uB3D9\uC591\uBBF8\uB798:"\uB3D9\uC591\uBBF8\uB798\uB300",\uC778\uD558\uACF5\uC804:"\uC778\uD558\uACF5\uC5C5\uC804\uBB38\uB300\uD559"},oe=/^(전문|사이버|지방|해외|외국|국립|사립|일반|여자|경찰|장신|감신|서울신)대$|([^항]공|[^동]의|체)대$/,H=/^(서울|글로벌|글로컬|국제|미래|천안|죽전|세종|안성|다빈치|용인|수원|원주|WISE|ERICA)$/i,ie={\uAE00:"\uAE00\uB85C\uBC8C",\uC640\uC774\uC988:"WISE",\uC5D0\uB9AC\uCE74:"ERICA"},W=S=>{let R=s(S).replace(/\s*캠(퍼스)?$/,"");return ie[R]||(/^(wise|erica)$/i.test(R)?R.toUpperCase():R)};function ye(S){let R=Z[S]||S;return!/^[가-힣A-Za-z]{2,}대$/.test(R)||oe.test(R)?R:R.replace(/(전문|폴리텍)대$/,"$1\uB300\uD559").replace(/여대$/,"\uC5EC\uC790\uB300").replace(/외대$/,"\uC678\uAD6D\uC5B4\uB300").replace(/과기대$/,"\uACFC\uD559\uAE30\uC220\uB300").replace(/교대$/,"\uAD50\uC721\uB300").replace(/예대$/,"\uC608\uC220\uB300").replace(/대$/,"\uB300\uD559\uAD50")}function me(S,R=""){let F=s(S).replace(/카톨릭/g,"\uAC00\uD1A8\uB9AD").replace(/\s*\([234]년제\)$/,"");if(/^(학은제|학점\s*은행)/.test(F))return"\uD559\uC810\uC740\uD589\uC81C";let G=/^(.+?대(?:학교)?)\s*\(?\s*([가-힣A-Za-z0-9]+?)(\s*캠(?:퍼스)?)?\s*\)?$/.exec(F),B=G&&(G[3]||H.test(W(G[2])))?W(G[2]):"",Q=W(R)||B;return ye(B?G[1]:F)+(Q?"("+Q+"\uCEA0\uD37C\uC2A4)":"")}function Te(S,R,F){let G=[];for(let B of[...S].sort((Q,ee)=>Q.branch.localeCompare(ee.branch,"ko")||Q.name.localeCompare(ee.name,"ko")||Q.id.localeCompare(ee.id))){let Q=B.base||{};(B.applications||[]).filter(J=>J.year===R&&["\uD569\uACA9","\uCD94\uAC00\uD569\uACA9"].includes(J.state)).reverse().map(J=>[me(J.school,J.campus),J.department||"\uBBF8\uD655\uC778",J.school+(J.campus?" "+J.campus:"")]).filter((J,ae,le)=>le.findIndex(Ee=>Ee[0]===J[0]&&Ee[1]===J[1])===ae).forEach(([J,ae,le],Ee)=>G.push([B.branch,R,B.name,B.tail||"",Q.toeic||"",P(Q),Q.other||"\uBBF8\uD655\uC778",ne(B,R,F),z(B)?+z(B).slice(5):"",Q.school?me(Q.school):Q.path==="\uD559\uC810\uC740\uD589\uC81C"?Q.path:"\uBBF8\uD655\uC778",Q.major||"\uBBF8\uD655\uC778",Ee+1,J,ae,le,"\uD559\uC0AC\uC6B4\uC601\uC2E4 "+F]))}return[$,...G]}let j=S=>'"'+String(S??"").replace(/^(\s*[=+@-])/,"'$1").replaceAll('"','""')+'"',x={PATHS:e,STATES:t,LABEL:r,clean:p,changes:y,apply:A,read:k,csat:P,summary:O,hidden:U,stateOf:C,nextOf:V,open:N,byNext:v,due:g,undated:f,nextDay:_,talk:I,turn:E,startOf:z,monthsOf:ne,official:me,results:Te,csv:S=>"\uFEFF"+S.map(R=>R.map(j).join(",")).join(`\r
`)};typeof wo=="object"&&wo.exports?wo.exports=x:n.ConsultPlan=x})(typeof globalThis=="object"?globalThis:vp)});var Wi=ao((Ep,Fr)=>{"use strict";(function(n){let e=typeof Fr=="object"&&Fr.exports?Io():n.ConsultPlan,t=d=>String(d||"").normalize("NFC").replace(/\s+/g,"").toLowerCase(),r=d=>t(d).replace(/^([가-힣]{2,})[^가-힣].*$/,"$1"),i=(d,_)=>"n:"+r(d)+":"+_,s=(d,_)=>!!d.tail&&d.tail===_.tail&&r(d.name)===r(_.name),a=d=>String(d??"").trim().normalize("NFC").replace(/\s+/g," "),c=d=>{let _=String(d??"").replace(/\D/g,"");return _.length>=4?_.slice(-4):""},u=d=>String(d).normalize("NFKC"),l=d=>(u(d).match(/\p{Nd}/gu)||[]).length,p=d=>d.replace(/\p{Nd}/gu,"*"),y=d=>[d.name,d.tail?"\uB05D "+d.tail:"\uB4B7\uC790\uB9AC \uC5C6\uC74C",d.status==="\uB4F1\uB85D"?d.classroom:d.status,e.hidden(d)?"\uC228\uAE34 \uD559\uC0DD":""].filter(Boolean).join(" \xB7 ");function A(d,_){d.id=_.id;let w=d.tail&&d.tail!==_.tail,I=d.placement&&!_.placement;_.placement&&(d.placement=""),d.adds=d.info?e.changes(_,d.info,!0):[];let E=[w?_.tail?"\uB4B7\uC790\uB9AC "+_.tail+" \u2192 "+d.tail:"\uB4B7\uC790\uB9AC \uB4F1\uB85D":"",I?"\uBC30\uCE58\uC0C1\uB2F4 \uC5F0\uACB0":"",d.adds.length?"\uC0C1\uB2F4 \uC815\uBCF4 \uCD94\uAC00":""].filter(Boolean);_.status!=="\uB4F1\uB85D"?(d.kind=_.status==="\uC0C1\uB2F4"?"enroll":"back",d.note=[e.hidden(_)?"\uC228\uAE34 \uD559\uC0DD":"",_.status+" \u2192 \uB4F1\uB85D",...E].filter(Boolean).join(" \xB7 ")):t(_.classroom)!==t(d.classroom)?(d.kind="move",d.note=[_.classroom+" \u2192 "+d.classroom,...E].join(" \xB7 ")):(d.kind=E.length?"update":"same",d.note=E.join(" \xB7 "))}function b(d,_,w=[]){let I=[],E=new Map,$=new Set(_.map(H=>H.placement).filter(Boolean));d.forEach((H,ie)=>{let W={row:ie+1,name:a(H.name),tail:c(H.tail),classroom:a(H.classroom),placement:H.placement||"",id:"",kind:"new",note:"",options:[]};I.push(W);let ye=H.info?e.read(H.info):null;ye&&Object.keys(ye.info).length&&(W.info=ye.info),ye?.bad.length&&(W.bad=ye.bad);let me=B=>{W.kind="skip",W.note=B};if(!W.name)return me("\uC774\uB984 \uC5C6\uC74C");if(!W.classroom)return me("\uBC18 \uC5C6\uC74C");if(l(W.name)>3||l(W.classroom)>6){for(let B of["name","classroom"])W[B]=p(W[B]);return me("\uC774\uB984\uC774\uB098 \uBC18 \uCE78\uC5D0 \uC804\uD654\uBC88\uD638\uAC00 \uC11E\uC5EC \uC788\uC74C")}if(H.odd)return me("\uC22B\uC790\uAC00 \uB458\uC774\uB77C \uBC88\uD638\uC640 \uBC18\uC744 \uAD6C\uBCC4\uD560 \uC218 \uC5C6\uC74C \xB7 \uC804\uD654\uBC88\uD638\uB97C \uBD99\uC5EC \uC4F0\uAC70\uB098 \uCE78\uC744 \uD0ED\uC73C\uB85C \uB098\uB220 \uC8FC\uC138\uC694");if((u(W.classroom).match(/\d{4,}/g)||[]).some(B=>!/^20\d\d$/.test(B))&&!_.some(B=>t(B.classroom)===t(W.classroom)))return W.classroom=p(W.classroom),me("\uBC18 \uC774\uB984\uC5D0 \uB124 \uC790\uB9AC \uC22B\uC790\uAC00 \uC788\uC74C \xB7 \uBC88\uD638 \uC77C\uBD80\uAC00 \uC11E\uC600\uB294\uC9C0 \uD655\uC778\uD558\uC138\uC694");let Te=t(W.name),j=E.get(Te+"|"+W.tail);if(j)return me(t(j.classroom)===t(W.classroom)?"\uBA85\uB2E8\uC5D0 \uB450 \uBC88 \uC788\uC74C":W.tail?"\uD55C \uD559\uC0DD\uC740 \uD55C \uBC18\uB9CC \uB4F1\uB85D\uB429\uB2C8\uB2E4("+j.row+"\uBC88\uC9F8 \uC904 "+j.classroom+")":"\uC774\uB984\uC774 \uAC19\uC740 \uC904\uC774 \uB610 \uC788\uC74C \xB7 \uB4B7\uC790\uB9AC\uB97C \uB123\uC5B4 \uAD6C\uBCC4\uD558\uC138\uC694");if(E.set(Te+"|"+W.tail,W),H.theirs&&(W.note="\uBCF4\uD638\uC790 \uBC88\uD638\uB85C \uC801\uD600 \uC788\uC5B4 \uB4B7\uC790\uB9AC\uB294 \uB123\uC9C0 \uC54A\uC74C"),!W.placement&&W.tail){let B=w.filter(Q=>t(Q.name)===Te&&Q.tail===W.tail);B.length===1&&!$.has(B[0].id)&&(W.placement=B[0].id)}let L=_.filter(B=>t(B.name)===Te),x=[_.find(B=>H.placement&&B.placement===H.placement),...L.filter(B=>W.tail&&B.tail===W.tail)].filter(Boolean),S=L.filter(B=>!W.tail||!B.tail),R=S.filter(B=>B.status==="\uB4F1\uB85D"&&t(B.classroom)===t(W.classroom)),F=!x.length&&W.tail?_.filter(B=>t(B.name)!==Te&&B.tail===W.tail&&B.status==="\uB4F1\uB85D"&&t(B.classroom)===t(W.classroom)):[];W.options=[...L,...F].map(B=>({id:B.id,label:y(B)}));let G=new Set(x).size===1?x[0]:!x.length&&R.length===1&&L.length===1?R[0]:null;G?(A(W,G),W.options=[]):L.length?(!x.length&&!S.length&&(W.apart=L.map(B=>B.id)),W.kind="ask",W.note=x.length||S.length?"\uC774\uB984\uC774 \uAC19\uC740 \uD559\uC0DD\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uAC19\uC740 \uD559\uC0DD\uC778\uC9C0 \uACE8\uB77C \uC8FC\uC138\uC694.":"\uC774\uB984\uC774 \uAC19\uACE0 \uB4B7\uC790\uB9AC\uAC00 \uB2E4\uB978 \uD559\uC0DD\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uBC88\uD638\uAC00 \uBC14\uB010 \uAC19\uC740 \uD559\uC0DD\uC778\uC9C0 \uACE8\uB77C \uC8FC\uC138\uC694."):F.length&&(W.kind="ask",W.note="\uAC19\uC740 \uBC18\uC5D0 \uB4B7\uC790\uB9AC\uAC00 \uAC19\uC740 \uD559\uC0DD\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC774\uB984\uC744 \uC798\uBABB \uC801\uC740 \uAC19\uC740 \uD559\uC0DD\uC778\uC9C0 \uACE8\uB77C \uC8FC\uC138\uC694.")});for(let H of I)H.kind==="new"&&!H.tail&&!H.placement&&I.some(ie=>ie!==H&&ie.kind!=="skip"&&t(ie.name)===t(H.name))&&Object.assign(H,{kind:"skip",note:"\uC774\uB984\uC774 \uAC19\uC740 \uC904\uC774 \uB610 \uC788\uC74C \xB7 \uB4B7\uC790\uB9AC\uB97C \uB123\uC5B4 \uAD6C\uBCC4\uD558\uC138\uC694",options:[]});let z=new Set;for(let H of I)if(H.id)if(z.has(H.id)){let ie=_.find(W=>W.id===H.id);delete H.adds,Object.assign(H,{id:"",kind:"ask",note:"\uC704\uC758 \uB2E4\uB978 \uC904\uC774 \uC774\uBBF8 \uC774 \uD559\uC0DD\uC785\uB2C8\uB2E4.",options:[{id:ie.id,label:y(ie)}]})}else z.add(H.id);for(let H of I)H.kind==="ask"&&H.apart?.every(ie=>z.has(ie))?Object.assign(H,{kind:"new",note:"\uC774\uB984\uC774 \uAC19\uC740 \uB2E4\uB978 \uD559\uC0DD \uC788\uC74C"}):delete H.apart;let ne=new Set(I.filter(H=>H.kind!=="skip").map(H=>t(H.classroom))),Z=new Set(I.map(H=>t(H.name))),oe=_.filter(H=>H.status==="\uB4F1\uB85D"&&ne.has(t(H.classroom))&&!z.has(H.id)&&!Z.has(t(H.name)));return{items:I,missing:oe}}function k(d,_,w){if(!_||_==="skip")return _?{...d,kind:"skip",note:"\uAC74\uB108\uB6F0\uAE30"}:d;let I={...d};return _==="new"?Object.assign(I,{kind:"new",id:"",fresh:!0,note:"\uC0C8 \uD559\uC0DD\uC73C\uB85C \uB4F1\uB85D"}):(A(I,w.find(E=>E.id===_)),I)}let P=["new","enroll","back","move","update"],O=d=>d.filter(_=>P.includes(_.kind)).map(({row:_,id:w,name:I,tail:E,classroom:$,placement:z,info:ne,fresh:Z,apart:oe})=>({row:_,...w?{id:w}:{},name:I,tail:E,classroom:$,...z?{placement:z}:{},...ne?{info:ne}:{},...w?{}:Z?{fresh:!0}:oe?{apart:oe}:{}})),U="(?:\\+?82[\\s.)-]*0?\\d{1,2}|0\\d{1,2}|1[016789])[\\s.)-]*\\d{3,4}[\\s.-]*\\d{4}|(?!(?:19|20)\\d{6}(?!\\d))\\d{4}[.-]?\\d{4}",C=new RegExp("^(?:"+U+"|\\d{4})$"),N=new RegExp("(^|\\D)(?:"+U+")(?!\\d)","g");function D(d,_){let w=new Map,I=[],E=[],$=[],z=_.map(ne=>({id:ne.id,name:t(ne.name),at:new RegExp([...t(ne.name)].map(Z=>Z.replace(/[.*+?^${}()|[\]\\\/]/,"\\$&")).join("\\s*"),"i")}));for(let ne of String(d||"").split(/\r?\n/).map(Z=>Z.trim()).filter(Boolean)){let Z=u(ne.replace(/[‐-―−ㅡ]/g,"-")).replace(/^\d{1,3}(?:[.)]\s*|\s+)(?=[^\d\s])/,""),oe=z.flatMap(ye=>{let me=ye.at.exec(Z);if(!me)return[];let Te=[Z.slice(0,me.index),Z.slice(me.index+me[0].length)].map(j=>j.replace(/^[\s,:;/|()=-]+|[\s,:;/|()]+$/g,"")).filter(Boolean);return Te.length===1&&C.test(Te[0])?[{...ye,tail:Te[0].replace(/\D/g,"").slice(-4)}]:[]}),H=Math.max(0,...oe.map(ye=>ye.name.length)),ie=oe.filter(ye=>ye.name.length===H);if(ie.length===1){w.set(ie[0].id,ie[0].tail);continue}let W=Z.replace(N,"$1 ").split(/[\s,]+/).filter(ye=>/[^\d+().:;/|=-]/.test(ye)).join("").replace(/\d{4,}$/,"");ie.length?E.push(W):!W||Z.replace(/\D/g,"").length<4||z.some(ye=>ye.name===t(W))?$.push(W||"(\uC774\uB984 \uC5C6\uC74C)"):I.push(W)}return{found:w,missing:I,ambiguous:E,invalid:$}}function V(d,_,w){let I=new Set(_.map($=>$.placement).filter(Boolean)),E={found:[],unsure:[],none:[]};for(let $ of d){let z=r($.name),ne=_.filter(oe=>oe.id!==$.id&&r(oe.name)===z),Z=w.filter(oe=>$.placement?oe.id===$.placement:r(oe.name)===z&&!I.has(oe.id)&&!ne.some(H=>H.tail&&H.tail===oe.tail));Z.some(oe=>oe.tail)?Z.length>1||ne.some(oe=>!$.placement&&!oe.tail&&!oe.placement||oe.status==="\uB4F1\uB85D"&&oe.classroom===$.classroom&&t(oe.name)===t($.name))?E.unsure.push($.name):E.found.push({id:$.id,name:$.name,tail:Z[0].tail}):E.none.push($.name)}return E}function v(d,_){let w=_.filter(e.hidden),I=_.filter($=>!e.hidden($)),E=($,z)=>$.some(ne=>ne.placement===z.id||s(ne,z));return d.filter($=>!$.erased&&!E(w,$)||E(I,$)||I.some(z=>!z.tail&&!z.placement&&r(z.name)===r($.name)))}function g(d){let _=w=>Number(/\d{2,4}/.exec(w)?.[0]||0)%100;return d.filter(w=>/재원|명단|명부/.test(w)&&!/퇴원|휴원|합격|상담|대기/.test(w)).sort((w,I)=>_(I)-_(w))[0]||d[0]}let f={norm:t,ownName:r,entryKey:i,samePerson:s,tailOf:c,plan:b,choose:k,toSave:O,describe:y,readTails:D,findTails:V,present:v,rosterSheet:g,DOING:P};typeof Fr=="object"&&Fr.exports?Fr.exports=f:n.RosterPlan=f})(Ep)});var Gy=ao((zy,$y)=>{var jy=(function(){var n=function(C,N){var D=236,V=17,v=C,g=t[N],f=null,d=0,_=null,w=[],I={},E=function(j,L){d=v*4+17,f=(function(x){for(var S=new Array(x),R=0;R<x;R+=1){S[R]=new Array(x);for(var F=0;F<x;F+=1)S[R][F]=null}return S})(d),$(0,0),$(d-7,0),$(0,d-7),Z(),ne(),H(j,L),v>=7&&oe(j),_==null&&(_=ye(v,g,w)),ie(_,L)},$=function(j,L){for(var x=-1;x<=7;x+=1)if(!(j+x<=-1||d<=j+x))for(var S=-1;S<=7;S+=1)L+S<=-1||d<=L+S||(0<=x&&x<=6&&(S==0||S==6)||0<=S&&S<=6&&(x==0||x==6)||2<=x&&x<=4&&2<=S&&S<=4?f[j+x][L+S]=!0:f[j+x][L+S]=!1)},z=function(){for(var j=0,L=0,x=0;x<8;x+=1){E(!0,x);var S=i.getLostPoint(I);(x==0||j>S)&&(j=S,L=x)}return L},ne=function(){for(var j=8;j<d-8;j+=1)f[j][6]==null&&(f[j][6]=j%2==0);for(var L=8;L<d-8;L+=1)f[6][L]==null&&(f[6][L]=L%2==0)},Z=function(){for(var j=i.getPatternPosition(v),L=0;L<j.length;L+=1)for(var x=0;x<j.length;x+=1){var S=j[L],R=j[x];if(f[S][R]==null)for(var F=-2;F<=2;F+=1)for(var G=-2;G<=2;G+=1)F==-2||F==2||G==-2||G==2||F==0&&G==0?f[S+F][R+G]=!0:f[S+F][R+G]=!1}},oe=function(j){for(var L=i.getBCHTypeNumber(v),x=0;x<18;x+=1){var S=!j&&(L>>x&1)==1;f[Math.floor(x/3)][x%3+d-8-3]=S}for(var x=0;x<18;x+=1){var S=!j&&(L>>x&1)==1;f[x%3+d-8-3][Math.floor(x/3)]=S}},H=function(j,L){for(var x=g<<3|L,S=i.getBCHTypeInfo(x),R=0;R<15;R+=1){var F=!j&&(S>>R&1)==1;R<6?f[R][8]=F:R<8?f[R+1][8]=F:f[d-15+R][8]=F}for(var R=0;R<15;R+=1){var F=!j&&(S>>R&1)==1;R<8?f[8][d-R-1]=F:R<9?f[8][15-R-1+1]=F:f[8][15-R-1]=F}f[d-8][8]=!j},ie=function(j,L){for(var x=-1,S=d-1,R=7,F=0,G=i.getMaskFunction(L),B=d-1;B>0;B-=2)for(B==6&&(B-=1);;){for(var Q=0;Q<2;Q+=1)if(f[S][B-Q]==null){var ee=!1;F<j.length&&(ee=(j[F]>>>R&1)==1);var J=G(S,B-Q);J&&(ee=!ee),f[S][B-Q]=ee,R-=1,R==-1&&(F+=1,R=7)}if(S+=x,S<0||d<=S){S-=x,x=-x;break}}},W=function(j,L){for(var x=0,S=0,R=0,F=new Array(L.length),G=new Array(L.length),B=0;B<L.length;B+=1){var Q=L[B].dataCount,ee=L[B].totalCount-Q;S=Math.max(S,Q),R=Math.max(R,ee),F[B]=new Array(Q);for(var J=0;J<F[B].length;J+=1)F[B][J]=255&j.getBuffer()[J+x];x+=Q;var ae=i.getErrorCorrectPolynomial(ee),le=a(F[B],ae.getLength()-1),Ee=le.mod(ae);G[B]=new Array(ae.getLength()-1);for(var J=0;J<G[B].length;J+=1){var at=J+Ee.getLength()-G[B].length;G[B][J]=at>=0?Ee.getAt(at):0}}for(var Re=0,J=0;J<L.length;J+=1)Re+=L[J].totalCount;for(var De=new Array(Re),Me=0,J=0;J<S;J+=1)for(var B=0;B<L.length;B+=1)J<F[B].length&&(De[Me]=F[B][J],Me+=1);for(var J=0;J<R;J+=1)for(var B=0;B<L.length;B+=1)J<G[B].length&&(De[Me]=G[B][J],Me+=1);return De},ye=function(j,L,x){for(var S=c.getRSBlocks(j,L),R=u(),F=0;F<x.length;F+=1){var G=x[F];R.put(G.getMode(),4),R.put(G.getLength(),i.getLengthInBits(G.getMode(),j)),G.write(R)}for(var B=0,F=0;F<S.length;F+=1)B+=S[F].dataCount;if(R.getLengthInBits()>B*8)throw"code length overflow. ("+R.getLengthInBits()+">"+B*8+")";for(R.getLengthInBits()+4<=B*8&&R.put(0,4);R.getLengthInBits()%8!=0;)R.putBit(!1);for(;!(R.getLengthInBits()>=B*8||(R.put(D,8),R.getLengthInBits()>=B*8));)R.put(V,8);return W(R,S)};I.addData=function(j,L){L=L||"Byte";var x=null;switch(L){case"Numeric":x=l(j);break;case"Alphanumeric":x=p(j);break;case"Byte":x=y(j);break;case"Kanji":x=A(j);break;default:throw"mode:"+L}w.push(x),_=null},I.isDark=function(j,L){if(j<0||d<=j||L<0||d<=L)throw j+","+L;return f[j][L]},I.getModuleCount=function(){return d},I.make=function(){if(v<1){for(var j=1;j<40;j++){for(var L=c.getRSBlocks(j,g),x=u(),S=0;S<w.length;S++){var R=w[S];x.put(R.getMode(),4),x.put(R.getLength(),i.getLengthInBits(R.getMode(),j)),R.write(x)}for(var F=0,S=0;S<L.length;S++)F+=L[S].dataCount;if(x.getLengthInBits()<=F*8)break}v=j}E(!1,z())},I.createTableTag=function(j,L){j=j||2,L=typeof L>"u"?j*4:L;var x="";x+='<table style="',x+=" border-width: 0px; border-style: none;",x+=" border-collapse: collapse;",x+=" padding: 0px; margin: "+L+"px;",x+='">',x+="<tbody>";for(var S=0;S<I.getModuleCount();S+=1){x+="<tr>";for(var R=0;R<I.getModuleCount();R+=1)x+='<td style="',x+=" border-width: 0px; border-style: none;",x+=" border-collapse: collapse;",x+=" padding: 0px; margin: 0px;",x+=" width: "+j+"px;",x+=" height: "+j+"px;",x+=" background-color: ",x+=I.isDark(S,R)?"#000000":"#ffffff",x+=";",x+='"/>';x+="</tr>"}return x+="</tbody>",x+="</table>",x},I.createSvgTag=function(j,L,x,S){var R={};typeof arguments[0]=="object"&&(R=arguments[0],j=R.cellSize,L=R.margin,x=R.alt,S=R.title),j=j||2,L=typeof L>"u"?j*4:L,x=typeof x=="string"?{text:x}:x||{},x.text=x.text||null,x.id=x.text?x.id||"qrcode-description":null,S=typeof S=="string"?{text:S}:S||{},S.text=S.text||null,S.id=S.text?S.id||"qrcode-title":null;var F=I.getModuleCount()*j+L*2,G,B,Q,ee,J="",ae;for(ae="l"+j+",0 0,"+j+" -"+j+",0 0,-"+j+"z ",J+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',J+=R.scalable?"":' width="'+F+'px" height="'+F+'px"',J+=' viewBox="0 0 '+F+" "+F+'" ',J+=' preserveAspectRatio="xMinYMin meet"',J+=S.text||x.text?' role="img" aria-labelledby="'+me([S.id,x.id].join(" ").trim())+'"':"",J+=">",J+=S.text?'<title id="'+me(S.id)+'">'+me(S.text)+"</title>":"",J+=x.text?'<description id="'+me(x.id)+'">'+me(x.text)+"</description>":"",J+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',J+='<path d="',Q=0;Q<I.getModuleCount();Q+=1)for(ee=Q*j+L,G=0;G<I.getModuleCount();G+=1)I.isDark(Q,G)&&(B=G*j+L,J+="M"+B+","+ee+ae);return J+='" stroke="transparent" fill="black"/>',J+="</svg>",J},I.createDataURL=function(j,L){j=j||2,L=typeof L>"u"?j*4:L;var x=I.getModuleCount()*j+L*2,S=L,R=x-L;return U(x,x,function(F,G){if(S<=F&&F<R&&S<=G&&G<R){var B=Math.floor((F-S)/j),Q=Math.floor((G-S)/j);return I.isDark(Q,B)?0:1}else return 1})},I.createImgTag=function(j,L,x){j=j||2,L=typeof L>"u"?j*4:L;var S=I.getModuleCount()*j+L*2,R="";return R+="<img",R+=' src="',R+=I.createDataURL(j,L),R+='"',R+=' width="',R+=S,R+='"',R+=' height="',R+=S,R+='"',x&&(R+=' alt="',R+=me(x),R+='"'),R+="/>",R};var me=function(j){for(var L="",x=0;x<j.length;x+=1){var S=j.charAt(x);switch(S){case"<":L+="&lt;";break;case">":L+="&gt;";break;case"&":L+="&amp;";break;case'"':L+="&quot;";break;default:L+=S;break}}return L},Te=function(j){var L=1;j=typeof j>"u"?L*2:j;var x=I.getModuleCount()*L+j*2,S=j,R=x-j,F,G,B,Q,ee,J={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},ae={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},le="";for(F=0;F<x;F+=2){for(B=Math.floor((F-S)/L),Q=Math.floor((F+1-S)/L),G=0;G<x;G+=1)ee="\u2588",S<=G&&G<R&&S<=F&&F<R&&I.isDark(B,Math.floor((G-S)/L))&&(ee=" "),S<=G&&G<R&&S<=F+1&&F+1<R&&I.isDark(Q,Math.floor((G-S)/L))?ee+=" ":ee+="\u2588",le+=j<1&&F+1>=R?ae[ee]:J[ee];le+=`
`}return x%2&&j>0?le.substring(0,le.length-x-1)+Array(x+1).join("\u2580"):le.substring(0,le.length-1)};return I.createASCII=function(j,L){if(j=j||1,j<2)return Te(L);j-=1,L=typeof L>"u"?j*2:L;var x=I.getModuleCount()*j+L*2,S=L,R=x-L,F,G,B,Q,ee=Array(j+1).join("\u2588\u2588"),J=Array(j+1).join("  "),ae="",le="";for(F=0;F<x;F+=1){for(B=Math.floor((F-S)/j),le="",G=0;G<x;G+=1)Q=1,S<=G&&G<R&&S<=F&&F<R&&I.isDark(B,Math.floor((G-S)/j))&&(Q=0),le+=Q?ee:J;for(B=0;B<j;B+=1)ae+=le+`
`}return ae.substring(0,ae.length-1)},I.renderTo2dContext=function(j,L){L=L||2;for(var x=I.getModuleCount(),S=0;S<x;S++)for(var R=0;R<x;R++)j.fillStyle=I.isDark(S,R)?"black":"white",j.fillRect(S*L,R*L,L,L)},I};n.stringToBytesFuncs={default:function(C){for(var N=[],D=0;D<C.length;D+=1){var V=C.charCodeAt(D);N.push(V&255)}return N}},n.stringToBytes=n.stringToBytesFuncs.default,n.createStringToBytes=function(C,N){var D=(function(){for(var v=P(C),g=function(){var ne=v.read();if(ne==-1)throw"eof";return ne},f=0,d={};;){var _=v.read();if(_==-1)break;var w=g(),I=g(),E=g(),$=String.fromCharCode(_<<8|w),z=I<<8|E;d[$]=z,f+=1}if(f!=N)throw f+" != "+N;return d})(),V=63;return function(v){for(var g=[],f=0;f<v.length;f+=1){var d=v.charCodeAt(f);if(d<128)g.push(d);else{var _=D[v.charAt(f)];typeof _=="number"?(_&255)==_?g.push(_):(g.push(_>>>8),g.push(_&255)):g.push(V)}}return g}};var e={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},t={L:1,M:0,Q:3,H:2},r={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},i=(function(){var C=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],N=1335,D=7973,V=21522,v={},g=function(f){for(var d=0;f!=0;)d+=1,f>>>=1;return d};return v.getBCHTypeInfo=function(f){for(var d=f<<10;g(d)-g(N)>=0;)d^=N<<g(d)-g(N);return(f<<10|d)^V},v.getBCHTypeNumber=function(f){for(var d=f<<12;g(d)-g(D)>=0;)d^=D<<g(d)-g(D);return f<<12|d},v.getPatternPosition=function(f){return C[f-1]},v.getMaskFunction=function(f){switch(f){case r.PATTERN000:return function(d,_){return(d+_)%2==0};case r.PATTERN001:return function(d,_){return d%2==0};case r.PATTERN010:return function(d,_){return _%3==0};case r.PATTERN011:return function(d,_){return(d+_)%3==0};case r.PATTERN100:return function(d,_){return(Math.floor(d/2)+Math.floor(_/3))%2==0};case r.PATTERN101:return function(d,_){return d*_%2+d*_%3==0};case r.PATTERN110:return function(d,_){return(d*_%2+d*_%3)%2==0};case r.PATTERN111:return function(d,_){return(d*_%3+(d+_)%2)%2==0};default:throw"bad maskPattern:"+f}},v.getErrorCorrectPolynomial=function(f){for(var d=a([1],0),_=0;_<f;_+=1)d=d.multiply(a([1,s.gexp(_)],0));return d},v.getLengthInBits=function(f,d){if(1<=d&&d<10)switch(f){case e.MODE_NUMBER:return 10;case e.MODE_ALPHA_NUM:return 9;case e.MODE_8BIT_BYTE:return 8;case e.MODE_KANJI:return 8;default:throw"mode:"+f}else if(d<27)switch(f){case e.MODE_NUMBER:return 12;case e.MODE_ALPHA_NUM:return 11;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 10;default:throw"mode:"+f}else if(d<41)switch(f){case e.MODE_NUMBER:return 14;case e.MODE_ALPHA_NUM:return 13;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 12;default:throw"mode:"+f}else throw"type:"+d},v.getLostPoint=function(f){for(var d=f.getModuleCount(),_=0,w=0;w<d;w+=1)for(var I=0;I<d;I+=1){for(var E=0,$=f.isDark(w,I),z=-1;z<=1;z+=1)if(!(w+z<0||d<=w+z))for(var ne=-1;ne<=1;ne+=1)I+ne<0||d<=I+ne||z==0&&ne==0||$==f.isDark(w+z,I+ne)&&(E+=1);E>5&&(_+=3+E-5)}for(var w=0;w<d-1;w+=1)for(var I=0;I<d-1;I+=1){var Z=0;f.isDark(w,I)&&(Z+=1),f.isDark(w+1,I)&&(Z+=1),f.isDark(w,I+1)&&(Z+=1),f.isDark(w+1,I+1)&&(Z+=1),(Z==0||Z==4)&&(_+=3)}for(var w=0;w<d;w+=1)for(var I=0;I<d-6;I+=1)f.isDark(w,I)&&!f.isDark(w,I+1)&&f.isDark(w,I+2)&&f.isDark(w,I+3)&&f.isDark(w,I+4)&&!f.isDark(w,I+5)&&f.isDark(w,I+6)&&(_+=40);for(var I=0;I<d;I+=1)for(var w=0;w<d-6;w+=1)f.isDark(w,I)&&!f.isDark(w+1,I)&&f.isDark(w+2,I)&&f.isDark(w+3,I)&&f.isDark(w+4,I)&&!f.isDark(w+5,I)&&f.isDark(w+6,I)&&(_+=40);for(var oe=0,I=0;I<d;I+=1)for(var w=0;w<d;w+=1)f.isDark(w,I)&&(oe+=1);var H=Math.abs(100*oe/d/d-50)/5;return _+=H*10,_},v})(),s=(function(){for(var C=new Array(256),N=new Array(256),D=0;D<8;D+=1)C[D]=1<<D;for(var D=8;D<256;D+=1)C[D]=C[D-4]^C[D-5]^C[D-6]^C[D-8];for(var D=0;D<255;D+=1)N[C[D]]=D;var V={};return V.glog=function(v){if(v<1)throw"glog("+v+")";return N[v]},V.gexp=function(v){for(;v<0;)v+=255;for(;v>=256;)v-=255;return C[v]},V})();function a(C,N){if(typeof C.length>"u")throw C.length+"/"+N;var D=(function(){for(var v=0;v<C.length&&C[v]==0;)v+=1;for(var g=new Array(C.length-v+N),f=0;f<C.length-v;f+=1)g[f]=C[f+v];return g})(),V={};return V.getAt=function(v){return D[v]},V.getLength=function(){return D.length},V.multiply=function(v){for(var g=new Array(V.getLength()+v.getLength()-1),f=0;f<V.getLength();f+=1)for(var d=0;d<v.getLength();d+=1)g[f+d]^=s.gexp(s.glog(V.getAt(f))+s.glog(v.getAt(d)));return a(g,0)},V.mod=function(v){if(V.getLength()-v.getLength()<0)return V;for(var g=s.glog(V.getAt(0))-s.glog(v.getAt(0)),f=new Array(V.getLength()),d=0;d<V.getLength();d+=1)f[d]=V.getAt(d);for(var d=0;d<v.getLength();d+=1)f[d]^=s.gexp(s.glog(v.getAt(d))+g);return a(f,0).mod(v)},V}var c=(function(){var C=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],N=function(v,g){var f={};return f.totalCount=v,f.dataCount=g,f},D={},V=function(v,g){switch(g){case t.L:return C[(v-1)*4+0];case t.M:return C[(v-1)*4+1];case t.Q:return C[(v-1)*4+2];case t.H:return C[(v-1)*4+3];default:return}};return D.getRSBlocks=function(v,g){var f=V(v,g);if(typeof f>"u")throw"bad rs block @ typeNumber:"+v+"/errorCorrectionLevel:"+g;for(var d=f.length/3,_=[],w=0;w<d;w+=1)for(var I=f[w*3+0],E=f[w*3+1],$=f[w*3+2],z=0;z<I;z+=1)_.push(N(E,$));return _},D})(),u=function(){var C=[],N=0,D={};return D.getBuffer=function(){return C},D.getAt=function(V){var v=Math.floor(V/8);return(C[v]>>>7-V%8&1)==1},D.put=function(V,v){for(var g=0;g<v;g+=1)D.putBit((V>>>v-g-1&1)==1)},D.getLengthInBits=function(){return N},D.putBit=function(V){var v=Math.floor(N/8);C.length<=v&&C.push(0),V&&(C[v]|=128>>>N%8),N+=1},D},l=function(C){var N=e.MODE_NUMBER,D=C,V={};V.getMode=function(){return N},V.getLength=function(f){return D.length},V.write=function(f){for(var d=D,_=0;_+2<d.length;)f.put(v(d.substring(_,_+3)),10),_+=3;_<d.length&&(d.length-_==1?f.put(v(d.substring(_,_+1)),4):d.length-_==2&&f.put(v(d.substring(_,_+2)),7))};var v=function(f){for(var d=0,_=0;_<f.length;_+=1)d=d*10+g(f.charAt(_));return d},g=function(f){if("0"<=f&&f<="9")return f.charCodeAt(0)-48;throw"illegal char :"+f};return V},p=function(C){var N=e.MODE_ALPHA_NUM,D=C,V={};V.getMode=function(){return N},V.getLength=function(g){return D.length},V.write=function(g){for(var f=D,d=0;d+1<f.length;)g.put(v(f.charAt(d))*45+v(f.charAt(d+1)),11),d+=2;d<f.length&&g.put(v(f.charAt(d)),6)};var v=function(g){if("0"<=g&&g<="9")return g.charCodeAt(0)-48;if("A"<=g&&g<="Z")return g.charCodeAt(0)-65+10;switch(g){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+g}};return V},y=function(C){var N=e.MODE_8BIT_BYTE,D=C,V=n.stringToBytes(C),v={};return v.getMode=function(){return N},v.getLength=function(g){return V.length},v.write=function(g){for(var f=0;f<V.length;f+=1)g.put(V[f],8)},v},A=function(C){var N=e.MODE_KANJI,D=C,V=n.stringToBytesFuncs.SJIS;if(!V)throw"sjis not supported.";(function(f,d){var _=V(f);if(_.length!=2||(_[0]<<8|_[1])!=d)throw"sjis not supported."})("\u53CB",38726);var v=V(C),g={};return g.getMode=function(){return N},g.getLength=function(f){return~~(v.length/2)},g.write=function(f){for(var d=v,_=0;_+1<d.length;){var w=(255&d[_])<<8|255&d[_+1];if(33088<=w&&w<=40956)w-=33088;else if(57408<=w&&w<=60351)w-=49472;else throw"illegal char at "+(_+1)+"/"+w;w=(w>>>8&255)*192+(w&255),f.put(w,13),_+=2}if(_<d.length)throw"illegal char at "+(_+1)},g},b=function(){var C=[],N={};return N.writeByte=function(D){C.push(D&255)},N.writeShort=function(D){N.writeByte(D),N.writeByte(D>>>8)},N.writeBytes=function(D,V,v){V=V||0,v=v||D.length;for(var g=0;g<v;g+=1)N.writeByte(D[g+V])},N.writeString=function(D){for(var V=0;V<D.length;V+=1)N.writeByte(D.charCodeAt(V))},N.toByteArray=function(){return C},N.toString=function(){var D="";D+="[";for(var V=0;V<C.length;V+=1)V>0&&(D+=","),D+=C[V];return D+="]",D},N},k=function(){var C=0,N=0,D=0,V="",v={},g=function(d){V+=String.fromCharCode(f(d&63))},f=function(d){if(!(d<0)){if(d<26)return 65+d;if(d<52)return 97+(d-26);if(d<62)return 48+(d-52);if(d==62)return 43;if(d==63)return 47}throw"n:"+d};return v.writeByte=function(d){for(C=C<<8|d&255,N+=8,D+=1;N>=6;)g(C>>>N-6),N-=6},v.flush=function(){if(N>0&&(g(C<<6-N),C=0,N=0),D%3!=0)for(var d=3-D%3,_=0;_<d;_+=1)V+="="},v.toString=function(){return V},v},P=function(C){var N=C,D=0,V=0,v=0,g={};g.read=function(){for(;v<8;){if(D>=N.length){if(v==0)return-1;throw"unexpected end of file./"+v}var d=N.charAt(D);if(D+=1,d=="=")return v=0,-1;if(d.match(/^\s$/))continue;V=V<<6|f(d.charCodeAt(0)),v+=6}var _=V>>>v-8&255;return v-=8,_};var f=function(d){if(65<=d&&d<=90)return d-65;if(97<=d&&d<=122)return d-97+26;if(48<=d&&d<=57)return d-48+52;if(d==43)return 62;if(d==47)return 63;throw"c:"+d};return g},O=function(C,N){var D=C,V=N,v=new Array(C*N),g={};g.setPixel=function(w,I,E){v[I*D+w]=E},g.write=function(w){w.writeString("GIF87a"),w.writeShort(D),w.writeShort(V),w.writeByte(128),w.writeByte(0),w.writeByte(0),w.writeByte(0),w.writeByte(0),w.writeByte(0),w.writeByte(255),w.writeByte(255),w.writeByte(255),w.writeString(","),w.writeShort(0),w.writeShort(0),w.writeShort(D),w.writeShort(V),w.writeByte(0);var I=2,E=d(I);w.writeByte(I);for(var $=0;E.length-$>255;)w.writeByte(255),w.writeBytes(E,$,255),$+=255;w.writeByte(E.length-$),w.writeBytes(E,$,E.length-$),w.writeByte(0),w.writeString(";")};var f=function(w){var I=w,E=0,$=0,z={};return z.write=function(ne,Z){if(ne>>>Z)throw"length over";for(;E+Z>=8;)I.writeByte(255&(ne<<E|$)),Z-=8-E,ne>>>=8-E,$=0,E=0;$=ne<<E|$,E=E+Z},z.flush=function(){E>0&&I.writeByte($)},z},d=function(w){for(var I=1<<w,E=(1<<w)+1,$=w+1,z=_(),ne=0;ne<I;ne+=1)z.add(String.fromCharCode(ne));z.add(String.fromCharCode(I)),z.add(String.fromCharCode(E));var Z=b(),oe=f(Z);oe.write(I,$);var H=0,ie=String.fromCharCode(v[H]);for(H+=1;H<v.length;){var W=String.fromCharCode(v[H]);H+=1,z.contains(ie+W)?ie=ie+W:(oe.write(z.indexOf(ie),$),z.size()<4095&&(z.size()==1<<$&&($+=1),z.add(ie+W)),ie=W)}return oe.write(z.indexOf(ie),$),oe.write(E,$),oe.flush(),Z.toByteArray()},_=function(){var w={},I=0,E={};return E.add=function($){if(E.contains($))throw"dup key:"+$;w[$]=I,I+=1},E.size=function(){return I},E.indexOf=function($){return w[$]},E.contains=function($){return typeof w[$]<"u"},E};return g},U=function(C,N,D){for(var V=O(C,N),v=0;v<N;v+=1)for(var g=0;g<C;g+=1)V.setPixel(g,v,D(g,v));var f=b();V.write(f);for(var d=k(),_=f.toByteArray(),w=0;w<_.length;w+=1)d.writeByte(_[w]);return d.flush(),"data:image/gif;base64,"+d};return n})();(function(){jy.stringToBytesFuncs["UTF-8"]=function(n){function e(t){for(var r=[],i=0;i<t.length;i++){var s=t.charCodeAt(i);s<128?r.push(s):s<2048?r.push(192|s>>6,128|s&63):s<55296||s>=57344?r.push(224|s>>12,128|s>>6&63,128|s&63):(i++,s=65536+((s&1023)<<10|t.charCodeAt(i)&1023),r.push(240|s>>18,128|s>>12&63,128|s>>6&63,128|s&63))}return r}return e(n)}})();(function(n){typeof define=="function"&&define.amd?define([],n):typeof zy=="object"&&($y.exports=n())})(function(){return jy})});var I_=ao((Rd,kd)=>{/* @license
Papa Parse
v5.5.3
https://github.com/mholt/PapaParse
License: MIT
*/((n,e)=>{typeof define=="function"&&define.amd?define([],e):typeof kd=="object"&&typeof Rd<"u"?kd.exports=e():n.Papa=e()})(Rd,function n(){var e=typeof self<"u"?self:typeof window<"u"?window:e!==void 0?e:{},t,r=!e.document&&!!e.postMessage,i=e.IS_PAPA_WORKER||!1,s={},a=0,c={};function u(v){this._handle=null,this._finished=!1,this._completed=!1,this._halted=!1,this._input=null,this._baseIndex=0,this._partialLine="",this._rowCount=0,this._start=0,this._nextChunk=null,this.isFirstChunk=!0,this._completeResults={data:[],errors:[],meta:{}},function(g){var f=N(g);f.chunkSize=parseInt(f.chunkSize),g.step||g.chunk||(f.chunkSize=null),this._handle=new b(f),(this._handle.streamer=this)._config=f}.call(this,v),this.parseChunk=function(g,f){var d=parseInt(this._config.skipFirstNLines)||0;if(this.isFirstChunk&&0<d){let w=this._config.newline;w||(_=this._config.quoteChar||'"',w=this._handle.guessLineEndings(g,_)),g=[...g.split(w).slice(d)].join(w)}this.isFirstChunk&&V(this._config.beforeFirstChunk)&&(_=this._config.beforeFirstChunk(g))!==void 0&&(g=_),this.isFirstChunk=!1,this._halted=!1;var d=this._partialLine+g,_=(this._partialLine="",this._handle.parse(d,this._baseIndex,!this._finished));if(!this._handle.paused()&&!this._handle.aborted()){if(g=_.meta.cursor,d=(this._finished||(this._partialLine=d.substring(g-this._baseIndex),this._baseIndex=g),_&&_.data&&(this._rowCount+=_.data.length),this._finished||this._config.preview&&this._rowCount>=this._config.preview),i)e.postMessage({results:_,workerId:c.WORKER_ID,finished:d});else if(V(this._config.chunk)&&!f){if(this._config.chunk(_,this._handle),this._handle.paused()||this._handle.aborted())return void(this._halted=!0);this._completeResults=_=void 0}return this._config.step||this._config.chunk||(this._completeResults.data=this._completeResults.data.concat(_.data),this._completeResults.errors=this._completeResults.errors.concat(_.errors),this._completeResults.meta=_.meta),this._completed||!d||!V(this._config.complete)||_&&_.meta.aborted||(this._config.complete(this._completeResults,this._input),this._completed=!0),d||_&&_.meta.paused||this._nextChunk(),_}this._halted=!0},this._sendError=function(g){V(this._config.error)?this._config.error(g):i&&this._config.error&&e.postMessage({workerId:c.WORKER_ID,error:g,finished:!1})}}function l(v){var g;(v=v||{}).chunkSize||(v.chunkSize=c.RemoteChunkSize),u.call(this,v),this._nextChunk=r?function(){this._readChunk(),this._chunkLoaded()}:function(){this._readChunk()},this.stream=function(f){this._input=f,this._nextChunk()},this._readChunk=function(){if(this._finished)this._chunkLoaded();else{if(g=new XMLHttpRequest,this._config.withCredentials&&(g.withCredentials=this._config.withCredentials),r||(g.onload=D(this._chunkLoaded,this),g.onerror=D(this._chunkError,this)),g.open(this._config.downloadRequestBody?"POST":"GET",this._input,!r),this._config.downloadRequestHeaders){var f,d=this._config.downloadRequestHeaders;for(f in d)g.setRequestHeader(f,d[f])}var _;this._config.chunkSize&&(_=this._start+this._config.chunkSize-1,g.setRequestHeader("Range","bytes="+this._start+"-"+_));try{g.send(this._config.downloadRequestBody)}catch(w){this._chunkError(w.message)}r&&g.status===0&&this._chunkError()}},this._chunkLoaded=function(){g.readyState===4&&(g.status<200||400<=g.status?this._chunkError():(this._start+=this._config.chunkSize||g.responseText.length,this._finished=!this._config.chunkSize||this._start>=(f=>(f=f.getResponseHeader("Content-Range"))!==null?parseInt(f.substring(f.lastIndexOf("/")+1)):-1)(g),this.parseChunk(g.responseText)))},this._chunkError=function(f){f=g.statusText||f,this._sendError(new Error(f))}}function p(v){(v=v||{}).chunkSize||(v.chunkSize=c.LocalChunkSize),u.call(this,v);var g,f,d=typeof FileReader<"u";this.stream=function(_){this._input=_,f=_.slice||_.webkitSlice||_.mozSlice,d?((g=new FileReader).onload=D(this._chunkLoaded,this),g.onerror=D(this._chunkError,this)):g=new FileReaderSync,this._nextChunk()},this._nextChunk=function(){this._finished||this._config.preview&&!(this._rowCount<this._config.preview)||this._readChunk()},this._readChunk=function(){var _=this._input,w=(this._config.chunkSize&&(w=Math.min(this._start+this._config.chunkSize,this._input.size),_=f.call(_,this._start,w)),g.readAsText(_,this._config.encoding));d||this._chunkLoaded({target:{result:w}})},this._chunkLoaded=function(_){this._start+=this._config.chunkSize,this._finished=!this._config.chunkSize||this._start>=this._input.size,this.parseChunk(_.target.result)},this._chunkError=function(){this._sendError(g.error)}}function y(v){var g;u.call(this,v=v||{}),this.stream=function(f){return g=f,this._nextChunk()},this._nextChunk=function(){var f,d;if(!this._finished)return f=this._config.chunkSize,g=f?(d=g.substring(0,f),g.substring(f)):(d=g,""),this._finished=!g,this.parseChunk(d)}}function A(v){u.call(this,v=v||{});var g=[],f=!0,d=!1;this.pause=function(){u.prototype.pause.apply(this,arguments),this._input.pause()},this.resume=function(){u.prototype.resume.apply(this,arguments),this._input.resume()},this.stream=function(_){this._input=_,this._input.on("data",this._streamData),this._input.on("end",this._streamEnd),this._input.on("error",this._streamError)},this._checkIsFinished=function(){d&&g.length===1&&(this._finished=!0)},this._nextChunk=function(){this._checkIsFinished(),g.length?this.parseChunk(g.shift()):f=!0},this._streamData=D(function(_){try{g.push(typeof _=="string"?_:_.toString(this._config.encoding)),f&&(f=!1,this._checkIsFinished(),this.parseChunk(g.shift()))}catch(w){this._streamError(w)}},this),this._streamError=D(function(_){this._streamCleanUp(),this._sendError(_)},this),this._streamEnd=D(function(){this._streamCleanUp(),d=!0,this._streamData("")},this),this._streamCleanUp=D(function(){this._input.removeListener("data",this._streamData),this._input.removeListener("end",this._streamEnd),this._input.removeListener("error",this._streamError)},this)}function b(v){var g,f,d,_,w=Math.pow(2,53),I=-w,E=/^\s*-?(\d+\.?|\.\d+|\d+\.\d+)([eE][-+]?\d+)?\s*$/,$=/^((\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d\.\d+([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z)))$/,z=this,ne=0,Z=0,oe=!1,H=!1,ie=[],W={data:[],errors:[],meta:{}};function ye(L){return v.skipEmptyLines==="greedy"?L.join("").trim()==="":L.length===1&&L[0].length===0}function me(){if(W&&d&&(j("Delimiter","UndetectableDelimiter","Unable to auto-detect delimiting character; defaulted to '"+c.DefaultDelimiter+"'"),d=!1),v.skipEmptyLines&&(W.data=W.data.filter(function(F){return!ye(F)})),Te()){let F=function(G,B){V(v.transformHeader)&&(G=v.transformHeader(G,B)),ie.push(G)};var R=F;if(W)if(Array.isArray(W.data[0])){for(var L=0;Te()&&L<W.data.length;L++)W.data[L].forEach(F);W.data.splice(0,1)}else W.data.forEach(F)}function x(F,G){for(var B=v.header?{}:[],Q=0;Q<F.length;Q++){var ee=Q,J=F[Q],J=((ae,le)=>(Ee=>(v.dynamicTypingFunction&&v.dynamicTyping[Ee]===void 0&&(v.dynamicTyping[Ee]=v.dynamicTypingFunction(Ee)),(v.dynamicTyping[Ee]||v.dynamicTyping)===!0))(ae)?le==="true"||le==="TRUE"||le!=="false"&&le!=="FALSE"&&((Ee=>{if(E.test(Ee)&&(Ee=parseFloat(Ee),I<Ee&&Ee<w))return 1})(le)?parseFloat(le):$.test(le)?new Date(le):le===""?null:le):le)(ee=v.header?Q>=ie.length?"__parsed_extra":ie[Q]:ee,J=v.transform?v.transform(J,ee):J);ee==="__parsed_extra"?(B[ee]=B[ee]||[],B[ee].push(J)):B[ee]=J}return v.header&&(Q>ie.length?j("FieldMismatch","TooManyFields","Too many fields: expected "+ie.length+" fields but parsed "+Q,Z+G):Q<ie.length&&j("FieldMismatch","TooFewFields","Too few fields: expected "+ie.length+" fields but parsed "+Q,Z+G)),B}var S;W&&(v.header||v.dynamicTyping||v.transform)&&(S=1,!W.data.length||Array.isArray(W.data[0])?(W.data=W.data.map(x),S=W.data.length):W.data=x(W.data,0),v.header&&W.meta&&(W.meta.fields=ie),Z+=S)}function Te(){return v.header&&ie.length===0}function j(L,x,S,R){L={type:L,code:x,message:S},R!==void 0&&(L.row=R),W.errors.push(L)}V(v.step)&&(_=v.step,v.step=function(L){W=L,Te()?me():(me(),W.data.length!==0&&(ne+=L.data.length,v.preview&&ne>v.preview?f.abort():(W.data=W.data[0],_(W,z))))}),this.parse=function(L,x,S){var R=v.quoteChar||'"',R=(v.newline||(v.newline=this.guessLineEndings(L,R)),d=!1,v.delimiter?V(v.delimiter)&&(v.delimiter=v.delimiter(L),W.meta.delimiter=v.delimiter):((R=((F,G,B,Q,ee)=>{var J,ae,le,Ee;ee=ee||[",","	","|",";",c.RECORD_SEP,c.UNIT_SEP];for(var at=0;at<ee.length;at++){for(var Re,De=ee[at],Me=0,Tt=0,je=0,nt=(le=void 0,new P({comments:Q,delimiter:De,newline:G,preview:10}).parse(F)),ct=0;ct<nt.data.length;ct++)B&&ye(nt.data[ct])?je++:(Re=nt.data[ct].length,Tt+=Re,le===void 0?le=Re:0<Re&&(Me+=Math.abs(Re-le),le=Re));0<nt.data.length&&(Tt/=nt.data.length-je),(ae===void 0||Me<=ae)&&(Ee===void 0||Ee<Tt)&&1.99<Tt&&(ae=Me,J=De,Ee=Tt)}return{successful:!!(v.delimiter=J),bestDelimiter:J}})(L,v.newline,v.skipEmptyLines,v.comments,v.delimitersToGuess)).successful?v.delimiter=R.bestDelimiter:(d=!0,v.delimiter=c.DefaultDelimiter),W.meta.delimiter=v.delimiter),N(v));return v.preview&&v.header&&R.preview++,g=L,f=new P(R),W=f.parse(g,x,S),me(),oe?{meta:{paused:!0}}:W||{meta:{paused:!1}}},this.paused=function(){return oe},this.pause=function(){oe=!0,f.abort(),g=V(v.chunk)?"":g.substring(f.getCharIndex())},this.resume=function(){z.streamer._halted?(oe=!1,z.streamer.parseChunk(g,!0)):setTimeout(z.resume,3)},this.aborted=function(){return H},this.abort=function(){H=!0,f.abort(),W.meta.aborted=!0,V(v.complete)&&v.complete(W),g=""},this.guessLineEndings=function(F,R){F=F.substring(0,1048576);var R=new RegExp(k(R)+"([^]*?)"+k(R),"gm"),S=(F=F.replace(R,"")).split("\r"),R=F.split(`
`),F=1<R.length&&R[0].length<S[0].length;if(S.length===1||F)return`
`;for(var G=0,B=0;B<S.length;B++)S[B][0]===`
`&&G++;return G>=S.length/2?`\r
`:"\r"}}function k(v){return v.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function P(v){var g=(v=v||{}).delimiter,f=v.newline,d=v.comments,_=v.step,w=v.preview,I=v.fastMode,E=null,$=!1,z=v.quoteChar==null?'"':v.quoteChar,ne=z;if(v.escapeChar!==void 0&&(ne=v.escapeChar),(typeof g!="string"||-1<c.BAD_DELIMITERS.indexOf(g))&&(g=","),d===g)throw new Error("Comment character same as delimiter");d===!0?d="#":(typeof d!="string"||-1<c.BAD_DELIMITERS.indexOf(d))&&(d=!1),f!==`
`&&f!=="\r"&&f!==`\r
`&&(f=`
`);var Z=0,oe=!1;this.parse=function(H,ie,W){if(typeof H!="string")throw new Error("Input must be a string");var ye=H.length,me=g.length,Te=f.length,j=d.length,L=V(_),x=[],S=[],R=[],F=Z=0;if(!H)return Me();if(I||I!==!1&&H.indexOf(z)===-1){for(var G=H.split(f),B=0;B<G.length;B++){if(R=G[B],Z+=R.length,B!==G.length-1)Z+=f.length;else if(W)return Me();if(!d||R.substring(0,j)!==d){if(L){if(x=[],Ee(R.split(g)),Tt(),oe)return Me()}else Ee(R.split(g));if(w&&w<=B)return x=x.slice(0,w),Me(!0)}}return Me()}for(var Q=H.indexOf(g,Z),ee=H.indexOf(f,Z),J=new RegExp(k(ne)+k(z),"g"),ae=H.indexOf(z,Z);;)if(H[Z]===z)for(ae=Z,Z++;;){if((ae=H.indexOf(z,ae+1))===-1)return W||S.push({type:"Quotes",code:"MissingQuotes",message:"Quoted field unterminated",row:x.length,index:Z}),Re();if(ae===ye-1)return Re(H.substring(Z,ae).replace(J,z));if(z===ne&&H[ae+1]===ne)ae++;else if(z===ne||ae===0||H[ae-1]!==ne){Q!==-1&&Q<ae+1&&(Q=H.indexOf(g,ae+1));var le=at((ee=ee!==-1&&ee<ae+1?H.indexOf(f,ae+1):ee)===-1?Q:Math.min(Q,ee));if(H.substr(ae+1+le,me)===g){R.push(H.substring(Z,ae).replace(J,z)),H[Z=ae+1+le+me]!==z&&(ae=H.indexOf(z,Z)),Q=H.indexOf(g,Z),ee=H.indexOf(f,Z);break}if(le=at(ee),H.substring(ae+1+le,ae+1+le+Te)===f){if(R.push(H.substring(Z,ae).replace(J,z)),De(ae+1+le+Te),Q=H.indexOf(g,Z),ae=H.indexOf(z,Z),L&&(Tt(),oe))return Me();if(w&&x.length>=w)return Me(!0);break}S.push({type:"Quotes",code:"InvalidQuotes",message:"Trailing quote on quoted field is malformed",row:x.length,index:Z}),ae++}}else if(d&&R.length===0&&H.substring(Z,Z+j)===d){if(ee===-1)return Me();Z=ee+Te,ee=H.indexOf(f,Z),Q=H.indexOf(g,Z)}else if(Q!==-1&&(Q<ee||ee===-1))R.push(H.substring(Z,Q)),Z=Q+me,Q=H.indexOf(g,Z);else{if(ee===-1)break;if(R.push(H.substring(Z,ee)),De(ee+Te),L&&(Tt(),oe))return Me();if(w&&x.length>=w)return Me(!0)}return Re();function Ee(je){x.push(je),F=Z}function at(je){var nt=0;return nt=je!==-1&&(je=H.substring(ae+1,je))&&je.trim()===""?je.length:nt}function Re(je){return W||(je===void 0&&(je=H.substring(Z)),R.push(je),Z=ye,Ee(R),L&&Tt()),Me()}function De(je){Z=je,Ee(R),R=[],ee=H.indexOf(f,Z)}function Me(je){if(v.header&&!ie&&x.length&&!$){var nt=x[0],ct=Object.create(null),Cr=new Set(nt);let Ai=!1;for(let qt=0;qt<nt.length;qt++){let bt=nt[qt];if(ct[bt=V(v.transformHeader)?v.transformHeader(bt,qt):bt]){let $n,Si=ct[bt];for(;$n=bt+"_"+Si,Si++,Cr.has($n););Cr.add($n),nt[qt]=$n,ct[bt]++,Ai=!0,(E=E===null?{}:E)[$n]=bt}else ct[bt]=1,nt[qt]=bt;Cr.add(bt)}Ai&&console.warn("Duplicate headers found and renamed."),$=!0}return{data:x,errors:S,meta:{delimiter:g,linebreak:f,aborted:oe,truncated:!!je,cursor:F+(ie||0),renamedHeaders:E}}}function Tt(){_(Me()),x=[],S=[]}},this.abort=function(){oe=!0},this.getCharIndex=function(){return Z}}function O(v){var g=v.data,f=s[g.workerId],d=!1;if(g.error)f.userError(g.error,g.file);else if(g.results&&g.results.data){var _={abort:function(){d=!0,U(g.workerId,{data:[],errors:[],meta:{aborted:!0}})},pause:C,resume:C};if(V(f.userStep)){for(var w=0;w<g.results.data.length&&(f.userStep({data:g.results.data[w],errors:g.results.errors,meta:g.results.meta},_),!d);w++);delete g.results}else V(f.userChunk)&&(f.userChunk(g.results,_,g.file),delete g.results)}g.finished&&!d&&U(g.workerId,g.results)}function U(v,g){var f=s[v];V(f.userComplete)&&f.userComplete(g),f.terminate(),delete s[v]}function C(){throw new Error("Not implemented.")}function N(v){if(typeof v!="object"||v===null)return v;var g,f=Array.isArray(v)?[]:{};for(g in v)f[g]=N(v[g]);return f}function D(v,g){return function(){v.apply(g,arguments)}}function V(v){return typeof v=="function"}return c.parse=function(v,g){var f=(g=g||{}).dynamicTyping||!1;if(V(f)&&(g.dynamicTypingFunction=f,f={}),g.dynamicTyping=f,g.transform=!!V(g.transform)&&g.transform,!g.worker||!c.WORKERS_SUPPORTED)return f=null,c.NODE_STREAM_INPUT,typeof v=="string"?(v=(d=>d.charCodeAt(0)!==65279?d:d.slice(1))(v),f=new(g.download?l:y)(g)):v.readable===!0&&V(v.read)&&V(v.on)?f=new A(g):(e.File&&v instanceof File||v instanceof Object)&&(f=new p(g)),f.stream(v);(f=(()=>{var d;return!!c.WORKERS_SUPPORTED&&(d=(()=>{var _=e.URL||e.webkitURL||null,w=n.toString();return c.BLOB_URL||(c.BLOB_URL=_.createObjectURL(new Blob(["var global = (function() { if (typeof self !== 'undefined') { return self; } if (typeof window !== 'undefined') { return window; } if (typeof global !== 'undefined') { return global; } return {}; })(); global.IS_PAPA_WORKER=true; ","(",w,")();"],{type:"text/javascript"})))})(),(d=new e.Worker(d)).onmessage=O,d.id=a++,s[d.id]=d)})()).userStep=g.step,f.userChunk=g.chunk,f.userComplete=g.complete,f.userError=g.error,g.step=V(g.step),g.chunk=V(g.chunk),g.complete=V(g.complete),g.error=V(g.error),delete g.worker,f.postMessage({input:v,config:g,workerId:f.id})},c.unparse=function(v,g){var f=!1,d=!0,_=",",w=`\r
`,I='"',E=I+I,$=!1,z=null,ne=!1,Z=((()=>{if(typeof g=="object"){if(typeof g.delimiter!="string"||c.BAD_DELIMITERS.filter(function(ie){return g.delimiter.indexOf(ie)!==-1}).length||(_=g.delimiter),typeof g.quotes!="boolean"&&typeof g.quotes!="function"&&!Array.isArray(g.quotes)||(f=g.quotes),typeof g.skipEmptyLines!="boolean"&&typeof g.skipEmptyLines!="string"||($=g.skipEmptyLines),typeof g.newline=="string"&&(w=g.newline),typeof g.quoteChar=="string"&&(I=g.quoteChar),typeof g.header=="boolean"&&(d=g.header),Array.isArray(g.columns)){if(g.columns.length===0)throw new Error("Option columns is empty");z=g.columns}g.escapeChar!==void 0&&(E=g.escapeChar+I),g.escapeFormulae instanceof RegExp?ne=g.escapeFormulae:typeof g.escapeFormulae=="boolean"&&g.escapeFormulae&&(ne=/^[=+\-@\t\r].*$/)}})(),new RegExp(k(I),"g"));if(typeof v=="string"&&(v=JSON.parse(v)),Array.isArray(v)){if(!v.length||Array.isArray(v[0]))return oe(null,v,$);if(typeof v[0]=="object")return oe(z||Object.keys(v[0]),v,$)}else if(typeof v=="object")return typeof v.data=="string"&&(v.data=JSON.parse(v.data)),Array.isArray(v.data)&&(v.fields||(v.fields=v.meta&&v.meta.fields||z),v.fields||(v.fields=Array.isArray(v.data[0])?v.fields:typeof v.data[0]=="object"?Object.keys(v.data[0]):[]),Array.isArray(v.data[0])||typeof v.data[0]=="object"||(v.data=[v.data])),oe(v.fields||[],v.data||[],$);throw new Error("Unable to serialize unrecognized input");function oe(ie,W,ye){var me="",Te=(typeof ie=="string"&&(ie=JSON.parse(ie)),typeof W=="string"&&(W=JSON.parse(W)),Array.isArray(ie)&&0<ie.length),j=!Array.isArray(W[0]);if(Te&&d){for(var L=0;L<ie.length;L++)0<L&&(me+=_),me+=H(ie[L],L);0<W.length&&(me+=w)}for(var x=0;x<W.length;x++){var S=(Te?ie:W[x]).length,R=!1,F=Te?Object.keys(W[x]).length===0:W[x].length===0;if(ye&&!Te&&(R=ye==="greedy"?W[x].join("").trim()==="":W[x].length===1&&W[x][0].length===0),ye==="greedy"&&Te){for(var G=[],B=0;B<S;B++){var Q=j?ie[B]:B;G.push(W[x][Q])}R=G.join("").trim()===""}if(!R){for(var ee=0;ee<S;ee++){0<ee&&!F&&(me+=_);var J=Te&&j?ie[ee]:ee;me+=H(W[x][J],ee)}x<W.length-1&&(!ye||0<S&&!F)&&(me+=w)}}return me}function H(ie,W){var ye,me;return ie==null?"":ie.constructor===Date?JSON.stringify(ie).slice(1,25):(me=!1,ne&&typeof ie=="string"&&ne.test(ie)&&(ie="'"+ie,me=!0),ye=ie.toString().replace(Z,E),(me=me||f===!0||typeof f=="function"&&f(ie,W)||Array.isArray(f)&&f[W]||((Te,j)=>{for(var L=0;L<j.length;L++)if(-1<Te.indexOf(j[L]))return!0;return!1})(ye,c.BAD_DELIMITERS)||-1<ye.indexOf(_)||ye.charAt(0)===" "||ye.charAt(ye.length-1)===" ")?I+ye+I:ye)}},c.RECORD_SEP="",c.UNIT_SEP="",c.BYTE_ORDER_MARK="\uFEFF",c.BAD_DELIMITERS=["\r",`
`,'"',c.BYTE_ORDER_MARK],c.WORKERS_SUPPORTED=!r&&!!e.Worker,c.NODE_STREAM_INPUT=1,c.LocalChunkSize=10485760,c.RemoteChunkSize=5242880,c.DefaultDelimiter=",",c.Parser=P,c.ParserHandle=b,c.NetworkStreamer=l,c.FileStreamer=p,c.StringStreamer=y,c.ReadableStreamStreamer=A,e.jQuery&&((t=e.jQuery).fn.parse=function(v){var g=v.config||{},f=[];return this.each(function(w){if(!(t(this).prop("tagName").toUpperCase()==="INPUT"&&t(this).attr("type").toLowerCase()==="file"&&e.FileReader)||!this.files||this.files.length===0)return!0;for(var I=0;I<this.files.length;I++)f.push({file:this.files[I],inputElem:this,instanceConfig:t.extend({},g)})}),d(),this;function d(){if(f.length===0)V(v.complete)&&v.complete();else{var w,I,E,$,z=f[0];if(V(v.before)){var ne=v.before(z.file,z.inputElem);if(typeof ne=="object"){if(ne.action==="abort")return w="AbortError",I=z.file,E=z.inputElem,$=ne.reason,void(V(v.error)&&v.error({name:w},I,E,$));if(ne.action==="skip")return void _();typeof ne.config=="object"&&(z.instanceConfig=t.extend(z.instanceConfig,ne.config))}else if(ne==="skip")return void _()}var Z=z.instanceConfig.complete;z.instanceConfig.complete=function(oe){V(Z)&&Z(oe,z.file,z.inputElem),_()},c.parse(z.file,z.instanceConfig)}}function _(){f.splice(0,1),d()}}),i&&(e.onmessage=function(v){v=v.data,c.WORKER_ID===void 0&&v&&(c.WORKER_ID=v.workerId),typeof v.input=="string"?e.postMessage({workerId:c.WORKER_ID,results:c.parse(v.input,v.config),finished:!0}):(e.File&&v.input instanceof File||v.input instanceof Object)&&(v=c.parse(v.input,v.config))&&e.postMessage({workerId:c.WORKER_ID,results:v,finished:!0})}),(l.prototype=Object.create(u.prototype)).constructor=l,(p.prototype=Object.create(u.prototype)).constructor=p,(y.prototype=Object.create(y.prototype)).constructor=y,(A.prototype=Object.create(u.prototype)).constructor=A,c})});/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Df=()=>{};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vf=function(n){let e=[],t=0;for(let r=0;r<n.length;r++){let i=n.charCodeAt(r);i<128?e[t++]=i:i<2048?(e[t++]=i>>6|192,e[t++]=i&63|128):(i&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(i=65536+((i&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=i>>18|240,e[t++]=i>>12&63|128,e[t++]=i>>6&63|128,e[t++]=i&63|128):(e[t++]=i>>12|224,e[t++]=i>>6&63|128,e[t++]=i&63|128)}return e},Pw=function(n){let e=[],t=0,r=0;for(;t<n.length;){let i=n[t++];if(i<128)e[r++]=String.fromCharCode(i);else if(i>191&&i<224){let s=n[t++];e[r++]=String.fromCharCode((i&31)<<6|s&63)}else if(i>239&&i<365){let s=n[t++],a=n[t++],c=n[t++],u=((i&7)<<18|(s&63)<<12|(a&63)<<6|c&63)-65536;e[r++]=String.fromCharCode(55296+(u>>10)),e[r++]=String.fromCharCode(56320+(u&1023))}else{let s=n[t++],a=n[t++];e[r++]=String.fromCharCode((i&15)<<12|(s&63)<<6|a&63)}}return e.join("")},Mf={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<n.length;i+=3){let s=n[i],a=i+1<n.length,c=a?n[i+1]:0,u=i+2<n.length,l=u?n[i+2]:0,p=s>>2,y=(s&3)<<4|c>>4,A=(c&15)<<2|l>>6,b=l&63;u||(b=64,a||(A=64)),r.push(t[p],t[y],t[A],t[b])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(Vf(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):Pw(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<n.length;){let s=t[n.charAt(i++)],c=i<n.length?t[n.charAt(i)]:0;++i;let l=i<n.length?t[n.charAt(i)]:64;++i;let y=i<n.length?t[n.charAt(i)]:64;if(++i,s==null||c==null||l==null||y==null)throw new xc;let A=s<<2|c>>4;if(r.push(A),l!==64){let b=c<<4&240|l>>2;if(r.push(b),y!==64){let k=l<<6&192|y;r.push(k)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}},xc=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},Cw=function(n){let e=Vf(n);return Mf.encodeByteArray(e,!0)},zi=function(n){return Cw(n).replace(/\./g,"")},uo=function(n){try{return Mf.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Lf(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Nw=()=>Lf().__FIREBASE_DEFAULTS__,Dw=()=>{if(typeof process>"u"||typeof process.env>"u")return;let n=process.env.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},xw=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=n&&uo(n[1]);return e&&JSON.parse(e)},lo=()=>{try{return Df()||Nw()||Dw()||xw()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},Ff=n=>lo()?.emulatorHosts?.[n],Uf=n=>{let e=Ff(n);if(!e)return;let t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);let r=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),r]:[e.substring(0,t),r]},Vc=()=>lo()?.config,Bf=n=>lo()?.[`_${n}`];/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var co=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,r))}}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Jn(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Mc(n){return(await fetch(n,{credentials:"include"})).ok}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qf(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},r=e||"demo-project",i=n.iat||0,s=n.sub||n.user_id;if(!s)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let a={iss:`https://securetoken.google.com/${r}`,aud:r,iat:i,exp:i+3600,auth_time:i,sub:s,user_id:s,firebase:{sign_in_provider:"custom",identities:{}},...n};return[zi(JSON.stringify(t)),zi(JSON.stringify(a)),""].join(".")}var ji={};function Ow(){let n={prod:[],emulator:[]};for(let e of Object.keys(ji))ji[e]?n.emulator.push(e):n.prod.push(e);return n}function Vw(n){let e=document.getElementById(n),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",n),t=!0),{created:t,element:e}}var xf=!1;function Lc(n,e){if(typeof window>"u"||typeof document>"u"||!Jn(window.location.host)||ji[n]===e||ji[n]||xf)return;ji[n]=e;function t(A){return`__firebase__banner__${A}`}let r="__firebase__banner",s=Ow().prod.length>0;function a(){let A=document.getElementById(r);A&&A.remove()}function c(A){A.style.display="flex",A.style.background="#7faaf0",A.style.position="fixed",A.style.bottom="5px",A.style.left="5px",A.style.padding=".5em",A.style.borderRadius="5px",A.style.alignItems="center"}function u(A,b){A.setAttribute("width","24"),A.setAttribute("id",b),A.setAttribute("height","24"),A.setAttribute("viewBox","0 0 24 24"),A.setAttribute("fill","none"),A.style.marginLeft="-6px"}function l(){let A=document.createElement("span");return A.style.cursor="pointer",A.style.marginLeft="16px",A.style.fontSize="24px",A.innerHTML=" &times;",A.onclick=()=>{xf=!0,a()},A}function p(A,b){A.setAttribute("id",b),A.innerText="Learn more",A.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",A.setAttribute("target","__blank"),A.style.paddingLeft="5px",A.style.textDecoration="underline"}function y(){let A=Vw(r),b=t("text"),k=document.getElementById(b)||document.createElement("span"),P=t("learnmore"),O=document.getElementById(P)||document.createElement("a"),U=t("preprendIcon"),C=document.getElementById(U)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(A.created){let N=A.element;c(N),p(O,P);let D=l();u(C,U),N.append(C,k,O,D),document.body.appendChild(N)}s?(k.innerText="Preview backend disconnected.",C.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(C.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,k.innerText="Preview backend running in this workspace."),k.setAttribute("id",b)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",y):y()}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function rt(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function jf(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(rt())}function Mw(){let n=lo()?.forceEnvironment;if(n==="node")return!0;if(n==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function zf(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function $f(){let n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function Gf(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Kf(){let n=rt();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function Wf(){return!Mw()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function Fc(){try{return typeof indexedDB=="object"}catch{return!1}}function Hf(){return new Promise((n,e)=>{try{let t=!0,r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),t||self.indexedDB.deleteDatabase(r),n(!0)},i.onupgradeneeded=()=>{t=!1},i.onerror=()=>{e(i.error?.message||"")}}catch(t){e(t)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Lw="FirebaseError",gt=class n extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=Lw,Object.setPrototypeOf(this,n.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,tn.prototype.create)}},tn=class{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){let r=t[0]||{},i=`${this.service}/${e}`,s=this.errors[e],a=s?Fw(s,r):"Error",c=`${this.serviceName}: ${a} (${i}).`;return new gt(i,c,r)}};function Fw(n,e){return n.replace(Uw,(t,r)=>{let i=e[r];return i!=null?String(i):`<${r}?>`})}var Uw=/\{\$([^}]+)}/g;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nn(n,e){if(n===e)return!0;let t=Object.keys(n),r=Object.keys(e);for(let i of t){if(!r.includes(i))return!1;let s=n[i],a=e[i];if(Of(s)&&Of(a)){if(!nn(s,a))return!1}else if(s!==a)return!1}for(let i of r)if(!t.includes(i))return!1;return!0}function Of(n){return n!==null&&typeof n=="object"}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ho(n){let e=[];for(let[t,r]of Object.entries(n))Array.isArray(r)?r.forEach(i=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function Or(n){let e={};return n.replace(/^\?/,"").split("&").forEach(r=>{if(r){let[i,s]=r.split("=");e[decodeURIComponent(i)]=decodeURIComponent(s)}}),e}function Vr(n){let e=n.indexOf("?");if(!e)return"";let t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Qf(n,e){let t=new Oc(n,e);return t.subscribe.bind(t)}var Oc=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,r){let i;if(e===void 0&&t===void 0&&r===void 0)throw new Error("Missing Observer.");Bw(e,["next","error","complete"])?i=e:i={next:e,error:t,complete:r},i.next===void 0&&(i.next=Dc),i.error===void 0&&(i.error=Dc),i.complete===void 0&&(i.complete=Dc);let s=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),s}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function Bw(n,e){if(typeof n!="object"||n===null)return!1;for(let t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function Dc(){}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ob=14400*1e3;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ze(n){return n&&n._delegate?n._delegate:n}var At=class{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yn="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Uc=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let r=new co;if(this.instancesDeferred.set(t,r),this.isInitialized(t)||this.shouldAutoInitialize())try{let i=this.getOrInitializeService({instanceIdentifier:t});i&&r.resolve(i)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){let t=this.normalizeInstanceIdentifier(e?.identifier),r=e?.optional??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(i){if(r)return null;throw i}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(jw(e))try{this.getOrInitializeService({instanceIdentifier:Yn})}catch{}for(let[t,r]of this.instancesDeferred.entries()){let i=this.normalizeInstanceIdentifier(t);try{let s=this.getOrInitializeService({instanceIdentifier:i});r.resolve(s)}catch{}}}}clearInstance(e=Yn){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Yn){return this.instances.has(e)}getOptions(e=Yn){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let i=this.getOrInitializeService({instanceIdentifier:r,options:t});for(let[s,a]of this.instancesDeferred.entries()){let c=this.normalizeInstanceIdentifier(s);r===c&&a.resolve(i)}return i}onInit(e,t){let r=this.normalizeInstanceIdentifier(t),i=this.onInitCallbacks.get(r)??new Set;i.add(e),this.onInitCallbacks.set(r,i);let s=this.instances.get(r);return s&&e(s,r),()=>{i.delete(e)}}invokeOnInitCallbacks(e,t){let r=this.onInitCallbacks.get(t);if(r)for(let i of r)try{i(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:qw(e),options:t}),this.instances.set(e,r),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=Yn){return this.component?this.component.multipleInstances?e:Yn:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function qw(n){return n===Yn?void 0:n}function jw(n){return n.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fo=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new Uc(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zw=[],Ie;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(Ie||(Ie={}));var $w={debug:Ie.DEBUG,verbose:Ie.VERBOSE,info:Ie.INFO,warn:Ie.WARN,error:Ie.ERROR,silent:Ie.SILENT},Gw=Ie.INFO,Kw={[Ie.DEBUG]:"log",[Ie.VERBOSE]:"log",[Ie.INFO]:"info",[Ie.WARN]:"warn",[Ie.ERROR]:"error"},Ww=(n,e,...t)=>{if(e<n.logLevel)return;let r=new Date().toISOString(),i=Kw[e];if(i)console[i](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},bn=class{constructor(e){this.name=e,this._logLevel=Gw,this._logHandler=Ww,this._userLogHandler=null,zw.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in Ie))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?$w[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,Ie.DEBUG,...e),this._logHandler(this,Ie.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,Ie.VERBOSE,...e),this._logHandler(this,Ie.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,Ie.INFO,...e),this._logHandler(this,Ie.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,Ie.WARN,...e),this._logHandler(this,Ie.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,Ie.ERROR,...e),this._logHandler(this,Ie.ERROR,...e)}};var Hw=(n,e)=>e.some(t=>n instanceof t),Jf,Yf;function Qw(){return Jf||(Jf=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Jw(){return Yf||(Yf=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var Xf=new WeakMap,qc=new WeakMap,Zf=new WeakMap,Bc=new WeakMap,zc=new WeakMap;function Yw(n){let e=new Promise((t,r)=>{let i=()=>{n.removeEventListener("success",s),n.removeEventListener("error",a)},s=()=>{t($t(n.result)),i()},a=()=>{r(n.error),i()};n.addEventListener("success",s),n.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&Xf.set(t,n)}).catch(()=>{}),zc.set(e,n),e}function Xw(n){if(qc.has(n))return;let e=new Promise((t,r)=>{let i=()=>{n.removeEventListener("complete",s),n.removeEventListener("error",a),n.removeEventListener("abort",a)},s=()=>{t(),i()},a=()=>{r(n.error||new DOMException("AbortError","AbortError")),i()};n.addEventListener("complete",s),n.addEventListener("error",a),n.addEventListener("abort",a)});qc.set(n,e)}var jc={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return qc.get(n);if(e==="objectStoreNames")return n.objectStoreNames||Zf.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return $t(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function ep(n){jc=n(jc)}function Zw(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let r=n.call(po(this),e,...t);return Zf.set(r,e.sort?e.sort():[e]),$t(r)}:Jw().includes(n)?function(...e){return n.apply(po(this),e),$t(Xf.get(this))}:function(...e){return $t(n.apply(po(this),e))}}function eI(n){return typeof n=="function"?Zw(n):(n instanceof IDBTransaction&&Xw(n),Hw(n,Qw())?new Proxy(n,jc):n)}function $t(n){if(n instanceof IDBRequest)return Yw(n);if(Bc.has(n))return Bc.get(n);let e=eI(n);return e!==n&&(Bc.set(n,e),zc.set(e,n)),e}var po=n=>zc.get(n);function np(n,e,{blocked:t,upgrade:r,blocking:i,terminated:s}={}){let a=indexedDB.open(n,e),c=$t(a);return r&&a.addEventListener("upgradeneeded",u=>{r($t(a.result),u.oldVersion,u.newVersion,$t(a.transaction),u)}),t&&a.addEventListener("blocked",u=>t(u.oldVersion,u.newVersion,u)),c.then(u=>{s&&u.addEventListener("close",()=>s()),i&&u.addEventListener("versionchange",l=>i(l.oldVersion,l.newVersion,l))}).catch(()=>{}),c}var tI=["get","getKey","getAll","getAllKeys","count"],nI=["put","add","delete","clear"],$c=new Map;function tp(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if($c.get(e))return $c.get(e);let t=e.replace(/FromIndex$/,""),r=e!==t,i=nI.includes(t);if(!(t in(r?IDBIndex:IDBObjectStore).prototype)||!(i||tI.includes(t)))return;let s=async function(a,...c){let u=this.transaction(a,i?"readwrite":"readonly"),l=u.store;return r&&(l=l.index(c.shift())),(await Promise.all([l[t](...c),i&&u.done]))[0]};return $c.set(e,s),s}ep(n=>({...n,get:(e,t,r)=>tp(e,t)||n.get(e,t,r),has:(e,t)=>!!tp(e,t)||n.has(e,t)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Kc=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(rI(t)){let r=t.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(t=>t).join(" ")}};function rI(n){return n.getComponent()?.type==="VERSION"}var Wc="@firebase/app",rp="0.14.6";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rn=new bn("@firebase/app"),iI="@firebase/app-compat",sI="@firebase/analytics-compat",oI="@firebase/analytics",aI="@firebase/app-check-compat",cI="@firebase/app-check",uI="@firebase/auth",lI="@firebase/auth-compat",hI="@firebase/database",dI="@firebase/data-connect",fI="@firebase/database-compat",pI="@firebase/functions",mI="@firebase/functions-compat",gI="@firebase/installations",yI="@firebase/installations-compat",_I="@firebase/messaging",wI="@firebase/messaging-compat",II="@firebase/performance",vI="@firebase/performance-compat",EI="@firebase/remote-config",TI="@firebase/remote-config-compat",bI="@firebase/storage",AI="@firebase/storage-compat",SI="@firebase/firestore",RI="@firebase/ai",kI="@firebase/firestore-compat",PI="firebase",CI="12.6.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Hc="[DEFAULT]",NI={[Wc]:"fire-core",[iI]:"fire-core-compat",[oI]:"fire-analytics",[sI]:"fire-analytics-compat",[cI]:"fire-app-check",[aI]:"fire-app-check-compat",[uI]:"fire-auth",[lI]:"fire-auth-compat",[hI]:"fire-rtdb",[dI]:"fire-data-connect",[fI]:"fire-rtdb-compat",[pI]:"fire-fn",[mI]:"fire-fn-compat",[gI]:"fire-iid",[yI]:"fire-iid-compat",[_I]:"fire-fcm",[wI]:"fire-fcm-compat",[II]:"fire-perf",[vI]:"fire-perf-compat",[EI]:"fire-rc",[TI]:"fire-rc-compat",[bI]:"fire-gcs",[AI]:"fire-gcs-compat",[SI]:"fire-fst",[kI]:"fire-fst-compat",[RI]:"fire-vertex","fire-js":"fire-js",[PI]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mo=new Map,DI=new Map,Qc=new Map;function ip(n,e){try{n.container.addComponent(e)}catch(t){rn.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function Sn(n){let e=n.name;if(Qc.has(e))return rn.debug(`There were multiple attempts to register component ${e}.`),!1;Qc.set(e,n);for(let t of mo.values())ip(t,n);for(let t of DI.values())ip(t,n);return!0}function go(n,e){let t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function St(n){return n==null?!1:n.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xI={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},An=new tn("app","Firebase",xI);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Jc=class{constructor(e,t,r){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new At("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw An.create("app-deleted",{appName:this._name})}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Mr=CI;function Zc(n,e={}){let t=n;typeof e!="object"&&(e={name:e});let r={name:Hc,automaticDataCollectionEnabled:!0,...e},i=r.name;if(typeof i!="string"||!i)throw An.create("bad-app-name",{appName:String(i)});if(t||(t=Vc()),!t)throw An.create("no-options");let s=mo.get(i);if(s){if(nn(t,s.options)&&nn(r,s.config))return s;throw An.create("duplicate-app",{appName:i})}let a=new fo(i);for(let u of Qc.values())a.addComponent(u);let c=new Jc(t,r,a);return mo.set(i,c),c}function eu(n=Hc){let e=mo.get(n);if(!e&&n===Hc&&Vc())return Zc();if(!e)throw An.create("no-app",{appName:n});return e}function Vt(n,e,t){let r=NI[n]??n;t&&(r+=`-${t}`);let i=r.match(/\s|\//),s=e.match(/\s|\//);if(i||s){let a=[`Unable to register library "${r}" with version "${e}":`];i&&a.push(`library name "${r}" contains illegal characters (whitespace or "/")`),i&&s&&a.push("and"),s&&a.push(`version name "${e}" contains illegal characters (whitespace or "/")`),rn.warn(a.join(" "));return}Sn(new At(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var OI="firebase-heartbeat-database",VI=1,$i="firebase-heartbeat-store",Gc=null;function cp(){return Gc||(Gc=np(OI,VI,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore($i)}catch(t){console.warn(t)}}}}).catch(n=>{throw An.create("idb-open",{originalErrorMessage:n.message})})),Gc}async function MI(n){try{let t=(await cp()).transaction($i),r=await t.objectStore($i).get(up(n));return await t.done,r}catch(e){if(e instanceof gt)rn.warn(e.message);else{let t=An.create("idb-get",{originalErrorMessage:e?.message});rn.warn(t.message)}}}async function sp(n,e){try{let r=(await cp()).transaction($i,"readwrite");await r.objectStore($i).put(e,up(n)),await r.done}catch(t){if(t instanceof gt)rn.warn(t.message);else{let r=An.create("idb-set",{originalErrorMessage:t?.message});rn.warn(r.message)}}}function up(n){return`${n.name}!${n.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var LI=1024,FI=30,Yc=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new Xc(t),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){try{let t=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),r=op();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===r||this._heartbeatsCache.heartbeats.some(i=>i.date===r))return;if(this._heartbeatsCache.heartbeats.push({date:r,agent:t}),this._heartbeatsCache.heartbeats.length>FI){let i=BI(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(i,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){rn.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";let e=op(),{heartbeatsToSend:t,unsentEntries:r}=UI(this._heartbeatsCache.heartbeats),i=zi(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,r.length>0?(this._heartbeatsCache.heartbeats=r,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(e){return rn.warn(e),""}}};function op(){return new Date().toISOString().substring(0,10)}function UI(n,e=LI){let t=[],r=n.slice();for(let i of n){let s=t.find(a=>a.agent===i.agent);if(s){if(s.dates.push(i.date),ap(t)>e){s.dates.pop();break}}else if(t.push({agent:i.agent,dates:[i.date]}),ap(t)>e){t.pop();break}r=r.slice(1)}return{heartbeatsToSend:t,unsentEntries:r}}var Xc=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Fc()?Hf().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await MI(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){let r=await this.read();return sp(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){let r=await this.read();return sp(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}};function ap(n){return zi(JSON.stringify({version:2,heartbeats:n})).length}function BI(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let r=1;r<n.length;r++)n[r].date<t&&(t=n[r].date,e=r);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qI(n){Sn(new At("platform-logger",e=>new Kc(e),"PRIVATE")),Sn(new At("heartbeat",e=>new Yc(e),"PRIVATE")),Vt(Wc,rp,n),Vt(Wc,rp,"esm2020"),Vt("fire-js","")}qI("");var jI="firebase",zI="12.6.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Vt(jI,zI,"app");var yo;async function $I(n){if(yo)return yo;let e=await fetch(new URL("../daily/index.html",location.href),{referrerPolicy:"no-referrer"}),t=(await e.text()).match(/<script id="word-data"[^>]*>([^<]+)<\/script>/)?.[1];if(!e.ok||!t)throw Error("\uB370\uC77C\uB9AC \uAD50\uC7AC\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694.");return yo=await tu(t,n),yo}async function tu(n,e){let t=a=>Uint8Array.from(atob(a),c=>c.charCodeAt(0)),r=await crypto.subtle.importKey("raw",t(e.replace(/-/g,"+").replace(/_/g,"/")),"AES-GCM",!1,["decrypt"]),i=t(n),s=await crypto.subtle.decrypt({name:"AES-GCM",iv:i.slice(0,12)},r,i.slice(12));return JSON.parse(new TextDecoder().decode(s))}function GI(n,e,t){let r=e?.classes[0].subjects.find(l=>l.bookName===n.book&&l.unit===(n.baseUnit||n.unit)),i=e?.editions?.find(l=>l.name===n.book&&(l.editionId||l.updatedAt||l.fileName)===r?.edition),s=t[r?.bookKey||n.book],a=i?.db||(!r||s?.source===r.edition)&&s?.db,c={words:n.words,count:n.words.length};if(!a)return c;let u=[];for(let[l,p]of n.ranges||[[n.start,n.end]]){if(!Number.isInteger(l)||!Number.isInteger(p)||l<1||p<l||p-l>1e3)return c;for(let y=l;y<=p;y++){if(!Array.isArray(a[y]))return c;u.push(...a[y])}}return n.words.every(([l,p])=>u.some(y=>y[0]===l&&y[1]===p))?{...c,words:u}:c}async function nu(n,e,t){if(!n.length)return[];let r=await $I(t);return n.map(i=>GI(i,e,r))}function Gi(n){let e=Array.from(n);for(let t=e.length-1;t>0;t--){let r=Math.floor(Math.random()*(t+1));[e[t],e[r]]=[e[r],e[t]]}return e}var Ki=n=>n.trim().toLowerCase();function lp(n){let e=new Map;for(let{words:t}of n)for(let[r,i]of t){let s=Ki(r);e.has(s)||e.set(s,new Set),e.get(s).add(i)}return e}function Lr(n,e=[]){let t=lp(n),r=[];for(let{words:s,count:a}of n){let c=new Set(s.map(y=>y[1])),u=new Map(Gi(s).map(y=>[Ki(y[0]),y])),l=Gi(u.values()),p=l.slice(0,a);if(l.length>a&&p.every(([y])=>e.some(A=>A.word===y))){let y=l.slice(a).find(([A])=>!e.some(b=>b.word===A));y&&(p[0]=y)}for(let[y,A]of p){let b=Gi(c).filter(k=>!t.get(Ki(y)).has(k));if(!b.length)throw Error("\uAC1D\uAD00\uC2DD \uBCF4\uAE30\uB97C \uB9CC\uB4E4 \uC218 \uC788\uB3C4\uB85D \uB2E4\uB978 \uB73B\uC774 \uC788\uB294 \uBC94\uC704\uB97C \uC120\uD0DD\uD558\uC138\uC694.");r.push({word:y,choices:Gi([A,...b.slice(0,3)])})}}let i=Gi(r);return i.length>1&&i.every((s,a)=>s.word===e[a]?.word)&&i.push(i.shift()),i}function hp(n,e,{groups:t,key:r}={}){let i=t&&lp(t),s=[];return n.forEach((a,c)=>{let u=Number.isInteger(e[c])?a.choices[e[c]]??null:null,l=i?a.choices.find(y=>i.get(Ki(a.word))?.has(y))??null:a.choices[r?.[c]]??null;(i?u!==null&&!!i.get(Ki(a.word))?.has(u):Number.isInteger(e[c])&&e[c]===r?.[c])||s.push({word:a.word,chosen:u,answer:l})}),s}var _o="\uC218\uC5C5 \uBC18\uC774 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4. \uC0C8 \uBC18 \uC218\uC5C5\uC5D0 \uB4E4\uC5B4\uAC00\uB824\uBA74 \uC785\uAD6C QR\uC744 \uB2E4\uC2DC \uC2A4\uCE94\uD558\uAC70\uB098 \uC0C8 \uBC18 \uB9C1\uD06C\uB85C \uC785\uC2E4\uD558\uC138\uC694.",ru="\uC624\uB298 \uC785\uC2E4\xB7\uC751\uC2DC\uAC00 \uB9C8\uAC10\uB418\uC5C8\uC2B5\uB2C8\uB2E4.",dp="\uAD50\uC2E4\uC5D0 \uD45C\uC2DC\uB41C \uC778\uC99D\uBC88\uD638 6\uC790\uB9AC\uB97C \uC785\uB825\uD558\uC138\uC694.",fp="\uC774\uBBF8 \uCC98\uB9AC\uD55C \uB2F5\uC548\uC785\uB2C8\uB2E4.",pp="\uC751\uC2DC \uC0C1\uD0DC\uB97C \uD655\uC778\uD558\uC138\uC694.",mp=n=>String(n||"").startsWith("n:");function gp(n,e,t){return(mp(n)?"\uC774\uB984\xB7\uC804\uD654\uBC88\uD638 \uB4B7 4\uC790\uB9AC\uB85C \uC624\uB298 \uC218\uC5C5\uC744 \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uD655\uC778\uD558\uACE0, \uB9DE\uAC8C \uC785\uB825\uD588\uB2E4\uBA74 \uC120\uC0DD\uB2D8\uAED8 \uB9D0\uC500\uD574 \uC8FC\uC138\uC694(\uB4B7\uC790\uB9AC \uBBF8\uB4F1\uB85D\xB7\uBC88\uD638 \uBCC0\uACBD \uB4F1).":"\uC785\uC2E4\uBC88\uD638\uC640 \uAD50\uC2E4 \uC778\uC99D\uBC88\uD638\uB97C \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694.")+(e?" \uC624\uB298 \uBC18\uBCC4 QR\uB85C \uCD9C\uC11D\uC744 \uC5F0 \uBC18\uC774\uBA74 \uAD50\uC2E4 \uD654\uBA74\uC758 QR\uC744 \uC2A4\uCE94\uD558\uC138\uC694.":t?" \uC785\uAD6C \uD0DC\uBE14\uB9BF\uC744 \uC4F0\uB294 \uBD84\uC6D0\uC740 \uD0DC\uBE14\uB9BF QR\uC744 \uC2A4\uCE94\uD558\uC138\uC694.":"")}var yp=(n,e)=>e?"QR \uC720\uD6A8 \uC2DC\uAC04\uC774 \uC9C0\uB0AC\uC2B5\uB2C8\uB2E4. \uC785\uAD6C \uD0DC\uBE14\uB9BF\uC758 QR\uC744 \uD55C \uBC88 \uB354 \uC2A4\uCE94\uD558\uBA74 \uBC29\uAE08 \uC785\uB825\uD55C \uB0B4\uC6A9\uC73C\uB85C \uBC14\uB85C \uC785\uC2E4\uB429\uB2C8\uB2E4.":(mp(n)?"\uC774\uB984\xB7\uB4B7\uC790\uB9AC\uB098":"\uC785\uC2E4\uBC88\uD638\uB098")+" \uAD50\uC2E4 \uC778\uC99D\uBC88\uD638\uAC00 \uB2E4\uB974\uAC70\uB098 \uC218\uC5C5\uC774 \uB9C8\uAC10\uB418\uC5C8\uC2B5\uB2C8\uB2E4.";function _p(n,{branch:e,room:t,active:r,time:i}){let s=n.scores.length+1;return{id:n.id,name:n.name,day:n.date,classLabel:e+" "+n.classroom,title:n.questions.length?"\uC5B4\uD718 \uB370\uC77C\uB9AC":"",room:n.link||t,opened:!0,count:n.questions.length,arrived:i(n.arrived),submitted:n.submitted?i(n.submitted):null,scores:n.scores,cutoff:n.cutoff,pending:n.pending,review:n.pending?[]:n.review||[],attempt:r===iu(n)&&n.canSubmit&&!n.pending?{id:s,number:s,questions:n.questions}:null}}var iu=n=>n.room+":"+(n.scores.length+1);function wp(n,{groups:e,key:t}){let r=hp(n.questions,n.answers,e?{groups:e}:{key:t}),i=n.questions.length,s=Math.round(100*(i-r.length)/i),a=s>=n.cutoff,c=!!e||a;return{score:s,wrong:r.map(u=>u.word),meanings:Object.fromEntries(r.filter(u=>u.answer).map(u=>[u.word,u.answer])),next:{review:r.map(u=>({word:u.word,chosen:u.chosen,answer:c?u.answer:null})),...e&&!a?{questions:Lr(e,n.questions)}:{}}}}var Ip=(n,e,t)=>!!n.length&&(e.at(-1)??-1)<t;var od=Tn(Wi());/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Lp(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var Fp=Lp,Up=new tn("auth","Firebase",Lp());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bo=new bn("@firebase/auth");function KI(n,...e){bo.logLevel<=Ie.WARN&&bo.warn(`Auth (${Mr}): ${n}`,...e)}function Eo(n,...e){bo.logLevel<=Ie.ERROR&&bo.error(`Auth (${Mr}): ${n}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function sn(n,...e){throw Pu(n,...e)}function Ur(n,...e){return Pu(n,...e)}function Bp(n,e,t){let r={...Fp(),[e]:t};return new tn("auth","Firebase",r).create(e,{appName:n.name})}function Zn(n){return Bp(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function Pu(n,...e){if(typeof n!="string"){let t=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=n.name),n._errorFactory.create(t,...r)}return Up.create(n,...e)}function de(n,e,...t){if(!n)throw Pu(e,...t)}function Gt(n){let e="INTERNAL ASSERTION FAILED: "+n;throw Eo(e),new Error(e)}function er(n,e){n||Gt(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function WI(){return Tp()==="http:"||Tp()==="https:"}function Tp(){return typeof self<"u"&&self.location?.protocol||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function HI(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(WI()||$f()||"connection"in navigator)?navigator.onLine:!0}function QI(){if(typeof navigator>"u")return null;let n=navigator;return n.languages&&n.languages[0]||n.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var tr=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,er(t>e,"Short delay should be less than long delay!"),this.isMobile=jf()||Gf()}get(){return HI()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function JI(n,e){er(n.emulator,"Emulator should always be set here");let{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ao=class{static initialize(e,t,r){this.fetchImpl=e,t&&(this.headersImpl=t),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Gt("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Gt("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Gt("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var YI={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var XI=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],ZI=new tr(3e4,6e4);function Xe(n,e){return n.tenantId&&!e.tenantId?{...e,tenantId:n.tenantId}:e}async function lt(n,e,t,r,i={}){return qp(n,i,async()=>{let s={},a={};r&&(e==="GET"?a=r:s={body:JSON.stringify(r)});let c=ho({key:n.config.apiKey,...a}).slice(1),u=await n._getAdditionalHeaders();u["Content-Type"]="application/json",n.languageCode&&(u["X-Firebase-Locale"]=n.languageCode);let l={method:e,headers:u,...s};return zf()||(l.referrerPolicy="no-referrer"),n.emulatorConfig&&Jn(n.emulatorConfig.host)&&(l.credentials="include"),Ao.fetch()(await jp(n,n.config.apiHost,t,c),l)})}async function qp(n,e,t){n._canInitEmulator=!1;let r={...YI,...e};try{let i=new lu(n),s=await Promise.race([t(),i.promise]);i.clearNetworkTimeout();let a=await s.json();if("needConfirmation"in a)throw Qi(n,"account-exists-with-different-credential",a);if(s.ok&&!("errorMessage"in a))return a;{let c=s.ok?a.errorMessage:a.error.message,[u,l]=c.split(" : ");if(u==="FEDERATED_USER_ID_ALREADY_LINKED")throw Qi(n,"credential-already-in-use",a);if(u==="EMAIL_EXISTS")throw Qi(n,"email-already-in-use",a);if(u==="USER_DISABLED")throw Qi(n,"user-disabled",a);let p=r[u]||u.toLowerCase().replace(/[_\s]+/g,"-");if(l)throw Bp(n,p,l);sn(n,p)}}catch(i){if(i instanceof gt)throw i;sn(n,"network-request-failed",{message:String(i)})}}async function or(n,e,t,r,i={}){let s=await lt(n,e,t,r,i);return"mfaPendingCredential"in s&&sn(n,"multi-factor-auth-required",{_serverResponse:s}),s}async function jp(n,e,t,r){let i=`${e}${t}?${r}`,s=n,a=s.config.emulator?JI(n.config,i):`${n.config.apiScheme}://${i}`;return XI.includes(t)&&(await s._persistenceManagerAvailable,s._getPersistenceType()==="COOKIE")?s._getPersistence()._getFinalTarget(a).toString():a}function ev(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var lu=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,r)=>{this.timer=setTimeout(()=>r(Ur(this.auth,"network-request-failed")),ZI.get())})}};function Qi(n,e,t){let r={appName:n.name};t.email&&(r.email=t.email),t.phoneNumber&&(r.phoneNumber=t.phoneNumber);let i=Ur(n,e,r);return i.customData._tokenResponse=t,i}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bp(n){return n!==void 0&&n.enterprise!==void 0}var So=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return ev(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function zp(n,e){return lt(n,"GET","/v2/recaptchaConfig",Xe(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function tv(n,e){return lt(n,"POST","/v1/accounts:delete",e)}async function Ro(n,e){return lt(n,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ji(n){if(n)try{let e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function $p(n,e=!1){let t=ze(n),r=await t.getIdToken(e),i=Cu(r);de(i&&i.exp&&i.auth_time&&i.iat,t.auth,"internal-error");let s=typeof i.firebase=="object"?i.firebase:void 0,a=s?.sign_in_provider;return{claims:i,token:r,authTime:Ji(su(i.auth_time)),issuedAtTime:Ji(su(i.iat)),expirationTime:Ji(su(i.exp)),signInProvider:a||null,signInSecondFactor:s?.sign_in_second_factor||null}}function su(n){return Number(n)*1e3}function Cu(n){let[e,t,r]=n.split(".");if(e===void 0||t===void 0||r===void 0)return Eo("JWT malformed, contained fewer than 3 sections"),null;try{let i=uo(t);return i?JSON.parse(i):(Eo("Failed to decode base64 JWT payload"),null)}catch(i){return Eo("Caught error parsing JWT payload as JSON",i?.toString()),null}}function Ap(n){let e=Cu(n);return de(e,"internal-error"),de(typeof e.exp<"u","internal-error"),de(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function es(n,e,t=!1){if(t)return e;try{return await e}catch(r){throw r instanceof gt&&nv(r)&&n.auth.currentUser===n&&await n.auth.signOut(),r}}function nv({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var hu=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){if(e){let t=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),t}else{this.errorBackoff=3e4;let r=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,r)}}schedule(e=!1){if(!this.isRunning)return;let t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){e?.code==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ts=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=Ji(this.lastLoginAt),this.creationTime=Ji(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ko(n){let e=n.auth,t=await n.getIdToken(),r=await es(n,Ro(e,{idToken:t}));de(r?.users.length,e,"internal-error");let i=r.users[0];n._notifyReloadListener(i);let s=i.providerUserInfo?.length?Kp(i.providerUserInfo):[],a=rv(n.providerData,s),c=n.isAnonymous,u=!(n.email&&i.passwordHash)&&!a?.length,l=c?u:!1,p={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:a,metadata:new ts(i.createdAt,i.lastLoginAt),isAnonymous:l};Object.assign(n,p)}async function Gp(n){let e=ze(n);await ko(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function rv(n,e){return[...n.filter(r=>!e.some(i=>i.providerId===r.providerId)),...e]}function Kp(n){return n.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function iv(n,e){let t=await qp(n,{},async()=>{let r=ho({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:s}=n.config,a=await jp(n,i,"/v1/token",`key=${s}`),c=await n._getAdditionalHeaders();c["Content-Type"]="application/x-www-form-urlencoded";let u={method:"POST",headers:c,body:r};return n.emulatorConfig&&Jn(n.emulatorConfig.host)&&(u.credentials="include"),Ao.fetch()(a,u)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function sv(n,e){return lt(n,"POST","/v2/accounts:revokeToken",Xe(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yi=class n{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){de(e.idToken,"internal-error"),de(typeof e.idToken<"u","internal-error"),de(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Ap(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){de(e.length!==0,"internal-error");let t=Ap(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(de(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:r,refreshToken:i,expiresIn:s}=await iv(e,t);this.updateTokensAndExpiration(r,i,Number(s))}updateTokensAndExpiration(e,t,r){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,t){let{refreshToken:r,accessToken:i,expirationTime:s}=t,a=new n;return r&&(de(typeof r=="string","internal-error",{appName:e}),a.refreshToken=r),i&&(de(typeof i=="string","internal-error",{appName:e}),a.accessToken=i),s&&(de(typeof s=="number","internal-error",{appName:e}),a.expirationTime=s),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new n,this.toJSON())}_performRefresh(){return Gt("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Rn(n,e){de(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}var kn=class n{constructor({uid:e,auth:t,stsTokenManager:r,...i}){this.providerId="firebase",this.proactiveRefresh=new hu(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new ts(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){let t=await es(this,this.stsTokenManager.getToken(this.auth,e));return de(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return $p(this,e)}reload(){return Gp(this)}_assign(e){this!==e&&(de(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){let t=new n({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){de(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),t&&await ko(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(St(this.auth.app))return Promise.reject(Zn(this.auth));let e=await this.getIdToken();return await es(this,tv(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){let r=t.displayName??void 0,i=t.email??void 0,s=t.phoneNumber??void 0,a=t.photoURL??void 0,c=t.tenantId??void 0,u=t._redirectEventId??void 0,l=t.createdAt??void 0,p=t.lastLoginAt??void 0,{uid:y,emailVerified:A,isAnonymous:b,providerData:k,stsTokenManager:P}=t;de(y&&P,e,"internal-error");let O=Yi.fromJSON(this.name,P);de(typeof y=="string",e,"internal-error"),Rn(r,e.name),Rn(i,e.name),de(typeof A=="boolean",e,"internal-error"),de(typeof b=="boolean",e,"internal-error"),Rn(s,e.name),Rn(a,e.name),Rn(c,e.name),Rn(u,e.name),Rn(l,e.name),Rn(p,e.name);let U=new n({uid:y,auth:e,email:i,emailVerified:A,displayName:r,isAnonymous:b,photoURL:a,phoneNumber:s,tenantId:c,stsTokenManager:O,createdAt:l,lastLoginAt:p});return k&&Array.isArray(k)&&(U.providerData=k.map(C=>({...C}))),u&&(U._redirectEventId=u),U}static async _fromIdTokenResponse(e,t,r=!1){let i=new Yi;i.updateFromServerResponse(t);let s=new n({uid:t.localId,auth:e,stsTokenManager:i,isAnonymous:r});return await ko(s),s}static async _fromGetAccountInfoResponse(e,t,r){let i=t.users[0];de(i.localId!==void 0,"internal-error");let s=i.providerUserInfo!==void 0?Kp(i.providerUserInfo):[],a=!(i.email&&i.passwordHash)&&!s?.length,c=new Yi;c.updateFromIdToken(r);let u=new n({uid:i.localId,auth:e,stsTokenManager:c,isAnonymous:a}),l={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:s,metadata:new ts(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!s?.length};return Object.assign(u,l),u}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Sp=new Map;function Xn(n){er(n instanceof Function,"Expected a class definition");let e=Sp.get(n);return e?(er(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,Sp.set(n,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Po=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};Po.type="NONE";var du=Po;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ou(n,e,t){return`firebase:${n}:${e}:${t}`}var Co=class n{constructor(e,t,r){this.persistence=e,this.auth=t,this.userKey=r;let{config:i,name:s}=this.auth;this.fullUserKey=ou(this.userKey,i.apiKey,s),this.fullPersistenceKey=ou("persistence",i.apiKey,s),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await Ro(this.auth,{idToken:e}).catch(()=>{});return t?kn._fromGetAccountInfoResponse(this.auth,t,e):null}return kn._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,r="authUser"){if(!t.length)return new n(Xn(du),e,r);let i=(await Promise.all(t.map(async l=>{if(await l._isAvailable())return l}))).filter(l=>l),s=i[0]||Xn(du),a=ou(r,e.config.apiKey,e.name),c=null;for(let l of t)try{let p=await l._get(a);if(p){let y;if(typeof p=="string"){let A=await Ro(e,{idToken:p}).catch(()=>{});if(!A)break;y=await kn._fromGetAccountInfoResponse(e,A,p)}else y=kn._fromJSON(e,p);l!==s&&(c=y),s=l;break}}catch{}let u=i.filter(l=>l._shouldAllowMigration);return!s._shouldAllowMigration||!u.length?new n(s,e,r):(s=u[0],c&&await s._set(a,c.toJSON()),await Promise.all(t.map(async l=>{if(l!==s)try{await l._remove(a)}catch{}})),new n(s,e,r))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Rp(n){let e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(Wp(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(ov(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(Qp(e))return"Blackberry";if(Jp(e))return"Webos";if(av(e))return"Safari";if((e.includes("chrome/")||cv(e))&&!e.includes("edge/"))return"Chrome";if(Hp(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=n.match(t);if(r?.length===2)return r[1]}return"Other"}function ov(n=rt()){return/firefox\//i.test(n)}function av(n=rt()){let e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function cv(n=rt()){return/crios\//i.test(n)}function Wp(n=rt()){return/iemobile/i.test(n)}function Hp(n=rt()){return/android/i.test(n)}function Qp(n=rt()){return/blackberry/i.test(n)}function Jp(n=rt()){return/webos/i.test(n)}function uv(n=rt()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function lv(){return Kf()&&document.documentMode===10}function hv(n=rt()){return uv(n)||Hp(n)||Jp(n)||Qp(n)||/windows phone/i.test(n)||Wp(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Yp(n,e=[]){let t;switch(n){case"Browser":t=Rp(rt());break;case"Worker":t=`${Rp(rt())}-${n}`;break;default:t=n}let r=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Mr}/${r}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fu=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let r=s=>new Promise((a,c)=>{try{let u=e(s);a(u)}catch(u){c(u)}});r.onAbort=t,this.queue.push(r);let i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let r of this.queue)await r(e),r.onAbort&&t.push(r.onAbort)}catch(r){t.reverse();for(let i of t)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r?.message})}}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function dv(n,e={}){return lt(n,"GET","/v2/passwordPolicy",Xe(n,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fv=6,pu=class{constructor(e){let t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??fv,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join("")??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){let t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){let r=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;r&&(t.meetsMinPasswordLength=e.length>=r),i&&(t.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let r;for(let i=0;i<e.length;i++)r=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(t,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,t,r,i,s){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=s))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mu=class{constructor(e,t,r,i){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=r,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new No(this),this.idTokenSubscription=new No(this),this.beforeStateQueue=new fu(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Up,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise(s=>this._resolvePersistenceManagerAvailable=s)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=Xn(t)),this._initializationPromise=this.queue(async()=>{if(!this._deleted&&(this.persistenceManager=await Co.create(this,e),this._resolvePersistenceManagerAvailable?.(),!this._deleted)){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=this.currentUser?.uid||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{let t=await Ro(this,{idToken:e}),r=await kn._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(r)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if(St(this.app)){let s=this.app.settings.authIdToken;return s?new Promise(a=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(s).then(a,a))}):this.directlySetCurrentUser(null)}let t=await this.assertedPersistence.getCurrentUser(),r=t,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let s=this.redirectUser?._redirectEventId,a=r?._redirectEventId,c=await this.tryRedirectSignIn(e);(!s||s===a)&&c?.user&&(r=c.user,i=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(r)}catch(s){r=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(s))}return r?this.reloadAndSetCurrentUserOrClear(r):this.directlySetCurrentUser(null)}return de(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r):this.reloadAndSetCurrentUserOrClear(r)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await ko(e)}catch(t){if(t?.code!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=QI()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(St(this.app))return Promise.reject(Zn(this));let t=e?ze(e):null;return t&&de(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&de(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return St(this.app)?Promise.reject(Zn(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return St(this.app)?Promise.reject(Zn(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Xn(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await dv(this),t=new pu(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new tn("auth","Firebase",e())}onAuthStateChanged(e,t,r){return this.registerStateListener(this.authStateSubscription,e,t,r)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,r){return this.registerStateListener(this.idTokenSubscription,e,t,r)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let r=this.onAuthStateChanged(()=>{r(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(r.tenantId=this.tenantId),await sv(this,r)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,t){let r=await this.getOrInitRedirectPersistenceManager(t);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&Xn(e)||this._popupRedirectResolver;de(t,this,"argument-error"),this.redirectPersistenceManager=await Co.create(this,[Xn(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);let e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,r,i){if(this._deleted)return()=>{};let s=typeof t=="function"?t:t.next.bind(t),a=!1,c=this._isInitialized?Promise.resolve():this._initializationPromise;if(de(c,this,"internal-error"),c.then(()=>{a||s(this.currentUser)}),typeof t=="function"){let u=e.addObserver(t,r,i);return()=>{a=!0,u()}}else{let u=e.addObserver(t);return()=>{a=!0,u()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return de(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=Yp(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){let e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);let t=await this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader();t&&(e["X-Firebase-Client"]=t);let r=await this._getAppCheckToken();return r&&(e["X-Firebase-AppCheck"]=r),e}async _getAppCheckToken(){if(St(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let e=await this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken();return e?.error&&KI(`Error while retrieving App Check token: ${e.error}`),e?.token}};function jr(n){return ze(n)}var No=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=Qf(t=>this.observer=t)}get next(){return de(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Nu={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function pv(n){Nu=n}function mv(n){return Nu.loadJS(n)}function gv(){return Nu.recaptchaEnterpriseScript}function yv(n){return`__${n}${Math.floor(Math.random()*1e6)}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gu=class{constructor(){this.enterprise=new yu}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},yu=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};var _v="recaptcha-enterprise",Xi="NO_RECAPTCHA",Do=class{constructor(e){this.type=_v,this.auth=jr(e)}async verify(e="verify",t=!1){async function r(s){if(!t){if(s.tenantId==null&&s._agentRecaptchaConfig!=null)return s._agentRecaptchaConfig.siteKey;if(s.tenantId!=null&&s._tenantRecaptchaConfigs[s.tenantId]!==void 0)return s._tenantRecaptchaConfigs[s.tenantId].siteKey}return new Promise(async(a,c)=>{zp(s,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(u=>{if(u.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{let l=new So(u);return s.tenantId==null?s._agentRecaptchaConfig=l:s._tenantRecaptchaConfigs[s.tenantId]=l,a(l.siteKey)}}).catch(u=>{c(u)})})}function i(s,a,c){let u=window.grecaptcha;bp(u)?u.enterprise.ready(()=>{u.enterprise.execute(s,{action:e}).then(l=>{a(l)}).catch(()=>{a(Xi)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new gu().execute("siteKey",{action:"verify"}):new Promise((s,a)=>{r(this.auth).then(c=>{if(!t&&bp(window.grecaptcha))i(c,s,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let u=gv();u.length!==0&&(u+=c),mv(u).then(()=>{i(c,s,a)}).catch(l=>{a(l)})}}).catch(c=>{a(c)})})}};async function Hi(n,e,t,r=!1,i=!1){let s=new Do(n),a;if(i)a=Xi;else try{a=await s.verify(t)}catch{a=await s.verify(t,!0)}let c={...e};if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in c){let u=c.phoneEnrollmentInfo.phoneNumber,l=c.phoneEnrollmentInfo.recaptchaToken;Object.assign(c,{phoneEnrollmentInfo:{phoneNumber:u,recaptchaToken:l,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in c){let u=c.phoneSignInInfo.recaptchaToken;Object.assign(c,{phoneSignInInfo:{recaptchaToken:u,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return c}return r?Object.assign(c,{captchaResp:a}):Object.assign(c,{captchaResponse:a}),Object.assign(c,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(c,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),c}async function Zi(n,e,t,r,i){if(i==="EMAIL_PASSWORD_PROVIDER")if(n._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let s=await Hi(n,e,t,t==="getOobCode");return r(n,s)}else return r(n,e).catch(async s=>{if(s.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let a=await Hi(n,e,t,t==="getOobCode");return r(n,a)}else return Promise.reject(s)});else if(i==="PHONE_PROVIDER")if(n._getRecaptchaConfig()?.isProviderEnabled("PHONE_PROVIDER")){let s=await Hi(n,e,t);return r(n,s).catch(async a=>{if(n._getRecaptchaConfig()?.getProviderEnforcementState("PHONE_PROVIDER")==="AUDIT"&&(a.code==="auth/missing-recaptcha-token"||a.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let c=await Hi(n,e,t,!1,!0);return r(n,c)}return Promise.reject(a)})}else{let s=await Hi(n,e,t,!1,!0);return r(n,s)}else return Promise.reject(i+" provider is not supported.")}async function wv(n){let e=jr(n),t=await zp(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),r=new So(t);e.tenantId==null?e._agentRecaptchaConfig=r:e._tenantRecaptchaConfigs[e.tenantId]=r,r.isAnyProviderEnabled()&&new Do(e).verify()}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Du(n,e){let t=go(n,"auth");if(t.isInitialized()){let i=t.getImmediate(),s=t.getOptions();if(nn(s,e??{}))return i;sn(i,"already-initialized")}return t.initialize({options:e})}function Iv(n,e){let t=e?.persistence||[],r=(Array.isArray(t)?t:[t]).map(Xn);e?.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(r,e?.popupRedirectResolver)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var nr=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return Gt("not implemented")}_getIdTokenResponse(e){return Gt("not implemented")}_linkToIdToken(e,t){return Gt("not implemented")}_getReauthenticationResolver(e){return Gt("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function vv(n,e){return lt(n,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ev(n,e){return or(n,"POST","/v1/accounts:signInWithPassword",Xe(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Tv(n,e){return or(n,"POST","/v1/accounts:signInWithEmailLink",Xe(n,e))}async function bv(n,e){return or(n,"POST","/v1/accounts:signInWithEmailLink",Xe(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ns=class n extends nr{constructor(e,t,r,i=null){super("password",r),this._email=e,this._password=t,this._tenantId=i}static _fromEmailAndPassword(e,t){return new n(e,t,"password")}static _fromEmailAndCode(e,t,r=null){return new n(e,t,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Zi(e,t,"signInWithPassword",Ev,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return Tv(e,{email:this._email,oobCode:this._password});default:sn(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let r={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Zi(e,r,"signUpPassword",vv,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return bv(e,{idToken:t,email:this._email,oobCode:this._password});default:sn(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Br(n,e){return or(n,"POST","/v1/accounts:signInWithIdp",Xe(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Av="http://localhost",rr=class n extends nr{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new n(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):sn("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:i,...s}=t;if(!r||!i)return null;let a=new n(r,i);return a.idToken=s.idToken||void 0,a.accessToken=s.accessToken||void 0,a.secret=s.secret,a.nonce=s.nonce,a.pendingToken=s.pendingToken||null,a}_getIdTokenResponse(e){let t=this.buildRequest();return Br(e,t)}_linkToIdToken(e,t){let r=this.buildRequest();return r.idToken=t,Br(e,r)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,Br(e,t)}buildRequest(){let e={requestUri:Av,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=ho(t)}return e}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function kp(n,e){return lt(n,"POST","/v1/accounts:sendVerificationCode",Xe(n,e))}async function Sv(n,e){return or(n,"POST","/v1/accounts:signInWithPhoneNumber",Xe(n,e))}async function Rv(n,e){let t=await or(n,"POST","/v1/accounts:signInWithPhoneNumber",Xe(n,e));if(t.temporaryProof)throw Qi(n,"account-exists-with-different-credential",t);return t}var kv={USER_NOT_FOUND:"user-not-found"};async function Pv(n,e){let t={...e,operation:"REAUTH"};return or(n,"POST","/v1/accounts:signInWithPhoneNumber",Xe(n,t),kv)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rs=class n extends nr{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new n({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new n({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return Sv(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return Rv(e,{idToken:t,...this._makeVerificationRequest()})}_getReauthenticationResolver(e){return Pv(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:r,verificationCode:i}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:r,code:i}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:r,phoneNumber:i,temporaryProof:s}=e;return!r&&!t&&!i&&!s?null:new n({verificationId:t,verificationCode:r,phoneNumber:i,temporaryProof:s})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Cv(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function Nv(n){let e=Or(Vr(n)).link,t=e?Or(Vr(e)).deep_link_id:null,r=Or(Vr(n)).deep_link_id;return(r?Or(Vr(r)).link:null)||r||t||e||n}var xo=class n{constructor(e){let t=Or(Vr(e)),r=t.apiKey??null,i=t.oobCode??null,s=Cv(t.mode??null);de(r&&i&&s,"argument-error"),this.apiKey=r,this.operation=s,this.code=i,this.continueUrl=t.continueUrl??null,this.languageCode=t.lang??null,this.tenantId=t.tenantId??null}static parseLink(e){let t=Nv(e);try{return new n(t)}catch{return null}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ir=class n{constructor(){this.providerId=n.PROVIDER_ID}static credential(e,t){return ns._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let r=xo.parseLink(t);return de(r,"argument-error"),ns._fromEmailAndCode(e,r.code,r.tenantId)}};ir.PROVIDER_ID="password";ir.EMAIL_PASSWORD_SIGN_IN_METHOD="password";ir.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _u=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qr=class extends _u{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var is=class n extends qr{constructor(){super("facebook.com")}static credential(e){return rr._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};is.FACEBOOK_SIGN_IN_METHOD="facebook.com";is.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ss=class n extends qr{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return rr._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:r}=e;if(!t&&!r)return null;try{return n.credential(t,r)}catch{return null}}};ss.GOOGLE_SIGN_IN_METHOD="google.com";ss.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var os=class n extends qr{constructor(){super("github.com")}static credential(e){return rr._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};os.GITHUB_SIGN_IN_METHOD="github.com";os.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var as=class n extends qr{constructor(){super("twitter.com")}static credential(e,t){return rr._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:r}=e;if(!t||!r)return null;try{return n.credential(t,r)}catch{return null}}};as.TWITTER_SIGN_IN_METHOD="twitter.com";as.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var cs=class n{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,r,i=!1){let s=await kn._fromIdTokenResponse(e,r,i),a=Pp(r);return new n({user:s,providerId:a,_tokenResponse:r,operationType:t})}static async _forOperation(e,t,r){await e._updateTokensIfNecessary(r,!0);let i=Pp(r);return new n({user:e,providerId:i,_tokenResponse:r,operationType:t})}};function Pp(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wu=class n extends gt{constructor(e,t,r,i){super(t.code,t.message),this.operationType=r,this.user=i,Object.setPrototypeOf(this,n.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,t,r,i){return new n(e,t,r,i)}};function Xp(n,e,t,r){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(s=>{throw s.code==="auth/multi-factor-auth-required"?wu._fromErrorAndOperation(n,s,e,r):s})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Dv(n,e,t=!1){let r=await es(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return cs._forOperation(n,"link",r)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function xv(n,e,t=!1){let{auth:r}=n;if(St(r.app))return Promise.reject(Zn(r));let i="reauthenticate";try{let s=await es(n,Xp(r,i,e,n),t);de(s.idToken,r,"internal-error");let a=Cu(s.idToken);de(a,r,"internal-error");let{sub:c}=a;return de(n.uid===c,r,"user-mismatch"),cs._forOperation(n,i,s)}catch(s){throw s?.code==="auth/user-not-found"&&sn(r,"user-mismatch"),s}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Zp(n,e,t=!1){if(St(n.app))return Promise.reject(Zn(n));let r="signIn",i=await Xp(n,r,e),s=await cs._fromIdTokenResponse(n,r,i);return t||await n._updateCurrentUser(s.user),s}async function em(n,e){return Zp(jr(n),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ov(n){let e=jr(n);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}function xu(n,e,t){return St(n.app)?Promise.reject(Zn(n)):em(ze(n),ir.credential(e,t)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&Ov(n),r})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ou(n){return ze(n).signOut()}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Cp(n,e){return lt(n,"POST","/v2/accounts/mfaEnrollment:start",Xe(n,e))}function Vv(n,e){return lt(n,"POST","/v2/accounts/mfaEnrollment:finalize",Xe(n,e))}function Mv(n,e){return lt(n,"POST","/v2/accounts/mfaEnrollment:start",Xe(n,e))}function Lv(n,e){return lt(n,"POST","/v2/accounts/mfaEnrollment:finalize",Xe(n,e))}var Oo="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vo=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(Oo,"1"),this.storage.removeItem(Oo),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fv=1e3,Uv=10,Iu=class extends Vo{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=hv(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let r=this.storage.getItem(t),i=this.localCache[t];r!==i&&e(t,i,r)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,c,u)=>{this.notifyListeners(a,u)});return}let r=e.key;t?this.detachListener():this.stopPolling();let i=()=>{let a=this.storage.getItem(r);!t&&this.localCache[r]===a||this.notifyListeners(r,a)},s=this.storage.getItem(r);lv()&&s!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,Uv):i()}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let i of Array.from(r))i(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:r}),!0)})},Fv)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};Iu.type="LOCAL";/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Bv=1e3;function au(n){let e=n.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),t=RegExp(`${e}=([^;]+)`);return document.cookie.match(t)?.[1]??null}function cu(n){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${n.split(":")[3]}`}var vu=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:navigator.cookieEnabled??!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=cu(e);return window.cookieStore?(await window.cookieStore.get(t))?.value:au(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let r=cu(e);document.cookie=`${r}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let r=cu(e);if(window.cookieStore){let c=(l=>{let p=l.changed.find(A=>A.name===r);p&&t(p.value),l.deleted.find(A=>A.name===r)&&t(null)}),u=()=>window.cookieStore.removeEventListener("change",c);return this.listenerUnsubscribes.set(t,u),window.cookieStore.addEventListener("change",c)}let i=au(r),s=setInterval(()=>{let c=au(r);c!==i&&(t(c),i=c)},Bv),a=()=>clearInterval(s);this.listenerUnsubscribes.set(t,a)}_removeListener(e,t){let r=this.listenerUnsubscribes.get(t);r&&(r(),this.listenerUnsubscribes.delete(t))}};vu.type="COOKIE";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Mo=class extends Vo{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};Mo.type="SESSION";var Vu=Mo;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qv(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Lo=class n{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(i=>i.isListeningto(e));if(t)return t;let r=new n(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:r,eventType:i,data:s}=t.data,a=this.handlersMap[i];if(!a?.size)return;t.ports[0].postMessage({status:"ack",eventId:r,eventType:i});let c=Array.from(a).map(async l=>l(t.origin,s)),u=await qv(c);t.ports[0].postMessage({status:"done",eventId:r,eventType:i,response:u})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};Lo.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function tm(n="",e=10){let t="";for(let r=0;r<e;r++)t+=Math.floor(Math.random()*10);return n+t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Eu=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,r=50){let i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let s,a;return new Promise((c,u)=>{let l=tm("",20);i.port1.start();let p=setTimeout(()=>{u(new Error("unsupported_event"))},r);a={messageChannel:i,onMessage(y){let A=y;if(A.data.eventId===l)switch(A.data.status){case"ack":clearTimeout(p),s=setTimeout(()=>{u(new Error("timeout"))},3e3);break;case"done":clearTimeout(s),c(A.data.response);break;default:clearTimeout(p),clearTimeout(s),u(new Error("invalid_response"));break}}},this.handlers.add(a),i.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:l,data:t},[i.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Np(){return window}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nm(){return typeof Np().WorkerGlobalScope<"u"&&typeof Np().importScripts=="function"}async function jv(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function zv(){return navigator?.serviceWorker?.controller||null}function $v(){return nm()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rm="firebaseLocalStorageDb",Gv=1,Fo="firebaseLocalStorage",im="fbase_key",sr=class{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}};function $o(n,e){return n.transaction([Fo],e?"readwrite":"readonly").objectStore(Fo)}function Kv(){let n=indexedDB.deleteDatabase(rm);return new sr(n).toPromise()}function Tu(){let n=indexedDB.open(rm,Gv);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{let r=n.result;try{r.createObjectStore(Fo,{keyPath:im})}catch(i){t(i)}}),n.addEventListener("success",async()=>{let r=n.result;r.objectStoreNames.contains(Fo)?e(r):(r.close(),await Kv(),e(await Tu()))})})}async function Dp(n,e,t){let r=$o(n,!0).put({[im]:e,value:t});return new sr(r).toPromise()}async function Wv(n,e){let t=$o(n,!1).get(e),r=await new sr(t).toPromise();return r===void 0?null:r.value}function xp(n,e){let t=$o(n,!0).delete(e);return new sr(t).toPromise()}var Hv=800,Qv=3,bu=class{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Tu(),this.db)}async _withRetries(e){let t=0;for(;;)try{let r=await this._openDb();return await e(r)}catch(r){if(t++>Qv)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return nm()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Lo._getInstance($v()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await jv(),!this.activeServiceWorker)return;this.sender=new Eu(this.activeServiceWorker);let e=await this.sender._send("ping",{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||zv()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;let e=await Tu();return await Dp(e,Oo,"1"),await xp(e,Oo),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(r=>Dp(r,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){let t=await this._withRetries(r=>Wv(r,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>xp(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){let e=await this._withRetries(i=>{let s=$o(i,!1).getAll();return new sr(s).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];let t=[],r=new Set;if(e.length!==0)for(let{fbase_key:i,value:s}of e)r.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(s)&&(this.notifyListeners(i,s),t.push(i));for(let i of Object.keys(this.localCache))this.localCache[i]&&!r.has(i)&&(this.notifyListeners(i,null),t.push(i));return t}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let i of Array.from(r))i(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),Hv)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}};bu.type="LOCAL";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Op(n,e){return lt(n,"POST","/v2/accounts/mfaSignIn:start",Xe(n,e))}function Jv(n,e){return lt(n,"POST","/v2/accounts/mfaSignIn:finalize",Xe(n,e))}function Yv(n,e){return lt(n,"POST","/v2/accounts/mfaSignIn:finalize",Xe(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Mb=yv("rcb"),Lb=new tr(3e4,6e4);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var To="recaptcha";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Xv(n,e,t){if(!n._getRecaptchaConfig())try{await wv(n)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let r;if(typeof e=="string"?r={phoneNumber:e}:r=e,"session"in r){let i=r.session;if("phoneNumber"in r){de(i.type==="enroll",n,"internal-error");let s={idToken:i.credential,phoneEnrollmentInfo:{phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await Zi(n,s,"mfaSmsEnrollment",async(l,p)=>{if(p.phoneEnrollmentInfo.captchaResponse===Xi){de(t?.type===To,l,"argument-error");let y=await uu(l,p,t);return Cp(l,y)}return Cp(l,p)},"PHONE_PROVIDER").catch(l=>Promise.reject(l))).phoneSessionInfo.sessionInfo}else{de(i.type==="signin",n,"internal-error");let s=r.multiFactorHint?.uid||r.multiFactorUid;de(s,n,"missing-multi-factor-info");let a={mfaPendingCredential:i.credential,mfaEnrollmentId:s,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await Zi(n,a,"mfaSmsSignIn",async(p,y)=>{if(y.phoneSignInInfo.captchaResponse===Xi){de(t?.type===To,p,"argument-error");let A=await uu(p,y,t);return Op(p,A)}return Op(p,y)},"PHONE_PROVIDER").catch(p=>Promise.reject(p))).phoneResponseInfo.sessionInfo}}else{let i={phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await Zi(n,i,"sendVerificationCode",async(u,l)=>{if(l.captchaResponse===Xi){de(t?.type===To,u,"argument-error");let p=await uu(u,l,t);return kp(u,p)}return kp(u,l)},"PHONE_PROVIDER").catch(u=>Promise.reject(u))).sessionInfo}}finally{t?._reset()}}async function uu(n,e,t){de(t.type===To,n,"argument-error");let r=await t.verify();de(typeof r=="string",n,"argument-error");let i={...e};if("phoneEnrollmentInfo"in i){let s=i.phoneEnrollmentInfo.phoneNumber,a=i.phoneEnrollmentInfo.captchaResponse,c=i.phoneEnrollmentInfo.clientType,u=i.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(i,{phoneEnrollmentInfo:{phoneNumber:s,recaptchaToken:r,captchaResponse:a,clientType:c,recaptchaVersion:u}}),i}else if("phoneSignInInfo"in i){let s=i.phoneSignInInfo.captchaResponse,a=i.phoneSignInInfo.clientType,c=i.phoneSignInInfo.recaptchaVersion;return Object.assign(i,{phoneSignInInfo:{recaptchaToken:r,captchaResponse:s,clientType:a,recaptchaVersion:c}}),i}else return Object.assign(i,{recaptchaToken:r}),i}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var us=class n{constructor(e){this.providerId=n.PROVIDER_ID,this.auth=jr(e)}verifyPhoneNumber(e,t){return Xv(this.auth,e,ze(t))}static credential(e,t){return rs._fromVerification(e,t)}static credentialFromResult(e){let t=e;return n.credentialFromTaggedObject(t)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:r}=e;return t&&r?rs._fromTokenResponse(t,r):null}};us.PROVIDER_ID="phone";us.PHONE_SIGN_IN_METHOD="phone";/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ls=class extends nr{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Br(e,this._buildIdpRequest())}_linkToIdToken(e,t){return Br(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return Br(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function Zv(n){return Zp(n.auth,new ls(n),n.bypassAuthState)}function eE(n){let{auth:e,user:t}=n;return de(t,e,"internal-error"),xv(t,new ls(n),n.bypassAuthState)}async function tE(n){let{auth:e,user:t}=n;return de(t,e,"internal-error"),Dv(t,new ls(n),n.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Au=class{constructor(e,t,r,i,s=!1){this.auth=e,this.resolver=r,this.user=i,this.bypassAuthState=s,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){let{urlResponse:t,sessionId:r,postBody:i,tenantId:s,error:a,type:c}=e;if(a){this.reject(a);return}let u={auth:this.auth,requestUri:t,sessionId:r,tenantId:s||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(u))}catch(l){this.reject(l)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return Zv;case"linkViaPopup":case"linkViaRedirect":return tE;case"reauthViaPopup":case"reauthViaRedirect":return eE;default:sn(this.auth,"internal-error")}}resolve(e){er(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){er(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var nE=new tr(2e3,1e4);var Su=class n extends Au{constructor(e,t,r,i,s){super(e,t,i,s),this.provider=r,this.authWindow=null,this.pollId=null,n.currentPopupAction&&n.currentPopupAction.cancel(),n.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return de(e,this.auth,"internal-error"),e}async onExecution(){er(this.filter.length===1,"Popup operations only handle one event");let e=tm();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(Ur(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(Ur(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,n.currentPopupAction=null}pollUserCancellation(){let e=()=>{if(this.authWindow?.window?.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Ur(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,nE.get())};e()}};Su.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fb=600*1e3;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ub=new tr(3e4,6e4);/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Bb=new tr(5e3,15e3);/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qb=encodeURIComponent("fac");/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Uo=class{constructor(e){this.factorId=e}_process(e,t,r){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,r);case"signin":return this._finalizeSignIn(e,t.credential);default:return Gt("unexpected MultiFactorSessionType")}}},Ru=class n extends Uo{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new n(e)}_finalizeEnroll(e,t,r){return Vv(e,{idToken:t,displayName:r,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return Jv(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},Bo=class{constructor(){}static assertion(e){return Ru._fromCredential(e)}};Bo.FACTOR_ID="phone";var qo=class{static assertionForEnrollment(e,t){return jo._fromSecret(e,t)}static assertionForSignIn(e,t){return jo._fromEnrollmentId(e,t)}static async generateSecret(e){let t=e;de(typeof t.user?.auth<"u","internal-error");let r=await Mv(t.user.auth,{idToken:t.credential,totpEnrollmentInfo:{}});return zo._fromStartTotpMfaEnrollmentResponse(r,t.user.auth)}};qo.FACTOR_ID="totp";var jo=class n extends Uo{constructor(e,t,r){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=r}static _fromSecret(e,t){return new n(t,void 0,e)}static _fromEnrollmentId(e,t){return new n(t,e)}async _finalizeEnroll(e,t,r){return de(typeof this.secret<"u",e,"argument-error"),Lv(e,{idToken:t,displayName:r,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){de(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let r={verificationCode:this.otp};return Yv(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:r})}},zo=class n{constructor(e,t,r,i,s,a,c){this.sessionInfo=a,this.auth=c,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=r,this.codeIntervalSeconds=i,this.enrollmentCompletionDeadline=s}static _fromStartTotpMfaEnrollmentResponse(e,t){return new n(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){let r=!1;return(vo(e)||vo(t))&&(r=!0),r&&(vo(e)&&(e=this.auth.currentUser?.email||"unknownuser"),vo(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function vo(n){return typeof n>"u"||n?.length===0}var Vp="@firebase/auth",Mp="1.11.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ku=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(r=>{e(r?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){de(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function rE(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function iE(n){Sn(new At("auth",(e,{options:t})=>{let r=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),s=e.getProvider("app-check-internal"),{apiKey:a,authDomain:c}=r.options;de(a&&!a.includes(":"),"invalid-api-key",{appName:r.name});let u={apiKey:a,authDomain:c,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Yp(n)},l=new mu(r,i,s,u);return Iv(l,t),l},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider("auth-internal").initialize()})),Sn(new At("auth-internal",e=>{let t=jr(e.getProvider("auth").getImmediate());return(r=>new ku(r))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),Vt(Vp,Mp,rE(n)),Vt(Vp,Mp,"esm2020")}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var sE=300,jb=Bf("authIdTokenMaxAge")||sE;function oE(){return document.getElementsByTagName("head")?.[0]??document}pv({loadJS(n){return new Promise((e,t)=>{let r=document.createElement("script");r.setAttribute("src",n),r.onload=e,r.onerror=i=>{let s=Ur("internal-error");s.customData=i,t(s)},r.type="text/javascript",r.charset="UTF-8",oE().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});iE("Browser");var sm=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},om={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var on,Mu;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(g,f){function d(){}d.prototype=f.prototype,g.F=f.prototype,g.prototype=new d,g.prototype.constructor=g,g.D=function(_,w,I){for(var E=Array(arguments.length-2),$=2;$<arguments.length;$++)E[$-2]=arguments[$];return f.prototype[w].apply(_,E)}}function t(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(r,t),r.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(g,f,d){d||(d=0);let _=Array(16);if(typeof f=="string")for(var w=0;w<16;++w)_[w]=f.charCodeAt(d++)|f.charCodeAt(d++)<<8|f.charCodeAt(d++)<<16|f.charCodeAt(d++)<<24;else for(w=0;w<16;++w)_[w]=f[d++]|f[d++]<<8|f[d++]<<16|f[d++]<<24;f=g.g[0],d=g.g[1],w=g.g[2];let I=g.g[3],E;E=f+(I^d&(w^I))+_[0]+3614090360&4294967295,f=d+(E<<7&4294967295|E>>>25),E=I+(w^f&(d^w))+_[1]+3905402710&4294967295,I=f+(E<<12&4294967295|E>>>20),E=w+(d^I&(f^d))+_[2]+606105819&4294967295,w=I+(E<<17&4294967295|E>>>15),E=d+(f^w&(I^f))+_[3]+3250441966&4294967295,d=w+(E<<22&4294967295|E>>>10),E=f+(I^d&(w^I))+_[4]+4118548399&4294967295,f=d+(E<<7&4294967295|E>>>25),E=I+(w^f&(d^w))+_[5]+1200080426&4294967295,I=f+(E<<12&4294967295|E>>>20),E=w+(d^I&(f^d))+_[6]+2821735955&4294967295,w=I+(E<<17&4294967295|E>>>15),E=d+(f^w&(I^f))+_[7]+4249261313&4294967295,d=w+(E<<22&4294967295|E>>>10),E=f+(I^d&(w^I))+_[8]+1770035416&4294967295,f=d+(E<<7&4294967295|E>>>25),E=I+(w^f&(d^w))+_[9]+2336552879&4294967295,I=f+(E<<12&4294967295|E>>>20),E=w+(d^I&(f^d))+_[10]+4294925233&4294967295,w=I+(E<<17&4294967295|E>>>15),E=d+(f^w&(I^f))+_[11]+2304563134&4294967295,d=w+(E<<22&4294967295|E>>>10),E=f+(I^d&(w^I))+_[12]+1804603682&4294967295,f=d+(E<<7&4294967295|E>>>25),E=I+(w^f&(d^w))+_[13]+4254626195&4294967295,I=f+(E<<12&4294967295|E>>>20),E=w+(d^I&(f^d))+_[14]+2792965006&4294967295,w=I+(E<<17&4294967295|E>>>15),E=d+(f^w&(I^f))+_[15]+1236535329&4294967295,d=w+(E<<22&4294967295|E>>>10),E=f+(w^I&(d^w))+_[1]+4129170786&4294967295,f=d+(E<<5&4294967295|E>>>27),E=I+(d^w&(f^d))+_[6]+3225465664&4294967295,I=f+(E<<9&4294967295|E>>>23),E=w+(f^d&(I^f))+_[11]+643717713&4294967295,w=I+(E<<14&4294967295|E>>>18),E=d+(I^f&(w^I))+_[0]+3921069994&4294967295,d=w+(E<<20&4294967295|E>>>12),E=f+(w^I&(d^w))+_[5]+3593408605&4294967295,f=d+(E<<5&4294967295|E>>>27),E=I+(d^w&(f^d))+_[10]+38016083&4294967295,I=f+(E<<9&4294967295|E>>>23),E=w+(f^d&(I^f))+_[15]+3634488961&4294967295,w=I+(E<<14&4294967295|E>>>18),E=d+(I^f&(w^I))+_[4]+3889429448&4294967295,d=w+(E<<20&4294967295|E>>>12),E=f+(w^I&(d^w))+_[9]+568446438&4294967295,f=d+(E<<5&4294967295|E>>>27),E=I+(d^w&(f^d))+_[14]+3275163606&4294967295,I=f+(E<<9&4294967295|E>>>23),E=w+(f^d&(I^f))+_[3]+4107603335&4294967295,w=I+(E<<14&4294967295|E>>>18),E=d+(I^f&(w^I))+_[8]+1163531501&4294967295,d=w+(E<<20&4294967295|E>>>12),E=f+(w^I&(d^w))+_[13]+2850285829&4294967295,f=d+(E<<5&4294967295|E>>>27),E=I+(d^w&(f^d))+_[2]+4243563512&4294967295,I=f+(E<<9&4294967295|E>>>23),E=w+(f^d&(I^f))+_[7]+1735328473&4294967295,w=I+(E<<14&4294967295|E>>>18),E=d+(I^f&(w^I))+_[12]+2368359562&4294967295,d=w+(E<<20&4294967295|E>>>12),E=f+(d^w^I)+_[5]+4294588738&4294967295,f=d+(E<<4&4294967295|E>>>28),E=I+(f^d^w)+_[8]+2272392833&4294967295,I=f+(E<<11&4294967295|E>>>21),E=w+(I^f^d)+_[11]+1839030562&4294967295,w=I+(E<<16&4294967295|E>>>16),E=d+(w^I^f)+_[14]+4259657740&4294967295,d=w+(E<<23&4294967295|E>>>9),E=f+(d^w^I)+_[1]+2763975236&4294967295,f=d+(E<<4&4294967295|E>>>28),E=I+(f^d^w)+_[4]+1272893353&4294967295,I=f+(E<<11&4294967295|E>>>21),E=w+(I^f^d)+_[7]+4139469664&4294967295,w=I+(E<<16&4294967295|E>>>16),E=d+(w^I^f)+_[10]+3200236656&4294967295,d=w+(E<<23&4294967295|E>>>9),E=f+(d^w^I)+_[13]+681279174&4294967295,f=d+(E<<4&4294967295|E>>>28),E=I+(f^d^w)+_[0]+3936430074&4294967295,I=f+(E<<11&4294967295|E>>>21),E=w+(I^f^d)+_[3]+3572445317&4294967295,w=I+(E<<16&4294967295|E>>>16),E=d+(w^I^f)+_[6]+76029189&4294967295,d=w+(E<<23&4294967295|E>>>9),E=f+(d^w^I)+_[9]+3654602809&4294967295,f=d+(E<<4&4294967295|E>>>28),E=I+(f^d^w)+_[12]+3873151461&4294967295,I=f+(E<<11&4294967295|E>>>21),E=w+(I^f^d)+_[15]+530742520&4294967295,w=I+(E<<16&4294967295|E>>>16),E=d+(w^I^f)+_[2]+3299628645&4294967295,d=w+(E<<23&4294967295|E>>>9),E=f+(w^(d|~I))+_[0]+4096336452&4294967295,f=d+(E<<6&4294967295|E>>>26),E=I+(d^(f|~w))+_[7]+1126891415&4294967295,I=f+(E<<10&4294967295|E>>>22),E=w+(f^(I|~d))+_[14]+2878612391&4294967295,w=I+(E<<15&4294967295|E>>>17),E=d+(I^(w|~f))+_[5]+4237533241&4294967295,d=w+(E<<21&4294967295|E>>>11),E=f+(w^(d|~I))+_[12]+1700485571&4294967295,f=d+(E<<6&4294967295|E>>>26),E=I+(d^(f|~w))+_[3]+2399980690&4294967295,I=f+(E<<10&4294967295|E>>>22),E=w+(f^(I|~d))+_[10]+4293915773&4294967295,w=I+(E<<15&4294967295|E>>>17),E=d+(I^(w|~f))+_[1]+2240044497&4294967295,d=w+(E<<21&4294967295|E>>>11),E=f+(w^(d|~I))+_[8]+1873313359&4294967295,f=d+(E<<6&4294967295|E>>>26),E=I+(d^(f|~w))+_[15]+4264355552&4294967295,I=f+(E<<10&4294967295|E>>>22),E=w+(f^(I|~d))+_[6]+2734768916&4294967295,w=I+(E<<15&4294967295|E>>>17),E=d+(I^(w|~f))+_[13]+1309151649&4294967295,d=w+(E<<21&4294967295|E>>>11),E=f+(w^(d|~I))+_[4]+4149444226&4294967295,f=d+(E<<6&4294967295|E>>>26),E=I+(d^(f|~w))+_[11]+3174756917&4294967295,I=f+(E<<10&4294967295|E>>>22),E=w+(f^(I|~d))+_[2]+718787259&4294967295,w=I+(E<<15&4294967295|E>>>17),E=d+(I^(w|~f))+_[9]+3951481745&4294967295,g.g[0]=g.g[0]+f&4294967295,g.g[1]=g.g[1]+(w+(E<<21&4294967295|E>>>11))&4294967295,g.g[2]=g.g[2]+w&4294967295,g.g[3]=g.g[3]+I&4294967295}r.prototype.v=function(g,f){f===void 0&&(f=g.length);let d=f-this.blockSize,_=this.C,w=this.h,I=0;for(;I<f;){if(w==0)for(;I<=d;)i(this,g,I),I+=this.blockSize;if(typeof g=="string"){for(;I<f;)if(_[w++]=g.charCodeAt(I++),w==this.blockSize){i(this,_),w=0;break}}else for(;I<f;)if(_[w++]=g[I++],w==this.blockSize){i(this,_),w=0;break}}this.h=w,this.o+=f},r.prototype.A=function(){var g=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);g[0]=128;for(var f=1;f<g.length-8;++f)g[f]=0;f=this.o*8;for(var d=g.length-8;d<g.length;++d)g[d]=f&255,f/=256;for(this.v(g),g=Array(16),f=0,d=0;d<4;++d)for(let _=0;_<32;_+=8)g[f++]=this.g[d]>>>_&255;return g};function s(g,f){var d=c;return Object.prototype.hasOwnProperty.call(d,g)?d[g]:d[g]=f(g)}function a(g,f){this.h=f;let d=[],_=!0;for(let w=g.length-1;w>=0;w--){let I=g[w]|0;_&&I==f||(d[w]=I,_=!1)}this.g=d}var c={};function u(g){return-128<=g&&g<128?s(g,function(f){return new a([f|0],f<0?-1:0)}):new a([g|0],g<0?-1:0)}function l(g){if(isNaN(g)||!isFinite(g))return y;if(g<0)return O(l(-g));let f=[],d=1;for(let _=0;g>=d;_++)f[_]=g/d|0,d*=4294967296;return new a(f,0)}function p(g,f){if(g.length==0)throw Error("number format error: empty string");if(f=f||10,f<2||36<f)throw Error("radix out of range: "+f);if(g.charAt(0)=="-")return O(p(g.substring(1),f));if(g.indexOf("-")>=0)throw Error('number format error: interior "-" character');let d=l(Math.pow(f,8)),_=y;for(let I=0;I<g.length;I+=8){var w=Math.min(8,g.length-I);let E=parseInt(g.substring(I,I+w),f);w<8?(w=l(Math.pow(f,w)),_=_.j(w).add(l(E))):(_=_.j(d),_=_.add(l(E)))}return _}var y=u(0),A=u(1),b=u(16777216);n=a.prototype,n.m=function(){if(P(this))return-O(this).m();let g=0,f=1;for(let d=0;d<this.g.length;d++){let _=this.i(d);g+=(_>=0?_:4294967296+_)*f,f*=4294967296}return g},n.toString=function(g){if(g=g||10,g<2||36<g)throw Error("radix out of range: "+g);if(k(this))return"0";if(P(this))return"-"+O(this).toString(g);let f=l(Math.pow(g,6));var d=this;let _="";for(;;){let w=D(d,f).g;d=U(d,w.j(f));let I=((d.g.length>0?d.g[0]:d.h)>>>0).toString(g);if(d=w,k(d))return I+_;for(;I.length<6;)I="0"+I;_=I+_}},n.i=function(g){return g<0?0:g<this.g.length?this.g[g]:this.h};function k(g){if(g.h!=0)return!1;for(let f=0;f<g.g.length;f++)if(g.g[f]!=0)return!1;return!0}function P(g){return g.h==-1}n.l=function(g){return g=U(this,g),P(g)?-1:k(g)?0:1};function O(g){let f=g.g.length,d=[];for(let _=0;_<f;_++)d[_]=~g.g[_];return new a(d,~g.h).add(A)}n.abs=function(){return P(this)?O(this):this},n.add=function(g){let f=Math.max(this.g.length,g.g.length),d=[],_=0;for(let w=0;w<=f;w++){let I=_+(this.i(w)&65535)+(g.i(w)&65535),E=(I>>>16)+(this.i(w)>>>16)+(g.i(w)>>>16);_=E>>>16,I&=65535,E&=65535,d[w]=E<<16|I}return new a(d,d[d.length-1]&-2147483648?-1:0)};function U(g,f){return g.add(O(f))}n.j=function(g){if(k(this)||k(g))return y;if(P(this))return P(g)?O(this).j(O(g)):O(O(this).j(g));if(P(g))return O(this.j(O(g)));if(this.l(b)<0&&g.l(b)<0)return l(this.m()*g.m());let f=this.g.length+g.g.length,d=[];for(var _=0;_<2*f;_++)d[_]=0;for(_=0;_<this.g.length;_++)for(let w=0;w<g.g.length;w++){let I=this.i(_)>>>16,E=this.i(_)&65535,$=g.i(w)>>>16,z=g.i(w)&65535;d[2*_+2*w]+=E*z,C(d,2*_+2*w),d[2*_+2*w+1]+=I*z,C(d,2*_+2*w+1),d[2*_+2*w+1]+=E*$,C(d,2*_+2*w+1),d[2*_+2*w+2]+=I*$,C(d,2*_+2*w+2)}for(g=0;g<f;g++)d[g]=d[2*g+1]<<16|d[2*g];for(g=f;g<2*f;g++)d[g]=0;return new a(d,0)};function C(g,f){for(;(g[f]&65535)!=g[f];)g[f+1]+=g[f]>>>16,g[f]&=65535,f++}function N(g,f){this.g=g,this.h=f}function D(g,f){if(k(f))throw Error("division by zero");if(k(g))return new N(y,y);if(P(g))return f=D(O(g),f),new N(O(f.g),O(f.h));if(P(f))return f=D(g,O(f)),new N(O(f.g),f.h);if(g.g.length>30){if(P(g)||P(f))throw Error("slowDivide_ only works with positive integers.");for(var d=A,_=f;_.l(g)<=0;)d=V(d),_=V(_);var w=v(d,1),I=v(_,1);for(_=v(_,2),d=v(d,2);!k(_);){var E=I.add(_);E.l(g)<=0&&(w=w.add(d),I=E),_=v(_,1),d=v(d,1)}return f=U(g,w.j(f)),new N(w,f)}for(w=y;g.l(f)>=0;){for(d=Math.max(1,Math.floor(g.m()/f.m())),_=Math.ceil(Math.log(d)/Math.LN2),_=_<=48?1:Math.pow(2,_-48),I=l(d),E=I.j(f);P(E)||E.l(g)>0;)d-=_,I=l(d),E=I.j(f);k(I)&&(I=A),w=w.add(I),g=U(g,E)}return new N(w,g)}n.B=function(g){return D(this,g).h},n.and=function(g){let f=Math.max(this.g.length,g.g.length),d=[];for(let _=0;_<f;_++)d[_]=this.i(_)&g.i(_);return new a(d,this.h&g.h)},n.or=function(g){let f=Math.max(this.g.length,g.g.length),d=[];for(let _=0;_<f;_++)d[_]=this.i(_)|g.i(_);return new a(d,this.h|g.h)},n.xor=function(g){let f=Math.max(this.g.length,g.g.length),d=[];for(let _=0;_<f;_++)d[_]=this.i(_)^g.i(_);return new a(d,this.h^g.h)};function V(g){let f=g.g.length+1,d=[];for(let _=0;_<f;_++)d[_]=g.i(_)<<1|g.i(_-1)>>>31;return new a(d,g.h)}function v(g,f){let d=f>>5;f%=32;let _=g.g.length-d,w=[];for(let I=0;I<_;I++)w[I]=f>0?g.i(I+d)>>>f|g.i(I+d+1)<<32-f:g.i(I+d);return new a(w,g.h)}r.prototype.digest=r.prototype.A,r.prototype.reset=r.prototype.u,r.prototype.update=r.prototype.v,Mu=om.Md5=r,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.B,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=l,a.fromString=p,on=om.Integer=a}).apply(typeof sm<"u"?sm:typeof self<"u"?self:typeof window<"u"?window:{});var Go=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},an={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Lu,aE,zr,Fu,hs,Ko,Uu,Bu,qu;(function(){var n,e=Object.defineProperty;function t(o){o=[typeof globalThis=="object"&&globalThis,o,typeof window=="object"&&window,typeof self=="object"&&self,typeof Go=="object"&&Go];for(var h=0;h<o.length;++h){var m=o[h];if(m&&m.Math==Math)return m}throw Error("Cannot find global object")}var r=t(this);function i(o,h){if(h)e:{var m=r;o=o.split(".");for(var T=0;T<o.length-1;T++){var M=o[T];if(!(M in m))break e;m=m[M]}o=o[o.length-1],T=m[o],h=h(T),h!=T&&h!=null&&e(m,o,{configurable:!0,writable:!0,value:h})}}i("Symbol.dispose",function(o){return o||Symbol("Symbol.dispose")}),i("Array.prototype.values",function(o){return o||function(){return this[Symbol.iterator]()}}),i("Object.entries",function(o){return o||function(h){var m=[],T;for(T in h)Object.prototype.hasOwnProperty.call(h,T)&&m.push([T,h[T]]);return m}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var s=s||{},a=this||self;function c(o){var h=typeof o;return h=="object"&&o!=null||h=="function"}function u(o,h,m){return o.call.apply(o.bind,arguments)}function l(o,h,m){return l=u,l.apply(null,arguments)}function p(o,h){var m=Array.prototype.slice.call(arguments,1);return function(){var T=m.slice();return T.push.apply(T,arguments),o.apply(this,T)}}function y(o,h){function m(){}m.prototype=h.prototype,o.Z=h.prototype,o.prototype=new m,o.prototype.constructor=o,o.Ob=function(T,M,q){for(var te=Array(arguments.length-2),we=2;we<arguments.length;we++)te[we-2]=arguments[we];return h.prototype[M].apply(T,te)}}var A=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?o=>o&&AsyncContext.Snapshot.wrap(o):o=>o;function b(o){let h=o.length;if(h>0){let m=Array(h);for(let T=0;T<h;T++)m[T]=o[T];return m}return[]}function k(o,h){for(let T=1;T<arguments.length;T++){let M=arguments[T];var m=typeof M;if(m=m!="object"?m:M?Array.isArray(M)?"array":m:"null",m=="array"||m=="object"&&typeof M.length=="number"){m=o.length||0;let q=M.length||0;o.length=m+q;for(let te=0;te<q;te++)o[m+te]=M[te]}else o.push(M)}}class P{constructor(h,m){this.i=h,this.j=m,this.h=0,this.g=null}get(){let h;return this.h>0?(this.h--,h=this.g,this.g=h.next,h.next=null):h=this.i(),h}}function O(o){a.setTimeout(()=>{throw o},0)}function U(){var o=g;let h=null;return o.g&&(h=o.g,o.g=o.g.next,o.g||(o.h=null),h.next=null),h}class C{constructor(){this.h=this.g=null}add(h,m){let T=N.get();T.set(h,m),this.h?this.h.next=T:this.g=T,this.h=T}}var N=new P(()=>new D,o=>o.reset());class D{constructor(){this.next=this.g=this.h=null}set(h,m){this.h=h,this.g=m,this.next=null}reset(){this.next=this.g=this.h=null}}let V,v=!1,g=new C,f=()=>{let o=Promise.resolve(void 0);V=()=>{o.then(d)}};function d(){for(var o;o=U();){try{o.h.call(o.g)}catch(m){O(m)}var h=N;h.j(o),h.h<100&&(h.h++,o.next=h.g,h.g=o)}v=!1}function _(){this.u=this.u,this.C=this.C}_.prototype.u=!1,_.prototype.dispose=function(){this.u||(this.u=!0,this.N())},_.prototype[Symbol.dispose]=function(){this.dispose()},_.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function w(o,h){this.type=o,this.g=this.target=h,this.defaultPrevented=!1}w.prototype.h=function(){this.defaultPrevented=!0};var I=(function(){if(!a.addEventListener||!Object.defineProperty)return!1;var o=!1,h=Object.defineProperty({},"passive",{get:function(){o=!0}});try{let m=()=>{};a.addEventListener("test",m,h),a.removeEventListener("test",m,h)}catch{}return o})();function E(o){return/^[\s\xa0]*$/.test(o)}function $(o,h){w.call(this,o?o.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,o&&this.init(o,h)}y($,w),$.prototype.init=function(o,h){let m=this.type=o.type,T=o.changedTouches&&o.changedTouches.length?o.changedTouches[0]:null;this.target=o.target||o.srcElement,this.g=h,h=o.relatedTarget,h||(m=="mouseover"?h=o.fromElement:m=="mouseout"&&(h=o.toElement)),this.relatedTarget=h,T?(this.clientX=T.clientX!==void 0?T.clientX:T.pageX,this.clientY=T.clientY!==void 0?T.clientY:T.pageY,this.screenX=T.screenX||0,this.screenY=T.screenY||0):(this.clientX=o.clientX!==void 0?o.clientX:o.pageX,this.clientY=o.clientY!==void 0?o.clientY:o.pageY,this.screenX=o.screenX||0,this.screenY=o.screenY||0),this.button=o.button,this.key=o.key||"",this.ctrlKey=o.ctrlKey,this.altKey=o.altKey,this.shiftKey=o.shiftKey,this.metaKey=o.metaKey,this.pointerId=o.pointerId||0,this.pointerType=o.pointerType,this.state=o.state,this.i=o,o.defaultPrevented&&$.Z.h.call(this)},$.prototype.h=function(){$.Z.h.call(this);let o=this.i;o.preventDefault?o.preventDefault():o.returnValue=!1};var z="closure_listenable_"+(Math.random()*1e6|0),ne=0;function Z(o,h,m,T,M){this.listener=o,this.proxy=null,this.src=h,this.type=m,this.capture=!!T,this.ha=M,this.key=++ne,this.da=this.fa=!1}function oe(o){o.da=!0,o.listener=null,o.proxy=null,o.src=null,o.ha=null}function H(o,h,m){for(let T in o)h.call(m,o[T],T,o)}function ie(o,h){for(let m in o)h.call(void 0,o[m],m,o)}function W(o){let h={};for(let m in o)h[m]=o[m];return h}let ye="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function me(o,h){let m,T;for(let M=1;M<arguments.length;M++){T=arguments[M];for(m in T)o[m]=T[m];for(let q=0;q<ye.length;q++)m=ye[q],Object.prototype.hasOwnProperty.call(T,m)&&(o[m]=T[m])}}function Te(o){this.src=o,this.g={},this.h=0}Te.prototype.add=function(o,h,m,T,M){let q=o.toString();o=this.g[q],o||(o=this.g[q]=[],this.h++);let te=L(o,h,T,M);return te>-1?(h=o[te],m||(h.fa=!1)):(h=new Z(h,this.src,q,!!T,M),h.fa=m,o.push(h)),h};function j(o,h){let m=h.type;if(m in o.g){var T=o.g[m],M=Array.prototype.indexOf.call(T,h,void 0),q;(q=M>=0)&&Array.prototype.splice.call(T,M,1),q&&(oe(h),o.g[m].length==0&&(delete o.g[m],o.h--))}}function L(o,h,m,T){for(let M=0;M<o.length;++M){let q=o[M];if(!q.da&&q.listener==h&&q.capture==!!m&&q.ha==T)return M}return-1}var x="closure_lm_"+(Math.random()*1e6|0),S={};function R(o,h,m,T,M){if(T&&T.once)return B(o,h,m,T,M);if(Array.isArray(h)){for(let q=0;q<h.length;q++)R(o,h[q],m,T,M);return null}return m=at(m),o&&o[z]?o.J(h,m,c(T)?!!T.capture:!!T,M):F(o,h,m,!1,T,M)}function F(o,h,m,T,M,q){if(!h)throw Error("Invalid event type");let te=c(M)?!!M.capture:!!M,we=le(o);if(we||(o[x]=we=new Te(o)),m=we.add(h,m,T,te,q),m.proxy)return m;if(T=G(),m.proxy=T,T.src=o,T.listener=m,o.addEventListener)I||(M=te),M===void 0&&(M=!1),o.addEventListener(h.toString(),T,M);else if(o.attachEvent)o.attachEvent(J(h.toString()),T);else if(o.addListener&&o.removeListener)o.addListener(T);else throw Error("addEventListener and attachEvent are unavailable.");return m}function G(){function o(m){return h.call(o.src,o.listener,m)}let h=ae;return o}function B(o,h,m,T,M){if(Array.isArray(h)){for(let q=0;q<h.length;q++)B(o,h[q],m,T,M);return null}return m=at(m),o&&o[z]?o.K(h,m,c(T)?!!T.capture:!!T,M):F(o,h,m,!0,T,M)}function Q(o,h,m,T,M){if(Array.isArray(h))for(var q=0;q<h.length;q++)Q(o,h[q],m,T,M);else T=c(T)?!!T.capture:!!T,m=at(m),o&&o[z]?(o=o.i,q=String(h).toString(),q in o.g&&(h=o.g[q],m=L(h,m,T,M),m>-1&&(oe(h[m]),Array.prototype.splice.call(h,m,1),h.length==0&&(delete o.g[q],o.h--)))):o&&(o=le(o))&&(h=o.g[h.toString()],o=-1,h&&(o=L(h,m,T,M)),(m=o>-1?h[o]:null)&&ee(m))}function ee(o){if(typeof o!="number"&&o&&!o.da){var h=o.src;if(h&&h[z])j(h.i,o);else{var m=o.type,T=o.proxy;h.removeEventListener?h.removeEventListener(m,T,o.capture):h.detachEvent?h.detachEvent(J(m),T):h.addListener&&h.removeListener&&h.removeListener(T),(m=le(h))?(j(m,o),m.h==0&&(m.src=null,h[x]=null)):oe(o)}}}function J(o){return o in S?S[o]:S[o]="on"+o}function ae(o,h){if(o.da)o=!0;else{h=new $(h,this);let m=o.listener,T=o.ha||o.src;o.fa&&ee(o),o=m.call(T,h)}return o}function le(o){return o=o[x],o instanceof Te?o:null}var Ee="__closure_events_fn_"+(Math.random()*1e9>>>0);function at(o){return typeof o=="function"?o:(o[Ee]||(o[Ee]=function(h){return o.handleEvent(h)}),o[Ee])}function Re(){_.call(this),this.i=new Te(this),this.M=this,this.G=null}y(Re,_),Re.prototype[z]=!0,Re.prototype.removeEventListener=function(o,h,m,T){Q(this,o,h,m,T)};function De(o,h){var m,T=o.G;if(T)for(m=[];T;T=T.G)m.push(T);if(o=o.M,T=h.type||h,typeof h=="string")h=new w(h,o);else if(h instanceof w)h.target=h.target||o;else{var M=h;h=new w(T,o),me(h,M)}M=!0;let q,te;if(m)for(te=m.length-1;te>=0;te--)q=h.g=m[te],M=Me(q,T,!0,h)&&M;if(q=h.g=o,M=Me(q,T,!0,h)&&M,M=Me(q,T,!1,h)&&M,m)for(te=0;te<m.length;te++)q=h.g=m[te],M=Me(q,T,!1,h)&&M}Re.prototype.N=function(){if(Re.Z.N.call(this),this.i){var o=this.i;for(let h in o.g){let m=o.g[h];for(let T=0;T<m.length;T++)oe(m[T]);delete o.g[h],o.h--}}this.G=null},Re.prototype.J=function(o,h,m,T){return this.i.add(String(o),h,!1,m,T)},Re.prototype.K=function(o,h,m,T){return this.i.add(String(o),h,!0,m,T)};function Me(o,h,m,T){if(h=o.i.g[String(h)],!h)return!0;h=h.concat();let M=!0;for(let q=0;q<h.length;++q){let te=h[q];if(te&&!te.da&&te.capture==m){let we=te.listener,He=te.ha||te.src;te.fa&&j(o.i,te),M=we.call(He,T)!==!1&&M}}return M&&!T.defaultPrevented}function Tt(o,h){if(typeof o!="function")if(o&&typeof o.handleEvent=="function")o=l(o.handleEvent,o);else throw Error("Invalid listener argument");return Number(h)>2147483647?-1:a.setTimeout(o,h||0)}function je(o){o.g=Tt(()=>{o.g=null,o.i&&(o.i=!1,je(o))},o.l);let h=o.h;o.h=null,o.m.apply(null,h)}class nt extends _{constructor(h,m){super(),this.m=h,this.l=m,this.h=null,this.i=!1,this.g=null}j(h){this.h=arguments,this.g?this.i=!0:je(this)}N(){super.N(),this.g&&(a.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function ct(o){_.call(this),this.h=o,this.g={}}y(ct,_);var Cr=[];function Ai(o){H(o.g,function(h,m){this.g.hasOwnProperty(m)&&ee(h)},o),o.g={}}ct.prototype.N=function(){ct.Z.N.call(this),Ai(this)},ct.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var qt=a.JSON.stringify,bt=a.JSON.parse,$n=class{stringify(o){return a.JSON.stringify(o,void 0)}parse(o){return a.JSON.parse(o,void 0)}};function Si(){}function Bd(){}var Ri={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function yc(){w.call(this,"d")}y(yc,w);function _c(){w.call(this,"c")}y(_c,w);var Gn={},qd=null;function Qs(){return qd=qd||new Re}Gn.Ia="serverreachability";function jd(o){w.call(this,Gn.Ia,o)}y(jd,w);function ki(o){let h=Qs();De(h,new jd(h))}Gn.STAT_EVENT="statevent";function zd(o,h){w.call(this,Gn.STAT_EVENT,o),this.stat=h}y(zd,w);function ut(o){let h=Qs();De(h,new zd(h,o))}Gn.Ja="timingevent";function $d(o,h){w.call(this,Gn.Ja,o),this.size=h}y($d,w);function Pi(o,h){if(typeof o!="function")throw Error("Fn must not be null and must be a function");return a.setTimeout(function(){o()},h)}function Ci(){this.g=!0}Ci.prototype.ua=function(){this.g=!1};function tw(o,h,m,T,M,q){o.info(function(){if(o.g)if(q){var te="",we=q.split("&");for(let Oe=0;Oe<we.length;Oe++){var He=we[Oe].split("=");if(He.length>1){let Ye=He[0];He=He[1];let zt=Ye.split("_");te=zt.length>=2&&zt[1]=="type"?te+(Ye+"="+He+"&"):te+(Ye+"=redacted&")}}}else te=null;else te=q;return"XMLHTTP REQ ("+T+") [attempt "+M+"]: "+h+`
`+m+`
`+te})}function nw(o,h,m,T,M,q,te){o.info(function(){return"XMLHTTP RESP ("+T+") [ attempt "+M+"]: "+h+`
`+m+`
`+q+" "+te})}function Nr(o,h,m,T){o.info(function(){return"XMLHTTP TEXT ("+h+"): "+iw(o,m)+(T?" "+T:"")})}function rw(o,h){o.info(function(){return"TIMEOUT: "+h})}Ci.prototype.info=function(){};function iw(o,h){if(!o.g)return h;if(!h)return null;try{let q=JSON.parse(h);if(q){for(o=0;o<q.length;o++)if(Array.isArray(q[o])){var m=q[o];if(!(m.length<2)){var T=m[1];if(Array.isArray(T)&&!(T.length<1)){var M=T[0];if(M!="noop"&&M!="stop"&&M!="close")for(let te=1;te<T.length;te++)T[te]=""}}}}return qt(q)}catch{return h}}var Js={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},Gd={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},Kd;function wc(){}y(wc,Si),wc.prototype.g=function(){return new XMLHttpRequest},Kd=new wc;function Ni(o){return encodeURIComponent(String(o))}function sw(o){var h=1;o=o.split(":");let m=[];for(;h>0&&o.length;)m.push(o.shift()),h--;return o.length&&m.push(o.join(":")),m}function yn(o,h,m,T){this.j=o,this.i=h,this.l=m,this.S=T||1,this.V=new ct(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new Wd}function Wd(){this.i=null,this.g="",this.h=!1}var Hd={},Ic={};function vc(o,h,m){o.M=1,o.A=Xs(jt(h)),o.u=m,o.R=!0,Qd(o,null)}function Qd(o,h){o.F=Date.now(),Ys(o),o.B=jt(o.A);var m=o.B,T=o.S;Array.isArray(T)||(T=[String(T)]),uf(m.i,"t",T),o.C=0,m=o.j.L,o.h=new Wd,o.g=Rf(o.j,m?h:null,!o.u),o.P>0&&(o.O=new nt(l(o.Y,o,o.g),o.P)),h=o.V,m=o.g,T=o.ba;var M="readystatechange";Array.isArray(M)||(M&&(Cr[0]=M.toString()),M=Cr);for(let q=0;q<M.length;q++){let te=R(m,M[q],T||h.handleEvent,!1,h.h||h);if(!te)break;h.g[te.key]=te}h=o.J?W(o.J):{},o.u?(o.v||(o.v="POST"),h["Content-Type"]="application/x-www-form-urlencoded",o.g.ea(o.B,o.v,o.u,h)):(o.v="GET",o.g.ea(o.B,o.v,null,h)),ki(),tw(o.i,o.v,o.B,o.l,o.S,o.u)}yn.prototype.ba=function(o){o=o.target;let h=this.O;h&&In(o)==3?h.j():this.Y(o)},yn.prototype.Y=function(o){try{if(o==this.g)e:{let we=In(this.g),He=this.g.ya(),Oe=this.g.ca();if(!(we<3)&&(we!=3||this.g&&(this.h.h||this.g.la()||gf(this.g)))){this.K||we!=4||He==7||(He==8||Oe<=0?ki(3):ki(2)),Ec(this);var h=this.g.ca();this.X=h;var m=ow(this);if(this.o=h==200,nw(this.i,this.v,this.B,this.l,this.S,we,h),this.o){if(this.U&&!this.L){t:{if(this.g){var T,M=this.g;if((T=M.g?M.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!E(T)){var q=T;break t}}q=null}if(o=q)Nr(this.i,this.l,o,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,Tc(this,o);else{this.o=!1,this.m=3,ut(12),Kn(this),Di(this);break e}}if(this.R){o=!0;let Ye;for(;!this.K&&this.C<m.length;)if(Ye=aw(this,m),Ye==Ic){we==4&&(this.m=4,ut(14),o=!1),Nr(this.i,this.l,null,"[Incomplete Response]");break}else if(Ye==Hd){this.m=4,ut(15),Nr(this.i,this.l,m,"[Invalid Chunk]"),o=!1;break}else Nr(this.i,this.l,Ye,null),Tc(this,Ye);if(Jd(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),we!=4||m.length!=0||this.h.h||(this.m=1,ut(16),o=!1),this.o=this.o&&o,!o)Nr(this.i,this.l,m,"[Invalid Chunked Response]"),Kn(this),Di(this);else if(m.length>0&&!this.W){this.W=!0;var te=this.j;te.g==this&&te.aa&&!te.P&&(te.j.info("Great, no buffering proxy detected. Bytes received: "+m.length),Cc(te),te.P=!0,ut(11))}}else Nr(this.i,this.l,m,null),Tc(this,m);we==4&&Kn(this),this.o&&!this.K&&(we==4?Tf(this.j,this):(this.o=!1,Ys(this)))}else vw(this.g),h==400&&m.indexOf("Unknown SID")>0?(this.m=3,ut(12)):(this.m=0,ut(13)),Kn(this),Di(this)}}}catch{}finally{}};function ow(o){if(!Jd(o))return o.g.la();let h=gf(o.g);if(h==="")return"";let m="",T=h.length,M=In(o.g)==4;if(!o.h.i){if(typeof TextDecoder>"u")return Kn(o),Di(o),"";o.h.i=new a.TextDecoder}for(let q=0;q<T;q++)o.h.h=!0,m+=o.h.i.decode(h[q],{stream:!(M&&q==T-1)});return h.length=0,o.h.g+=m,o.C=0,o.h.g}function Jd(o){return o.g?o.v=="GET"&&o.M!=2&&o.j.Aa:!1}function aw(o,h){var m=o.C,T=h.indexOf(`
`,m);return T==-1?Ic:(m=Number(h.substring(m,T)),isNaN(m)?Hd:(T+=1,T+m>h.length?Ic:(h=h.slice(T,T+m),o.C=T+m,h)))}yn.prototype.cancel=function(){this.K=!0,Kn(this)};function Ys(o){o.T=Date.now()+o.H,Yd(o,o.H)}function Yd(o,h){if(o.D!=null)throw Error("WatchDog timer not null");o.D=Pi(l(o.aa,o),h)}function Ec(o){o.D&&(a.clearTimeout(o.D),o.D=null)}yn.prototype.aa=function(){this.D=null;let o=Date.now();o-this.T>=0?(rw(this.i,this.B),this.M!=2&&(ki(),ut(17)),Kn(this),this.m=2,Di(this)):Yd(this,this.T-o)};function Di(o){o.j.I==0||o.K||Tf(o.j,o)}function Kn(o){Ec(o);var h=o.O;h&&typeof h.dispose=="function"&&h.dispose(),o.O=null,Ai(o.V),o.g&&(h=o.g,o.g=null,h.abort(),h.dispose())}function Tc(o,h){try{var m=o.j;if(m.I!=0&&(m.g==o||bc(m.h,o))){if(!o.L&&bc(m.h,o)&&m.I==3){try{var T=m.Ba.g.parse(h)}catch{T=null}if(Array.isArray(T)&&T.length==3){var M=T;if(M[0]==0){e:if(!m.v){if(m.g)if(m.g.F+3e3<o.F)io(m),no(m);else break e;Pc(m),ut(18)}}else m.xa=M[1],0<m.xa-m.K&&M[2]<37500&&m.F&&m.A==0&&!m.C&&(m.C=Pi(l(m.Va,m),6e3));ef(m.h)<=1&&m.ta&&(m.ta=void 0)}else Hn(m,11)}else if((o.L||m.g==o)&&io(m),!E(h))for(M=m.Ba.g.parse(h),h=0;h<M.length;h++){let Oe=M[h],Ye=Oe[0];if(!(Ye<=m.K))if(m.K=Ye,Oe=Oe[1],m.I==2)if(Oe[0]=="c"){m.M=Oe[1],m.ba=Oe[2];let zt=Oe[3];zt!=null&&(m.ka=zt,m.j.info("VER="+m.ka));let Qn=Oe[4];Qn!=null&&(m.za=Qn,m.j.info("SVER="+m.za));let vn=Oe[5];vn!=null&&typeof vn=="number"&&vn>0&&(T=1.5*vn,m.O=T,m.j.info("backChannelRequestTimeoutMs_="+T)),T=m;let En=o.g;if(En){let oo=En.g?En.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(oo){var q=T.h;q.g||oo.indexOf("spdy")==-1&&oo.indexOf("quic")==-1&&oo.indexOf("h2")==-1||(q.j=q.l,q.g=new Set,q.h&&(Ac(q,q.h),q.h=null))}if(T.G){let Nc=En.g?En.g.getResponseHeader("X-HTTP-Session-Id"):null;Nc&&(T.wa=Nc,Fe(T.J,T.G,Nc))}}m.I=3,m.l&&m.l.ra(),m.aa&&(m.T=Date.now()-o.F,m.j.info("Handshake RTT: "+m.T+"ms")),T=m;var te=o;if(T.na=Sf(T,T.L?T.ba:null,T.W),te.L){tf(T.h,te);var we=te,He=T.O;He&&(we.H=He),we.D&&(Ec(we),Ys(we)),T.g=te}else vf(T);m.i.length>0&&ro(m)}else Oe[0]!="stop"&&Oe[0]!="close"||Hn(m,7);else m.I==3&&(Oe[0]=="stop"||Oe[0]=="close"?Oe[0]=="stop"?Hn(m,7):kc(m):Oe[0]!="noop"&&m.l&&m.l.qa(Oe),m.A=0)}}ki(4)}catch{}}var cw=class{constructor(o,h){this.g=o,this.map=h}};function Xd(o){this.l=o||10,a.PerformanceNavigationTiming?(o=a.performance.getEntriesByType("navigation"),o=o.length>0&&(o[0].nextHopProtocol=="hq"||o[0].nextHopProtocol=="h2")):o=!!(a.chrome&&a.chrome.loadTimes&&a.chrome.loadTimes()&&a.chrome.loadTimes().wasFetchedViaSpdy),this.j=o?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function Zd(o){return o.h?!0:o.g?o.g.size>=o.j:!1}function ef(o){return o.h?1:o.g?o.g.size:0}function bc(o,h){return o.h?o.h==h:o.g?o.g.has(h):!1}function Ac(o,h){o.g?o.g.add(h):o.h=h}function tf(o,h){o.h&&o.h==h?o.h=null:o.g&&o.g.has(h)&&o.g.delete(h)}Xd.prototype.cancel=function(){if(this.i=nf(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let o of this.g.values())o.cancel();this.g.clear()}};function nf(o){if(o.h!=null)return o.i.concat(o.h.G);if(o.g!=null&&o.g.size!==0){let h=o.i;for(let m of o.g.values())h=h.concat(m.G);return h}return b(o.i)}var rf=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function uw(o,h){if(o){o=o.split("&");for(let m=0;m<o.length;m++){let T=o[m].indexOf("="),M,q=null;T>=0?(M=o[m].substring(0,T),q=o[m].substring(T+1)):M=o[m],h(M,q?decodeURIComponent(q.replace(/\+/g," ")):"")}}}function _n(o){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let h;o instanceof _n?(this.l=o.l,xi(this,o.j),this.o=o.o,this.g=o.g,Oi(this,o.u),this.h=o.h,Sc(this,lf(o.i)),this.m=o.m):o&&(h=String(o).match(rf))?(this.l=!1,xi(this,h[1]||"",!0),this.o=Vi(h[2]||""),this.g=Vi(h[3]||"",!0),Oi(this,h[4]),this.h=Vi(h[5]||"",!0),Sc(this,h[6]||"",!0),this.m=Vi(h[7]||"")):(this.l=!1,this.i=new Li(null,this.l))}_n.prototype.toString=function(){let o=[];var h=this.j;h&&o.push(Mi(h,sf,!0),":");var m=this.g;return(m||h=="file")&&(o.push("//"),(h=this.o)&&o.push(Mi(h,sf,!0),"@"),o.push(Ni(m).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),m=this.u,m!=null&&o.push(":",String(m))),(m=this.h)&&(this.g&&m.charAt(0)!="/"&&o.push("/"),o.push(Mi(m,m.charAt(0)=="/"?dw:hw,!0))),(m=this.i.toString())&&o.push("?",m),(m=this.m)&&o.push("#",Mi(m,pw)),o.join("")},_n.prototype.resolve=function(o){let h=jt(this),m=!!o.j;m?xi(h,o.j):m=!!o.o,m?h.o=o.o:m=!!o.g,m?h.g=o.g:m=o.u!=null;var T=o.h;if(m)Oi(h,o.u);else if(m=!!o.h){if(T.charAt(0)!="/")if(this.g&&!this.h)T="/"+T;else{var M=h.h.lastIndexOf("/");M!=-1&&(T=h.h.slice(0,M+1)+T)}if(M=T,M==".."||M==".")T="";else if(M.indexOf("./")!=-1||M.indexOf("/.")!=-1){T=M.lastIndexOf("/",0)==0,M=M.split("/");let q=[];for(let te=0;te<M.length;){let we=M[te++];we=="."?T&&te==M.length&&q.push(""):we==".."?((q.length>1||q.length==1&&q[0]!="")&&q.pop(),T&&te==M.length&&q.push("")):(q.push(we),T=!0)}T=q.join("/")}else T=M}return m?h.h=T:m=o.i.toString()!=="",m?Sc(h,lf(o.i)):m=!!o.m,m&&(h.m=o.m),h};function jt(o){return new _n(o)}function xi(o,h,m){o.j=m?Vi(h,!0):h,o.j&&(o.j=o.j.replace(/:$/,""))}function Oi(o,h){if(h){if(h=Number(h),isNaN(h)||h<0)throw Error("Bad port number "+h);o.u=h}else o.u=null}function Sc(o,h,m){h instanceof Li?(o.i=h,mw(o.i,o.l)):(m||(h=Mi(h,fw)),o.i=new Li(h,o.l))}function Fe(o,h,m){o.i.set(h,m)}function Xs(o){return Fe(o,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),o}function Vi(o,h){return o?h?decodeURI(o.replace(/%25/g,"%2525")):decodeURIComponent(o):""}function Mi(o,h,m){return typeof o=="string"?(o=encodeURI(o).replace(h,lw),m&&(o=o.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),o):null}function lw(o){return o=o.charCodeAt(0),"%"+(o>>4&15).toString(16)+(o&15).toString(16)}var sf=/[#\/\?@]/g,hw=/[#\?:]/g,dw=/[#\?]/g,fw=/[#\?@]/g,pw=/#/g;function Li(o,h){this.h=this.g=null,this.i=o||null,this.j=!!h}function Wn(o){o.g||(o.g=new Map,o.h=0,o.i&&uw(o.i,function(h,m){o.add(decodeURIComponent(h.replace(/\+/g," ")),m)}))}n=Li.prototype,n.add=function(o,h){Wn(this),this.i=null,o=Dr(this,o);let m=this.g.get(o);return m||this.g.set(o,m=[]),m.push(h),this.h+=1,this};function of(o,h){Wn(o),h=Dr(o,h),o.g.has(h)&&(o.i=null,o.h-=o.g.get(h).length,o.g.delete(h))}function af(o,h){return Wn(o),h=Dr(o,h),o.g.has(h)}n.forEach=function(o,h){Wn(this),this.g.forEach(function(m,T){m.forEach(function(M){o.call(h,M,T,this)},this)},this)};function cf(o,h){Wn(o);let m=[];if(typeof h=="string")af(o,h)&&(m=m.concat(o.g.get(Dr(o,h))));else for(o=Array.from(o.g.values()),h=0;h<o.length;h++)m=m.concat(o[h]);return m}n.set=function(o,h){return Wn(this),this.i=null,o=Dr(this,o),af(this,o)&&(this.h-=this.g.get(o).length),this.g.set(o,[h]),this.h+=1,this},n.get=function(o,h){return o?(o=cf(this,o),o.length>0?String(o[0]):h):h};function uf(o,h,m){of(o,h),m.length>0&&(o.i=null,o.g.set(Dr(o,h),b(m)),o.h+=m.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";let o=[],h=Array.from(this.g.keys());for(let T=0;T<h.length;T++){var m=h[T];let M=Ni(m);m=cf(this,m);for(let q=0;q<m.length;q++){let te=M;m[q]!==""&&(te+="="+Ni(m[q])),o.push(te)}}return this.i=o.join("&")};function lf(o){let h=new Li;return h.i=o.i,o.g&&(h.g=new Map(o.g),h.h=o.h),h}function Dr(o,h){return h=String(h),o.j&&(h=h.toLowerCase()),h}function mw(o,h){h&&!o.j&&(Wn(o),o.i=null,o.g.forEach(function(m,T){let M=T.toLowerCase();T!=M&&(of(this,T),uf(this,M,m))},o)),o.j=h}function gw(o,h){let m=new Ci;if(a.Image){let T=new Image;T.onload=p(wn,m,"TestLoadImage: loaded",!0,h,T),T.onerror=p(wn,m,"TestLoadImage: error",!1,h,T),T.onabort=p(wn,m,"TestLoadImage: abort",!1,h,T),T.ontimeout=p(wn,m,"TestLoadImage: timeout",!1,h,T),a.setTimeout(function(){T.ontimeout&&T.ontimeout()},1e4),T.src=o}else h(!1)}function yw(o,h){let m=new Ci,T=new AbortController,M=setTimeout(()=>{T.abort(),wn(m,"TestPingServer: timeout",!1,h)},1e4);fetch(o,{signal:T.signal}).then(q=>{clearTimeout(M),q.ok?wn(m,"TestPingServer: ok",!0,h):wn(m,"TestPingServer: server error",!1,h)}).catch(()=>{clearTimeout(M),wn(m,"TestPingServer: error",!1,h)})}function wn(o,h,m,T,M){try{M&&(M.onload=null,M.onerror=null,M.onabort=null,M.ontimeout=null),T(m)}catch{}}function _w(){this.g=new $n}function Zs(o){this.i=o.Sb||null,this.h=o.ab||!1}y(Zs,Si),Zs.prototype.g=function(){return new eo(this.i,this.h)};function eo(o,h){Re.call(this),this.H=o,this.o=h,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}y(eo,Re),n=eo.prototype,n.open=function(o,h){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=o,this.D=h,this.readyState=1,Ui(this)},n.send=function(o){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;let h={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};o&&(h.body=o),(this.H||a).fetch(new Request(this.D,h)).then(this.Pa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,Fi(this)),this.readyState=0},n.Pa=function(o){if(this.g&&(this.l=o,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=o.headers,this.readyState=2,Ui(this)),this.g&&(this.readyState=3,Ui(this),this.g)))if(this.responseType==="arraybuffer")o.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof a.ReadableStream<"u"&&"body"in o){if(this.j=o.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;hf(this)}else o.text().then(this.Oa.bind(this),this.ga.bind(this))};function hf(o){o.j.read().then(o.Ma.bind(o)).catch(o.ga.bind(o))}n.Ma=function(o){if(this.g){if(this.o&&o.value)this.response.push(o.value);else if(!this.o){var h=o.value?o.value:new Uint8Array(0);(h=this.B.decode(h,{stream:!o.done}))&&(this.response=this.responseText+=h)}o.done?Fi(this):Ui(this),this.readyState==3&&hf(this)}},n.Oa=function(o){this.g&&(this.response=this.responseText=o,Fi(this))},n.Na=function(o){this.g&&(this.response=o,Fi(this))},n.ga=function(){this.g&&Fi(this)};function Fi(o){o.readyState=4,o.l=null,o.j=null,o.B=null,Ui(o)}n.setRequestHeader=function(o,h){this.A.append(o,h)},n.getResponseHeader=function(o){return this.h&&this.h.get(o.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";let o=[],h=this.h.entries();for(var m=h.next();!m.done;)m=m.value,o.push(m[0]+": "+m[1]),m=h.next();return o.join(`\r
`)};function Ui(o){o.onreadystatechange&&o.onreadystatechange.call(o)}Object.defineProperty(eo.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(o){this.m=o?"include":"same-origin"}});function df(o){let h="";return H(o,function(m,T){h+=T,h+=":",h+=m,h+=`\r
`}),h}function Rc(o,h,m){e:{for(T in m){var T=!1;break e}T=!0}T||(m=df(m),typeof o=="string"?m!=null&&Ni(m):Fe(o,h,m))}function Be(o){Re.call(this),this.headers=new Map,this.L=o||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}y(Be,Re);var ww=/^https?$/i,Iw=["POST","PUT"];n=Be.prototype,n.Fa=function(o){this.H=o},n.ea=function(o,h,m,T){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+o);h=h?h.toUpperCase():"GET",this.D=o,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():Kd.g(),this.g.onreadystatechange=A(l(this.Ca,this));try{this.B=!0,this.g.open(h,String(o),!0),this.B=!1}catch(q){ff(this,q);return}if(o=m||"",m=new Map(this.headers),T)if(Object.getPrototypeOf(T)===Object.prototype)for(var M in T)m.set(M,T[M]);else if(typeof T.keys=="function"&&typeof T.get=="function")for(let q of T.keys())m.set(q,T.get(q));else throw Error("Unknown input type for opt_headers: "+String(T));T=Array.from(m.keys()).find(q=>q.toLowerCase()=="content-type"),M=a.FormData&&o instanceof a.FormData,!(Array.prototype.indexOf.call(Iw,h,void 0)>=0)||T||M||m.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[q,te]of m)this.g.setRequestHeader(q,te);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(o),this.v=!1}catch(q){ff(this,q)}};function ff(o,h){o.h=!1,o.g&&(o.j=!0,o.g.abort(),o.j=!1),o.l=h,o.o=5,pf(o),to(o)}function pf(o){o.A||(o.A=!0,De(o,"complete"),De(o,"error"))}n.abort=function(o){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=o||7,De(this,"complete"),De(this,"abort"),to(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),to(this,!0)),Be.Z.N.call(this)},n.Ca=function(){this.u||(this.B||this.v||this.j?mf(this):this.Xa())},n.Xa=function(){mf(this)};function mf(o){if(o.h&&typeof s<"u"){if(o.v&&In(o)==4)setTimeout(o.Ca.bind(o),0);else if(De(o,"readystatechange"),In(o)==4){o.h=!1;try{let q=o.ca();e:switch(q){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var h=!0;break e;default:h=!1}var m;if(!(m=h)){var T;if(T=q===0){let te=String(o.D).match(rf)[1]||null;!te&&a.self&&a.self.location&&(te=a.self.location.protocol.slice(0,-1)),T=!ww.test(te?te.toLowerCase():"")}m=T}if(m)De(o,"complete"),De(o,"success");else{o.o=6;try{var M=In(o)>2?o.g.statusText:""}catch{M=""}o.l=M+" ["+o.ca()+"]",pf(o)}}finally{to(o)}}}}function to(o,h){if(o.g){o.m&&(clearTimeout(o.m),o.m=null);let m=o.g;o.g=null,h||De(o,"ready");try{m.onreadystatechange=null}catch{}}}n.isActive=function(){return!!this.g};function In(o){return o.g?o.g.readyState:0}n.ca=function(){try{return In(this)>2?this.g.status:-1}catch{return-1}},n.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.La=function(o){if(this.g){var h=this.g.responseText;return o&&h.indexOf(o)==0&&(h=h.substring(o.length)),bt(h)}};function gf(o){try{if(!o.g)return null;if("response"in o.g)return o.g.response;switch(o.F){case"":case"text":return o.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in o.g)return o.g.mozResponseArrayBuffer}return null}catch{return null}}function vw(o){let h={};o=(o.g&&In(o)>=2&&o.g.getAllResponseHeaders()||"").split(`\r
`);for(let T=0;T<o.length;T++){if(E(o[T]))continue;var m=sw(o[T]);let M=m[0];if(m=m[1],typeof m!="string")continue;m=m.trim();let q=h[M]||[];h[M]=q,q.push(m)}ie(h,function(T){return T.join(", ")})}n.ya=function(){return this.o},n.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function Bi(o,h,m){return m&&m.internalChannelParams&&m.internalChannelParams[o]||h}function yf(o){this.za=0,this.i=[],this.j=new Ci,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=Bi("failFast",!1,o),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=Bi("baseRetryDelayMs",5e3,o),this.Za=Bi("retryDelaySeedMs",1e4,o),this.Ta=Bi("forwardChannelMaxRetries",2,o),this.va=Bi("forwardChannelRequestTimeoutMs",2e4,o),this.ma=o&&o.xmlHttpFactory||void 0,this.Ua=o&&o.Rb||void 0,this.Aa=o&&o.useFetchStreams||!1,this.O=void 0,this.L=o&&o.supportsCrossDomainXhr||!1,this.M="",this.h=new Xd(o&&o.concurrentRequestLimit),this.Ba=new _w,this.S=o&&o.fastHandshake||!1,this.R=o&&o.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=o&&o.Pb||!1,o&&o.ua&&this.j.ua(),o&&o.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&o&&o.detectBufferingProxy||!1,this.ia=void 0,o&&o.longPollingTimeout&&o.longPollingTimeout>0&&(this.ia=o.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}n=yf.prototype,n.ka=8,n.I=1,n.connect=function(o,h,m,T){ut(0),this.W=o,this.H=h||{},m&&T!==void 0&&(this.H.OSID=m,this.H.OAID=T),this.F=this.X,this.J=Sf(this,null,this.W),ro(this)};function kc(o){if(_f(o),o.I==3){var h=o.V++,m=jt(o.J);if(Fe(m,"SID",o.M),Fe(m,"RID",h),Fe(m,"TYPE","terminate"),qi(o,m),h=new yn(o,o.j,h),h.M=2,h.A=Xs(jt(m)),m=!1,a.navigator&&a.navigator.sendBeacon)try{m=a.navigator.sendBeacon(h.A.toString(),"")}catch{}!m&&a.Image&&(new Image().src=h.A,m=!0),m||(h.g=Rf(h.j,null),h.g.ea(h.A)),h.F=Date.now(),Ys(h)}Af(o)}function no(o){o.g&&(Cc(o),o.g.cancel(),o.g=null)}function _f(o){no(o),o.v&&(a.clearTimeout(o.v),o.v=null),io(o),o.h.cancel(),o.m&&(typeof o.m=="number"&&a.clearTimeout(o.m),o.m=null)}function ro(o){if(!Zd(o.h)&&!o.m){o.m=!0;var h=o.Ea;V||f(),v||(V(),v=!0),g.add(h,o),o.D=0}}function Ew(o,h){return ef(o.h)>=o.h.j-(o.m?1:0)?!1:o.m?(o.i=h.G.concat(o.i),!0):o.I==1||o.I==2||o.D>=(o.Sa?0:o.Ta)?!1:(o.m=Pi(l(o.Ea,o,h),bf(o,o.D)),o.D++,!0)}n.Ea=function(o){if(this.m)if(this.m=null,this.I==1){if(!o){this.V=Math.floor(Math.random()*1e5),o=this.V++;let M=new yn(this,this.j,o),q=this.o;if(this.U&&(q?(q=W(q),me(q,this.U)):q=this.U),this.u!==null||this.R||(M.J=q,q=null),this.S)e:{for(var h=0,m=0;m<this.i.length;m++){t:{var T=this.i[m];if("__data__"in T.map&&(T=T.map.__data__,typeof T=="string")){T=T.length;break t}T=void 0}if(T===void 0)break;if(h+=T,h>4096){h=m;break e}if(h===4096||m===this.i.length-1){h=m+1;break e}}h=1e3}else h=1e3;h=If(this,M,h),m=jt(this.J),Fe(m,"RID",o),Fe(m,"CVER",22),this.G&&Fe(m,"X-HTTP-Session-Id",this.G),qi(this,m),q&&(this.R?h="headers="+Ni(df(q))+"&"+h:this.u&&Rc(m,this.u,q)),Ac(this.h,M),this.Ra&&Fe(m,"TYPE","init"),this.S?(Fe(m,"$req",h),Fe(m,"SID","null"),M.U=!0,vc(M,m,null)):vc(M,m,h),this.I=2}}else this.I==3&&(o?wf(this,o):this.i.length==0||Zd(this.h)||wf(this))};function wf(o,h){var m;h?m=h.l:m=o.V++;let T=jt(o.J);Fe(T,"SID",o.M),Fe(T,"RID",m),Fe(T,"AID",o.K),qi(o,T),o.u&&o.o&&Rc(T,o.u,o.o),m=new yn(o,o.j,m,o.D+1),o.u===null&&(m.J=o.o),h&&(o.i=h.G.concat(o.i)),h=If(o,m,1e3),m.H=Math.round(o.va*.5)+Math.round(o.va*.5*Math.random()),Ac(o.h,m),vc(m,T,h)}function qi(o,h){o.H&&H(o.H,function(m,T){Fe(h,T,m)}),o.l&&H({},function(m,T){Fe(h,T,m)})}function If(o,h,m){m=Math.min(o.i.length,m);let T=o.l?l(o.l.Ka,o.l,o):null;e:{var M=o.i;let we=-1;for(;;){let He=["count="+m];we==-1?m>0?(we=M[0].g,He.push("ofs="+we)):we=0:He.push("ofs="+we);let Oe=!0;for(let Ye=0;Ye<m;Ye++){var q=M[Ye].g;let zt=M[Ye].map;if(q-=we,q<0)we=Math.max(0,M[Ye].g-100),Oe=!1;else try{q="req"+q+"_"||"";try{var te=zt instanceof Map?zt:Object.entries(zt);for(let[Qn,vn]of te){let En=vn;c(vn)&&(En=qt(vn)),He.push(q+Qn+"="+encodeURIComponent(En))}}catch(Qn){throw He.push(q+"type="+encodeURIComponent("_badmap")),Qn}}catch{T&&T(zt)}}if(Oe){te=He.join("&");break e}}te=void 0}return o=o.i.splice(0,m),h.G=o,te}function vf(o){if(!o.g&&!o.v){o.Y=1;var h=o.Da;V||f(),v||(V(),v=!0),g.add(h,o),o.A=0}}function Pc(o){return o.g||o.v||o.A>=3?!1:(o.Y++,o.v=Pi(l(o.Da,o),bf(o,o.A)),o.A++,!0)}n.Da=function(){if(this.v=null,Ef(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var o=4*this.T;this.j.info("BP detection timer enabled: "+o),this.B=Pi(l(this.Wa,this),o)}},n.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,ut(10),no(this),Ef(this))};function Cc(o){o.B!=null&&(a.clearTimeout(o.B),o.B=null)}function Ef(o){o.g=new yn(o,o.j,"rpc",o.Y),o.u===null&&(o.g.J=o.o),o.g.P=0;var h=jt(o.na);Fe(h,"RID","rpc"),Fe(h,"SID",o.M),Fe(h,"AID",o.K),Fe(h,"CI",o.F?"0":"1"),!o.F&&o.ia&&Fe(h,"TO",o.ia),Fe(h,"TYPE","xmlhttp"),qi(o,h),o.u&&o.o&&Rc(h,o.u,o.o),o.O&&(o.g.H=o.O);var m=o.g;o=o.ba,m.M=1,m.A=Xs(jt(h)),m.u=null,m.R=!0,Qd(m,o)}n.Va=function(){this.C!=null&&(this.C=null,no(this),Pc(this),ut(19))};function io(o){o.C!=null&&(a.clearTimeout(o.C),o.C=null)}function Tf(o,h){var m=null;if(o.g==h){io(o),Cc(o),o.g=null;var T=2}else if(bc(o.h,h))m=h.G,tf(o.h,h),T=1;else return;if(o.I!=0){if(h.o)if(T==1){m=h.u?h.u.length:0,h=Date.now()-h.F;var M=o.D;T=Qs(),De(T,new $d(T,m)),ro(o)}else vf(o);else if(M=h.m,M==3||M==0&&h.X>0||!(T==1&&Ew(o,h)||T==2&&Pc(o)))switch(m&&m.length>0&&(h=o.h,h.i=h.i.concat(m)),M){case 1:Hn(o,5);break;case 4:Hn(o,10);break;case 3:Hn(o,6);break;default:Hn(o,2)}}}function bf(o,h){let m=o.Qa+Math.floor(Math.random()*o.Za);return o.isActive()||(m*=2),m*h}function Hn(o,h){if(o.j.info("Error code "+h),h==2){var m=l(o.bb,o),T=o.Ua;let M=!T;T=new _n(T||"//www.google.com/images/cleardot.gif"),a.location&&a.location.protocol=="http"||xi(T,"https"),Xs(T),M?gw(T.toString(),m):yw(T.toString(),m)}else ut(2);o.I=0,o.l&&o.l.pa(h),Af(o),_f(o)}n.bb=function(o){o?(this.j.info("Successfully pinged google.com"),ut(2)):(this.j.info("Failed to ping google.com"),ut(1))};function Af(o){if(o.I=0,o.ja=[],o.l){let h=nf(o.h);(h.length!=0||o.i.length!=0)&&(k(o.ja,h),k(o.ja,o.i),o.h.i.length=0,b(o.i),o.i.length=0),o.l.oa()}}function Sf(o,h,m){var T=m instanceof _n?jt(m):new _n(m);if(T.g!="")h&&(T.g=h+"."+T.g),Oi(T,T.u);else{var M=a.location;T=M.protocol,h=h?h+"."+M.hostname:M.hostname,M=+M.port;let q=new _n(null);T&&xi(q,T),h&&(q.g=h),M&&Oi(q,M),m&&(q.h=m),T=q}return m=o.G,h=o.wa,m&&h&&Fe(T,m,h),Fe(T,"VER",o.ka),qi(o,T),T}function Rf(o,h,m){if(h&&!o.L)throw Error("Can't create secondary domain capable XhrIo object.");return h=o.Aa&&!o.ma?new Be(new Zs({ab:m})):new Be(o.ma),h.Fa(o.L),h}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function kf(){}n=kf.prototype,n.ra=function(){},n.qa=function(){},n.pa=function(){},n.oa=function(){},n.isActive=function(){return!0},n.Ka=function(){};function so(){}so.prototype.g=function(o,h){return new mt(o,h)};function mt(o,h){Re.call(this),this.g=new yf(h),this.l=o,this.h=h&&h.messageUrlParams||null,o=h&&h.messageHeaders||null,h&&h.clientProtocolHeaderRequired&&(o?o["X-Client-Protocol"]="webchannel":o={"X-Client-Protocol":"webchannel"}),this.g.o=o,o=h&&h.initMessageHeaders||null,h&&h.messageContentType&&(o?o["X-WebChannel-Content-Type"]=h.messageContentType:o={"X-WebChannel-Content-Type":h.messageContentType}),h&&h.sa&&(o?o["X-WebChannel-Client-Profile"]=h.sa:o={"X-WebChannel-Client-Profile":h.sa}),this.g.U=o,(o=h&&h.Qb)&&!E(o)&&(this.g.u=o),this.A=h&&h.supportsCrossDomainXhr||!1,this.v=h&&h.sendRawJson||!1,(h=h&&h.httpSessionIdParam)&&!E(h)&&(this.g.G=h,o=this.h,o!==null&&h in o&&(o=this.h,h in o&&delete o[h])),this.j=new xr(this)}y(mt,Re),mt.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},mt.prototype.close=function(){kc(this.g)},mt.prototype.o=function(o){var h=this.g;if(typeof o=="string"){var m={};m.__data__=o,o=m}else this.v&&(m={},m.__data__=qt(o),o=m);h.i.push(new cw(h.Ya++,o)),h.I==3&&ro(h)},mt.prototype.N=function(){this.g.l=null,delete this.j,kc(this.g),delete this.g,mt.Z.N.call(this)};function Pf(o){yc.call(this),o.__headers__&&(this.headers=o.__headers__,this.statusCode=o.__status__,delete o.__headers__,delete o.__status__);var h=o.__sm__;if(h){e:{for(let m in h){o=m;break e}o=void 0}(this.i=o)&&(o=this.i,h=h!==null&&o in h?h[o]:void 0),this.data=h}else this.data=o}y(Pf,yc);function Cf(){_c.call(this),this.status=1}y(Cf,_c);function xr(o){this.g=o}y(xr,kf),xr.prototype.ra=function(){De(this.g,"a")},xr.prototype.qa=function(o){De(this.g,new Pf(o))},xr.prototype.pa=function(o){De(this.g,new Cf)},xr.prototype.oa=function(){De(this.g,"b")},so.prototype.createWebChannel=so.prototype.g,mt.prototype.send=mt.prototype.o,mt.prototype.open=mt.prototype.m,mt.prototype.close=mt.prototype.close,qu=an.createWebChannelTransport=function(){return new so},Bu=an.getStatEventTarget=function(){return Qs()},Uu=an.Event=Gn,Ko=an.Stat={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},Js.NO_ERROR=0,Js.TIMEOUT=8,Js.HTTP_ERROR=6,hs=an.ErrorCode=Js,Gd.COMPLETE="complete",Fu=an.EventType=Gd,Bd.EventType=Ri,Ri.OPEN="a",Ri.CLOSE="b",Ri.ERROR="c",Ri.MESSAGE="d",Re.prototype.listen=Re.prototype.J,zr=an.WebChannel=Bd,aE=an.FetchXmlHttpFactory=Zs,Be.prototype.listenOnce=Be.prototype.K,Be.prototype.getLastError=Be.prototype.Ha,Be.prototype.getLastErrorCode=Be.prototype.ya,Be.prototype.getStatus=Be.prototype.ca,Be.prototype.getResponseJson=Be.prototype.La,Be.prototype.getResponseText=Be.prototype.la,Be.prototype.send=Be.prototype.ea,Be.prototype.setWithCredentials=Be.prototype.Fa,Lu=an.XhrIo=Be}).apply(typeof Go<"u"?Go:typeof self<"u"?self:typeof window<"u"?window:{});var am="@firebase/firestore",cm="4.9.2";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ze=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};Ze.UNAUTHENTICATED=new Ze(null),Ze.GOOGLE_CREDENTIALS=new Ze("google-credentials-uid"),Ze.FIRST_PARTY=new Ze("first-party-uid"),Ze.MOCK_USER=new Ze("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mi="12.3.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var lr=new bn("@firebase/firestore");function $r(){return lr.logLevel}function se(n,...e){if(lr.logLevel<=Ie.DEBUG){let t=e.map(Dh);lr.debug(`Firestore (${mi}): ${n}`,...t)}}function un(n,...e){if(lr.logLevel<=Ie.ERROR){let t=e.map(Dh);lr.error(`Firestore (${mi}): ${n}`,...t)}}function Yr(n,...e){if(lr.logLevel<=Ie.WARN){let t=e.map(Dh);lr.warn(`Firestore (${mi}): ${n}`,...t)}}function Dh(n){if(typeof n=="string")return n;try{/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/return(function(t){return JSON.stringify(t)})(n)}catch{return n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ce(n,e,t){let r="Unexpected state";typeof e=="string"?r=e:t=e,Xm(n,r,t)}function Xm(n,e,t){let r=`FIRESTORE (${mi}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{r+=" CONTEXT: "+JSON.stringify(t)}catch{r+=" CONTEXT: "+t}throw un(r),new Error(r)}function Pe(n,e,t,r){let i="Unexpected state";typeof t=="string"?i=t:r=t,n||Xm(e,i,r)}function ge(n,e){return n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var K={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},re=class extends gt{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Pt=class{constructor(){this.promise=new Promise(((e,t)=>{this.resolve=e,this.reject=t}))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zo=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},Ku=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(Ze.UNAUTHENTICATED)))}shutdown(){}},Wu=class{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable((()=>t(this.token.user)))}shutdown(){this.changeListener=null}},Hu=class{constructor(e){this.t=e,this.currentUser=Ze.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){Pe(this.o===void 0,42304);let r=this.i,i=u=>this.i!==r?(r=this.i,t(u)):Promise.resolve(),s=new Pt;this.o=()=>{this.i++,this.currentUser=this.u(),s.resolve(),s=new Pt,e.enqueueRetryable((()=>i(this.currentUser)))};let a=()=>{let u=s;e.enqueueRetryable((async()=>{await u.promise,await i(this.currentUser)}))},c=u=>{se("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.o&&(this.auth.addAuthTokenListener(this.o),a())};this.t.onInit((u=>c(u))),setTimeout((()=>{if(!this.auth){let u=this.t.getImmediate({optional:!0});u?c(u):(se("FirebaseAuthCredentialsProvider","Auth not yet detected"),s.resolve(),s=new Pt)}}),0),a()}getToken(){let e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then((r=>this.i!==e?(se("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(Pe(typeof r.accessToken=="string",31837,{l:r}),new Zo(r.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){let e=this.auth&&this.auth.getUid();return Pe(e===null||typeof e=="string",2055,{h:e}),new Ze(e)}},Qu=class{constructor(e,t,r){this.P=e,this.T=t,this.I=r,this.type="FirstParty",this.user=Ze.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);let e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}},Ju=class{constructor(e,t,r){this.P=e,this.T=t,this.I=r}getToken(){return Promise.resolve(new Qu(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable((()=>t(Ze.FIRST_PARTY)))}shutdown(){}invalidateToken(){}},ea=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},Yu=class{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,St(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){Pe(this.o===void 0,3512);let r=s=>{s.error!=null&&se("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${s.error.message}`);let a=s.token!==this.m;return this.m=s.token,se("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(s.token):Promise.resolve()};this.o=s=>{e.enqueueRetryable((()=>r(s)))};let i=s=>{se("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=s,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit((s=>i(s))),setTimeout((()=>{if(!this.appCheck){let s=this.V.getImmediate({optional:!0});s?i(s):se("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.p)return Promise.resolve(new ea(this.p));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((t=>t?(Pe(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new ea(t.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function cE(n){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let r=0;r<n;r++)t[r]=Math.floor(256*Math.random());return t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ws=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),r="";for(;r.length<20;){let i=cE(40);for(let s=0;s<i.length;++s)r.length<20&&i[s]<t&&(r+=e.charAt(i[s]%62))}return r}};function be(n,e){return n<e?-1:n>e?1:0}function Xu(n,e){let t=Math.min(n.length,e.length);for(let r=0;r<t;r++){let i=n.charAt(r),s=e.charAt(r);if(i!==s)return ju(i)===ju(s)?be(i,s):ju(i)?1:-1}return be(n.length,e.length)}var uE=55296,lE=57343;function ju(n){let e=n.charCodeAt(0);return e>=uE&&e<=lE}function Xr(n,e,t){return n.length===e.length&&n.every(((r,i)=>t(r,e[i])))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var um="__name__",ta=class n{constructor(e,t,r){t===void 0?t=0:t>e.length&&ce(637,{offset:t,range:e.length}),r===void 0?r=e.length-t:r>e.length-t&&ce(1746,{length:r,range:e.length-t}),this.segments=e,this.offset=t,this.len=r}get length(){return this.len}isEqual(e){return n.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof n?e.forEach((r=>{t.push(r)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,r=this.limit();t<r;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let r=Math.min(e.length,t.length);for(let i=0;i<r;i++){let s=n.compareSegments(e.get(i),t.get(i));if(s!==0)return s}return be(e.length,t.length)}static compareSegments(e,t){let r=n.isNumericId(e),i=n.isNumericId(t);return r&&!i?-1:!r&&i?1:r&&i?n.extractNumericId(e).compare(n.extractNumericId(t)):Xu(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return on.fromString(e.substring(4,e.length-2))}},Le=class n extends ta{construct(e,t,r){return new n(e,t,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let r of e){if(r.indexOf("//")>=0)throw new re(K.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);t.push(...r.split("/").filter((i=>i.length>0)))}return new n(t)}static emptyPath(){return new n([])}},hE=/^[_a-zA-Z][_a-zA-Z0-9]*$/,_t=class n extends ta{construct(e,t,r){return new n(e,t,r)}static isValidIdentifier(e){return hE.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),n.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===um}static keyField(){return new n([um])}static fromServerFormat(e){let t=[],r="",i=0,s=()=>{if(r.length===0)throw new re(K.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(r),r=""},a=!1;for(;i<e.length;){let c=e[i];if(c==="\\"){if(i+1===e.length)throw new re(K.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let u=e[i+1];if(u!=="\\"&&u!=="."&&u!=="`")throw new re(K.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=u,i+=2}else c==="`"?(a=!a,i++):c!=="."||a?(r+=c,i++):(s(),i++)}if(s(),a)throw new re(K.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new n(t)}static emptyPath(){return new n([])}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ue=class n{constructor(e){this.path=e}static fromPath(e){return new n(Le.fromString(e))}static fromName(e){return new n(Le.fromString(e).popFirst(5))}static empty(){return new n(Le.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&Le.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return Le.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new n(new Le(e.slice()))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Zm(n,e,t){if(!t)throw new re(K.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function dE(n,e,t,r){if(e===!0&&r===!0)throw new re(K.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function lm(n){if(!ue.isDocumentKey(n))throw new re(K.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function hm(n){if(ue.isDocumentKey(n))throw new re(K.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function eg(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function Oa(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{let e=(function(r){return r.constructor?r.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":ce(12329,{type:typeof n})}function Ct(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new re(K.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=Oa(n);throw new re(K.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function We(n,e){let t={typeString:n};return e&&(t.value=e),t}function Os(n,e){if(!eg(n))throw new re(K.INVALID_ARGUMENT,"JSON must be an object");let t;for(let r in e)if(e[r]){let i=e[r].typeString,s="value"in e[r]?{value:e[r].value}:void 0;if(!(r in n)){t=`JSON missing required field: '${r}'`;break}let a=n[r];if(i&&typeof a!==i){t=`JSON field '${r}' must be a ${i}.`;break}if(s!==void 0&&a!==s.value){t=`Expected '${r}' field to equal '${s.value}'`;break}}if(t)throw new re(K.INVALID_ARGUMENT,t);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dm=-62135596800,fm=1e6,Ne=class n{static now(){return n.fromMillis(Date.now())}static fromDate(e){return n.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),r=Math.floor((e-1e3*t)*fm);return new n(t,r)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new re(K.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new re(K.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<dm)throw new re(K.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new re(K.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/fm}_compareTo(e){return this.seconds===e.seconds?be(this.nanoseconds,e.nanoseconds):be(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:n._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Os(e,n._jsonSchema))return new n(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-dm;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};Ne._jsonSchemaVersion="firestore/timestamp/1.0",Ne._jsonSchema={type:We("string",Ne._jsonSchemaVersion),seconds:We("number"),nanoseconds:We("number")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var pe=class n{static fromTimestamp(e){return new n(e)}static min(){return new n(new Ne(0,0))}static max(){return new n(new Ne(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Is=-1,Zu=class{constructor(e,t,r,i){this.indexId=e,this.collectionGroup=t,this.fields=r,this.indexState=i}};Zu.UNKNOWN_ID=-1;function fE(n,e){let t=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,i=pe.fromTimestamp(r===1e9?new Ne(t+1,0):new Ne(t,r));return new hr(i,ue.empty(),e)}function pE(n){return new hr(n.readTime,n.key,Is)}var hr=class n{constructor(e,t,r){this.readTime=e,this.documentKey=t,this.largestBatchId=r}static min(){return new n(pe.min(),ue.empty(),Is)}static max(){return new n(pe.max(),ue.empty(),Is)}};function mE(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=ue.comparator(n.documentKey,e.documentKey),t!==0?t:be(n.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gE="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",el=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function gi(n){if(n.code!==K.FAILED_PRECONDITION||n.message!==gE)throw n;se("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Y=class n{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)}),(t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)}))}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&ce(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new n(((r,i)=>{this.nextCallback=s=>{this.wrapSuccess(e,s).next(r,i)},this.catchCallback=s=>{this.wrapFailure(t,s).next(r,i)}}))}toPromise(){return new Promise(((e,t)=>{this.next(e,t)}))}wrapUserFunction(e){try{let t=e();return t instanceof n?t:n.resolve(t)}catch(t){return n.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction((()=>e(t))):n.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction((()=>e(t))):n.reject(t)}static resolve(e){return new n(((t,r)=>{t(e)}))}static reject(e){return new n(((t,r)=>{r(e)}))}static waitFor(e){return new n(((t,r)=>{let i=0,s=0,a=!1;e.forEach((c=>{++i,c.next((()=>{++s,a&&s===i&&t()}),(u=>r(u)))})),a=!0,s===i&&t()}))}static or(e){let t=n.resolve(!1);for(let r of e)t=t.next((i=>i?n.resolve(i):r()));return t}static forEach(e,t){let r=[];return e.forEach(((i,s)=>{r.push(t.call(this,i,s))})),this.waitFor(r)}static mapArray(e,t){return new n(((r,i)=>{let s=e.length,a=new Array(s),c=0;for(let u=0;u<s;u++){let l=u;t(e[l]).next((p=>{a[l]=p,++c,c===s&&r(a)}),(p=>i(p)))}}))}static doWhile(e,t){return new n(((r,i)=>{let s=()=>{e()===!0?t().next((()=>{s()}),i):r()};s()}))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function yE(n){let e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function yi(n){return n.name==="IndexedDbTransactionError"}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zr=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=r=>this.ae(r),this.ue=r=>t.writeSequenceNumber(r))}ae(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.ue&&this.ue(e),e}};Zr.ce=-1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xh=-1;function Vs(n){return n==null}function vs(n){return n===0&&1/n==-1/0}function _E(n){return typeof n=="number"&&Number.isInteger(n)&&!vs(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var tg="";function wE(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=pm(e)),e=IE(n.get(t),e);return pm(e)}function IE(n,e){let t=e,r=n.length;for(let i=0;i<r;i++){let s=n.charAt(i);switch(s){case"\0":t+="";break;case tg:t+="";break;default:t+=s}}return t}function pm(n){return n+tg+""}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vE="remoteDocuments",ng="owner";var rg="mutationQueues";var ig="mutations";/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var sg="documentMutations",EE="remoteDocumentsV14";var og="remoteDocumentGlobal";var ag="targets";var cg="targetDocuments";var ug="targetGlobal",lg="collectionParents";var hg="clientMetadata";var dg="bundles";var fg="namedQueries";var TE="indexConfiguration";var bE="indexState";var AE="indexEntries";var pg="documentOverlays";var SE="globals";var RE=[rg,ig,sg,vE,ag,ng,ug,cg,hg,og,lg,dg,fg],_1=[...RE,pg],kE=[rg,ig,sg,EE,ag,ng,ug,cg,hg,og,lg,dg,fg,pg],PE=kE,CE=[...PE,TE,bE,AE];var w1=[...CE,SE];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function mm(n){let e=0;for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function Fn(n,e){for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function mg(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qe=class n{constructor(e,t){this.comparator=e,this.root=t||Kt.EMPTY}insert(e,t){return new n(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,Kt.BLACK,null,null))}remove(e){return new n(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Kt.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let r=this.comparator(e,t.key);if(r===0)return t.value;r<0?t=t.left:r>0&&(t=t.right)}return null}indexOf(e){let t=0,r=this.root;for(;!r.isEmpty();){let i=this.comparator(e,r.key);if(i===0)return t+r.left.size;i<0?r=r.left:(t+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((t,r)=>(e(t,r),!1)))}toString(){let e=[];return this.inorderTraversal(((t,r)=>(e.push(`${t}:${r}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new Hr(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new Hr(this.root,e,this.comparator,!1)}getReverseIterator(){return new Hr(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new Hr(this.root,e,this.comparator,!0)}},Hr=class{constructor(e,t,r,i){this.isReverse=i,this.nodeStack=[];let s=1;for(;!e.isEmpty();)if(s=t?r(e.key,t):1,t&&i&&(s*=-1),s<0)e=this.isReverse?e.left:e.right;else{if(s===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},Kt=class n{constructor(e,t,r,i,s){this.key=e,this.value=t,this.color=r??n.RED,this.left=i??n.EMPTY,this.right=s??n.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,r,i,s){return new n(e??this.key,t??this.value,r??this.color,i??this.left,s??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,r){let i=this,s=r(e,i.key);return i=s<0?i.copy(null,null,null,i.left.insert(e,t,r),null):s===0?i.copy(null,t,null,null,null):i.copy(null,null,null,null,i.right.insert(e,t,r)),i.fixUp()}removeMin(){if(this.left.isEmpty())return n.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let r,i=this;if(t(e,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(e,t),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),t(e,i.key)===0){if(i.right.isEmpty())return n.EMPTY;r=i.right.min(),i=i.copy(r.key,r.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(e,t))}return i.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,n.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,n.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw ce(43730,{key:this.key,value:this.value});if(this.right.isRed())throw ce(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw ce(27949);return e+(this.isRed()?0:1)}};Kt.EMPTY=null,Kt.RED=!0,Kt.BLACK=!1;Kt.EMPTY=new class{constructor(){this.size=0}get key(){throw ce(57766)}get value(){throw ce(16141)}get color(){throw ce(16727)}get left(){throw ce(29726)}get right(){throw ce(36894)}copy(e,t,r,i,s){return this}insert(e,t,r){return new Kt(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var et=class n{constructor(e){this.comparator=e,this.data=new qe(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((t,r)=>(e(t),!1)))}forEachInRange(e,t){let r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){let i=r.getNext();if(this.comparator(i.key,e[1])>=0)return;t(i.key)}}forEachWhile(e,t){let r;for(r=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new na(this.data.getIterator())}getIteratorFrom(e){return new na(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach((r=>{t=t.add(r)})),t}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.data.getIterator(),r=e.data.getIterator();for(;t.hasNext();){let i=t.getNext().key,s=r.getNext().key;if(this.comparator(i,s)!==0)return!1}return!0}toArray(){let e=[];return this.forEach((t=>{e.push(t)})),e}toString(){let e=[];return this.forEach((t=>e.push(t))),"SortedSet("+e.toString()+")"}copy(e){let t=new n(this.comparator);return t.data=e,t}},na=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var kt=class n{constructor(e){this.fields=e,e.sort(_t.comparator)}static empty(){return new n([])}unionWith(e){let t=new et(_t.comparator);for(let r of this.fields)t=t.add(r);for(let r of e)t=t.add(r);return new n(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Xr(this.fields,e.fields,((t,r)=>t.isEqual(r)))}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ra=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var st=class n{constructor(e){this.binaryString=e}static fromBase64String(e){let t=(function(i){try{return atob(i)}catch(s){throw typeof DOMException<"u"&&s instanceof DOMException?new ra("Invalid base64 string: "+s):s}})(e);return new n(t)}static fromUint8Array(e){let t=(function(i){let s="";for(let a=0;a<i.length;++a)s+=String.fromCharCode(i[a]);return s})(e);return new n(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){let r=new Uint8Array(t.length);for(let i=0;i<t.length;i++)r[i]=t.charCodeAt(i);return r})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return be(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};st.EMPTY_BYTE_STRING=new st("");var NE=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function ln(n){if(Pe(!!n,39018),typeof n=="string"){let e=0,t=NE.exec(n);if(Pe(!!t,46558,{timestamp:n}),t[1]){let i=t[1];i=(i+"000000000").substr(0,9),e=Number(i)}let r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:Ue(n.seconds),nanos:Ue(n.nanos)}}function Ue(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function hn(n){return typeof n=="string"?st.fromBase64String(n):st.fromUint8Array(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gg="server_timestamp",yg="__type__",_g="__previous_value__",wg="__local_write_time__";function Oh(n){return(n?.mapValue?.fields||{})[yg]?.stringValue===gg}function Va(n){let e=n.mapValue.fields[_g];return Oh(e)?Va(e):e}function Es(n){let e=ln(n.mapValue.fields[wg].timestampValue);return new Ne(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var tl=class{constructor(e,t,r,i,s,a,c,u,l,p){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=i,this.ssl=s,this.forceLongPolling=a,this.autoDetectLongPolling=c,this.longPollingOptions=u,this.useFetchStreams=l,this.isUsingEmulator=p}},ia="(default)",sa=class n{constructor(e,t){this.projectId=e,this.database=t||ia}static empty(){return new n("","")}get isDefaultDatabase(){return this.database===ia}isEqual(e){return e instanceof n&&e.projectId===this.projectId&&e.database===this.database}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vh="__type__",Ig="__max__",Wo={mapValue:{fields:{__type__:{stringValue:Ig}}}},Mh="__vector__",ei="value";function On(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?Oh(n)?4:Eg(n)?9007199254740991:vg(n)?10:11:ce(28295,{value:n})}function Ht(n,e){if(n===e)return!0;let t=On(n);if(t!==On(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return Es(n).isEqual(Es(e));case 3:return(function(i,s){if(typeof i.timestampValue=="string"&&typeof s.timestampValue=="string"&&i.timestampValue.length===s.timestampValue.length)return i.timestampValue===s.timestampValue;let a=ln(i.timestampValue),c=ln(s.timestampValue);return a.seconds===c.seconds&&a.nanos===c.nanos})(n,e);case 5:return n.stringValue===e.stringValue;case 6:return(function(i,s){return hn(i.bytesValue).isEqual(hn(s.bytesValue))})(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return(function(i,s){return Ue(i.geoPointValue.latitude)===Ue(s.geoPointValue.latitude)&&Ue(i.geoPointValue.longitude)===Ue(s.geoPointValue.longitude)})(n,e);case 2:return(function(i,s){if("integerValue"in i&&"integerValue"in s)return Ue(i.integerValue)===Ue(s.integerValue);if("doubleValue"in i&&"doubleValue"in s){let a=Ue(i.doubleValue),c=Ue(s.doubleValue);return a===c?vs(a)===vs(c):isNaN(a)&&isNaN(c)}return!1})(n,e);case 9:return Xr(n.arrayValue.values||[],e.arrayValue.values||[],Ht);case 10:case 11:return(function(i,s){let a=i.mapValue.fields||{},c=s.mapValue.fields||{};if(mm(a)!==mm(c))return!1;for(let u in a)if(a.hasOwnProperty(u)&&(c[u]===void 0||!Ht(a[u],c[u])))return!1;return!0})(n,e);default:return ce(52216,{left:n})}}function Ts(n,e){return(n.values||[]).find((t=>Ht(t,e)))!==void 0}function ti(n,e){if(n===e)return 0;let t=On(n),r=On(e);if(t!==r)return be(t,r);switch(t){case 0:case 9007199254740991:return 0;case 1:return be(n.booleanValue,e.booleanValue);case 2:return(function(s,a){let c=Ue(s.integerValue||s.doubleValue),u=Ue(a.integerValue||a.doubleValue);return c<u?-1:c>u?1:c===u?0:isNaN(c)?isNaN(u)?0:-1:1})(n,e);case 3:return gm(n.timestampValue,e.timestampValue);case 4:return gm(Es(n),Es(e));case 5:return Xu(n.stringValue,e.stringValue);case 6:return(function(s,a){let c=hn(s),u=hn(a);return c.compareTo(u)})(n.bytesValue,e.bytesValue);case 7:return(function(s,a){let c=s.split("/"),u=a.split("/");for(let l=0;l<c.length&&l<u.length;l++){let p=be(c[l],u[l]);if(p!==0)return p}return be(c.length,u.length)})(n.referenceValue,e.referenceValue);case 8:return(function(s,a){let c=be(Ue(s.latitude),Ue(a.latitude));return c!==0?c:be(Ue(s.longitude),Ue(a.longitude))})(n.geoPointValue,e.geoPointValue);case 9:return ym(n.arrayValue,e.arrayValue);case 10:return(function(s,a){let c=s.fields||{},u=a.fields||{},l=c[ei]?.arrayValue,p=u[ei]?.arrayValue,y=be(l?.values?.length||0,p?.values?.length||0);return y!==0?y:ym(l,p)})(n.mapValue,e.mapValue);case 11:return(function(s,a){if(s===Wo.mapValue&&a===Wo.mapValue)return 0;if(s===Wo.mapValue)return 1;if(a===Wo.mapValue)return-1;let c=s.fields||{},u=Object.keys(c),l=a.fields||{},p=Object.keys(l);u.sort(),p.sort();for(let y=0;y<u.length&&y<p.length;++y){let A=Xu(u[y],p[y]);if(A!==0)return A;let b=ti(c[u[y]],l[p[y]]);if(b!==0)return b}return be(u.length,p.length)})(n.mapValue,e.mapValue);default:throw ce(23264,{he:t})}}function gm(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return be(n,e);let t=ln(n),r=ln(e),i=be(t.seconds,r.seconds);return i!==0?i:be(t.nanos,r.nanos)}function ym(n,e){let t=n.values||[],r=e.values||[];for(let i=0;i<t.length&&i<r.length;++i){let s=ti(t[i],r[i]);if(s)return s}return be(t.length,r.length)}function ni(n){return nl(n)}function nl(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(t){let r=ln(t);return`time(${r.seconds},${r.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(t){return hn(t).toBase64()})(n.bytesValue):"referenceValue"in n?(function(t){return ue.fromName(t).toString()})(n.referenceValue):"geoPointValue"in n?(function(t){return`geo(${t.latitude},${t.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(t){let r="[",i=!0;for(let s of t.values||[])i?i=!1:r+=",",r+=nl(s);return r+"]"})(n.arrayValue):"mapValue"in n?(function(t){let r=Object.keys(t.fields||{}).sort(),i="{",s=!0;for(let a of r)s?s=!1:i+=",",i+=`${a}:${nl(t.fields[a])}`;return i+"}"})(n.mapValue):ce(61005,{value:n})}function Jo(n){switch(On(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:let e=Va(n);return e?16+Jo(e):16;case 5:return 2*n.stringValue.length;case 6:return hn(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return(function(r){return(r.values||[]).reduce(((i,s)=>i+Jo(s)),0)})(n.arrayValue);case 10:case 11:return(function(r){let i=0;return Fn(r.fields,((s,a)=>{i+=s.length+Jo(a)})),i})(n.mapValue);default:throw ce(13486,{value:n})}}function _m(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function rl(n){return!!n&&"integerValue"in n}function Lh(n){return!!n&&"arrayValue"in n}function wm(n){return!!n&&"nullValue"in n}function Im(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function Yo(n){return!!n&&"mapValue"in n}function vg(n){return(n?.mapValue?.fields||{})[Vh]?.stringValue===Mh}function ps(n){if(n.geoPointValue)return{geoPointValue:{...n.geoPointValue}};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:{...n.timestampValue}};if(n.mapValue){let e={mapValue:{fields:{}}};return Fn(n.mapValue.fields,((t,r)=>e.mapValue.fields[t]=ps(r))),e}if(n.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=ps(n.arrayValue.values[t]);return e}return{...n}}function Eg(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===Ig}var v1={mapValue:{fields:{[Vh]:{stringValue:Mh},[ei]:{arrayValue:{}}}}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ht=class n{constructor(e){this.value=e}static empty(){return new n({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let r=0;r<e.length-1;++r)if(t=(t.mapValue.fields||{})[e.get(r)],!Yo(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=ps(t)}setAll(e){let t=_t.emptyPath(),r={},i=[];e.forEach(((a,c)=>{if(!t.isImmediateParentOf(c)){let u=this.getFieldsMap(t);this.applyChanges(u,r,i),r={},i=[],t=c.popLast()}a?r[c.lastSegment()]=ps(a):i.push(c.lastSegment())}));let s=this.getFieldsMap(t);this.applyChanges(s,r,i)}delete(e){let t=this.field(e.popLast());Yo(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return Ht(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let r=0;r<e.length;++r){let i=t.mapValue.fields[e.get(r)];Yo(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},t.mapValue.fields[e.get(r)]=i),t=i}return t.mapValue.fields}applyChanges(e,t,r){Fn(t,((i,s)=>e[i]=s));for(let i of r)delete e[i]}clone(){return new n(ps(this.value))}};function Tg(n){let e=[];return Fn(n.fields,((t,r)=>{let i=new _t([t]);if(Yo(r)){let s=Tg(r.mapValue).fields;if(s.length===0)e.push(i);else for(let a of s)e.push(i.child(a))}else e.push(i)})),new kt(e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var It=class n{constructor(e,t,r,i,s,a,c){this.key=e,this.documentType=t,this.version=r,this.readTime=i,this.createTime=s,this.data=a,this.documentState=c}static newInvalidDocument(e){return new n(e,0,pe.min(),pe.min(),pe.min(),ht.empty(),0)}static newFoundDocument(e,t,r,i){return new n(e,1,t,pe.min(),r,i,0)}static newNoDocument(e,t){return new n(e,2,t,pe.min(),pe.min(),ht.empty(),0)}static newUnknownDocument(e,t){return new n(e,3,t,pe.min(),pe.min(),ht.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(pe.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=ht.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=ht.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=pe.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof n&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new n(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ri=class{constructor(e,t){this.position=e,this.inclusive=t}};function vm(n,e,t){let r=0;for(let i=0;i<n.position.length;i++){let s=e[i],a=n.position[i];if(s.field.isKeyField()?r=ue.comparator(ue.fromName(a.referenceValue),t.key):r=ti(a,t.data.field(s.field)),s.dir==="desc"&&(r*=-1),r!==0)break}return r}function Em(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!Ht(n.position[t],e.position[t]))return!1;return!0}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ii=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function DE(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var oa=class{},Ke=class n extends oa{constructor(e,t,r){super(),this.field=e,this.op=t,this.value=r}static create(e,t,r){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,r):new sl(e,t,r):t==="array-contains"?new cl(e,r):t==="in"?new ul(e,r):t==="not-in"?new ll(e,r):t==="array-contains-any"?new hl(e,r):new n(e,t,r)}static createKeyFieldInFilter(e,t,r){return t==="in"?new ol(e,r):new al(e,r)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(ti(t,this.value)):t!==null&&On(this.value)===On(t)&&this.matchesComparison(ti(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return ce(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},Mt=class n extends oa{constructor(e,t){super(),this.filters=e,this.op=t,this.Pe=null}static create(e,t){return new n(e,t)}matches(e){return bg(this)?this.filters.find((t=>!t.matches(e)))===void 0:this.filters.find((t=>t.matches(e)))!==void 0}getFlattenedFilters(){return this.Pe!==null||(this.Pe=this.filters.reduce(((e,t)=>e.concat(t.getFlattenedFilters())),[])),this.Pe}getFilters(){return Object.assign([],this.filters)}};function bg(n){return n.op==="and"}function Ag(n){return xE(n)&&bg(n)}function xE(n){for(let e of n.filters)if(e instanceof Mt)return!1;return!0}function il(n){if(n instanceof Ke)return n.field.canonicalString()+n.op.toString()+ni(n.value);if(Ag(n))return n.filters.map((e=>il(e))).join(",");{let e=n.filters.map((t=>il(t))).join(",");return`${n.op}(${e})`}}function Sg(n,e){return n instanceof Ke?(function(r,i){return i instanceof Ke&&r.op===i.op&&r.field.isEqual(i.field)&&Ht(r.value,i.value)})(n,e):n instanceof Mt?(function(r,i){return i instanceof Mt&&r.op===i.op&&r.filters.length===i.filters.length?r.filters.reduce(((s,a,c)=>s&&Sg(a,i.filters[c])),!0):!1})(n,e):void ce(19439)}function Rg(n){return n instanceof Ke?(function(t){return`${t.field.canonicalString()} ${t.op} ${ni(t.value)}`})(n):n instanceof Mt?(function(t){return t.op.toString()+" {"+t.getFilters().map(Rg).join(" ,")+"}"})(n):"Filter"}var sl=class extends Ke{constructor(e,t,r){super(e,t,r),this.key=ue.fromName(r.referenceValue)}matches(e){let t=ue.comparator(e.key,this.key);return this.matchesComparison(t)}},ol=class extends Ke{constructor(e,t){super(e,"in",t),this.keys=kg("in",t)}matches(e){return this.keys.some((t=>t.isEqual(e.key)))}},al=class extends Ke{constructor(e,t){super(e,"not-in",t),this.keys=kg("not-in",t)}matches(e){return!this.keys.some((t=>t.isEqual(e.key)))}};function kg(n,e){return(e.arrayValue?.values||[]).map((t=>ue.fromName(t.referenceValue)))}var cl=class extends Ke{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return Lh(t)&&Ts(t.arrayValue,this.value)}},ul=class extends Ke{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&Ts(this.value.arrayValue,t)}},ll=class extends Ke{constructor(e,t){super(e,"not-in",t)}matches(e){if(Ts(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!Ts(this.value.arrayValue,t)}},hl=class extends Ke{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!Lh(t)||!t.arrayValue.values)&&t.arrayValue.values.some((r=>Ts(this.value.arrayValue,r)))}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dl=class{constructor(e,t=null,r=[],i=[],s=null,a=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=i,this.limit=s,this.startAt=a,this.endAt=c,this.Te=null}};function Tm(n,e=null,t=[],r=[],i=null,s=null,a=null){return new dl(n,e,t,r,i,s,a)}function Fh(n){let e=ge(n);if(e.Te===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map((r=>il(r))).join(","),t+="|ob:",t+=e.orderBy.map((r=>(function(s){return s.field.canonicalString()+s.dir})(r))).join(","),Vs(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map((r=>ni(r))).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map((r=>ni(r))).join(",")),e.Te=t}return e.Te}function Uh(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!DE(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!Sg(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!Em(n.startAt,e.startAt)&&Em(n.endAt,e.endAt)}function fl(n){return ue.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dr=class{constructor(e,t=null,r=[],i=[],s=null,a="F",c=null,u=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=i,this.limit=s,this.limitType=a,this.startAt=c,this.endAt=u,this.Ie=null,this.Ee=null,this.de=null,this.startAt,this.endAt}};function OE(n,e,t,r,i,s,a,c){return new dr(n,e,t,r,i,s,a,c)}function Ma(n){return new dr(n)}function bm(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function Pg(n){return n.collectionGroup!==null}function ms(n){let e=ge(n);if(e.Ie===null){e.Ie=[];let t=new Set;for(let s of e.explicitOrderBy)e.Ie.push(s),t.add(s.field.canonicalString());let r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let c=new et(_t.comparator);return a.filters.forEach((u=>{u.getFlattenedFilters().forEach((l=>{l.isInequality()&&(c=c.add(l.field))}))})),c})(e).forEach((s=>{t.has(s.canonicalString())||s.isKeyField()||e.Ie.push(new ii(s,r))})),t.has(_t.keyField().canonicalString())||e.Ie.push(new ii(_t.keyField(),r))}return e.Ie}function Wt(n){let e=ge(n);return e.Ee||(e.Ee=VE(e,ms(n))),e.Ee}function VE(n,e){if(n.limitType==="F")return Tm(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map((i=>{let s=i.dir==="desc"?"asc":"desc";return new ii(i.field,s)}));let t=n.endAt?new ri(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new ri(n.startAt.position,n.startAt.inclusive):null;return Tm(n.path,n.collectionGroup,e,n.filters,n.limit,t,r)}}function pl(n,e){let t=n.filters.concat([e]);return new dr(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function ml(n,e,t){return new dr(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function La(n,e){return Uh(Wt(n),Wt(e))&&n.limitType===e.limitType}function Cg(n){return`${Fh(Wt(n))}|lt:${n.limitType}`}function Gr(n){return`Query(target=${(function(t){let r=t.path.canonicalString();return t.collectionGroup!==null&&(r+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(r+=`, filters: [${t.filters.map((i=>Rg(i))).join(", ")}]`),Vs(t.limit)||(r+=", limit: "+t.limit),t.orderBy.length>0&&(r+=`, orderBy: [${t.orderBy.map((i=>(function(a){return`${a.field.canonicalString()} (${a.dir})`})(i))).join(", ")}]`),t.startAt&&(r+=", startAt: ",r+=t.startAt.inclusive?"b:":"a:",r+=t.startAt.position.map((i=>ni(i))).join(",")),t.endAt&&(r+=", endAt: ",r+=t.endAt.inclusive?"a:":"b:",r+=t.endAt.position.map((i=>ni(i))).join(",")),`Target(${r})`})(Wt(n))}; limitType=${n.limitType})`}function Fa(n,e){return e.isFoundDocument()&&(function(r,i){let s=i.key.path;return r.collectionGroup!==null?i.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(s):ue.isDocumentKey(r.path)?r.path.isEqual(s):r.path.isImmediateParentOf(s)})(n,e)&&(function(r,i){for(let s of ms(r))if(!s.field.isKeyField()&&i.data.field(s.field)===null)return!1;return!0})(n,e)&&(function(r,i){for(let s of r.filters)if(!s.matches(i))return!1;return!0})(n,e)&&(function(r,i){return!(r.startAt&&!(function(a,c,u){let l=vm(a,c,u);return a.inclusive?l<=0:l<0})(r.startAt,ms(r),i)||r.endAt&&!(function(a,c,u){let l=vm(a,c,u);return a.inclusive?l>=0:l>0})(r.endAt,ms(r),i))})(n,e)}function ME(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function Ng(n){return(e,t)=>{let r=!1;for(let i of ms(n)){let s=LE(i,e,t);if(s!==0)return s;r=r||i.field.isKeyField()}return 0}}function LE(n,e,t){let r=n.field.isKeyField()?ue.comparator(e.key,t.key):(function(s,a,c){let u=a.data.field(s),l=c.data.field(s);return u!==null&&l!==null?ti(u,l):ce(42886)})(n.field,e,t);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return ce(19790,{direction:n.dir})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dn=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r!==void 0){for(let[i,s]of r)if(this.equalsFn(i,e))return s}}has(e){return this.get(e)!==void 0}set(e,t){let r=this.mapKeyFn(e),i=this.inner[r];if(i===void 0)return this.inner[r]=[[e,t]],void this.innerSize++;for(let s=0;s<i.length;s++)if(this.equalsFn(i[s][0],e))return void(i[s]=[e,t]);i.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r===void 0)return!1;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return r.length===1?delete this.inner[t]:r.splice(i,1),this.innerSize--,!0;return!1}forEach(e){Fn(this.inner,((t,r)=>{for(let[i,s]of r)e(i,s)}))}isEmpty(){return mg(this.inner)}size(){return this.innerSize}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var FE=new qe(ue.comparator);function fn(){return FE}var Dg=new qe(ue.comparator);function ds(...n){let e=Dg;for(let t of n)e=e.insert(t.key,t);return e}function xg(n){let e=Dg;return n.forEach(((t,r)=>e=e.insert(t,r.overlayedDocument))),e}function ar(){return gs()}function Og(){return gs()}function gs(){return new dn((n=>n.toString()),((n,e)=>n.isEqual(e)))}var UE=new qe(ue.comparator),BE=new et(ue.comparator);function Ae(...n){let e=BE;for(let t of n)e=e.add(t);return e}var qE=new et(be);function jE(){return qE}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Bh(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:vs(e)?"-0":e}}function Vg(n){return{integerValue:""+n}}function zE(n,e){return _E(e)?Vg(e):Bh(n,e)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var si=class{constructor(){this._=void 0}};function $E(n,e,t){return n instanceof fr?(function(i,s){let a={fields:{[yg]:{stringValue:gg},[wg]:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return s&&Oh(s)&&(s=Va(s)),s&&(a.fields[_g]=s),{mapValue:a}})(t,e):n instanceof pr?Lg(n,e):n instanceof Vn?Fg(n,e):(function(i,s){let a=Mg(i,s),c=Am(a)+Am(i.Ae);return rl(a)&&rl(i.Ae)?Vg(c):Bh(i.serializer,c)})(n,e)}function GE(n,e,t){return n instanceof pr?Lg(n,e):n instanceof Vn?Fg(n,e):t}function Mg(n,e){return n instanceof oi?(function(r){return rl(r)||(function(s){return!!s&&"doubleValue"in s})(r)})(e)?e:{integerValue:0}:null}var fr=class extends si{},pr=class extends si{constructor(e){super(),this.elements=e}};function Lg(n,e){let t=Ug(e);for(let r of n.elements)t.some((i=>Ht(i,r)))||t.push(r);return{arrayValue:{values:t}}}var Vn=class extends si{constructor(e){super(),this.elements=e}};function Fg(n,e){let t=Ug(e);for(let r of n.elements)t=t.filter((i=>!Ht(i,r)));return{arrayValue:{values:t}}}var oi=class extends si{constructor(e,t){super(),this.serializer=e,this.Ae=t}};function Am(n){return Ue(n.integerValue||n.doubleValue)}function Ug(n){return Lh(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var aa=class{constructor(e,t){this.field=e,this.transform=t}};function KE(n,e){return n.field.isEqual(e.field)&&(function(r,i){return r instanceof pr&&i instanceof pr||r instanceof Vn&&i instanceof Vn?Xr(r.elements,i.elements,Ht):r instanceof oi&&i instanceof oi?Ht(r.Ae,i.Ae):r instanceof fr&&i instanceof fr})(n.transform,e.transform)}var gl=class{constructor(e,t){this.version=e,this.transformResults=t}},yt=class n{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new n}static exists(e){return new n(void 0,e)}static updateTime(e){return new n(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function Xo(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}var ai=class{};function Bg(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new ci(n.key,yt.none()):new mr(n.key,n.data,yt.none());{let t=n.data,r=ht.empty(),i=new et(_t.comparator);for(let s of e.fields)if(!i.has(s)){let a=t.field(s);a===null&&s.length>1&&(s=s.popLast(),a=t.field(s)),a===null?r.delete(s):r.set(s,a),i=i.add(s)}return new Qt(n.key,r,new kt(i.toArray()),yt.none())}}function WE(n,e,t){n instanceof mr?(function(i,s,a){let c=i.value.clone(),u=Rm(i.fieldTransforms,s,a.transformResults);c.setAll(u),s.convertToFoundDocument(a.version,c).setHasCommittedMutations()})(n,e,t):n instanceof Qt?(function(i,s,a){if(!Xo(i.precondition,s))return void s.convertToUnknownDocument(a.version);let c=Rm(i.fieldTransforms,s,a.transformResults),u=s.data;u.setAll(qg(i)),u.setAll(c),s.convertToFoundDocument(a.version,u).setHasCommittedMutations()})(n,e,t):(function(i,s,a){s.convertToNoDocument(a.version).setHasCommittedMutations()})(0,e,t)}function ys(n,e,t,r){return n instanceof mr?(function(s,a,c,u){if(!Xo(s.precondition,a))return c;let l=s.value.clone(),p=km(s.fieldTransforms,u,a);return l.setAll(p),a.convertToFoundDocument(a.version,l).setHasLocalMutations(),null})(n,e,t,r):n instanceof Qt?(function(s,a,c,u){if(!Xo(s.precondition,a))return c;let l=km(s.fieldTransforms,u,a),p=a.data;return p.setAll(qg(s)),p.setAll(l),a.convertToFoundDocument(a.version,p).setHasLocalMutations(),c===null?null:c.unionWith(s.fieldMask.fields).unionWith(s.fieldTransforms.map((y=>y.field)))})(n,e,t,r):(function(s,a,c){return Xo(s.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):c})(n,e,t)}function HE(n,e){let t=null;for(let r of n.fieldTransforms){let i=e.data.field(r.field),s=Mg(r.transform,i||null);s!=null&&(t===null&&(t=ht.empty()),t.set(r.field,s))}return t||null}function Sm(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!(function(r,i){return r===void 0&&i===void 0||!(!r||!i)&&Xr(r,i,((s,a)=>KE(s,a)))})(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}var mr=class extends ai{constructor(e,t,r,i=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}},Qt=class extends ai{constructor(e,t,r,i,s=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=i,this.fieldTransforms=s,this.type=1}getFieldMask(){return this.fieldMask}};function qg(n){let e=new Map;return n.fieldMask.fields.forEach((t=>{if(!t.isEmpty()){let r=n.data.field(t);e.set(t,r)}})),e}function Rm(n,e,t){let r=new Map;Pe(n.length===t.length,32656,{Re:t.length,Ve:n.length});for(let i=0;i<t.length;i++){let s=n[i],a=s.transform,c=e.data.field(s.field);r.set(s.field,GE(a,c,t[i]))}return r}function km(n,e,t){let r=new Map;for(let i of n){let s=i.transform,a=t.data.field(i.field);r.set(i.field,$E(s,a,e))}return r}var ci=class extends ai{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},ca=class extends ai{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var yl=class{constructor(e,t,r,i){this.batchId=e,this.localWriteTime=t,this.baseMutations=r,this.mutations=i}applyToRemoteDocument(e,t){let r=t.mutationResults;for(let i=0;i<this.mutations.length;i++){let s=this.mutations[i];s.key.isEqual(e.key)&&WE(s,e,r[i])}}applyToLocalView(e,t){for(let r of this.baseMutations)r.key.isEqual(e.key)&&(t=ys(r,e,t,this.localWriteTime));for(let r of this.mutations)r.key.isEqual(e.key)&&(t=ys(r,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let r=Og();return this.mutations.forEach((i=>{let s=e.get(i.key),a=s.overlayedDocument,c=this.applyToLocalView(a,s.mutatedFields);c=t.has(i.key)?null:c;let u=Bg(a,c);u!==null&&r.set(i.key,u),a.isValidDocument()||a.convertToNoDocument(pe.min())})),r}keys(){return this.mutations.reduce(((e,t)=>e.add(t.key)),Ae())}isEqual(e){return this.batchId===e.batchId&&Xr(this.mutations,e.mutations,((t,r)=>Sm(t,r)))&&Xr(this.baseMutations,e.baseMutations,((t,r)=>Sm(t,r)))}},_l=class n{constructor(e,t,r,i){this.batch=e,this.commitVersion=t,this.mutationResults=r,this.docVersions=i}static from(e,t,r){Pe(e.mutations.length===r.length,58842,{me:e.mutations.length,fe:r.length});let i=(function(){return UE})(),s=e.mutations;for(let a=0;a<s.length;a++)i=i.insert(s[a].key,r[a].version);return new n(e,t,r,i)}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wl=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Il=class{constructor(e,t){this.count=e,this.unchangedNames=t}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $e,ke;function jg(n){switch(n){case K.OK:return ce(64938);case K.CANCELLED:case K.UNKNOWN:case K.DEADLINE_EXCEEDED:case K.RESOURCE_EXHAUSTED:case K.INTERNAL:case K.UNAVAILABLE:case K.UNAUTHENTICATED:return!1;case K.INVALID_ARGUMENT:case K.NOT_FOUND:case K.ALREADY_EXISTS:case K.PERMISSION_DENIED:case K.FAILED_PRECONDITION:case K.ABORTED:case K.OUT_OF_RANGE:case K.UNIMPLEMENTED:case K.DATA_LOSS:return!0;default:return ce(15467,{code:n})}}function zg(n){if(n===void 0)return un("GRPC error has no .code"),K.UNKNOWN;switch(n){case $e.OK:return K.OK;case $e.CANCELLED:return K.CANCELLED;case $e.UNKNOWN:return K.UNKNOWN;case $e.DEADLINE_EXCEEDED:return K.DEADLINE_EXCEEDED;case $e.RESOURCE_EXHAUSTED:return K.RESOURCE_EXHAUSTED;case $e.INTERNAL:return K.INTERNAL;case $e.UNAVAILABLE:return K.UNAVAILABLE;case $e.UNAUTHENTICATED:return K.UNAUTHENTICATED;case $e.INVALID_ARGUMENT:return K.INVALID_ARGUMENT;case $e.NOT_FOUND:return K.NOT_FOUND;case $e.ALREADY_EXISTS:return K.ALREADY_EXISTS;case $e.PERMISSION_DENIED:return K.PERMISSION_DENIED;case $e.FAILED_PRECONDITION:return K.FAILED_PRECONDITION;case $e.ABORTED:return K.ABORTED;case $e.OUT_OF_RANGE:return K.OUT_OF_RANGE;case $e.UNIMPLEMENTED:return K.UNIMPLEMENTED;case $e.DATA_LOSS:return K.DATA_LOSS;default:return ce(39323,{code:n})}}(ke=$e||($e={}))[ke.OK=0]="OK",ke[ke.CANCELLED=1]="CANCELLED",ke[ke.UNKNOWN=2]="UNKNOWN",ke[ke.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",ke[ke.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",ke[ke.NOT_FOUND=5]="NOT_FOUND",ke[ke.ALREADY_EXISTS=6]="ALREADY_EXISTS",ke[ke.PERMISSION_DENIED=7]="PERMISSION_DENIED",ke[ke.UNAUTHENTICATED=16]="UNAUTHENTICATED",ke[ke.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",ke[ke.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",ke[ke.ABORTED=10]="ABORTED",ke[ke.OUT_OF_RANGE=11]="OUT_OF_RANGE",ke[ke.UNIMPLEMENTED=12]="UNIMPLEMENTED",ke[ke.INTERNAL=13]="INTERNAL",ke[ke.UNAVAILABLE=14]="UNAVAILABLE",ke[ke.DATA_LOSS=15]="DATA_LOSS";/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var QE=null;/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function JE(){return new TextEncoder}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var YE=new on([4294967295,4294967295],0);function Pm(n){let e=JE().encode(n),t=new Mu;return t.update(e),new Uint8Array(t.digest())}function Cm(n){let e=new DataView(n.buffer),t=e.getUint32(0,!0),r=e.getUint32(4,!0),i=e.getUint32(8,!0),s=e.getUint32(12,!0);return[new on([t,r],0),new on([i,s],0)]}var vl=class n{constructor(e,t,r){if(this.bitmap=e,this.padding=t,this.hashCount=r,t<0||t>=8)throw new cr(`Invalid padding: ${t}`);if(r<0)throw new cr(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new cr(`Invalid hash count: ${r}`);if(e.length===0&&t!==0)throw new cr(`Invalid padding when bitmap length is 0: ${t}`);this.ge=8*e.length-t,this.pe=on.fromNumber(this.ge)}ye(e,t,r){let i=e.add(t.multiply(on.fromNumber(r)));return i.compare(YE)===1&&(i=new on([i.getBits(0),i.getBits(1)],0)),i.modulo(this.pe).toNumber()}we(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.ge===0)return!1;let t=Pm(e),[r,i]=Cm(t);for(let s=0;s<this.hashCount;s++){let a=this.ye(r,i,s);if(!this.we(a))return!1}return!0}static create(e,t,r){let i=e%8==0?0:8-e%8,s=new Uint8Array(Math.ceil(e/8)),a=new n(s,i,t);return r.forEach((c=>a.insert(c))),a}insert(e){if(this.ge===0)return;let t=Pm(e),[r,i]=Cm(t);for(let s=0;s<this.hashCount;s++){let a=this.ye(r,i,s);this.Se(a)}}Se(e){let t=Math.floor(e/8),r=e%8;this.bitmap[t]|=1<<r}},cr=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ua=class n{constructor(e,t,r,i,s){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=r,this.documentUpdates=i,this.resolvedLimboDocuments=s}static createSynthesizedRemoteEventForCurrentChange(e,t,r){let i=new Map;return i.set(e,bs.createSynthesizedTargetChangeForCurrentChange(e,t,r)),new n(pe.min(),i,new qe(be),fn(),Ae())}},bs=class n{constructor(e,t,r,i,s){this.resumeToken=e,this.current=t,this.addedDocuments=r,this.modifiedDocuments=i,this.removedDocuments=s}static createSynthesizedTargetChangeForCurrentChange(e,t,r){return new n(r,t,Ae(),Ae(),Ae())}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qr=class{constructor(e,t,r,i){this.be=e,this.removedTargetIds=t,this.key=r,this.De=i}},la=class{constructor(e,t){this.targetId=e,this.Ce=t}},ha=class{constructor(e,t,r=st.EMPTY_BYTE_STRING,i=null){this.state=e,this.targetIds=t,this.resumeToken=r,this.cause=i}},da=class{constructor(){this.ve=0,this.Fe=Nm(),this.Me=st.EMPTY_BYTE_STRING,this.xe=!1,this.Oe=!0}get current(){return this.xe}get resumeToken(){return this.Me}get Ne(){return this.ve!==0}get Be(){return this.Oe}Le(e){e.approximateByteSize()>0&&(this.Oe=!0,this.Me=e)}ke(){let e=Ae(),t=Ae(),r=Ae();return this.Fe.forEach(((i,s)=>{switch(s){case 0:e=e.add(i);break;case 2:t=t.add(i);break;case 1:r=r.add(i);break;default:ce(38017,{changeType:s})}})),new bs(this.Me,this.xe,e,t,r)}qe(){this.Oe=!1,this.Fe=Nm()}Qe(e,t){this.Oe=!0,this.Fe=this.Fe.insert(e,t)}$e(e){this.Oe=!0,this.Fe=this.Fe.remove(e)}Ue(){this.ve+=1}Ke(){this.ve-=1,Pe(this.ve>=0,3241,{ve:this.ve})}We(){this.Oe=!0,this.xe=!0}},El=class{constructor(e){this.Ge=e,this.ze=new Map,this.je=fn(),this.Je=Ho(),this.He=Ho(),this.Ye=new qe(be)}Ze(e){for(let t of e.be)e.De&&e.De.isFoundDocument()?this.Xe(t,e.De):this.et(t,e.key,e.De);for(let t of e.removedTargetIds)this.et(t,e.key,e.De)}tt(e){this.forEachTarget(e,(t=>{let r=this.nt(t);switch(e.state){case 0:this.rt(t)&&r.Le(e.resumeToken);break;case 1:r.Ke(),r.Ne||r.qe(),r.Le(e.resumeToken);break;case 2:r.Ke(),r.Ne||this.removeTarget(t);break;case 3:this.rt(t)&&(r.We(),r.Le(e.resumeToken));break;case 4:this.rt(t)&&(this.it(t),r.Le(e.resumeToken));break;default:ce(56790,{state:e.state})}}))}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.ze.forEach(((r,i)=>{this.rt(i)&&t(i)}))}st(e){let t=e.targetId,r=e.Ce.count,i=this.ot(t);if(i){let s=i.target;if(fl(s))if(r===0){let a=new ue(s.path);this.et(t,a,It.newNoDocument(a,pe.min()))}else Pe(r===1,20013,{expectedCount:r});else{let a=this._t(t);if(a!==r){let c=this.ut(e),u=c?this.ct(c,e,a):1;if(u!==0){this.it(t);let l=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Ye=this.Ye.insert(t,l)}QE?.lt((function(p,y,A,b,k){let P={localCacheCount:p,existenceFilterCount:y.count,databaseId:A.database,projectId:A.projectId},O=y.unchangedNames;return O&&(P.bloomFilter={applied:k===0,hashCount:O?.hashCount??0,bitmapLength:O?.bits?.bitmap?.length??0,padding:O?.bits?.padding??0,mightContain:U=>b?.mightContain(U)??!1}),P})(a,e.Ce,this.Ge.ht(),c,u))}}}}ut(e){let t=e.Ce.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:r="",padding:i=0},hashCount:s=0}=t,a,c;try{a=hn(r).toUint8Array()}catch(u){if(u instanceof ra)return Yr("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{c=new vl(a,i,s)}catch(u){return Yr(u instanceof cr?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return c.ge===0?null:c}ct(e,t,r){return t.Ce.count===r-this.Pt(e,t.targetId)?0:2}Pt(e,t){let r=this.Ge.getRemoteKeysForTarget(t),i=0;return r.forEach((s=>{let a=this.Ge.ht(),c=`projects/${a.projectId}/databases/${a.database}/documents/${s.path.canonicalString()}`;e.mightContain(c)||(this.et(t,s,null),i++)})),i}Tt(e){let t=new Map;this.ze.forEach(((s,a)=>{let c=this.ot(a);if(c){if(s.current&&fl(c.target)){let u=new ue(c.target.path);this.It(u).has(a)||this.Et(a,u)||this.et(a,u,It.newNoDocument(u,e))}s.Be&&(t.set(a,s.ke()),s.qe())}}));let r=Ae();this.He.forEach(((s,a)=>{let c=!0;a.forEachWhile((u=>{let l=this.ot(u);return!l||l.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)})),c&&(r=r.add(s))})),this.je.forEach(((s,a)=>a.setReadTime(e)));let i=new ua(e,t,this.Ye,this.je,r);return this.je=fn(),this.Je=Ho(),this.He=Ho(),this.Ye=new qe(be),i}Xe(e,t){if(!this.rt(e))return;let r=this.Et(e,t.key)?2:0;this.nt(e).Qe(t.key,r),this.je=this.je.insert(t.key,t),this.Je=this.Je.insert(t.key,this.It(t.key).add(e)),this.He=this.He.insert(t.key,this.dt(t.key).add(e))}et(e,t,r){if(!this.rt(e))return;let i=this.nt(e);this.Et(e,t)?i.Qe(t,1):i.$e(t),this.He=this.He.insert(t,this.dt(t).delete(e)),this.He=this.He.insert(t,this.dt(t).add(e)),r&&(this.je=this.je.insert(t,r))}removeTarget(e){this.ze.delete(e)}_t(e){let t=this.nt(e).ke();return this.Ge.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}Ue(e){this.nt(e).Ue()}nt(e){let t=this.ze.get(e);return t||(t=new da,this.ze.set(e,t)),t}dt(e){let t=this.He.get(e);return t||(t=new et(be),this.He=this.He.insert(e,t)),t}It(e){let t=this.Je.get(e);return t||(t=new et(be),this.Je=this.Je.insert(e,t)),t}rt(e){let t=this.ot(e)!==null;return t||se("WatchChangeAggregator","Detected inactive target",e),t}ot(e){let t=this.ze.get(e);return t&&t.Ne?null:this.Ge.At(e)}it(e){this.ze.set(e,new da),this.Ge.getRemoteKeysForTarget(e).forEach((t=>{this.et(e,t,null)}))}Et(e,t){return this.Ge.getRemoteKeysForTarget(e).has(t)}};function Ho(){return new qe(ue.comparator)}function Nm(){return new qe(ue.comparator)}var XE={asc:"ASCENDING",desc:"DESCENDING"},ZE={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},eT={and:"AND",or:"OR"},Tl=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function bl(n,e){return n.useProto3Json||Vs(e)?e:{value:e}}function fa(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function $g(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function tT(n,e){return fa(n,e.toTimestamp())}function wt(n){return Pe(!!n,49232),pe.fromTimestamp((function(t){let r=ln(t);return new Ne(r.seconds,r.nanos)})(n))}function qh(n,e){return Al(n,e).canonicalString()}function Al(n,e){let t=(function(i){return new Le(["projects",i.projectId,"databases",i.database])})(n).child("documents");return e===void 0?t:t.child(e)}function Gg(n){let e=Le.fromString(n);return Pe(Yg(e),10190,{key:e.toString()}),e}function pa(n,e){return qh(n.databaseId,e.path)}function _s(n,e){let t=Gg(e);if(t.get(1)!==n.databaseId.projectId)throw new re(K.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new re(K.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new ue(Wg(t))}function Kg(n,e){return qh(n.databaseId,e)}function nT(n){let e=Gg(n);return e.length===4?Le.emptyPath():Wg(e)}function Sl(n){return new Le(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function Wg(n){return Pe(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function Dm(n,e,t){return{name:pa(n,e),fields:t.value.mapValue.fields}}function rT(n,e){return"found"in e?(function(r,i){Pe(!!i.found,43571),i.found.name,i.found.updateTime;let s=_s(r,i.found.name),a=wt(i.found.updateTime),c=i.found.createTime?wt(i.found.createTime):pe.min(),u=new ht({mapValue:{fields:i.found.fields}});return It.newFoundDocument(s,a,c,u)})(n,e):"missing"in e?(function(r,i){Pe(!!i.missing,3894),Pe(!!i.readTime,22933);let s=_s(r,i.missing),a=wt(i.readTime);return It.newNoDocument(s,a)})(n,e):ce(7234,{result:e})}function iT(n,e){let t;if("targetChange"in e){e.targetChange;let r=(function(l){return l==="NO_CHANGE"?0:l==="ADD"?1:l==="REMOVE"?2:l==="CURRENT"?3:l==="RESET"?4:ce(39313,{state:l})})(e.targetChange.targetChangeType||"NO_CHANGE"),i=e.targetChange.targetIds||[],s=(function(l,p){return l.useProto3Json?(Pe(p===void 0||typeof p=="string",58123),st.fromBase64String(p||"")):(Pe(p===void 0||p instanceof Buffer||p instanceof Uint8Array,16193),st.fromUint8Array(p||new Uint8Array))})(n,e.targetChange.resumeToken),a=e.targetChange.cause,c=a&&(function(l){let p=l.code===void 0?K.UNKNOWN:zg(l.code);return new re(p,l.message||"")})(a);t=new ha(r,i,s,c||null)}else if("documentChange"in e){e.documentChange;let r=e.documentChange;r.document,r.document.name,r.document.updateTime;let i=_s(n,r.document.name),s=wt(r.document.updateTime),a=r.document.createTime?wt(r.document.createTime):pe.min(),c=new ht({mapValue:{fields:r.document.fields}}),u=It.newFoundDocument(i,s,a,c),l=r.targetIds||[],p=r.removedTargetIds||[];t=new Qr(l,p,u.key,u)}else if("documentDelete"in e){e.documentDelete;let r=e.documentDelete;r.document;let i=_s(n,r.document),s=r.readTime?wt(r.readTime):pe.min(),a=It.newNoDocument(i,s),c=r.removedTargetIds||[];t=new Qr([],c,a.key,a)}else if("documentRemove"in e){e.documentRemove;let r=e.documentRemove;r.document;let i=_s(n,r.document),s=r.removedTargetIds||[];t=new Qr([],s,i,null)}else{if(!("filter"in e))return ce(11601,{Rt:e});{e.filter;let r=e.filter;r.targetId;let{count:i=0,unchangedNames:s}=r,a=new Il(i,s),c=r.targetId;t=new la(c,a)}}return t}function Hg(n,e){let t;if(e instanceof mr)t={update:Dm(n,e.key,e.value)};else if(e instanceof ci)t={delete:pa(n,e.key)};else if(e instanceof Qt)t={update:Dm(n,e.key,e.data),updateMask:fT(e.fieldMask)};else{if(!(e instanceof ca))return ce(16599,{Vt:e.type});t={verify:pa(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map((r=>(function(s,a){let c=a.transform;if(c instanceof fr)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof pr)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof Vn)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof oi)return{fieldPath:a.field.canonicalString(),increment:c.Ae};throw ce(20930,{transform:a.transform})})(0,r)))),e.precondition.isNone||(t.currentDocument=(function(i,s){return s.updateTime!==void 0?{updateTime:tT(i,s.updateTime)}:s.exists!==void 0?{exists:s.exists}:ce(27497)})(n,e.precondition)),t}function sT(n,e){return n&&n.length>0?(Pe(e!==void 0,14353),n.map((t=>(function(i,s){let a=i.updateTime?wt(i.updateTime):wt(s);return a.isEqual(pe.min())&&(a=wt(s)),new gl(a,i.transformResults||[])})(t,e)))):[]}function oT(n,e){return{documents:[Kg(n,e.path)]}}function aT(n,e){let t={structuredQuery:{}},r=e.path,i;e.collectionGroup!==null?(i=r,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(i=r.popLast(),t.structuredQuery.from=[{collectionId:r.lastSegment()}]),t.parent=Kg(n,i);let s=(function(l){if(l.length!==0)return Jg(Mt.create(l,"and"))})(e.filters);s&&(t.structuredQuery.where=s);let a=(function(l){if(l.length!==0)return l.map((p=>(function(A){return{field:Kr(A.field),direction:lT(A.dir)}})(p)))})(e.orderBy);a&&(t.structuredQuery.orderBy=a);let c=bl(n,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=(function(l){return{before:l.inclusive,values:l.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(l){return{before:!l.inclusive,values:l.position}})(e.endAt)),{ft:t,parent:i}}function cT(n){let e=nT(n.parent),t=n.structuredQuery,r=t.from?t.from.length:0,i=null;if(r>0){Pe(r===1,65062);let p=t.from[0];p.allDescendants?i=p.collectionId:e=e.child(p.collectionId)}let s=[];t.where&&(s=(function(y){let A=Qg(y);return A instanceof Mt&&Ag(A)?A.getFilters():[A]})(t.where));let a=[];t.orderBy&&(a=(function(y){return y.map((A=>(function(k){return new ii(Wr(k.field),(function(O){switch(O){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(k.direction))})(A)))})(t.orderBy));let c=null;t.limit&&(c=(function(y){let A;return A=typeof y=="object"?y.value:y,Vs(A)?null:A})(t.limit));let u=null;t.startAt&&(u=(function(y){let A=!!y.before,b=y.values||[];return new ri(b,A)})(t.startAt));let l=null;return t.endAt&&(l=(function(y){let A=!y.before,b=y.values||[];return new ri(b,A)})(t.endAt)),OE(e,i,a,s,c,"F",u,l)}function uT(n,e){let t=(function(i){switch(i){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return ce(28987,{purpose:i})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function Qg(n){return n.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":let r=Wr(t.unaryFilter.field);return Ke.create(r,"==",{doubleValue:NaN});case"IS_NULL":let i=Wr(t.unaryFilter.field);return Ke.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let s=Wr(t.unaryFilter.field);return Ke.create(s,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let a=Wr(t.unaryFilter.field);return Ke.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return ce(61313);default:return ce(60726)}})(n):n.fieldFilter!==void 0?(function(t){return Ke.create(Wr(t.fieldFilter.field),(function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return ce(58110);default:return ce(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(t){return Mt.create(t.compositeFilter.filters.map((r=>Qg(r))),(function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return ce(1026)}})(t.compositeFilter.op))})(n):ce(30097,{filter:n})}function lT(n){return XE[n]}function hT(n){return ZE[n]}function dT(n){return eT[n]}function Kr(n){return{fieldPath:n.canonicalString()}}function Wr(n){return _t.fromServerFormat(n.fieldPath)}function Jg(n){return n instanceof Ke?(function(t){if(t.op==="=="){if(Im(t.value))return{unaryFilter:{field:Kr(t.field),op:"IS_NAN"}};if(wm(t.value))return{unaryFilter:{field:Kr(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(Im(t.value))return{unaryFilter:{field:Kr(t.field),op:"IS_NOT_NAN"}};if(wm(t.value))return{unaryFilter:{field:Kr(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Kr(t.field),op:hT(t.op),value:t.value}}})(n):n instanceof Mt?(function(t){let r=t.getFilters().map((i=>Jg(i)));return r.length===1?r[0]:{compositeFilter:{op:dT(t.op),filters:r}}})(n):ce(54877,{filter:n})}function fT(n){let e=[];return n.fields.forEach((t=>e.push(t.canonicalString()))),{fieldPaths:e}}function Yg(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var As=class n{constructor(e,t,r,i,s=pe.min(),a=pe.min(),c=st.EMPTY_BYTE_STRING,u=null){this.target=e,this.targetId=t,this.purpose=r,this.sequenceNumber=i,this.snapshotVersion=s,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=c,this.expectedCount=u}withSequenceNumber(e){return new n(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Rl=class{constructor(e){this.yt=e}};function pT(n){let e=cT({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?ml(e,e.limit,"L"):e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ma=class{constructor(){}Dt(e,t){this.Ct(e,t),t.vt()}Ct(e,t){if("nullValue"in e)this.Ft(t,5);else if("booleanValue"in e)this.Ft(t,10),t.Mt(e.booleanValue?1:0);else if("integerValue"in e)this.Ft(t,15),t.Mt(Ue(e.integerValue));else if("doubleValue"in e){let r=Ue(e.doubleValue);isNaN(r)?this.Ft(t,13):(this.Ft(t,15),vs(r)?t.Mt(0):t.Mt(r))}else if("timestampValue"in e){let r=e.timestampValue;this.Ft(t,20),typeof r=="string"&&(r=ln(r)),t.xt(`${r.seconds||""}`),t.Mt(r.nanos||0)}else if("stringValue"in e)this.Ot(e.stringValue,t),this.Nt(t);else if("bytesValue"in e)this.Ft(t,30),t.Bt(hn(e.bytesValue)),this.Nt(t);else if("referenceValue"in e)this.Lt(e.referenceValue,t);else if("geoPointValue"in e){let r=e.geoPointValue;this.Ft(t,45),t.Mt(r.latitude||0),t.Mt(r.longitude||0)}else"mapValue"in e?Eg(e)?this.Ft(t,Number.MAX_SAFE_INTEGER):vg(e)?this.kt(e.mapValue,t):(this.qt(e.mapValue,t),this.Nt(t)):"arrayValue"in e?(this.Qt(e.arrayValue,t),this.Nt(t)):ce(19022,{$t:e})}Ot(e,t){this.Ft(t,25),this.Ut(e,t)}Ut(e,t){t.xt(e)}qt(e,t){let r=e.fields||{};this.Ft(t,55);for(let i of Object.keys(r))this.Ot(i,t),this.Ct(r[i],t)}kt(e,t){let r=e.fields||{};this.Ft(t,53);let i=ei,s=r[i].arrayValue?.values?.length||0;this.Ft(t,15),t.Mt(Ue(s)),this.Ot(i,t),this.Ct(r[i],t)}Qt(e,t){let r=e.values||[];this.Ft(t,50);for(let i of r)this.Ct(i,t)}Lt(e,t){this.Ft(t,37),ue.fromName(e).path.forEach((r=>{this.Ft(t,60),this.Ut(r,t)}))}Ft(e,t){e.Mt(t)}Nt(e){e.Mt(2)}};ma.Kt=new ma;/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law | agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES | CONDITIONS OF ANY KIND, either express | implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var kl=class{constructor(){this.Cn=new Pl}addToCollectionParentIndex(e,t){return this.Cn.add(t),Y.resolve()}getCollectionParents(e,t){return Y.resolve(this.Cn.getEntries(t))}addFieldIndex(e,t){return Y.resolve()}deleteFieldIndex(e,t){return Y.resolve()}deleteAllFieldIndexes(e){return Y.resolve()}createTargetIndexes(e,t){return Y.resolve()}getDocumentsMatchingTarget(e,t){return Y.resolve(null)}getIndexType(e,t){return Y.resolve(0)}getFieldIndexes(e,t){return Y.resolve([])}getNextCollectionGroupToUpdate(e){return Y.resolve(null)}getMinOffset(e,t){return Y.resolve(hr.min())}getMinOffsetFromCollectionGroup(e,t){return Y.resolve(hr.min())}updateCollectionGroup(e,t,r){return Y.resolve()}updateIndexEntries(e,t){return Y.resolve()}},Pl=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),r=e.popLast(),i=this.index[t]||new et(Le.comparator),s=!i.has(r);return this.index[t]=i.add(r),s}has(e){let t=e.lastSegment(),r=e.popLast(),i=this.index[t];return i&&i.has(r)}getEntries(e){return(this.index[e]||new et(Le.comparator)).toArray()}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var E1=new Uint8Array(0);/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xm={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},Xg=41943040,Rt=class n{static withCacheSize(e){return new n(e,n.DEFAULT_COLLECTION_PERCENTILE,n.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=r}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Rt.DEFAULT_COLLECTION_PERCENTILE=10,Rt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,Rt.DEFAULT=new Rt(Xg,Rt.DEFAULT_COLLECTION_PERCENTILE,Rt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),Rt.DISABLED=new Rt(-1,0,0);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ss=class n{constructor(e){this.ar=e}next(){return this.ar+=2,this.ar}static ur(){return new n(0)}static cr(){return new n(-1)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Om="LruGarbageCollector",mT=1048576;function Vm([n,e],[t,r]){let i=be(n,t);return i===0?be(e,r):i}var Cl=class{constructor(e){this.Ir=e,this.buffer=new et(Vm),this.Er=0}dr(){return++this.Er}Ar(e){let t=[e,this.dr()];if(this.buffer.size<this.Ir)this.buffer=this.buffer.add(t);else{let r=this.buffer.last();Vm(t,r)<0&&(this.buffer=this.buffer.delete(r).add(t))}}get maxValue(){return this.buffer.last()[0]}},Nl=class{constructor(e,t,r){this.garbageCollector=e,this.asyncQueue=t,this.localStore=r,this.Rr=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Vr(6e4)}stop(){this.Rr&&(this.Rr.cancel(),this.Rr=null)}get started(){return this.Rr!==null}Vr(e){se(Om,`Garbage collection scheduled in ${e}ms`),this.Rr=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.Rr=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){yi(t)?se(Om,"Ignoring IndexedDB error during garbage collection: ",t):await gi(t)}await this.Vr(3e5)}))}},Dl=class{constructor(e,t){this.mr=e,this.params=t}calculateTargetCount(e,t){return this.mr.gr(e).next((r=>Math.floor(t/100*r)))}nthSequenceNumber(e,t){if(t===0)return Y.resolve(Zr.ce);let r=new Cl(t);return this.mr.forEachTarget(e,(i=>r.Ar(i.sequenceNumber))).next((()=>this.mr.pr(e,(i=>r.Ar(i))))).next((()=>r.maxValue))}removeTargets(e,t,r){return this.mr.removeTargets(e,t,r)}removeOrphanedDocuments(e,t){return this.mr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(se("LruGarbageCollector","Garbage collection skipped; disabled"),Y.resolve(xm)):this.getCacheSize(e).next((r=>r<this.params.cacheSizeCollectionThreshold?(se("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),xm):this.yr(e,t)))}getCacheSize(e){return this.mr.getCacheSize(e)}yr(e,t){let r,i,s,a,c,u,l,p=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((y=>(y>this.params.maximumSequenceNumbersToCollect?(se("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${y}`),i=this.params.maximumSequenceNumbersToCollect):i=y,a=Date.now(),this.nthSequenceNumber(e,i)))).next((y=>(r=y,c=Date.now(),this.removeTargets(e,r,t)))).next((y=>(s=y,u=Date.now(),this.removeOrphanedDocuments(e,r)))).next((y=>(l=Date.now(),$r()<=Ie.DEBUG&&se("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-p}ms
	Determined least recently used ${i} in `+(c-a)+`ms
	Removed ${s} targets in `+(u-c)+`ms
	Removed ${y} documents in `+(l-u)+`ms
Total Duration: ${l-p}ms`),Y.resolve({didRun:!0,sequenceNumbersCollected:i,targetsRemoved:s,documentsRemoved:y}))))}};function gT(n,e){return new Dl(n,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xl=class{constructor(){this.changes=new dn((e=>e.toString()),((e,t)=>e.isEqual(t))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,It.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let r=this.changes.get(t);return r!==void 0?Y.resolve(r):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ol=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vl=class{constructor(e,t,r,i){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=r,this.indexManager=i}getDocument(e,t){let r=null;return this.documentOverlayCache.getOverlay(e,t).next((i=>(r=i,this.remoteDocumentCache.getEntry(e,t)))).next((i=>(r!==null&&ys(r.mutation,i,kt.empty(),Ne.now()),i)))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.getLocalViewOfDocuments(e,r,Ae()).next((()=>r))))}getLocalViewOfDocuments(e,t,r=Ae()){let i=ar();return this.populateOverlays(e,i,t).next((()=>this.computeViews(e,t,i,r).next((s=>{let a=ds();return s.forEach(((c,u)=>{a=a.insert(c,u.overlayedDocument)})),a}))))}getOverlayedDocuments(e,t){let r=ar();return this.populateOverlays(e,r,t).next((()=>this.computeViews(e,t,r,Ae())))}populateOverlays(e,t,r){let i=[];return r.forEach((s=>{t.has(s)||i.push(s)})),this.documentOverlayCache.getOverlays(e,i).next((s=>{s.forEach(((a,c)=>{t.set(a,c)}))}))}computeViews(e,t,r,i){let s=fn(),a=gs(),c=(function(){return gs()})();return t.forEach(((u,l)=>{let p=r.get(l.key);i.has(l.key)&&(p===void 0||p.mutation instanceof Qt)?s=s.insert(l.key,l):p!==void 0?(a.set(l.key,p.mutation.getFieldMask()),ys(p.mutation,l,p.mutation.getFieldMask(),Ne.now())):a.set(l.key,kt.empty())})),this.recalculateAndSaveOverlays(e,s).next((u=>(u.forEach(((l,p)=>a.set(l,p))),t.forEach(((l,p)=>c.set(l,new Ol(p,a.get(l)??null)))),c)))}recalculateAndSaveOverlays(e,t){let r=gs(),i=new qe(((a,c)=>a-c)),s=Ae();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next((a=>{for(let c of a)c.keys().forEach((u=>{let l=t.get(u);if(l===null)return;let p=r.get(u)||kt.empty();p=c.applyToLocalView(l,p),r.set(u,p);let y=(i.get(c.batchId)||Ae()).add(u);i=i.insert(c.batchId,y)}))})).next((()=>{let a=[],c=i.getReverseIterator();for(;c.hasNext();){let u=c.getNext(),l=u.key,p=u.value,y=Og();p.forEach((A=>{if(!s.has(A)){let b=Bg(t.get(A),r.get(A));b!==null&&y.set(A,b),s=s.add(A)}})),a.push(this.documentOverlayCache.saveOverlays(e,l,y))}return Y.waitFor(a)})).next((()=>r))}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.recalculateAndSaveOverlays(e,r)))}getDocumentsMatchingQuery(e,t,r,i){return(function(a){return ue.isDocumentKey(a.path)&&a.collectionGroup===null&&a.filters.length===0})(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):Pg(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,r,i):this.getDocumentsMatchingCollectionQuery(e,t,r,i)}getNextDocuments(e,t,r,i){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,r,i).next((s=>{let a=i-s.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,r.largestBatchId,i-s.size):Y.resolve(ar()),c=Is,u=s;return a.next((l=>Y.forEach(l,((p,y)=>(c<y.largestBatchId&&(c=y.largestBatchId),s.get(p)?Y.resolve():this.remoteDocumentCache.getEntry(e,p).next((A=>{u=u.insert(p,A)}))))).next((()=>this.populateOverlays(e,l,s))).next((()=>this.computeViews(e,u,l,Ae()))).next((p=>({batchId:c,changes:xg(p)})))))}))}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new ue(t)).next((r=>{let i=ds();return r.isFoundDocument()&&(i=i.insert(r.key,r)),i}))}getDocumentsMatchingCollectionGroupQuery(e,t,r,i){let s=t.collectionGroup,a=ds();return this.indexManager.getCollectionParents(e,s).next((c=>Y.forEach(c,(u=>{let l=(function(y,A){return new dr(A,null,y.explicitOrderBy.slice(),y.filters.slice(),y.limit,y.limitType,y.startAt,y.endAt)})(t,u.child(s));return this.getDocumentsMatchingCollectionQuery(e,l,r,i).next((p=>{p.forEach(((y,A)=>{a=a.insert(y,A)}))}))})).next((()=>a))))}getDocumentsMatchingCollectionQuery(e,t,r,i){let s;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,r.largestBatchId).next((a=>(s=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,s,i)))).next((a=>{s.forEach(((u,l)=>{let p=l.getKey();a.get(p)===null&&(a=a.insert(p,It.newInvalidDocument(p)))}));let c=ds();return a.forEach(((u,l)=>{let p=s.get(u);p!==void 0&&ys(p.mutation,l,kt.empty(),Ne.now()),Fa(t,l)&&(c=c.insert(u,l))})),c}))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ml=class{constructor(e){this.serializer=e,this.Lr=new Map,this.kr=new Map}getBundleMetadata(e,t){return Y.resolve(this.Lr.get(t))}saveBundleMetadata(e,t){return this.Lr.set(t.id,(function(i){return{id:i.id,version:i.version,createTime:wt(i.createTime)}})(t)),Y.resolve()}getNamedQuery(e,t){return Y.resolve(this.kr.get(t))}saveNamedQuery(e,t){return this.kr.set(t.name,(function(i){return{name:i.name,query:pT(i.bundledQuery),readTime:wt(i.readTime)}})(t)),Y.resolve()}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ll=class{constructor(){this.overlays=new qe(ue.comparator),this.qr=new Map}getOverlay(e,t){return Y.resolve(this.overlays.get(t))}getOverlays(e,t){let r=ar();return Y.forEach(t,(i=>this.getOverlay(e,i).next((s=>{s!==null&&r.set(i,s)})))).next((()=>r))}saveOverlays(e,t,r){return r.forEach(((i,s)=>{this.St(e,t,s)})),Y.resolve()}removeOverlaysForBatchId(e,t,r){let i=this.qr.get(r);return i!==void 0&&(i.forEach((s=>this.overlays=this.overlays.remove(s))),this.qr.delete(r)),Y.resolve()}getOverlaysForCollection(e,t,r){let i=ar(),s=t.length+1,a=new ue(t.child("")),c=this.overlays.getIteratorFrom(a);for(;c.hasNext();){let u=c.getNext().value,l=u.getKey();if(!t.isPrefixOf(l.path))break;l.path.length===s&&u.largestBatchId>r&&i.set(u.getKey(),u)}return Y.resolve(i)}getOverlaysForCollectionGroup(e,t,r,i){let s=new qe(((l,p)=>l-p)),a=this.overlays.getIterator();for(;a.hasNext();){let l=a.getNext().value;if(l.getKey().getCollectionGroup()===t&&l.largestBatchId>r){let p=s.get(l.largestBatchId);p===null&&(p=ar(),s=s.insert(l.largestBatchId,p)),p.set(l.getKey(),l)}}let c=ar(),u=s.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach(((l,p)=>c.set(l,p))),!(c.size()>=i)););return Y.resolve(c)}St(e,t,r){let i=this.overlays.get(r.key);if(i!==null){let a=this.qr.get(i.largestBatchId).delete(r.key);this.qr.set(i.largestBatchId,a)}this.overlays=this.overlays.insert(r.key,new wl(t,r));let s=this.qr.get(t);s===void 0&&(s=Ae(),this.qr.set(t,s)),this.qr.set(t,s.add(r.key))}};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fl=class{constructor(){this.sessionToken=st.EMPTY_BYTE_STRING}getSessionToken(e){return Y.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,Y.resolve()}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Rs=class{constructor(){this.Qr=new et(Ge.$r),this.Ur=new et(Ge.Kr)}isEmpty(){return this.Qr.isEmpty()}addReference(e,t){let r=new Ge(e,t);this.Qr=this.Qr.add(r),this.Ur=this.Ur.add(r)}Wr(e,t){e.forEach((r=>this.addReference(r,t)))}removeReference(e,t){this.Gr(new Ge(e,t))}zr(e,t){e.forEach((r=>this.removeReference(r,t)))}jr(e){let t=new ue(new Le([])),r=new Ge(t,e),i=new Ge(t,e+1),s=[];return this.Ur.forEachInRange([r,i],(a=>{this.Gr(a),s.push(a.key)})),s}Jr(){this.Qr.forEach((e=>this.Gr(e)))}Gr(e){this.Qr=this.Qr.delete(e),this.Ur=this.Ur.delete(e)}Hr(e){let t=new ue(new Le([])),r=new Ge(t,e),i=new Ge(t,e+1),s=Ae();return this.Ur.forEachInRange([r,i],(a=>{s=s.add(a.key)})),s}containsKey(e){let t=new Ge(e,0),r=this.Qr.firstAfterOrEqual(t);return r!==null&&e.isEqual(r.key)}},Ge=class{constructor(e,t){this.key=e,this.Yr=t}static $r(e,t){return ue.comparator(e.key,t.key)||be(e.Yr,t.Yr)}static Kr(e,t){return be(e.Yr,t.Yr)||ue.comparator(e.key,t.key)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ul=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.tr=1,this.Zr=new et(Ge.$r)}checkEmpty(e){return Y.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,r,i){let s=this.tr;this.tr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let a=new yl(s,t,r,i);this.mutationQueue.push(a);for(let c of i)this.Zr=this.Zr.add(new Ge(c.key,s)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return Y.resolve(a)}lookupMutationBatch(e,t){return Y.resolve(this.Xr(t))}getNextMutationBatchAfterBatchId(e,t){let r=t+1,i=this.ei(r),s=i<0?0:i;return Y.resolve(this.mutationQueue.length>s?this.mutationQueue[s]:null)}getHighestUnacknowledgedBatchId(){return Y.resolve(this.mutationQueue.length===0?xh:this.tr-1)}getAllMutationBatches(e){return Y.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let r=new Ge(t,0),i=new Ge(t,Number.POSITIVE_INFINITY),s=[];return this.Zr.forEachInRange([r,i],(a=>{let c=this.Xr(a.Yr);s.push(c)})),Y.resolve(s)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new et(be);return t.forEach((i=>{let s=new Ge(i,0),a=new Ge(i,Number.POSITIVE_INFINITY);this.Zr.forEachInRange([s,a],(c=>{r=r.add(c.Yr)}))})),Y.resolve(this.ti(r))}getAllMutationBatchesAffectingQuery(e,t){let r=t.path,i=r.length+1,s=r;ue.isDocumentKey(s)||(s=s.child(""));let a=new Ge(new ue(s),0),c=new et(be);return this.Zr.forEachWhile((u=>{let l=u.key.path;return!!r.isPrefixOf(l)&&(l.length===i&&(c=c.add(u.Yr)),!0)}),a),Y.resolve(this.ti(c))}ti(e){let t=[];return e.forEach((r=>{let i=this.Xr(r);i!==null&&t.push(i)})),t}removeMutationBatch(e,t){Pe(this.ni(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.Zr;return Y.forEach(t.mutations,(i=>{let s=new Ge(i.key,t.batchId);return r=r.delete(s),this.referenceDelegate.markPotentiallyOrphaned(e,i.key)})).next((()=>{this.Zr=r}))}ir(e){}containsKey(e,t){let r=new Ge(t,0),i=this.Zr.firstAfterOrEqual(r);return Y.resolve(t.isEqual(i&&i.key))}performConsistencyCheck(e){return this.mutationQueue.length,Y.resolve()}ni(e,t){return this.ei(e)}ei(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Xr(e){let t=this.ei(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Bl=class{constructor(e){this.ri=e,this.docs=(function(){return new qe(ue.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let r=t.key,i=this.docs.get(r),s=i?i.size:0,a=this.ri(t);return this.docs=this.docs.insert(r,{document:t.mutableCopy(),size:a}),this.size+=a-s,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let r=this.docs.get(t);return Y.resolve(r?r.document.mutableCopy():It.newInvalidDocument(t))}getEntries(e,t){let r=fn();return t.forEach((i=>{let s=this.docs.get(i);r=r.insert(i,s?s.document.mutableCopy():It.newInvalidDocument(i))})),Y.resolve(r)}getDocumentsMatchingQuery(e,t,r,i){let s=fn(),a=t.path,c=new ue(a.child("__id-9223372036854775808__")),u=this.docs.getIteratorFrom(c);for(;u.hasNext();){let{key:l,value:{document:p}}=u.getNext();if(!a.isPrefixOf(l.path))break;l.path.length>a.length+1||mE(pE(p),r)<=0||(i.has(p.key)||Fa(t,p))&&(s=s.insert(p.key,p.mutableCopy()))}return Y.resolve(s)}getAllFromCollectionGroup(e,t,r,i){ce(9500)}ii(e,t){return Y.forEach(this.docs,(r=>t(r)))}newChangeBuffer(e){return new ql(this)}getSize(e){return Y.resolve(this.size)}},ql=class extends xl{constructor(e){super(),this.Nr=e}applyChanges(e){let t=[];return this.changes.forEach(((r,i)=>{i.isValidDocument()?t.push(this.Nr.addEntry(e,i)):this.Nr.removeEntry(r)})),Y.waitFor(t)}getFromCache(e,t){return this.Nr.getEntry(e,t)}getAllFromCache(e,t){return this.Nr.getEntries(e,t)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jl=class{constructor(e){this.persistence=e,this.si=new dn((t=>Fh(t)),Uh),this.lastRemoteSnapshotVersion=pe.min(),this.highestTargetId=0,this.oi=0,this._i=new Rs,this.targetCount=0,this.ai=Ss.ur()}forEachTarget(e,t){return this.si.forEach(((r,i)=>t(i))),Y.resolve()}getLastRemoteSnapshotVersion(e){return Y.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return Y.resolve(this.oi)}allocateTargetId(e){return this.highestTargetId=this.ai.next(),Y.resolve(this.highestTargetId)}setTargetsMetadata(e,t,r){return r&&(this.lastRemoteSnapshotVersion=r),t>this.oi&&(this.oi=t),Y.resolve()}Pr(e){this.si.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this.ai=new Ss(t),this.highestTargetId=t),e.sequenceNumber>this.oi&&(this.oi=e.sequenceNumber)}addTargetData(e,t){return this.Pr(t),this.targetCount+=1,Y.resolve()}updateTargetData(e,t){return this.Pr(t),Y.resolve()}removeTargetData(e,t){return this.si.delete(t.target),this._i.jr(t.targetId),this.targetCount-=1,Y.resolve()}removeTargets(e,t,r){let i=0,s=[];return this.si.forEach(((a,c)=>{c.sequenceNumber<=t&&r.get(c.targetId)===null&&(this.si.delete(a),s.push(this.removeMatchingKeysForTargetId(e,c.targetId)),i++)})),Y.waitFor(s).next((()=>i))}getTargetCount(e){return Y.resolve(this.targetCount)}getTargetData(e,t){let r=this.si.get(t)||null;return Y.resolve(r)}addMatchingKeys(e,t,r){return this._i.Wr(t,r),Y.resolve()}removeMatchingKeys(e,t,r){this._i.zr(t,r);let i=this.persistence.referenceDelegate,s=[];return i&&t.forEach((a=>{s.push(i.markPotentiallyOrphaned(e,a))})),Y.waitFor(s)}removeMatchingKeysForTargetId(e,t){return this._i.jr(t),Y.resolve()}getMatchingKeysForTargetId(e,t){let r=this._i.Hr(t);return Y.resolve(r)}containsKey(e,t){return Y.resolve(this._i.containsKey(t))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ga=class{constructor(e,t){this.ui={},this.overlays={},this.ci=new Zr(0),this.li=!1,this.li=!0,this.hi=new Fl,this.referenceDelegate=e(this),this.Pi=new jl(this),this.indexManager=new kl,this.remoteDocumentCache=(function(i){return new Bl(i)})((r=>this.referenceDelegate.Ti(r))),this.serializer=new Rl(t),this.Ii=new Ml(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.li=!1,Promise.resolve()}get started(){return this.li}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new Ll,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let r=this.ui[e.toKey()];return r||(r=new Ul(t,this.referenceDelegate),this.ui[e.toKey()]=r),r}getGlobalsCache(){return this.hi}getTargetCache(){return this.Pi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ii}runTransaction(e,t,r){se("MemoryPersistence","Starting transaction:",e);let i=new zl(this.ci.next());return this.referenceDelegate.Ei(),r(i).next((s=>this.referenceDelegate.di(i).next((()=>s)))).toPromise().then((s=>(i.raiseOnCommittedEvent(),s)))}Ai(e,t){return Y.or(Object.values(this.ui).map((r=>()=>r.containsKey(e,t))))}},zl=class extends el{constructor(e){super(),this.currentSequenceNumber=e}},$l=class n{constructor(e){this.persistence=e,this.Ri=new Rs,this.Vi=null}static mi(e){return new n(e)}get fi(){if(this.Vi)return this.Vi;throw ce(60996)}addReference(e,t,r){return this.Ri.addReference(r,t),this.fi.delete(r.toString()),Y.resolve()}removeReference(e,t,r){return this.Ri.removeReference(r,t),this.fi.add(r.toString()),Y.resolve()}markPotentiallyOrphaned(e,t){return this.fi.add(t.toString()),Y.resolve()}removeTarget(e,t){this.Ri.jr(t.targetId).forEach((i=>this.fi.add(i.toString())));let r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,t.targetId).next((i=>{i.forEach((s=>this.fi.add(s.toString())))})).next((()=>r.removeTargetData(e,t)))}Ei(){this.Vi=new Set}di(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return Y.forEach(this.fi,(r=>{let i=ue.fromPath(r);return this.gi(e,i).next((s=>{s||t.removeEntry(i,pe.min())}))})).next((()=>(this.Vi=null,t.apply(e))))}updateLimboDocument(e,t){return this.gi(e,t).next((r=>{r?this.fi.delete(t.toString()):this.fi.add(t.toString())}))}Ti(e){return 0}gi(e,t){return Y.or([()=>Y.resolve(this.Ri.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ai(e,t)])}},ya=class n{constructor(e,t){this.persistence=e,this.pi=new dn((r=>wE(r.path)),((r,i)=>r.isEqual(i))),this.garbageCollector=gT(this,t)}static mi(e,t){return new n(e,t)}Ei(){}di(e){return Y.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}gr(e){let t=this.wr(e);return this.persistence.getTargetCache().getTargetCount(e).next((r=>t.next((i=>r+i))))}wr(e){let t=0;return this.pr(e,(r=>{t++})).next((()=>t))}pr(e,t){return Y.forEach(this.pi,((r,i)=>this.br(e,r,i).next((s=>s?Y.resolve():t(i)))))}removeTargets(e,t,r){return this.persistence.getTargetCache().removeTargets(e,t,r)}removeOrphanedDocuments(e,t){let r=0,i=this.persistence.getRemoteDocumentCache(),s=i.newChangeBuffer();return i.ii(e,(a=>this.br(e,a,t).next((c=>{c||(r++,s.removeEntry(a,pe.min()))})))).next((()=>s.apply(e))).next((()=>r))}markPotentiallyOrphaned(e,t){return this.pi.set(t,e.currentSequenceNumber),Y.resolve()}removeTarget(e,t){let r=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,t,r){return this.pi.set(r,e.currentSequenceNumber),Y.resolve()}removeReference(e,t,r){return this.pi.set(r,e.currentSequenceNumber),Y.resolve()}updateLimboDocument(e,t){return this.pi.set(t,e.currentSequenceNumber),Y.resolve()}Ti(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=Jo(e.data.value)),t}br(e,t,r){return Y.or([()=>this.persistence.Ai(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{let i=this.pi.get(t);return Y.resolve(i!==void 0&&i>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Gl=class n{constructor(e,t,r,i){this.targetId=e,this.fromCache=t,this.Es=r,this.ds=i}static As(e,t){let r=Ae(),i=Ae();for(let s of t.docChanges)switch(s.type){case 0:r=r.add(s.doc.key);break;case 1:i=i.add(s.doc.key)}return new n(e,t.fromCache,r,i)}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Kl=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Wl=class{constructor(){this.Rs=!1,this.Vs=!1,this.fs=100,this.gs=(function(){return Wf()?8:yE(rt())>0?6:4})()}initialize(e,t){this.ps=e,this.indexManager=t,this.Rs=!0}getDocumentsMatchingQuery(e,t,r,i){let s={result:null};return this.ys(e,t).next((a=>{s.result=a})).next((()=>{if(!s.result)return this.ws(e,t,i,r).next((a=>{s.result=a}))})).next((()=>{if(s.result)return;let a=new Kl;return this.Ss(e,t,a).next((c=>{if(s.result=c,this.Vs)return this.bs(e,t,a,c.size)}))})).next((()=>s.result))}bs(e,t,r,i){return r.documentReadCount<this.fs?($r()<=Ie.DEBUG&&se("QueryEngine","SDK will not create cache indexes for query:",Gr(t),"since it only creates cache indexes for collection contains","more than or equal to",this.fs,"documents"),Y.resolve()):($r()<=Ie.DEBUG&&se("QueryEngine","Query:",Gr(t),"scans",r.documentReadCount,"local documents and returns",i,"documents as results."),r.documentReadCount>this.gs*i?($r()<=Ie.DEBUG&&se("QueryEngine","The SDK decides to create cache indexes for query:",Gr(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Wt(t))):Y.resolve())}ys(e,t){if(bm(t))return Y.resolve(null);let r=Wt(t);return this.indexManager.getIndexType(e,r).next((i=>i===0?null:(t.limit!==null&&i===1&&(t=ml(t,null,"F"),r=Wt(t)),this.indexManager.getDocumentsMatchingTarget(e,r).next((s=>{let a=Ae(...s);return this.ps.getDocuments(e,a).next((c=>this.indexManager.getMinOffset(e,r).next((u=>{let l=this.Ds(t,c);return this.Cs(t,l,a,u.readTime)?this.ys(e,ml(t,null,"F")):this.vs(e,l,t,u)}))))})))))}ws(e,t,r,i){return bm(t)||i.isEqual(pe.min())?Y.resolve(null):this.ps.getDocuments(e,r).next((s=>{let a=this.Ds(t,s);return this.Cs(t,a,r,i)?Y.resolve(null):($r()<=Ie.DEBUG&&se("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),Gr(t)),this.vs(e,a,t,fE(i,Is)).next((c=>c)))}))}Ds(e,t){let r=new et(Ng(e));return t.forEach(((i,s)=>{Fa(e,s)&&(r=r.add(s))})),r}Cs(e,t,r,i){if(e.limit===null)return!1;if(r.size!==t.size)return!0;let s=e.limitType==="F"?t.last():t.first();return!!s&&(s.hasPendingWrites||s.version.compareTo(i)>0)}Ss(e,t,r){return $r()<=Ie.DEBUG&&se("QueryEngine","Using full collection scan to execute query:",Gr(t)),this.ps.getDocumentsMatchingQuery(e,t,hr.min(),r)}vs(e,t,r,i){return this.ps.getDocumentsMatchingQuery(e,r,i).next((s=>(t.forEach((a=>{s=s.insert(a.key,a)})),s)))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jh="LocalStore",yT=3e8,Hl=class{constructor(e,t,r,i){this.persistence=e,this.Fs=t,this.serializer=i,this.Ms=new qe(be),this.xs=new dn((s=>Fh(s)),Uh),this.Os=new Map,this.Ns=e.getRemoteDocumentCache(),this.Pi=e.getTargetCache(),this.Ii=e.getBundleCache(),this.Bs(r)}Bs(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new Vl(this.Ns,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Ns.setIndexManager(this.indexManager),this.Fs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(t=>e.collect(t,this.Ms)))}};function _T(n,e,t,r){return new Hl(n,e,t,r)}async function Zg(n,e){let t=ge(n);return await t.persistence.runTransaction("Handle user change","readonly",(r=>{let i;return t.mutationQueue.getAllMutationBatches(r).next((s=>(i=s,t.Bs(e),t.mutationQueue.getAllMutationBatches(r)))).next((s=>{let a=[],c=[],u=Ae();for(let l of i){a.push(l.batchId);for(let p of l.mutations)u=u.add(p.key)}for(let l of s){c.push(l.batchId);for(let p of l.mutations)u=u.add(p.key)}return t.localDocuments.getDocuments(r,u).next((l=>({Ls:l,removedBatchIds:a,addedBatchIds:c})))}))}))}function wT(n,e){let t=ge(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",(r=>{let i=e.batch.keys(),s=t.Ns.newChangeBuffer({trackRemovals:!0});return(function(c,u,l,p){let y=l.batch,A=y.keys(),b=Y.resolve();return A.forEach((k=>{b=b.next((()=>p.getEntry(u,k))).next((P=>{let O=l.docVersions.get(k);Pe(O!==null,48541),P.version.compareTo(O)<0&&(y.applyToRemoteDocument(P,l),P.isValidDocument()&&(P.setReadTime(l.commitVersion),p.addEntry(P)))}))})),b.next((()=>c.mutationQueue.removeMutationBatch(u,y)))})(t,r,e,s).next((()=>s.apply(r))).next((()=>t.mutationQueue.performConsistencyCheck(r))).next((()=>t.documentOverlayCache.removeOverlaysForBatchId(r,i,e.batch.batchId))).next((()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,(function(c){let u=Ae();for(let l=0;l<c.mutationResults.length;++l)c.mutationResults[l].transformResults.length>0&&(u=u.add(c.batch.mutations[l].key));return u})(e)))).next((()=>t.localDocuments.getDocuments(r,i)))}))}function ey(n){let e=ge(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(t=>e.Pi.getLastRemoteSnapshotVersion(t)))}function IT(n,e){let t=ge(n),r=e.snapshotVersion,i=t.Ms;return t.persistence.runTransaction("Apply remote event","readwrite-primary",(s=>{let a=t.Ns.newChangeBuffer({trackRemovals:!0});i=t.Ms;let c=[];e.targetChanges.forEach(((p,y)=>{let A=i.get(y);if(!A)return;c.push(t.Pi.removeMatchingKeys(s,p.removedDocuments,y).next((()=>t.Pi.addMatchingKeys(s,p.addedDocuments,y))));let b=A.withSequenceNumber(s.currentSequenceNumber);e.targetMismatches.get(y)!==null?b=b.withResumeToken(st.EMPTY_BYTE_STRING,pe.min()).withLastLimboFreeSnapshotVersion(pe.min()):p.resumeToken.approximateByteSize()>0&&(b=b.withResumeToken(p.resumeToken,r)),i=i.insert(y,b),(function(P,O,U){return P.resumeToken.approximateByteSize()===0||O.snapshotVersion.toMicroseconds()-P.snapshotVersion.toMicroseconds()>=yT?!0:U.addedDocuments.size+U.modifiedDocuments.size+U.removedDocuments.size>0})(A,b,p)&&c.push(t.Pi.updateTargetData(s,b))}));let u=fn(),l=Ae();if(e.documentUpdates.forEach((p=>{e.resolvedLimboDocuments.has(p)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(s,p))})),c.push(vT(s,a,e.documentUpdates).next((p=>{u=p.ks,l=p.qs}))),!r.isEqual(pe.min())){let p=t.Pi.getLastRemoteSnapshotVersion(s).next((y=>t.Pi.setTargetsMetadata(s,s.currentSequenceNumber,r)));c.push(p)}return Y.waitFor(c).next((()=>a.apply(s))).next((()=>t.localDocuments.getLocalViewOfDocuments(s,u,l))).next((()=>u))})).then((s=>(t.Ms=i,s)))}function vT(n,e,t){let r=Ae(),i=Ae();return t.forEach((s=>r=r.add(s))),e.getEntries(n,r).next((s=>{let a=fn();return t.forEach(((c,u)=>{let l=s.get(c);u.isFoundDocument()!==l.isFoundDocument()&&(i=i.add(c)),u.isNoDocument()&&u.version.isEqual(pe.min())?(e.removeEntry(c,u.readTime),a=a.insert(c,u)):!l.isValidDocument()||u.version.compareTo(l.version)>0||u.version.compareTo(l.version)===0&&l.hasPendingWrites?(e.addEntry(u),a=a.insert(c,u)):se(jh,"Ignoring outdated watch update for ",c,". Current version:",l.version," Watch version:",u.version)})),{ks:a,qs:i}}))}function ET(n,e){let t=ge(n);return t.persistence.runTransaction("Get next mutation batch","readonly",(r=>(e===void 0&&(e=xh),t.mutationQueue.getNextMutationBatchAfterBatchId(r,e))))}function TT(n,e){let t=ge(n);return t.persistence.runTransaction("Allocate target","readwrite",(r=>{let i;return t.Pi.getTargetData(r,e).next((s=>s?(i=s,Y.resolve(i)):t.Pi.allocateTargetId(r).next((a=>(i=new As(e,a,"TargetPurposeListen",r.currentSequenceNumber),t.Pi.addTargetData(r,i).next((()=>i)))))))})).then((r=>{let i=t.Ms.get(r.targetId);return(i===null||r.snapshotVersion.compareTo(i.snapshotVersion)>0)&&(t.Ms=t.Ms.insert(r.targetId,r),t.xs.set(e,r.targetId)),r}))}async function Ql(n,e,t){let r=ge(n),i=r.Ms.get(e),s=t?"readwrite":"readwrite-primary";try{t||await r.persistence.runTransaction("Release target",s,(a=>r.persistence.referenceDelegate.removeTarget(a,i)))}catch(a){if(!yi(a))throw a;se(jh,`Failed to update sequence numbers for target ${e}: ${a}`)}r.Ms=r.Ms.remove(e),r.xs.delete(i.target)}function Mm(n,e,t){let r=ge(n),i=pe.min(),s=Ae();return r.persistence.runTransaction("Execute query","readwrite",(a=>(function(u,l,p){let y=ge(u),A=y.xs.get(p);return A!==void 0?Y.resolve(y.Ms.get(A)):y.Pi.getTargetData(l,p)})(r,a,Wt(e)).next((c=>{if(c)return i=c.lastLimboFreeSnapshotVersion,r.Pi.getMatchingKeysForTargetId(a,c.targetId).next((u=>{s=u}))})).next((()=>r.Fs.getDocumentsMatchingQuery(a,e,t?i:pe.min(),t?s:Ae()))).next((c=>(bT(r,ME(e),c),{documents:c,Qs:s})))))}function bT(n,e,t){let r=n.Os.get(e)||pe.min();t.forEach(((i,s)=>{s.readTime.compareTo(r)>0&&(r=s.readTime)})),n.Os.set(e,r)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _a=class{constructor(){this.activeTargetIds=jE()}zs(e){this.activeTargetIds=this.activeTargetIds.add(e)}js(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Gs(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}};var Jl=class{constructor(){this.Mo=new _a,this.xo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,r){}addLocalQueryTarget(e,t=!0){return t&&this.Mo.zs(e),this.xo[e]||"not-current"}updateQueryState(e,t,r){this.xo[e]=t}removeLocalQueryTarget(e){this.Mo.js(e)}isLocalQueryTarget(e){return this.Mo.activeTargetIds.has(e)}clearQueryState(e){delete this.xo[e]}getAllActiveQueryTargets(){return this.Mo.activeTargetIds}isActiveQueryTarget(e){return this.Mo.activeTargetIds.has(e)}start(){return this.Mo=new _a,Promise.resolve()}handleUserChange(e,t,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yl=class{Oo(e){}shutdown(){}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Lm="ConnectivityMonitor",wa=class{constructor(){this.No=()=>this.Bo(),this.Lo=()=>this.ko(),this.qo=[],this.Qo()}Oo(e){this.qo.push(e)}shutdown(){window.removeEventListener("online",this.No),window.removeEventListener("offline",this.Lo)}Qo(){window.addEventListener("online",this.No),window.addEventListener("offline",this.Lo)}Bo(){se(Lm,"Network connectivity changed: AVAILABLE");for(let e of this.qo)e(0)}ko(){se(Lm,"Network connectivity changed: UNAVAILABLE");for(let e of this.qo)e(1)}static v(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qo=null;function Xl(){return Qo===null?Qo=(function(){return 268435456+Math.round(2147483648*Math.random())})():Qo++,"0x"+Qo.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zu="RestConnection",AT={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"},Zl=class{get $o(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.Uo=t+"://"+e.host,this.Ko=`projects/${r}/databases/${i}`,this.Wo=this.databaseId.database===ia?`project_id=${r}`:`project_id=${r}&database_id=${i}`}Go(e,t,r,i,s){let a=Xl(),c=this.zo(e,t.toUriEncodedString());se(zu,`Sending RPC '${e}' ${a}:`,c,r);let u={"google-cloud-resource-prefix":this.Ko,"x-goog-request-params":this.Wo};this.jo(u,i,s);let{host:l}=new URL(c),p=Jn(l);return this.Jo(e,c,u,r,p).then((y=>(se(zu,`Received RPC '${e}' ${a}: `,y),y)),(y=>{throw Yr(zu,`RPC '${e}' ${a} failed with error: `,y,"url: ",c,"request:",r),y}))}Ho(e,t,r,i,s,a){return this.Go(e,t,r,i,s)}jo(e,t,r){e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+mi})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach(((i,s)=>e[s]=i)),r&&r.headers.forEach(((i,s)=>e[s]=i))}zo(e,t){let r=AT[e];return`${this.Uo}/v1/${t}:${r}`}terminate(){}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var eh=class{constructor(e){this.Yo=e.Yo,this.Zo=e.Zo}Xo(e){this.e_=e}t_(e){this.n_=e}r_(e){this.i_=e}onMessage(e){this.s_=e}close(){this.Zo()}send(e){this.Yo(e)}o_(){this.e_()}__(){this.n_()}a_(e){this.i_(e)}u_(e){this.s_(e)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var it="WebChannelConnection",th=class extends Zl{constructor(e){super(e),this.c_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}Jo(e,t,r,i,s){let a=Xl();return new Promise(((c,u)=>{let l=new Lu;l.setWithCredentials(!0),l.listenOnce(Fu.COMPLETE,(()=>{try{switch(l.getLastErrorCode()){case hs.NO_ERROR:let y=l.getResponseJson();se(it,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(y)),c(y);break;case hs.TIMEOUT:se(it,`RPC '${e}' ${a} timed out`),u(new re(K.DEADLINE_EXCEEDED,"Request time out"));break;case hs.HTTP_ERROR:let A=l.getStatus();if(se(it,`RPC '${e}' ${a} failed with status:`,A,"response text:",l.getResponseText()),A>0){let b=l.getResponseJson();Array.isArray(b)&&(b=b[0]);let k=b?.error;if(k&&k.status&&k.message){let P=(function(U){let C=U.toLowerCase().replace(/_/g,"-");return Object.values(K).indexOf(C)>=0?C:K.UNKNOWN})(k.status);u(new re(P,k.message))}else u(new re(K.UNKNOWN,"Server responded with status "+l.getStatus()))}else u(new re(K.UNAVAILABLE,"Connection failed."));break;default:ce(9055,{l_:e,streamId:a,h_:l.getLastErrorCode(),P_:l.getLastError()})}}finally{se(it,`RPC '${e}' ${a} completed.`)}}));let p=JSON.stringify(i);se(it,`RPC '${e}' ${a} sending request:`,i),l.send(t,"POST",p,r,15)}))}T_(e,t,r){let i=Xl(),s=[this.Uo,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=qu(),c=Bu(),u={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},l=this.longPollingOptions.timeoutSeconds;l!==void 0&&(u.longPollingTimeout=Math.round(1e3*l)),this.useFetchStreams&&(u.useFetchStreams=!0),this.jo(u.initMessageHeaders,t,r),u.encodeInitMessageHeaders=!0;let p=s.join("");se(it,`Creating RPC '${e}' stream ${i}: ${p}`,u);let y=a.createWebChannel(p,u);this.I_(y);let A=!1,b=!1,k=new eh({Yo:O=>{b?se(it,`Not sending because RPC '${e}' stream ${i} is closed:`,O):(A||(se(it,`Opening RPC '${e}' stream ${i} transport.`),y.open(),A=!0),se(it,`RPC '${e}' stream ${i} sending:`,O),y.send(O))},Zo:()=>y.close()}),P=(O,U,C)=>{O.listen(U,(N=>{try{C(N)}catch(D){setTimeout((()=>{throw D}),0)}}))};return P(y,zr.EventType.OPEN,(()=>{b||(se(it,`RPC '${e}' stream ${i} transport opened.`),k.o_())})),P(y,zr.EventType.CLOSE,(()=>{b||(b=!0,se(it,`RPC '${e}' stream ${i} transport closed`),k.a_(),this.E_(y))})),P(y,zr.EventType.ERROR,(O=>{b||(b=!0,Yr(it,`RPC '${e}' stream ${i} transport errored. Name:`,O.name,"Message:",O.message),k.a_(new re(K.UNAVAILABLE,"The operation could not be completed")))})),P(y,zr.EventType.MESSAGE,(O=>{if(!b){let U=O.data[0];Pe(!!U,16349);let C=U,N=C?.error||C[0]?.error;if(N){se(it,`RPC '${e}' stream ${i} received error:`,N);let D=N.status,V=(function(f){let d=$e[f];if(d!==void 0)return zg(d)})(D),v=N.message;V===void 0&&(V=K.INTERNAL,v="Unknown error status: "+D+" with message "+N.message),b=!0,k.a_(new re(V,v)),y.close()}else se(it,`RPC '${e}' stream ${i} received:`,U),k.u_(U)}})),P(c,Uu.STAT_EVENT,(O=>{O.stat===Ko.PROXY?se(it,`RPC '${e}' stream ${i} detected buffering proxy`):O.stat===Ko.NOPROXY&&se(it,`RPC '${e}' stream ${i} detected no buffering proxy`)})),setTimeout((()=>{k.__()}),0),k}terminate(){this.c_.forEach((e=>e.close())),this.c_=[]}I_(e){this.c_.push(e)}E_(e){this.c_=this.c_.filter((t=>t===e))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function $u(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ua(n){return new Tl(n,!0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ks=class{constructor(e,t,r=1e3,i=1.5,s=6e4){this.Mi=e,this.timerId=t,this.d_=r,this.A_=i,this.R_=s,this.V_=0,this.m_=null,this.f_=Date.now(),this.reset()}reset(){this.V_=0}g_(){this.V_=this.R_}p_(e){this.cancel();let t=Math.floor(this.V_+this.y_()),r=Math.max(0,Date.now()-this.f_),i=Math.max(0,t-r);i>0&&se("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.V_} ms, delay with jitter: ${t} ms, last attempt: ${r} ms ago)`),this.m_=this.Mi.enqueueAfterDelay(this.timerId,i,(()=>(this.f_=Date.now(),e()))),this.V_*=this.A_,this.V_<this.d_&&(this.V_=this.d_),this.V_>this.R_&&(this.V_=this.R_)}w_(){this.m_!==null&&(this.m_.skipDelay(),this.m_=null)}cancel(){this.m_!==null&&(this.m_.cancel(),this.m_=null)}y_(){return(Math.random()-.5)*this.V_}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fm="PersistentStream",Ia=class{constructor(e,t,r,i,s,a,c,u){this.Mi=e,this.S_=r,this.b_=i,this.connection=s,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=c,this.listener=u,this.state=0,this.D_=0,this.C_=null,this.v_=null,this.stream=null,this.F_=0,this.M_=new ks(e,t)}x_(){return this.state===1||this.state===5||this.O_()}O_(){return this.state===2||this.state===3}start(){this.F_=0,this.state!==4?this.auth():this.N_()}async stop(){this.x_()&&await this.close(0)}B_(){this.state=0,this.M_.reset()}L_(){this.O_()&&this.C_===null&&(this.C_=this.Mi.enqueueAfterDelay(this.S_,6e4,(()=>this.k_())))}q_(e){this.Q_(),this.stream.send(e)}async k_(){if(this.O_())return this.close(0)}Q_(){this.C_&&(this.C_.cancel(),this.C_=null)}U_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.Q_(),this.U_(),this.M_.cancel(),this.D_++,e!==4?this.M_.reset():t&&t.code===K.RESOURCE_EXHAUSTED?(un(t.toString()),un("Using maximum backoff delay to prevent overloading the backend."),this.M_.g_()):t&&t.code===K.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.K_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.r_(t)}K_(){}auth(){this.state=1;let e=this.W_(this.D_),t=this.D_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([r,i])=>{this.D_===t&&this.G_(r,i)}),(r=>{e((()=>{let i=new re(K.UNKNOWN,"Fetching auth token failed: "+r.message);return this.z_(i)}))}))}G_(e,t){let r=this.W_(this.D_);this.stream=this.j_(e,t),this.stream.Xo((()=>{r((()=>this.listener.Xo()))})),this.stream.t_((()=>{r((()=>(this.state=2,this.v_=this.Mi.enqueueAfterDelay(this.b_,1e4,(()=>(this.O_()&&(this.state=3),Promise.resolve()))),this.listener.t_())))})),this.stream.r_((i=>{r((()=>this.z_(i)))})),this.stream.onMessage((i=>{r((()=>++this.F_==1?this.J_(i):this.onNext(i)))}))}N_(){this.state=5,this.M_.p_((async()=>{this.state=0,this.start()}))}z_(e){return se(Fm,`close with error: ${e}`),this.stream=null,this.close(4,e)}W_(e){return t=>{this.Mi.enqueueAndForget((()=>this.D_===e?t():(se(Fm,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}},nh=class extends Ia{constructor(e,t,r,i,s,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,r,i,a),this.serializer=s}j_(e,t){return this.connection.T_("Listen",e,t)}J_(e){return this.onNext(e)}onNext(e){this.M_.reset();let t=iT(this.serializer,e),r=(function(s){if(!("targetChange"in s))return pe.min();let a=s.targetChange;return a.targetIds&&a.targetIds.length?pe.min():a.readTime?wt(a.readTime):pe.min()})(e);return this.listener.H_(t,r)}Y_(e){let t={};t.database=Sl(this.serializer),t.addTarget=(function(s,a){let c,u=a.target;if(c=fl(u)?{documents:oT(s,u)}:{query:aT(s,u).ft},c.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){c.resumeToken=$g(s,a.resumeToken);let l=bl(s,a.expectedCount);l!==null&&(c.expectedCount=l)}else if(a.snapshotVersion.compareTo(pe.min())>0){c.readTime=fa(s,a.snapshotVersion.toTimestamp());let l=bl(s,a.expectedCount);l!==null&&(c.expectedCount=l)}return c})(this.serializer,e);let r=uT(this.serializer,e);r&&(t.labels=r),this.q_(t)}Z_(e){let t={};t.database=Sl(this.serializer),t.removeTarget=e,this.q_(t)}},rh=class extends Ia{constructor(e,t,r,i,s,a){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,r,i,a),this.serializer=s}get X_(){return this.F_>0}start(){this.lastStreamToken=void 0,super.start()}K_(){this.X_&&this.ea([])}j_(e,t){return this.connection.T_("Write",e,t)}J_(e){return Pe(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,Pe(!e.writeResults||e.writeResults.length===0,55816),this.listener.ta()}onNext(e){Pe(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.M_.reset();let t=sT(e.writeResults,e.commitTime),r=wt(e.commitTime);return this.listener.na(r,t)}ra(){let e={};e.database=Sl(this.serializer),this.q_(e)}ea(e){let t={streamToken:this.lastStreamToken,writes:e.map((r=>Hg(this.serializer,r)))};this.q_(t)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ih=class{},sh=class extends ih{constructor(e,t,r,i){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=i,this.ia=!1}sa(){if(this.ia)throw new re(K.FAILED_PRECONDITION,"The client has already been terminated.")}Go(e,t,r,i){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([s,a])=>this.connection.Go(e,Al(t,r),i,s,a))).catch((s=>{throw s.name==="FirebaseError"?(s.code===K.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),s):new re(K.UNKNOWN,s.toString())}))}Ho(e,t,r,i,s){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([a,c])=>this.connection.Ho(e,Al(t,r),i,a,c,s))).catch((a=>{throw a.name==="FirebaseError"?(a.code===K.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new re(K.UNKNOWN,a.toString())}))}terminate(){this.ia=!0,this.connection.terminate()}},oh=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.oa=0,this._a=null,this.aa=!0}ua(){this.oa===0&&(this.ca("Unknown"),this._a=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this._a=null,this.la("Backend didn't respond within 10 seconds."),this.ca("Offline"),Promise.resolve()))))}ha(e){this.state==="Online"?this.ca("Unknown"):(this.oa++,this.oa>=1&&(this.Pa(),this.la(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ca("Offline")))}set(e){this.Pa(),this.oa=0,e==="Online"&&(this.aa=!1),this.ca(e)}ca(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}la(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.aa?(un(t),this.aa=!1):se("OnlineStateTracker",t)}Pa(){this._a!==null&&(this._a.cancel(),this._a=null)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gr="RemoteStore",ah=class{constructor(e,t,r,i,s){this.localStore=e,this.datastore=t,this.asyncQueue=r,this.remoteSyncer={},this.Ta=[],this.Ia=new Map,this.Ea=new Set,this.da=[],this.Aa=s,this.Aa.Oo((a=>{r.enqueueAndForget((async()=>{wr(this)&&(se(gr,"Restarting streams for network reachability change."),await(async function(u){let l=ge(u);l.Ea.add(4),await Ms(l),l.Ra.set("Unknown"),l.Ea.delete(4),await Ba(l)})(this))}))})),this.Ra=new oh(r,i)}};async function Ba(n){if(wr(n))for(let e of n.da)await e(!0)}async function Ms(n){for(let e of n.da)await e(!1)}function ty(n,e){let t=ge(n);t.Ia.has(e.targetId)||(t.Ia.set(e.targetId,e),Kh(t)?Gh(t):_i(t).O_()&&$h(t,e))}function zh(n,e){let t=ge(n),r=_i(t);t.Ia.delete(e),r.O_()&&ny(t,e),t.Ia.size===0&&(r.O_()?r.L_():wr(t)&&t.Ra.set("Unknown"))}function $h(n,e){if(n.Va.Ue(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(pe.min())>0){let t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}_i(n).Y_(e)}function ny(n,e){n.Va.Ue(e),_i(n).Z_(e)}function Gh(n){n.Va=new El({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),At:e=>n.Ia.get(e)||null,ht:()=>n.datastore.serializer.databaseId}),_i(n).start(),n.Ra.ua()}function Kh(n){return wr(n)&&!_i(n).x_()&&n.Ia.size>0}function wr(n){return ge(n).Ea.size===0}function ry(n){n.Va=void 0}async function ST(n){n.Ra.set("Online")}async function RT(n){n.Ia.forEach(((e,t)=>{$h(n,e)}))}async function kT(n,e){ry(n),Kh(n)?(n.Ra.ha(e),Gh(n)):n.Ra.set("Unknown")}async function PT(n,e,t){if(n.Ra.set("Online"),e instanceof ha&&e.state===2&&e.cause)try{await(async function(i,s){let a=s.cause;for(let c of s.targetIds)i.Ia.has(c)&&(await i.remoteSyncer.rejectListen(c,a),i.Ia.delete(c),i.Va.removeTarget(c))})(n,e)}catch(r){se(gr,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await va(n,r)}else if(e instanceof Qr?n.Va.Ze(e):e instanceof la?n.Va.st(e):n.Va.tt(e),!t.isEqual(pe.min()))try{let r=await ey(n.localStore);t.compareTo(r)>=0&&await(function(s,a){let c=s.Va.Tt(a);return c.targetChanges.forEach(((u,l)=>{if(u.resumeToken.approximateByteSize()>0){let p=s.Ia.get(l);p&&s.Ia.set(l,p.withResumeToken(u.resumeToken,a))}})),c.targetMismatches.forEach(((u,l)=>{let p=s.Ia.get(u);if(!p)return;s.Ia.set(u,p.withResumeToken(st.EMPTY_BYTE_STRING,p.snapshotVersion)),ny(s,u);let y=new As(p.target,u,l,p.sequenceNumber);$h(s,y)})),s.remoteSyncer.applyRemoteEvent(c)})(n,t)}catch(r){se(gr,"Failed to raise snapshot:",r),await va(n,r)}}async function va(n,e,t){if(!yi(e))throw e;n.Ea.add(1),await Ms(n),n.Ra.set("Offline"),t||(t=()=>ey(n.localStore)),n.asyncQueue.enqueueRetryable((async()=>{se(gr,"Retrying IndexedDB access"),await t(),n.Ea.delete(1),await Ba(n)}))}function iy(n,e){return e().catch((t=>va(n,t,e)))}async function qa(n){let e=ge(n),t=Mn(e),r=e.Ta.length>0?e.Ta[e.Ta.length-1].batchId:xh;for(;CT(e);)try{let i=await ET(e.localStore,r);if(i===null){e.Ta.length===0&&t.L_();break}r=i.batchId,NT(e,i)}catch(i){await va(e,i)}sy(e)&&oy(e)}function CT(n){return wr(n)&&n.Ta.length<10}function NT(n,e){n.Ta.push(e);let t=Mn(n);t.O_()&&t.X_&&t.ea(e.mutations)}function sy(n){return wr(n)&&!Mn(n).x_()&&n.Ta.length>0}function oy(n){Mn(n).start()}async function DT(n){Mn(n).ra()}async function xT(n){let e=Mn(n);for(let t of n.Ta)e.ea(t.mutations)}async function OT(n,e,t){let r=n.Ta.shift(),i=_l.from(r,e,t);await iy(n,(()=>n.remoteSyncer.applySuccessfulWrite(i))),await qa(n)}async function VT(n,e){e&&Mn(n).X_&&await(async function(r,i){if((function(a){return jg(a)&&a!==K.ABORTED})(i.code)){let s=r.Ta.shift();Mn(r).B_(),await iy(r,(()=>r.remoteSyncer.rejectFailedWrite(s.batchId,i))),await qa(r)}})(n,e),sy(n)&&oy(n)}async function Um(n,e){let t=ge(n);t.asyncQueue.verifyOperationInProgress(),se(gr,"RemoteStore received new credentials");let r=wr(t);t.Ea.add(3),await Ms(t),r&&t.Ra.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ea.delete(3),await Ba(t)}async function MT(n,e){let t=ge(n);e?(t.Ea.delete(2),await Ba(t)):e||(t.Ea.add(2),await Ms(t),t.Ra.set("Unknown"))}function _i(n){return n.ma||(n.ma=(function(t,r,i){let s=ge(t);return s.sa(),new nh(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)})(n.datastore,n.asyncQueue,{Xo:ST.bind(null,n),t_:RT.bind(null,n),r_:kT.bind(null,n),H_:PT.bind(null,n)}),n.da.push((async e=>{e?(n.ma.B_(),Kh(n)?Gh(n):n.Ra.set("Unknown")):(await n.ma.stop(),ry(n))}))),n.ma}function Mn(n){return n.fa||(n.fa=(function(t,r,i){let s=ge(t);return s.sa(),new rh(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)})(n.datastore,n.asyncQueue,{Xo:()=>Promise.resolve(),t_:DT.bind(null,n),r_:VT.bind(null,n),ta:xT.bind(null,n),na:OT.bind(null,n)}),n.da.push((async e=>{e?(n.fa.B_(),await qa(n)):(await n.fa.stop(),n.Ta.length>0&&(se(gr,`Stopping write stream with ${n.Ta.length} pending writes`),n.Ta=[]))}))),n.fa}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ch=class n{constructor(e,t,r,i,s){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=r,this.op=i,this.removalCallback=s,this.deferred=new Pt,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((a=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,t,r,i,s){let a=Date.now()+r,c=new n(e,t,a,i,s);return c.start(r),c}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new re(K.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function Wh(n,e){if(un("AsyncQueue",`${e}: ${n}`),yi(n))return new re(K.UNAVAILABLE,`${e}: ${n}`);throw n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ea=class n{static emptySet(e){return new n(e.comparator)}constructor(e){this.comparator=e?(t,r)=>e(t,r)||ue.comparator(t.key,r.key):(t,r)=>ue.comparator(t.key,r.key),this.keyedMap=ds(),this.sortedSet=new qe(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((t,r)=>(e(t),!1)))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;t.hasNext();){let i=t.getNext().key,s=r.getNext().key;if(!i.isEqual(s))return!1}return!0}toString(){let e=[];return this.forEach((t=>{e.push(t.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){let r=new n;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=t,r}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ta=class{constructor(){this.ga=new qe(ue.comparator)}track(e){let t=e.doc.key,r=this.ga.get(t);r?e.type!==0&&r.type===3?this.ga=this.ga.insert(t,e):e.type===3&&r.type!==1?this.ga=this.ga.insert(t,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.ga=this.ga.insert(t,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.ga=this.ga.insert(t,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.ga=this.ga.remove(t):e.type===1&&r.type===2?this.ga=this.ga.insert(t,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.ga=this.ga.insert(t,{type:2,doc:e.doc}):ce(63341,{Rt:e,pa:r}):this.ga=this.ga.insert(t,e)}ya(){let e=[];return this.ga.inorderTraversal(((t,r)=>{e.push(r)})),e}},ui=class n{constructor(e,t,r,i,s,a,c,u,l){this.query=e,this.docs=t,this.oldDocs=r,this.docChanges=i,this.mutatedKeys=s,this.fromCache=a,this.syncStateChanged=c,this.excludesMetadataChanges=u,this.hasCachedResults=l}static fromInitialDocuments(e,t,r,i,s){let a=[];return t.forEach((c=>{a.push({type:0,doc:c})})),new n(e,t,Ea.emptySet(t),a,r,i,!0,!1,s)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&La(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,r=e.docChanges;if(t.length!==r.length)return!1;for(let i=0;i<t.length;i++)if(t[i].type!==r[i].type||!t[i].doc.isEqual(r[i].doc))return!1;return!0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var uh=class{constructor(){this.wa=void 0,this.Sa=[]}ba(){return this.Sa.some((e=>e.Da()))}},lh=class{constructor(){this.queries=Bm(),this.onlineState="Unknown",this.Ca=new Set}terminate(){(function(t,r){let i=ge(t),s=i.queries;i.queries=Bm(),s.forEach(((a,c)=>{for(let u of c.Sa)u.onError(r)}))})(this,new re(K.ABORTED,"Firestore shutting down"))}};function Bm(){return new dn((n=>Cg(n)),La)}async function Hh(n,e){let t=ge(n),r=3,i=e.query,s=t.queries.get(i);s?!s.ba()&&e.Da()&&(r=2):(s=new uh,r=e.Da()?0:1);try{switch(r){case 0:s.wa=await t.onListen(i,!0);break;case 1:s.wa=await t.onListen(i,!1);break;case 2:await t.onFirstRemoteStoreListen(i)}}catch(a){let c=Wh(a,`Initialization of query '${Gr(e.query)}' failed`);return void e.onError(c)}t.queries.set(i,s),s.Sa.push(e),e.va(t.onlineState),s.wa&&e.Fa(s.wa)&&Jh(t)}async function Qh(n,e){let t=ge(n),r=e.query,i=3,s=t.queries.get(r);if(s){let a=s.Sa.indexOf(e);a>=0&&(s.Sa.splice(a,1),s.Sa.length===0?i=e.Da()?0:1:!s.ba()&&e.Da()&&(i=2))}switch(i){case 0:return t.queries.delete(r),t.onUnlisten(r,!0);case 1:return t.queries.delete(r),t.onUnlisten(r,!1);case 2:return t.onLastRemoteStoreUnlisten(r);default:return}}function LT(n,e){let t=ge(n),r=!1;for(let i of e){let s=i.query,a=t.queries.get(s);if(a){for(let c of a.Sa)c.Fa(i)&&(r=!0);a.wa=i}}r&&Jh(t)}function FT(n,e,t){let r=ge(n),i=r.queries.get(e);if(i)for(let s of i.Sa)s.onError(t);r.queries.delete(e)}function Jh(n){n.Ca.forEach((e=>{e.next()}))}var hh,qm;(qm=hh||(hh={})).Ma="default",qm.Cache="cache";var Ps=class{constructor(e,t,r){this.query=e,this.xa=t,this.Oa=!1,this.Na=null,this.onlineState="Unknown",this.options=r||{}}Fa(e){if(!this.options.includeMetadataChanges){let r=[];for(let i of e.docChanges)i.type!==3&&r.push(i);e=new ui(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.Oa?this.Ba(e)&&(this.xa.next(e),t=!0):this.La(e,this.onlineState)&&(this.ka(e),t=!0),this.Na=e,t}onError(e){this.xa.error(e)}va(e){this.onlineState=e;let t=!1;return this.Na&&!this.Oa&&this.La(this.Na,e)&&(this.ka(this.Na),t=!0),t}La(e,t){if(!e.fromCache||!this.Da())return!0;let r=t!=="Offline";return(!this.options.qa||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Ba(e){if(e.docChanges.length>0)return!0;let t=this.Na&&this.Na.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}ka(e){e=ui.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.Oa=!0,this.xa.next(e)}Da(){return this.options.source!==hh.Cache}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ba=class{constructor(e){this.key=e}},Aa=class{constructor(e){this.key=e}},dh=class{constructor(e,t){this.query=e,this.Ya=t,this.Za=null,this.hasCachedResults=!1,this.current=!1,this.Xa=Ae(),this.mutatedKeys=Ae(),this.eu=Ng(e),this.tu=new Ea(this.eu)}get nu(){return this.Ya}ru(e,t){let r=t?t.iu:new Ta,i=t?t.tu:this.tu,s=t?t.mutatedKeys:this.mutatedKeys,a=i,c=!1,u=this.query.limitType==="F"&&i.size===this.query.limit?i.last():null,l=this.query.limitType==="L"&&i.size===this.query.limit?i.first():null;if(e.inorderTraversal(((p,y)=>{let A=i.get(p),b=Fa(this.query,y)?y:null,k=!!A&&this.mutatedKeys.has(A.key),P=!!b&&(b.hasLocalMutations||this.mutatedKeys.has(b.key)&&b.hasCommittedMutations),O=!1;A&&b?A.data.isEqual(b.data)?k!==P&&(r.track({type:3,doc:b}),O=!0):this.su(A,b)||(r.track({type:2,doc:b}),O=!0,(u&&this.eu(b,u)>0||l&&this.eu(b,l)<0)&&(c=!0)):!A&&b?(r.track({type:0,doc:b}),O=!0):A&&!b&&(r.track({type:1,doc:A}),O=!0,(u||l)&&(c=!0)),O&&(b?(a=a.add(b),s=P?s.add(p):s.delete(p)):(a=a.delete(p),s=s.delete(p)))})),this.query.limit!==null)for(;a.size>this.query.limit;){let p=this.query.limitType==="F"?a.last():a.first();a=a.delete(p.key),s=s.delete(p.key),r.track({type:1,doc:p})}return{tu:a,iu:r,Cs:c,mutatedKeys:s}}su(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,r,i){let s=this.tu;this.tu=e.tu,this.mutatedKeys=e.mutatedKeys;let a=e.iu.ya();a.sort(((p,y)=>(function(b,k){let P=O=>{switch(O){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return ce(20277,{Rt:O})}};return P(b)-P(k)})(p.type,y.type)||this.eu(p.doc,y.doc))),this.ou(r),i=i??!1;let c=t&&!i?this._u():[],u=this.Xa.size===0&&this.current&&!i?1:0,l=u!==this.Za;return this.Za=u,a.length!==0||l?{snapshot:new ui(this.query,e.tu,s,a,e.mutatedKeys,u===0,l,!1,!!r&&r.resumeToken.approximateByteSize()>0),au:c}:{au:c}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({tu:this.tu,iu:new Ta,mutatedKeys:this.mutatedKeys,Cs:!1},!1)):{au:[]}}uu(e){return!this.Ya.has(e)&&!!this.tu.has(e)&&!this.tu.get(e).hasLocalMutations}ou(e){e&&(e.addedDocuments.forEach((t=>this.Ya=this.Ya.add(t))),e.modifiedDocuments.forEach((t=>{})),e.removedDocuments.forEach((t=>this.Ya=this.Ya.delete(t))),this.current=e.current)}_u(){if(!this.current)return[];let e=this.Xa;this.Xa=Ae(),this.tu.forEach((r=>{this.uu(r.key)&&(this.Xa=this.Xa.add(r.key))}));let t=[];return e.forEach((r=>{this.Xa.has(r)||t.push(new Aa(r))})),this.Xa.forEach((r=>{e.has(r)||t.push(new ba(r))})),t}cu(e){this.Ya=e.Qs,this.Xa=Ae();let t=this.ru(e.documents);return this.applyChanges(t,!0)}lu(){return ui.fromInitialDocuments(this.query,this.tu,this.mutatedKeys,this.Za===0,this.hasCachedResults)}},Yh="SyncEngine",fh=class{constructor(e,t,r){this.query=e,this.targetId=t,this.view=r}},ph=class{constructor(e){this.key=e,this.hu=!1}},mh=class{constructor(e,t,r,i,s,a){this.localStore=e,this.remoteStore=t,this.eventManager=r,this.sharedClientState=i,this.currentUser=s,this.maxConcurrentLimboResolutions=a,this.Pu={},this.Tu=new dn((c=>Cg(c)),La),this.Iu=new Map,this.Eu=new Set,this.du=new qe(ue.comparator),this.Au=new Map,this.Ru=new Rs,this.Vu={},this.mu=new Map,this.fu=Ss.cr(),this.onlineState="Unknown",this.gu=void 0}get isPrimaryClient(){return this.gu===!0}};async function UT(n,e,t=!0){let r=dy(n),i,s=r.Tu.get(e);return s?(r.sharedClientState.addLocalQueryTarget(s.targetId),i=s.view.lu()):i=await ay(r,e,t,!0),i}async function BT(n,e){let t=dy(n);await ay(t,e,!0,!1)}async function ay(n,e,t,r){let i=await TT(n.localStore,Wt(e)),s=i.targetId,a=n.sharedClientState.addLocalQueryTarget(s,t),c;return r&&(c=await qT(n,e,s,a==="current",i.resumeToken)),n.isPrimaryClient&&t&&ty(n.remoteStore,i),c}async function qT(n,e,t,r,i){n.pu=(y,A,b)=>(async function(P,O,U,C){let N=O.view.ru(U);N.Cs&&(N=await Mm(P.localStore,O.query,!1).then((({documents:g})=>O.view.ru(g,N))));let D=C&&C.targetChanges.get(O.targetId),V=C&&C.targetMismatches.get(O.targetId)!=null,v=O.view.applyChanges(N,P.isPrimaryClient,D,V);return zm(P,O.targetId,v.au),v.snapshot})(n,y,A,b);let s=await Mm(n.localStore,e,!0),a=new dh(e,s.Qs),c=a.ru(s.documents),u=bs.createSynthesizedTargetChangeForCurrentChange(t,r&&n.onlineState!=="Offline",i),l=a.applyChanges(c,n.isPrimaryClient,u);zm(n,t,l.au);let p=new fh(e,t,a);return n.Tu.set(e,p),n.Iu.has(t)?n.Iu.get(t).push(e):n.Iu.set(t,[e]),l.snapshot}async function jT(n,e,t){let r=ge(n),i=r.Tu.get(e),s=r.Iu.get(i.targetId);if(s.length>1)return r.Iu.set(i.targetId,s.filter((a=>!La(a,e)))),void r.Tu.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(i.targetId),r.sharedClientState.isActiveQueryTarget(i.targetId)||await Ql(r.localStore,i.targetId,!1).then((()=>{r.sharedClientState.clearQueryState(i.targetId),t&&zh(r.remoteStore,i.targetId),gh(r,i.targetId)})).catch(gi)):(gh(r,i.targetId),await Ql(r.localStore,i.targetId,!0))}async function zT(n,e){let t=ge(n),r=t.Tu.get(e),i=t.Iu.get(r.targetId);t.isPrimaryClient&&i.length===1&&(t.sharedClientState.removeLocalQueryTarget(r.targetId),zh(t.remoteStore,r.targetId))}async function $T(n,e,t){let r=YT(n);try{let i=await(function(a,c){let u=ge(a),l=Ne.now(),p=c.reduce(((b,k)=>b.add(k.key)),Ae()),y,A;return u.persistence.runTransaction("Locally write mutations","readwrite",(b=>{let k=fn(),P=Ae();return u.Ns.getEntries(b,p).next((O=>{k=O,k.forEach(((U,C)=>{C.isValidDocument()||(P=P.add(U))}))})).next((()=>u.localDocuments.getOverlayedDocuments(b,k))).next((O=>{y=O;let U=[];for(let C of c){let N=HE(C,y.get(C.key).overlayedDocument);N!=null&&U.push(new Qt(C.key,N,Tg(N.value.mapValue),yt.exists(!0)))}return u.mutationQueue.addMutationBatch(b,l,U,c)})).next((O=>{A=O;let U=O.applyToLocalDocumentSet(y,P);return u.documentOverlayCache.saveOverlays(b,O.batchId,U)}))})).then((()=>({batchId:A.batchId,changes:xg(y)})))})(r.localStore,e);r.sharedClientState.addPendingMutation(i.batchId),(function(a,c,u){let l=a.Vu[a.currentUser.toKey()];l||(l=new qe(be)),l=l.insert(c,u),a.Vu[a.currentUser.toKey()]=l})(r,i.batchId,t),await Ls(r,i.changes),await qa(r.remoteStore)}catch(i){let s=Wh(i,"Failed to persist write");t.reject(s)}}async function cy(n,e){let t=ge(n);try{let r=await IT(t.localStore,e);e.targetChanges.forEach(((i,s)=>{let a=t.Au.get(s);a&&(Pe(i.addedDocuments.size+i.modifiedDocuments.size+i.removedDocuments.size<=1,22616),i.addedDocuments.size>0?a.hu=!0:i.modifiedDocuments.size>0?Pe(a.hu,14607):i.removedDocuments.size>0&&(Pe(a.hu,42227),a.hu=!1))})),await Ls(t,r,e)}catch(r){await gi(r)}}function jm(n,e,t){let r=ge(n);if(r.isPrimaryClient&&t===0||!r.isPrimaryClient&&t===1){let i=[];r.Tu.forEach(((s,a)=>{let c=a.view.va(e);c.snapshot&&i.push(c.snapshot)})),(function(a,c){let u=ge(a);u.onlineState=c;let l=!1;u.queries.forEach(((p,y)=>{for(let A of y.Sa)A.va(c)&&(l=!0)})),l&&Jh(u)})(r.eventManager,e),i.length&&r.Pu.H_(i),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function GT(n,e,t){let r=ge(n);r.sharedClientState.updateQueryState(e,"rejected",t);let i=r.Au.get(e),s=i&&i.key;if(s){let a=new qe(ue.comparator);a=a.insert(s,It.newNoDocument(s,pe.min()));let c=Ae().add(s),u=new ua(pe.min(),new Map,new qe(be),a,c);await cy(r,u),r.du=r.du.remove(s),r.Au.delete(e),Xh(r)}else await Ql(r.localStore,e,!1).then((()=>gh(r,e,t))).catch(gi)}async function KT(n,e){let t=ge(n),r=e.batch.batchId;try{let i=await wT(t.localStore,e);ly(t,r,null),uy(t,r),t.sharedClientState.updateMutationState(r,"acknowledged"),await Ls(t,i)}catch(i){await gi(i)}}async function WT(n,e,t){let r=ge(n);try{let i=await(function(a,c){let u=ge(a);return u.persistence.runTransaction("Reject batch","readwrite-primary",(l=>{let p;return u.mutationQueue.lookupMutationBatch(l,c).next((y=>(Pe(y!==null,37113),p=y.keys(),u.mutationQueue.removeMutationBatch(l,y)))).next((()=>u.mutationQueue.performConsistencyCheck(l))).next((()=>u.documentOverlayCache.removeOverlaysForBatchId(l,p,c))).next((()=>u.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(l,p))).next((()=>u.localDocuments.getDocuments(l,p)))}))})(r.localStore,e);ly(r,e,t),uy(r,e),r.sharedClientState.updateMutationState(e,"rejected",t),await Ls(r,i)}catch(i){await gi(i)}}function uy(n,e){(n.mu.get(e)||[]).forEach((t=>{t.resolve()})),n.mu.delete(e)}function ly(n,e,t){let r=ge(n),i=r.Vu[r.currentUser.toKey()];if(i){let s=i.get(e);s&&(t?s.reject(t):s.resolve(),i=i.remove(e)),r.Vu[r.currentUser.toKey()]=i}}function gh(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(let r of n.Iu.get(e))n.Tu.delete(r),t&&n.Pu.yu(r,t);n.Iu.delete(e),n.isPrimaryClient&&n.Ru.jr(e).forEach((r=>{n.Ru.containsKey(r)||hy(n,r)}))}function hy(n,e){n.Eu.delete(e.path.canonicalString());let t=n.du.get(e);t!==null&&(zh(n.remoteStore,t),n.du=n.du.remove(e),n.Au.delete(t),Xh(n))}function zm(n,e,t){for(let r of t)r instanceof ba?(n.Ru.addReference(r.key,e),HT(n,r)):r instanceof Aa?(se(Yh,"Document no longer in limbo: "+r.key),n.Ru.removeReference(r.key,e),n.Ru.containsKey(r.key)||hy(n,r.key)):ce(19791,{wu:r})}function HT(n,e){let t=e.key,r=t.path.canonicalString();n.du.get(t)||n.Eu.has(r)||(se(Yh,"New document in limbo: "+t),n.Eu.add(r),Xh(n))}function Xh(n){for(;n.Eu.size>0&&n.du.size<n.maxConcurrentLimboResolutions;){let e=n.Eu.values().next().value;n.Eu.delete(e);let t=new ue(Le.fromString(e)),r=n.fu.next();n.Au.set(r,new ph(t)),n.du=n.du.insert(t,r),ty(n.remoteStore,new As(Wt(Ma(t.path)),r,"TargetPurposeLimboResolution",Zr.ce))}}async function Ls(n,e,t){let r=ge(n),i=[],s=[],a=[];r.Tu.isEmpty()||(r.Tu.forEach(((c,u)=>{a.push(r.pu(u,e,t).then((l=>{if((l||t)&&r.isPrimaryClient){let p=l?!l.fromCache:t?.targetChanges.get(u.targetId)?.current;r.sharedClientState.updateQueryState(u.targetId,p?"current":"not-current")}if(l){i.push(l);let p=Gl.As(u.targetId,l);s.push(p)}})))})),await Promise.all(a),r.Pu.H_(i),await(async function(u,l){let p=ge(u);try{await p.persistence.runTransaction("notifyLocalViewChanges","readwrite",(y=>Y.forEach(l,(A=>Y.forEach(A.Es,(b=>p.persistence.referenceDelegate.addReference(y,A.targetId,b))).next((()=>Y.forEach(A.ds,(b=>p.persistence.referenceDelegate.removeReference(y,A.targetId,b)))))))))}catch(y){if(!yi(y))throw y;se(jh,"Failed to update sequence numbers: "+y)}for(let y of l){let A=y.targetId;if(!y.fromCache){let b=p.Ms.get(A),k=b.snapshotVersion,P=b.withLastLimboFreeSnapshotVersion(k);p.Ms=p.Ms.insert(A,P)}}})(r.localStore,s))}async function QT(n,e){let t=ge(n);if(!t.currentUser.isEqual(e)){se(Yh,"User change. New user:",e.toKey());let r=await Zg(t.localStore,e);t.currentUser=e,(function(s,a){s.mu.forEach((c=>{c.forEach((u=>{u.reject(new re(K.CANCELLED,a))}))})),s.mu.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await Ls(t,r.Ls)}}function JT(n,e){let t=ge(n),r=t.Au.get(e);if(r&&r.hu)return Ae().add(r.key);{let i=Ae(),s=t.Iu.get(e);if(!s)return i;for(let a of s){let c=t.Tu.get(a);i=i.unionWith(c.view.nu)}return i}}function dy(n){let e=ge(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=cy.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=JT.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=GT.bind(null,e),e.Pu.H_=LT.bind(null,e.eventManager),e.Pu.yu=FT.bind(null,e.eventManager),e}function YT(n){let e=ge(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=KT.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=WT.bind(null,e),e}var li=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Ua(e.databaseInfo.databaseId),this.sharedClientState=this.Du(e),this.persistence=this.Cu(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Fu(e,this.localStore),this.indexBackfillerScheduler=this.Mu(e,this.localStore)}Fu(e,t){return null}Mu(e,t){return null}vu(e){return _T(this.persistence,new Wl,e.initialUser,this.serializer)}Cu(e){return new ga($l.mi,this.serializer)}Du(e){return new Jl}async terminate(){this.gcScheduler?.stop(),this.indexBackfillerScheduler?.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};li.provider={build:()=>new li};var yh=class extends li{constructor(e){super(),this.cacheSizeBytes=e}Fu(e,t){Pe(this.persistence.referenceDelegate instanceof ya,46915);let r=this.persistence.referenceDelegate.garbageCollector;return new Nl(r,e.asyncQueue,t)}Cu(e){let t=this.cacheSizeBytes!==void 0?Rt.withCacheSize(this.cacheSizeBytes):Rt.DEFAULT;return new ga((r=>ya.mi(r,t)),this.serializer)}};var Cs=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>jm(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=QT.bind(null,this.syncEngine),await MT(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new lh})()}createDatastore(e){let t=Ua(e.databaseInfo.databaseId),r=(function(s){return new th(s)})(e.databaseInfo);return(function(s,a,c,u){return new sh(s,a,c,u)})(e.authCredentials,e.appCheckCredentials,r,t)}createRemoteStore(e){return(function(r,i,s,a,c){return new ah(r,i,s,a,c)})(this.localStore,this.datastore,e.asyncQueue,(t=>jm(this.syncEngine,t,0)),(function(){return wa.v()?new wa:new Yl})())}createSyncEngine(e,t){return(function(i,s,a,c,u,l,p){let y=new mh(i,s,a,c,u,l);return p&&(y.gu=!0),y})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){await(async function(t){let r=ge(t);se(gr,"RemoteStore shutting down."),r.Ea.add(5),await Ms(r),r.Aa.shutdown(),r.Ra.set("Unknown")})(this.remoteStore),this.datastore?.terminate(),this.eventManager?.terminate()}};Cs.provider={build:()=>new Cs};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ns=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Ou(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Ou(this.observer.error,e):un("Uncaught Error in snapshot listener:",e.toString()))}Nu(){this.muted=!0}Ou(e,t){setTimeout((()=>{this.muted||e(t)}),0)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _h=class{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new re(K.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;let t=await(async function(i,s){let a=ge(i),c={documents:s.map((y=>pa(a.serializer,y)))},u=await a.Ho("BatchGetDocuments",a.serializer.databaseId,Le.emptyPath(),c,s.length),l=new Map;u.forEach((y=>{let A=rT(a.serializer,y);l.set(A.key.toString(),A)}));let p=[];return s.forEach((y=>{let A=l.get(y.toString());Pe(!!A,55234,{key:y}),p.push(A)})),p})(this.datastore,e);return t.forEach((r=>this.recordVersion(r))),t}set(e,t){this.write(t.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,t){try{this.write(t.toMutation(e,this.preconditionForUpdate(e)))}catch(r){this.lastTransactionError=r}this.writtenDocs.add(e.toString())}delete(e){this.write(new ci(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;let e=this.readVersions;this.mutations.forEach((t=>{e.delete(t.key.toString())})),e.forEach(((t,r)=>{let i=ue.fromPath(r);this.mutations.push(new ca(i,this.precondition(i)))})),await(async function(r,i){let s=ge(r),a={writes:i.map((c=>Hg(s.serializer,c)))};await s.Go("Commit",s.serializer.databaseId,Le.emptyPath(),a)})(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let t;if(e.isFoundDocument())t=e.version;else{if(!e.isNoDocument())throw ce(50498,{Gu:e.constructor.name});t=pe.min()}let r=this.readVersions.get(e.key.toString());if(r){if(!t.isEqual(r))throw new re(K.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),t)}precondition(e){let t=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&t?t.isEqual(pe.min())?yt.exists(!1):yt.updateTime(t):yt.none()}preconditionForUpdate(e){let t=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&t){if(t.isEqual(pe.min()))throw new re(K.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return yt.updateTime(t)}return yt.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wh=class{constructor(e,t,r,i,s){this.asyncQueue=e,this.datastore=t,this.options=r,this.updateFunction=i,this.deferred=s,this.zu=r.maxAttempts,this.M_=new ks(this.asyncQueue,"transaction_retry")}ju(){this.zu-=1,this.Ju()}Ju(){this.M_.p_((async()=>{let e=new _h(this.datastore),t=this.Hu(e);t&&t.then((r=>{this.asyncQueue.enqueueAndForget((()=>e.commit().then((()=>{this.deferred.resolve(r)})).catch((i=>{this.Yu(i)}))))})).catch((r=>{this.Yu(r)}))}))}Hu(e){try{let t=this.updateFunction(e);return!Vs(t)&&t.catch&&t.then?t:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(t){return this.deferred.reject(t),null}}Yu(e){this.zu>0&&this.Zu(e)?(this.zu-=1,this.asyncQueue.enqueueAndForget((()=>(this.Ju(),Promise.resolve())))):this.deferred.reject(e)}Zu(e){if(e?.name==="FirebaseError"){let t=e.code;return t==="aborted"||t==="failed-precondition"||t==="already-exists"||!jg(t)}return!1}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ln="FirestoreClient",Ih=class{constructor(e,t,r,i,s){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=r,this.databaseInfo=i,this.user=Ze.UNAUTHENTICATED,this.clientId=ws.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=s,this.authCredentials.start(r,(async a=>{se(Ln,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a})),this.appCheckCredentials.start(r,(a=>(se(Ln,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new Pt;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let r=Wh(t,"Failed to shutdown persistence");e.reject(r)}})),e.promise}};async function Gu(n,e){n.asyncQueue.verifyOperationInProgress(),se(Ln,"Initializing OfflineComponentProvider");let t=n.configuration;await e.initialize(t);let r=t.initialUser;n.setCredentialChangeListener((async i=>{r.isEqual(i)||(await Zg(e.localStore,i),r=i)})),e.persistence.setDatabaseDeletedListener((()=>n.terminate())),n._offlineComponents=e}async function $m(n,e){n.asyncQueue.verifyOperationInProgress();let t=await XT(n);se(Ln,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener((r=>Um(e.remoteStore,r))),n.setAppCheckTokenChangeListener(((r,i)=>Um(e.remoteStore,i))),n._onlineComponents=e}async function XT(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){se(Ln,"Using user provided OfflineComponentProvider");try{await Gu(n,n._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!(function(i){return i.name==="FirebaseError"?i.code===K.FAILED_PRECONDITION||i.code===K.UNIMPLEMENTED:!(typeof DOMException<"u"&&i instanceof DOMException)||i.code===22||i.code===20||i.code===11})(t))throw t;Yr("Error using user provided cache. Falling back to memory cache: "+t),await Gu(n,new li)}}else se(Ln,"Using default OfflineComponentProvider"),await Gu(n,new yh(void 0));return n._offlineComponents}async function Zh(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(se(Ln,"Using user provided OnlineComponentProvider"),await $m(n,n._uninitializedComponentsProvider._online)):(se(Ln,"Using default OnlineComponentProvider"),await $m(n,new Cs))),n._onlineComponents}function ZT(n){return Zh(n).then((e=>e.syncEngine))}function e0(n){return Zh(n).then((e=>e.datastore))}async function Sa(n){let e=await Zh(n),t=e.eventManager;return t.onListen=UT.bind(null,e.syncEngine),t.onUnlisten=jT.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=BT.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=zT.bind(null,e.syncEngine),t}function t0(n,e,t={}){let r=new Pt;return n.asyncQueue.enqueueAndForget((async()=>(function(s,a,c,u,l){let p=new Ns({next:A=>{p.Nu(),a.enqueueAndForget((()=>Qh(s,y)));let b=A.docs.has(c);!b&&A.fromCache?l.reject(new re(K.UNAVAILABLE,"Failed to get document because the client is offline.")):b&&A.fromCache&&u&&u.source==="server"?l.reject(new re(K.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):l.resolve(A)},error:A=>l.reject(A)}),y=new Ps(Ma(c.path),p,{includeMetadataChanges:!0,qa:!0});return Hh(s,y)})(await Sa(n),n.asyncQueue,e,t,r))),r.promise}function n0(n,e,t={}){let r=new Pt;return n.asyncQueue.enqueueAndForget((async()=>(function(s,a,c,u,l){let p=new Ns({next:A=>{p.Nu(),a.enqueueAndForget((()=>Qh(s,y))),A.fromCache&&u.source==="server"?l.reject(new re(K.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):l.resolve(A)},error:A=>l.reject(A)}),y=new Ps(c,p,{includeMetadataChanges:!0,qa:!0});return Hh(s,y)})(await Sa(n),n.asyncQueue,e,t,r))),r.promise}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function fy(n){let e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Gm=new Map;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var py="firestore.googleapis.com",Km=!0,Ra=class{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new re(K.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=py,this.ssl=Km}else this.host=e.host,this.ssl=e.ssl??Km;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=Xg;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<mT)throw new re(K.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}dE("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=fy(e.experimentalLongPollingOptions??{}),(function(r){if(r.timeoutSeconds!==void 0){if(isNaN(r.timeoutSeconds))throw new re(K.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (must not be NaN)`);if(r.timeoutSeconds<5)throw new re(K.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (minimum allowed value is 5)`);if(r.timeoutSeconds>30)throw new re(K.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(r,i){return r.timeoutSeconds===i.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}},hi=class{constructor(e,t,r,i){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Ra({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new re(K.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new re(K.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Ra(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(r){if(!r)return new Ku;switch(r.type){case"firstParty":return new Ju(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new re(K.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){let r=Gm.get(t);r&&(se("ComponentProvider","Removing Datastore"),Gm.delete(t),r.terminate())})(this),Promise.resolve()}};function r0(n,e,t,r={}){n=Ct(n,hi);let i=Jn(e),s=n._getSettings(),a={...s,emulatorOptions:n._getEmulatorOptions()},c=`${e}:${t}`;i&&(Mc(`https://${c}`),Lc("Firestore",!0)),s.host!==py&&s.host!==c&&Yr("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");let u={...s,host:c,ssl:i,emulatorOptions:r};if(!nn(u,a)&&(n._setSettings(u),r.mockUserToken)){let l,p;if(typeof r.mockUserToken=="string")l=r.mockUserToken,p=Ze.MOCK_USER;else{l=qf(r.mockUserToken,n._app?.options.projectId);let y=r.mockUserToken.sub||r.mockUserToken.user_id;if(!y)throw new re(K.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");p=new Ze(y)}n._authCredentials=new Wu(new Zo(l,p))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var yr=class n{constructor(e,t,r){this.converter=t,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new n(this.firestore,e,this._query)}},Qe=class n{constructor(e,t,r){this.converter=t,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Cn(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new n(this.firestore,e,this._key)}toJSON(){return{type:n._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,r){if(Os(t,n._jsonSchema))return new n(e,r||null,new ue(Le.fromString(t.referencePath)))}};Qe._jsonSchemaVersion="firestore/documentReference/1.0",Qe._jsonSchema={type:We("string",Qe._jsonSchemaVersion),referencePath:We("string")};var Cn=class n extends yr{constructor(e,t,r){super(e,t,Ma(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new Qe(this.firestore,null,new ue(e))}withConverter(e){return new n(this.firestore,e,this._path)}};function ot(n,e,...t){if(n=ze(n),Zm("collection","path",e),n instanceof hi){let r=Le.fromString(e,...t);return hm(r),new Cn(n,null,r)}{if(!(n instanceof Qe||n instanceof Cn))throw new re(K.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(Le.fromString(e,...t));return hm(r),new Cn(n.firestore,null,r)}}function pn(n,e,...t){if(n=ze(n),arguments.length===1&&(e=ws.newId()),Zm("doc","path",e),n instanceof hi){let r=Le.fromString(e,...t);return lm(r),new Qe(n,null,new ue(r))}{if(!(n instanceof Qe||n instanceof Cn))throw new re(K.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(Le.fromString(e,...t));return lm(r),new Qe(n.firestore,n instanceof Cn?n.converter:null,new ue(r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Wm="AsyncQueue",ka=class{constructor(e=Promise.resolve()){this.Xu=[],this.ec=!1,this.tc=[],this.nc=null,this.rc=!1,this.sc=!1,this.oc=[],this.M_=new ks(this,"async_queue_retry"),this._c=()=>{let r=$u();r&&se(Wm,"Visibility state changed to "+r.visibilityState),this.M_.w_()},this.ac=e;let t=$u();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this._c)}get isShuttingDown(){return this.ec}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.uc(),this.cc(e)}enterRestrictedMode(e){if(!this.ec){this.ec=!0,this.sc=e||!1;let t=$u();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this._c)}}enqueue(e){if(this.uc(),this.ec)return new Promise((()=>{}));let t=new Pt;return this.cc((()=>this.ec&&this.sc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise))).then((()=>t.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Xu.push(e),this.lc())))}async lc(){if(this.Xu.length!==0){try{await this.Xu[0](),this.Xu.shift(),this.M_.reset()}catch(e){if(!yi(e))throw e;se(Wm,"Operation failed with retryable error: "+e)}this.Xu.length>0&&this.M_.p_((()=>this.lc()))}}cc(e){let t=this.ac.then((()=>(this.rc=!0,e().catch((r=>{throw this.nc=r,this.rc=!1,un("INTERNAL UNHANDLED ERROR: ",Hm(r)),r})).then((r=>(this.rc=!1,r))))));return this.ac=t,t}enqueueAfterDelay(e,t,r){this.uc(),this.oc.indexOf(e)>-1&&(t=0);let i=ch.createAndSchedule(this,e,t,r,(s=>this.hc(s)));return this.tc.push(i),i}uc(){this.nc&&ce(47125,{Pc:Hm(this.nc)})}verifyOperationInProgress(){}async Tc(){let e;do e=this.ac,await e;while(e!==this.ac)}Ic(e){for(let t of this.tc)if(t.timerId===e)return!0;return!1}Ec(e){return this.Tc().then((()=>{this.tc.sort(((t,r)=>t.targetTimeMs-r.targetTimeMs));for(let t of this.tc)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Tc()}))}dc(e){this.oc.push(e)}hc(e){let t=this.tc.indexOf(e);this.tc.splice(t,1)}};function Hm(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
`+n.stack),e}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Qm(n){return(function(t,r){if(typeof t!="object"||t===null)return!1;let i=t;for(let s of r)if(s in i&&typeof i[s]=="function")return!0;return!1})(n,["next","error","complete"])}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Jt=class extends hi{constructor(e,t,r,i){super(e,t,r,i),this.type="firestore",this._queue=new ka,this._persistenceKey=i?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new ka(e),this._firestoreClient=void 0,await e}}};function my(n,e){let t=typeof n=="object"?n:eu(),r=typeof n=="string"?n:e||ia,i=go(t,"firestore").getImmediate({identifier:r});if(!i._initialized){let s=Uf("firestore");s&&r0(i,...s)}return i}function Fs(n){if(n._terminated)throw new re(K.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||i0(n),n._firestoreClient}function i0(n){let e=n._freezeSettings(),t=(function(i,s,a,c){return new tl(i,s,a,c.host,c.ssl,c.experimentalForceLongPolling,c.experimentalAutoDetectLongPolling,fy(c.experimentalLongPollingOptions),c.useFetchStreams,c.isUsingEmulator)})(n._databaseId,n._app?.options.appId||"",n._persistenceKey,e);n._componentsProvider||e.localCache?._offlineComponentProvider&&e.localCache?._onlineComponentProvider&&(n._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),n._firestoreClient=new Ih(n._authCredentials,n._appCheckCredentials,n._queue,t,n._componentsProvider&&(function(i){let s=i?._online.build();return{_offline:i?._offline.build(s),_online:s}})(n._componentsProvider))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var cn=class n{constructor(e){this._byteString=e}static fromBase64String(e){try{return new n(st.fromBase64String(e))}catch(t){throw new re(K.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new n(st.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:n._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(Os(e,n._jsonSchema))return n.fromBase64String(e.bytes)}};cn._jsonSchemaVersion="firestore/bytes/1.0",cn._jsonSchema={type:We("string",cn._jsonSchemaVersion),bytes:We("string")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var di=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new re(K.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new _t(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _r=class{constructor(e){this._methodName=e}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Nn=class n{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new re(K.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new re(K.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return be(this._lat,e._lat)||be(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:n._jsonSchemaVersion}}static fromJSON(e){if(Os(e,n._jsonSchema))return new n(e.latitude,e.longitude)}};Nn._jsonSchemaVersion="firestore/geoPoint/1.0",Nn._jsonSchema={type:We("string",Nn._jsonSchemaVersion),latitude:We("number"),longitude:We("number")};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Dn=class n{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(r,i){if(r.length!==i.length)return!1;for(let s=0;s<r.length;++s)if(r[s]!==i[s])return!1;return!0})(this._values,e._values)}toJSON(){return{type:n._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Os(e,n._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((t=>typeof t=="number")))return new n(e.vectorValues);throw new re(K.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};Dn._jsonSchemaVersion="firestore/vectorValue/1.0",Dn._jsonSchema={type:We("string",Dn._jsonSchemaVersion),vectorValues:We("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var s0=/^__.*__$/,vh=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return this.fieldMask!==null?new Qt(e,this.data,this.fieldMask,t,this.fieldTransforms):new mr(e,this.data,t,this.fieldTransforms)}},Pa=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return new Qt(e,this.data,this.fieldMask,t,this.fieldTransforms)}};function gy(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw ce(40011,{Ac:n})}}var Ca=class n{constructor(e,t,r,i,s,a){this.settings=e,this.databaseId=t,this.serializer=r,this.ignoreUndefinedProperties=i,s===void 0&&this.Rc(),this.fieldTransforms=s||[],this.fieldMask=a||[]}get path(){return this.settings.path}get Ac(){return this.settings.Ac}Vc(e){return new n({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}mc(e){let t=this.path?.child(e),r=this.Vc({path:t,fc:!1});return r.gc(e),r}yc(e){let t=this.path?.child(e),r=this.Vc({path:t,fc:!1});return r.Rc(),r}wc(e){return this.Vc({path:void 0,fc:!0})}Sc(e){return Na(e,this.settings.methodName,this.settings.bc||!1,this.path,this.settings.Dc)}contains(e){return this.fieldMask.find((t=>e.isPrefixOf(t)))!==void 0||this.fieldTransforms.find((t=>e.isPrefixOf(t.field)))!==void 0}Rc(){if(this.path)for(let e=0;e<this.path.length;e++)this.gc(this.path.get(e))}gc(e){if(e.length===0)throw this.Sc("Document fields must not be empty");if(gy(this.Ac)&&s0.test(e))throw this.Sc('Document fields cannot begin and end with "__"')}},Eh=class{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||Ua(e)}Cc(e,t,r,i=!1){return new Ca({Ac:e,methodName:t,Dc:r,path:_t.emptyPath(),fc:!1,bc:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function ed(n){let e=n._freezeSettings(),t=Ua(n._databaseId);return new Eh(n._databaseId,!!e.ignoreUndefinedProperties,t)}function yy(n,e,t,r,i,s={}){let a=n.Cc(s.merge||s.mergeFields?2:0,e,t,i);td("Data must be an object, but it was:",a,r);let c=_y(r,a),u,l;if(s.merge)u=new kt(a.fieldMask),l=a.fieldTransforms;else if(s.mergeFields){let p=[];for(let y of s.mergeFields){let A=Ah(e,y,t);if(!a.contains(A))throw new re(K.INVALID_ARGUMENT,`Field '${A}' is specified in your field mask but missing from your input data.`);Iy(p,A)||p.push(A)}u=new kt(p),l=a.fieldTransforms.filter((y=>u.covers(y.field)))}else u=null,l=a.fieldTransforms;return new vh(new ht(c),u,l)}var Ds=class n extends _r{_toFieldTransform(e){if(e.Ac!==2)throw e.Ac===1?e.Sc(`${this._methodName}() can only appear at the top level of your update data`):e.Sc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof n}};function o0(n,e,t){return new Ca({Ac:3,Dc:e.settings.Dc,methodName:n._methodName,fc:t},e.databaseId,e.serializer,e.ignoreUndefinedProperties)}var Th=class n extends _r{_toFieldTransform(e){return new aa(e.path,new fr)}isEqual(e){return e instanceof n}};var bh=class n extends _r{constructor(e,t){super(e),this.vc=t}_toFieldTransform(e){let t=o0(this,e,!0),r=this.vc.map((s=>wi(s,t))),i=new Vn(r);return new aa(e.path,i)}isEqual(e){return e instanceof n&&nn(this.vc,e.vc)}};function a0(n,e,t,r){let i=n.Cc(1,e,t);td("Data must be an object, but it was:",i,r);let s=[],a=ht.empty();Fn(r,((u,l)=>{let p=nd(e,u,t);l=ze(l);let y=i.yc(p);if(l instanceof Ds)s.push(p);else{let A=wi(l,y);A!=null&&(s.push(p),a.set(p,A))}}));let c=new kt(s);return new Pa(a,c,i.fieldTransforms)}function c0(n,e,t,r,i,s){let a=n.Cc(1,e,t),c=[Ah(e,r,t)],u=[i];if(s.length%2!=0)throw new re(K.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let A=0;A<s.length;A+=2)c.push(Ah(e,s[A])),u.push(s[A+1]);let l=[],p=ht.empty();for(let A=c.length-1;A>=0;--A)if(!Iy(l,c[A])){let b=c[A],k=u[A];k=ze(k);let P=a.yc(b);if(k instanceof Ds)l.push(b);else{let O=wi(k,P);O!=null&&(l.push(b),p.set(b,O))}}let y=new kt(l);return new Pa(p,y,a.fieldTransforms)}function u0(n,e,t,r=!1){return wi(t,n.Cc(r?4:3,e))}function wi(n,e){if(wy(n=ze(n)))return td("Unsupported field value:",e,n),_y(n,e);if(n instanceof _r)return(function(r,i){if(!gy(i.Ac))throw i.Sc(`${r._methodName}() can only be used with update() and set()`);if(!i.path)throw i.Sc(`${r._methodName}() is not currently supported inside arrays`);let s=r._toFieldTransform(i);s&&i.fieldTransforms.push(s)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.fc&&e.Ac!==4)throw e.Sc("Nested arrays are not supported");return(function(r,i){let s=[],a=0;for(let c of r){let u=wi(c,i.wc(a));u==null&&(u={nullValue:"NULL_VALUE"}),s.push(u),a++}return{arrayValue:{values:s}}})(n,e)}return(function(r,i){if((r=ze(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return zE(i.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){let s=Ne.fromDate(r);return{timestampValue:fa(i.serializer,s)}}if(r instanceof Ne){let s=new Ne(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:fa(i.serializer,s)}}if(r instanceof Nn)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof cn)return{bytesValue:$g(i.serializer,r._byteString)};if(r instanceof Qe){let s=i.databaseId,a=r.firestore._databaseId;if(!a.isEqual(s))throw i.Sc(`Document reference is for database ${a.projectId}/${a.database} but should be for database ${s.projectId}/${s.database}`);return{referenceValue:qh(r.firestore._databaseId||i.databaseId,r._key.path)}}if(r instanceof Dn)return(function(a,c){return{mapValue:{fields:{[Vh]:{stringValue:Mh},[ei]:{arrayValue:{values:a.toArray().map((l=>{if(typeof l!="number")throw c.Sc("VectorValues must only contain numeric values.");return Bh(c.serializer,l)}))}}}}}})(r,i);throw i.Sc(`Unsupported field value: ${Oa(r)}`)})(n,e)}function _y(n,e){let t={};return mg(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Fn(n,((r,i)=>{let s=wi(i,e.mc(r));s!=null&&(t[r]=s)})),{mapValue:{fields:t}}}function wy(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof Ne||n instanceof Nn||n instanceof cn||n instanceof Qe||n instanceof _r||n instanceof Dn)}function td(n,e,t){if(!wy(t)||!eg(t)){let r=Oa(t);throw r==="an object"?e.Sc(n+" a custom object"):e.Sc(n+" "+r)}}function Ah(n,e,t){if((e=ze(e))instanceof di)return e._internalPath;if(typeof e=="string")return nd(n,e);throw Na("Field path arguments must be of type string or ",n,!1,void 0,t)}var l0=new RegExp("[~\\*/\\[\\]]");function nd(n,e,t){if(e.search(l0)>=0)throw Na(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new di(...e.split("."))._internalPath}catch{throw Na(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function Na(n,e,t,r,i){let s=r&&!r.isEmpty(),a=i!==void 0,c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let u="";return(s||a)&&(u+=" (found",s&&(u+=` in field ${r}`),a&&(u+=` in document ${i}`),u+=")"),new re(K.INVALID_ARGUMENT,c+n+u)}function Iy(n,e){return n.some((t=>t.isEqual(e)))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fi=class{constructor(e,t,r,i,s){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=i,this._converter=s}get id(){return this._key.path.lastSegment()}get ref(){return new Qe(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new Sh(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){let t=this._document.data.field(rd("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},Sh=class extends fi{data(){return super.data()}};function rd(n,e){return typeof e=="string"?nd(n,e):e instanceof di?e._internalPath:e._delegate._internalPath}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function h0(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new re(K.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var xs=class{},Rh=class extends xs{};function Lt(n,e,...t){let r=[];e instanceof xs&&r.push(e),r=r.concat(t),(function(s){let a=s.filter((u=>u instanceof kh)).length,c=s.filter((u=>u instanceof Da)).length;if(a>1||a>0&&c>0)throw new re(K.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(r);for(let i of r)n=i._apply(n);return n}var Da=class n extends Rh{constructor(e,t,r){super(),this._field=e,this._op=t,this._value=r,this.type="where"}static _create(e,t,r){return new n(e,t,r)}_apply(e){let t=this._parse(e);return vy(e._query,t),new yr(e.firestore,e.converter,pl(e._query,t))}_parse(e){let t=ed(e.firestore);return(function(s,a,c,u,l,p,y){let A;if(l.isKeyField()){if(p==="array-contains"||p==="array-contains-any")throw new re(K.INVALID_ARGUMENT,`Invalid Query. You can't perform '${p}' queries on documentId().`);if(p==="in"||p==="not-in"){Ym(y,p);let k=[];for(let P of y)k.push(Jm(u,s,P));A={arrayValue:{values:k}}}else A=Jm(u,s,y)}else p!=="in"&&p!=="not-in"&&p!=="array-contains-any"||Ym(y,p),A=u0(c,a,y,p==="in"||p==="not-in");return Ke.create(l,p,A)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}};function Ft(n,e,t){let r=e,i=rd("where",n);return Da._create(i,r,t)}var kh=class n extends xs{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new n(e,t)}_parse(e){let t=this._queryConstraints.map((r=>r._parse(e))).filter((r=>r.getFilters().length>0));return t.length===1?t[0]:Mt.create(t,this._getOperator())}_apply(e){let t=this._parse(e);return t.getFilters().length===0?e:((function(i,s){let a=i,c=s.getFlattenedFilters();for(let u of c)vy(a,u),a=pl(a,u)})(e._query,t),new yr(e.firestore,e.converter,pl(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}};function Jm(n,e,t){if(typeof(t=ze(t))=="string"){if(t==="")throw new re(K.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!Pg(e)&&t.indexOf("/")!==-1)throw new re(K.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);let r=e.path.child(Le.fromString(t));if(!ue.isDocumentKey(r))throw new re(K.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return _m(n,new ue(r))}if(t instanceof Qe)return _m(n,t._key);throw new re(K.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Oa(t)}.`)}function Ym(n,e){if(!Array.isArray(n)||n.length===0)throw new re(K.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function vy(n,e){let t=(function(i,s){for(let a of i)for(let c of a.getFlattenedFilters())if(s.indexOf(c.op)>=0)return c.op;return null})(n.filters,(function(i){switch(i){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new re(K.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new re(K.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}var xa=class{convertValue(e,t="none"){switch(On(e)){case 0:return null;case 1:return e.booleanValue;case 2:return Ue(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(hn(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw ce(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let r={};return Fn(e,((i,s)=>{r[i]=this.convertValue(s,t)})),r}convertVectorValue(e){let t=e.fields?.[ei].arrayValue?.values?.map((r=>Ue(r.doubleValue)));return new Dn(t)}convertGeoPoint(e){return new Nn(Ue(e.latitude),Ue(e.longitude))}convertArray(e,t){return(e.values||[]).map((r=>this.convertValue(r,t)))}convertServerTimestamp(e,t){switch(t){case"previous":let r=Va(e);return r==null?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp(Es(e));default:return null}}convertTimestamp(e){let t=ln(e);return new Ne(t.seconds,t.nanos)}convertDocumentKey(e,t){let r=Le.fromString(e);Pe(Yg(r),9688,{name:e});let i=new sa(r.get(1),r.get(3)),s=new ue(r.popFirst(5));return i.isEqual(t)||un(`Document ${s} contains a document reference within a different database (${i.projectId}/${i.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),s}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ey(n,e,t){let r;return r=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,r}var Ph=class extends xa{constructor(e){super(),this.firestore=e}convertBytes(e){return new cn(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new Qe(this.firestore,null,t)}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Pn=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},xn=class n extends fi{constructor(e,t,r,i,s,a){super(e,t,r,i,a),this._firestore=e,this._firestoreImpl=e,this.metadata=s}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new Jr(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let r=this._document.data.field(rd("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new re(K.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,t={};return t.type=n._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};xn._jsonSchemaVersion="firestore/documentSnapshot/1.0",xn._jsonSchema={type:We("string",xn._jsonSchemaVersion),bundleSource:We("string","DocumentSnapshot"),bundleName:We("string"),bundle:We("string")};var Jr=class extends xn{data(e={}){return super.data(e)}},ur=class n{constructor(e,t,r,i){this._firestore=e,this._userDataWriter=t,this._snapshot=i,this.metadata=new Pn(i.hasPendingWrites,i.fromCache),this.query=r}get docs(){let e=[];return this.forEach((t=>e.push(t))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach((r=>{e.call(t,new Jr(this._firestore,this._userDataWriter,r.key,r,new Pn(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new re(K.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(i,s){if(i._snapshot.oldDocs.isEmpty()){let a=0;return i._snapshot.docChanges.map((c=>{let u=new Jr(i._firestore,i._userDataWriter,c.doc.key,c.doc,new Pn(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter);return c.doc,{type:"added",doc:u,oldIndex:-1,newIndex:a++}}))}{let a=i._snapshot.oldDocs;return i._snapshot.docChanges.filter((c=>s||c.type!==3)).map((c=>{let u=new Jr(i._firestore,i._userDataWriter,c.doc.key,c.doc,new Pn(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter),l=-1,p=-1;return c.type!==0&&(l=a.indexOf(c.doc.key),a=a.delete(c.doc.key)),c.type!==1&&(a=a.add(c.doc),p=a.indexOf(c.doc.key)),{type:d0(c.type),doc:u,oldIndex:l,newIndex:p}}))}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new re(K.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=n._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=ws.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let t=[],r=[],i=[];return this.docs.forEach((s=>{s._document!==null&&(t.push(s._document),r.push(this._userDataWriter.convertObjectMap(s._document.data.value.mapValue.fields,"previous")),i.push(s.ref.path))})),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function d0(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return ce(61501,{type:n})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ur._jsonSchemaVersion="firestore/querySnapshot/1.0",ur._jsonSchema={type:We("string",ur._jsonSchemaVersion),bundleSource:We("string","QuerySnapshot"),bundleName:We("string"),bundle:We("string")};var pi=class extends xa{constructor(e){super(),this.firestore=e}convertBytes(e){return new cn(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new Qe(this.firestore,null,t)}};function vt(n){n=Ct(n,Qe);let e=Ct(n.firestore,Jt);return t0(Fs(e),n._key,{source:"server"}).then((t=>Ay(e,n,t)))}function dt(n){n=Ct(n,yr);let e=Ct(n.firestore,Jt),t=Fs(e),r=new pi(e);return n0(t,n._query,{source:"server"}).then((i=>new ur(e,r,n,i)))}function Ty(n,e,t){n=Ct(n,Qe);let r=Ct(n.firestore,Jt),i=Ey(n.converter,e,t);return by(r,[yy(ed(r),"setDoc",n._key,i,n.converter!==null,t).toMutation(n._key,yt.none())])}function id(n){return by(Ct(n.firestore,Jt),[new ci(n._key,yt.none())])}function Ut(n,...e){n=ze(n);let t={includeMetadataChanges:!1,source:"default"},r=0;typeof e[r]!="object"||Qm(e[r])||(t=e[r++]);let i={includeMetadataChanges:t.includeMetadataChanges,source:t.source};if(Qm(e[r])){let u=e[r];e[r]=u.next?.bind(u),e[r+1]=u.error?.bind(u),e[r+2]=u.complete?.bind(u)}let s,a,c;if(n instanceof Qe)a=Ct(n.firestore,Jt),c=Ma(n._key.path),s={next:u=>{e[r]&&e[r](Ay(a,n,u))},error:e[r+1],complete:e[r+2]};else{let u=Ct(n,yr);a=Ct(u.firestore,Jt),c=u._query;let l=new pi(a);s={next:p=>{e[r]&&e[r](new ur(a,l,u,p))},error:e[r+1],complete:e[r+2]},h0(n._query)}return(function(l,p,y,A){let b=new Ns(A),k=new Ps(p,b,y);return l.asyncQueue.enqueueAndForget((async()=>Hh(await Sa(l),k))),()=>{b.Nu(),l.asyncQueue.enqueueAndForget((async()=>Qh(await Sa(l),k)))}})(Fs(a),c,i,s)}function by(n,e){return(function(r,i){let s=new Pt;return r.asyncQueue.enqueueAndForget((async()=>$T(await ZT(r),i,s))),s.promise})(Fs(n),e)}function Ay(n,e,t){let r=t.docs.get(e._key),i=new pi(n);return new xn(n,i,e._key,r,new Pn(t.hasPendingWrites,t.fromCache),e.converter)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var f0={maxAttempts:5};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function fs(n,e){if((n=ze(n)).firestore!==e)throw new re(K.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ch=class{constructor(e,t){this._firestore=e,this._transaction=t,this._dataReader=ed(e)}get(e){let t=fs(e,this._firestore),r=new Ph(this._firestore);return this._transaction.lookup([t._key]).then((i=>{if(!i||i.length!==1)return ce(24041);let s=i[0];if(s.isFoundDocument())return new fi(this._firestore,r,s.key,s,t.converter);if(s.isNoDocument())return new fi(this._firestore,r,t._key,null,t.converter);throw ce(18433,{doc:s})}))}set(e,t,r){let i=fs(e,this._firestore),s=Ey(i.converter,t,r),a=yy(this._dataReader,"Transaction.set",i._key,s,i.converter!==null,r);return this._transaction.set(i._key,a),this}update(e,t,r,...i){let s=fs(e,this._firestore),a;return a=typeof(t=ze(t))=="string"||t instanceof di?c0(this._dataReader,"Transaction.update",s._key,t,r,i):a0(this._dataReader,"Transaction.update",s._key,t),this._transaction.update(s._key,a),this}delete(e){let t=fs(e,this._firestore);return this._transaction.delete(t._key),this}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Nh=class extends Ch{constructor(e,t){super(e,t),this._firestore=e}get(e){let t=fs(e,this._firestore),r=new pi(this._firestore);return super.get(e).then((i=>new xn(this._firestore,r,t._key,i._document,new Pn(!1,!1),t.converter)))}};function ve(n,e,t){n=Ct(n,Jt);let r={...f0,...t};return(function(s){if(s.maxAttempts<1)throw new re(K.INVALID_ARGUMENT,"Max attempts must be at least 1")})(r),(function(s,a,c){let u=new Pt;return s.asyncQueue.enqueueAndForget((async()=>{let l=await e0(s);new wh(s.asyncQueue,l,c,a,u).ju()})),u.promise})(Fs(n),(i=>e(new Nh(n,i))),r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ir(){return new Ds("deleteField")}function Nt(){return new Th("serverTimestamp")}function Sy(...n){return new bh("arrayRemove",n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */(function(e,t=!0){(function(i){mi=i})(Mr),Sn(new At("firestore",((r,{instanceIdentifier:i,options:s})=>{let a=r.getProvider("app").getImmediate(),c=new Jt(new Hu(r.getProvider("auth-internal")),new Yu(a,r.getProvider("app-check-internal")),(function(l,p){if(!Object.prototype.hasOwnProperty.apply(l.options,["projectId"]))throw new re(K.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new sa(l.options.projectId,p)})(a,i),a);return s={useFetchStreams:t,...s},c._setSettings(s),c}),"PUBLIC").setMultipleInstances(!0)),Vt(am,cm,e),Vt(am,cm,"esm2020")})();var ky=Zc({projectId:"trnasfer-2982c",authDomain:"trnasfer-2982c.firebaseapp.com",apiKey:"AIzaSyB8Yla5zv0r2i8pVqVVPB7W78feo69i99c",appId:"1:285593725279:web:a89cd45fadb20817416eea"},"transfer-academy"),he=my(ky),Us=Du(ky,{persistence:Vu}),Dt=n=>ve(he,async e=>(await e.get(n)).data()),xt=["\uBD80\uD3C9","\uAC15\uB0A8","\uC2E0\uCD0C","\uB178\uC6D0","\uC678\uBD80\uC0DD"],fe=(n,e,t)=>pn(he,"academy",n,e,t),$a=n=>new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Seoul"}).format(n),Ce=()=>$a(new Date),Er=n=>new Date((n?.toMillis()??Date.now())+324e5).toISOString().slice(0,19);function X(n,e){if(!n)throw Error(e)}var Je=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),e=>e.toString(16).padStart(2,"0")).join("");async function tt(n){let e=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(n));return Array.from(new Uint8Array(e),t=>t.toString(16).padStart(2,"0")).join("")}var Yt=od.default.norm,Bs=n=>/^\d{4}$/.test(n||"");function ad(n){let e=r=>Bs(r.tail)?od.default.entryKey(r.name,r.tail):null,t=new Map;for(let r of n){let i=e(r);i&&t.set(i,(t.get(i)||0)+1)}return n.map(r=>{let i=e(r);return i&&t.get(i)===1?i:r.pin})}function qs(n,e,t){let r=t?e:n;return new Map(ad(r).map((i,s)=>[r[s].id,i]))}var Ga=n=>"kiosk|"+n,Ot=(n,e)=>tt(n.link?[n.link,n.date,n.code,e].join(":"):n.room+":"+e),_e=null,xe=new Map,Tr=n=>n.since||(n.events.find(e=>e.category==="\uC218\uAC15\uBC18")?.day||n.created||"").slice(0,10),mn=(n,e,t,r)=>n.attendance.find(i=>i.date===r&&i.lesson===t&&i.branch===e),Ka=(n,e,t,r)=>n.attendance.find(i=>i.date===r&&i.branch===e&&i.lesson!==t&&["\uCD9C\uC11D","\uC9C0\uAC01","\uBCF4\uAC15"].includes(i.state));function cd(n,e,t,r){for(let i of n.attendance)i.date!==r||i.branch!==e||i.lesson===t||i.state!=="\uACB0\uC11D"||!i.auto||(i.state="",delete i.auto,Se(n,"\uCD9C\uACB0",r+" "+i.lesson+" \uC790\uB3D9 \uACB0\uC11D \uC9C0\uC6C0 \xB7 \uAC19\uC740 \uB0A0 "+t+" \uCD9C\uC11D"))}var ja=n=>Array.isArray(n)?n.map(ja):n&&typeof n=="object"?Object.fromEntries(Object.keys(n).sort().map(e=>[e,ja(n[e])])):n,ud=(n,e)=>JSON.stringify(ja(n))===JSON.stringify(ja(e)),ft=(n,e)=>[...xe.values()].filter(t=>t.branch===n&&t.status==="\uB4F1\uB85D"&&(e===void 0||t.classroom===e)),za=[];function Ve(n){return X(xt.includes(n)&&(_e?.branch===n||_e?.branch==="\uBCF8\uBD80"),"\uB2F4\uB2F9 \uBD84\uC6D0\uC744 \uD655\uC778\uD558\uC138\uC694."),n}function pt(n){let e=xe.get(n);return X(e,"\uD559\uC0DD \uBA85\uB2E8\uC744 \uB2E4\uC2DC \uD655\uC778\uD574 \uC8FC\uC138\uC694."),Ve(e.branch),e}function Se(n,e,t){n.events.unshift({category:e,note:t,actor:_e.login,day:Er(),branch:n.branch})}var Ii=null,Py,Ry,sd=!1,Cy=n=>{clearTimeout(Ry),Ry=setTimeout(Py,n)};globalThis.document?.addEventListener?.("pointerdown",n=>{n.button||(Ii||=new Promise(e=>{Py=()=>{Ii=null,e()}}),Cy(1e3))},!0);for(let n of["pointerup","pointercancel"])globalThis.document?.addEventListener?.(n,()=>{Ii&&Cy(0)},!0);var Ny=()=>Ii||Promise.resolve();function Wa(){Ii?sd||(sd=!0,Ii.then(()=>{sd=!1,Wa()})):window.dispatchEvent(new Event("academy-changed"))}function vr(n){if(n.code==="permission-denied")sessionStorage.setItem("academy-issue","\uC811\uADFC \uAD8C\uD55C\uC774 \uBCC0\uACBD\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uB85C\uADF8\uC778\uD574 \uC8FC\uC138\uC694."),js().then(()=>location.replace("./"));else{let e=document.querySelector("#notice,#feedback");e&&(e.textContent="\uB3D9\uAE30\uD654\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694. "+n.message)}}var vi={id:"",name:"",room:"",questions:[],scores:[],answers:[],submitted:null,pending:!1,canSubmit:!1,review:Ir(),kept:Ir(),nonce:Ir()};async function p0(n){await ve(he,async e=>{let t=(await e.get(n)).data();if(!t?.pending)return;let r=n.parent.parent.id,i=fe(r,"students",t.id),s=(await e.get(i)).data();if(!s){e.update(n,vi);return}let a=(await e.get(fe(r,"lessons",t.lesson))).data();X(a?.room===t.room,"\uC785\uC2E4\xB7\uC81C\uCD9C \uB0B4\uC5ED\uC758 \uC218\uC5C5\uC744 \uD655\uC778\uD558\uC138\uC694: "+t.name);let c=t.date,u=mn(s,r,t.classroom,c);if(!t.answers.length&&(!u||u.state==="\uACB0\uC11D"||!u.state)){let p={date:c,lesson:t.classroom,branch:r,state:"\uCD9C\uC11D",arrived:Er(t.arrived)},y=u?.state;u?(delete u.auto,delete u.reason,Object.assign(u,p)):s.attendance.unshift(p),Se(s,"\uCD9C\uC11D",c+" "+t.classroom+(a.link?" \xB7 \uAD50\uC2E4 \uC778\uC99D":" \xB7 \uAC1C\uC778 \uC785\uC2E4\uBC88\uD638")+(y?" \xB7 \uACB0\uC11D\uC5D0\uC11C \uBCC0\uACBD":"")),cd(s,r,t.classroom,c)}let l={pending:!1,answers:[]};if(t.answers.length){let{score:p,wrong:y,meanings:A,next:b}=wp(t,{groups:a.bank&&JSON.parse(a.bank),key:a.key});t.scores.push(p),Object.assign(l,b),s.grades.unshift({kind:"\uB370\uC77C\uB9AC",subject:"\uC5B4\uD718",date:c,branch:r,lesson:t.lesson,title:t.classroom+" \uC5B4\uD718 \uB370\uC77C\uB9AC",attempt:t.scores.length,score:p,maximum:100,origin:"\uC790\uB3D9 \uCC44\uC810",submitted:Er(t.submitted),wrong:y,meanings:A}),Se(s,"\uB370\uC77C\uB9AC",c+" "+t.scores.length+"\uCC28 "+p+"\uC810")}e.set(i,s),e.update(n,{...l,scores:t.scores,canSubmit:Ip(t.questions,t.scores,t.cutoff)})})}var Dy=[],xy=n=>{Dy.push(n)};function m0(n,e){let t=new Map([...xe].filter(([,i])=>i.branch===n)),r=new Set;for(let i of new Set([...e.keys(),...t.keys()])){let s=e.get(i),a=t.get(i);if(["status","classroom","name","tail"].some(c=>(s?.[c]||"")!==(a?.[c]||"")))for(let c of[s,a])c?.status==="\uB4F1\uB85D"&&c.classroom&&r.add(c.classroom)}for(let i of r)for(let s of Dy)s(n,i)}async function g0(n){return new Promise((e,t)=>{let r=!1,i=ot(he,"academy",n,"students");za.push(Ut(i,{includeMetadataChanges:!0},a=>{if(a.metadata.fromCache||a.metadata.hasPendingWrites)return;let c=new Map([...xe].filter(([,u])=>u.branch===n));for(let u of c.keys())xe.delete(u);for(let u of a.docs)xe.set(u.id,u.data());r&&(Wa(),m0(n,c)),r=!0,e()},a=>r?vr(a):t(a)));let s=Lt(ot(he,"academy",n,"seats"),Ft("pending","==",!0));za.push(Ut(s,a=>{for(let c of a.docChanges())c.type!=="removed"&&p0(c.doc.ref).catch(vr)},vr))})}async function js(){for(;za.length;)za.pop()();_e=null,xe.clear(),await Ou(Us)}async function Oy({login:n,password:e}){await js();try{await xu(Us,n.trim().toLowerCase()+"@transfer-ops.invalid",e)}catch(t){throw Error(t.code==="auth/too-many-requests"?"\uC7A0\uC2DC \uD6C4 \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694.":"\uC544\uC774\uB514\uC640 \uC554\uD638\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.")}}async function Vy(){if(await Us.authStateReady(),!Us.currentUser)return{staff:null};try{_e=(await vt(pn(he,"academyStaff",Us.currentUser.uid))).data(),X(_e?.active,"\uB4F1\uB85D\uB41C \uACC4\uC815\uC744 \uD655\uC778\uD558\uC138\uC694.");let n=_e.branch==="\uBCF8\uBD80"?xt:[Ve(_e.branch)];return await Promise.all(n.map(g0)),{staff:{login:_e.login,branch:_e.branch},branches:n,dailyBranches:[]}}catch{throw await js(),Error("\uBD84\uC6D0 \uB4F1\uB85D\uACFC \uB124\uD2B8\uC6CC\uD06C \uC5F0\uACB0\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.")}}function My(n){return new URL("../daily/",location.href).href+"#"+_e.dailyKey+"&scope="+n}globalThis.DiaryExams=(()=>{let n=c=>c.replace(/\s/g,"").replace(/\(예정\)$/,"").replace("\uB300\uD559\uAD50","\uB300").replace("\uC5EC\uC790\uB300","\uC5EC\uB300").replace("\uD55C\uAD6D\uC678\uAD6D\uC5B4\uB300","\uD55C\uAD6D\uC678\uB300").replace("\uC11C\uC6B8\uACFC\uD559\uAE30\uC220\uB300","\uC11C\uC6B8\uACFC\uAE30\uB300").replace(/한양대(?:\(?에리카\)?|\(?ERICA\)?)/i,"\uD55C\uC591\uB300(ERICA)");function e(c,u){let l=n(c.school),p=n(u.name),y=l.split("(")[0],A=(l.match(/\((.+)\)/)?.[1]||c.campus).replace("\uCEA0\uD37C\uC2A4","").trim();if(y!==p.split("(")[0])return!1;let b=p.match(/\((.+)\)/)?.[1];return y==="\uD55C\uC591\uB300"?b===(/에리카|ERICA|안산/i.test(A)?"ERICA":"\uC11C\uC6B8"):y==="\uC0C1\uBA85\uB300"?!!A&&b===A:y==="\uD64D\uC775\uB300"&&A==="\uC138\uC885"&&u.tags.includes("\uD544\uAE30")&&u.detail.includes("\uC11C\uC6B8\uCEA0\uD37C\uC2A4")||y==="\uAC74\uAD6D\uB300"&&/글로컬|충주/.test(A)||y==="\uC5F0\uC138\uB300"&&/미래|원주/.test(A)?!1:!b||b===A||!A&&["\uC11C\uC6B8","\uC8FD\uC804"].includes(b)}let t=c=>Number(c.slice(0,2))*60+Number(c.slice(3)),r=c=>String(Math.floor(c/60)).padStart(2,"0")+":"+String(c%60).padStart(2,"0"),i=([c,u])=>r(c)+"\u2013"+r(u);function s(c,u){let l=n(c.name),p=u.department,y=c.detail,A=u.field;if(!c.tags.some(U=>["\uD544\uAE30","\uBA74\uC811","\uC2E4\uAE30"].includes(U)))return;if(!c.tags.includes("\uD544\uAE30")){if(/군위탁편입|군위탁 편입학|군위탁 면접 영상|북한이탈주민 전형만/.test(y)||/^(의학과|약학과|간호학과|체육학과|ICT디자인학부|음악학과|디자인학과|건축학부 건축학전공)( 면접|\n|$)/.test(y)&&!p.includes(y.split(/[\n ]/)[0].replace(/학[과부]$/,""))||l==="\uC138\uC885\uB300"&&y==="\uCCB4\uC721\uD559\uACFC"&&!p.includes("\uCCB4\uC721")||l==="\uC0BC\uC721\uB300"&&/^(미술|체육|음악)/.test(y)&&!p.includes(y.slice(0,2))||l==="\uD55C\uC131\uB300"&&/동양화·서양화·한국무용/.test(y)&&!/동양화|서양화|한국무용/.test(p)||l==="\uC911\uC559\uB300"&&/약학부·우선선발/.test(y)&&!p.includes("\uC57D\uD559")||l==="\uC544\uC8FC\uB300"&&/자동차특성화/.test(y)&&!/의학|간호|약학|기계/.test(p)||l==="\uC131\uADE0\uAD00\uB300"&&/학사 컴퓨터교육/.test(y)&&u.track==="\uD559\uC0AC"&&!p.includes("\uCEF4\uD4E8\uD130\uAD50\uC721")||l==="\uB355\uC131\uC5EC\uB300"&&/동·서양화/.test(y)&&!/동양화|서양화|미술/.test(p)||l==="\uACBD\uD76C\uB300"&&/의·약학/.test(y)&&!/의학|약학/.test(p)||l==="\uACBD\uD76C\uB300"&&/예술/.test(y)&&!/예술|음악|디자인|미술/.test(p))return;if(!y.startsWith("ICT\uB514\uC790\uC778\uD559\uBD80"))return null}if(l==="\uAC00\uD1A8\uB9AD\uB300"&&y.includes("\uC2E0\uD559\uACFC")&&/신학과 제외/.test(y)===p.includes("\uC2E0\uD559\uACFC")||l==="\uC138\uC885\uB300"&&y.includes("\uCC3D\uC758\uC18C\uD504\uD2B8")&&/창의소프트학부 제외/.test(y)===p.includes("\uCC3D\uC758\uC18C\uD504\uD2B8")||l==="\uB2E8\uAD6D\uB300(\uC8FD\uC804)"&&/^(인문|자연)/.test(y)&&["\uC778\uBB38","\uC790\uC5F0"].includes(A)&&!y.startsWith(A)&&!/체육교육/.test(p))return;if(/예정|미실시 가능/.test(c.name+y))return null;if(l==="\uC131\uADE0\uAD00\uB300"&&["\uC778\uBB38","\uC790\uC5F0"].includes(A)){let U=y.match(/인문\s*(\d\d:\d\d)\s*·\s*자연\s*(\d\d:\d\d)\s*·\s*각\s*(\d+)분/);if(U){let C=t(U[A==="\uC778\uBB38"?1:2]);return[C,C+Number(U[3])]}}let b=y.split(`
`).filter(U=>!/^.*(?:입실|서류|제출|출력|도착|공지)/.test(U.split(/\d\d:\d\d/)[0])&&!/도착 마감|제출 시작|수험표 출력/.test(U));if(l==="\uC11C\uAC15\uB300"&&b.some(U=>U.includes("\uD559\uC0AC")))b=b.filter(U=>U.includes(A)&&U.includes(u.track));else if(b.some(U=>U.startsWith("\uC778\uBB38"))&&b.some(U=>U.startsWith("\uC790\uC5F0"))){let U=l==="\uD55C\uC591\uB300(\uC11C\uC6B8)"&&/간호.*야/.test(p)?"\uC778\uBB38":A;b=b.filter(C=>C.startsWith(U))}let k=b.flatMap(U=>[...U.matchAll(/([01]\d:\d\d|2[0-3]:\d\d)\s*[~–-]\s*([01]\d:\d\d|2[0-3]:\d\d)/g)]);if(k.length!==1||/이내|선택|약학전공 제외/.test(y))return null;let[,P,O]=k[0];return t(P)<t(O)?[t(P),t(O)]:null}function a(c,u){let l=u.map(k=>{let[P,O,U,C,N]=k.split("|");return{school:P,campus:O,department:U,field:C,track:N}}),p=new Set,y=[],A=new Map,b=new Map;for(let k of c){let P=l.filter(N=>e(N,k));if(!P.length)continue;let O=[];for(let N of P){p.add(N);let D=s(k,N);D!==void 0&&O.push({range:D,row:N})}if(k.tags.some(N=>["\uD544\uAE30","\uC2E4\uAE30","\uBA74\uC811"].includes(N))&&!O.length&&k.tags.every(N=>["\uD544\uAE30","\uC2E4\uAE30","\uBA74\uC811"].includes(N)))continue;let C={...k,applications:P,tests:O};y.push(C),O.length&&(A.has(k.date)||A.set(k.date,[]),A.get(k.date).push(C))}for(let[k,P]of A){let O=0,U=new Set,C=new Set;for(let[N,D]of P.entries())for(let V of P.slice(N+1))if(D.name!==V.name){U.add(D.name),U.add(V.name);for(let v of D.tests)for(let g of V.tests){let f=v.range,d=g.range,_=2;if(f&&d){let w=Math.max(f[0],d[0]),I=Math.min(f[1],d[1]);_=w<I?3:1,_===3&&C.add(D.name+" \xB7 "+V.name+" "+i([w,I]))}O=Math.max(O,_);for(let w of[D,V])w.level=Math.max(w.level||0,_)}}O&&b.set(k,{level:O,names:[...U],overlaps:[...C]})}return{items:y,warnings:b,missing:l.filter(k=>!p.has(k)),rows:l}}return{plan:a,span:i}})();var Ei="2027",Ha={directory:"diaryDirectory"+Ei,shares:"diaryShares"+Ei,views:"diaryViews"+Ei},Ly=()=>new Date(Ei+"-04-01T00:00:00Z");var Fy=new TextEncoder,y0=n=>Array.from(new Uint8Array(n),e=>e.toString(16).padStart(2,"0")).join(""),Uy=async n=>y0(await crypto.subtle.digest("SHA-256",Fy.encode(n)));async function By(n){let{choices:e,token:t,calendar:r}=n,{events:i,basis:s}=JSON.parse(r),{items:a,warnings:c,missing:u}=globalThis.DiaryExams.plan(i,e),l=a.map(({date:O,name:U,tags:C,detail:N,tests:D,level:V})=>({date:O,name:U,tags:C,detail:N,level:V,times:[...new Set(D.filter(v=>v.range).map(v=>globalThis.DiaryExams.span(v.range)))]})),p=Fy.encode(JSON.stringify({events:l,warnings:[...c],basis:s,missing:[...new Set(u.map(O=>O.school))]})),y=crypto.getRandomValues(new Uint8Array(12)),A=await crypto.subtle.importKey("raw",Uint8Array.from(t.match(/../g),O=>parseInt(O,16)),"AES-GCM",!1,["encrypt"]),b=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:y},A,p)),k=new Uint8Array(12+b.length);k.set(y),k.set(b,12);let P="";for(let O=0;O<k.length;O+=8192)P+=String.fromCharCode(...k.subarray(O,O+8192));return{body:btoa(P),until:Ly()}}var Qa;function qy(){return X(_e,"\uBD84\uC6D0 \uB85C\uADF8\uC778 \uD6C4 \uC774\uC6A9\uD574 \uC8FC\uC138\uC694."),Qa||(Qa=Promise.all((_e.branch==="\uBCF8\uBD80"?["\uAC15\uB0A8","\uBD80\uD3C9","\uC2E0\uCD0C","\uB178\uC6D0","\uC678\uBD80\uC0DD","\uC2DC\uC5F0"]:[_e.branch,"\uC2DC\uC5F0"]).map(async n=>{let e=await vt(pn(he,Ha.directory,n));return X(e.exists(),"\uC9C0\uC6D0 \uBA85\uB2E8\uC774 \uC544\uC9C1 \uC900\uBE44\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4."),Object.entries(e.data().members).map(([t,r])=>({id:t,...r,branch:n}))})).then(n=>n.flat().sort((e,t)=>e.name.localeCompare(t.name,"ko"))).catch(n=>{throw Qa=null,n})),Qa}var ld=n=>Lt(ot(he,"cycles",Ei,"students",n,"applications"),Ft("confirmed","==",!0)),hd=n=>[...new Set(n.docs.map(e=>{let t=e.data();return[t.school,t.campus,t.department,t.field,t.track].join("|")}))];function _0(n,e,t){return X(_e&&/^[a-f0-9]{64}$/.test(n),"\uD559\uC0DD\uC744 \uB2E4\uC2DC \uC120\uD0DD\uD574 \uC8FC\uC138\uC694."),Ut(ld(n),{includeMetadataChanges:!0},r=>{!r.metadata.hasPendingWrites&&!r.metadata.fromCache&&e(hd(r))},t)}async function w0(n,e){X(_e&&n.every(r=>/^[a-f0-9]{64}$/.test(r)),"\uD559\uC0DD\uC744 \uB2E4\uC2DC \uC120\uD0DD\uD574 \uC8FC\uC138\uC694.");let t={};for(let r=0;r<n.length;r+=10)await Promise.all(n.slice(r,r+10).map(async i=>{t[i]=hd(await dt(ld(i)))})),e?.(Math.min(r+10,n.length),n.length);return t}async function I0(n,e,t){X((await qy()).some(s=>s.id===n),"\uB2F4\uB2F9 \uD559\uC0DD\uC744 \uD655\uC778\uD558\uC138\uC694.");let r=pn(he,Ha.shares,n),i=async s=>pn(he,Ha.views,await Uy(s));return ve(he,async s=>{let a=(await s.get(r)).data();if(e==="revoke"){a&&(s.delete(await i(a.token)),s.delete(r));return}let c=hd(await dt(ld(n)));X(c.length,"\uC9C0\uC6D0 \uD655\uC815 \uD6C4 \uBC1C\uAE09\uD558\uC138\uC694.");let u=a?.token||Je(32),l={token:u,choices:c,calendar:JSON.stringify(t)};return s.set(r,l),s.set(await i(u),await By(l)),new URL("../schedule/#"+u,location.href).href})}var Ja={roster:qy,watch:_0,share:I0,choices:w0};var ew=Tn(Wi());var d_=Tn(Gy());var pd=3e4,md=12e4,Xa=new Map;function v0(n,e,t){let r=Xa.get(n);(!r||r.nonce!==e)&&Xa.set(n,{nonce:e,fresh:t,at:Date.now()})}var br=n=>fe(n,"kiosk","config"),Un=(n,e)=>fe(n,"kiosk",e),dd=(n,e)=>fe(n,"kiosk","pair-"+e),bi=n=>/^[0-9a-f]{32}$/.test(n||""),fd=()=>({date:"",code:"",nonce:Je(8),prev:"",prev2:""});function E0(n){let e;do e=String(1e5+parseInt(Je(4),16)%9e5);while(e===n);return e}var Ti=new Map;async function Bn(n,{fresh:e=!1}={}){Ve(n);let t=Ti.get(n);if(!e&&t&&Date.now()-t.at<6e4)return t.value;let r;try{r=(await vt(br(n))).data()||{enabled:!1}}catch(i){if(i.code!=="permission-denied")throw i;r={enabled:!1,unavailable:!0}}return Ti.set(n,{value:r,at:Date.now()}),r}async function Wy(n){let e=await Bn(n);return e.unavailable?{enabled:!1,unavailable:!0}:{enabled:!!e.enabled}}async function Hy(n,e){Ve(n),X(_e.branch===n,"\uC18C\uC18D \uBD84\uC6D0\uC5D0\uC11C \uC124\uC815\uD558\uC138\uC694.");let t=await ve(he,async r=>{let i=(await r.get(br(n))).data()||{},s=bi(i.tablet)?i.tablet:Je(16);s!==i.tablet&&r.set(Un(n,s),{...fd(),rotated:Nt()});let a={enabled:!!e,tablet:s,by:_e.login,at:Ne.now()};return r.set(br(n),a),a});return Ti.set(n,{value:t,at:Date.now()}),{enabled:t.enabled}}async function Qy(n){return(await Bn(n,{fresh:!0})).enabled?ve(he,async e=>{let t=(await e.get(br(n))).data()||{};if(!t.enabled)return null;let r=!bi(t.tablet),i=r?Je(16):t.tablet,s=Un(n,i),a=r?null:(await e.get(s)).data();if(a?.date===Ce()&&a.code)return a.code;let c=E0(a?.code);return e.set(s,{date:Ce(),code:c,nonce:Je(8),prev:"",prev2:"",rotated:Nt()}),r&&(e.set(br(n),{...t,tablet:i}),Ti.delete(n)),c}):null}async function Jy(n,{renew:e=!1}={}){Ve(n),X(_e.branch===n,"\uC18C\uC18D \uBD84\uC6D0 \uACC4\uC815\uC73C\uB85C \uC5F0\uACB0\uD558\uC138\uC694.");let t=await ve(he,async i=>{let s=(await i.get(br(n))).data();X(s?.enabled,"\uBA3C\uC800 \uC785\uAD6C \uD0DC\uBE14\uB9BF \uC0AC\uC6A9\uC744 \uCF1C\uC138\uC694.");let a=bi(s.tablet),c=a?(await i.get(Un(n,s.tablet))).data():null;if(a&&!e)return c||i.set(Un(n,s.tablet),{...fd(),rotated:Nt()}),s.tablet;let u=Je(16);return i.set(Un(n,u),{...c||fd(),rotated:Nt()}),i.set(br(n),{...s,tablet:u,by:_e.login,at:Ne.now()}),c&&i.delete(Un(n,s.tablet)),u});Ti.delete(n);let r=Je(16);return await Ty(dd(n,r),{tablet:t,created:Nt()}),T0(n,r).catch(()=>{}),{token:r,ms:md}}async function T0(n,e){let t=(await dt(ot(he,"academy",n,"kiosk"))).docs,r=Date.now()-6e5;await Promise.all(t.filter(i=>i.id.startsWith("pair-")&&i.id!=="pair-"+e&&(i.data().created?.toMillis?.()??0)<r).map(i=>id(i.ref)))}async function Yy(n,e){X(xt.includes(n)&&/^[0-9a-f]{32}$/.test(e||""),"\uC5F0\uACB0 QR\uC744 \uB2E4\uC2DC \uC2A4\uCE94\uD558\uC138\uC694.");let t;try{t=(await vt(dd(n,e))).data()}catch(r){throw r.code==="permission-denied"?Error("\uC5F0\uACB0 QR \uC2DC\uAC04\uC774 \uC9C0\uB0AC\uAC70\uB098 \uC774\uBBF8 \uC0AC\uC6A9\uD55C QR\uC785\uB2C8\uB2E4. \uAD50\uC9C1\uC6D0 \uD654\uBA74\uC5D0\uC11C \uC0C8 \uC5F0\uACB0 QR\uC744 \uB744\uC6CC \uB2E4\uC2DC \uC2A4\uCE94\uD558\uC138\uC694."):r}return X(bi(t?.tablet),"\uC5F0\uACB0 QR\uC744 \uB2E4\uC2DC \uC2A4\uCE94\uD558\uC138\uC694."),await id(dd(n,e)).catch(()=>{}),t.tablet}function Xy(n,e,t=vr,r=null){r||X(_e&&(_e.branch===n||_e.branch==="\uBCF8\uBD80"),"\uB2F4\uB2F9 \uBD84\uC6D0\uC744 \uD655\uC778\uD558\uC138\uC694.");let i=null,s="",a,c="",u=!1,l=()=>{let b=Ce(),k=a===null?{date:b,missing:!0}:a?.date===b&&a.code?{date:b,code:a.code,nonce:a.nonce}:{date:b},P=[k.date,k.code,k.nonce,k.missing].join("|");P!==c&&(c=P,e(k))},p=b=>{if(u||b===s)return;i?.(),s=b,a=void 0;let k=!0;i=Ut(Un(n,b),{includeMetadataChanges:!0},P=>{P.metadata.fromCache||(a=P.data()||null,a?.nonce&&v0(n,a.nonce,!k),k=!1,l(),!a&&!r&&(Ti.delete(n),y()))},P=>{i=null,s="",t(P)})},y=async()=>{if(r)return p(r);try{let b=await Bn(n);bi(b.tablet)&&p(b.tablet)}catch(b){t(b)}};y();let A=setInterval(()=>{l(),r||y()},6e4);return()=>{u=!0,i?.(),clearInterval(A)}}var Ya=new Map;async function Zy(n,e=null){let t=n+"|"+(e||""),r=Ya.get(t);if(r&&Date.now()-r.at<2e4)return;let i={at:Date.now()};Ya.set(t,i);try{if(e)return void await Ky(n,e);Ve(n);for(let s of[!1,!0]){let a=(await Bn(n,{fresh:s})).tablet;if(!bi(a)||await Ky(n,a)!=="missing")return}}finally{Ya.get(t)===i&&Ya.delete(t)}}async function Ky(n,e){let t=Un(n,e),r=null,i=!1;try{await ve(he,async s=>{r=null,i=!1;let a=(await s.get(t)).data();if(!a){i=!0;return}if(a.date!==Ce())return;let c=Xa.get(n);c&&c.fresh&&c.nonce===a.nonce&&Date.now()-c.at<pd-5e3||(r=Je(8),s.update(t,{nonce:r,prev:a.nonce,prev2:a.prev||"",rotated:Nt()}))})}catch(s){if(s.code!=="permission-denied")throw s;return await vt(t),"raced"}return r&&Xa.set(n,{nonce:r,fresh:!0,at:Date.now()}),i?"missing":r?"rotated":"skipped"}var A0=14,e_=async(n,e,t)=>fe(n,"lessons",await tt(e+"|"+t)),Ar=(n,e)=>e.kiosk?{...e,link:Ga(n)}:e,Xt=n=>!!(n?.bank||n?.key?.length);async function t_(n,e,t){for(let r=0;r<n.length;r+=e)await t(n.slice(r,r+e))}var zs=null;async function yd(n){let e=fe(Ve(n),"plans","clock"),t=()=>$a(new Date(zs.ms+performance.now()-zs.at));return zs&&performance.now()-zs.at<6e5&&t()===Ce()||(await ve(he,async r=>{r.set(e,{at:Nt()})}),zs={ms:(await Dt(e)).at.toMillis(),at:performance.now()}),t()}async function qn(n){let e=await yd(n);X(e===Ce(),"\uC774 PC\uC758 \uB0A0\uC9DC("+Ce()+")\uAC00 \uC2E4\uC81C \uB0A0\uC9DC("+e+")\uC640 \uB2E4\uB985\uB2C8\uB2E4. PC \uC2DC\uACC4\uB97C \uB9DE\uCD98 \uB4A4 \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694.")}var S0=["questions","scores","arrived","submitted","review"],R0=n=>Object.fromEntries(S0.filter(e=>n[e]!==void 0).map(e=>[e,n[e]]));function k0(n,e,t){let r=mn(n,n.branch,e.classroom,e.date),i=r?.arrived&&["\uCD9C\uC11D","\uC9C0\uAC01","\uBCF4\uAC15"].includes(r.state),s=n.grades.filter(a=>a.lesson===t&&a.origin==="\uC790\uB3D9 \uCC44\uC810").sort((a,c)=>a.attempt-c.attempt).map(a=>a.score);return i||s.length?{scores:s,arrived:i?Ne.fromMillis(Date.parse(r.arrived+"+09:00")):null}:null}function _d(n,e,t,{mine:r,old:i,groups:s=[],previous:a=[]}={}){let c=r?.id===n.id?r:null,u={...i?.kept||{},...c?.kept||{}};c&&c.lesson!==t&&(u[c.lesson]=R0(c));let l=c?.lesson===t?c:u[t]||i||k0(n,e,t);delete u[t];let p=l?.scores||[],y=e.key?.length?e.questions:l?.questions?.length?l.questions:Lr(s,a);return{id:n.id,name:n.name,room:e.room,classroom:e.classroom,date:e.date,lesson:t,cutoff:e.cutoff,link:e.link||"",questions:y,scores:p,arrived:l?.arrived||null,submitted:l?.submitted||null,pending:!1,answers:[],...l?.review?{review:l.review}:{},...Object.keys(u).length?{kept:u}:{},canSubmit:!!y.length&&(p.at(-1)??-1)<e.cutoff}}var Za=(n,e)=>!!n&&n.id!==e.id&&!!n.room,ec=n=>n+" \uD559\uC0DD\uC758 \uC785\uC2E4\xB7\uB2F5\uC548\uC744 \uCC98\uB9AC\uD558\uB294 \uC911\uC785\uB2C8\uB2E4. \uC7A0\uC2DC \uB4A4 \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694.";async function $s(n,e){let t=new Map;for(let i of e){let s=i.branch+"|"+i.classroom;i.classroom&&!t.has(s)&&t.set(s,{ref:await e_(i.branch,i.classroom,Ce())})}await Promise.all([...t.values()].map(async i=>{i.data=(await n.get(i.ref)).data()}));let r=(await Promise.all(e.map(async i=>{let s=t.get(i.branch+"|"+i.classroom);if(!s?.data)return null;let a=s.data.seatIds?s.data.seatIds[i.id]:await Ot(Ar(i.branch,s.data),i.pin);if(!a)return null;let c=fe(i.branch,"seats",a),u=(await n.get(c)).data();return!u||u.id!==i.id||u.lesson!==s.ref.id?null:(X(!u.pending,ec(i.name)),s.data.opened?{l:s,ref:c,id:i.id}:null)}))).filter(Boolean);return()=>{for(let{l:i,ref:s,id:a}of r)n.update(s,{room:"",canSubmit:!1}),i.data.seatIds&&n.update(i.ref,{["seatIds."+a]:Ir(),byName:Sy(a)})}}function n_(n,e,t,r){let i=[...r.values()].filter(a=>a?.branch===n&&a.status==="\uB4F1\uB85D"),s=i.filter(a=>a.classroom===e);return{students:s,creds:qs(s,i,t.kiosk)}}async function tc(n,e,t,r=xe){let{students:i,creds:s}=n_(n,e,t,r),a=Ar(n,t),c=new Set(i.map(l=>l.id));return[...(await Promise.all(i.map(async l=>t.seatIds[l.id]===await Ot(a,s.get(l.id))?null:l.id))).filter(Boolean),...Object.keys(t.seatIds).filter(l=>!c.has(l))]}async function jn(n,e,t=[],r=!1){let i=new Map([...xe].concat(t.map(l=>[l.id,l]))),s=await e_(Ve(n),e,Ce()),a={added:[],changed:[]},c=await Dt(s);if(!c?.opened||!c.seatIds)return a;let u=new Set(await tc(n,e,c,i));if(r){let l=await dt(Lt(ot(he,"academy",n,"seats"),Ft("lesson","==",s.id))).catch(y=>{if(y.code!=="unavailable")throw y;return null}),p=new Map(l?.docs.map(y=>[y.id,y.data()]));if(l)for(let[y,A]of Object.entries(c.seatIds)){let b=p.get(A);(b?.id!==y||b.room!==c.room)&&u.add(y)}}return u.size?ve(he,async l=>{let p=(await l.get(s)).data(),y=[],A=[];if(!p?.opened||!p.seatIds)return{added:y,changed:A};let b=new Map(i);for(let f of await Promise.all([...u].map(d=>l.get(fe(n,"students",d)))))b.set(f.id,f.data());let{students:k,creds:P}=n_(n,e,p,b),O=new Set(k.map(f=>f.id)),U=Ar(n,p),C=async f=>(await l.get(fe(n,"seats",f))).data(),N=(await Promise.all([...u].map(async f=>{let d=b.get(f),_=p.seatIds[f],w=_&&await C(_),I=w?.id===f&&w.lesson===s.id?w:null,E=!!I&&I.room===p.room;if(!d)return _?{leave:f,blank:w?.id===f?_:""}:null;if(!O.has(f))return _&&!I?.pending?{leave:f,shut:E?_:""}:null;if(E&&(I.arrived||I.pending))return{p:d,keep:_,old:I};let $=P.get(f),z=await Ot(U,$);if(_===z&&E)return null;let ne=_===z?w:await C(z);if(Za(ne,d)&&$!==d.pin){if($=d.pin,z=await Ot(U,$),_===z&&E)return null;ne=_===z?w:await C(z)}return X(!Za(ne,d),d.name+" \uD559\uC0DD\uC758 \uC624\uB298 \uC790\uB9AC\uB97C \uB9CC\uB4E4\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uCD9C\uC11D\uBD80\uC5D0\uC11C \uC218\uC5C5\uC744 \uB9C8\uAC10\uD558\uACE0 \uB2E4\uC2DC \uC5EC\uC138\uC694."),X(!I?.pending&&!(ne?.id===f&&ne.pending),ec(d.name)),{p:d,have:_,want:z,old:I,mine:ne,byName:$.startsWith("n:")}}))).filter(Boolean),D={},V=p.bank?JSON.parse(p.bank):[],v=new Set(p.byName||[]),g=[];for(let{leave:f,shut:d,blank:_,p:w,keep:I,have:E,want:$,old:z,mine:ne,byName:Z}of N){if(f){D["seatIds."+f]=Ir(),v.delete(f),_?l.update(fe(n,"seats",_),vi):d&&l.update(fe(n,"seats",d),{room:"",canSubmit:!1});continue}if(I){z.name!==w.name&&l.update(fe(n,"seats",I),{name:w.name});continue}let oe=_d(w,p,s.id,{mine:ne,old:z,groups:V,previous:g});g=oe.questions,l.set(fe(n,"seats",$),oe),z&&E!==$&&l.update(fe(n,"seats",E),{room:"",canSubmit:!1}),D["seatIds."+w.id]=$,(E?A:y).push(w.name),Z?v.add(w.id):v.delete(w.id)}return Object.keys(D).length&&l.update(s,{...D,byName:[...v]}),{added:y,changed:A}}):a}async function Sr(n,e,t=[],r=[]){let i={added:[],changed:[],failed:[]},s=new Set(e);for(let a of new Set([...s,...r]))if(a)try{let c=await jn(n,a,t,s.has(a));s.has(a)&&(i.added.push(...c.added),i.changed.push(...c.changed))}catch(c){s.has(a)&&i.failed.push(a+" \xB7 "+c.message)}return i}var gd=new Map;xy((n,e)=>{if(_e?.branch===n){let t=n+"|"+e;clearTimeout(gd.get(t)),gd.set(t,setTimeout(()=>{gd.delete(t),jn(n,e).catch(()=>{})},1500+Math.random()*1e3))}});async function r_(n){let e=await dt(Lt(ot(he,"academy",Ve(n),"lessons"),Ft("date","==",Ce())));for(let t of e.docs){let r=t.data();r.opened&&r.seatIds&&(await tc(n,r.classroom,r)).length&&await jn(n,r.classroom).catch(()=>{})}}var P0=(n,e,t,r)=>n.classroom===e?Tr(n)<t||!r&&Tr(n)===t:!!n.past?.some(i=>i.classroom===e&&i.since<t&&t<i.on);function i_(n,e,{classroom:t,date:r},i){let s=fe(n,"students",e);return ve(he,async a=>{let c=(await a.get(s)).data();if(c?.status!=="\uB4F1\uB85D"||!P0(c,t,r,i)||Ka(c,n,t,r))return null;let u=mn(c,n,t,r);return(i?u:u?.state)?null:(u?u.state="\uACB0\uC11D":c.attendance.unshift({date:r,lesson:t,branch:n,state:"\uACB0\uC11D",...i?{auto:!0}:{}}),Se(c,"\uACB0\uC11D",r+" "+t+(i?" \xB7 \uBBF8\uC785\uC2E4 \uC790\uB3D9 \uAE30\uB85D":" \xB7 \uCD9C\uACB0 \uC5C6\uB294 \uD559\uC0DD \uC77C\uAD04 \uAE30\uB85D")),a.set(s,c),c)}).then(a=>a?(xe.set(a.id,a),a.name):null)}async function s_(n,e){let t=fe(n,"lessons",e),r=await Dt(t),i=Object.keys(r?.seatIds||{}),s={absent:[],waiting:0};if(!r||r.opened)return s;if(i.length){let a=new Map((await dt(Lt(ot(he,"academy",n,"seats"),Ft("lesson","==",e)))).docs.map(l=>[l.id,l.data()])),c=i.filter(l=>a.get(r.seatIds[l])?.arrived),u=i.filter(l=>!c.includes(l));c.length&&u.length&&(Xt(r)||c.length>=3&&c.length*2>=i.length?await t_(u,5,async l=>{s.absent.push(...(await Promise.all(l.map(p=>i_(n,p,r,!0)))).filter(Boolean))}):s.waiting=u.length)}return r.tally&&await ve(he,async a=>{let c=(await a.get(t)).data();c?.room===r.room&&!c.opened&&a.update(t,{tally:!1})}),s}async function o_(n,e,t){return s_(Ve(n),await tt(e+"|"+t))}async function a_(n){await qn(Ve(n));let e=ot(he,"academy",n,"lessons"),t=new Map;for(let s of["opened","tally"])for(let a of(await dt(Lt(e,Ft(s,"==",!0)))).docs)a.data().date<Ce()&&t.set(a.id,a);let r=$a(new Date(Date.now()-A0*864e5)),i=[];for(let s of[...t.values()].sort((a,c)=>a.data().date.localeCompare(c.data().date))){let{date:a,classroom:c,room:u}=s.data();await ve(he,async p=>{let y=(await p.get(s.ref)).data();y?.opened&&y.room===u?p.update(s.ref,{opened:!1,tally:!!y.seatIds&&a>=r}):y?.tally&&a<r&&p.update(s.ref,{tally:!1})});let l=a>=r?await s_(n,s.id):{absent:[]};l.absent.length&&i.push({date:a,classroom:c,names:l.absent})}return i}async function c_({branch:n,classroom:e,date:t}){Ve(n),X(e&&/^20\d\d-\d\d-\d\d$/.test(t)&&t<=Ce(),"\uC218\uAC15\uBC18\uACFC \uB0A0\uC9DC\uB97C \uD655\uC778\uD558\uC138\uC694.");let r=[];return await t_(ft(n,e),5,async i=>{r.push(...(await Promise.all(i.map(s=>mn(s,n,e,t)?.state?null:i_(n,s.id,{date:t,classroom:e},!1)))).filter(Boolean))}),{absent:r,waiting:0}}var Bt="",u_=null,wd=null,gn=null,Gs=null,Id=null,vd=[];function f_(n){let e=(0,d_.default)(0,"M");return e.addData(n),e.make(),e.createDataURL(5,20)}var Td=n=>n.book+" \xB7 "+n.unit+" "+n.start+"~"+n.end;async function l_(n,e,t,r){let i=!!r,s=i?!!r.kiosk:(await Bn(n)).enabled,a=qs(e,t,s),c=i&&Array.isArray(r.byName)?new Set(r.byName):null;return u=>{let l=!!a.get(u.id)?.startsWith("n:"),p=Bs(u.tail);return{entry:(c?c.has(u.id):l)?"name":"pin",tail:p,dup:p&&!l}}}function C0(n){let e;do e=String(1e5+parseInt(Je(4),16)%9e5);while(e===n);return e}function Ed(n,e){X(n?.format==="eduwill.daily.v1"&&n.groups.includes(e)&&Array.isArray(n.tests),"\uB370\uC77C\uB9AC \uCD9C\uC81C \uD30C\uC77C\uC744 \uD655\uC778\uD558\uC138\uC694.");let t=n.tests.filter(r=>r.group===e);return X(t.length&&t.every(r=>r.day>=n.first&&r.day<=n.last&&r.words.length>0&&r.words.length<=30&&r.words.every(i=>i.length===2&&i.every(s=>typeof s=="string"&&s.trim()))),"\uC2DC\uD5D8\uC9C0\uC758 \uBC18\uACFC \uBB38\uD56D\uC744 \uD655\uC778\uD558\uC138\uC694."),t}function N0(n,e){if(Bt===n.path)return wd.promise;u_?.(),wd?.resolve(),Bt=n.path,vd=[],Gs=null,gn=null,Id=null;let t=[],r=wd={},i=2;return r.promise=new Promise((s,a)=>{r.resolve=s;let c=(u,l)=>{let p=!1;t.push(Ut(u,{includeMetadataChanges:!0},y=>{y.metadata.fromCache||y.metadata.hasPendingWrites||Bt!==n.path||(l(y.data()),p?Wa():(p=!0,--i||s()))},y=>{p?vr(y):(Bt===n.path&&(Bt=""),a(y))}))};c(n,u=>gn=u),c(e,u=>Gs=u?JSON.parse(u.tests):null)}),u_=()=>t.forEach(s=>s()),r.promise}async function nc(n,e){let t=Date.now()+2e3;for(;Bt===n.path&&!e(gn)&&Date.now()<t;)await new Promise(i=>setTimeout(i,50));if(Bt!==n.path||e(gn))return;let r=await Dt(n);Bt===n.path&&!e(gn)&&(gn=r)}var h_=new Map;async function D0(n,e,t,r){let i=h_.get(t)||{at:0,deep:0,ids:""},s=Date.now(),a=(await tc(n,e,r)).sort().join(),c=s-i.deep>3e5;!c&&(!a||s-i.at<(a===i.ids?3e5:1e4))||(h_.set(t,{at:s,deep:c?s:i.deep,ids:a}),setTimeout(()=>jn(n,e,[],c).catch(()=>{}),3e3))}var rc=async(n,e,t)=>fe(n,"lessons",await tt(e+"|"+t)),p_=async(n,e)=>(await tt("class-v2|"+n+"|"+e)).slice(0,40),m_=n=>X(Number.isInteger(n)&&n>=1&&n<=100,"\uD1B5\uACFC \uAE30\uC900\uC744 \uD655\uC778\uD558\uC138\uC694."),ic="\uB2E4\uB978 PC\uC5D0\uC11C \uC218\uC5C5 \uC0C1\uD0DC\uAC00 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4.";async function g_({branch:n,classroom:e,date:t,sections:r,fixed:i,batch:s,cutoff:a}){await qn(n);let c=await rc(n,e,t),u=Je(20),l=await Dt(c);X(ft(n,e).length,"\uB4F1\uB85D\uC0DD\uACFC \uC218\uC5C5\uC744 \uD655\uC778\uD558\uC138\uC694.");let p=await Qy(n),y=await p_(n,e),A=Xt(l)?[]:await nu(r,i?null:s,_e.dailyKey);return await ve(he,async b=>{let k=(await b.get(c)).data();if(k?.room===u&&k.opened)return;X(!k?.opened,ic);let P={opened:!0,tally:!0,until:Ne.fromMillis(new Date(t+"T00:00:00+09:00").getTime()+864e5),classroom:e,date:t,room:u,cutoff:Xt(k)?k.cutoff:a,ranges:Xt(k)?k.ranges:r.map(Td),link:y,code:p||C0(k?.code)};m_(P.cutoff),p&&(P.kiosk=!0),k?.key?.length?Object.assign(P,{questions:k.questions,key:k.key}):(k?.bank||A.length)&&(P.bank=k?.bank||JSON.stringify(A));let O=ft(n,e),U=Ar(n,P),C=qs(O,ft(n),P.kiosk),N=async d=>(await b.get(fe(n,"seats",d))).data(),D=(await Promise.all(O.map(async d=>{let _=C.get(d.id),w=await Ot(U,_),I=k&&(k.seatIds?k.seatIds[d.id]:await Ot(Ar(n,k),d.pin)),E=I?await N(I):null,$=I===w?E:P.kiosk?await N(w):null;if(Za($,d)&&_!==d.pin&&(_=d.pin,w=await Ot(U,_),$=await N(w)),X(!E?.pending&&!($?.id===d.id&&$.pending),ec(d.name)),$?.id===d.id&&$.lesson!==c.id){let z=(await b.get(fe(n,"students",d.id))).data();if(z?.status!=="\uB4F1\uB85D"||z.classroom!==e)return null}return{p:d,cred:_,want:w,mine:$,old:E?.lesson===c.id?E:null}}))).filter(Boolean);X(D.length,"\uB4F1\uB85D\uC0DD\uACFC \uC218\uC5C5\uC744 \uD655\uC778\uD558\uC138\uC694.");let V=P.bank?JSON.parse(P.bank):[],v={},g=[],f=[];for(let{p:d,cred:_,want:w,mine:I,old:E}of D){let $=_d(d,P,c.id,{mine:I,old:E,groups:V,previous:f});f=$.questions,v[d.id]=w,_.startsWith("n:")&&g.push(d.id),b.set(fe(n,"seats",w),$)}b.set(c,{...P,seatIds:v,byName:g})}),await jn(n,e).catch(()=>{}),u}async function x0({branch:n,classroom:e,date:t,room:r,sections:i,fixed:s,batch:a,cutoff:c}){m_(c);let u=await rc(n,e,t),l=await nu(i,s?null:a,_e.dailyKey),p=JSON.stringify(l);X(l.length,"\uC2DC\uD5D8\uC9C0 \uC5F0\uACB0 \uC0C1\uD0DC\uB97C \uD655\uC778\uD558\uC138\uC694."),await ve(he,async y=>{let A=(await y.get(u)).data();if(A?.room===r&&A.opened&&A.bank===p&&A.cutoff===c)return;X(A?.opened&&A.room===r&&!Xt(A),ic);let b=A.seatIds||Object.fromEntries(await Promise.all(ft(n,e).map(async O=>[O.id,await Ot(Ar(n,A),O.pin)]))),k=await Promise.all(Object.entries(b).map(async([O,U])=>{let C=fe(n,"seats",U);return{id:O,at:C,seat:(await y.get(C)).data()}})),P=[];for(let{id:O,at:U,seat:C}of k){if(C?.id!==O||C.lesson!==u.id)continue;let N=Lr(l,P);P=N,y.update(U,{questions:N,cutoff:c,canSubmit:!!N.length&&(C.scores.at(-1)??-1)<c})}y.update(u,{bank:p,cutoff:c,ranges:i.map(Td),...A.seatIds?{}:{seatIds:b,byName:[]}})}),await jn(n,e).catch(()=>{})}async function O0({branch:n,classroom:e,date:t,room:r}){let i=await rc(n,e,t);await ve(he,async s=>{let a=(await s.get(i)).data();a?.room===r&&!a.opened||(X(a?.opened&&a.room===r,ic),s.update(i,{opened:!1,tally:!!a.seatIds}))})}async function y_({branch:n,classroom:e,plan:t,batch:r}){Ve(n);let i=Ce(),s=await rc(n,e,i),a=async()=>{let p=await Dt(s);return p?.opened&&await jn(n,e).catch(()=>{}),p?{skipped:!0,manual:!!p.opened&&!p.kiosk}:null},c=await a();if(c)return c;let u=await Dt(fe(n,"plans",s.id)),l=[];try{t?.branch===n&&(l=Ed(t,e).filter(p=>p.day===i))}catch{}try{await g_({branch:n,classroom:e,date:i,sections:u?JSON.parse(u.tests):l,fixed:!!u,batch:r,cutoff:80})}catch(p){let y=p.message===ic&&await a();if(y)return y;throw p}return{opened:!0}}async function bd(n,e){let{classroom:t,date:r}=e,i=Ve(e.branch),s=ft(i);if(n==="rooms")return[...new Set(s.map(b=>b.classroom))].sort();let a=s.filter(b=>b.classroom===t);X(t&&r,"\uC218\uAC15\uBC18\uACFC \uB0A0\uC9DC\uB97C \uC120\uD0DD\uD558\uC138\uC694.");let c=await tt(t+"|"+r),u=fe(i,"lessons",c),l=fe(i,"plans",c);if(n==="sync"){X(e.group===t&&e.plan.branch===i,"\uBD84\uC6D0\uACFC \uBC18\uC774 \uC77C\uCE58\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.");let b=Ed(e.plan,t);return Bt!==u.path?{state:"current"}:(vd=b.filter(k=>k.day===r),Id=e.batch,{state:Gs?"manual":"linked"})}if(n==="plan"){let b=Ed(e.plan,e.group),k=[...new Set(b.map(O=>O.day))];X(k.length<=200,"\uD55C \uB2EC \uBD84\uB7C9\uC529 \uC5F0\uACB0\uD558\uC138\uC694.");let P=await Promise.all(k.map(async O=>[fe(i,"plans",await tt(t+"|"+O)),O]));return ve(he,async O=>{for(let[U,C]of P)O.set(U,{tests:JSON.stringify(b.filter(N=>N.day===C))})})}if(X(n==="board"||r===Ce(),"\uC624\uB298 \uC218\uC5C5\uC5D0\uC11C \uC9C4\uD589\uD558\uC138\uC694."),n==="pin"){let b=pt(e.student);X(a.includes(b),"\uBC18\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.");let k=async O=>(await l_(i,a,s,O?.opened?O:null))(b),P=await k(Bt===u.path?gn:null);if(P.entry!==(P.tail&&!P.dup?"name":"pin")){let O=await Dt(u).catch(()=>gn),U=C=>!!C?.byName?.includes(b.id);await nc(u,C=>U(C)===U(O)),P=await k(O)}return{...P,pin:b.pin,tail:b.tail||""}}n==="board"&&await N0(u,l),X(Bt===u.path,"\uC120\uD0DD\uD55C \uBC18\uC744 \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694.");let p=gn,y=Gs||vd,A={branch:i,classroom:t,date:r,sections:y,fixed:!!Gs,batch:Id,cutoff:e.cutoff,room:p?.room};if(n==="board"){let b=await p_(i,t),k=!!p?.opened&&Ce()===r,P=new URL("student.html",location.href),O=k&&!p.link;P.search=new URLSearchParams(O?{branch:i,room:p.room}:{branch:i,room:b,v:"2"}),k&&p.seatIds&&await D0(i,t,u.path,p);let U=await l_(i,a,s,k?p:null);return{people:a.map(N=>{let D=mn(N,i,t,r),V=N.grades.filter(g=>g.date===r&&g.kind==="\uB370\uC77C\uB9AC"&&g.subject==="\uC5B4\uD718"&&(g.lesson?g.lesson===c:g.branch===i)).sort((g,f)=>g.attempt-f.attempt).map(g=>100*g.score/g.maximum),v=V.length?V.at(-1)>=(p?.cutoff??80)?"\uD1B5\uACFC":"\uC7AC\uC2DC\uD5D8":Xt(p)?"\uBBF8\uC751\uC2DC":"\uC2DC\uD5D8 \uC804";return{id:N.id,name:N.name,attendance:D?.state,reason:D?.reason||"",arrived:D?.arrived||"",auto:!!D?.auto,since:Tr(N),elsewhere:Ka(N,i,t,r)?.lesson||"",state:v,scores:V.map(g=>Math.round(g*10)/10),...U(N)}}),opened:k,today:Ce(),entry:P.href,code:k?p.code:null,legacy:O,kiosk:k&&!!p.kiosk,started:!!p&&p.date===r,published:Xt(p),ranges:Xt(p)?p.ranges:y.map(Td),cutoff:p?.cutoff}}if(n==="open"){let b=await g_(A);return nc(u,k=>!!k?.opened&&k.room===b)}return X(["publish","close"].includes(n),"\uC694\uCCAD\uC744 \uD655\uC778\uD558\uC138\uC694."),X(A.room,"\uBA3C\uC800 \uCD9C\uC11D\uC744 \uC5F4\uC5B4 \uC8FC\uC138\uC694."),n==="publish"?(await x0(A),nc(u,Xt)):(await O0(A),nc(u,b=>!!b&&!b.opened))}var Sd=new URLSearchParams(location.search),Rr=Sd.get("room"),oc=Sd.get("branch"),sc=Sd.get("v")==="2",zn,Ks=!1,Ad=n=>_p(n,{branch:oc,room:Rr,active:sessionStorage.getItem("attempt:"+Rr),time:Er});function __(n){zn?.(),zn=Ut(n,{includeMetadataChanges:!0},e=>{if(!(e.metadata.fromCache||e.metadata.hasPendingWrites||Ks)){if(!e.data()?.arrived){zn?.(),zn=null,window.dispatchEvent(new CustomEvent("academy-closed",{detail:_o}));return}window.dispatchEvent(new CustomEvent("academy-student",{detail:Ad(e.data())}))}},()=>{zn=null,setTimeout(async()=>{if(zn||Ks)return;let e=await vt(n).then(t=>t.data(),()=>null);zn||Ks||(e?.arrived?__(n):window.dispatchEvent(new CustomEvent("academy-closed",{detail:e?_o:""})))},1500)})}async function w_(n,e,t){let r=n==="join",i=r&&sc&&/^[0-9a-f]{16}$/.test(e?.nonce||"");if(X(xt.includes(oc)&&(i||/^[0-9a-f]{40}$/.test(Rr)),"\uC120\uC0DD\uB2D8\uC774 \uC5F0 \uC624\uB298 \uC785\uC2E4 QR\uC744 \uD655\uC778\uD558\uC138\uC694."),r){sc&&X(/^\d{6}$/.test(e.code),dp);let a=i?{link:Ga(oc),date:Ce(),code:e.code}:sc?{link:Rr,date:Ce(),code:e.code}:{room:Rr};t=await Ot(a,e.pin.trim().toLowerCase()),sessionStorage.removeItem("attempt:"+Rr)}X(/^[a-f0-9]{64}$/.test(t),"\uB2E4\uC2DC \uC785\uC2E4\uD558\uC138\uC694.");let s=fe(oc,"seats",t);Ks=!0;try{let a=null;(r||n==="student/submit")&&await ve(he,async u=>{let l=await u.get(s).then(p=>p.data(),p=>{if(p.code==="permission-denied")return null;throw p});if(!l)throw Error(r?gp(e.pin,i,sc):ru);if(r){l.arrived||u.update(s,{arrived:Nt(),pending:!0,.../^[0-9a-f]{16}$/.test(e.nonce||"")?{nonce:e.nonce}:{}}),a=l.arrived?l:{...l,arrived:Ne.now(),pending:!0};return}X(!l.pending&&l.canSubmit&&e.attemptId===l.scores.length+1,fp),u.update(s,{answers:e.answers,pending:!0,submitted:Nt()}),a={...l,answers:e.answers,pending:!0,submitted:Ne.now()}});let c=a||(await vt(s)).data();return X(c?.arrived,_o),n==="student/start"&&(X(!c.pending&&c.canSubmit,pp),sessionStorage.setItem("attempt:"+Rr,iu(c))),(!zn||r)&&__(s),r?{token:t,state:Ad(c)}:Ad(c)}catch(a){throw a.code==="permission-denied"?Error(r?yp(e.pin,e.nonce):ru):a}finally{Ks=!1}}var H_=Tn(I_());var v_=Tn(Io());var{STATES:E_,apply:T_,clean:b_,hidden:A_,nextDay:V0,talk:M0,turn:L0}=v_.default;function S_(n){let e=b_(n),t=V0(n.next,Ce()),r=Object.fromEntries(Object.entries(e).filter(([,i])=>i!==""));return{...Object.keys(r).length?{base:r}:{},lead:{state:E_[0],...t?{next:t}:{}}}}var R_=b_,k_=(n,e)=>T_(n,e,!0);function P_(n,e){let t=T_(n,e);t.length&&Se(n,"\uC815\uBCF4 \uC218\uC815","\uC0C1\uB2F4 \uC815\uBCF4 \xB7 "+t.join(", "))}function C_(n){A_(n)&&Se(n,"\uC228\uAE40 \uD574\uC81C","\uB2E4\uC2DC \uC0C1\uB2F4"),delete n.hidden}function Pd(n,e){let t=A_(n)&&!!(e.next||e.state);(e.next||e.state)&&C_(n);let r=M0(n,e,Ce());return r&&Se(n,"\uC0C1\uB2F4",r),!!r||t}function N_(n,e){let t=L0(n,e);return t&&(C_(n),Se(n,"\uC0C1\uB2F4",t)),!!t}function D_(n){X(E_.includes(n),"\uC9C4\uD589 \uC0C1\uD0DC\uB97C \uACE0\uB974\uC138\uC694.")}var ac=Tn(Wi()),V_=Tn(Io()),{hidden:Cd}=V_.default,F0=n=>{let e=n&&xe.get(n);return e?new TextEncoder().encode(JSON.stringify(e)).length:0};async function Pr(n,e,t=r=>r){let r=[],i=0;for(let s of n){let a=F0(t(s));r.length&&(r.length===10||i+a>3e6)&&(await e(r),r=[],i=0),r.push(s),i+=a}r.length&&await e(r)}var Nd=["\uD734\uC6D0","\uD1F4\uC6D0"],Zt=n=>String(n??"").trim().normalize("NFC");function lc(n){let e=String(n||"").replace(/\D/g,"");return X(!e||e.length>=4,"\uC804\uD654\uBC88\uD638 \uB4B7 4\uC790\uB9AC\uB97C \uD655\uC778\uD558\uC138\uC694."),e.slice(-4)}var M_=n=>(n.normalize("NFKC").match(/\p{Nd}/gu)||[]).length,L_=n=>n.replace(/\p{Nd}/gu,"*");function hc(n){let e=Zt(n);return X(e&&e.length<=50,"\uC774\uB984\uC744 50\uC790 \uC774\uB0B4\uB85C \uC785\uB825\uD558\uC138\uC694."),X(M_(e)<4,"\uC774\uB984 \uCE78\uC5D0 \uC804\uD654\uBC88\uD638\uAC00 \uC11E\uC5EC \uC788\uC2B5\uB2C8\uB2E4: "+L_(e)),e}var x_=n=>n.replace(/\s+/g,"").toLowerCase();function dc(n,e,t=new Map){let r=Zt(e).replace(/\s+/g," "),i=x_(r);return X(r&&r.length<=60,"\uC218\uAC15\uBC18\uC744 60\uC790 \uC774\uB0B4\uB85C \uC785\uB825\uD558\uC138\uC694."),X(M_(r)<7,"\uC218\uAC15\uBC18 \uCE78\uC5D0 \uC804\uD654\uBC88\uD638\uAC00 \uC11E\uC5EC \uC788\uC2B5\uB2C8\uB2E4: "+L_(r)),t.has(i)||t.set(i,ft(n).find(s=>x_(s.classroom)===i)?.classroom||r),t.get(i)}var Dd=(n,e,t,r={})=>({id:n,branch:e,name:t,created:Er(),track:"\uBBF8\uC815",target:"",intake:"",tail:"",classroom:"",status:"\uC0C1\uB2F4",pin:Je(6),attendance:[],grades:[],reports:[],applications:[],events:[],...r});function fc(n,e){let t=Ce(),r=Tr(n),i=n.past||[];if(n.classroom===e)n.since=n.status==="\uB4F1\uB85D"||n.leave?.date===t?r:t;else{let s=i.find(a=>a.classroom===e&&a.on===t);n.classroom&&r<t&&i.unshift({classroom:n.classroom,since:r,on:t}),n.since=s?s.since:t,n.past=i.filter(a=>a!==s).slice(0,5)}n.status!=="\uB4F1\uB85D"&&delete n.lead,Object.assign(n,{classroom:e,status:"\uB4F1\uB85D"}),delete n.leave,delete n.hidden}var F_=n=>{for(let e of n)xe.set(e.id,e);return n};async function U_(n,e,t){try{await t()}catch(r){throw e.length?(await Sr(n,e.map(i=>i.classroom),e),Error("\uC55E\uC758 "+e.length+"\uBA85\uC740 \uC800\uC7A5\uD588\uACE0 \uB098\uBA38\uC9C0\uB294 \uC800\uC7A5\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. "+r.message)):r}}var cc=(n,e)=>tt("\uBA85\uBD80|"+Yt(n)+":"+e),B_=n=>tt("\uBA85\uBD80|"+n),U0=(n,e,t)=>Promise.all([cc(n,e),...t?[B_(t)]:[]]),kr=(n,e)=>fe(n,"plans","roster-"+e);async function q_(n,e){let t=kr(e.branch,"moved"),r=await Promise.all([cc(e.name,""),cc(e.name,e.tail||"*"),...e.placement?[B_(e.placement)]:[]]);return()=>n.set(t,{ids:Object.fromEntries(r.map(i=>[i,e.id]))},{merge:!0})}async function j_(n,e,t){let r=(await n.get(e)).data()?.ids||{},i=Object.entries(r).filter(([,s])=>!t.includes(s));return()=>{i.length<Object.keys(r).length&&n.set(e,{ids:Object.fromEntries(i)})}}var z_=(n,e,t)=>j_(n,kr(e,"moved"),[t]),O_=new Map;async function B0(n,e,t){X(Array.isArray(e)&&e.length&&e.length<=500,"\uD55C \uBC88\uC5D0 1\uBA85\uBD80\uD130 500\uBA85\uAE4C\uC9C0 \uB4F1\uB85D\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.");let r=new Map,i=[],s=[...xe.values()].filter(b=>b.branch===n),a=t&&O_.get(t)||new Map,c=async b=>{for(let[k,P]of e.entries())try{await b(P,k)}catch(O){throw Error((P.row??k+1)+"\uBC88\uC9F8 \uC904: "+O.message)}};await c((b,k)=>{let P=hc(b.name),O=lc(b.tail),U=dc(n,b.classroom,r),C=b.placement||"",N=(b.row??k)+"|"+Yt(P);X(!C||/^[a-f0-9]{64}$/.test(C),"\uBC30\uCE58\uC0C1\uB2F4 \uC5F0\uACB0\uC744 \uD655\uC778\uD558\uC138\uC694."),X(!b.id||xe.get(b.id)?.branch===n,P+" \uD559\uC0DD\uC758 \uC18C\uC18D\uC744 \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694.");let D=b.info?R_(b.info):null,V=!b.id&&!b.fresh&&(s.find(v=>C&&v.placement===C)||s.find(v=>O&&v.tail===O&&Yt(v.name)===Yt(P)));i[k]={id:b.id||!b.fresh&&a.get(N)||V?.id||"",name:P,tail:O,classroom:U,placement:C,info:D,line:N}});let u=new Set(i.map(b=>b.id)),l=new Set;await c(async(b,k)=>{let P=i[k],O=U=>Yt(U.name)===Yt(P.name);X(P.id||b.fresh||!s.some(U=>O(U)&&!u.has(U.id)&&!b.apart?.includes(U.id)),"\uC774\uB984\uC774 \uAC19\uC740 \uD559\uC0DD\uC774 \uC774\uBBF8 \uC788\uC2B5\uB2C8\uB2E4: "+P.name+". \uAC19\uC740 \uD559\uC0DD\uC778\uC9C0 \uC0C8 \uD559\uC0DD\uC778\uC9C0 \uACE8\uB77C \uC8FC\uC138\uC694."),X(P.id||b.fresh||P.tail||P.placement||!i.some(U=>U!==P&&O(U)),"\uC774\uB984\uC774 \uAC19\uC740 \uC904\uC774 \uB610 \uC788\uC2B5\uB2C8\uB2E4: "+P.name+". \uB4B7\uC790\uB9AC\uB97C \uB123\uC5B4 \uAD6C\uBCC4\uD558\uC138\uC694."),P.id||(P.slots=b.fresh?[await tt(["\uBA85\uBD80",t,b.row??k,Yt(P.name)].join("|"))]:await U0(P.name,P.tail,P.placement)),!P.id&&!b.fresh&&(P.gone=[...P.slots,...P.tail?[await cc(P.name,"*")]:[]]),X(!l.has(P.id||P.slots[0]),P.name+" \uD559\uC0DD\uC774 \uBA85\uB2E8\uC5D0 \uB450 \uBC88 \uC788\uC2B5\uB2C8\uB2E4."),l.add(P.id||P.slots[0])});let p={added:0,moved:0,updated:0,same:0,gone:[]},y=[],A=new Set;return t&&O_.set(t,a),await U_(n,y,()=>Pr(i,async b=>{let k=new Map,{pairs:P,gone:O}=await ve(he,async U=>{let C=b.some(I=>!I.id),N=kr(n,Ce()),[D,V]=C?(await Promise.all([U.get(N),U.get(kr(n,"moved"))])).map(I=>I.data()?.ids||{}):[{},{}],v=await Promise.all(b.map(async I=>{let E=I.id||I.slots.map($=>D[$]).find(Boolean);return E?(await U.get(fe(n,"students",E))).data():null})),g=b.map((I,E)=>v[E]&&(I.id||Yt(v[E].name)===Yt(I.name)&&(!I.tail||!v[E].tail||v[E].tail===I.tail))?v[E]:null),f=await $s(U,g.filter((I,E)=>I?.status==="\uB4F1\uB85D"&&I.classroom!==b[E].classroom)),d=[],_=[],w={};return b.forEach((I,E)=>{if(!g[E]&&(I.id||I.gone?.some(ie=>V[ie]))){_.push(I.name);return}let $=!g[E],z=g[E]||Dd("S"+Je(6).toUpperCase(),n,I.name),ne=z.status==="\uB4F1\uB85D"?z.classroom:"",Z=[];if($){Se(z,"\uC2E0\uADDC\uB4F1\uB85D","\uBA85\uB2E8\uC73C\uB85C \uB4F1\uB85D");for(let ie of I.slots)w[ie]=z.id}if(I.tail&&z.tail!==I.tail&&(z.tail=I.tail,Z.push("\uC804\uD654\uBC88\uD638 \uB4B7\uC790\uB9AC \uB4F1\uB85D")),I.placement&&z.placement!==I.placement&&(z.placement=I.placement,Z.push("\uBC30\uCE58\uC0C1\uB2F4 \uBA85\uB2E8 \uC5F0\uACB0")),I.info){let ie=k_(z,I.info);ie.length&&Z.push("\uC0C1\uB2F4 \uC815\uBCF4("+ie.join(", ")+")")}let oe=ne!==I.classroom;if(oe){let ie=ne||(Nd.includes(z.status)?z.status:"");fc(z,I.classroom),Se(z,"\uC218\uAC15\uBC18",(ie?ie+" \u2192 ":"")+I.classroom),A.add(ne)}Z.length&&!$&&Se(z,"\uC815\uBCF4 \uC218\uC815",Z.join(" \xB7 "));let H=$?"added":oe?"moved":Z.length?"updated":"same";H!=="same"?(U.set(fe(n,"students",z.id),z),k.set(I,H)):k.has(I)||k.set(I,H),d.push([I.line,z])}),Object.keys(w).length&&U.set(N,{ids:{...D,...w}}),f(),{pairs:d,gone:_}});for(let U of k.values())p[U]++;for(let[U,C]of P)a.set(U,C.id);p.gone.push(...O),y.push(...F_(P.map(([,U])=>U)))},b=>b.id)),{...p,today:await Sr(n,y.map(b=>b.classroom),y,A)}}async function Ws(n,e,t,r){Ve(n),X(Array.isArray(e)&&e.length&&e.length<=500&&new Set(e).size===e.length,"\uD559\uC0DD\uC744 \uD55C \uBA85 \uC774\uC0C1 \uACE0\uB974\uC138\uC694.");for(let c of e)X(pt(c).branch===n,"\uD55C \uBD84\uC6D0\uC758 \uD559\uC0DD\uB9CC \uD568\uAED8 \uBC14\uAFC0 \uC218 \uC788\uC2B5\uB2C8\uB2E4.");let i=[],s=new Set,a=new Set;return await U_(n,i,()=>Pr(e,async c=>{let u=await ve(he,async l=>{let p=c.map(k=>fe(n,"students",k)),y=(await Promise.all(p.map(k=>l.get(k)))).map(k=>k.data());X(y.every(Boolean),"\uD559\uC0DD \uC18C\uC18D\uC774 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4. \uBA85\uB2E8\uC744 \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694.");let A=y.filter(k=>k.status==="\uB4F1\uB85D"&&t(k)),b=await $s(l,A);for(let k of A)a.add(k.classroom);return y.forEach((k,P)=>{r(k)!==!1&&(l.set(p[P],k),s.add(k.id))}),b(),y});i.push(...F_(u))})),{rows:i,count:s.size,left:a}}async function xd(n,e,t){await qn(Ve(n));let r=dc(n,t),{rows:i,count:s,left:a}=await Ws(n,e,c=>c.classroom!==r,c=>{if(c.status==="\uB4F1\uB85D"&&c.classroom===r)return!1;let u=c.status==="\uB4F1\uB85D"?c.classroom:Nd.includes(c.status)?c.status:"";fc(c,r),Se(c,"\uC218\uAC15\uBC18",(u?u+" \u2192 ":"")+r)});return{count:s,today:await Sr(n,[r],i,a)}}function $_(n,e,t){n.status=e,delete n.lead,delete n.hidden,n.leave={state:e,date:Ce(),reason:t},Se(n,e,[n.classroom,t].filter(Boolean).join(" \xB7 ")||e)}async function q0(n,e,t,r){X(Nd.includes(t),"\uD734\uC6D0 \uB610\uB294 \uD1F4\uC6D0\uC744 \uACE0\uB974\uC138\uC694.");let i=Zt(r).slice(0,200),{count:s}=await Ws(n,e,()=>!0,a=>a.status===t?!1:$_(a,t,i));return{count:s}}async function j0(n,e,t,r=[]){let i=Zt(t).slice(0,200),{count:s}=await Ws(n,e,()=>!0,a=>{if(Cd(a))return!1;if(["\uB4F1\uB85D","\uD734\uC6D0"].includes(a.status)){if(!r.includes(a.id))throw xe.set(a.id,a),Error(a.name+" \uD559\uC0DD\uC740 \uC9C0\uAE08 "+(a.status==="\uB4F1\uB85D"?"\uC7AC\uC6D0":"\uD734\uC6D0")+" \uC911\uC774\uB77C \uC228\uAE30\uBA74 \uD1F4\uC6D0 \uCC98\uB9AC\uB3C4 \uD568\uAED8 \uB429\uB2C8\uB2E4. \uC228\uAE30\uAE30\uB97C \uB2E4\uC2DC \uB20C\uB7EC \uD655\uC778\uD574 \uC8FC\uC138\uC694.");$_(a,"\uD1F4\uC6D0",i)}a.hidden=Ce(),Se(a,"\uC228\uAE40","\uBA85\uB2E8\uC5D0\uC11C \uC228\uAE40")});return{count:s}}async function z0(n,e){return{count:(await Ws(n,e,()=>!1,t=>{if(!t.hidden)return!1;delete t.hidden,Se(t,"\uC228\uAE40 \uD574\uC81C","\uBA85\uB2E8\uC5D0 \uB2E4\uC2DC \uD45C\uC2DC")})).count}}async function $0(n,e){X(_e.branch==="\uBCF8\uBD80","\uD559\uC0DD \uAE30\uB85D \uC0AD\uC81C\uB294 \uBCF8\uBD80 \uACC4\uC815\uB9CC \uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4."),X(Array.isArray(e)&&e.length&&e.length<=500&&new Set(e).size===e.length,"\uD559\uC0DD\uC744 \uD55C \uBA85 \uC774\uC0C1 \uACE0\uB974\uC138\uC694.");for(let u of e)X(pt(u).branch===n,"\uD55C \uBD84\uC6D0\uC758 \uD559\uC0DD\uB9CC \uD568\uAED8 \uC9C0\uC6B8 \uC218 \uC788\uC2B5\uB2C8\uB2E4.");let t=async(u,l)=>{let p=y=>u.get(fe(y,"students",l)).then(A=>A.data());return await p(n)||(await Promise.all(xt.filter(y=>y!==n).map(p))).find(Boolean)},r=async(u,l)=>{let p=await Promise.all(l.map(y=>t(u,y)));for(let y of p)if(y&&(y.branch!==n||!Cd(y)))throw xe.set(y.id,y),Error(y.name+(y.branch!==n?" \uD559\uC0DD\uC740 "+y.branch+" \uBD84\uC6D0\uC73C\uB85C \uC774\uAD00\uD55C \uD559\uC0DD\uC785\uB2C8\uB2E4. \uBA85\uB2E8\uC744 \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694.":" \uD559\uC0DD\uC740 \uC228\uAE34 \uD559\uC0DD\uC774 \uC544\uB2D9\uB2C8\uB2E4. \uB2E4\uC2DC \uB4F1\uB85D\uD588\uB294\uC9C0 \uD655\uC778\uD558\uC138\uC694."));return p},i=new Set,s=new Set,a=new Set(e),c=u=>{i.has(u)&&s.add(u),a.delete(u),xe.delete(u)};try{let u=await uc(n).catch(()=>[]);await Pr(e,async l=>{await ve(he,b=>r(b,l));let p=(await Promise.all(xt.map(b=>dt(Lt(ot(he,"academy",b,"seats"),Ft("id","in",l)))))).flatMap(b=>b.docs),y=p.filter(b=>b.data().date<Ce()),A=p.filter(b=>!y.includes(b));for(let b=0;b<y.length;b+=200)await ve(he,async k=>{for(let P of y.slice(b,b+200))k.update(P.ref,vi)});await ve(he,async b=>{let k=await r(b,l),P=(await Promise.all(A.map(N=>b.get(N.ref)))).filter(N=>l.includes(N.data()?.id)),O=new Set(["moved",...k.filter(Boolean).map(N=>(N.created||"").slice(0,10)).filter(Boolean)]),U=await Promise.all(xt.flatMap(N=>[...O].map(D=>j_(b,kr(N,D),l))));k.forEach((N,D)=>{N&&(b.delete(fe(n,"students",l[D])),i.add(N.id))});for(let N of P)b.update(N.ref,vi);for(let N of U)N();let C=k.filter(Boolean).flatMap(N=>[N.placement,...u.filter(D=>ac.default.samePerson(D,N)).map(D=>D.id)]).filter(Boolean);C.length&&b.set(kr(n,"erased"),{ids:Object.fromEntries(C.map(N=>[N,!0]))},{merge:!0})}),l.forEach(c)})}catch(u){let l=[...i].filter(y=>a.has(y)),p=l.length?await ve(he,y=>Promise.all(l.map(A=>t(y,A)))).catch(()=>null):[];if(!p)throw Error((s.size?"\uC55E\uC758 "+s.size+"\uBA85\uC740 \uC0AD\uC81C\uD588\uC2B5\uB2C8\uB2E4. ":"")+l.length+"\uBA85\uC740 \uC0AD\uC81C\uB410\uB294\uC9C0 \uD655\uC778\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uC778\uD130\uB137 \uC5F0\uACB0\uC744 \uD655\uC778\uD558\uACE0 [\uC228\uAE40] \uBAA9\uB85D\uC5D0 \uB0A8\uC544 \uC788\uB294\uC9C0 \uBCF4\uC138\uC694.");if(l.forEach((y,A)=>{p[A]||c(y)}),a.size)throw s.size?Error("\uC55E\uC758 "+s.size+"\uBA85\uC740 \uC0AD\uC81C\uD588\uACE0 \uB098\uBA38\uC9C0\uB294 \uC0AD\uC81C\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. "+u.message):u}return{count:s.size}}async function uc(n){let[e,t]=await Promise.all([Ja.roster(),Dt(kr(Ve(n),"erased"))]);return e.filter(r=>r.branch===n).map(({id:r,name:i,tail:s})=>({id:r,name:i,tail:/^\d{4}$/.test(s||"")?s:"",...t?.ids?.[r]?{erased:!0}:{}}))}async function Od(n,e){if(n==="roster-directory")return uc(e.branch);if(n==="roster-tails"){let r=await uc(e.branch),i=ft(e.branch,e.classroom),s=ac.default.readTails(e.text,i).found,a=ac.default.findTails(i.filter(c=>!c.tail),[...xe.values()].filter(c=>c.branch===e.branch),r);return{...a,found:a.found.map(c=>({...c,typed:s.has(c.id)}))}}let t=Ve(e.branch);if(await qn(t),n==="roster-save")return B0(t,e.rows,e.request);if(n==="roster-move")return xd(t,e.ids,e.classroom);if(n==="roster-leave")return q0(t,e.ids,e.state,e.reason);if(n==="roster-hide")return j0(t,e.ids,e.reason,e.quitting);if(n==="roster-unhide")return z0(t,e.ids);if(n==="roster-erase")return $0(t,e.ids);if(n==="roster-lead")return D_(e.state),{count:(await Ws(t,e.ids,()=>!1,r=>N_(r,e.state))).count};throw Error("\uC694\uCCAD\uC744 \uD655\uC778\uD558\uC138\uC694.")}function G_(n,e){let t=hc(e.name),r=Zt(e.target).slice(0,200),i=e.track,s=[n.name,n.track,n.target||""];X(["\uBBF8\uC815","\uC77C\uBC18","\uD559\uC0AC"].includes(i),"\uC9C0\uC6D0 \uC804\uD615\uC744 \uD655\uC778\uD558\uC138\uC694.");let a=[[s[0],t,"\uC774\uB984"],[s[1],i,"\uC804\uD615"],[s[2],r,"\uD76C\uB9DD \uB300\uD559"]].filter(([c,u])=>c!==u).map(([c,u,l])=>l+" "+(c||"\uC5C6\uC74C")+" \u2192 "+(u||"\uC5C6\uC74C"));a.length&&(Object.assign(n,{name:t,track:i,target:r}),Se(n,"\uC815\uBCF4 \uC218\uC815",a.join(" \xB7 ")))}async function K_(n,e,t){if(!t)return delete e.placement,Se(e,"\uC815\uBCF4 \uC218\uC815","\uBC30\uCE58\uC0C1\uB2F4 \uC5F0\uACB0 \uD574\uC81C"),[];let r=(await uc(e.branch)).find(c=>c.id===t);X(r,"\uBC30\uCE58\uC0C1\uB2F4 \uBA85\uB2E8\uC5D0\uC11C \uD559\uC0DD\uC744 \uB2E4\uC2DC \uACE0\uB974\uC138\uC694.");let i=[...xe.values()].filter(c=>c.branch===e.branch&&c.placement===t&&c.id!==e.id),s=(await Promise.all(i.map(c=>n.get(fe(e.branch,"students",c.id))))).map(c=>c.data()).filter(c=>c?.placement===t),a=s.find(c=>!Cd(c));X(!a,"\uC774\uBBF8 "+a?.name+"("+a?.id+")\uC5D0\uAC8C \uC5F0\uACB0\uB41C \uBC30\uCE58\uC0C1\uB2F4 \uAE30\uB85D\uC785\uB2C8\uB2E4."),e.placement=t,Se(e,"\uC815\uBCF4 \uC218\uC815","\uBC30\uCE58\uC0C1\uB2F4 \uBA85\uB2E8 \uC5F0\uACB0"+(r.tail?" \xB7 \uB05D "+r.tail:"")+(s.length?" \xB7 \uC228\uAE34 \uAE30\uB85D "+s.map(c=>c.id).join(", ")+"\uC5D0\uC11C \uC62E\uAE40":""));for(let c of s)delete c.placement,Se(c,"\uC815\uBCF4 \uC218\uC815","\uBC30\uCE58\uC0C1\uB2F4 \uC5F0\uACB0 \uD574\uC81C \xB7 "+e.id+"\uB85C \uC62E\uAE40");return s}var pc=["\uD569\uACA9","\uCD94\uAC00\uD569\uACA9","\uC608\uBE44","\uBD88\uD569\uACA9"],en=n=>String(n??"").normalize("NFC").replace(/\s/g,""),Md=n=>en(n).replace(/대학교$/,"\uB300").replace(/여자대$/,"\uC5EC\uB300"),Et=(n,e)=>{if(!n)throw Error(e)};function Ld(n,e){Et(!n||["\uD569\uACA9","\uBD88\uD569\uACA9"].includes(n),"1\uCC28 \uACB0\uACFC\uB97C \uD655\uC778\uD558\uC138\uC694."),Et(!(n==="\uBD88\uD569\uACA9"&&["\uC608\uBE44","\uD569\uACA9","\uCD94\uAC00\uD569\uACA9"].includes(e)),"1\uCC28 \uBD88\uD569\uACA9\uACFC \uCD5C\uC885 \uACB0\uACFC\uAC00 \uCDA9\uB3CC\uD569\uB2C8\uB2E4. \uC6D0\uC11C\xB7\uACB0\uACFC\uC5D0\uC11C \uD655\uC778\uD558\uC138\uC694.")}var Vd=n=>JSON.stringify([n.year,Md(n.school),en(n.department),n.track,en(n.campus),en(n.field)]);function W_(n,{year:e,branch:t,school:r,stage:i,text:s}){r=r.trim().normalize("NFC"),["\uC774\uD654","\uC774\uD654\uC5EC\uB300"].includes(r)&&(r="\uC774\uD654\uC5EC\uC790\uB300\uD559\uAD50");let a=s.split(/\r?\n/).filter(c=>c.trim());return Et(Number.isInteger(e)&&e>=2e3&&e<=2100&&r&&r.length<=80,"\uD559\uB144\uB3C4\uC640 \uB300\uD559\uC744 \uD655\uC778\uD558\uC138\uC694."),Et(["1\uCC28","\uCD5C\uC885"].includes(i)&&a.length&&a.length<=200,"\uACB0\uACFC\uB97C 1~200\uD589\uC529 \uBD99\uC5EC\uB123\uC5B4 \uC8FC\uC138\uC694."),a.map((c,u)=>{let l=c.split("	").map(C=>C.trim().normalize("NFC")),[p,y,A,b="",k=""]=l,P=u+1+"\uD589 \xB7 ";Et(l.length>=3&&l.length<=5&&p&&y&&y.length<=120&&k.length<=50,P+"\uD559\uC0DD\uBA85, \uBAA8\uC9D1\uB2E8\uC704, \uACB0\uACFC\uB97C \uD0ED\uC73C\uB85C \uAD6C\uBD84\uD558\uC138\uC694."),Et(["","\uBBF8\uD655\uC778","\uC77C\uBC18","\uD559\uC0AC"].includes(b),P+"\uC804\uD615\uC740 \uC77C\uBC18, \uD559\uC0AC \uB610\uB294 \uBBF8\uD655\uC778\uC73C\uB85C \uC785\uB825\uD558\uC138\uC694."),Et((i==="1\uCC28"?["\uD569\uACA9","\uBD88\uD569\uACA9"]:pc).includes(A),P+i+" \uACB0\uACFC\uB97C \uD655\uC778\uD558\uC138\uC694.");let O=n.filter(C=>C.branch===t&&(C.id===p||en(C.name)===en(p))),U=[];for(let C of O){let N={student:C.id,name:C.name,branch:C.branch,classroom:C.classroom},D=C.applications.filter(V=>V.year===e&&Md(V.school)===Md(r)&&en(V.department)===en(y)&&(!k||en(V.campus)===en(k)));for(let V of b==="\uC77C\uBC18"||b==="\uD559\uC0AC"?[b]:["\uC77C\uBC18","\uD559\uC0AC"]){let v=D.filter(g=>g.track===V);for(let g of v){if(g.state==="\uCDE8\uC18C")continue;let{campus:f,school:d,field:_,department:w,revision:I,state:E,firstResult:$=""}=g;U.push({...N,year:e,campus:f,school:d,field:_,department:w,revision:I,state:E,firstResult:$,track:V})}!v.length&&!D.length&&U.push({...N,year:e,school:r,campus:k,department:y,track:V,field:"",revision:0})}}return{name:p,department:y,result:A,choices:U,ambiguous:O.length>1,issue:O.length?U.length?"":"\uC804\uD615 \uB610\uB294 \uCDE8\uC18C \uC6D0\uC11C \uD655\uC778":"\uD559\uC0DD \uBBF8\uB4F1\uB85D \xB7 \uBD84\uC6D0 \uD655\uC778"}})}function Fd(n,e,t,r){Et(["1\uCC28","\uCD5C\uC885"].includes(e)&&t.length&&t.length<=200,"\uC785\uB825 \uB2E8\uACC4\uC640 \uAC74\uC218\uB97C \uD655\uC778\uD558\uC138\uC694.");let i=new Map,s=new Set,a=0;for(let c of t){let{student:u,branch:l,year:p,school:y,campus:A,department:b,track:k,field:P,revision:O,result:U}=c,C=n.get(u);Et(C&&C.id===u&&C.branch===l&&C.name===c.name&&C.classroom===c.classroom,"\uD559\uC0DD \uB610\uB294 \uC18C\uC18D\uC774 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uB300\uC870\uD558\uC138\uC694."),Et(Number.isInteger(p)&&p>=2e3&&p<=2100&&y&&b&&["\uC77C\uBC18","\uD559\uC0AC"].includes(k)&&(e==="1\uCC28"?["\uD569\uACA9","\uBD88\uD569\uACA9"]:pc).includes(U),"\uBAA8\uC9D1\uB2E8\uC704\uC640 \uACB0\uACFC\uB97C \uD655\uC778\uD558\uC138\uC694.");let N=u+Vd(c),D=y+" "+b+" "+k;if(Et(!i.has(N)||i.get(N)===U,D+" \xB7 \uAC19\uC740 \uC6D0\uC11C\uC5D0 \uB2E4\uB978 \uACB0\uACFC\uAC00 \uC788\uC2B5\uB2C8\uB2E4."),i.has(N))continue;i.set(N,U);let V=C.applications.filter(f=>Vd(f)===Vd(c)),v=V[0];Et(V.length<=1&&(v?v.revision===O&&v.state!=="\uCDE8\uC18C":O===0),D+" \xB7 \uC6D0\uC11C\uAC00 \uBCC0\uACBD\uB418\uC5C8\uAC70\uB098 \uC911\uBCF5\uB429\uB2C8\uB2E4. \uB2E4\uC2DC \uB300\uC870\uD558\uC138\uC694."),v||(v={year:p,school:y,campus:A,department:b,track:k,field:P,student:u,revision:0,state:"\uC811\uC218 \uC644\uB8CC",band:"\uC9C1\uC811 \uB4F1\uB85D"},C.applications.unshift(v));let g=e==="1\uCC28"?v.firstResult:pc.includes(v.state)?v.state:"";g!==U&&(Et(!g||e==="\uCD5C\uC885"&&g==="\uC608\uBE44",D+" \xB7 \uAE30\uC874 \uACB0\uACFC\uC640 \uB2E4\uB985\uB2C8\uB2E4. \uC6D0\uC11C\xB7\uACB0\uACFC\uC5D0\uC11C \uC815\uC815\uD558\uC138\uC694."),e==="1\uCC28"?(v.firstResult=U,pc.includes(v.state)||(v.state="\uC811\uC218 \uC644\uB8CC")):v.state=U,Ld(v.firstResult,v.state),v.revision++,a++,s.add(u),r(C,"\uC804\uD615 \uACB0\uACFC",p+" "+D+" \xB7 "+e+" "+U))}return{changed:s,saved:a}}var Q_=Tn(Wi()),mc=n=>fe(pt(n).branch,"students",n),G0=["\uCD9C\uC11D","\uC9C0\uAC01","\uACB0\uC11D","\uBCF4\uAC15"],K0=["\uD1B5\uBCF4","\uBCD1\uACB0","\uACF5\uACB0","\uAC1C\uC778\uC0AC\uC815","\uC785\uC2DC","\uAE30\uD0C0"],W0=["kind","title","subject","date","attempt","school","year"],J_=(n,e)=>W0.every(t=>String(n[t]??"")===String(e[t]??"")),Hs=n=>n===""||n==null?null:Number(n);function Y_(n){let e=Hs(n.score),t=Hs(n.maximum),r=Hs(n.percentile),i=Hs(n.population);return X(e!==null&&e>=0&&t>0&&e<=t&&(r===null||r>=0&&r<=100)&&(i===null||Number.isInteger(i)&&i>=1),"\uC810\uC218, \uB9CC\uC810, \uBC31\uBD84\uC704\uC640 \uC751\uC2DC\uC778\uC6D0\uC744 \uD655\uC778\uD558\uC138\uC694."),{score:e,maximum:t,percentile:r,population:i}}function X_(n,e){let t=Hs(e.attempt)||1,r=Zt(e.title);X(n.status==="\uB4F1\uB85D"&&r&&["\uB370\uC77C\uB9AC","\uC8FC\uAC04","\uC6D4\uAC04","\uAE30\uCD9C"].includes(e.kind)&&["\uC5B4\uD718","\uC601\uC5B4","\uC218\uD559"].includes(e.subject)&&/^20\d\d-\d\d-\d\d$/.test(e.date)&&Number.isInteger(t)&&t>0,"\uB4F1\uB85D \uC0C1\uD0DC\uC640 \uC751\uC2DC\uC77C, \uC2DC\uD5D8\uBA85, \uCC28\uC218\uB97C \uD655\uC778\uD558\uC138\uC694.");let{score:i,maximum:s,percentile:a,population:c}=Y_(e),u=e.kind==="\uAE30\uCD9C",l=u?Zt(e.school):"",p=u?e.year:"";X(!u||l&&/^20\d\d$/.test(p),"\uAE30\uCD9C \uB300\uD559\uACFC \uD559\uB144\uB3C4\uB97C \uD655\uC778\uD558\uC138\uC694.");let y={kind:e.kind,title:r,subject:e.subject,date:e.date,attempt:t,school:l,year:p,score:i,maximum:s,percentile:a,population:c,origin:e.origin||"\uC9C1\uC811 \uC785\uB825",branch:n.branch},A=n.grades.find(b=>J_(b,y));return A?(X(["score","maximum","percentile","population"].every(b=>(A[b]??null)===y[b]),"\uAC19\uC740 \uC2DC\uD5D8\xB7\uCC28\uC218\uC5D0 \uB2E4\uB978 \uC810\uC218\uAC00 \uC774\uBBF8 \uC788\uC2B5\uB2C8\uB2E4. \uC798\uBABB \uC785\uB825\uD55C \uC810\uC218\uB77C\uBA74 \uC131\uC801\uD45C\uC5D0\uC11C [\uACE0\uCE58\uAE30]\uB97C \uB204\uB974\uC138\uC694."),0):(n.grades.unshift(y),Se(n,"\uC131\uC801",e.date+" "+r+" "+i+"/"+s),1)}function H0(n,e){let t=n.grades.findIndex(c=>c.origin!=="\uC790\uB3D9 \uCC44\uC810"&&J_(c,e)),r=n.grades[t],i=r&&r.score+"/"+r.maximum;X(r&&i===e.was,"\uC131\uC801 \uAE30\uB85D\uC774 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4. \uD559\uC0DD\uC744 \uB2E4\uC2DC \uC5F4\uC5B4 \uD655\uC778\uD558\uC138\uC694.");let s=r.date+" "+r.title+" "+(r.attempt||1)+"\uCC28 "+i;if(e.remove){n.grades.splice(t,1),Se(n,"\uC131\uC801 \uC0AD\uC81C",s);return}let a=Y_(e);X(["score","maximum","percentile","population"].some(c=>(r[c]??null)!==a[c]),"\uBC14\uB010 \uB0B4\uC6A9\uC774 \uC5C6\uC2B5\uB2C8\uB2E4."),Object.assign(r,a),Se(n,"\uC131\uC801 \uC815\uC815",s+" \u2192 "+a.score+"/"+a.maximum)}function Q0(n,e){let t=Zt(e.lesson),r=e.state&&e.reason||"";X(n.status==="\uB4F1\uB85D"&&t&&/^20\d\d-\d\d-\d\d$/.test(e.date)&&(!e.state||G0.includes(e.state))&&(!r||e.state==="\uACB0\uC11D"&&K0.includes(r)),"\uC218\uC5C5\uACFC \uCD9C\uACB0\uC744 \uD655\uC778\uD558\uC138\uC694."),X(e.date<=Ce()||!e.state||e.state==="\uACB0\uC11D","\uC55E\uB0A0\uC740 \uBBF8\uB9AC \uC5F0\uB77D\uBC1B\uC740 \uACB0\uC11D\uB9CC \uC801\uC744 \uC218 \uC788\uC2B5\uB2C8\uB2E4.");let i=mn(n,n.branch,t,e.date);if(!e.state){if(!i?.state)return;Se(n,"\uCD9C\uACB0",e.date+" "+t+" \uAE30\uB85D \uC9C0\uC6C0("+i.state+")"),i.state="",delete i.auto,delete i.reason,delete i.arrived;return}let s=i||{date:e.date,lesson:t,branch:n.branch};s.state=e.state,delete s.auto,delete s.reason,r&&(s.reason=r),i||n.attendance.unshift(s),Se(n,"\uCD9C\uACB0",e.date+" "+t+" "+e.state+(r?"("+r+")":"")),e.state!=="\uACB0\uC11D"&&cd(n,n.branch,t,e.date)}async function J0({branch:n,classroom:e,text:t}){Ve(n);let r=ft(n,e);X(r.length,"\uBC18 \uBA85\uB2E8\uC744 \uD655\uC778\uD558\uC138\uC694.");let i=String(t||"").split(/\r?\n/).filter(P=>P.trim()).length;X(i&&i<=200,"\uD55C \uC904\uC5D0 \uD55C \uBA85\uC529, 200\uC904 \uC774\uD558\uB85C \uBD99\uC5EC \uB123\uC73C\uC138\uC694.");let{found:s,missing:a,ambiguous:c,invalid:u}=Q_.default.readTails(t,r),l=[];await Pr([...s.keys()],async P=>{let O=await ve(he,async U=>{let N=(await Promise.all(P.map(D=>U.get(fe(n,"students",D))))).map(D=>D.data()).filter(D=>D&&D.classroom===e);for(let D of N){let V=s.get(D.id);D.tail!==V&&(D.tail=V,Se(D,"\uC785\uC2E4 \uD655\uC778","\uC804\uD654\uBC88\uD638 \uB4B7\uC790\uB9AC \uB4F1\uB85D"),U.set(fe(n,"students",D.id),D))}return N});for(let U of O)xe.set(U.id,U),l.push(U)});let p=await Sr(n,[e],l),y=ft(n),A=(await Bn(n)).enabled?y:y.filter(P=>P.classroom===e),b=ad(A),k=A.filter((P,O)=>P.classroom===e&&Bs(P.tail)&&!b[O].startsWith("n:")).map(P=>P.name);return{saved:l.length,missing:a,ambiguous:c,invalid:u,dup:k,today:p}}async function Y0(n){let e=H_.default.parse(n.replace(/^\uFEFF/,""),{skipEmptyLines:"greedy"}),[t,...r]=e.data;X(!e.errors.length&&t?.join(",")==="\uD559\uC0DD\uBC88\uD638,\uD3C9\uAC00\uAD6C\uBD84,\uC751\uC2DC\uC77C,\uC2DC\uD5D8\uBA85,\uACFC\uBAA9,\uCC28\uC218,\uD559\uAD50,\uAE30\uCD9C\uB144\uB3C4,\uC6D0\uC810\uC218,\uB9CC\uC810,\uBC31\uBD84\uC704,\uC751\uC2DC\uC778\uC6D0"&&r.length,"\uACF5\uD1B5 \uC131\uC801\uD45C CSV \uC591\uC2DD\uC744 \uD655\uC778\uD558\uC138\uC694.");let i=[...new Set(r.map(u=>u[0]))];X(i.length<=200,"200\uBA85 \uC774\uD558\uC529 \uB098\uB204\uC5B4 \uC8FC\uC138\uC694.");let s=(u,[,l,p,y,A,b,k,P,O,U,C,N])=>X_(u,{kind:l,date:p,title:y,subject:A,attempt:b,school:k,year:P,score:O,maximum:U,percentile:C,population:N,origin:"\uC131\uC801\uD45C"}),a=new Map(i.map(u=>[u,{...pt(u),grades:[...pt(u).grades],events:[]}]));for(let[u,l]of r.entries())try{s(a.get(l[0]),l)}catch(p){throw Error(u+2+"\uBC88\uC9F8 \uC904: "+p.message)}let c=0;return await Pr(i,async u=>{let l=0;await ve(he,async p=>{let y=await Promise.all(u.map(k=>p.get(mc(k)))),A=new Map(y.map(k=>[k.id,k.data()])),b=0;for(let k of r)A.has(k[0])&&(b+=s(A.get(k[0]),k));if(b)for(let k of y)p.set(k.ref,A.get(k.id));l=Math.max(l,b)}),c+=l}),{saved:c,total:r.length}}async function X0({stage:n,items:e}){X(Array.isArray(e)&&e.length&&e.length<=200,"\uACB0\uACFC\uB97C 1~200\uD589\uC529 \uC120\uD0DD\uD574 \uC8FC\uC138\uC694.");let t=[...new Set(e.map(s=>s.student))],r=s=>e.filter(a=>s.includes(a.student));Fd(new Map(t.map(s=>[s,{...pt(s),applications:structuredClone(pt(s).applications)}])),n,e,()=>{});let i=0;return await Pr(t,async s=>{let a=null,c=await ve(he,async u=>{let l=await Promise.all(s.map(b=>u.get(mc(b)))),p=new Map(l.map(b=>[b.id,b.data()]));if(a?.updates.every(b=>ud(p.get(b.id),b)))return a;let{changed:y,saved:A}=Fd(p,n,r(s),Se);for(let b of l)y.has(b.id)&&u.set(b.ref,p.get(b.id));return a={updates:[...y].map(b=>p.get(b)),saved:A}});for(let u of c.updates)xe.set(u.id,u);i+=c.saved}),{saved:i}}async function Z_(n,e){if(n==="outcome-preview")return Ve(e.branch),W_([...xe.values()],e);if(n==="outcome-save")return X0(e);if(n==="students")return[...xe.values()].sort((a,c)=>a.name.localeCompare(c.name,"ko"));if(n==="student"&&!e.action){let a=(await vt(mc(e.id))).data();return X(a,"\uD559\uC0DD \uC18C\uC18D\uC744 \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694."),xe.set(e.id,a),a}if(n==="import")return Y0(e.csv);if(n==="tails")return J0(e);if(n.startsWith("roster-"))return Od(n,e);if(n==="intake"){let a=Ve(e.branch),c="S"+(await tt(e.request)).slice(0,12).toUpperCase(),u=hc(e.name),l=fe(a,"students",c),p=Dd(c,a,u,{track:e.track,target:e.target,intake:e.note,tail:lc(e.tail),...S_(e)});Se(p,"\uC2E0\uADDC\uC0C1\uB2F4",e.note||"\uC811\uC218");let y=await ve(he,async A=>{let b=await A.get(l);return b.exists()?b.data():(A.set(l,p),p)});return xe.set(c,y),{id:c}}let t=mc(e.student);if(e.action==="enroll")return xd(pt(e.student).branch,[e.student],e.classroom);if(e.action==="leave")return Od("roster-leave",{branch:pt(e.student).branch,ids:[e.student],state:e.state,reason:e.reason});["profile","tail","transfer"].includes(e.action)&&await qn(pt(e.student).branch);let r=[],i=null,s=await ve(he,async a=>{let c=(await a.get(t)).data();if(i){let p=c?.branch===i.branch?c:(await a.get(fe(i.branch,"students",i.id))).data();if(p&&ud(p,i))return p}X(c,"\uD559\uC0DD \uC18C\uC18D\uC774 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4.");let u=c.branch,l=()=>{};if(n==="grade")X_(c,e);else if(n==="regrade")H0(c,e);else if(n==="application"){let p={...e,year:Number(e.year)},y=c.applications.find(A=>["school","campus","department","track","field","year"].every(b=>A[b]===p[b]));X((y?.revision||0)===p.revision,"\uB2E4\uB978 PC\uC5D0\uC11C \uC6D0\uC11C \uC815\uBCF4\uB97C \uBCC0\uACBD\uD588\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694."),p.firstResult&&["\uC0C1\uB2F4 \uCD94\uCC9C","\uC9C0\uC6D0 \uD655\uC815"].includes(p.state)&&(p.state="\uC811\uC218 \uC644\uB8CC"),Ld(p.firstResult??y?.firstResult,p.state),delete p.report,delete p.from,Object.assign(p,{revision:p.revision+1,band:y?.band||(e.from==="placement"?"\uBC30\uCE58\uC0C1\uB2F4":"\uC9C1\uC811 \uB4F1\uB85D")}),y?Object.assign(y,p):c.applications.unshift(p),Se(c,"\uC9C0\uC6D0",p.school+" "+p.department+(p.firstResult?" \xB7 1\uCC28 "+p.firstResult:"")+" \xB7 "+p.state)}else if(e.action==="attendance")Q0(c,e);else if(e.action==="profile")G_(c,e);else if(e.action==="link")r=await K_(a,c,e.placement),l=()=>{for(let p of r)a.set(fe(p.branch,"students",p.id),p)};else if(e.action==="consult")X(e.talk&&Pd(c,e.talk)||e.info,"\uBC14\uB010 \uB0B4\uC6A9\uC774 \uC5C6\uC2B5\uB2C8\uB2E4. \uC0C1\uB2F4 \uB0B4\uC6A9\uC744 \uC801\uAC70\uB098 \uB2E4\uC74C \uC5F0\uB77D\uC77C\uC744 \uBC14\uAFD4 \uC8FC\uC138\uC694."),e.info&&P_(c,e.info);else if(e.action==="tail")c.tail=lc(e.tail),Se(c,"\uC785\uC2E4 \uD655\uC778",c.tail?"\uC804\uD654\uBC88\uD638 \uB4B7\uC790\uB9AC \uB4F1\uB85D":"\uC804\uD654\uBC88\uD638 \uB4B7\uC790\uB9AC \uC0AD\uC81C");else if(e.action==="note")X(Pd(c,{note:e.note}),"\uBA54\uBAA8\uB97C \uC801\uC5B4 \uC8FC\uC138\uC694.");else if(e.action==="transfer"){X(_e.branch==="\uBCF8\uBD80"&&Ve(e.branch)!==u,"\uBCF8\uBD80\uC5D0\uC11C \uB2E4\uB978 \uBD84\uC6D0\uC73C\uB85C \uC774\uAD00\uD574 \uC8FC\uC138\uC694.");let p=fe(e.branch,"students",c.id),y=Zt(e.classroom)?dc(e.branch,e.classroom):"";X(!(await a.get(p)).exists(),"\uC774\uAD00\uD560 \uD559\uC0DD\uBC88\uD638\uB97C \uD655\uC778\uD558\uC138\uC694.");let A=c.status==="\uB4F1\uB85D"?await $s(a,[c]):()=>{},b=await q_(a,c),k=await z_(a,e.branch,c.id);Se(c,"\uBD84\uC6D0 \uC774\uAD00",e.branch+" \xB7 "+e.note),c.placement&&(delete c.placement,Se(c,"\uC815\uBCF4 \uC218\uC815","\uBC30\uCE58\uC0C1\uB2F4 \uC5F0\uACB0 \uD574\uC81C(\uBD84\uC6D0 \uC774\uAD00)")),c.branch=e.branch,c.pin=Je(6),c.classroom="",delete c.past,delete c.since,delete c.hidden,y?fc(c,y):(c.status="\uC0C1\uB2F4",delete c.leave),Se(c,"\uC218\uAC15\uBC18",y||"\uBBF8\uBC30\uC815"),l=()=>{a.delete(t),A(),b(),k()}}else throw Error("\uC694\uCCAD\uC744 \uD655\uC778\uD558\uC138\uC694.");return a.set(fe(c.branch,"students",c.id),c),l(),i=structuredClone(c)});for(let a of[s,...r])xe.set(a.id,a);if(["profile","tail","transfer"].includes(e.action)&&s.status==="\uB4F1\uB85D")return{today:await Sr(s.branch,[s.classroom],[s])}}var gc=new Map;async function Ud(n){let e=await fetch("https://jjsjb88-alt.github.io/transfer-rates-dashboard/"+n);if(!e.ok)throw Error("\uACBD\uC7C1\uB960 \uC790\uB8CC \uC694\uCCAD \uC2E4\uD328");return e.text()}async function Z0(n){if(n==="data.js"){let i=await Ud("data.js?v=20261217-pools");return JSON.parse(i.slice(i.indexOf("=")+1).trim().replace(/;$/,""))}let t=[...(await Ud("")).matchAll(/<script src="(data-2027[\w-]*\.js(?:\?[\w=-]+)?)"/g)].map(i=>i[1]);if(t[0]?.split("?")[0]!==n)throw Error("\uBAA8\uC9D1\uD45C \uD655\uC778 \uD544\uC694");let r={schools:{},records:[]};for(let i of await Promise.all(t.map(Ud))){let s=i.indexOf('{"schools":'),{schools:a,records:c}=JSON.parse(i.slice(s,i.indexOf("};",s)+1));if(!c.length||c.some(u=>!a[u.school]))throw Error("\uBAA8\uC9D1\uB2E8\uC704 \uBD88\uC77C\uCE58");r.records=r.records.filter(u=>!a[u.school]).concat(c),Object.assign(r.schools,a)}return r}async function eb({year:n,q:e,track:t,directory:r}){let i=n==="2027"?"data-2027.js":"data.js";gc.has(i)||gc.set(i,Z0(i).catch(()=>{throw gc.delete(i),Error("\uACBD\uC7C1\uB960 \uC790\uB8CC\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.")}));let s=await gc.get(i);if(n==="2027"&&!e&&r){let u=[...new Set(s.records.filter(l=>l.track===(t==="\uC77C\uBC18"?"general":"bachelor")).map(l=>l.school))];return{schools:u,totals:Object.fromEntries(u.map(l=>[l,s.schools[l]?.totals]))}}let a=e.replaceAll("\uB300\uD559\uAD50","\uB300").replaceAll("\uC2DD\uC601","\uC2DD\uD488\uC601\uC591").trim().split(/\s+/),c=[];for(let u of s.records){if(u.track!==(t==="\uC77C\uBC18"?"general":"bachelor"))continue;let l=admissionLabels.describe(u.school,u.major,n,t),p=[u.school,u.major,u.division,u.field,l.name,...l.tags].join(" ");if(!a.every(D=>p.includes(D)))continue;let y=n==="2027",A=y?s.schools[u.school]:null,b=y?[u.seats,u.apps,u.rate]:u["y"+n.slice(2)];if(!b)continue;let[k,P,O]=b,U=n==="2026"?s.notices?.[u.notice]:null,C="y"+n.slice(2),N=y?u.seatText||u.kind&&u.kind+" "+k+"\uBA85":u[C+"Text"]||(u.pool?.[C]?"\uACF5\uB3D9 \uCD94\uC815 \xB7 "+k+"\uBA85":u.check?.includes(C)?"\uC120\uBC1C \uBC29\uC2DD \uBBF8\uD655\uC778":"");c.push({school:u.school,major:u.major,seats:k,seatText:N,apps:P,rate:O,asof:A?.asOf||"",guide:A?.guide||U?.source||"",note:y?u.note||A?.note:U?.text})}return{year:n,track:t,total:c.length,rows:c.slice(0,100)}}async function tb(n){let e=["\uC785\uC2DC\uC815\uBCF4","\uAE30\uCD9C\uBD84\uC11D","\uBB38\uC81C\xB7\uD574\uC124","\uC218\uC5C5\uC790\uB8CC","\uBAA8\uC758\uACE0\uC0AC","\uBC30\uCE58\uC0C1\uB2F4","\uBD84\uC6D0\uC6B4\uC601"],t=ot(he,"academyLibrary");if(n.title){X(!n.bytes&&/^https:\/\//i.test(n.url),"\uD30C\uC77C\uC740 \uC0AC\uB0B4 \uB4DC\uB77C\uC774\uBE0C\uC5D0 \uC62C\uB9AC\uACE0 https \uB9C1\uD06C\uB97C \uB4F1\uB85D\uD558\uC138\uC694.");let r=pn(t,await tt(n.url));return ve(he,async i=>(await i.get(r)).exists()?{saved:!1}:(i.set(r,{title:n.title,year:n.year,category:n.category,url:n.url,branch:_e.branch}),{saved:!0}))}return{groups:e,tools:[],rows:(await dt(t)).docs.map(r=>r.data()).filter(r=>/^https:\/\//.test(r.url))}}async function nb(n,e,t){let[r,i]=n.replace(/^\/api\//,"").split("?"),s=e??Object.fromEntries(new URLSearchParams(i));if(r==="session")return Vy();if(r==="login")return Oy(s);if(r==="logout")return js();if(r==="join"||r.startsWith("student/"))return w_(r,e,t);if(X(_e,"\uBA3C\uC800 \uB85C\uADF8\uC778\uD558\uC138\uC694."),r==="kiosk-config")return s.enabled===void 0?Wy(s.branch):Hy(s.branch,s.enabled);if(r==="kiosk-pair")return Jy(s.branch,{renew:s.renew===!0});if(r==="diary"){let a=await fetch("./diary.enc",{cache:"no-cache"});if(!a.ok)throw Error("\uC77C\uC815 \uC790\uB8CC\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.");return tu(await a.text(),_e.dailyKey)}return r==="daily-settings"?{key:_e.dailyKey}:r==="class/close"?(await bd("close",s),o_(s.branch,s.classroom,s.date)):r==="class/absent"?c_(s):r==="class/sweep"?a_(s.branch):r==="class/auto"?y_(s):r==="class/settle"?r_(s.branch):r==="class/day"?{day:await yd(s.branch)}:r.startsWith("class/")?bd(r.slice(6),s):r==="materials"?s.tools?{tools:[]}:tb(s):r==="admissions"?eb(s):Z_(r,s)}window.Academy={api:nb,qr:f_,diary:Ja,calm:Ny,entryKey:ew.default.entryKey,signedIn:()=>!!_e,kiosk:{watch:Xy,rotate:Zy,claim:Yy,every:pd,pairMs:md},generator:n=>My(n||new URLSearchParams({branch:_e.branch==="\uBCF8\uBD80"?xt[0]:_e.branch}))};window.addEventListener("pageshow",n=>{n.persisted&&location.reload()});})();
