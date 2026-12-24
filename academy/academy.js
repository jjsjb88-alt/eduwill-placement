(()=>{var iw=Object.create;var Sf=Object.defineProperty;var sw=Object.getOwnPropertyDescriptor;var ow=Object.getOwnPropertyNames;var aw=Object.getPrototypeOf,cw=Object.prototype.hasOwnProperty;var io=(n,e)=>()=>(e||n((e={exports:{}}).exports,e),e.exports);var uw=(n,e,t,r)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of ow(e))!cw.call(n,i)&&i!==t&&Sf(n,i,{get:()=>e[i],enumerable:!(r=sw(e,i))||r.enumerable});return n};var Jn=(n,e,t)=>(t=n!=null?iw(aw(n)):{},uw(e||!n||!n.__esModule?Sf(t,"default",{value:n,enumerable:!0}):t,n));var Jc=io((ap,mo)=>{"use strict";(function(n){let e=["4\uB144\uC81C \uC7AC\uD559\xB7\uC218\uB8CC","4\uB144\uC81C \uC878\uC5C5(\uC608\uC815)","\uC804\uBB38\uB300 \uC7AC\uD559","\uC804\uBB38\uB300 \uC878\uC5C5(\uC608\uC815)","\uD559\uC810\uC740\uD589\uC81C","\uD574\uC678 \uB300\uD559"],t=["\uC0C1\uB2F4 \uC911","\uB4F1\uB85D \uC608\uC815","\uBCF4\uB958","\uBBF8\uB4F1\uB85D"],r={school:"\uC804\uC801\uB300",major:"\uC804\uC801\uB300 \uD559\uACFC",path:"\uD559\uB825",gpa:"\uD3C9\uC810",toeic:"\uD1A0\uC775",english:"\uC218\uB2A5 \uC601\uC5B4",math:"\uC218\uB2A5 \uC218\uD559",other:"\uAE30\uD0C0 \uBCA0\uC774\uC2A4",started:"\uC218\uAC15 \uC2DC\uC791\uC6D4"},i=S=>String(S??"").normalize("NFKC"),s=S=>String(S??"").normalize("NFC").trim().replace(/\s+/g," "),a=(S,R)=>P=>{let C=s(P);if(C.length>S)throw Error(R+"\uC740 "+S+"\uC790\uAE4C\uC9C0 \uC801\uC744 \uC218 \uC788\uC2B5\uB2C8\uB2E4.");if(/(^|\D)0\d{1,2}[\s.)\-]*\d{3,4}[\s.\-]*\d{4}(?!\d)|\d{9}/.test(i(C)))throw Error(R+" \uCE78\uC5D0 \uC804\uD654\uBC88\uD638\uAC00 \uC11E\uC5EC \uC788\uC2B5\uB2C8\uB2E4.");return C},c=(S,R)=>P=>{let C=i(P).replace(/[\s,]|점|등급/g,"");if(!C)return"";let L=Number(C);if(!Number.isInteger(L)||!S(L))throw Error(R);return L},u=S=>{let R=i(S).trim();if(!R)return"";if(!/^20\d\d-(0[1-9]|1[0-2])$/.test(R))throw Error("\uC218\uAC15 \uC2DC\uC791\uC6D4\uC740 2026-03\uCC98\uB7FC \uC801\uC5B4 \uC8FC\uC138\uC694.");return R},l={school:a(80,"\uC804\uC801\uB300"),major:a(80,"\uC804\uC801\uB300 \uD559\uACFC"),other:a(200,"\uAE30\uD0C0 \uBCA0\uC774\uC2A4"),path:S=>{let R=s(S);if(R&&!e.includes(R))throw Error("\uD559\uB825\uC744 \uBAA9\uB85D\uC5D0\uC11C \uACE8\uB77C \uC8FC\uC138\uC694.");return R},gpa:S=>{let R=i(S).replace(/\s/g,"");if(!R)return"";let[,P,,C]=/^(\d{1,3}(\.\d{1,2})?)(?:\/(4\.5|4\.3|4\.0|4|100))?$/.exec(R)||[];if(!P||Number(P)>Number(C||4.5))throw Error("\uD3C9\uC810\uC740 3.8/4.5\uCC98\uB7FC \uC801\uC5B4 \uC8FC\uC138\uC694. 100\uC810 \uB9CC\uC810\uC774\uBA74 92/100\uCC98\uB7FC \uB9CC\uC810\uAE4C\uC9C0 \uC801\uC2B5\uB2C8\uB2E4.");return R},toeic:c(S=>S>=10&&S<=990&&S%5===0,"\uD1A0\uC775\uC740 10~990\uC810, 5\uC810 \uB2E8\uC704\uB85C \uC801\uC5B4 \uC8FC\uC138\uC694."),english:c(S=>S>=1&&S<=9,"\uC218\uB2A5 \uB4F1\uAE09\uC740 1~9\uB85C \uC801\uC5B4 \uC8FC\uC138\uC694."),math:c(S=>S>=1&&S<=9,"\uC218\uB2A5 \uB4F1\uAE09\uC740 1~9\uB85C \uC801\uC5B4 \uC8FC\uC138\uC694."),started:u},g=S=>Object.fromEntries(Object.keys(l).filter(R=>S?.[R]!==void 0).map(R=>[R,l[R](S[R])]));function w(S,R,P){let C=S?.base||{};return Object.entries(g(R)).filter(([L,G])=>(C[L]??"")!==G&&(!P||G!==""&&(C[L]??"")===""))}function b(S,R,P){let C=w(S,R,P),L={...S.base};for(let[G,H]of C)H===""?delete L[G]:L[G]=H;return Object.keys(L).length?S.base=L:delete S.base,C.map(([G])=>r[G])}function A(S){let R=i(S).trim();if(/^\d\d\.1$/.test(R))return null;if(/^\d{5}(\.\d+)?$/.test(R))return new Date(Math.round((Number(R)-25569)*864e5)).toISOString().slice(0,7);let P=/^\D*(\d{4}|\d{2})\s*(?:[.\-\/]|년도?)\s*(\d{1,2})(?!\d)/.exec(R);return!P||+P[2]<1||+P[2]>12||P[1].length===2&&(+P[1]<15||+P[1]>39)?null:(P[1].length===2?"20"+P[1]:P[1])+"-"+P[2].padStart(2,"0")}function k(S){let R={},P=[],C=(G,H)=>{try{let J=l[G](H);J!==""&&(R[G]=J)}catch{P.push(r[G])}},L=G=>/^(없음|무|x|-|0|미확인|모름|해당\s*없음)?$/i.test(i(G).trim());for(let[G,H]of Object.entries(S||{}))if(!L(H))if(G==="started"){let J=A(H);J?C("started",J):P.push(r.started)}else if(G==="csat"){let J=i(H),ie=ke=>new RegExp("(^|[^\uAC00-\uD7A3])"+ke+"\\s*[:\\-]?\\s*([1-9])(?!\\d)").exec(J),re=ie("\uC601(?:\uC5B4)?"),oe=ie("\uC218(?:\uD559)?");re&&C("english",re[2]),oe&&C("math",oe[2]);let pe=[re,oe].reduce((ke,tt)=>tt?ke.replace(tt[0],tt[1]):ke,J);(!re&&!oe||!(re&&oe)&&/\d/.test(pe))&&C("other",[S.other&&!L(S.other)?s(S.other):"","\uC218\uB2A5 "+s(H)].filter(Boolean).join(" \xB7 "))}else if(G==="path"){let J=s(H),ie=e.find(re=>re===J)||(/중퇴|자퇴|제적|대학원|석사|박사/.test(J)?"":/학점\s*은행|학은제/.test(J)?"\uD559\uC810\uC740\uD589\uC81C":/전문|2년제|3년제/.test(J)?/졸|전문학사/.test(J)?"\uC804\uBB38\uB300 \uC878\uC5C5(\uC608\uC815)":"\uC804\uBB38\uB300 \uC7AC\uD559":/해외|외국/.test(J)?"\uD574\uC678 \uB300\uD559":/4년|대졸|학사|대학/.test(J)?/졸|학사/.test(J)?"4\uB144\uC81C \uC878\uC5C5(\uC608\uC815)":"4\uB144\uC81C \uC7AC\uD559\xB7\uC218\uB8CC":"");ie?C("path",ie):P.push(r.path)}else l[G]&&!(G==="other"&&R.other)&&C(G,H);return{info:R,bad:P}}let N=S=>[S?.english&&"\uC601\uC5B4 "+S.english,S?.math&&"\uC218\uD559 "+S.math].filter(Boolean).join(" \xB7 "),D=S=>S?[[S.school,S.major].filter(Boolean).join(" "),S.path,S.gpa&&"\uD3C9\uC810 "+S.gpa,S.toeic&&"\uD1A0\uC775 "+S.toeic,N(S)&&"\uC218\uB2A5 "+N(S),S.other].filter(Boolean).join(" \xB7 "):"",U=S=>S.status==="\uC0C1\uB2F4"?S.lead?.state||"\uC0C1\uB2F4 \uC911":"",x=S=>S.status==="\uC0C1\uB2F4"&&U(S)!=="\uBBF8\uB4F1\uB85D",M=S=>S.status!=="\uC0C1\uB2F4"&&S.lead?.state||U(S)==="\uBBF8\uB4F1\uB85D"?"":S.lead?.next||"",O=(S,R)=>(M(S)||"9999").localeCompare(M(R)||"9999")||(R.created||"").localeCompare(S.created||"")||S.name.localeCompare(R.name,"ko"),F=(S,R)=>S.filter(P=>M(P)&&M(P)<=R).sort(O),I=(S,R)=>{let P=new Date(Date.parse(R+"T00:00:00Z")-5184e6).toISOString().slice(0,10);return S.filter(C=>["\uC0C1\uB2F4 \uC911","\uB4F1\uB85D \uC608\uC815"].includes(U(C))&&!M(C)&&(C.created||"").slice(0,10)>=P).sort(O)},f=S=>Number(S.slice(5,7))+"/"+Number(S.slice(8));function d(S,R){let P=String(S||"").trim();if(P&&(!/^20\d\d-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(P)||P<R))throw Error("\uB2E4\uC74C \uC5F0\uB77D\uC77C\uC740 \uC624\uB298\uC774\uB098 \uADF8 \uB4A4\uB85C \uC815\uD574 \uC8FC\uC138\uC694.");return P}function p(S,R,P){let C={...R?{state:R}:{},...P&&R!=="\uBBF8\uB4F1\uB85D"?{next:P}:{}};Object.keys(C).length?S.lead=C:delete S.lead}function y(S,R,P){let C=String(R.note||"").normalize("NFC").trim(),L=M(S),G=U(S);if(C.length>2e3)throw Error("\uC0C1\uB2F4 \uB0B4\uC6A9\uC740 2,000\uC790\uAE4C\uC9C0 \uC801\uC744 \uC218 \uC788\uC2B5\uB2C8\uB2E4.");if(R.state&&!t.includes(R.state))throw Error("\uC9C4\uD589 \uC0C1\uD0DC\uB97C \uD655\uC778\uD558\uC138\uC694.");let H=R.next!==void 0?d(R.next,P):C&&L<=P?"":L,J=G&&(R.state||(G==="\uBBF8\uB4F1\uB85D"&&R.next?t[0]:G));if(J==="\uBBF8\uB4F1\uB85D"&&R.next)throw Error("\uBBF8\uB4F1\uB85D\uC73C\uB85C \uB05D\uB0B4\uBA74 \uB2E4\uC74C \uC5F0\uB77D\uC77C\uC744 \uB458 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uB0A0\uC9DC\uB97C \uC9C0\uC6B0\uAC70\uB098 \uC9C4\uD589 \uC0C1\uD0DC\uB97C \uBCF4\uB958\uB85C \uACE0\uB974\uC138\uC694.");let ie=[C,J!==G?G+" \u2192 "+J:"",R.next!==void 0&&H!==L?H?"\uB2E4\uC74C \uC5F0\uB77D "+f(H):"\uB2E4\uC74C \uC5F0\uB77D\uC77C \uC9C0\uC6C0":""].filter(Boolean);return ie.length&&p(S,J,H),ie.join(" \xB7 ")}function _(S,R){let P=U(S);return!P||P===R?"":(p(S,R,M(S)),P+" \u2192 "+R)}let v=["\uBD84\uC6D0","\uD569\uACA9\uC5F0\uB3C4","\uC774\uB984","\uD3F0_\uB124\uC790\uB9AC","\uD1A0\uC775","\uC218\uB2A5","\uAE30\uD0C0","\uC218\uAC15\uAC1C\uC6D4","\uC2DC\uC791\uC6D4","\uC804\uC801\uB300","\uD559\uACFC","\uD569\uACA9\uC21C\uBC88","\uD569\uACA9\uB300\uD559","\uD569\uACA9\uD559\uACFC","\uD569\uACA9\uB300\uD559_\uC6D0\uBB38","\uCD9C\uCC98"],E=S=>S.base?.started||((S.events||[]).some(R=>R.category==="\uC2E0\uADDC\uC0C1\uB2F4")?(S.events.filter(R=>R.category==="\uC218\uAC15\uBC18"&&R.note!=="\uBBF8\uBC30\uC815").at(-1)?.day||"").slice(0,7):"");function W(S,R,P){let C=E(S),L=[R+"-01",P.slice(0,7),S.status==="\uB4F1\uB85D"?"":(S.leave?.date||"").slice(0,7)].filter(Boolean).sort()[0];if(!C)return"";let G=(+L.slice(0,4)-+C.slice(0,4))*12+ +L.slice(5)-+C.slice(5)+1;return G>=1&&G<=36?G:""}let j={\uAC74\uB300:"\uAC74\uAD6D\uB300",\uC678\uB300:"\uD55C\uAD6D\uC678\uB300",\uC2DC\uB9BD\uB300:"\uC11C\uC6B8\uC2DC\uB9BD\uB300",\uD56D\uACF5\uB300:"\uD55C\uAD6D\uD56D\uACF5\uB300",\uBC29\uD1B5\uB300:"\uD55C\uAD6D\uBC29\uC1A1\uD1B5\uC2E0\uB300",\uBC29\uC1A1\uB300:"\uD55C\uAD6D\uBC29\uC1A1\uD1B5\uC2E0\uB300",\uC2E0\uAD6C\uC804\uBB38\uB300:"\uC2E0\uAD6C\uB300",\uB3D9\uC591\uBBF8\uB798:"\uB3D9\uC591\uBBF8\uB798\uB300",\uC778\uD558\uACF5\uC804:"\uC778\uD558\uACF5\uC5C5\uC804\uBB38\uB300\uD559"},X=/^(전문|사이버|지방|해외|외국|국립|사립|일반|여자|경찰|장신|감신|서울신)대$|([^항]공|[^동]의|체)대$/,z=/^(서울|글로벌|글로컬|국제|미래|천안|죽전|세종|안성|다빈치|용인|수원|원주|WISE|ERICA)$/i,ue={\uAE00:"\uAE00\uB85C\uBC8C",\uC640\uC774\uC988:"WISE",\uC5D0\uB9AC\uCE74:"ERICA"},K=S=>{let R=s(S).replace(/\s*캠(퍼스)?$/,"");return ue[R]||(/^(wise|erica)$/i.test(R)?R.toUpperCase():R)};function ne(S){let R=j[S]||S;return!/^[가-힣A-Za-z]{2,}대$/.test(R)||X.test(R)?R:R.replace(/(전문|폴리텍)대$/,"$1\uB300\uD559").replace(/여대$/,"\uC5EC\uC790\uB300").replace(/외대$/,"\uC678\uAD6D\uC5B4\uB300").replace(/과기대$/,"\uACFC\uD559\uAE30\uC220\uB300").replace(/교대$/,"\uAD50\uC721\uB300").replace(/예대$/,"\uC608\uC220\uB300").replace(/대$/,"\uB300\uD559\uAD50")}function ee(S,R=""){let P=s(S).replace(/카톨릭/g,"\uAC00\uD1A8\uB9AD").replace(/\s*\([234]년제\)$/,"");if(/^(학은제|학점\s*은행)/.test(P))return"\uD559\uC810\uC740\uD589\uC81C";let C=/^(.+?대(?:학교)?)\s*\(?\s*([가-힣A-Za-z0-9]+?)(\s*캠(?:퍼스)?)?\s*\)?$/.exec(P),L=C&&(C[3]||z.test(K(C[2])))?K(C[2]):"",G=K(R)||L;return ne(L?C[1]:P)+(G?"("+G+"\uCEA0\uD37C\uC2A4)":"")}function Ie(S,R,P){let C=[];for(let L of[...S].sort((G,H)=>G.branch.localeCompare(H.branch,"ko")||G.name.localeCompare(H.name,"ko")||G.id.localeCompare(H.id))){let G=L.base||{};(L.applications||[]).filter(J=>J.year===R&&["\uD569\uACA9","\uCD94\uAC00\uD569\uACA9"].includes(J.state)).reverse().map(J=>[ee(J.school,J.campus),J.department||"\uBBF8\uD655\uC778",J.school+(J.campus?" "+J.campus:"")]).filter((J,ie,re)=>re.findIndex(oe=>oe[0]===J[0]&&oe[1]===J[1])===ie).forEach(([J,ie,re],oe)=>C.push([L.branch,R,L.name,L.tail||"",G.toeic||"",N(G),G.other||"\uBBF8\uD655\uC778",W(L,R,P),E(L)?+E(L).slice(5):"",G.school?ee(G.school):G.path==="\uD559\uC810\uC740\uD589\uC81C"?G.path:"\uBBF8\uD655\uC778",G.major||"\uBBF8\uD655\uC778",oe+1,J,ie,re,"\uD559\uC0AC\uC6B4\uC601\uC2E4 "+P]))}return[v,...C]}let _e=S=>'"'+String(S??"").replace(/^(\s*[=+@-])/,"'$1").replaceAll('"','""')+'"',q={PATHS:e,STATES:t,LABEL:r,clean:g,changes:w,apply:b,read:k,csat:N,summary:D,stateOf:U,nextOf:M,open:x,byNext:O,due:F,undated:I,nextDay:d,talk:y,turn:_,startOf:E,monthsOf:W,official:ee,results:Ie,csv:S=>"\uFEFF"+S.map(R=>R.map(_e).join(",")).join(`\r
`)};typeof mo=="object"&&mo.exports?mo.exports=q:n.ConsultPlan=q})(typeof globalThis=="object"?globalThis:ap)});var $i=io((cp,Vr)=>{"use strict";(function(n){let e=typeof Vr=="object"&&Vr.exports?Jc():n.ConsultPlan,t=f=>String(f||"").normalize("NFC").replace(/\s+/g,"").toLowerCase(),r=f=>t(f).replace(/^([가-힣]{2,})[^가-힣].*$/,"$1"),i=(f,d)=>"n:"+r(f)+":"+d,s=f=>String(f??"").trim().normalize("NFC").replace(/\s+/g," "),a=f=>{let d=String(f??"").replace(/\D/g,"");return d.length>=4?d.slice(-4):""},c=f=>String(f).normalize("NFKC"),u=f=>(c(f).match(/\p{Nd}/gu)||[]).length,l=f=>f.replace(/\p{Nd}/gu,"*"),g=f=>[f.name,f.tail?"\uB05D "+f.tail:"\uB4B7\uC790\uB9AC \uC5C6\uC74C",f.status==="\uB4F1\uB85D"?f.classroom:f.status].filter(Boolean).join(" \xB7 ");function w(f,d){f.id=d.id;let p=f.tail&&f.tail!==d.tail,y=f.placement&&!d.placement;d.placement&&(f.placement=""),f.adds=f.info?e.changes(d,f.info,!0):[];let _=[p?d.tail?"\uB4B7\uC790\uB9AC "+d.tail+" \u2192 "+f.tail:"\uB4B7\uC790\uB9AC \uB4F1\uB85D":"",y?"\uBC30\uCE58\uC0C1\uB2F4 \uC5F0\uACB0":"",f.adds.length?"\uC0C1\uB2F4 \uC815\uBCF4 \uCD94\uAC00":""].filter(Boolean);d.status!=="\uB4F1\uB85D"?(f.kind=d.status==="\uC0C1\uB2F4"?"enroll":"back",f.note=[d.status+" \u2192 \uB4F1\uB85D",..._].join(" \xB7 ")):t(d.classroom)!==t(f.classroom)?(f.kind="move",f.note=[d.classroom+" \u2192 "+f.classroom,..._].join(" \xB7 ")):(f.kind=_.length?"update":"same",f.note=_.join(" \xB7 "))}function b(f,d,p=[]){let y=[],_=new Map,v=new Set(d.map(z=>z.placement).filter(Boolean));f.forEach((z,ue)=>{let K={row:ue+1,name:s(z.name),tail:a(z.tail),classroom:s(z.classroom),placement:z.placement||"",id:"",kind:"new",note:"",options:[]};y.push(K);let ne=z.info?e.read(z.info):null;ne&&Object.keys(ne.info).length&&(K.info=ne.info),ne?.bad.length&&(K.bad=ne.bad);let ee=L=>{K.kind="skip",K.note=L};if(!K.name)return ee("\uC774\uB984 \uC5C6\uC74C");if(!K.classroom)return ee("\uBC18 \uC5C6\uC74C");if(u(K.name)>3||u(K.classroom)>6){for(let L of["name","classroom"])K[L]=l(K[L]);return ee("\uC774\uB984\uC774\uB098 \uBC18 \uCE78\uC5D0 \uC804\uD654\uBC88\uD638\uAC00 \uC11E\uC5EC \uC788\uC74C")}if(z.odd)return ee("\uC22B\uC790\uAC00 \uB458\uC774\uB77C \uBC88\uD638\uC640 \uBC18\uC744 \uAD6C\uBCC4\uD560 \uC218 \uC5C6\uC74C \xB7 \uC804\uD654\uBC88\uD638\uB97C \uBD99\uC5EC \uC4F0\uAC70\uB098 \uCE78\uC744 \uD0ED\uC73C\uB85C \uB098\uB220 \uC8FC\uC138\uC694");if((c(K.classroom).match(/\d{4,}/g)||[]).some(L=>!/^20\d\d$/.test(L))&&!d.some(L=>t(L.classroom)===t(K.classroom)))return K.classroom=l(K.classroom),ee("\uBC18 \uC774\uB984\uC5D0 \uB124 \uC790\uB9AC \uC22B\uC790\uAC00 \uC788\uC74C \xB7 \uBC88\uD638 \uC77C\uBD80\uAC00 \uC11E\uC600\uB294\uC9C0 \uD655\uC778\uD558\uC138\uC694");let Ie=t(K.name),_e=_.get(Ie+"|"+K.tail);if(_e)return ee(t(_e.classroom)===t(K.classroom)?"\uBA85\uB2E8\uC5D0 \uB450 \uBC88 \uC788\uC74C":K.tail?"\uD55C \uD559\uC0DD\uC740 \uD55C \uBC18\uB9CC \uB4F1\uB85D\uB429\uB2C8\uB2E4("+_e.row+"\uBC88\uC9F8 \uC904 "+_e.classroom+")":"\uC774\uB984\uC774 \uAC19\uC740 \uC904\uC774 \uB610 \uC788\uC74C \xB7 \uB4B7\uC790\uB9AC\uB97C \uB123\uC5B4 \uAD6C\uBCC4\uD558\uC138\uC694");if(_.set(Ie+"|"+K.tail,K),z.theirs&&(K.note="\uBCF4\uD638\uC790 \uBC88\uD638\uB85C \uC801\uD600 \uC788\uC5B4 \uB4B7\uC790\uB9AC\uB294 \uB123\uC9C0 \uC54A\uC74C"),!K.placement&&K.tail){let L=p.filter(G=>t(G.name)===Ie&&G.tail===K.tail);L.length===1&&!v.has(L[0].id)&&(K.placement=L[0].id)}let Se=d.filter(L=>t(L.name)===Ie),q=[d.find(L=>z.placement&&L.placement===z.placement),...Se.filter(L=>K.tail&&L.tail===K.tail)].filter(Boolean),S=Se.filter(L=>!K.tail||!L.tail),R=S.filter(L=>L.status==="\uB4F1\uB85D"&&t(L.classroom)===t(K.classroom)),P=!q.length&&K.tail?d.filter(L=>t(L.name)!==Ie&&L.tail===K.tail&&L.status==="\uB4F1\uB85D"&&t(L.classroom)===t(K.classroom)):[];K.options=[...Se,...P].map(L=>({id:L.id,label:g(L)}));let C=new Set(q).size===1?q[0]:!q.length&&R.length===1&&Se.length===1?R[0]:null;C?(w(K,C),K.options=[]):Se.length?(!q.length&&!S.length&&(K.apart=Se.map(L=>L.id)),K.kind="ask",K.note=q.length||S.length?"\uC774\uB984\uC774 \uAC19\uC740 \uD559\uC0DD\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uAC19\uC740 \uD559\uC0DD\uC778\uC9C0 \uACE8\uB77C \uC8FC\uC138\uC694.":"\uC774\uB984\uC774 \uAC19\uACE0 \uB4B7\uC790\uB9AC\uAC00 \uB2E4\uB978 \uD559\uC0DD\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uBC88\uD638\uAC00 \uBC14\uB010 \uAC19\uC740 \uD559\uC0DD\uC778\uC9C0 \uACE8\uB77C \uC8FC\uC138\uC694."):P.length&&(K.kind="ask",K.note="\uAC19\uC740 \uBC18\uC5D0 \uB4B7\uC790\uB9AC\uAC00 \uAC19\uC740 \uD559\uC0DD\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC774\uB984\uC744 \uC798\uBABB \uC801\uC740 \uAC19\uC740 \uD559\uC0DD\uC778\uC9C0 \uACE8\uB77C \uC8FC\uC138\uC694.")});for(let z of y)z.kind==="new"&&!z.tail&&!z.placement&&y.some(ue=>ue!==z&&ue.kind!=="skip"&&t(ue.name)===t(z.name))&&Object.assign(z,{kind:"skip",note:"\uC774\uB984\uC774 \uAC19\uC740 \uC904\uC774 \uB610 \uC788\uC74C \xB7 \uB4B7\uC790\uB9AC\uB97C \uB123\uC5B4 \uAD6C\uBCC4\uD558\uC138\uC694",options:[]});let E=new Set;for(let z of y)if(z.id)if(E.has(z.id)){let ue=d.find(K=>K.id===z.id);delete z.adds,Object.assign(z,{id:"",kind:"ask",note:"\uC704\uC758 \uB2E4\uB978 \uC904\uC774 \uC774\uBBF8 \uC774 \uD559\uC0DD\uC785\uB2C8\uB2E4.",options:[{id:ue.id,label:g(ue)}]})}else E.add(z.id);for(let z of y)z.kind==="ask"&&z.apart?.every(ue=>E.has(ue))?Object.assign(z,{kind:"new",note:"\uC774\uB984\uC774 \uAC19\uC740 \uB2E4\uB978 \uD559\uC0DD \uC788\uC74C"}):delete z.apart;let W=new Set(y.filter(z=>z.kind!=="skip").map(z=>t(z.classroom))),j=new Set(y.map(z=>t(z.name))),X=d.filter(z=>z.status==="\uB4F1\uB85D"&&W.has(t(z.classroom))&&!E.has(z.id)&&!j.has(t(z.name)));return{items:y,missing:X}}function A(f,d,p){if(!d||d==="skip")return d?{...f,kind:"skip",note:"\uAC74\uB108\uB6F0\uAE30"}:f;let y={...f};return d==="new"?Object.assign(y,{kind:"new",id:"",fresh:!0,note:"\uC0C8 \uD559\uC0DD\uC73C\uB85C \uB4F1\uB85D"}):(w(y,p.find(_=>_.id===d)),y)}let k=["new","enroll","back","move","update"],N=f=>f.filter(d=>k.includes(d.kind)).map(({row:d,id:p,name:y,tail:_,classroom:v,placement:E,info:W,fresh:j,apart:X})=>({row:d,...p?{id:p}:{},name:y,tail:_,classroom:v,...E?{placement:E}:{},...W?{info:W}:{},...p?{}:j?{fresh:!0}:X?{apart:X}:{}})),D="(?:\\+?82[\\s.)-]*0?\\d{1,2}|0\\d{1,2}|1[016789])[\\s.)-]*\\d{3,4}[\\s.-]*\\d{4}|(?!(?:19|20)\\d{6}(?!\\d))\\d{4}[.-]?\\d{4}",U=new RegExp("^(?:"+D+"|\\d{4})$"),x=new RegExp("(^|\\D)(?:"+D+")(?!\\d)","g");function M(f,d){let p=new Map,y=[],_=[],v=[],E=d.map(W=>({id:W.id,name:t(W.name),at:new RegExp([...t(W.name)].map(j=>j.replace(/[.*+?^${}()|[\]\\\/]/,"\\$&")).join("\\s*"),"i")}));for(let W of String(f||"").split(/\r?\n/).map(j=>j.trim()).filter(Boolean)){let j=c(W.replace(/[‐-―−ㅡ]/g,"-")).replace(/^\d{1,3}(?:[.)]\s*|\s+)(?=[^\d\s])/,""),X=E.flatMap(ne=>{let ee=ne.at.exec(j);if(!ee)return[];let Ie=[j.slice(0,ee.index),j.slice(ee.index+ee[0].length)].map(_e=>_e.replace(/^[\s,:;/|()=-]+|[\s,:;/|()]+$/g,"")).filter(Boolean);return Ie.length===1&&U.test(Ie[0])?[{...ne,tail:Ie[0].replace(/\D/g,"").slice(-4)}]:[]}),z=Math.max(0,...X.map(ne=>ne.name.length)),ue=X.filter(ne=>ne.name.length===z);if(ue.length===1){p.set(ue[0].id,ue[0].tail);continue}let K=j.replace(x,"$1 ").split(/[\s,]+/).filter(ne=>/[^\d+().:;/|=-]/.test(ne)).join("").replace(/\d{4,}$/,"");ue.length?_.push(K):!K||j.replace(/\D/g,"").length<4||E.some(ne=>ne.name===t(K))?v.push(K||"(\uC774\uB984 \uC5C6\uC74C)"):y.push(K)}return{found:p,missing:y,ambiguous:_,invalid:v}}function O(f,d,p){let y=new Set(d.map(v=>v.placement).filter(Boolean)),_={found:[],unsure:[],none:[]};for(let v of f){let E=r(v.name),W=d.filter(X=>X.id!==v.id&&r(X.name)===E),j=p.filter(X=>v.placement?X.id===v.placement:r(X.name)===E&&!y.has(X.id)&&!W.some(z=>z.tail&&z.tail===X.tail));j.some(X=>X.tail)?j.length>1||W.some(X=>!v.placement&&!X.tail&&!X.placement||X.status==="\uB4F1\uB85D"&&X.classroom===v.classroom&&t(X.name)===t(v.name))?_.unsure.push(v.name):_.found.push({id:v.id,name:v.name,tail:j[0].tail}):_.none.push(v.name)}return _}function F(f){let d=p=>Number(/\d{2,4}/.exec(p)?.[0]||0)%100;return f.filter(p=>/재원|명단|명부/.test(p)&&!/퇴원|휴원|합격|상담|대기/.test(p)).sort((p,y)=>d(y)-d(p))[0]||f[0]}let I={norm:t,ownName:r,entryKey:i,tailOf:a,plan:b,choose:A,toSave:N,describe:g,readTails:M,findTails:O,rosterSheet:F,DOING:k};typeof Vr=="object"&&Vr.exports?Vr.exports=I:n.RosterPlan=I})(cp)});var Ny=io((Py,Cy)=>{var ky=(function(){var n=function(x,M){var O=236,F=17,I=x,f=t[M],d=null,p=0,y=null,_=[],v={},E=function(q,S){p=I*4+17,d=(function(R){for(var P=new Array(R),C=0;C<R;C+=1){P[C]=new Array(R);for(var L=0;L<R;L+=1)P[C][L]=null}return P})(p),W(0,0),W(p-7,0),W(0,p-7),z(),X(),K(q,S),I>=7&&ue(q),y==null&&(y=Ie(I,f,_)),ne(y,S)},W=function(q,S){for(var R=-1;R<=7;R+=1)if(!(q+R<=-1||p<=q+R))for(var P=-1;P<=7;P+=1)S+P<=-1||p<=S+P||(0<=R&&R<=6&&(P==0||P==6)||0<=P&&P<=6&&(R==0||R==6)||2<=R&&R<=4&&2<=P&&P<=4?d[q+R][S+P]=!0:d[q+R][S+P]=!1)},j=function(){for(var q=0,S=0,R=0;R<8;R+=1){E(!0,R);var P=i.getLostPoint(v);(R==0||q>P)&&(q=P,S=R)}return S},X=function(){for(var q=8;q<p-8;q+=1)d[q][6]==null&&(d[q][6]=q%2==0);for(var S=8;S<p-8;S+=1)d[6][S]==null&&(d[6][S]=S%2==0)},z=function(){for(var q=i.getPatternPosition(I),S=0;S<q.length;S+=1)for(var R=0;R<q.length;R+=1){var P=q[S],C=q[R];if(d[P][C]==null)for(var L=-2;L<=2;L+=1)for(var G=-2;G<=2;G+=1)L==-2||L==2||G==-2||G==2||L==0&&G==0?d[P+L][C+G]=!0:d[P+L][C+G]=!1}},ue=function(q){for(var S=i.getBCHTypeNumber(I),R=0;R<18;R+=1){var P=!q&&(S>>R&1)==1;d[Math.floor(R/3)][R%3+p-8-3]=P}for(var R=0;R<18;R+=1){var P=!q&&(S>>R&1)==1;d[R%3+p-8-3][Math.floor(R/3)]=P}},K=function(q,S){for(var R=f<<3|S,P=i.getBCHTypeInfo(R),C=0;C<15;C+=1){var L=!q&&(P>>C&1)==1;C<6?d[C][8]=L:C<8?d[C+1][8]=L:d[p-15+C][8]=L}for(var C=0;C<15;C+=1){var L=!q&&(P>>C&1)==1;C<8?d[8][p-C-1]=L:C<9?d[8][15-C-1+1]=L:d[8][15-C-1]=L}d[p-8][8]=!q},ne=function(q,S){for(var R=-1,P=p-1,C=7,L=0,G=i.getMaskFunction(S),H=p-1;H>0;H-=2)for(H==6&&(H-=1);;){for(var J=0;J<2;J+=1)if(d[P][H-J]==null){var ie=!1;L<q.length&&(ie=(q[L]>>>C&1)==1);var re=G(P,H-J);re&&(ie=!ie),d[P][H-J]=ie,C-=1,C==-1&&(L+=1,C=7)}if(P+=R,P<0||p<=P){P-=R,R=-R;break}}},ee=function(q,S){for(var R=0,P=0,C=0,L=new Array(S.length),G=new Array(S.length),H=0;H<S.length;H+=1){var J=S[H].dataCount,ie=S[H].totalCount-J;P=Math.max(P,J),C=Math.max(C,ie),L[H]=new Array(J);for(var re=0;re<L[H].length;re+=1)L[H][re]=255&q.getBuffer()[re+R];R+=J;var oe=i.getErrorCorrectPolynomial(ie),pe=a(L[H],oe.getLength()-1),ke=pe.mod(oe);G[H]=new Array(oe.getLength()-1);for(var re=0;re<G[H].length;re+=1){var tt=re+ke.getLength()-G[H].length;G[H][re]=tt>=0?ke.getAt(tt):0}}for(var Ce=0,re=0;re<S.length;re+=1)Ce+=S[re].totalCount;for(var Le=new Array(Ce),Oe=0,re=0;re<P;re+=1)for(var H=0;H<S.length;H+=1)re<L[H].length&&(Le[Oe]=L[H][re],Oe+=1);for(var re=0;re<C;re+=1)for(var H=0;H<S.length;H+=1)re<G[H].length&&(Le[Oe]=G[H][re],Oe+=1);return Le},Ie=function(q,S,R){for(var P=c.getRSBlocks(q,S),C=u(),L=0;L<R.length;L+=1){var G=R[L];C.put(G.getMode(),4),C.put(G.getLength(),i.getLengthInBits(G.getMode(),q)),G.write(C)}for(var H=0,L=0;L<P.length;L+=1)H+=P[L].dataCount;if(C.getLengthInBits()>H*8)throw"code length overflow. ("+C.getLengthInBits()+">"+H*8+")";for(C.getLengthInBits()+4<=H*8&&C.put(0,4);C.getLengthInBits()%8!=0;)C.putBit(!1);for(;!(C.getLengthInBits()>=H*8||(C.put(O,8),C.getLengthInBits()>=H*8));)C.put(F,8);return ee(C,P)};v.addData=function(q,S){S=S||"Byte";var R=null;switch(S){case"Numeric":R=l(q);break;case"Alphanumeric":R=g(q);break;case"Byte":R=w(q);break;case"Kanji":R=b(q);break;default:throw"mode:"+S}_.push(R),y=null},v.isDark=function(q,S){if(q<0||p<=q||S<0||p<=S)throw q+","+S;return d[q][S]},v.getModuleCount=function(){return p},v.make=function(){if(I<1){for(var q=1;q<40;q++){for(var S=c.getRSBlocks(q,f),R=u(),P=0;P<_.length;P++){var C=_[P];R.put(C.getMode(),4),R.put(C.getLength(),i.getLengthInBits(C.getMode(),q)),C.write(R)}for(var L=0,P=0;P<S.length;P++)L+=S[P].dataCount;if(R.getLengthInBits()<=L*8)break}I=q}E(!1,j())},v.createTableTag=function(q,S){q=q||2,S=typeof S>"u"?q*4:S;var R="";R+='<table style="',R+=" border-width: 0px; border-style: none;",R+=" border-collapse: collapse;",R+=" padding: 0px; margin: "+S+"px;",R+='">',R+="<tbody>";for(var P=0;P<v.getModuleCount();P+=1){R+="<tr>";for(var C=0;C<v.getModuleCount();C+=1)R+='<td style="',R+=" border-width: 0px; border-style: none;",R+=" border-collapse: collapse;",R+=" padding: 0px; margin: 0px;",R+=" width: "+q+"px;",R+=" height: "+q+"px;",R+=" background-color: ",R+=v.isDark(P,C)?"#000000":"#ffffff",R+=";",R+='"/>';R+="</tr>"}return R+="</tbody>",R+="</table>",R},v.createSvgTag=function(q,S,R,P){var C={};typeof arguments[0]=="object"&&(C=arguments[0],q=C.cellSize,S=C.margin,R=C.alt,P=C.title),q=q||2,S=typeof S>"u"?q*4:S,R=typeof R=="string"?{text:R}:R||{},R.text=R.text||null,R.id=R.text?R.id||"qrcode-description":null,P=typeof P=="string"?{text:P}:P||{},P.text=P.text||null,P.id=P.text?P.id||"qrcode-title":null;var L=v.getModuleCount()*q+S*2,G,H,J,ie,re="",oe;for(oe="l"+q+",0 0,"+q+" -"+q+",0 0,-"+q+"z ",re+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',re+=C.scalable?"":' width="'+L+'px" height="'+L+'px"',re+=' viewBox="0 0 '+L+" "+L+'" ',re+=' preserveAspectRatio="xMinYMin meet"',re+=P.text||R.text?' role="img" aria-labelledby="'+_e([P.id,R.id].join(" ").trim())+'"':"",re+=">",re+=P.text?'<title id="'+_e(P.id)+'">'+_e(P.text)+"</title>":"",re+=R.text?'<description id="'+_e(R.id)+'">'+_e(R.text)+"</description>":"",re+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',re+='<path d="',J=0;J<v.getModuleCount();J+=1)for(ie=J*q+S,G=0;G<v.getModuleCount();G+=1)v.isDark(J,G)&&(H=G*q+S,re+="M"+H+","+ie+oe);return re+='" stroke="transparent" fill="black"/>',re+="</svg>",re},v.createDataURL=function(q,S){q=q||2,S=typeof S>"u"?q*4:S;var R=v.getModuleCount()*q+S*2,P=S,C=R-S;return U(R,R,function(L,G){if(P<=L&&L<C&&P<=G&&G<C){var H=Math.floor((L-P)/q),J=Math.floor((G-P)/q);return v.isDark(J,H)?0:1}else return 1})},v.createImgTag=function(q,S,R){q=q||2,S=typeof S>"u"?q*4:S;var P=v.getModuleCount()*q+S*2,C="";return C+="<img",C+=' src="',C+=v.createDataURL(q,S),C+='"',C+=' width="',C+=P,C+='"',C+=' height="',C+=P,C+='"',R&&(C+=' alt="',C+=_e(R),C+='"'),C+="/>",C};var _e=function(q){for(var S="",R=0;R<q.length;R+=1){var P=q.charAt(R);switch(P){case"<":S+="&lt;";break;case">":S+="&gt;";break;case"&":S+="&amp;";break;case'"':S+="&quot;";break;default:S+=P;break}}return S},Se=function(q){var S=1;q=typeof q>"u"?S*2:q;var R=v.getModuleCount()*S+q*2,P=q,C=R-q,L,G,H,J,ie,re={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},oe={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},pe="";for(L=0;L<R;L+=2){for(H=Math.floor((L-P)/S),J=Math.floor((L+1-P)/S),G=0;G<R;G+=1)ie="\u2588",P<=G&&G<C&&P<=L&&L<C&&v.isDark(H,Math.floor((G-P)/S))&&(ie=" "),P<=G&&G<C&&P<=L+1&&L+1<C&&v.isDark(J,Math.floor((G-P)/S))?ie+=" ":ie+="\u2588",pe+=q<1&&L+1>=C?oe[ie]:re[ie];pe+=`
`}return R%2&&q>0?pe.substring(0,pe.length-R-1)+Array(R+1).join("\u2580"):pe.substring(0,pe.length-1)};return v.createASCII=function(q,S){if(q=q||1,q<2)return Se(S);q-=1,S=typeof S>"u"?q*2:S;var R=v.getModuleCount()*q+S*2,P=S,C=R-S,L,G,H,J,ie=Array(q+1).join("\u2588\u2588"),re=Array(q+1).join("  "),oe="",pe="";for(L=0;L<R;L+=1){for(H=Math.floor((L-P)/q),pe="",G=0;G<R;G+=1)J=1,P<=G&&G<C&&P<=L&&L<C&&v.isDark(H,Math.floor((G-P)/q))&&(J=0),pe+=J?ie:re;for(H=0;H<q;H+=1)oe+=pe+`
`}return oe.substring(0,oe.length-1)},v.renderTo2dContext=function(q,S){S=S||2;for(var R=v.getModuleCount(),P=0;P<R;P++)for(var C=0;C<R;C++)q.fillStyle=v.isDark(P,C)?"black":"white",q.fillRect(P*S,C*S,S,S)},v};n.stringToBytesFuncs={default:function(x){for(var M=[],O=0;O<x.length;O+=1){var F=x.charCodeAt(O);M.push(F&255)}return M}},n.stringToBytes=n.stringToBytesFuncs.default,n.createStringToBytes=function(x,M){var O=(function(){for(var I=N(x),f=function(){var X=I.read();if(X==-1)throw"eof";return X},d=0,p={};;){var y=I.read();if(y==-1)break;var _=f(),v=f(),E=f(),W=String.fromCharCode(y<<8|_),j=v<<8|E;p[W]=j,d+=1}if(d!=M)throw d+" != "+M;return p})(),F=63;return function(I){for(var f=[],d=0;d<I.length;d+=1){var p=I.charCodeAt(d);if(p<128)f.push(p);else{var y=O[I.charAt(d)];typeof y=="number"?(y&255)==y?f.push(y):(f.push(y>>>8),f.push(y&255)):f.push(F)}}return f}};var e={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},t={L:1,M:0,Q:3,H:2},r={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},i=(function(){var x=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],M=1335,O=7973,F=21522,I={},f=function(d){for(var p=0;d!=0;)p+=1,d>>>=1;return p};return I.getBCHTypeInfo=function(d){for(var p=d<<10;f(p)-f(M)>=0;)p^=M<<f(p)-f(M);return(d<<10|p)^F},I.getBCHTypeNumber=function(d){for(var p=d<<12;f(p)-f(O)>=0;)p^=O<<f(p)-f(O);return d<<12|p},I.getPatternPosition=function(d){return x[d-1]},I.getMaskFunction=function(d){switch(d){case r.PATTERN000:return function(p,y){return(p+y)%2==0};case r.PATTERN001:return function(p,y){return p%2==0};case r.PATTERN010:return function(p,y){return y%3==0};case r.PATTERN011:return function(p,y){return(p+y)%3==0};case r.PATTERN100:return function(p,y){return(Math.floor(p/2)+Math.floor(y/3))%2==0};case r.PATTERN101:return function(p,y){return p*y%2+p*y%3==0};case r.PATTERN110:return function(p,y){return(p*y%2+p*y%3)%2==0};case r.PATTERN111:return function(p,y){return(p*y%3+(p+y)%2)%2==0};default:throw"bad maskPattern:"+d}},I.getErrorCorrectPolynomial=function(d){for(var p=a([1],0),y=0;y<d;y+=1)p=p.multiply(a([1,s.gexp(y)],0));return p},I.getLengthInBits=function(d,p){if(1<=p&&p<10)switch(d){case e.MODE_NUMBER:return 10;case e.MODE_ALPHA_NUM:return 9;case e.MODE_8BIT_BYTE:return 8;case e.MODE_KANJI:return 8;default:throw"mode:"+d}else if(p<27)switch(d){case e.MODE_NUMBER:return 12;case e.MODE_ALPHA_NUM:return 11;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 10;default:throw"mode:"+d}else if(p<41)switch(d){case e.MODE_NUMBER:return 14;case e.MODE_ALPHA_NUM:return 13;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 12;default:throw"mode:"+d}else throw"type:"+p},I.getLostPoint=function(d){for(var p=d.getModuleCount(),y=0,_=0;_<p;_+=1)for(var v=0;v<p;v+=1){for(var E=0,W=d.isDark(_,v),j=-1;j<=1;j+=1)if(!(_+j<0||p<=_+j))for(var X=-1;X<=1;X+=1)v+X<0||p<=v+X||j==0&&X==0||W==d.isDark(_+j,v+X)&&(E+=1);E>5&&(y+=3+E-5)}for(var _=0;_<p-1;_+=1)for(var v=0;v<p-1;v+=1){var z=0;d.isDark(_,v)&&(z+=1),d.isDark(_+1,v)&&(z+=1),d.isDark(_,v+1)&&(z+=1),d.isDark(_+1,v+1)&&(z+=1),(z==0||z==4)&&(y+=3)}for(var _=0;_<p;_+=1)for(var v=0;v<p-6;v+=1)d.isDark(_,v)&&!d.isDark(_,v+1)&&d.isDark(_,v+2)&&d.isDark(_,v+3)&&d.isDark(_,v+4)&&!d.isDark(_,v+5)&&d.isDark(_,v+6)&&(y+=40);for(var v=0;v<p;v+=1)for(var _=0;_<p-6;_+=1)d.isDark(_,v)&&!d.isDark(_+1,v)&&d.isDark(_+2,v)&&d.isDark(_+3,v)&&d.isDark(_+4,v)&&!d.isDark(_+5,v)&&d.isDark(_+6,v)&&(y+=40);for(var ue=0,v=0;v<p;v+=1)for(var _=0;_<p;_+=1)d.isDark(_,v)&&(ue+=1);var K=Math.abs(100*ue/p/p-50)/5;return y+=K*10,y},I})(),s=(function(){for(var x=new Array(256),M=new Array(256),O=0;O<8;O+=1)x[O]=1<<O;for(var O=8;O<256;O+=1)x[O]=x[O-4]^x[O-5]^x[O-6]^x[O-8];for(var O=0;O<255;O+=1)M[x[O]]=O;var F={};return F.glog=function(I){if(I<1)throw"glog("+I+")";return M[I]},F.gexp=function(I){for(;I<0;)I+=255;for(;I>=256;)I-=255;return x[I]},F})();function a(x,M){if(typeof x.length>"u")throw x.length+"/"+M;var O=(function(){for(var I=0;I<x.length&&x[I]==0;)I+=1;for(var f=new Array(x.length-I+M),d=0;d<x.length-I;d+=1)f[d]=x[d+I];return f})(),F={};return F.getAt=function(I){return O[I]},F.getLength=function(){return O.length},F.multiply=function(I){for(var f=new Array(F.getLength()+I.getLength()-1),d=0;d<F.getLength();d+=1)for(var p=0;p<I.getLength();p+=1)f[d+p]^=s.gexp(s.glog(F.getAt(d))+s.glog(I.getAt(p)));return a(f,0)},F.mod=function(I){if(F.getLength()-I.getLength()<0)return F;for(var f=s.glog(F.getAt(0))-s.glog(I.getAt(0)),d=new Array(F.getLength()),p=0;p<F.getLength();p+=1)d[p]=F.getAt(p);for(var p=0;p<I.getLength();p+=1)d[p]^=s.gexp(s.glog(I.getAt(p))+f);return a(d,0).mod(I)},F}var c=(function(){var x=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],M=function(I,f){var d={};return d.totalCount=I,d.dataCount=f,d},O={},F=function(I,f){switch(f){case t.L:return x[(I-1)*4+0];case t.M:return x[(I-1)*4+1];case t.Q:return x[(I-1)*4+2];case t.H:return x[(I-1)*4+3];default:return}};return O.getRSBlocks=function(I,f){var d=F(I,f);if(typeof d>"u")throw"bad rs block @ typeNumber:"+I+"/errorCorrectionLevel:"+f;for(var p=d.length/3,y=[],_=0;_<p;_+=1)for(var v=d[_*3+0],E=d[_*3+1],W=d[_*3+2],j=0;j<v;j+=1)y.push(M(E,W));return y},O})(),u=function(){var x=[],M=0,O={};return O.getBuffer=function(){return x},O.getAt=function(F){var I=Math.floor(F/8);return(x[I]>>>7-F%8&1)==1},O.put=function(F,I){for(var f=0;f<I;f+=1)O.putBit((F>>>I-f-1&1)==1)},O.getLengthInBits=function(){return M},O.putBit=function(F){var I=Math.floor(M/8);x.length<=I&&x.push(0),F&&(x[I]|=128>>>M%8),M+=1},O},l=function(x){var M=e.MODE_NUMBER,O=x,F={};F.getMode=function(){return M},F.getLength=function(d){return O.length},F.write=function(d){for(var p=O,y=0;y+2<p.length;)d.put(I(p.substring(y,y+3)),10),y+=3;y<p.length&&(p.length-y==1?d.put(I(p.substring(y,y+1)),4):p.length-y==2&&d.put(I(p.substring(y,y+2)),7))};var I=function(d){for(var p=0,y=0;y<d.length;y+=1)p=p*10+f(d.charAt(y));return p},f=function(d){if("0"<=d&&d<="9")return d.charCodeAt(0)-48;throw"illegal char :"+d};return F},g=function(x){var M=e.MODE_ALPHA_NUM,O=x,F={};F.getMode=function(){return M},F.getLength=function(f){return O.length},F.write=function(f){for(var d=O,p=0;p+1<d.length;)f.put(I(d.charAt(p))*45+I(d.charAt(p+1)),11),p+=2;p<d.length&&f.put(I(d.charAt(p)),6)};var I=function(f){if("0"<=f&&f<="9")return f.charCodeAt(0)-48;if("A"<=f&&f<="Z")return f.charCodeAt(0)-65+10;switch(f){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+f}};return F},w=function(x){var M=e.MODE_8BIT_BYTE,O=x,F=n.stringToBytes(x),I={};return I.getMode=function(){return M},I.getLength=function(f){return F.length},I.write=function(f){for(var d=0;d<F.length;d+=1)f.put(F[d],8)},I},b=function(x){var M=e.MODE_KANJI,O=x,F=n.stringToBytesFuncs.SJIS;if(!F)throw"sjis not supported.";(function(d,p){var y=F(d);if(y.length!=2||(y[0]<<8|y[1])!=p)throw"sjis not supported."})("\u53CB",38726);var I=F(x),f={};return f.getMode=function(){return M},f.getLength=function(d){return~~(I.length/2)},f.write=function(d){for(var p=I,y=0;y+1<p.length;){var _=(255&p[y])<<8|255&p[y+1];if(33088<=_&&_<=40956)_-=33088;else if(57408<=_&&_<=60351)_-=49472;else throw"illegal char at "+(y+1)+"/"+_;_=(_>>>8&255)*192+(_&255),d.put(_,13),y+=2}if(y<p.length)throw"illegal char at "+(y+1)},f},A=function(){var x=[],M={};return M.writeByte=function(O){x.push(O&255)},M.writeShort=function(O){M.writeByte(O),M.writeByte(O>>>8)},M.writeBytes=function(O,F,I){F=F||0,I=I||O.length;for(var f=0;f<I;f+=1)M.writeByte(O[f+F])},M.writeString=function(O){for(var F=0;F<O.length;F+=1)M.writeByte(O.charCodeAt(F))},M.toByteArray=function(){return x},M.toString=function(){var O="";O+="[";for(var F=0;F<x.length;F+=1)F>0&&(O+=","),O+=x[F];return O+="]",O},M},k=function(){var x=0,M=0,O=0,F="",I={},f=function(p){F+=String.fromCharCode(d(p&63))},d=function(p){if(!(p<0)){if(p<26)return 65+p;if(p<52)return 97+(p-26);if(p<62)return 48+(p-52);if(p==62)return 43;if(p==63)return 47}throw"n:"+p};return I.writeByte=function(p){for(x=x<<8|p&255,M+=8,O+=1;M>=6;)f(x>>>M-6),M-=6},I.flush=function(){if(M>0&&(f(x<<6-M),x=0,M=0),O%3!=0)for(var p=3-O%3,y=0;y<p;y+=1)F+="="},I.toString=function(){return F},I},N=function(x){var M=x,O=0,F=0,I=0,f={};f.read=function(){for(;I<8;){if(O>=M.length){if(I==0)return-1;throw"unexpected end of file./"+I}var p=M.charAt(O);if(O+=1,p=="=")return I=0,-1;if(p.match(/^\s$/))continue;F=F<<6|d(p.charCodeAt(0)),I+=6}var y=F>>>I-8&255;return I-=8,y};var d=function(p){if(65<=p&&p<=90)return p-65;if(97<=p&&p<=122)return p-97+26;if(48<=p&&p<=57)return p-48+52;if(p==43)return 62;if(p==47)return 63;throw"c:"+p};return f},D=function(x,M){var O=x,F=M,I=new Array(x*M),f={};f.setPixel=function(_,v,E){I[v*O+_]=E},f.write=function(_){_.writeString("GIF87a"),_.writeShort(O),_.writeShort(F),_.writeByte(128),_.writeByte(0),_.writeByte(0),_.writeByte(0),_.writeByte(0),_.writeByte(0),_.writeByte(255),_.writeByte(255),_.writeByte(255),_.writeString(","),_.writeShort(0),_.writeShort(0),_.writeShort(O),_.writeShort(F),_.writeByte(0);var v=2,E=p(v);_.writeByte(v);for(var W=0;E.length-W>255;)_.writeByte(255),_.writeBytes(E,W,255),W+=255;_.writeByte(E.length-W),_.writeBytes(E,W,E.length-W),_.writeByte(0),_.writeString(";")};var d=function(_){var v=_,E=0,W=0,j={};return j.write=function(X,z){if(X>>>z)throw"length over";for(;E+z>=8;)v.writeByte(255&(X<<E|W)),z-=8-E,X>>>=8-E,W=0,E=0;W=X<<E|W,E=E+z},j.flush=function(){E>0&&v.writeByte(W)},j},p=function(_){for(var v=1<<_,E=(1<<_)+1,W=_+1,j=y(),X=0;X<v;X+=1)j.add(String.fromCharCode(X));j.add(String.fromCharCode(v)),j.add(String.fromCharCode(E));var z=A(),ue=d(z);ue.write(v,W);var K=0,ne=String.fromCharCode(I[K]);for(K+=1;K<I.length;){var ee=String.fromCharCode(I[K]);K+=1,j.contains(ne+ee)?ne=ne+ee:(ue.write(j.indexOf(ne),W),j.size()<4095&&(j.size()==1<<W&&(W+=1),j.add(ne+ee)),ne=ee)}return ue.write(j.indexOf(ne),W),ue.write(E,W),ue.flush(),z.toByteArray()},y=function(){var _={},v=0,E={};return E.add=function(W){if(E.contains(W))throw"dup key:"+W;_[W]=v,v+=1},E.size=function(){return v},E.indexOf=function(W){return _[W]},E.contains=function(W){return typeof _[W]<"u"},E};return f},U=function(x,M,O){for(var F=D(x,M),I=0;I<M;I+=1)for(var f=0;f<x;f+=1)F.setPixel(f,I,O(f,I));var d=A();F.write(d);for(var p=k(),y=d.toByteArray(),_=0;_<y.length;_+=1)p.writeByte(y[_]);return p.flush(),"data:image/gif;base64,"+p};return n})();(function(){ky.stringToBytesFuncs["UTF-8"]=function(n){function e(t){for(var r=[],i=0;i<t.length;i++){var s=t.charCodeAt(i);s<128?r.push(s):s<2048?r.push(192|s>>6,128|s&63):s<55296||s>=57344?r.push(224|s>>12,128|s>>6&63,128|s&63):(i++,s=65536+((s&1023)<<10|t.charCodeAt(i)&1023),r.push(240|s>>18,128|s>>12&63,128|s>>6&63,128|s&63))}return r}return e(n)}})();(function(n){typeof define=="function"&&define.amd?define([],n):typeof Py=="object"&&(Cy.exports=n())})(function(){return ky})});var o_=io((Id,vd)=>{/* @license
Papa Parse
v5.5.3
https://github.com/mholt/PapaParse
License: MIT
*/((n,e)=>{typeof define=="function"&&define.amd?define([],e):typeof vd=="object"&&typeof Id<"u"?vd.exports=e():n.Papa=e()})(Id,function n(){var e=typeof self<"u"?self:typeof window<"u"?window:e!==void 0?e:{},t,r=!e.document&&!!e.postMessage,i=e.IS_PAPA_WORKER||!1,s={},a=0,c={};function u(I){this._handle=null,this._finished=!1,this._completed=!1,this._halted=!1,this._input=null,this._baseIndex=0,this._partialLine="",this._rowCount=0,this._start=0,this._nextChunk=null,this.isFirstChunk=!0,this._completeResults={data:[],errors:[],meta:{}},function(f){var d=M(f);d.chunkSize=parseInt(d.chunkSize),f.step||f.chunk||(d.chunkSize=null),this._handle=new A(d),(this._handle.streamer=this)._config=d}.call(this,I),this.parseChunk=function(f,d){var p=parseInt(this._config.skipFirstNLines)||0;if(this.isFirstChunk&&0<p){let _=this._config.newline;_||(y=this._config.quoteChar||'"',_=this._handle.guessLineEndings(f,y)),f=[...f.split(_).slice(p)].join(_)}this.isFirstChunk&&F(this._config.beforeFirstChunk)&&(y=this._config.beforeFirstChunk(f))!==void 0&&(f=y),this.isFirstChunk=!1,this._halted=!1;var p=this._partialLine+f,y=(this._partialLine="",this._handle.parse(p,this._baseIndex,!this._finished));if(!this._handle.paused()&&!this._handle.aborted()){if(f=y.meta.cursor,p=(this._finished||(this._partialLine=p.substring(f-this._baseIndex),this._baseIndex=f),y&&y.data&&(this._rowCount+=y.data.length),this._finished||this._config.preview&&this._rowCount>=this._config.preview),i)e.postMessage({results:y,workerId:c.WORKER_ID,finished:p});else if(F(this._config.chunk)&&!d){if(this._config.chunk(y,this._handle),this._handle.paused()||this._handle.aborted())return void(this._halted=!0);this._completeResults=y=void 0}return this._config.step||this._config.chunk||(this._completeResults.data=this._completeResults.data.concat(y.data),this._completeResults.errors=this._completeResults.errors.concat(y.errors),this._completeResults.meta=y.meta),this._completed||!p||!F(this._config.complete)||y&&y.meta.aborted||(this._config.complete(this._completeResults,this._input),this._completed=!0),p||y&&y.meta.paused||this._nextChunk(),y}this._halted=!0},this._sendError=function(f){F(this._config.error)?this._config.error(f):i&&this._config.error&&e.postMessage({workerId:c.WORKER_ID,error:f,finished:!1})}}function l(I){var f;(I=I||{}).chunkSize||(I.chunkSize=c.RemoteChunkSize),u.call(this,I),this._nextChunk=r?function(){this._readChunk(),this._chunkLoaded()}:function(){this._readChunk()},this.stream=function(d){this._input=d,this._nextChunk()},this._readChunk=function(){if(this._finished)this._chunkLoaded();else{if(f=new XMLHttpRequest,this._config.withCredentials&&(f.withCredentials=this._config.withCredentials),r||(f.onload=O(this._chunkLoaded,this),f.onerror=O(this._chunkError,this)),f.open(this._config.downloadRequestBody?"POST":"GET",this._input,!r),this._config.downloadRequestHeaders){var d,p=this._config.downloadRequestHeaders;for(d in p)f.setRequestHeader(d,p[d])}var y;this._config.chunkSize&&(y=this._start+this._config.chunkSize-1,f.setRequestHeader("Range","bytes="+this._start+"-"+y));try{f.send(this._config.downloadRequestBody)}catch(_){this._chunkError(_.message)}r&&f.status===0&&this._chunkError()}},this._chunkLoaded=function(){f.readyState===4&&(f.status<200||400<=f.status?this._chunkError():(this._start+=this._config.chunkSize||f.responseText.length,this._finished=!this._config.chunkSize||this._start>=(d=>(d=d.getResponseHeader("Content-Range"))!==null?parseInt(d.substring(d.lastIndexOf("/")+1)):-1)(f),this.parseChunk(f.responseText)))},this._chunkError=function(d){d=f.statusText||d,this._sendError(new Error(d))}}function g(I){(I=I||{}).chunkSize||(I.chunkSize=c.LocalChunkSize),u.call(this,I);var f,d,p=typeof FileReader<"u";this.stream=function(y){this._input=y,d=y.slice||y.webkitSlice||y.mozSlice,p?((f=new FileReader).onload=O(this._chunkLoaded,this),f.onerror=O(this._chunkError,this)):f=new FileReaderSync,this._nextChunk()},this._nextChunk=function(){this._finished||this._config.preview&&!(this._rowCount<this._config.preview)||this._readChunk()},this._readChunk=function(){var y=this._input,_=(this._config.chunkSize&&(_=Math.min(this._start+this._config.chunkSize,this._input.size),y=d.call(y,this._start,_)),f.readAsText(y,this._config.encoding));p||this._chunkLoaded({target:{result:_}})},this._chunkLoaded=function(y){this._start+=this._config.chunkSize,this._finished=!this._config.chunkSize||this._start>=this._input.size,this.parseChunk(y.target.result)},this._chunkError=function(){this._sendError(f.error)}}function w(I){var f;u.call(this,I=I||{}),this.stream=function(d){return f=d,this._nextChunk()},this._nextChunk=function(){var d,p;if(!this._finished)return d=this._config.chunkSize,f=d?(p=f.substring(0,d),f.substring(d)):(p=f,""),this._finished=!f,this.parseChunk(p)}}function b(I){u.call(this,I=I||{});var f=[],d=!0,p=!1;this.pause=function(){u.prototype.pause.apply(this,arguments),this._input.pause()},this.resume=function(){u.prototype.resume.apply(this,arguments),this._input.resume()},this.stream=function(y){this._input=y,this._input.on("data",this._streamData),this._input.on("end",this._streamEnd),this._input.on("error",this._streamError)},this._checkIsFinished=function(){p&&f.length===1&&(this._finished=!0)},this._nextChunk=function(){this._checkIsFinished(),f.length?this.parseChunk(f.shift()):d=!0},this._streamData=O(function(y){try{f.push(typeof y=="string"?y:y.toString(this._config.encoding)),d&&(d=!1,this._checkIsFinished(),this.parseChunk(f.shift()))}catch(_){this._streamError(_)}},this),this._streamError=O(function(y){this._streamCleanUp(),this._sendError(y)},this),this._streamEnd=O(function(){this._streamCleanUp(),p=!0,this._streamData("")},this),this._streamCleanUp=O(function(){this._input.removeListener("data",this._streamData),this._input.removeListener("end",this._streamEnd),this._input.removeListener("error",this._streamError)},this)}function A(I){var f,d,p,y,_=Math.pow(2,53),v=-_,E=/^\s*-?(\d+\.?|\.\d+|\d+\.\d+)([eE][-+]?\d+)?\s*$/,W=/^((\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d\.\d+([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z)))$/,j=this,X=0,z=0,ue=!1,K=!1,ne=[],ee={data:[],errors:[],meta:{}};function Ie(S){return I.skipEmptyLines==="greedy"?S.join("").trim()==="":S.length===1&&S[0].length===0}function _e(){if(ee&&p&&(q("Delimiter","UndetectableDelimiter","Unable to auto-detect delimiting character; defaulted to '"+c.DefaultDelimiter+"'"),p=!1),I.skipEmptyLines&&(ee.data=ee.data.filter(function(L){return!Ie(L)})),Se()){let L=function(G,H){F(I.transformHeader)&&(G=I.transformHeader(G,H)),ne.push(G)};var C=L;if(ee)if(Array.isArray(ee.data[0])){for(var S=0;Se()&&S<ee.data.length;S++)ee.data[S].forEach(L);ee.data.splice(0,1)}else ee.data.forEach(L)}function R(L,G){for(var H=I.header?{}:[],J=0;J<L.length;J++){var ie=J,re=L[J],re=((oe,pe)=>(ke=>(I.dynamicTypingFunction&&I.dynamicTyping[ke]===void 0&&(I.dynamicTyping[ke]=I.dynamicTypingFunction(ke)),(I.dynamicTyping[ke]||I.dynamicTyping)===!0))(oe)?pe==="true"||pe==="TRUE"||pe!=="false"&&pe!=="FALSE"&&((ke=>{if(E.test(ke)&&(ke=parseFloat(ke),v<ke&&ke<_))return 1})(pe)?parseFloat(pe):W.test(pe)?new Date(pe):pe===""?null:pe):pe)(ie=I.header?J>=ne.length?"__parsed_extra":ne[J]:ie,re=I.transform?I.transform(re,ie):re);ie==="__parsed_extra"?(H[ie]=H[ie]||[],H[ie].push(re)):H[ie]=re}return I.header&&(J>ne.length?q("FieldMismatch","TooManyFields","Too many fields: expected "+ne.length+" fields but parsed "+J,z+G):J<ne.length&&q("FieldMismatch","TooFewFields","Too few fields: expected "+ne.length+" fields but parsed "+J,z+G)),H}var P;ee&&(I.header||I.dynamicTyping||I.transform)&&(P=1,!ee.data.length||Array.isArray(ee.data[0])?(ee.data=ee.data.map(R),P=ee.data.length):ee.data=R(ee.data,0),I.header&&ee.meta&&(ee.meta.fields=ne),z+=P)}function Se(){return I.header&&ne.length===0}function q(S,R,P,C){S={type:S,code:R,message:P},C!==void 0&&(S.row=C),ee.errors.push(S)}F(I.step)&&(y=I.step,I.step=function(S){ee=S,Se()?_e():(_e(),ee.data.length!==0&&(X+=S.data.length,I.preview&&X>I.preview?d.abort():(ee.data=ee.data[0],y(ee,j))))}),this.parse=function(S,R,P){var C=I.quoteChar||'"',C=(I.newline||(I.newline=this.guessLineEndings(S,C)),p=!1,I.delimiter?F(I.delimiter)&&(I.delimiter=I.delimiter(S),ee.meta.delimiter=I.delimiter):((C=((L,G,H,J,ie)=>{var re,oe,pe,ke;ie=ie||[",","	","|",";",c.RECORD_SEP,c.UNIT_SEP];for(var tt=0;tt<ie.length;tt++){for(var Ce,Le=ie[tt],Oe=0,Et=0,je=0,rt=(pe=void 0,new N({comments:J,delimiter:Le,newline:G,preview:10}).parse(L)),at=0;at<rt.data.length;at++)H&&Ie(rt.data[at])?je++:(Ce=rt.data[at].length,Et+=Ce,pe===void 0?pe=Ce:0<Ce&&(Oe+=Math.abs(Ce-pe),pe=Ce));0<rt.data.length&&(Et/=rt.data.length-je),(oe===void 0||Oe<=oe)&&(ke===void 0||ke<Et)&&1.99<Et&&(oe=Oe,re=Le,ke=Et)}return{successful:!!(I.delimiter=re),bestDelimiter:re}})(S,I.newline,I.skipEmptyLines,I.comments,I.delimitersToGuess)).successful?I.delimiter=C.bestDelimiter:(p=!0,I.delimiter=c.DefaultDelimiter),ee.meta.delimiter=I.delimiter),M(I));return I.preview&&I.header&&C.preview++,f=S,d=new N(C),ee=d.parse(f,R,P),_e(),ue?{meta:{paused:!0}}:ee||{meta:{paused:!1}}},this.paused=function(){return ue},this.pause=function(){ue=!0,d.abort(),f=F(I.chunk)?"":f.substring(d.getCharIndex())},this.resume=function(){j.streamer._halted?(ue=!1,j.streamer.parseChunk(f,!0)):setTimeout(j.resume,3)},this.aborted=function(){return K},this.abort=function(){K=!0,d.abort(),ee.meta.aborted=!0,F(I.complete)&&I.complete(ee),f=""},this.guessLineEndings=function(L,C){L=L.substring(0,1048576);var C=new RegExp(k(C)+"([^]*?)"+k(C),"gm"),P=(L=L.replace(C,"")).split("\r"),C=L.split(`
`),L=1<C.length&&C[0].length<P[0].length;if(P.length===1||L)return`
`;for(var G=0,H=0;H<P.length;H++)P[H][0]===`
`&&G++;return G>=P.length/2?`\r
`:"\r"}}function k(I){return I.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function N(I){var f=(I=I||{}).delimiter,d=I.newline,p=I.comments,y=I.step,_=I.preview,v=I.fastMode,E=null,W=!1,j=I.quoteChar==null?'"':I.quoteChar,X=j;if(I.escapeChar!==void 0&&(X=I.escapeChar),(typeof f!="string"||-1<c.BAD_DELIMITERS.indexOf(f))&&(f=","),p===f)throw new Error("Comment character same as delimiter");p===!0?p="#":(typeof p!="string"||-1<c.BAD_DELIMITERS.indexOf(p))&&(p=!1),d!==`
`&&d!=="\r"&&d!==`\r
`&&(d=`
`);var z=0,ue=!1;this.parse=function(K,ne,ee){if(typeof K!="string")throw new Error("Input must be a string");var Ie=K.length,_e=f.length,Se=d.length,q=p.length,S=F(y),R=[],P=[],C=[],L=z=0;if(!K)return Oe();if(v||v!==!1&&K.indexOf(j)===-1){for(var G=K.split(d),H=0;H<G.length;H++){if(C=G[H],z+=C.length,H!==G.length-1)z+=d.length;else if(ee)return Oe();if(!p||C.substring(0,q)!==p){if(S){if(R=[],ke(C.split(f)),Et(),ue)return Oe()}else ke(C.split(f));if(_&&_<=H)return R=R.slice(0,_),Oe(!0)}}return Oe()}for(var J=K.indexOf(f,z),ie=K.indexOf(d,z),re=new RegExp(k(X)+k(j),"g"),oe=K.indexOf(j,z);;)if(K[z]===j)for(oe=z,z++;;){if((oe=K.indexOf(j,oe+1))===-1)return ee||P.push({type:"Quotes",code:"MissingQuotes",message:"Quoted field unterminated",row:R.length,index:z}),Ce();if(oe===Ie-1)return Ce(K.substring(z,oe).replace(re,j));if(j===X&&K[oe+1]===X)oe++;else if(j===X||oe===0||K[oe-1]!==X){J!==-1&&J<oe+1&&(J=K.indexOf(f,oe+1));var pe=tt((ie=ie!==-1&&ie<oe+1?K.indexOf(d,oe+1):ie)===-1?J:Math.min(J,ie));if(K.substr(oe+1+pe,_e)===f){C.push(K.substring(z,oe).replace(re,j)),K[z=oe+1+pe+_e]!==j&&(oe=K.indexOf(j,z)),J=K.indexOf(f,z),ie=K.indexOf(d,z);break}if(pe=tt(ie),K.substring(oe+1+pe,oe+1+pe+Se)===d){if(C.push(K.substring(z,oe).replace(re,j)),Le(oe+1+pe+Se),J=K.indexOf(f,z),oe=K.indexOf(j,z),S&&(Et(),ue))return Oe();if(_&&R.length>=_)return Oe(!0);break}P.push({type:"Quotes",code:"InvalidQuotes",message:"Trailing quote on quoted field is malformed",row:R.length,index:z}),oe++}}else if(p&&C.length===0&&K.substring(z,z+q)===p){if(ie===-1)return Oe();z=ie+Se,ie=K.indexOf(d,z),J=K.indexOf(f,z)}else if(J!==-1&&(J<ie||ie===-1))C.push(K.substring(z,J)),z=J+_e,J=K.indexOf(f,z);else{if(ie===-1)break;if(C.push(K.substring(z,ie)),Le(ie+Se),S&&(Et(),ue))return Oe();if(_&&R.length>=_)return Oe(!0)}return Ce();function ke(je){R.push(je),L=z}function tt(je){var rt=0;return rt=je!==-1&&(je=K.substring(oe+1,je))&&je.trim()===""?je.length:rt}function Ce(je){return ee||(je===void 0&&(je=K.substring(z)),C.push(je),z=Ie,ke(C),S&&Et()),Oe()}function Le(je){z=je,ke(C),C=[],ie=K.indexOf(d,z)}function Oe(je){if(I.header&&!ne&&R.length&&!W){var rt=R[0],at=Object.create(null),Rr=new Set(rt);let Ei=!1;for(let Lt=0;Lt<rt.length;Lt++){let Tt=rt[Lt];if(at[Tt=F(I.transformHeader)?I.transformHeader(Tt,Lt):Tt]){let $n,Ti=at[Tt];for(;$n=Tt+"_"+Ti,Ti++,Rr.has($n););Rr.add($n),rt[Lt]=$n,at[Tt]++,Ei=!0,(E=E===null?{}:E)[$n]=Tt}else at[Tt]=1,rt[Lt]=Tt;Rr.add(Tt)}Ei&&console.warn("Duplicate headers found and renamed."),W=!0}return{data:R,errors:P,meta:{delimiter:f,linebreak:d,aborted:ue,truncated:!!je,cursor:L+(ne||0),renamedHeaders:E}}}function Et(){y(Oe()),R=[],P=[]}},this.abort=function(){ue=!0},this.getCharIndex=function(){return z}}function D(I){var f=I.data,d=s[f.workerId],p=!1;if(f.error)d.userError(f.error,f.file);else if(f.results&&f.results.data){var y={abort:function(){p=!0,U(f.workerId,{data:[],errors:[],meta:{aborted:!0}})},pause:x,resume:x};if(F(d.userStep)){for(var _=0;_<f.results.data.length&&(d.userStep({data:f.results.data[_],errors:f.results.errors,meta:f.results.meta},y),!p);_++);delete f.results}else F(d.userChunk)&&(d.userChunk(f.results,y,f.file),delete f.results)}f.finished&&!p&&U(f.workerId,f.results)}function U(I,f){var d=s[I];F(d.userComplete)&&d.userComplete(f),d.terminate(),delete s[I]}function x(){throw new Error("Not implemented.")}function M(I){if(typeof I!="object"||I===null)return I;var f,d=Array.isArray(I)?[]:{};for(f in I)d[f]=M(I[f]);return d}function O(I,f){return function(){I.apply(f,arguments)}}function F(I){return typeof I=="function"}return c.parse=function(I,f){var d=(f=f||{}).dynamicTyping||!1;if(F(d)&&(f.dynamicTypingFunction=d,d={}),f.dynamicTyping=d,f.transform=!!F(f.transform)&&f.transform,!f.worker||!c.WORKERS_SUPPORTED)return d=null,c.NODE_STREAM_INPUT,typeof I=="string"?(I=(p=>p.charCodeAt(0)!==65279?p:p.slice(1))(I),d=new(f.download?l:w)(f)):I.readable===!0&&F(I.read)&&F(I.on)?d=new b(f):(e.File&&I instanceof File||I instanceof Object)&&(d=new g(f)),d.stream(I);(d=(()=>{var p;return!!c.WORKERS_SUPPORTED&&(p=(()=>{var y=e.URL||e.webkitURL||null,_=n.toString();return c.BLOB_URL||(c.BLOB_URL=y.createObjectURL(new Blob(["var global = (function() { if (typeof self !== 'undefined') { return self; } if (typeof window !== 'undefined') { return window; } if (typeof global !== 'undefined') { return global; } return {}; })(); global.IS_PAPA_WORKER=true; ","(",_,")();"],{type:"text/javascript"})))})(),(p=new e.Worker(p)).onmessage=D,p.id=a++,s[p.id]=p)})()).userStep=f.step,d.userChunk=f.chunk,d.userComplete=f.complete,d.userError=f.error,f.step=F(f.step),f.chunk=F(f.chunk),f.complete=F(f.complete),f.error=F(f.error),delete f.worker,d.postMessage({input:I,config:f,workerId:d.id})},c.unparse=function(I,f){var d=!1,p=!0,y=",",_=`\r
`,v='"',E=v+v,W=!1,j=null,X=!1,z=((()=>{if(typeof f=="object"){if(typeof f.delimiter!="string"||c.BAD_DELIMITERS.filter(function(ne){return f.delimiter.indexOf(ne)!==-1}).length||(y=f.delimiter),typeof f.quotes!="boolean"&&typeof f.quotes!="function"&&!Array.isArray(f.quotes)||(d=f.quotes),typeof f.skipEmptyLines!="boolean"&&typeof f.skipEmptyLines!="string"||(W=f.skipEmptyLines),typeof f.newline=="string"&&(_=f.newline),typeof f.quoteChar=="string"&&(v=f.quoteChar),typeof f.header=="boolean"&&(p=f.header),Array.isArray(f.columns)){if(f.columns.length===0)throw new Error("Option columns is empty");j=f.columns}f.escapeChar!==void 0&&(E=f.escapeChar+v),f.escapeFormulae instanceof RegExp?X=f.escapeFormulae:typeof f.escapeFormulae=="boolean"&&f.escapeFormulae&&(X=/^[=+\-@\t\r].*$/)}})(),new RegExp(k(v),"g"));if(typeof I=="string"&&(I=JSON.parse(I)),Array.isArray(I)){if(!I.length||Array.isArray(I[0]))return ue(null,I,W);if(typeof I[0]=="object")return ue(j||Object.keys(I[0]),I,W)}else if(typeof I=="object")return typeof I.data=="string"&&(I.data=JSON.parse(I.data)),Array.isArray(I.data)&&(I.fields||(I.fields=I.meta&&I.meta.fields||j),I.fields||(I.fields=Array.isArray(I.data[0])?I.fields:typeof I.data[0]=="object"?Object.keys(I.data[0]):[]),Array.isArray(I.data[0])||typeof I.data[0]=="object"||(I.data=[I.data])),ue(I.fields||[],I.data||[],W);throw new Error("Unable to serialize unrecognized input");function ue(ne,ee,Ie){var _e="",Se=(typeof ne=="string"&&(ne=JSON.parse(ne)),typeof ee=="string"&&(ee=JSON.parse(ee)),Array.isArray(ne)&&0<ne.length),q=!Array.isArray(ee[0]);if(Se&&p){for(var S=0;S<ne.length;S++)0<S&&(_e+=y),_e+=K(ne[S],S);0<ee.length&&(_e+=_)}for(var R=0;R<ee.length;R++){var P=(Se?ne:ee[R]).length,C=!1,L=Se?Object.keys(ee[R]).length===0:ee[R].length===0;if(Ie&&!Se&&(C=Ie==="greedy"?ee[R].join("").trim()==="":ee[R].length===1&&ee[R][0].length===0),Ie==="greedy"&&Se){for(var G=[],H=0;H<P;H++){var J=q?ne[H]:H;G.push(ee[R][J])}C=G.join("").trim()===""}if(!C){for(var ie=0;ie<P;ie++){0<ie&&!L&&(_e+=y);var re=Se&&q?ne[ie]:ie;_e+=K(ee[R][re],ie)}R<ee.length-1&&(!Ie||0<P&&!L)&&(_e+=_)}}return _e}function K(ne,ee){var Ie,_e;return ne==null?"":ne.constructor===Date?JSON.stringify(ne).slice(1,25):(_e=!1,X&&typeof ne=="string"&&X.test(ne)&&(ne="'"+ne,_e=!0),Ie=ne.toString().replace(z,E),(_e=_e||d===!0||typeof d=="function"&&d(ne,ee)||Array.isArray(d)&&d[ee]||((Se,q)=>{for(var S=0;S<q.length;S++)if(-1<Se.indexOf(q[S]))return!0;return!1})(Ie,c.BAD_DELIMITERS)||-1<Ie.indexOf(y)||Ie.charAt(0)===" "||Ie.charAt(Ie.length-1)===" ")?v+Ie+v:Ie)}},c.RECORD_SEP="",c.UNIT_SEP="",c.BYTE_ORDER_MARK="\uFEFF",c.BAD_DELIMITERS=["\r",`
`,'"',c.BYTE_ORDER_MARK],c.WORKERS_SUPPORTED=!r&&!!e.Worker,c.NODE_STREAM_INPUT=1,c.LocalChunkSize=10485760,c.RemoteChunkSize=5242880,c.DefaultDelimiter=",",c.Parser=N,c.ParserHandle=A,c.NetworkStreamer=l,c.FileStreamer=g,c.StringStreamer=w,c.ReadableStreamStreamer=b,e.jQuery&&((t=e.jQuery).fn.parse=function(I){var f=I.config||{},d=[];return this.each(function(_){if(!(t(this).prop("tagName").toUpperCase()==="INPUT"&&t(this).attr("type").toLowerCase()==="file"&&e.FileReader)||!this.files||this.files.length===0)return!0;for(var v=0;v<this.files.length;v++)d.push({file:this.files[v],inputElem:this,instanceConfig:t.extend({},f)})}),p(),this;function p(){if(d.length===0)F(I.complete)&&I.complete();else{var _,v,E,W,j=d[0];if(F(I.before)){var X=I.before(j.file,j.inputElem);if(typeof X=="object"){if(X.action==="abort")return _="AbortError",v=j.file,E=j.inputElem,W=X.reason,void(F(I.error)&&I.error({name:_},v,E,W));if(X.action==="skip")return void y();typeof X.config=="object"&&(j.instanceConfig=t.extend(j.instanceConfig,X.config))}else if(X==="skip")return void y()}var z=j.instanceConfig.complete;j.instanceConfig.complete=function(ue){F(z)&&z(ue,j.file,j.inputElem),y()},c.parse(j.file,j.instanceConfig)}}function y(){d.splice(0,1),p()}}),i&&(e.onmessage=function(I){I=I.data,c.WORKER_ID===void 0&&I&&(c.WORKER_ID=I.workerId),typeof I.input=="string"?e.postMessage({workerId:c.WORKER_ID,results:c.parse(I.input,I.config),finished:!0}):(e.File&&I.input instanceof File||I.input instanceof Object)&&(I=c.parse(I.input,I.config))&&e.postMessage({workerId:c.WORKER_ID,results:I,finished:!0})}),(l.prototype=Object.create(u.prototype)).constructor=l,(g.prototype=Object.create(u.prototype)).constructor=g,(w.prototype=Object.create(w.prototype)).constructor=w,(b.prototype=Object.create(u.prototype)).constructor=b,c})});/**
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
 */var Rf=()=>{};/**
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
 */var Cf=function(n){let e=[],t=0;for(let r=0;r<n.length;r++){let i=n.charCodeAt(r);i<128?e[t++]=i:i<2048?(e[t++]=i>>6|192,e[t++]=i&63|128):(i&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(i=65536+((i&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=i>>18|240,e[t++]=i>>12&63|128,e[t++]=i>>6&63|128,e[t++]=i&63|128):(e[t++]=i>>12|224,e[t++]=i>>6&63|128,e[t++]=i&63|128)}return e},lw=function(n){let e=[],t=0,r=0;for(;t<n.length;){let i=n[t++];if(i<128)e[r++]=String.fromCharCode(i);else if(i>191&&i<224){let s=n[t++];e[r++]=String.fromCharCode((i&31)<<6|s&63)}else if(i>239&&i<365){let s=n[t++],a=n[t++],c=n[t++],u=((i&7)<<18|(s&63)<<12|(a&63)<<6|c&63)-65536;e[r++]=String.fromCharCode(55296+(u>>10)),e[r++]=String.fromCharCode(56320+(u&1023))}else{let s=n[t++],a=n[t++];e[r++]=String.fromCharCode((i&15)<<12|(s&63)<<6|a&63)}}return e.join("")},Nf={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<n.length;i+=3){let s=n[i],a=i+1<n.length,c=a?n[i+1]:0,u=i+2<n.length,l=u?n[i+2]:0,g=s>>2,w=(s&3)<<4|c>>4,b=(c&15)<<2|l>>6,A=l&63;u||(A=64,a||(b=64)),r.push(t[g],t[w],t[b],t[A])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(Cf(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):lw(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<n.length;){let s=t[n.charAt(i++)],c=i<n.length?t[n.charAt(i)]:0;++i;let l=i<n.length?t[n.charAt(i)]:64;++i;let w=i<n.length?t[n.charAt(i)]:64;if(++i,s==null||c==null||l==null||w==null)throw new Sc;let b=s<<2|c>>4;if(r.push(b),l!==64){let A=c<<4&240|l>>2;if(r.push(A),w!==64){let k=l<<6&192|w;r.push(k)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}},Sc=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},hw=function(n){let e=Cf(n);return Nf.encodeByteArray(e,!0)},Bi=function(n){return hw(n).replace(/\./g,"")},oo=function(n){try{return Nf.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function Df(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */var dw=()=>Df().__FIREBASE_DEFAULTS__,fw=()=>{if(typeof process>"u"||typeof process.env>"u")return;let n=process.env.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},pw=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=n&&oo(n[1]);return e&&JSON.parse(e)},ao=()=>{try{return Rf()||dw()||fw()||pw()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},xf=n=>ao()?.emulatorHosts?.[n],Of=n=>{let e=xf(n);if(!e)return;let t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);let r=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),r]:[e.substring(0,t),r]},kc=()=>ao()?.config,Vf=n=>ao()?.[`_${n}`];/**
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
 */var so=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,r))}}};/**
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
 */function Yn(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Pc(n){return(await fetch(n,{credentials:"include"})).ok}/**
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
 */function Mf(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},r=e||"demo-project",i=n.iat||0,s=n.sub||n.user_id;if(!s)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let a={iss:`https://securetoken.google.com/${r}`,aud:r,iat:i,exp:i+3600,auth_time:i,sub:s,user_id:s,firebase:{sign_in_provider:"custom",identities:{}},...n};return[Bi(JSON.stringify(t)),Bi(JSON.stringify(a)),""].join(".")}var Ui={};function mw(){let n={prod:[],emulator:[]};for(let e of Object.keys(Ui))Ui[e]?n.emulator.push(e):n.prod.push(e);return n}function gw(n){let e=document.getElementById(n),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",n),t=!0),{created:t,element:e}}var kf=!1;function Cc(n,e){if(typeof window>"u"||typeof document>"u"||!Yn(window.location.host)||Ui[n]===e||Ui[n]||kf)return;Ui[n]=e;function t(b){return`__firebase__banner__${b}`}let r="__firebase__banner",s=mw().prod.length>0;function a(){let b=document.getElementById(r);b&&b.remove()}function c(b){b.style.display="flex",b.style.background="#7faaf0",b.style.position="fixed",b.style.bottom="5px",b.style.left="5px",b.style.padding=".5em",b.style.borderRadius="5px",b.style.alignItems="center"}function u(b,A){b.setAttribute("width","24"),b.setAttribute("id",A),b.setAttribute("height","24"),b.setAttribute("viewBox","0 0 24 24"),b.setAttribute("fill","none"),b.style.marginLeft="-6px"}function l(){let b=document.createElement("span");return b.style.cursor="pointer",b.style.marginLeft="16px",b.style.fontSize="24px",b.innerHTML=" &times;",b.onclick=()=>{kf=!0,a()},b}function g(b,A){b.setAttribute("id",A),b.innerText="Learn more",b.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",b.setAttribute("target","__blank"),b.style.paddingLeft="5px",b.style.textDecoration="underline"}function w(){let b=gw(r),A=t("text"),k=document.getElementById(A)||document.createElement("span"),N=t("learnmore"),D=document.getElementById(N)||document.createElement("a"),U=t("preprendIcon"),x=document.getElementById(U)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(b.created){let M=b.element;c(M),g(D,N);let O=l();u(x,U),M.append(x,k,D,O),document.body.appendChild(M)}s?(k.innerText="Preview backend disconnected.",x.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(x.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,k.innerText="Preview backend running in this workspace."),k.setAttribute("id",A)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",w):w()}/**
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
 */function it(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Lf(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(it())}function yw(){let n=ao()?.forceEnvironment;if(n==="node")return!0;if(n==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function Ff(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Uf(){let n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function Bf(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function qf(){let n=it();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function jf(){return!yw()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function Nc(){try{return typeof indexedDB=="object"}catch{return!1}}function zf(){return new Promise((n,e)=>{try{let t=!0,r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),t||self.indexedDB.deleteDatabase(r),n(!0)},i.onupgradeneeded=()=>{t=!1},i.onerror=()=>{e(i.error?.message||"")}}catch(t){e(t)}})}/**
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
 */var _w="FirebaseError",pt=class n extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=_w,Object.setPrototypeOf(this,n.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Yt.prototype.create)}},Yt=class{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){let r=t[0]||{},i=`${this.service}/${e}`,s=this.errors[e],a=s?ww(s,r):"Error",c=`${this.serviceName}: ${a} (${i}).`;return new pt(i,c,r)}};function ww(n,e){return n.replace(Iw,(t,r)=>{let i=e[r];return i!=null?String(i):`<${r}?>`})}var Iw=/\{\$([^}]+)}/g;/**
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
 */function Xt(n,e){if(n===e)return!0;let t=Object.keys(n),r=Object.keys(e);for(let i of t){if(!r.includes(i))return!1;let s=n[i],a=e[i];if(Pf(s)&&Pf(a)){if(!Xt(s,a))return!1}else if(s!==a)return!1}for(let i of r)if(!t.includes(i))return!1;return!0}function Pf(n){return n!==null&&typeof n=="object"}/**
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
 */function co(n){let e=[];for(let[t,r]of Object.entries(n))Array.isArray(r)?r.forEach(i=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function Nr(n){let e={};return n.replace(/^\?/,"").split("&").forEach(r=>{if(r){let[i,s]=r.split("=");e[decodeURIComponent(i)]=decodeURIComponent(s)}}),e}function Dr(n){let e=n.indexOf("?");if(!e)return"";let t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}/**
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
 */function $f(n,e){let t=new Rc(n,e);return t.subscribe.bind(t)}var Rc=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,r){let i;if(e===void 0&&t===void 0&&r===void 0)throw new Error("Missing Observer.");vw(e,["next","error","complete"])?i=e:i={next:e,error:t,complete:r},i.next===void 0&&(i.next=Ac),i.error===void 0&&(i.error=Ac),i.complete===void 0&&(i.complete=Ac);let s=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),s}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function vw(n,e){if(typeof n!="object"||n===null)return!1;for(let t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function Ac(){}/**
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
 */var U0=14400*1e3;/**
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
 */function ze(n){return n&&n._delegate?n._delegate:n}var bt=class{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};/**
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
 */var Xn="[DEFAULT]";/**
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
 */var Dc=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let r=new so;if(this.instancesDeferred.set(t,r),this.isInitialized(t)||this.shouldAutoInitialize())try{let i=this.getOrInitializeService({instanceIdentifier:t});i&&r.resolve(i)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){let t=this.normalizeInstanceIdentifier(e?.identifier),r=e?.optional??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(i){if(r)return null;throw i}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(Tw(e))try{this.getOrInitializeService({instanceIdentifier:Xn})}catch{}for(let[t,r]of this.instancesDeferred.entries()){let i=this.normalizeInstanceIdentifier(t);try{let s=this.getOrInitializeService({instanceIdentifier:i});r.resolve(s)}catch{}}}}clearInstance(e=Xn){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Xn){return this.instances.has(e)}getOptions(e=Xn){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let i=this.getOrInitializeService({instanceIdentifier:r,options:t});for(let[s,a]of this.instancesDeferred.entries()){let c=this.normalizeInstanceIdentifier(s);r===c&&a.resolve(i)}return i}onInit(e,t){let r=this.normalizeInstanceIdentifier(t),i=this.onInitCallbacks.get(r)??new Set;i.add(e),this.onInitCallbacks.set(r,i);let s=this.instances.get(r);return s&&e(s,r),()=>{i.delete(e)}}invokeOnInitCallbacks(e,t){let r=this.onInitCallbacks.get(t);if(r)for(let i of r)try{i(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:Ew(e),options:t}),this.instances.set(e,r),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=Xn){return this.component?this.component.multipleInstances?e:Xn:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function Ew(n){return n===Xn?void 0:n}function Tw(n){return n.instantiationMode==="EAGER"}/**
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
 */var uo=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new Dc(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};/**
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
 */var bw=[],we;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(we||(we={}));var Aw={debug:we.DEBUG,verbose:we.VERBOSE,info:we.INFO,warn:we.WARN,error:we.ERROR,silent:we.SILENT},Sw=we.INFO,Rw={[we.DEBUG]:"log",[we.VERBOSE]:"log",[we.INFO]:"info",[we.WARN]:"warn",[we.ERROR]:"error"},kw=(n,e,...t)=>{if(e<n.logLevel)return;let r=new Date().toISOString(),i=Rw[e];if(i)console[i](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},En=class{constructor(e){this.name=e,this._logLevel=Sw,this._logHandler=kw,this._userLogHandler=null,bw.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in we))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?Aw[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,we.DEBUG,...e),this._logHandler(this,we.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,we.VERBOSE,...e),this._logHandler(this,we.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,we.INFO,...e),this._logHandler(this,we.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,we.WARN,...e),this._logHandler(this,we.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,we.ERROR,...e),this._logHandler(this,we.ERROR,...e)}};var Pw=(n,e)=>e.some(t=>n instanceof t),Gf,Kf;function Cw(){return Gf||(Gf=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Nw(){return Kf||(Kf=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var Wf=new WeakMap,Oc=new WeakMap,Hf=new WeakMap,xc=new WeakMap,Mc=new WeakMap;function Dw(n){let e=new Promise((t,r)=>{let i=()=>{n.removeEventListener("success",s),n.removeEventListener("error",a)},s=()=>{t(Bt(n.result)),i()},a=()=>{r(n.error),i()};n.addEventListener("success",s),n.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&Wf.set(t,n)}).catch(()=>{}),Mc.set(e,n),e}function xw(n){if(Oc.has(n))return;let e=new Promise((t,r)=>{let i=()=>{n.removeEventListener("complete",s),n.removeEventListener("error",a),n.removeEventListener("abort",a)},s=()=>{t(),i()},a=()=>{r(n.error||new DOMException("AbortError","AbortError")),i()};n.addEventListener("complete",s),n.addEventListener("error",a),n.addEventListener("abort",a)});Oc.set(n,e)}var Vc={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return Oc.get(n);if(e==="objectStoreNames")return n.objectStoreNames||Hf.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Bt(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function Qf(n){Vc=n(Vc)}function Ow(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let r=n.call(lo(this),e,...t);return Hf.set(r,e.sort?e.sort():[e]),Bt(r)}:Nw().includes(n)?function(...e){return n.apply(lo(this),e),Bt(Wf.get(this))}:function(...e){return Bt(n.apply(lo(this),e))}}function Vw(n){return typeof n=="function"?Ow(n):(n instanceof IDBTransaction&&xw(n),Pw(n,Cw())?new Proxy(n,Vc):n)}function Bt(n){if(n instanceof IDBRequest)return Dw(n);if(xc.has(n))return xc.get(n);let e=Vw(n);return e!==n&&(xc.set(n,e),Mc.set(e,n)),e}var lo=n=>Mc.get(n);function Yf(n,e,{blocked:t,upgrade:r,blocking:i,terminated:s}={}){let a=indexedDB.open(n,e),c=Bt(a);return r&&a.addEventListener("upgradeneeded",u=>{r(Bt(a.result),u.oldVersion,u.newVersion,Bt(a.transaction),u)}),t&&a.addEventListener("blocked",u=>t(u.oldVersion,u.newVersion,u)),c.then(u=>{s&&u.addEventListener("close",()=>s()),i&&u.addEventListener("versionchange",l=>i(l.oldVersion,l.newVersion,l))}).catch(()=>{}),c}var Mw=["get","getKey","getAll","getAllKeys","count"],Lw=["put","add","delete","clear"],Lc=new Map;function Jf(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(Lc.get(e))return Lc.get(e);let t=e.replace(/FromIndex$/,""),r=e!==t,i=Lw.includes(t);if(!(t in(r?IDBIndex:IDBObjectStore).prototype)||!(i||Mw.includes(t)))return;let s=async function(a,...c){let u=this.transaction(a,i?"readwrite":"readonly"),l=u.store;return r&&(l=l.index(c.shift())),(await Promise.all([l[t](...c),i&&u.done]))[0]};return Lc.set(e,s),s}Qf(n=>({...n,get:(e,t,r)=>Jf(e,t)||n.get(e,t,r),has:(e,t)=>!!Jf(e,t)||n.has(e,t)}));/**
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
 */var Uc=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(Fw(t)){let r=t.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(t=>t).join(" ")}};function Fw(n){return n.getComponent()?.type==="VERSION"}var Bc="@firebase/app",Xf="0.14.6";/**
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
 */var Zt=new En("@firebase/app"),Uw="@firebase/app-compat",Bw="@firebase/analytics-compat",qw="@firebase/analytics",jw="@firebase/app-check-compat",zw="@firebase/app-check",$w="@firebase/auth",Gw="@firebase/auth-compat",Kw="@firebase/database",Ww="@firebase/data-connect",Hw="@firebase/database-compat",Qw="@firebase/functions",Jw="@firebase/functions-compat",Yw="@firebase/installations",Xw="@firebase/installations-compat",Zw="@firebase/messaging",eI="@firebase/messaging-compat",tI="@firebase/performance",nI="@firebase/performance-compat",rI="@firebase/remote-config",iI="@firebase/remote-config-compat",sI="@firebase/storage",oI="@firebase/storage-compat",aI="@firebase/firestore",cI="@firebase/ai",uI="@firebase/firestore-compat",lI="firebase",hI="12.6.0";/**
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
 */var qc="[DEFAULT]",dI={[Bc]:"fire-core",[Uw]:"fire-core-compat",[qw]:"fire-analytics",[Bw]:"fire-analytics-compat",[zw]:"fire-app-check",[jw]:"fire-app-check-compat",[$w]:"fire-auth",[Gw]:"fire-auth-compat",[Kw]:"fire-rtdb",[Ww]:"fire-data-connect",[Hw]:"fire-rtdb-compat",[Qw]:"fire-fn",[Jw]:"fire-fn-compat",[Yw]:"fire-iid",[Xw]:"fire-iid-compat",[Zw]:"fire-fcm",[eI]:"fire-fcm-compat",[tI]:"fire-perf",[nI]:"fire-perf-compat",[rI]:"fire-rc",[iI]:"fire-rc-compat",[sI]:"fire-gcs",[oI]:"fire-gcs-compat",[aI]:"fire-fst",[uI]:"fire-fst-compat",[cI]:"fire-vertex","fire-js":"fire-js",[lI]:"fire-js-all"};/**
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
 */var ho=new Map,fI=new Map,jc=new Map;function Zf(n,e){try{n.container.addComponent(e)}catch(t){Zt.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function bn(n){let e=n.name;if(jc.has(e))return Zt.debug(`There were multiple attempts to register component ${e}.`),!1;jc.set(e,n);for(let t of ho.values())Zf(t,n);for(let t of fI.values())Zf(t,n);return!0}function fo(n,e){let t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function At(n){return n==null?!1:n.settings!==void 0}/**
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
 */var pI={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Tn=new Yt("app","Firebase",pI);/**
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
 */var zc=class{constructor(e,t,r){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new bt("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Tn.create("app-deleted",{appName:this._name})}};/**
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
 */var xr=hI;function Kc(n,e={}){let t=n;typeof e!="object"&&(e={name:e});let r={name:qc,automaticDataCollectionEnabled:!0,...e},i=r.name;if(typeof i!="string"||!i)throw Tn.create("bad-app-name",{appName:String(i)});if(t||(t=kc()),!t)throw Tn.create("no-options");let s=ho.get(i);if(s){if(Xt(t,s.options)&&Xt(r,s.config))return s;throw Tn.create("duplicate-app",{appName:i})}let a=new uo(i);for(let u of jc.values())a.addComponent(u);let c=new zc(t,r,a);return ho.set(i,c),c}function Wc(n=qc){let e=ho.get(n);if(!e&&n===qc&&kc())return Kc();if(!e)throw Tn.create("no-app",{appName:n});return e}function xt(n,e,t){let r=dI[n]??n;t&&(r+=`-${t}`);let i=r.match(/\s|\//),s=e.match(/\s|\//);if(i||s){let a=[`Unable to register library "${r}" with version "${e}":`];i&&a.push(`library name "${r}" contains illegal characters (whitespace or "/")`),i&&s&&a.push("and"),s&&a.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Zt.warn(a.join(" "));return}bn(new bt(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}/**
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
 */var mI="firebase-heartbeat-database",gI=1,qi="firebase-heartbeat-store",Fc=null;function rp(){return Fc||(Fc=Yf(mI,gI,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(qi)}catch(t){console.warn(t)}}}}).catch(n=>{throw Tn.create("idb-open",{originalErrorMessage:n.message})})),Fc}async function yI(n){try{let t=(await rp()).transaction(qi),r=await t.objectStore(qi).get(ip(n));return await t.done,r}catch(e){if(e instanceof pt)Zt.warn(e.message);else{let t=Tn.create("idb-get",{originalErrorMessage:e?.message});Zt.warn(t.message)}}}async function ep(n,e){try{let r=(await rp()).transaction(qi,"readwrite");await r.objectStore(qi).put(e,ip(n)),await r.done}catch(t){if(t instanceof pt)Zt.warn(t.message);else{let r=Tn.create("idb-set",{originalErrorMessage:t?.message});Zt.warn(r.message)}}}function ip(n){return`${n.name}!${n.options.appId}`}/**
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
 */var _I=1024,wI=30,$c=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new Gc(t),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){try{let t=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),r=tp();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===r||this._heartbeatsCache.heartbeats.some(i=>i.date===r))return;if(this._heartbeatsCache.heartbeats.push({date:r,agent:t}),this._heartbeatsCache.heartbeats.length>wI){let i=vI(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(i,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){Zt.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";let e=tp(),{heartbeatsToSend:t,unsentEntries:r}=II(this._heartbeatsCache.heartbeats),i=Bi(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,r.length>0?(this._heartbeatsCache.heartbeats=r,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(e){return Zt.warn(e),""}}};function tp(){return new Date().toISOString().substring(0,10)}function II(n,e=_I){let t=[],r=n.slice();for(let i of n){let s=t.find(a=>a.agent===i.agent);if(s){if(s.dates.push(i.date),np(t)>e){s.dates.pop();break}}else if(t.push({agent:i.agent,dates:[i.date]}),np(t)>e){t.pop();break}r=r.slice(1)}return{heartbeatsToSend:t,unsentEntries:r}}var Gc=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Nc()?zf().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await yI(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){let r=await this.read();return ep(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){let r=await this.read();return ep(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}};function np(n){return Bi(JSON.stringify({version:2,heartbeats:n})).length}function vI(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let r=1;r<n.length;r++)n[r].date<t&&(t=n[r].date,e=r);return e}/**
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
 */function EI(n){bn(new bt("platform-logger",e=>new Uc(e),"PRIVATE")),bn(new bt("heartbeat",e=>new $c(e),"PRIVATE")),xt(Bc,Xf,n),xt(Bc,Xf,"esm2020"),xt("fire-js","")}EI("");var TI="firebase",bI="12.6.0";/**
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
 */xt(TI,bI,"app");var po;async function AI(n){if(po)return po;let e=await fetch(new URL("../daily/index.html",location.href),{referrerPolicy:"no-referrer"}),t=(await e.text()).match(/<script id="word-data"[^>]*>([^<]+)<\/script>/)?.[1];if(!e.ok||!t)throw Error("\uB370\uC77C\uB9AC \uAD50\uC7AC\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694.");return po=await Hc(t,n),po}async function Hc(n,e){let t=a=>Uint8Array.from(atob(a),c=>c.charCodeAt(0)),r=await crypto.subtle.importKey("raw",t(e.replace(/-/g,"+").replace(/_/g,"/")),"AES-GCM",!1,["decrypt"]),i=t(n),s=await crypto.subtle.decrypt({name:"AES-GCM",iv:i.slice(0,12)},r,i.slice(12));return JSON.parse(new TextDecoder().decode(s))}function SI(n,e,t){let r=e?.classes[0].subjects.find(l=>l.bookName===n.book&&l.unit===(n.baseUnit||n.unit)),i=e?.editions?.find(l=>l.name===n.book&&(l.editionId||l.updatedAt||l.fileName)===r?.edition),s=t[r?.bookKey||n.book],a=i?.db||(!r||s?.source===r.edition)&&s?.db,c={words:n.words,count:n.words.length};if(!a)return c;let u=[];for(let[l,g]of n.ranges||[[n.start,n.end]]){if(!Number.isInteger(l)||!Number.isInteger(g)||l<1||g<l||g-l>1e3)return c;for(let w=l;w<=g;w++){if(!Array.isArray(a[w]))return c;u.push(...a[w])}}return n.words.every(([l,g])=>u.some(w=>w[0]===l&&w[1]===g))?{...c,words:u}:c}async function Qc(n,e,t){if(!n.length)return[];let r=await AI(t);return n.map(i=>SI(i,e,r))}function ji(n){let e=Array.from(n);for(let t=e.length-1;t>0;t--){let r=Math.floor(Math.random()*(t+1));[e[t],e[r]]=[e[r],e[t]]}return e}var zi=n=>n.trim().toLowerCase();function sp(n){let e=new Map;for(let{words:t}of n)for(let[r,i]of t){let s=zi(r);e.has(s)||e.set(s,new Set),e.get(s).add(i)}return e}function Or(n,e=[]){let t=sp(n),r=[];for(let{words:s,count:a}of n){let c=new Set(s.map(w=>w[1])),u=new Map(ji(s).map(w=>[zi(w[0]),w])),l=ji(u.values()),g=l.slice(0,a);if(l.length>a&&g.every(([w])=>e.some(b=>b.word===w))){let w=l.slice(a).find(([b])=>!e.some(A=>A.word===b));w&&(g[0]=w)}for(let[w,b]of g){let A=ji(c).filter(k=>!t.get(zi(w)).has(k));if(!A.length)throw Error("\uAC1D\uAD00\uC2DD \uBCF4\uAE30\uB97C \uB9CC\uB4E4 \uC218 \uC788\uB3C4\uB85D \uB2E4\uB978 \uB73B\uC774 \uC788\uB294 \uBC94\uC704\uB97C \uC120\uD0DD\uD558\uC138\uC694.");r.push({word:w,choices:ji([b,...A.slice(0,3)])})}}let i=ji(r);return i.length>1&&i.every((s,a)=>s.word===e[a]?.word)&&i.push(i.shift()),i}function op(n,e,{groups:t,key:r}={}){let i=t&&sp(t),s=[];return n.forEach((a,c)=>{let u=Number.isInteger(e[c])?a.choices[e[c]]??null:null,l=i?a.choices.find(w=>i.get(zi(a.word))?.has(w))??null:a.choices[r?.[c]]??null;(i?u!==null&&!!i.get(zi(a.word))?.has(u):Number.isInteger(e[c])&&e[c]===r?.[c])||s.push({word:a.word,chosen:u,answer:l})}),s}var Zh=Jn($i());/**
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
 */function Tp(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var bp=Tp,Ap=new Yt("auth","Firebase",Tp());/**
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
 */var wo=new En("@firebase/auth");function RI(n,...e){wo.logLevel<=we.WARN&&wo.warn(`Auth (${xr}): ${n}`,...e)}function yo(n,...e){wo.logLevel<=we.ERROR&&wo.error(`Auth (${xr}): ${n}`,...e)}/**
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
 */function en(n,...e){throw vu(n,...e)}function Mr(n,...e){return vu(n,...e)}function Sp(n,e,t){let r={...bp(),[e]:t};return new Yt("auth","Firebase",r).create(e,{appName:n.name})}function er(n){return Sp(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function vu(n,...e){if(typeof n!="string"){let t=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=n.name),n._errorFactory.create(t,...r)}return Ap.create(n,...e)}function le(n,e,...t){if(!n)throw vu(e,...t)}function qt(n){let e="INTERNAL ASSERTION FAILED: "+n;throw yo(e),new Error(e)}function tr(n,e){n||qt(e)}/**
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
 */function kI(){return up()==="http:"||up()==="https:"}function up(){return typeof self<"u"&&self.location?.protocol||null}/**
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
 */function PI(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(kI()||Uf()||"connection"in navigator)?navigator.onLine:!0}function CI(){if(typeof navigator>"u")return null;let n=navigator;return n.languages&&n.languages[0]||n.language||null}/**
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
 */var nr=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,tr(t>e,"Short delay should be less than long delay!"),this.isMobile=Lf()||Bf()}get(){return PI()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};/**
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
 */function NI(n,e){tr(n.emulator,"Emulator should always be set here");let{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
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
 */var Io=class{static initialize(e,t,r){this.fetchImpl=e,t&&(this.headersImpl=t),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;qt("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;qt("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;qt("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};/**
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
 */var DI={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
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
 */var xI=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],OI=new nr(3e4,6e4);function Xe(n,e){return n.tenantId&&!e.tenantId?{...e,tenantId:n.tenantId}:e}async function ut(n,e,t,r,i={}){return Rp(n,i,async()=>{let s={},a={};r&&(e==="GET"?a=r:s={body:JSON.stringify(r)});let c=co({key:n.config.apiKey,...a}).slice(1),u=await n._getAdditionalHeaders();u["Content-Type"]="application/json",n.languageCode&&(u["X-Firebase-Locale"]=n.languageCode);let l={method:e,headers:u,...s};return Ff()||(l.referrerPolicy="no-referrer"),n.emulatorConfig&&Yn(n.emulatorConfig.host)&&(l.credentials="include"),Io.fetch()(await kp(n,n.config.apiHost,t,c),l)})}async function Rp(n,e,t){n._canInitEmulator=!1;let r={...DI,...e};try{let i=new nu(n),s=await Promise.race([t(),i.promise]);i.clearNetworkTimeout();let a=await s.json();if("needConfirmation"in a)throw Ki(n,"account-exists-with-different-credential",a);if(s.ok&&!("errorMessage"in a))return a;{let c=s.ok?a.errorMessage:a.error.message,[u,l]=c.split(" : ");if(u==="FEDERATED_USER_ID_ALREADY_LINKED")throw Ki(n,"credential-already-in-use",a);if(u==="EMAIL_EXISTS")throw Ki(n,"email-already-in-use",a);if(u==="USER_DISABLED")throw Ki(n,"user-disabled",a);let g=r[u]||u.toLowerCase().replace(/[_\s]+/g,"-");if(l)throw Sp(n,g,l);en(n,g)}}catch(i){if(i instanceof pt)throw i;en(n,"network-request-failed",{message:String(i)})}}async function ar(n,e,t,r,i={}){let s=await ut(n,e,t,r,i);return"mfaPendingCredential"in s&&en(n,"multi-factor-auth-required",{_serverResponse:s}),s}async function kp(n,e,t,r){let i=`${e}${t}?${r}`,s=n,a=s.config.emulator?NI(n.config,i):`${n.config.apiScheme}://${i}`;return xI.includes(t)&&(await s._persistenceManagerAvailable,s._getPersistenceType()==="COOKIE")?s._getPersistence()._getFinalTarget(a).toString():a}function VI(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var nu=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,r)=>{this.timer=setTimeout(()=>r(Mr(this.auth,"network-request-failed")),OI.get())})}};function Ki(n,e,t){let r={appName:n.name};t.email&&(r.email=t.email),t.phoneNumber&&(r.phoneNumber=t.phoneNumber);let i=Mr(n,e,r);return i.customData._tokenResponse=t,i}/**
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
 */function lp(n){return n!==void 0&&n.enterprise!==void 0}var vo=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return VI(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};/**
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
 */async function Pp(n,e){return ut(n,"GET","/v2/recaptchaConfig",Xe(n,e))}/**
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
 */async function MI(n,e){return ut(n,"POST","/v1/accounts:delete",e)}async function Eo(n,e){return ut(n,"POST","/v1/accounts:lookup",e)}/**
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
 */function Wi(n){if(n)try{let e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}/**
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
 */async function Cp(n,e=!1){let t=ze(n),r=await t.getIdToken(e),i=Eu(r);le(i&&i.exp&&i.auth_time&&i.iat,t.auth,"internal-error");let s=typeof i.firebase=="object"?i.firebase:void 0,a=s?.sign_in_provider;return{claims:i,token:r,authTime:Wi(Yc(i.auth_time)),issuedAtTime:Wi(Yc(i.iat)),expirationTime:Wi(Yc(i.exp)),signInProvider:a||null,signInSecondFactor:s?.sign_in_second_factor||null}}function Yc(n){return Number(n)*1e3}function Eu(n){let[e,t,r]=n.split(".");if(e===void 0||t===void 0||r===void 0)return yo("JWT malformed, contained fewer than 3 sections"),null;try{let i=oo(t);return i?JSON.parse(i):(yo("Failed to decode base64 JWT payload"),null)}catch(i){return yo("Caught error parsing JWT payload as JSON",i?.toString()),null}}function hp(n){let e=Eu(n);return le(e,"internal-error"),le(typeof e.exp<"u","internal-error"),le(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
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
 */async function Yi(n,e,t=!1){if(t)return e;try{return await e}catch(r){throw r instanceof pt&&LI(r)&&n.auth.currentUser===n&&await n.auth.signOut(),r}}function LI({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}/**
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
 */var ru=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){if(e){let t=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),t}else{this.errorBackoff=3e4;let r=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,r)}}schedule(e=!1){if(!this.isRunning)return;let t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){e?.code==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}};/**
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
 */var Xi=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=Wi(this.lastLoginAt),this.creationTime=Wi(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};/**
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
 */async function To(n){let e=n.auth,t=await n.getIdToken(),r=await Yi(n,Eo(e,{idToken:t}));le(r?.users.length,e,"internal-error");let i=r.users[0];n._notifyReloadListener(i);let s=i.providerUserInfo?.length?Dp(i.providerUserInfo):[],a=FI(n.providerData,s),c=n.isAnonymous,u=!(n.email&&i.passwordHash)&&!a?.length,l=c?u:!1,g={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:a,metadata:new Xi(i.createdAt,i.lastLoginAt),isAnonymous:l};Object.assign(n,g)}async function Np(n){let e=ze(n);await To(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function FI(n,e){return[...n.filter(r=>!e.some(i=>i.providerId===r.providerId)),...e]}function Dp(n){return n.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}/**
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
 */async function UI(n,e){let t=await Rp(n,{},async()=>{let r=co({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:s}=n.config,a=await kp(n,i,"/v1/token",`key=${s}`),c=await n._getAdditionalHeaders();c["Content-Type"]="application/x-www-form-urlencoded";let u={method:"POST",headers:c,body:r};return n.emulatorConfig&&Yn(n.emulatorConfig.host)&&(u.credentials="include"),Io.fetch()(a,u)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function BI(n,e){return ut(n,"POST","/v2/accounts:revokeToken",Xe(n,e))}/**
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
 */var Hi=class n{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){le(e.idToken,"internal-error"),le(typeof e.idToken<"u","internal-error"),le(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):hp(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){le(e.length!==0,"internal-error");let t=hp(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(le(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:r,refreshToken:i,expiresIn:s}=await UI(e,t);this.updateTokensAndExpiration(r,i,Number(s))}updateTokensAndExpiration(e,t,r){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,t){let{refreshToken:r,accessToken:i,expirationTime:s}=t,a=new n;return r&&(le(typeof r=="string","internal-error",{appName:e}),a.refreshToken=r),i&&(le(typeof i=="string","internal-error",{appName:e}),a.accessToken=i),s&&(le(typeof s=="number","internal-error",{appName:e}),a.expirationTime=s),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new n,this.toJSON())}_performRefresh(){return qt("not implemented")}};/**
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
 */function An(n,e){le(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}var Sn=class n{constructor({uid:e,auth:t,stsTokenManager:r,...i}){this.providerId="firebase",this.proactiveRefresh=new ru(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new Xi(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){let t=await Yi(this,this.stsTokenManager.getToken(this.auth,e));return le(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return Cp(this,e)}reload(){return Np(this)}_assign(e){this!==e&&(le(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){let t=new n({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){le(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),t&&await To(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(At(this.auth.app))return Promise.reject(er(this.auth));let e=await this.getIdToken();return await Yi(this,MI(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){let r=t.displayName??void 0,i=t.email??void 0,s=t.phoneNumber??void 0,a=t.photoURL??void 0,c=t.tenantId??void 0,u=t._redirectEventId??void 0,l=t.createdAt??void 0,g=t.lastLoginAt??void 0,{uid:w,emailVerified:b,isAnonymous:A,providerData:k,stsTokenManager:N}=t;le(w&&N,e,"internal-error");let D=Hi.fromJSON(this.name,N);le(typeof w=="string",e,"internal-error"),An(r,e.name),An(i,e.name),le(typeof b=="boolean",e,"internal-error"),le(typeof A=="boolean",e,"internal-error"),An(s,e.name),An(a,e.name),An(c,e.name),An(u,e.name),An(l,e.name),An(g,e.name);let U=new n({uid:w,auth:e,email:i,emailVerified:b,displayName:r,isAnonymous:A,photoURL:a,phoneNumber:s,tenantId:c,stsTokenManager:D,createdAt:l,lastLoginAt:g});return k&&Array.isArray(k)&&(U.providerData=k.map(x=>({...x}))),u&&(U._redirectEventId=u),U}static async _fromIdTokenResponse(e,t,r=!1){let i=new Hi;i.updateFromServerResponse(t);let s=new n({uid:t.localId,auth:e,stsTokenManager:i,isAnonymous:r});return await To(s),s}static async _fromGetAccountInfoResponse(e,t,r){let i=t.users[0];le(i.localId!==void 0,"internal-error");let s=i.providerUserInfo!==void 0?Dp(i.providerUserInfo):[],a=!(i.email&&i.passwordHash)&&!s?.length,c=new Hi;c.updateFromIdToken(r);let u=new n({uid:i.localId,auth:e,stsTokenManager:c,isAnonymous:a}),l={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:s,metadata:new Xi(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!s?.length};return Object.assign(u,l),u}};/**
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
 */var dp=new Map;function Zn(n){tr(n instanceof Function,"Expected a class definition");let e=dp.get(n);return e?(tr(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,dp.set(n,e),e)}/**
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
 */var bo=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};bo.type="NONE";var iu=bo;/**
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
 */function Xc(n,e,t){return`firebase:${n}:${e}:${t}`}var Ao=class n{constructor(e,t,r){this.persistence=e,this.auth=t,this.userKey=r;let{config:i,name:s}=this.auth;this.fullUserKey=Xc(this.userKey,i.apiKey,s),this.fullPersistenceKey=Xc("persistence",i.apiKey,s),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await Eo(this.auth,{idToken:e}).catch(()=>{});return t?Sn._fromGetAccountInfoResponse(this.auth,t,e):null}return Sn._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,r="authUser"){if(!t.length)return new n(Zn(iu),e,r);let i=(await Promise.all(t.map(async l=>{if(await l._isAvailable())return l}))).filter(l=>l),s=i[0]||Zn(iu),a=Xc(r,e.config.apiKey,e.name),c=null;for(let l of t)try{let g=await l._get(a);if(g){let w;if(typeof g=="string"){let b=await Eo(e,{idToken:g}).catch(()=>{});if(!b)break;w=await Sn._fromGetAccountInfoResponse(e,b,g)}else w=Sn._fromJSON(e,g);l!==s&&(c=w),s=l;break}}catch{}let u=i.filter(l=>l._shouldAllowMigration);return!s._shouldAllowMigration||!u.length?new n(s,e,r):(s=u[0],c&&await s._set(a,c.toJSON()),await Promise.all(t.map(async l=>{if(l!==s)try{await l._remove(a)}catch{}})),new n(s,e,r))}};/**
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
 */function fp(n){let e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(xp(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(qI(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(Vp(e))return"Blackberry";if(Mp(e))return"Webos";if(jI(e))return"Safari";if((e.includes("chrome/")||zI(e))&&!e.includes("edge/"))return"Chrome";if(Op(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=n.match(t);if(r?.length===2)return r[1]}return"Other"}function qI(n=it()){return/firefox\//i.test(n)}function jI(n=it()){let e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function zI(n=it()){return/crios\//i.test(n)}function xp(n=it()){return/iemobile/i.test(n)}function Op(n=it()){return/android/i.test(n)}function Vp(n=it()){return/blackberry/i.test(n)}function Mp(n=it()){return/webos/i.test(n)}function $I(n=it()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function GI(){return qf()&&document.documentMode===10}function KI(n=it()){return $I(n)||Op(n)||Mp(n)||Vp(n)||/windows phone/i.test(n)||xp(n)}/**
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
 */function Lp(n,e=[]){let t;switch(n){case"Browser":t=fp(it());break;case"Worker":t=`${fp(it())}-${n}`;break;default:t=n}let r=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${xr}/${r}`}/**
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
 */var su=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let r=s=>new Promise((a,c)=>{try{let u=e(s);a(u)}catch(u){c(u)}});r.onAbort=t,this.queue.push(r);let i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let r of this.queue)await r(e),r.onAbort&&t.push(r.onAbort)}catch(r){t.reverse();for(let i of t)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r?.message})}}};/**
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
 */async function WI(n,e={}){return ut(n,"GET","/v2/passwordPolicy",Xe(n,e))}/**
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
 */var HI=6,ou=class{constructor(e){let t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??HI,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join("")??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){let t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){let r=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;r&&(t.meetsMinPasswordLength=e.length>=r),i&&(t.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let r;for(let i=0;i<e.length;i++)r=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(t,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,t,r,i,s){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=s))}};/**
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
 */var au=class{constructor(e,t,r,i){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=r,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new So(this),this.idTokenSubscription=new So(this),this.beforeStateQueue=new su(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Ap,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise(s=>this._resolvePersistenceManagerAvailable=s)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=Zn(t)),this._initializationPromise=this.queue(async()=>{if(!this._deleted&&(this.persistenceManager=await Ao.create(this,e),this._resolvePersistenceManagerAvailable?.(),!this._deleted)){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=this.currentUser?.uid||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{let t=await Eo(this,{idToken:e}),r=await Sn._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(r)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if(At(this.app)){let s=this.app.settings.authIdToken;return s?new Promise(a=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(s).then(a,a))}):this.directlySetCurrentUser(null)}let t=await this.assertedPersistence.getCurrentUser(),r=t,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let s=this.redirectUser?._redirectEventId,a=r?._redirectEventId,c=await this.tryRedirectSignIn(e);(!s||s===a)&&c?.user&&(r=c.user,i=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(r)}catch(s){r=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(s))}return r?this.reloadAndSetCurrentUserOrClear(r):this.directlySetCurrentUser(null)}return le(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r):this.reloadAndSetCurrentUserOrClear(r)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await To(e)}catch(t){if(t?.code!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=CI()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(At(this.app))return Promise.reject(er(this));let t=e?ze(e):null;return t&&le(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&le(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return At(this.app)?Promise.reject(er(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return At(this.app)?Promise.reject(er(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Zn(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await WI(this),t=new ou(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new Yt("auth","Firebase",e())}onAuthStateChanged(e,t,r){return this.registerStateListener(this.authStateSubscription,e,t,r)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,r){return this.registerStateListener(this.idTokenSubscription,e,t,r)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let r=this.onAuthStateChanged(()=>{r(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(r.tenantId=this.tenantId),await BI(this,r)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,t){let r=await this.getOrInitRedirectPersistenceManager(t);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&Zn(e)||this._popupRedirectResolver;le(t,this,"argument-error"),this.redirectPersistenceManager=await Ao.create(this,[Zn(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);let e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,r,i){if(this._deleted)return()=>{};let s=typeof t=="function"?t:t.next.bind(t),a=!1,c=this._isInitialized?Promise.resolve():this._initializationPromise;if(le(c,this,"internal-error"),c.then(()=>{a||s(this.currentUser)}),typeof t=="function"){let u=e.addObserver(t,r,i);return()=>{a=!0,u()}}else{let u=e.addObserver(t);return()=>{a=!0,u()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return le(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=Lp(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){let e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);let t=await this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader();t&&(e["X-Firebase-Client"]=t);let r=await this._getAppCheckToken();return r&&(e["X-Firebase-AppCheck"]=r),e}async _getAppCheckToken(){if(At(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let e=await this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken();return e?.error&&RI(`Error while retrieving App Check token: ${e.error}`),e?.token}};function Ur(n){return ze(n)}var So=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=$f(t=>this.observer=t)}get next(){return le(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};/**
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
 */var Tu={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function QI(n){Tu=n}function JI(n){return Tu.loadJS(n)}function YI(){return Tu.recaptchaEnterpriseScript}function XI(n){return`__${n}${Math.floor(Math.random()*1e6)}`}/**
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
 */var cu=class{constructor(){this.enterprise=new uu}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},uu=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};var ZI="recaptcha-enterprise",Qi="NO_RECAPTCHA",Ro=class{constructor(e){this.type=ZI,this.auth=Ur(e)}async verify(e="verify",t=!1){async function r(s){if(!t){if(s.tenantId==null&&s._agentRecaptchaConfig!=null)return s._agentRecaptchaConfig.siteKey;if(s.tenantId!=null&&s._tenantRecaptchaConfigs[s.tenantId]!==void 0)return s._tenantRecaptchaConfigs[s.tenantId].siteKey}return new Promise(async(a,c)=>{Pp(s,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(u=>{if(u.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{let l=new vo(u);return s.tenantId==null?s._agentRecaptchaConfig=l:s._tenantRecaptchaConfigs[s.tenantId]=l,a(l.siteKey)}}).catch(u=>{c(u)})})}function i(s,a,c){let u=window.grecaptcha;lp(u)?u.enterprise.ready(()=>{u.enterprise.execute(s,{action:e}).then(l=>{a(l)}).catch(()=>{a(Qi)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new cu().execute("siteKey",{action:"verify"}):new Promise((s,a)=>{r(this.auth).then(c=>{if(!t&&lp(window.grecaptcha))i(c,s,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let u=YI();u.length!==0&&(u+=c),JI(u).then(()=>{i(c,s,a)}).catch(l=>{a(l)})}}).catch(c=>{a(c)})})}};async function Gi(n,e,t,r=!1,i=!1){let s=new Ro(n),a;if(i)a=Qi;else try{a=await s.verify(t)}catch{a=await s.verify(t,!0)}let c={...e};if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in c){let u=c.phoneEnrollmentInfo.phoneNumber,l=c.phoneEnrollmentInfo.recaptchaToken;Object.assign(c,{phoneEnrollmentInfo:{phoneNumber:u,recaptchaToken:l,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in c){let u=c.phoneSignInInfo.recaptchaToken;Object.assign(c,{phoneSignInInfo:{recaptchaToken:u,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return c}return r?Object.assign(c,{captchaResp:a}):Object.assign(c,{captchaResponse:a}),Object.assign(c,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(c,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),c}async function Ji(n,e,t,r,i){if(i==="EMAIL_PASSWORD_PROVIDER")if(n._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let s=await Gi(n,e,t,t==="getOobCode");return r(n,s)}else return r(n,e).catch(async s=>{if(s.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let a=await Gi(n,e,t,t==="getOobCode");return r(n,a)}else return Promise.reject(s)});else if(i==="PHONE_PROVIDER")if(n._getRecaptchaConfig()?.isProviderEnabled("PHONE_PROVIDER")){let s=await Gi(n,e,t);return r(n,s).catch(async a=>{if(n._getRecaptchaConfig()?.getProviderEnforcementState("PHONE_PROVIDER")==="AUDIT"&&(a.code==="auth/missing-recaptcha-token"||a.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let c=await Gi(n,e,t,!1,!0);return r(n,c)}return Promise.reject(a)})}else{let s=await Gi(n,e,t,!1,!0);return r(n,s)}else return Promise.reject(i+" provider is not supported.")}async function ev(n){let e=Ur(n),t=await Pp(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),r=new vo(t);e.tenantId==null?e._agentRecaptchaConfig=r:e._tenantRecaptchaConfigs[e.tenantId]=r,r.isAnyProviderEnabled()&&new Ro(e).verify()}/**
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
 */function bu(n,e){let t=fo(n,"auth");if(t.isInitialized()){let i=t.getImmediate(),s=t.getOptions();if(Xt(s,e??{}))return i;en(i,"already-initialized")}return t.initialize({options:e})}function tv(n,e){let t=e?.persistence||[],r=(Array.isArray(t)?t:[t]).map(Zn);e?.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(r,e?.popupRedirectResolver)}/**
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
 */var rr=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return qt("not implemented")}_getIdTokenResponse(e){return qt("not implemented")}_linkToIdToken(e,t){return qt("not implemented")}_getReauthenticationResolver(e){return qt("not implemented")}};/**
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
 */async function nv(n,e){return ut(n,"POST","/v1/accounts:signUp",e)}/**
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
 */async function rv(n,e){return ar(n,"POST","/v1/accounts:signInWithPassword",Xe(n,e))}/**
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
 */async function iv(n,e){return ar(n,"POST","/v1/accounts:signInWithEmailLink",Xe(n,e))}async function sv(n,e){return ar(n,"POST","/v1/accounts:signInWithEmailLink",Xe(n,e))}/**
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
 */var Zi=class n extends rr{constructor(e,t,r,i=null){super("password",r),this._email=e,this._password=t,this._tenantId=i}static _fromEmailAndPassword(e,t){return new n(e,t,"password")}static _fromEmailAndCode(e,t,r=null){return new n(e,t,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Ji(e,t,"signInWithPassword",rv,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return iv(e,{email:this._email,oobCode:this._password});default:en(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let r={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Ji(e,r,"signUpPassword",nv,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return sv(e,{idToken:t,email:this._email,oobCode:this._password});default:en(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};/**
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
 */async function Lr(n,e){return ar(n,"POST","/v1/accounts:signInWithIdp",Xe(n,e))}/**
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
 */var ov="http://localhost",ir=class n extends rr{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new n(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):en("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:i,...s}=t;if(!r||!i)return null;let a=new n(r,i);return a.idToken=s.idToken||void 0,a.accessToken=s.accessToken||void 0,a.secret=s.secret,a.nonce=s.nonce,a.pendingToken=s.pendingToken||null,a}_getIdTokenResponse(e){let t=this.buildRequest();return Lr(e,t)}_linkToIdToken(e,t){let r=this.buildRequest();return r.idToken=t,Lr(e,r)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,Lr(e,t)}buildRequest(){let e={requestUri:ov,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=co(t)}return e}};/**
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
 */async function pp(n,e){return ut(n,"POST","/v1/accounts:sendVerificationCode",Xe(n,e))}async function av(n,e){return ar(n,"POST","/v1/accounts:signInWithPhoneNumber",Xe(n,e))}async function cv(n,e){let t=await ar(n,"POST","/v1/accounts:signInWithPhoneNumber",Xe(n,e));if(t.temporaryProof)throw Ki(n,"account-exists-with-different-credential",t);return t}var uv={USER_NOT_FOUND:"user-not-found"};async function lv(n,e){let t={...e,operation:"REAUTH"};return ar(n,"POST","/v1/accounts:signInWithPhoneNumber",Xe(n,t),uv)}/**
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
 */var es=class n extends rr{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new n({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new n({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return av(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return cv(e,{idToken:t,...this._makeVerificationRequest()})}_getReauthenticationResolver(e){return lv(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:r,verificationCode:i}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:r,code:i}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:r,phoneNumber:i,temporaryProof:s}=e;return!r&&!t&&!i&&!s?null:new n({verificationId:t,verificationCode:r,phoneNumber:i,temporaryProof:s})}};/**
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
 */function hv(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function dv(n){let e=Nr(Dr(n)).link,t=e?Nr(Dr(e)).deep_link_id:null,r=Nr(Dr(n)).deep_link_id;return(r?Nr(Dr(r)).link:null)||r||t||e||n}var ko=class n{constructor(e){let t=Nr(Dr(e)),r=t.apiKey??null,i=t.oobCode??null,s=hv(t.mode??null);le(r&&i&&s,"argument-error"),this.apiKey=r,this.operation=s,this.code=i,this.continueUrl=t.continueUrl??null,this.languageCode=t.lang??null,this.tenantId=t.tenantId??null}static parseLink(e){let t=dv(e);try{return new n(t)}catch{return null}}};/**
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
 */var sr=class n{constructor(){this.providerId=n.PROVIDER_ID}static credential(e,t){return Zi._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let r=ko.parseLink(t);return le(r,"argument-error"),Zi._fromEmailAndCode(e,r.code,r.tenantId)}};sr.PROVIDER_ID="password";sr.EMAIL_PASSWORD_SIGN_IN_METHOD="password";sr.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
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
 */var lu=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};/**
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
 */var Fr=class extends lu{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};/**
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
 */var ts=class n extends Fr{constructor(){super("facebook.com")}static credential(e){return ir._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};ts.FACEBOOK_SIGN_IN_METHOD="facebook.com";ts.PROVIDER_ID="facebook.com";/**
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
 */var ns=class n extends Fr{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return ir._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:r}=e;if(!t&&!r)return null;try{return n.credential(t,r)}catch{return null}}};ns.GOOGLE_SIGN_IN_METHOD="google.com";ns.PROVIDER_ID="google.com";/**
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
 */var rs=class n extends Fr{constructor(){super("github.com")}static credential(e){return ir._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};rs.GITHUB_SIGN_IN_METHOD="github.com";rs.PROVIDER_ID="github.com";/**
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
 */var is=class n extends Fr{constructor(){super("twitter.com")}static credential(e,t){return ir._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:r}=e;if(!t||!r)return null;try{return n.credential(t,r)}catch{return null}}};is.TWITTER_SIGN_IN_METHOD="twitter.com";is.PROVIDER_ID="twitter.com";/**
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
 */var ss=class n{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,r,i=!1){let s=await Sn._fromIdTokenResponse(e,r,i),a=mp(r);return new n({user:s,providerId:a,_tokenResponse:r,operationType:t})}static async _forOperation(e,t,r){await e._updateTokensIfNecessary(r,!0);let i=mp(r);return new n({user:e,providerId:i,_tokenResponse:r,operationType:t})}};function mp(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}/**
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
 */var hu=class n extends pt{constructor(e,t,r,i){super(t.code,t.message),this.operationType=r,this.user=i,Object.setPrototypeOf(this,n.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,t,r,i){return new n(e,t,r,i)}};function Fp(n,e,t,r){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(s=>{throw s.code==="auth/multi-factor-auth-required"?hu._fromErrorAndOperation(n,s,e,r):s})}/**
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
 */async function fv(n,e,t=!1){let r=await Yi(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return ss._forOperation(n,"link",r)}/**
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
 */async function pv(n,e,t=!1){let{auth:r}=n;if(At(r.app))return Promise.reject(er(r));let i="reauthenticate";try{let s=await Yi(n,Fp(r,i,e,n),t);le(s.idToken,r,"internal-error");let a=Eu(s.idToken);le(a,r,"internal-error");let{sub:c}=a;return le(n.uid===c,r,"user-mismatch"),ss._forOperation(n,i,s)}catch(s){throw s?.code==="auth/user-not-found"&&en(r,"user-mismatch"),s}}/**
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
 */async function Up(n,e,t=!1){if(At(n.app))return Promise.reject(er(n));let r="signIn",i=await Fp(n,r,e),s=await ss._fromIdTokenResponse(n,r,i);return t||await n._updateCurrentUser(s.user),s}async function Bp(n,e){return Up(Ur(n),e)}/**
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
 */async function mv(n){let e=Ur(n);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}function Au(n,e,t){return At(n.app)?Promise.reject(er(n)):Bp(ze(n),sr.credential(e,t)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&mv(n),r})}/**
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
 */function Su(n){return ze(n).signOut()}/**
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
 */function gp(n,e){return ut(n,"POST","/v2/accounts/mfaEnrollment:start",Xe(n,e))}function gv(n,e){return ut(n,"POST","/v2/accounts/mfaEnrollment:finalize",Xe(n,e))}function yv(n,e){return ut(n,"POST","/v2/accounts/mfaEnrollment:start",Xe(n,e))}function _v(n,e){return ut(n,"POST","/v2/accounts/mfaEnrollment:finalize",Xe(n,e))}var Po="__sak";/**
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
 */var Co=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(Po,"1"),this.storage.removeItem(Po),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};/**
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
 */var wv=1e3,Iv=10,du=class extends Co{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=KI(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let r=this.storage.getItem(t),i=this.localCache[t];r!==i&&e(t,i,r)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,c,u)=>{this.notifyListeners(a,u)});return}let r=e.key;t?this.detachListener():this.stopPolling();let i=()=>{let a=this.storage.getItem(r);!t&&this.localCache[r]===a||this.notifyListeners(r,a)},s=this.storage.getItem(r);GI()&&s!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,Iv):i()}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let i of Array.from(r))i(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:r}),!0)})},wv)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};du.type="LOCAL";/**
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
 */var vv=1e3;function Zc(n){let e=n.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),t=RegExp(`${e}=([^;]+)`);return document.cookie.match(t)?.[1]??null}function eu(n){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${n.split(":")[3]}`}var fu=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:navigator.cookieEnabled??!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=eu(e);return window.cookieStore?(await window.cookieStore.get(t))?.value:Zc(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let r=eu(e);document.cookie=`${r}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let r=eu(e);if(window.cookieStore){let c=(l=>{let g=l.changed.find(b=>b.name===r);g&&t(g.value),l.deleted.find(b=>b.name===r)&&t(null)}),u=()=>window.cookieStore.removeEventListener("change",c);return this.listenerUnsubscribes.set(t,u),window.cookieStore.addEventListener("change",c)}let i=Zc(r),s=setInterval(()=>{let c=Zc(r);c!==i&&(t(c),i=c)},vv),a=()=>clearInterval(s);this.listenerUnsubscribes.set(t,a)}_removeListener(e,t){let r=this.listenerUnsubscribes.get(t);r&&(r(),this.listenerUnsubscribes.delete(t))}};fu.type="COOKIE";/**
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
 */var No=class extends Co{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};No.type="SESSION";var Ru=No;/**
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
 */function Ev(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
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
 */var Do=class n{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(i=>i.isListeningto(e));if(t)return t;let r=new n(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:r,eventType:i,data:s}=t.data,a=this.handlersMap[i];if(!a?.size)return;t.ports[0].postMessage({status:"ack",eventId:r,eventType:i});let c=Array.from(a).map(async l=>l(t.origin,s)),u=await Ev(c);t.ports[0].postMessage({status:"done",eventId:r,eventType:i,response:u})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};Do.receivers=[];/**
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
 */function qp(n="",e=10){let t="";for(let r=0;r<e;r++)t+=Math.floor(Math.random()*10);return n+t}/**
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
 */var pu=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,r=50){let i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let s,a;return new Promise((c,u)=>{let l=qp("",20);i.port1.start();let g=setTimeout(()=>{u(new Error("unsupported_event"))},r);a={messageChannel:i,onMessage(w){let b=w;if(b.data.eventId===l)switch(b.data.status){case"ack":clearTimeout(g),s=setTimeout(()=>{u(new Error("timeout"))},3e3);break;case"done":clearTimeout(s),c(b.data.response);break;default:clearTimeout(g),clearTimeout(s),u(new Error("invalid_response"));break}}},this.handlers.add(a),i.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:l,data:t},[i.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}};/**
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
 */function yp(){return window}/**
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
 */function jp(){return typeof yp().WorkerGlobalScope<"u"&&typeof yp().importScripts=="function"}async function Tv(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function bv(){return navigator?.serviceWorker?.controller||null}function Av(){return jp()?self:null}/**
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
 */var zp="firebaseLocalStorageDb",Sv=1,xo="firebaseLocalStorage",$p="fbase_key",or=class{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}};function Uo(n,e){return n.transaction([xo],e?"readwrite":"readonly").objectStore(xo)}function Rv(){let n=indexedDB.deleteDatabase(zp);return new or(n).toPromise()}function mu(){let n=indexedDB.open(zp,Sv);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{let r=n.result;try{r.createObjectStore(xo,{keyPath:$p})}catch(i){t(i)}}),n.addEventListener("success",async()=>{let r=n.result;r.objectStoreNames.contains(xo)?e(r):(r.close(),await Rv(),e(await mu()))})})}async function _p(n,e,t){let r=Uo(n,!0).put({[$p]:e,value:t});return new or(r).toPromise()}async function kv(n,e){let t=Uo(n,!1).get(e),r=await new or(t).toPromise();return r===void 0?null:r.value}function wp(n,e){let t=Uo(n,!0).delete(e);return new or(t).toPromise()}var Pv=800,Cv=3,gu=class{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await mu(),this.db)}async _withRetries(e){let t=0;for(;;)try{let r=await this._openDb();return await e(r)}catch(r){if(t++>Cv)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return jp()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Do._getInstance(Av()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await Tv(),!this.activeServiceWorker)return;this.sender=new pu(this.activeServiceWorker);let e=await this.sender._send("ping",{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||bv()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;let e=await mu();return await _p(e,Po,"1"),await wp(e,Po),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(r=>_p(r,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){let t=await this._withRetries(r=>kv(r,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>wp(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){let e=await this._withRetries(i=>{let s=Uo(i,!1).getAll();return new or(s).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];let t=[],r=new Set;if(e.length!==0)for(let{fbase_key:i,value:s}of e)r.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(s)&&(this.notifyListeners(i,s),t.push(i));for(let i of Object.keys(this.localCache))this.localCache[i]&&!r.has(i)&&(this.notifyListeners(i,null),t.push(i));return t}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let i of Array.from(r))i(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),Pv)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}};gu.type="LOCAL";/**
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
 */function Ip(n,e){return ut(n,"POST","/v2/accounts/mfaSignIn:start",Xe(n,e))}function Nv(n,e){return ut(n,"POST","/v2/accounts/mfaSignIn:finalize",Xe(n,e))}function Dv(n,e){return ut(n,"POST","/v2/accounts/mfaSignIn:finalize",Xe(n,e))}/**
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
 */var fb=XI("rcb"),pb=new nr(3e4,6e4);/**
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
 */var _o="recaptcha";/**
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
 */async function xv(n,e,t){if(!n._getRecaptchaConfig())try{await ev(n)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let r;if(typeof e=="string"?r={phoneNumber:e}:r=e,"session"in r){let i=r.session;if("phoneNumber"in r){le(i.type==="enroll",n,"internal-error");let s={idToken:i.credential,phoneEnrollmentInfo:{phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await Ji(n,s,"mfaSmsEnrollment",async(l,g)=>{if(g.phoneEnrollmentInfo.captchaResponse===Qi){le(t?.type===_o,l,"argument-error");let w=await tu(l,g,t);return gp(l,w)}return gp(l,g)},"PHONE_PROVIDER").catch(l=>Promise.reject(l))).phoneSessionInfo.sessionInfo}else{le(i.type==="signin",n,"internal-error");let s=r.multiFactorHint?.uid||r.multiFactorUid;le(s,n,"missing-multi-factor-info");let a={mfaPendingCredential:i.credential,mfaEnrollmentId:s,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await Ji(n,a,"mfaSmsSignIn",async(g,w)=>{if(w.phoneSignInInfo.captchaResponse===Qi){le(t?.type===_o,g,"argument-error");let b=await tu(g,w,t);return Ip(g,b)}return Ip(g,w)},"PHONE_PROVIDER").catch(g=>Promise.reject(g))).phoneResponseInfo.sessionInfo}}else{let i={phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await Ji(n,i,"sendVerificationCode",async(u,l)=>{if(l.captchaResponse===Qi){le(t?.type===_o,u,"argument-error");let g=await tu(u,l,t);return pp(u,g)}return pp(u,l)},"PHONE_PROVIDER").catch(u=>Promise.reject(u))).sessionInfo}}finally{t?._reset()}}async function tu(n,e,t){le(t.type===_o,n,"argument-error");let r=await t.verify();le(typeof r=="string",n,"argument-error");let i={...e};if("phoneEnrollmentInfo"in i){let s=i.phoneEnrollmentInfo.phoneNumber,a=i.phoneEnrollmentInfo.captchaResponse,c=i.phoneEnrollmentInfo.clientType,u=i.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(i,{phoneEnrollmentInfo:{phoneNumber:s,recaptchaToken:r,captchaResponse:a,clientType:c,recaptchaVersion:u}}),i}else if("phoneSignInInfo"in i){let s=i.phoneSignInInfo.captchaResponse,a=i.phoneSignInInfo.clientType,c=i.phoneSignInInfo.recaptchaVersion;return Object.assign(i,{phoneSignInInfo:{recaptchaToken:r,captchaResponse:s,clientType:a,recaptchaVersion:c}}),i}else return Object.assign(i,{recaptchaToken:r}),i}/**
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
 */var os=class n{constructor(e){this.providerId=n.PROVIDER_ID,this.auth=Ur(e)}verifyPhoneNumber(e,t){return xv(this.auth,e,ze(t))}static credential(e,t){return es._fromVerification(e,t)}static credentialFromResult(e){let t=e;return n.credentialFromTaggedObject(t)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:r}=e;return t&&r?es._fromTokenResponse(t,r):null}};os.PROVIDER_ID="phone";os.PHONE_SIGN_IN_METHOD="phone";/**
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
 */var as=class extends rr{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Lr(e,this._buildIdpRequest())}_linkToIdToken(e,t){return Lr(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return Lr(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function Ov(n){return Up(n.auth,new as(n),n.bypassAuthState)}function Vv(n){let{auth:e,user:t}=n;return le(t,e,"internal-error"),pv(t,new as(n),n.bypassAuthState)}async function Mv(n){let{auth:e,user:t}=n;return le(t,e,"internal-error"),fv(t,new as(n),n.bypassAuthState)}/**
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
 */var yu=class{constructor(e,t,r,i,s=!1){this.auth=e,this.resolver=r,this.user=i,this.bypassAuthState=s,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){let{urlResponse:t,sessionId:r,postBody:i,tenantId:s,error:a,type:c}=e;if(a){this.reject(a);return}let u={auth:this.auth,requestUri:t,sessionId:r,tenantId:s||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(u))}catch(l){this.reject(l)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return Ov;case"linkViaPopup":case"linkViaRedirect":return Mv;case"reauthViaPopup":case"reauthViaRedirect":return Vv;default:en(this.auth,"internal-error")}}resolve(e){tr(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){tr(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}};/**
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
 */var Lv=new nr(2e3,1e4);var _u=class n extends yu{constructor(e,t,r,i,s){super(e,t,i,s),this.provider=r,this.authWindow=null,this.pollId=null,n.currentPopupAction&&n.currentPopupAction.cancel(),n.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return le(e,this.auth,"internal-error"),e}async onExecution(){tr(this.filter.length===1,"Popup operations only handle one event");let e=qp();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(Mr(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(Mr(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,n.currentPopupAction=null}pollUserCancellation(){let e=()=>{if(this.authWindow?.window?.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Mr(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,Lv.get())};e()}};_u.currentPopupAction=null;/**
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
 */var mb=600*1e3;/**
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
 */var gb=new nr(3e4,6e4);/**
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
 */var yb=new nr(5e3,15e3);/**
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
 */var _b=encodeURIComponent("fac");/**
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
 */var Oo=class{constructor(e){this.factorId=e}_process(e,t,r){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,r);case"signin":return this._finalizeSignIn(e,t.credential);default:return qt("unexpected MultiFactorSessionType")}}},wu=class n extends Oo{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new n(e)}_finalizeEnroll(e,t,r){return gv(e,{idToken:t,displayName:r,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return Nv(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},Vo=class{constructor(){}static assertion(e){return wu._fromCredential(e)}};Vo.FACTOR_ID="phone";var Mo=class{static assertionForEnrollment(e,t){return Lo._fromSecret(e,t)}static assertionForSignIn(e,t){return Lo._fromEnrollmentId(e,t)}static async generateSecret(e){let t=e;le(typeof t.user?.auth<"u","internal-error");let r=await yv(t.user.auth,{idToken:t.credential,totpEnrollmentInfo:{}});return Fo._fromStartTotpMfaEnrollmentResponse(r,t.user.auth)}};Mo.FACTOR_ID="totp";var Lo=class n extends Oo{constructor(e,t,r){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=r}static _fromSecret(e,t){return new n(t,void 0,e)}static _fromEnrollmentId(e,t){return new n(t,e)}async _finalizeEnroll(e,t,r){return le(typeof this.secret<"u",e,"argument-error"),_v(e,{idToken:t,displayName:r,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){le(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let r={verificationCode:this.otp};return Dv(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:r})}},Fo=class n{constructor(e,t,r,i,s,a,c){this.sessionInfo=a,this.auth=c,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=r,this.codeIntervalSeconds=i,this.enrollmentCompletionDeadline=s}static _fromStartTotpMfaEnrollmentResponse(e,t){return new n(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){let r=!1;return(go(e)||go(t))&&(r=!0),r&&(go(e)&&(e=this.auth.currentUser?.email||"unknownuser"),go(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function go(n){return typeof n>"u"||n?.length===0}var vp="@firebase/auth",Ep="1.11.1";/**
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
 */var Iu=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(r=>{e(r?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){le(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};/**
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
 */function Fv(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function Uv(n){bn(new bt("auth",(e,{options:t})=>{let r=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),s=e.getProvider("app-check-internal"),{apiKey:a,authDomain:c}=r.options;le(a&&!a.includes(":"),"invalid-api-key",{appName:r.name});let u={apiKey:a,authDomain:c,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Lp(n)},l=new au(r,i,s,u);return tv(l,t),l},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider("auth-internal").initialize()})),bn(new bt("auth-internal",e=>{let t=Ur(e.getProvider("auth").getImmediate());return(r=>new Iu(r))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),xt(vp,Ep,Fv(n)),xt(vp,Ep,"esm2020")}/**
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
 */var Bv=300,wb=Vf("authIdTokenMaxAge")||Bv;function qv(){return document.getElementsByTagName("head")?.[0]??document}QI({loadJS(n){return new Promise((e,t)=>{let r=document.createElement("script");r.setAttribute("src",n),r.onload=e,r.onerror=i=>{let s=Mr("internal-error");s.customData=i,t(s)},r.type="text/javascript",r.charset="UTF-8",qv().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});Uv("Browser");var Gp=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},Kp={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var tn,ku;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(f,d){function p(){}p.prototype=d.prototype,f.F=d.prototype,f.prototype=new p,f.prototype.constructor=f,f.D=function(y,_,v){for(var E=Array(arguments.length-2),W=2;W<arguments.length;W++)E[W-2]=arguments[W];return d.prototype[_].apply(y,E)}}function t(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(r,t),r.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(f,d,p){p||(p=0);let y=Array(16);if(typeof d=="string")for(var _=0;_<16;++_)y[_]=d.charCodeAt(p++)|d.charCodeAt(p++)<<8|d.charCodeAt(p++)<<16|d.charCodeAt(p++)<<24;else for(_=0;_<16;++_)y[_]=d[p++]|d[p++]<<8|d[p++]<<16|d[p++]<<24;d=f.g[0],p=f.g[1],_=f.g[2];let v=f.g[3],E;E=d+(v^p&(_^v))+y[0]+3614090360&4294967295,d=p+(E<<7&4294967295|E>>>25),E=v+(_^d&(p^_))+y[1]+3905402710&4294967295,v=d+(E<<12&4294967295|E>>>20),E=_+(p^v&(d^p))+y[2]+606105819&4294967295,_=v+(E<<17&4294967295|E>>>15),E=p+(d^_&(v^d))+y[3]+3250441966&4294967295,p=_+(E<<22&4294967295|E>>>10),E=d+(v^p&(_^v))+y[4]+4118548399&4294967295,d=p+(E<<7&4294967295|E>>>25),E=v+(_^d&(p^_))+y[5]+1200080426&4294967295,v=d+(E<<12&4294967295|E>>>20),E=_+(p^v&(d^p))+y[6]+2821735955&4294967295,_=v+(E<<17&4294967295|E>>>15),E=p+(d^_&(v^d))+y[7]+4249261313&4294967295,p=_+(E<<22&4294967295|E>>>10),E=d+(v^p&(_^v))+y[8]+1770035416&4294967295,d=p+(E<<7&4294967295|E>>>25),E=v+(_^d&(p^_))+y[9]+2336552879&4294967295,v=d+(E<<12&4294967295|E>>>20),E=_+(p^v&(d^p))+y[10]+4294925233&4294967295,_=v+(E<<17&4294967295|E>>>15),E=p+(d^_&(v^d))+y[11]+2304563134&4294967295,p=_+(E<<22&4294967295|E>>>10),E=d+(v^p&(_^v))+y[12]+1804603682&4294967295,d=p+(E<<7&4294967295|E>>>25),E=v+(_^d&(p^_))+y[13]+4254626195&4294967295,v=d+(E<<12&4294967295|E>>>20),E=_+(p^v&(d^p))+y[14]+2792965006&4294967295,_=v+(E<<17&4294967295|E>>>15),E=p+(d^_&(v^d))+y[15]+1236535329&4294967295,p=_+(E<<22&4294967295|E>>>10),E=d+(_^v&(p^_))+y[1]+4129170786&4294967295,d=p+(E<<5&4294967295|E>>>27),E=v+(p^_&(d^p))+y[6]+3225465664&4294967295,v=d+(E<<9&4294967295|E>>>23),E=_+(d^p&(v^d))+y[11]+643717713&4294967295,_=v+(E<<14&4294967295|E>>>18),E=p+(v^d&(_^v))+y[0]+3921069994&4294967295,p=_+(E<<20&4294967295|E>>>12),E=d+(_^v&(p^_))+y[5]+3593408605&4294967295,d=p+(E<<5&4294967295|E>>>27),E=v+(p^_&(d^p))+y[10]+38016083&4294967295,v=d+(E<<9&4294967295|E>>>23),E=_+(d^p&(v^d))+y[15]+3634488961&4294967295,_=v+(E<<14&4294967295|E>>>18),E=p+(v^d&(_^v))+y[4]+3889429448&4294967295,p=_+(E<<20&4294967295|E>>>12),E=d+(_^v&(p^_))+y[9]+568446438&4294967295,d=p+(E<<5&4294967295|E>>>27),E=v+(p^_&(d^p))+y[14]+3275163606&4294967295,v=d+(E<<9&4294967295|E>>>23),E=_+(d^p&(v^d))+y[3]+4107603335&4294967295,_=v+(E<<14&4294967295|E>>>18),E=p+(v^d&(_^v))+y[8]+1163531501&4294967295,p=_+(E<<20&4294967295|E>>>12),E=d+(_^v&(p^_))+y[13]+2850285829&4294967295,d=p+(E<<5&4294967295|E>>>27),E=v+(p^_&(d^p))+y[2]+4243563512&4294967295,v=d+(E<<9&4294967295|E>>>23),E=_+(d^p&(v^d))+y[7]+1735328473&4294967295,_=v+(E<<14&4294967295|E>>>18),E=p+(v^d&(_^v))+y[12]+2368359562&4294967295,p=_+(E<<20&4294967295|E>>>12),E=d+(p^_^v)+y[5]+4294588738&4294967295,d=p+(E<<4&4294967295|E>>>28),E=v+(d^p^_)+y[8]+2272392833&4294967295,v=d+(E<<11&4294967295|E>>>21),E=_+(v^d^p)+y[11]+1839030562&4294967295,_=v+(E<<16&4294967295|E>>>16),E=p+(_^v^d)+y[14]+4259657740&4294967295,p=_+(E<<23&4294967295|E>>>9),E=d+(p^_^v)+y[1]+2763975236&4294967295,d=p+(E<<4&4294967295|E>>>28),E=v+(d^p^_)+y[4]+1272893353&4294967295,v=d+(E<<11&4294967295|E>>>21),E=_+(v^d^p)+y[7]+4139469664&4294967295,_=v+(E<<16&4294967295|E>>>16),E=p+(_^v^d)+y[10]+3200236656&4294967295,p=_+(E<<23&4294967295|E>>>9),E=d+(p^_^v)+y[13]+681279174&4294967295,d=p+(E<<4&4294967295|E>>>28),E=v+(d^p^_)+y[0]+3936430074&4294967295,v=d+(E<<11&4294967295|E>>>21),E=_+(v^d^p)+y[3]+3572445317&4294967295,_=v+(E<<16&4294967295|E>>>16),E=p+(_^v^d)+y[6]+76029189&4294967295,p=_+(E<<23&4294967295|E>>>9),E=d+(p^_^v)+y[9]+3654602809&4294967295,d=p+(E<<4&4294967295|E>>>28),E=v+(d^p^_)+y[12]+3873151461&4294967295,v=d+(E<<11&4294967295|E>>>21),E=_+(v^d^p)+y[15]+530742520&4294967295,_=v+(E<<16&4294967295|E>>>16),E=p+(_^v^d)+y[2]+3299628645&4294967295,p=_+(E<<23&4294967295|E>>>9),E=d+(_^(p|~v))+y[0]+4096336452&4294967295,d=p+(E<<6&4294967295|E>>>26),E=v+(p^(d|~_))+y[7]+1126891415&4294967295,v=d+(E<<10&4294967295|E>>>22),E=_+(d^(v|~p))+y[14]+2878612391&4294967295,_=v+(E<<15&4294967295|E>>>17),E=p+(v^(_|~d))+y[5]+4237533241&4294967295,p=_+(E<<21&4294967295|E>>>11),E=d+(_^(p|~v))+y[12]+1700485571&4294967295,d=p+(E<<6&4294967295|E>>>26),E=v+(p^(d|~_))+y[3]+2399980690&4294967295,v=d+(E<<10&4294967295|E>>>22),E=_+(d^(v|~p))+y[10]+4293915773&4294967295,_=v+(E<<15&4294967295|E>>>17),E=p+(v^(_|~d))+y[1]+2240044497&4294967295,p=_+(E<<21&4294967295|E>>>11),E=d+(_^(p|~v))+y[8]+1873313359&4294967295,d=p+(E<<6&4294967295|E>>>26),E=v+(p^(d|~_))+y[15]+4264355552&4294967295,v=d+(E<<10&4294967295|E>>>22),E=_+(d^(v|~p))+y[6]+2734768916&4294967295,_=v+(E<<15&4294967295|E>>>17),E=p+(v^(_|~d))+y[13]+1309151649&4294967295,p=_+(E<<21&4294967295|E>>>11),E=d+(_^(p|~v))+y[4]+4149444226&4294967295,d=p+(E<<6&4294967295|E>>>26),E=v+(p^(d|~_))+y[11]+3174756917&4294967295,v=d+(E<<10&4294967295|E>>>22),E=_+(d^(v|~p))+y[2]+718787259&4294967295,_=v+(E<<15&4294967295|E>>>17),E=p+(v^(_|~d))+y[9]+3951481745&4294967295,f.g[0]=f.g[0]+d&4294967295,f.g[1]=f.g[1]+(_+(E<<21&4294967295|E>>>11))&4294967295,f.g[2]=f.g[2]+_&4294967295,f.g[3]=f.g[3]+v&4294967295}r.prototype.v=function(f,d){d===void 0&&(d=f.length);let p=d-this.blockSize,y=this.C,_=this.h,v=0;for(;v<d;){if(_==0)for(;v<=p;)i(this,f,v),v+=this.blockSize;if(typeof f=="string"){for(;v<d;)if(y[_++]=f.charCodeAt(v++),_==this.blockSize){i(this,y),_=0;break}}else for(;v<d;)if(y[_++]=f[v++],_==this.blockSize){i(this,y),_=0;break}}this.h=_,this.o+=d},r.prototype.A=function(){var f=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);f[0]=128;for(var d=1;d<f.length-8;++d)f[d]=0;d=this.o*8;for(var p=f.length-8;p<f.length;++p)f[p]=d&255,d/=256;for(this.v(f),f=Array(16),d=0,p=0;p<4;++p)for(let y=0;y<32;y+=8)f[d++]=this.g[p]>>>y&255;return f};function s(f,d){var p=c;return Object.prototype.hasOwnProperty.call(p,f)?p[f]:p[f]=d(f)}function a(f,d){this.h=d;let p=[],y=!0;for(let _=f.length-1;_>=0;_--){let v=f[_]|0;y&&v==d||(p[_]=v,y=!1)}this.g=p}var c={};function u(f){return-128<=f&&f<128?s(f,function(d){return new a([d|0],d<0?-1:0)}):new a([f|0],f<0?-1:0)}function l(f){if(isNaN(f)||!isFinite(f))return w;if(f<0)return D(l(-f));let d=[],p=1;for(let y=0;f>=p;y++)d[y]=f/p|0,p*=4294967296;return new a(d,0)}function g(f,d){if(f.length==0)throw Error("number format error: empty string");if(d=d||10,d<2||36<d)throw Error("radix out of range: "+d);if(f.charAt(0)=="-")return D(g(f.substring(1),d));if(f.indexOf("-")>=0)throw Error('number format error: interior "-" character');let p=l(Math.pow(d,8)),y=w;for(let v=0;v<f.length;v+=8){var _=Math.min(8,f.length-v);let E=parseInt(f.substring(v,v+_),d);_<8?(_=l(Math.pow(d,_)),y=y.j(_).add(l(E))):(y=y.j(p),y=y.add(l(E)))}return y}var w=u(0),b=u(1),A=u(16777216);n=a.prototype,n.m=function(){if(N(this))return-D(this).m();let f=0,d=1;for(let p=0;p<this.g.length;p++){let y=this.i(p);f+=(y>=0?y:4294967296+y)*d,d*=4294967296}return f},n.toString=function(f){if(f=f||10,f<2||36<f)throw Error("radix out of range: "+f);if(k(this))return"0";if(N(this))return"-"+D(this).toString(f);let d=l(Math.pow(f,6));var p=this;let y="";for(;;){let _=O(p,d).g;p=U(p,_.j(d));let v=((p.g.length>0?p.g[0]:p.h)>>>0).toString(f);if(p=_,k(p))return v+y;for(;v.length<6;)v="0"+v;y=v+y}},n.i=function(f){return f<0?0:f<this.g.length?this.g[f]:this.h};function k(f){if(f.h!=0)return!1;for(let d=0;d<f.g.length;d++)if(f.g[d]!=0)return!1;return!0}function N(f){return f.h==-1}n.l=function(f){return f=U(this,f),N(f)?-1:k(f)?0:1};function D(f){let d=f.g.length,p=[];for(let y=0;y<d;y++)p[y]=~f.g[y];return new a(p,~f.h).add(b)}n.abs=function(){return N(this)?D(this):this},n.add=function(f){let d=Math.max(this.g.length,f.g.length),p=[],y=0;for(let _=0;_<=d;_++){let v=y+(this.i(_)&65535)+(f.i(_)&65535),E=(v>>>16)+(this.i(_)>>>16)+(f.i(_)>>>16);y=E>>>16,v&=65535,E&=65535,p[_]=E<<16|v}return new a(p,p[p.length-1]&-2147483648?-1:0)};function U(f,d){return f.add(D(d))}n.j=function(f){if(k(this)||k(f))return w;if(N(this))return N(f)?D(this).j(D(f)):D(D(this).j(f));if(N(f))return D(this.j(D(f)));if(this.l(A)<0&&f.l(A)<0)return l(this.m()*f.m());let d=this.g.length+f.g.length,p=[];for(var y=0;y<2*d;y++)p[y]=0;for(y=0;y<this.g.length;y++)for(let _=0;_<f.g.length;_++){let v=this.i(y)>>>16,E=this.i(y)&65535,W=f.i(_)>>>16,j=f.i(_)&65535;p[2*y+2*_]+=E*j,x(p,2*y+2*_),p[2*y+2*_+1]+=v*j,x(p,2*y+2*_+1),p[2*y+2*_+1]+=E*W,x(p,2*y+2*_+1),p[2*y+2*_+2]+=v*W,x(p,2*y+2*_+2)}for(f=0;f<d;f++)p[f]=p[2*f+1]<<16|p[2*f];for(f=d;f<2*d;f++)p[f]=0;return new a(p,0)};function x(f,d){for(;(f[d]&65535)!=f[d];)f[d+1]+=f[d]>>>16,f[d]&=65535,d++}function M(f,d){this.g=f,this.h=d}function O(f,d){if(k(d))throw Error("division by zero");if(k(f))return new M(w,w);if(N(f))return d=O(D(f),d),new M(D(d.g),D(d.h));if(N(d))return d=O(f,D(d)),new M(D(d.g),d.h);if(f.g.length>30){if(N(f)||N(d))throw Error("slowDivide_ only works with positive integers.");for(var p=b,y=d;y.l(f)<=0;)p=F(p),y=F(y);var _=I(p,1),v=I(y,1);for(y=I(y,2),p=I(p,2);!k(y);){var E=v.add(y);E.l(f)<=0&&(_=_.add(p),v=E),y=I(y,1),p=I(p,1)}return d=U(f,_.j(d)),new M(_,d)}for(_=w;f.l(d)>=0;){for(p=Math.max(1,Math.floor(f.m()/d.m())),y=Math.ceil(Math.log(p)/Math.LN2),y=y<=48?1:Math.pow(2,y-48),v=l(p),E=v.j(d);N(E)||E.l(f)>0;)p-=y,v=l(p),E=v.j(d);k(v)&&(v=b),_=_.add(v),f=U(f,E)}return new M(_,f)}n.B=function(f){return O(this,f).h},n.and=function(f){let d=Math.max(this.g.length,f.g.length),p=[];for(let y=0;y<d;y++)p[y]=this.i(y)&f.i(y);return new a(p,this.h&f.h)},n.or=function(f){let d=Math.max(this.g.length,f.g.length),p=[];for(let y=0;y<d;y++)p[y]=this.i(y)|f.i(y);return new a(p,this.h|f.h)},n.xor=function(f){let d=Math.max(this.g.length,f.g.length),p=[];for(let y=0;y<d;y++)p[y]=this.i(y)^f.i(y);return new a(p,this.h^f.h)};function F(f){let d=f.g.length+1,p=[];for(let y=0;y<d;y++)p[y]=f.i(y)<<1|f.i(y-1)>>>31;return new a(p,f.h)}function I(f,d){let p=d>>5;d%=32;let y=f.g.length-p,_=[];for(let v=0;v<y;v++)_[v]=d>0?f.i(v+p)>>>d|f.i(v+p+1)<<32-d:f.i(v+p);return new a(_,f.h)}r.prototype.digest=r.prototype.A,r.prototype.reset=r.prototype.u,r.prototype.update=r.prototype.v,ku=Kp.Md5=r,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.B,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=l,a.fromString=g,tn=Kp.Integer=a}).apply(typeof Gp<"u"?Gp:typeof self<"u"?self:typeof window<"u"?window:{});var Bo=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},nn={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Pu,jv,Br,Cu,cs,qo,Nu,Du,xu;(function(){var n,e=Object.defineProperty;function t(o){o=[typeof globalThis=="object"&&globalThis,o,typeof window=="object"&&window,typeof self=="object"&&self,typeof Bo=="object"&&Bo];for(var h=0;h<o.length;++h){var m=o[h];if(m&&m.Math==Math)return m}throw Error("Cannot find global object")}var r=t(this);function i(o,h){if(h)e:{var m=r;o=o.split(".");for(var T=0;T<o.length-1;T++){var V=o[T];if(!(V in m))break e;m=m[V]}o=o[o.length-1],T=m[o],h=h(T),h!=T&&h!=null&&e(m,o,{configurable:!0,writable:!0,value:h})}}i("Symbol.dispose",function(o){return o||Symbol("Symbol.dispose")}),i("Array.prototype.values",function(o){return o||function(){return this[Symbol.iterator]()}}),i("Object.entries",function(o){return o||function(h){var m=[],T;for(T in h)Object.prototype.hasOwnProperty.call(h,T)&&m.push([T,h[T]]);return m}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var s=s||{},a=this||self;function c(o){var h=typeof o;return h=="object"&&o!=null||h=="function"}function u(o,h,m){return o.call.apply(o.bind,arguments)}function l(o,h,m){return l=u,l.apply(null,arguments)}function g(o,h){var m=Array.prototype.slice.call(arguments,1);return function(){var T=m.slice();return T.push.apply(T,arguments),o.apply(this,T)}}function w(o,h){function m(){}m.prototype=h.prototype,o.Z=h.prototype,o.prototype=new m,o.prototype.constructor=o,o.Ob=function(T,V,B){for(var Z=Array(arguments.length-2),ge=2;ge<arguments.length;ge++)Z[ge-2]=arguments[ge];return h.prototype[V].apply(T,Z)}}var b=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?o=>o&&AsyncContext.Snapshot.wrap(o):o=>o;function A(o){let h=o.length;if(h>0){let m=Array(h);for(let T=0;T<h;T++)m[T]=o[T];return m}return[]}function k(o,h){for(let T=1;T<arguments.length;T++){let V=arguments[T];var m=typeof V;if(m=m!="object"?m:V?Array.isArray(V)?"array":m:"null",m=="array"||m=="object"&&typeof V.length=="number"){m=o.length||0;let B=V.length||0;o.length=m+B;for(let Z=0;Z<B;Z++)o[m+Z]=V[Z]}else o.push(V)}}class N{constructor(h,m){this.i=h,this.j=m,this.h=0,this.g=null}get(){let h;return this.h>0?(this.h--,h=this.g,this.g=h.next,h.next=null):h=this.i(),h}}function D(o){a.setTimeout(()=>{throw o},0)}function U(){var o=f;let h=null;return o.g&&(h=o.g,o.g=o.g.next,o.g||(o.h=null),h.next=null),h}class x{constructor(){this.h=this.g=null}add(h,m){let T=M.get();T.set(h,m),this.h?this.h.next=T:this.g=T,this.h=T}}var M=new N(()=>new O,o=>o.reset());class O{constructor(){this.next=this.g=this.h=null}set(h,m){this.h=h,this.g=m,this.next=null}reset(){this.next=this.g=this.h=null}}let F,I=!1,f=new x,d=()=>{let o=Promise.resolve(void 0);F=()=>{o.then(p)}};function p(){for(var o;o=U();){try{o.h.call(o.g)}catch(m){D(m)}var h=M;h.j(o),h.h<100&&(h.h++,o.next=h.g,h.g=o)}I=!1}function y(){this.u=this.u,this.C=this.C}y.prototype.u=!1,y.prototype.dispose=function(){this.u||(this.u=!0,this.N())},y.prototype[Symbol.dispose]=function(){this.dispose()},y.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function _(o,h){this.type=o,this.g=this.target=h,this.defaultPrevented=!1}_.prototype.h=function(){this.defaultPrevented=!0};var v=(function(){if(!a.addEventListener||!Object.defineProperty)return!1;var o=!1,h=Object.defineProperty({},"passive",{get:function(){o=!0}});try{let m=()=>{};a.addEventListener("test",m,h),a.removeEventListener("test",m,h)}catch{}return o})();function E(o){return/^[\s\xa0]*$/.test(o)}function W(o,h){_.call(this,o?o.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,o&&this.init(o,h)}w(W,_),W.prototype.init=function(o,h){let m=this.type=o.type,T=o.changedTouches&&o.changedTouches.length?o.changedTouches[0]:null;this.target=o.target||o.srcElement,this.g=h,h=o.relatedTarget,h||(m=="mouseover"?h=o.fromElement:m=="mouseout"&&(h=o.toElement)),this.relatedTarget=h,T?(this.clientX=T.clientX!==void 0?T.clientX:T.pageX,this.clientY=T.clientY!==void 0?T.clientY:T.pageY,this.screenX=T.screenX||0,this.screenY=T.screenY||0):(this.clientX=o.clientX!==void 0?o.clientX:o.pageX,this.clientY=o.clientY!==void 0?o.clientY:o.pageY,this.screenX=o.screenX||0,this.screenY=o.screenY||0),this.button=o.button,this.key=o.key||"",this.ctrlKey=o.ctrlKey,this.altKey=o.altKey,this.shiftKey=o.shiftKey,this.metaKey=o.metaKey,this.pointerId=o.pointerId||0,this.pointerType=o.pointerType,this.state=o.state,this.i=o,o.defaultPrevented&&W.Z.h.call(this)},W.prototype.h=function(){W.Z.h.call(this);let o=this.i;o.preventDefault?o.preventDefault():o.returnValue=!1};var j="closure_listenable_"+(Math.random()*1e6|0),X=0;function z(o,h,m,T,V){this.listener=o,this.proxy=null,this.src=h,this.type=m,this.capture=!!T,this.ha=V,this.key=++X,this.da=this.fa=!1}function ue(o){o.da=!0,o.listener=null,o.proxy=null,o.src=null,o.ha=null}function K(o,h,m){for(let T in o)h.call(m,o[T],T,o)}function ne(o,h){for(let m in o)h.call(void 0,o[m],m,o)}function ee(o){let h={};for(let m in o)h[m]=o[m];return h}let Ie="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function _e(o,h){let m,T;for(let V=1;V<arguments.length;V++){T=arguments[V];for(m in T)o[m]=T[m];for(let B=0;B<Ie.length;B++)m=Ie[B],Object.prototype.hasOwnProperty.call(T,m)&&(o[m]=T[m])}}function Se(o){this.src=o,this.g={},this.h=0}Se.prototype.add=function(o,h,m,T,V){let B=o.toString();o=this.g[B],o||(o=this.g[B]=[],this.h++);let Z=S(o,h,T,V);return Z>-1?(h=o[Z],m||(h.fa=!1)):(h=new z(h,this.src,B,!!T,V),h.fa=m,o.push(h)),h};function q(o,h){let m=h.type;if(m in o.g){var T=o.g[m],V=Array.prototype.indexOf.call(T,h,void 0),B;(B=V>=0)&&Array.prototype.splice.call(T,V,1),B&&(ue(h),o.g[m].length==0&&(delete o.g[m],o.h--))}}function S(o,h,m,T){for(let V=0;V<o.length;++V){let B=o[V];if(!B.da&&B.listener==h&&B.capture==!!m&&B.ha==T)return V}return-1}var R="closure_lm_"+(Math.random()*1e6|0),P={};function C(o,h,m,T,V){if(T&&T.once)return H(o,h,m,T,V);if(Array.isArray(h)){for(let B=0;B<h.length;B++)C(o,h[B],m,T,V);return null}return m=tt(m),o&&o[j]?o.J(h,m,c(T)?!!T.capture:!!T,V):L(o,h,m,!1,T,V)}function L(o,h,m,T,V,B){if(!h)throw Error("Invalid event type");let Z=c(V)?!!V.capture:!!V,ge=pe(o);if(ge||(o[R]=ge=new Se(o)),m=ge.add(h,m,T,Z,B),m.proxy)return m;if(T=G(),m.proxy=T,T.src=o,T.listener=m,o.addEventListener)v||(V=Z),V===void 0&&(V=!1),o.addEventListener(h.toString(),T,V);else if(o.attachEvent)o.attachEvent(re(h.toString()),T);else if(o.addListener&&o.removeListener)o.addListener(T);else throw Error("addEventListener and attachEvent are unavailable.");return m}function G(){function o(m){return h.call(o.src,o.listener,m)}let h=oe;return o}function H(o,h,m,T,V){if(Array.isArray(h)){for(let B=0;B<h.length;B++)H(o,h[B],m,T,V);return null}return m=tt(m),o&&o[j]?o.K(h,m,c(T)?!!T.capture:!!T,V):L(o,h,m,!0,T,V)}function J(o,h,m,T,V){if(Array.isArray(h))for(var B=0;B<h.length;B++)J(o,h[B],m,T,V);else T=c(T)?!!T.capture:!!T,m=tt(m),o&&o[j]?(o=o.i,B=String(h).toString(),B in o.g&&(h=o.g[B],m=S(h,m,T,V),m>-1&&(ue(h[m]),Array.prototype.splice.call(h,m,1),h.length==0&&(delete o.g[B],o.h--)))):o&&(o=pe(o))&&(h=o.g[h.toString()],o=-1,h&&(o=S(h,m,T,V)),(m=o>-1?h[o]:null)&&ie(m))}function ie(o){if(typeof o!="number"&&o&&!o.da){var h=o.src;if(h&&h[j])q(h.i,o);else{var m=o.type,T=o.proxy;h.removeEventListener?h.removeEventListener(m,T,o.capture):h.detachEvent?h.detachEvent(re(m),T):h.addListener&&h.removeListener&&h.removeListener(T),(m=pe(h))?(q(m,o),m.h==0&&(m.src=null,h[R]=null)):ue(o)}}}function re(o){return o in P?P[o]:P[o]="on"+o}function oe(o,h){if(o.da)o=!0;else{h=new W(h,this);let m=o.listener,T=o.ha||o.src;o.fa&&ie(o),o=m.call(T,h)}return o}function pe(o){return o=o[R],o instanceof Se?o:null}var ke="__closure_events_fn_"+(Math.random()*1e9>>>0);function tt(o){return typeof o=="function"?o:(o[ke]||(o[ke]=function(h){return o.handleEvent(h)}),o[ke])}function Ce(){y.call(this),this.i=new Se(this),this.M=this,this.G=null}w(Ce,y),Ce.prototype[j]=!0,Ce.prototype.removeEventListener=function(o,h,m,T){J(this,o,h,m,T)};function Le(o,h){var m,T=o.G;if(T)for(m=[];T;T=T.G)m.push(T);if(o=o.M,T=h.type||h,typeof h=="string")h=new _(h,o);else if(h instanceof _)h.target=h.target||o;else{var V=h;h=new _(T,o),_e(h,V)}V=!0;let B,Z;if(m)for(Z=m.length-1;Z>=0;Z--)B=h.g=m[Z],V=Oe(B,T,!0,h)&&V;if(B=h.g=o,V=Oe(B,T,!0,h)&&V,V=Oe(B,T,!1,h)&&V,m)for(Z=0;Z<m.length;Z++)B=h.g=m[Z],V=Oe(B,T,!1,h)&&V}Ce.prototype.N=function(){if(Ce.Z.N.call(this),this.i){var o=this.i;for(let h in o.g){let m=o.g[h];for(let T=0;T<m.length;T++)ue(m[T]);delete o.g[h],o.h--}}this.G=null},Ce.prototype.J=function(o,h,m,T){return this.i.add(String(o),h,!1,m,T)},Ce.prototype.K=function(o,h,m,T){return this.i.add(String(o),h,!0,m,T)};function Oe(o,h,m,T){if(h=o.i.g[String(h)],!h)return!0;h=h.concat();let V=!0;for(let B=0;B<h.length;++B){let Z=h[B];if(Z&&!Z.da&&Z.capture==m){let ge=Z.listener,He=Z.ha||Z.src;Z.fa&&q(o.i,Z),V=ge.call(He,T)!==!1&&V}}return V&&!T.defaultPrevented}function Et(o,h){if(typeof o!="function")if(o&&typeof o.handleEvent=="function")o=l(o.handleEvent,o);else throw Error("Invalid listener argument");return Number(h)>2147483647?-1:a.setTimeout(o,h||0)}function je(o){o.g=Et(()=>{o.g=null,o.i&&(o.i=!1,je(o))},o.l);let h=o.h;o.h=null,o.m.apply(null,h)}class rt extends y{constructor(h,m){super(),this.m=h,this.l=m,this.h=null,this.i=!1,this.g=null}j(h){this.h=arguments,this.g?this.i=!0:je(this)}N(){super.N(),this.g&&(a.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function at(o){y.call(this),this.h=o,this.g={}}w(at,y);var Rr=[];function Ei(o){K(o.g,function(h,m){this.g.hasOwnProperty(m)&&ie(h)},o),o.g={}}at.prototype.N=function(){at.Z.N.call(this),Ei(this)},at.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var Lt=a.JSON.stringify,Tt=a.JSON.parse,$n=class{stringify(o){return a.JSON.stringify(o,void 0)}parse(o){return a.JSON.parse(o,void 0)}};function Ti(){}function Vd(){}var bi={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function lc(){_.call(this,"d")}w(lc,_);function hc(){_.call(this,"c")}w(hc,_);var Gn={},Md=null;function Ks(){return Md=Md||new Ce}Gn.Ia="serverreachability";function Ld(o){_.call(this,Gn.Ia,o)}w(Ld,_);function Ai(o){let h=Ks();Le(h,new Ld(h))}Gn.STAT_EVENT="statevent";function Fd(o,h){_.call(this,Gn.STAT_EVENT,o),this.stat=h}w(Fd,_);function ct(o){let h=Ks();Le(h,new Fd(h,o))}Gn.Ja="timingevent";function Ud(o,h){_.call(this,Gn.Ja,o),this.size=h}w(Ud,_);function Si(o,h){if(typeof o!="function")throw Error("Fn must not be null and must be a function");return a.setTimeout(function(){o()},h)}function Ri(){this.g=!0}Ri.prototype.ua=function(){this.g=!1};function M_(o,h,m,T,V,B){o.info(function(){if(o.g)if(B){var Z="",ge=B.split("&");for(let De=0;De<ge.length;De++){var He=ge[De].split("=");if(He.length>1){let Ye=He[0];He=He[1];let Ut=Ye.split("_");Z=Ut.length>=2&&Ut[1]=="type"?Z+(Ye+"="+He+"&"):Z+(Ye+"=redacted&")}}}else Z=null;else Z=B;return"XMLHTTP REQ ("+T+") [attempt "+V+"]: "+h+`
`+m+`
`+Z})}function L_(o,h,m,T,V,B,Z){o.info(function(){return"XMLHTTP RESP ("+T+") [ attempt "+V+"]: "+h+`
`+m+`
`+B+" "+Z})}function kr(o,h,m,T){o.info(function(){return"XMLHTTP TEXT ("+h+"): "+U_(o,m)+(T?" "+T:"")})}function F_(o,h){o.info(function(){return"TIMEOUT: "+h})}Ri.prototype.info=function(){};function U_(o,h){if(!o.g)return h;if(!h)return null;try{let B=JSON.parse(h);if(B){for(o=0;o<B.length;o++)if(Array.isArray(B[o])){var m=B[o];if(!(m.length<2)){var T=m[1];if(Array.isArray(T)&&!(T.length<1)){var V=T[0];if(V!="noop"&&V!="stop"&&V!="close")for(let Z=1;Z<T.length;Z++)T[Z]=""}}}}return Lt(B)}catch{return h}}var Ws={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},Bd={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},qd;function dc(){}w(dc,Ti),dc.prototype.g=function(){return new XMLHttpRequest},qd=new dc;function ki(o){return encodeURIComponent(String(o))}function B_(o){var h=1;o=o.split(":");let m=[];for(;h>0&&o.length;)m.push(o.shift()),h--;return o.length&&m.push(o.join(":")),m}function gn(o,h,m,T){this.j=o,this.i=h,this.l=m,this.S=T||1,this.V=new at(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new jd}function jd(){this.i=null,this.g="",this.h=!1}var zd={},fc={};function pc(o,h,m){o.M=1,o.A=Qs(Ft(h)),o.u=m,o.R=!0,$d(o,null)}function $d(o,h){o.F=Date.now(),Hs(o),o.B=Ft(o.A);var m=o.B,T=o.S;Array.isArray(T)||(T=[String(T)]),rf(m.i,"t",T),o.C=0,m=o.j.L,o.h=new jd,o.g=Ef(o.j,m?h:null,!o.u),o.P>0&&(o.O=new rt(l(o.Y,o,o.g),o.P)),h=o.V,m=o.g,T=o.ba;var V="readystatechange";Array.isArray(V)||(V&&(Rr[0]=V.toString()),V=Rr);for(let B=0;B<V.length;B++){let Z=C(m,V[B],T||h.handleEvent,!1,h.h||h);if(!Z)break;h.g[Z.key]=Z}h=o.J?ee(o.J):{},o.u?(o.v||(o.v="POST"),h["Content-Type"]="application/x-www-form-urlencoded",o.g.ea(o.B,o.v,o.u,h)):(o.v="GET",o.g.ea(o.B,o.v,null,h)),Ai(),M_(o.i,o.v,o.B,o.l,o.S,o.u)}gn.prototype.ba=function(o){o=o.target;let h=this.O;h&&wn(o)==3?h.j():this.Y(o)},gn.prototype.Y=function(o){try{if(o==this.g)e:{let ge=wn(this.g),He=this.g.ya(),De=this.g.ca();if(!(ge<3)&&(ge!=3||this.g&&(this.h.h||this.g.la()||hf(this.g)))){this.K||ge!=4||He==7||(He==8||De<=0?Ai(3):Ai(2)),mc(this);var h=this.g.ca();this.X=h;var m=q_(this);if(this.o=h==200,L_(this.i,this.v,this.B,this.l,this.S,ge,h),this.o){if(this.U&&!this.L){t:{if(this.g){var T,V=this.g;if((T=V.g?V.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!E(T)){var B=T;break t}}B=null}if(o=B)kr(this.i,this.l,o,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,gc(this,o);else{this.o=!1,this.m=3,ct(12),Kn(this),Pi(this);break e}}if(this.R){o=!0;let Ye;for(;!this.K&&this.C<m.length;)if(Ye=j_(this,m),Ye==fc){ge==4&&(this.m=4,ct(14),o=!1),kr(this.i,this.l,null,"[Incomplete Response]");break}else if(Ye==zd){this.m=4,ct(15),kr(this.i,this.l,m,"[Invalid Chunk]"),o=!1;break}else kr(this.i,this.l,Ye,null),gc(this,Ye);if(Gd(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),ge!=4||m.length!=0||this.h.h||(this.m=1,ct(16),o=!1),this.o=this.o&&o,!o)kr(this.i,this.l,m,"[Invalid Chunked Response]"),Kn(this),Pi(this);else if(m.length>0&&!this.W){this.W=!0;var Z=this.j;Z.g==this&&Z.aa&&!Z.P&&(Z.j.info("Great, no buffering proxy detected. Bytes received: "+m.length),Tc(Z),Z.P=!0,ct(11))}}else kr(this.i,this.l,m,null),gc(this,m);ge==4&&Kn(this),this.o&&!this.K&&(ge==4?_f(this.j,this):(this.o=!1,Hs(this)))}else nw(this.g),h==400&&m.indexOf("Unknown SID")>0?(this.m=3,ct(12)):(this.m=0,ct(13)),Kn(this),Pi(this)}}}catch{}finally{}};function q_(o){if(!Gd(o))return o.g.la();let h=hf(o.g);if(h==="")return"";let m="",T=h.length,V=wn(o.g)==4;if(!o.h.i){if(typeof TextDecoder>"u")return Kn(o),Pi(o),"";o.h.i=new a.TextDecoder}for(let B=0;B<T;B++)o.h.h=!0,m+=o.h.i.decode(h[B],{stream:!(V&&B==T-1)});return h.length=0,o.h.g+=m,o.C=0,o.h.g}function Gd(o){return o.g?o.v=="GET"&&o.M!=2&&o.j.Aa:!1}function j_(o,h){var m=o.C,T=h.indexOf(`
`,m);return T==-1?fc:(m=Number(h.substring(m,T)),isNaN(m)?zd:(T+=1,T+m>h.length?fc:(h=h.slice(T,T+m),o.C=T+m,h)))}gn.prototype.cancel=function(){this.K=!0,Kn(this)};function Hs(o){o.T=Date.now()+o.H,Kd(o,o.H)}function Kd(o,h){if(o.D!=null)throw Error("WatchDog timer not null");o.D=Si(l(o.aa,o),h)}function mc(o){o.D&&(a.clearTimeout(o.D),o.D=null)}gn.prototype.aa=function(){this.D=null;let o=Date.now();o-this.T>=0?(F_(this.i,this.B),this.M!=2&&(Ai(),ct(17)),Kn(this),this.m=2,Pi(this)):Kd(this,this.T-o)};function Pi(o){o.j.I==0||o.K||_f(o.j,o)}function Kn(o){mc(o);var h=o.O;h&&typeof h.dispose=="function"&&h.dispose(),o.O=null,Ei(o.V),o.g&&(h=o.g,o.g=null,h.abort(),h.dispose())}function gc(o,h){try{var m=o.j;if(m.I!=0&&(m.g==o||yc(m.h,o))){if(!o.L&&yc(m.h,o)&&m.I==3){try{var T=m.Ba.g.parse(h)}catch{T=null}if(Array.isArray(T)&&T.length==3){var V=T;if(V[0]==0){e:if(!m.v){if(m.g)if(m.g.F+3e3<o.F)to(m),Zs(m);else break e;Ec(m),ct(18)}}else m.xa=V[1],0<m.xa-m.K&&V[2]<37500&&m.F&&m.A==0&&!m.C&&(m.C=Si(l(m.Va,m),6e3));Qd(m.h)<=1&&m.ta&&(m.ta=void 0)}else Hn(m,11)}else if((o.L||m.g==o)&&to(m),!E(h))for(V=m.Ba.g.parse(h),h=0;h<V.length;h++){let De=V[h],Ye=De[0];if(!(Ye<=m.K))if(m.K=Ye,De=De[1],m.I==2)if(De[0]=="c"){m.M=De[1],m.ba=De[2];let Ut=De[3];Ut!=null&&(m.ka=Ut,m.j.info("VER="+m.ka));let Qn=De[4];Qn!=null&&(m.za=Qn,m.j.info("SVER="+m.za));let In=De[5];In!=null&&typeof In=="number"&&In>0&&(T=1.5*In,m.O=T,m.j.info("backChannelRequestTimeoutMs_="+T)),T=m;let vn=o.g;if(vn){let ro=vn.g?vn.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(ro){var B=T.h;B.g||ro.indexOf("spdy")==-1&&ro.indexOf("quic")==-1&&ro.indexOf("h2")==-1||(B.j=B.l,B.g=new Set,B.h&&(_c(B,B.h),B.h=null))}if(T.G){let bc=vn.g?vn.g.getResponseHeader("X-HTTP-Session-Id"):null;bc&&(T.wa=bc,Fe(T.J,T.G,bc))}}m.I=3,m.l&&m.l.ra(),m.aa&&(m.T=Date.now()-o.F,m.j.info("Handshake RTT: "+m.T+"ms")),T=m;var Z=o;if(T.na=vf(T,T.L?T.ba:null,T.W),Z.L){Jd(T.h,Z);var ge=Z,He=T.O;He&&(ge.H=He),ge.D&&(mc(ge),Hs(ge)),T.g=Z}else gf(T);m.i.length>0&&eo(m)}else De[0]!="stop"&&De[0]!="close"||Hn(m,7);else m.I==3&&(De[0]=="stop"||De[0]=="close"?De[0]=="stop"?Hn(m,7):vc(m):De[0]!="noop"&&m.l&&m.l.qa(De),m.A=0)}}Ai(4)}catch{}}var z_=class{constructor(o,h){this.g=o,this.map=h}};function Wd(o){this.l=o||10,a.PerformanceNavigationTiming?(o=a.performance.getEntriesByType("navigation"),o=o.length>0&&(o[0].nextHopProtocol=="hq"||o[0].nextHopProtocol=="h2")):o=!!(a.chrome&&a.chrome.loadTimes&&a.chrome.loadTimes()&&a.chrome.loadTimes().wasFetchedViaSpdy),this.j=o?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function Hd(o){return o.h?!0:o.g?o.g.size>=o.j:!1}function Qd(o){return o.h?1:o.g?o.g.size:0}function yc(o,h){return o.h?o.h==h:o.g?o.g.has(h):!1}function _c(o,h){o.g?o.g.add(h):o.h=h}function Jd(o,h){o.h&&o.h==h?o.h=null:o.g&&o.g.has(h)&&o.g.delete(h)}Wd.prototype.cancel=function(){if(this.i=Yd(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let o of this.g.values())o.cancel();this.g.clear()}};function Yd(o){if(o.h!=null)return o.i.concat(o.h.G);if(o.g!=null&&o.g.size!==0){let h=o.i;for(let m of o.g.values())h=h.concat(m.G);return h}return A(o.i)}var Xd=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function $_(o,h){if(o){o=o.split("&");for(let m=0;m<o.length;m++){let T=o[m].indexOf("="),V,B=null;T>=0?(V=o[m].substring(0,T),B=o[m].substring(T+1)):V=o[m],h(V,B?decodeURIComponent(B.replace(/\+/g," ")):"")}}}function yn(o){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let h;o instanceof yn?(this.l=o.l,Ci(this,o.j),this.o=o.o,this.g=o.g,Ni(this,o.u),this.h=o.h,wc(this,sf(o.i)),this.m=o.m):o&&(h=String(o).match(Xd))?(this.l=!1,Ci(this,h[1]||"",!0),this.o=Di(h[2]||""),this.g=Di(h[3]||"",!0),Ni(this,h[4]),this.h=Di(h[5]||"",!0),wc(this,h[6]||"",!0),this.m=Di(h[7]||"")):(this.l=!1,this.i=new Oi(null,this.l))}yn.prototype.toString=function(){let o=[];var h=this.j;h&&o.push(xi(h,Zd,!0),":");var m=this.g;return(m||h=="file")&&(o.push("//"),(h=this.o)&&o.push(xi(h,Zd,!0),"@"),o.push(ki(m).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),m=this.u,m!=null&&o.push(":",String(m))),(m=this.h)&&(this.g&&m.charAt(0)!="/"&&o.push("/"),o.push(xi(m,m.charAt(0)=="/"?W_:K_,!0))),(m=this.i.toString())&&o.push("?",m),(m=this.m)&&o.push("#",xi(m,Q_)),o.join("")},yn.prototype.resolve=function(o){let h=Ft(this),m=!!o.j;m?Ci(h,o.j):m=!!o.o,m?h.o=o.o:m=!!o.g,m?h.g=o.g:m=o.u!=null;var T=o.h;if(m)Ni(h,o.u);else if(m=!!o.h){if(T.charAt(0)!="/")if(this.g&&!this.h)T="/"+T;else{var V=h.h.lastIndexOf("/");V!=-1&&(T=h.h.slice(0,V+1)+T)}if(V=T,V==".."||V==".")T="";else if(V.indexOf("./")!=-1||V.indexOf("/.")!=-1){T=V.lastIndexOf("/",0)==0,V=V.split("/");let B=[];for(let Z=0;Z<V.length;){let ge=V[Z++];ge=="."?T&&Z==V.length&&B.push(""):ge==".."?((B.length>1||B.length==1&&B[0]!="")&&B.pop(),T&&Z==V.length&&B.push("")):(B.push(ge),T=!0)}T=B.join("/")}else T=V}return m?h.h=T:m=o.i.toString()!=="",m?wc(h,sf(o.i)):m=!!o.m,m&&(h.m=o.m),h};function Ft(o){return new yn(o)}function Ci(o,h,m){o.j=m?Di(h,!0):h,o.j&&(o.j=o.j.replace(/:$/,""))}function Ni(o,h){if(h){if(h=Number(h),isNaN(h)||h<0)throw Error("Bad port number "+h);o.u=h}else o.u=null}function wc(o,h,m){h instanceof Oi?(o.i=h,J_(o.i,o.l)):(m||(h=xi(h,H_)),o.i=new Oi(h,o.l))}function Fe(o,h,m){o.i.set(h,m)}function Qs(o){return Fe(o,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),o}function Di(o,h){return o?h?decodeURI(o.replace(/%25/g,"%2525")):decodeURIComponent(o):""}function xi(o,h,m){return typeof o=="string"?(o=encodeURI(o).replace(h,G_),m&&(o=o.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),o):null}function G_(o){return o=o.charCodeAt(0),"%"+(o>>4&15).toString(16)+(o&15).toString(16)}var Zd=/[#\/\?@]/g,K_=/[#\?:]/g,W_=/[#\?]/g,H_=/[#\?@]/g,Q_=/#/g;function Oi(o,h){this.h=this.g=null,this.i=o||null,this.j=!!h}function Wn(o){o.g||(o.g=new Map,o.h=0,o.i&&$_(o.i,function(h,m){o.add(decodeURIComponent(h.replace(/\+/g," ")),m)}))}n=Oi.prototype,n.add=function(o,h){Wn(this),this.i=null,o=Pr(this,o);let m=this.g.get(o);return m||this.g.set(o,m=[]),m.push(h),this.h+=1,this};function ef(o,h){Wn(o),h=Pr(o,h),o.g.has(h)&&(o.i=null,o.h-=o.g.get(h).length,o.g.delete(h))}function tf(o,h){return Wn(o),h=Pr(o,h),o.g.has(h)}n.forEach=function(o,h){Wn(this),this.g.forEach(function(m,T){m.forEach(function(V){o.call(h,V,T,this)},this)},this)};function nf(o,h){Wn(o);let m=[];if(typeof h=="string")tf(o,h)&&(m=m.concat(o.g.get(Pr(o,h))));else for(o=Array.from(o.g.values()),h=0;h<o.length;h++)m=m.concat(o[h]);return m}n.set=function(o,h){return Wn(this),this.i=null,o=Pr(this,o),tf(this,o)&&(this.h-=this.g.get(o).length),this.g.set(o,[h]),this.h+=1,this},n.get=function(o,h){return o?(o=nf(this,o),o.length>0?String(o[0]):h):h};function rf(o,h,m){ef(o,h),m.length>0&&(o.i=null,o.g.set(Pr(o,h),A(m)),o.h+=m.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";let o=[],h=Array.from(this.g.keys());for(let T=0;T<h.length;T++){var m=h[T];let V=ki(m);m=nf(this,m);for(let B=0;B<m.length;B++){let Z=V;m[B]!==""&&(Z+="="+ki(m[B])),o.push(Z)}}return this.i=o.join("&")};function sf(o){let h=new Oi;return h.i=o.i,o.g&&(h.g=new Map(o.g),h.h=o.h),h}function Pr(o,h){return h=String(h),o.j&&(h=h.toLowerCase()),h}function J_(o,h){h&&!o.j&&(Wn(o),o.i=null,o.g.forEach(function(m,T){let V=T.toLowerCase();T!=V&&(ef(this,T),rf(this,V,m))},o)),o.j=h}function Y_(o,h){let m=new Ri;if(a.Image){let T=new Image;T.onload=g(_n,m,"TestLoadImage: loaded",!0,h,T),T.onerror=g(_n,m,"TestLoadImage: error",!1,h,T),T.onabort=g(_n,m,"TestLoadImage: abort",!1,h,T),T.ontimeout=g(_n,m,"TestLoadImage: timeout",!1,h,T),a.setTimeout(function(){T.ontimeout&&T.ontimeout()},1e4),T.src=o}else h(!1)}function X_(o,h){let m=new Ri,T=new AbortController,V=setTimeout(()=>{T.abort(),_n(m,"TestPingServer: timeout",!1,h)},1e4);fetch(o,{signal:T.signal}).then(B=>{clearTimeout(V),B.ok?_n(m,"TestPingServer: ok",!0,h):_n(m,"TestPingServer: server error",!1,h)}).catch(()=>{clearTimeout(V),_n(m,"TestPingServer: error",!1,h)})}function _n(o,h,m,T,V){try{V&&(V.onload=null,V.onerror=null,V.onabort=null,V.ontimeout=null),T(m)}catch{}}function Z_(){this.g=new $n}function Js(o){this.i=o.Sb||null,this.h=o.ab||!1}w(Js,Ti),Js.prototype.g=function(){return new Ys(this.i,this.h)};function Ys(o,h){Ce.call(this),this.H=o,this.o=h,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}w(Ys,Ce),n=Ys.prototype,n.open=function(o,h){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=o,this.D=h,this.readyState=1,Mi(this)},n.send=function(o){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;let h={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};o&&(h.body=o),(this.H||a).fetch(new Request(this.D,h)).then(this.Pa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,Vi(this)),this.readyState=0},n.Pa=function(o){if(this.g&&(this.l=o,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=o.headers,this.readyState=2,Mi(this)),this.g&&(this.readyState=3,Mi(this),this.g)))if(this.responseType==="arraybuffer")o.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof a.ReadableStream<"u"&&"body"in o){if(this.j=o.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;of(this)}else o.text().then(this.Oa.bind(this),this.ga.bind(this))};function of(o){o.j.read().then(o.Ma.bind(o)).catch(o.ga.bind(o))}n.Ma=function(o){if(this.g){if(this.o&&o.value)this.response.push(o.value);else if(!this.o){var h=o.value?o.value:new Uint8Array(0);(h=this.B.decode(h,{stream:!o.done}))&&(this.response=this.responseText+=h)}o.done?Vi(this):Mi(this),this.readyState==3&&of(this)}},n.Oa=function(o){this.g&&(this.response=this.responseText=o,Vi(this))},n.Na=function(o){this.g&&(this.response=o,Vi(this))},n.ga=function(){this.g&&Vi(this)};function Vi(o){o.readyState=4,o.l=null,o.j=null,o.B=null,Mi(o)}n.setRequestHeader=function(o,h){this.A.append(o,h)},n.getResponseHeader=function(o){return this.h&&this.h.get(o.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";let o=[],h=this.h.entries();for(var m=h.next();!m.done;)m=m.value,o.push(m[0]+": "+m[1]),m=h.next();return o.join(`\r
`)};function Mi(o){o.onreadystatechange&&o.onreadystatechange.call(o)}Object.defineProperty(Ys.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(o){this.m=o?"include":"same-origin"}});function af(o){let h="";return K(o,function(m,T){h+=T,h+=":",h+=m,h+=`\r
`}),h}function Ic(o,h,m){e:{for(T in m){var T=!1;break e}T=!0}T||(m=af(m),typeof o=="string"?m!=null&&ki(m):Fe(o,h,m))}function Be(o){Ce.call(this),this.headers=new Map,this.L=o||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}w(Be,Ce);var ew=/^https?$/i,tw=["POST","PUT"];n=Be.prototype,n.Fa=function(o){this.H=o},n.ea=function(o,h,m,T){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+o);h=h?h.toUpperCase():"GET",this.D=o,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():qd.g(),this.g.onreadystatechange=b(l(this.Ca,this));try{this.B=!0,this.g.open(h,String(o),!0),this.B=!1}catch(B){cf(this,B);return}if(o=m||"",m=new Map(this.headers),T)if(Object.getPrototypeOf(T)===Object.prototype)for(var V in T)m.set(V,T[V]);else if(typeof T.keys=="function"&&typeof T.get=="function")for(let B of T.keys())m.set(B,T.get(B));else throw Error("Unknown input type for opt_headers: "+String(T));T=Array.from(m.keys()).find(B=>B.toLowerCase()=="content-type"),V=a.FormData&&o instanceof a.FormData,!(Array.prototype.indexOf.call(tw,h,void 0)>=0)||T||V||m.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[B,Z]of m)this.g.setRequestHeader(B,Z);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(o),this.v=!1}catch(B){cf(this,B)}};function cf(o,h){o.h=!1,o.g&&(o.j=!0,o.g.abort(),o.j=!1),o.l=h,o.o=5,uf(o),Xs(o)}function uf(o){o.A||(o.A=!0,Le(o,"complete"),Le(o,"error"))}n.abort=function(o){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=o||7,Le(this,"complete"),Le(this,"abort"),Xs(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Xs(this,!0)),Be.Z.N.call(this)},n.Ca=function(){this.u||(this.B||this.v||this.j?lf(this):this.Xa())},n.Xa=function(){lf(this)};function lf(o){if(o.h&&typeof s<"u"){if(o.v&&wn(o)==4)setTimeout(o.Ca.bind(o),0);else if(Le(o,"readystatechange"),wn(o)==4){o.h=!1;try{let B=o.ca();e:switch(B){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var h=!0;break e;default:h=!1}var m;if(!(m=h)){var T;if(T=B===0){let Z=String(o.D).match(Xd)[1]||null;!Z&&a.self&&a.self.location&&(Z=a.self.location.protocol.slice(0,-1)),T=!ew.test(Z?Z.toLowerCase():"")}m=T}if(m)Le(o,"complete"),Le(o,"success");else{o.o=6;try{var V=wn(o)>2?o.g.statusText:""}catch{V=""}o.l=V+" ["+o.ca()+"]",uf(o)}}finally{Xs(o)}}}}function Xs(o,h){if(o.g){o.m&&(clearTimeout(o.m),o.m=null);let m=o.g;o.g=null,h||Le(o,"ready");try{m.onreadystatechange=null}catch{}}}n.isActive=function(){return!!this.g};function wn(o){return o.g?o.g.readyState:0}n.ca=function(){try{return wn(this)>2?this.g.status:-1}catch{return-1}},n.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.La=function(o){if(this.g){var h=this.g.responseText;return o&&h.indexOf(o)==0&&(h=h.substring(o.length)),Tt(h)}};function hf(o){try{if(!o.g)return null;if("response"in o.g)return o.g.response;switch(o.F){case"":case"text":return o.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in o.g)return o.g.mozResponseArrayBuffer}return null}catch{return null}}function nw(o){let h={};o=(o.g&&wn(o)>=2&&o.g.getAllResponseHeaders()||"").split(`\r
`);for(let T=0;T<o.length;T++){if(E(o[T]))continue;var m=B_(o[T]);let V=m[0];if(m=m[1],typeof m!="string")continue;m=m.trim();let B=h[V]||[];h[V]=B,B.push(m)}ne(h,function(T){return T.join(", ")})}n.ya=function(){return this.o},n.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function Li(o,h,m){return m&&m.internalChannelParams&&m.internalChannelParams[o]||h}function df(o){this.za=0,this.i=[],this.j=new Ri,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=Li("failFast",!1,o),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=Li("baseRetryDelayMs",5e3,o),this.Za=Li("retryDelaySeedMs",1e4,o),this.Ta=Li("forwardChannelMaxRetries",2,o),this.va=Li("forwardChannelRequestTimeoutMs",2e4,o),this.ma=o&&o.xmlHttpFactory||void 0,this.Ua=o&&o.Rb||void 0,this.Aa=o&&o.useFetchStreams||!1,this.O=void 0,this.L=o&&o.supportsCrossDomainXhr||!1,this.M="",this.h=new Wd(o&&o.concurrentRequestLimit),this.Ba=new Z_,this.S=o&&o.fastHandshake||!1,this.R=o&&o.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=o&&o.Pb||!1,o&&o.ua&&this.j.ua(),o&&o.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&o&&o.detectBufferingProxy||!1,this.ia=void 0,o&&o.longPollingTimeout&&o.longPollingTimeout>0&&(this.ia=o.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}n=df.prototype,n.ka=8,n.I=1,n.connect=function(o,h,m,T){ct(0),this.W=o,this.H=h||{},m&&T!==void 0&&(this.H.OSID=m,this.H.OAID=T),this.F=this.X,this.J=vf(this,null,this.W),eo(this)};function vc(o){if(ff(o),o.I==3){var h=o.V++,m=Ft(o.J);if(Fe(m,"SID",o.M),Fe(m,"RID",h),Fe(m,"TYPE","terminate"),Fi(o,m),h=new gn(o,o.j,h),h.M=2,h.A=Qs(Ft(m)),m=!1,a.navigator&&a.navigator.sendBeacon)try{m=a.navigator.sendBeacon(h.A.toString(),"")}catch{}!m&&a.Image&&(new Image().src=h.A,m=!0),m||(h.g=Ef(h.j,null),h.g.ea(h.A)),h.F=Date.now(),Hs(h)}If(o)}function Zs(o){o.g&&(Tc(o),o.g.cancel(),o.g=null)}function ff(o){Zs(o),o.v&&(a.clearTimeout(o.v),o.v=null),to(o),o.h.cancel(),o.m&&(typeof o.m=="number"&&a.clearTimeout(o.m),o.m=null)}function eo(o){if(!Hd(o.h)&&!o.m){o.m=!0;var h=o.Ea;F||d(),I||(F(),I=!0),f.add(h,o),o.D=0}}function rw(o,h){return Qd(o.h)>=o.h.j-(o.m?1:0)?!1:o.m?(o.i=h.G.concat(o.i),!0):o.I==1||o.I==2||o.D>=(o.Sa?0:o.Ta)?!1:(o.m=Si(l(o.Ea,o,h),wf(o,o.D)),o.D++,!0)}n.Ea=function(o){if(this.m)if(this.m=null,this.I==1){if(!o){this.V=Math.floor(Math.random()*1e5),o=this.V++;let V=new gn(this,this.j,o),B=this.o;if(this.U&&(B?(B=ee(B),_e(B,this.U)):B=this.U),this.u!==null||this.R||(V.J=B,B=null),this.S)e:{for(var h=0,m=0;m<this.i.length;m++){t:{var T=this.i[m];if("__data__"in T.map&&(T=T.map.__data__,typeof T=="string")){T=T.length;break t}T=void 0}if(T===void 0)break;if(h+=T,h>4096){h=m;break e}if(h===4096||m===this.i.length-1){h=m+1;break e}}h=1e3}else h=1e3;h=mf(this,V,h),m=Ft(this.J),Fe(m,"RID",o),Fe(m,"CVER",22),this.G&&Fe(m,"X-HTTP-Session-Id",this.G),Fi(this,m),B&&(this.R?h="headers="+ki(af(B))+"&"+h:this.u&&Ic(m,this.u,B)),_c(this.h,V),this.Ra&&Fe(m,"TYPE","init"),this.S?(Fe(m,"$req",h),Fe(m,"SID","null"),V.U=!0,pc(V,m,null)):pc(V,m,h),this.I=2}}else this.I==3&&(o?pf(this,o):this.i.length==0||Hd(this.h)||pf(this))};function pf(o,h){var m;h?m=h.l:m=o.V++;let T=Ft(o.J);Fe(T,"SID",o.M),Fe(T,"RID",m),Fe(T,"AID",o.K),Fi(o,T),o.u&&o.o&&Ic(T,o.u,o.o),m=new gn(o,o.j,m,o.D+1),o.u===null&&(m.J=o.o),h&&(o.i=h.G.concat(o.i)),h=mf(o,m,1e3),m.H=Math.round(o.va*.5)+Math.round(o.va*.5*Math.random()),_c(o.h,m),pc(m,T,h)}function Fi(o,h){o.H&&K(o.H,function(m,T){Fe(h,T,m)}),o.l&&K({},function(m,T){Fe(h,T,m)})}function mf(o,h,m){m=Math.min(o.i.length,m);let T=o.l?l(o.l.Ka,o.l,o):null;e:{var V=o.i;let ge=-1;for(;;){let He=["count="+m];ge==-1?m>0?(ge=V[0].g,He.push("ofs="+ge)):ge=0:He.push("ofs="+ge);let De=!0;for(let Ye=0;Ye<m;Ye++){var B=V[Ye].g;let Ut=V[Ye].map;if(B-=ge,B<0)ge=Math.max(0,V[Ye].g-100),De=!1;else try{B="req"+B+"_"||"";try{var Z=Ut instanceof Map?Ut:Object.entries(Ut);for(let[Qn,In]of Z){let vn=In;c(In)&&(vn=Lt(In)),He.push(B+Qn+"="+encodeURIComponent(vn))}}catch(Qn){throw He.push(B+"type="+encodeURIComponent("_badmap")),Qn}}catch{T&&T(Ut)}}if(De){Z=He.join("&");break e}}Z=void 0}return o=o.i.splice(0,m),h.G=o,Z}function gf(o){if(!o.g&&!o.v){o.Y=1;var h=o.Da;F||d(),I||(F(),I=!0),f.add(h,o),o.A=0}}function Ec(o){return o.g||o.v||o.A>=3?!1:(o.Y++,o.v=Si(l(o.Da,o),wf(o,o.A)),o.A++,!0)}n.Da=function(){if(this.v=null,yf(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var o=4*this.T;this.j.info("BP detection timer enabled: "+o),this.B=Si(l(this.Wa,this),o)}},n.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,ct(10),Zs(this),yf(this))};function Tc(o){o.B!=null&&(a.clearTimeout(o.B),o.B=null)}function yf(o){o.g=new gn(o,o.j,"rpc",o.Y),o.u===null&&(o.g.J=o.o),o.g.P=0;var h=Ft(o.na);Fe(h,"RID","rpc"),Fe(h,"SID",o.M),Fe(h,"AID",o.K),Fe(h,"CI",o.F?"0":"1"),!o.F&&o.ia&&Fe(h,"TO",o.ia),Fe(h,"TYPE","xmlhttp"),Fi(o,h),o.u&&o.o&&Ic(h,o.u,o.o),o.O&&(o.g.H=o.O);var m=o.g;o=o.ba,m.M=1,m.A=Qs(Ft(h)),m.u=null,m.R=!0,$d(m,o)}n.Va=function(){this.C!=null&&(this.C=null,Zs(this),Ec(this),ct(19))};function to(o){o.C!=null&&(a.clearTimeout(o.C),o.C=null)}function _f(o,h){var m=null;if(o.g==h){to(o),Tc(o),o.g=null;var T=2}else if(yc(o.h,h))m=h.G,Jd(o.h,h),T=1;else return;if(o.I!=0){if(h.o)if(T==1){m=h.u?h.u.length:0,h=Date.now()-h.F;var V=o.D;T=Ks(),Le(T,new Ud(T,m)),eo(o)}else gf(o);else if(V=h.m,V==3||V==0&&h.X>0||!(T==1&&rw(o,h)||T==2&&Ec(o)))switch(m&&m.length>0&&(h=o.h,h.i=h.i.concat(m)),V){case 1:Hn(o,5);break;case 4:Hn(o,10);break;case 3:Hn(o,6);break;default:Hn(o,2)}}}function wf(o,h){let m=o.Qa+Math.floor(Math.random()*o.Za);return o.isActive()||(m*=2),m*h}function Hn(o,h){if(o.j.info("Error code "+h),h==2){var m=l(o.bb,o),T=o.Ua;let V=!T;T=new yn(T||"//www.google.com/images/cleardot.gif"),a.location&&a.location.protocol=="http"||Ci(T,"https"),Qs(T),V?Y_(T.toString(),m):X_(T.toString(),m)}else ct(2);o.I=0,o.l&&o.l.pa(h),If(o),ff(o)}n.bb=function(o){o?(this.j.info("Successfully pinged google.com"),ct(2)):(this.j.info("Failed to ping google.com"),ct(1))};function If(o){if(o.I=0,o.ja=[],o.l){let h=Yd(o.h);(h.length!=0||o.i.length!=0)&&(k(o.ja,h),k(o.ja,o.i),o.h.i.length=0,A(o.i),o.i.length=0),o.l.oa()}}function vf(o,h,m){var T=m instanceof yn?Ft(m):new yn(m);if(T.g!="")h&&(T.g=h+"."+T.g),Ni(T,T.u);else{var V=a.location;T=V.protocol,h=h?h+"."+V.hostname:V.hostname,V=+V.port;let B=new yn(null);T&&Ci(B,T),h&&(B.g=h),V&&Ni(B,V),m&&(B.h=m),T=B}return m=o.G,h=o.wa,m&&h&&Fe(T,m,h),Fe(T,"VER",o.ka),Fi(o,T),T}function Ef(o,h,m){if(h&&!o.L)throw Error("Can't create secondary domain capable XhrIo object.");return h=o.Aa&&!o.ma?new Be(new Js({ab:m})):new Be(o.ma),h.Fa(o.L),h}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function Tf(){}n=Tf.prototype,n.ra=function(){},n.qa=function(){},n.pa=function(){},n.oa=function(){},n.isActive=function(){return!0},n.Ka=function(){};function no(){}no.prototype.g=function(o,h){return new ft(o,h)};function ft(o,h){Ce.call(this),this.g=new df(h),this.l=o,this.h=h&&h.messageUrlParams||null,o=h&&h.messageHeaders||null,h&&h.clientProtocolHeaderRequired&&(o?o["X-Client-Protocol"]="webchannel":o={"X-Client-Protocol":"webchannel"}),this.g.o=o,o=h&&h.initMessageHeaders||null,h&&h.messageContentType&&(o?o["X-WebChannel-Content-Type"]=h.messageContentType:o={"X-WebChannel-Content-Type":h.messageContentType}),h&&h.sa&&(o?o["X-WebChannel-Client-Profile"]=h.sa:o={"X-WebChannel-Client-Profile":h.sa}),this.g.U=o,(o=h&&h.Qb)&&!E(o)&&(this.g.u=o),this.A=h&&h.supportsCrossDomainXhr||!1,this.v=h&&h.sendRawJson||!1,(h=h&&h.httpSessionIdParam)&&!E(h)&&(this.g.G=h,o=this.h,o!==null&&h in o&&(o=this.h,h in o&&delete o[h])),this.j=new Cr(this)}w(ft,Ce),ft.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},ft.prototype.close=function(){vc(this.g)},ft.prototype.o=function(o){var h=this.g;if(typeof o=="string"){var m={};m.__data__=o,o=m}else this.v&&(m={},m.__data__=Lt(o),o=m);h.i.push(new z_(h.Ya++,o)),h.I==3&&eo(h)},ft.prototype.N=function(){this.g.l=null,delete this.j,vc(this.g),delete this.g,ft.Z.N.call(this)};function bf(o){lc.call(this),o.__headers__&&(this.headers=o.__headers__,this.statusCode=o.__status__,delete o.__headers__,delete o.__status__);var h=o.__sm__;if(h){e:{for(let m in h){o=m;break e}o=void 0}(this.i=o)&&(o=this.i,h=h!==null&&o in h?h[o]:void 0),this.data=h}else this.data=o}w(bf,lc);function Af(){hc.call(this),this.status=1}w(Af,hc);function Cr(o){this.g=o}w(Cr,Tf),Cr.prototype.ra=function(){Le(this.g,"a")},Cr.prototype.qa=function(o){Le(this.g,new bf(o))},Cr.prototype.pa=function(o){Le(this.g,new Af)},Cr.prototype.oa=function(){Le(this.g,"b")},no.prototype.createWebChannel=no.prototype.g,ft.prototype.send=ft.prototype.o,ft.prototype.open=ft.prototype.m,ft.prototype.close=ft.prototype.close,xu=nn.createWebChannelTransport=function(){return new no},Du=nn.getStatEventTarget=function(){return Ks()},Nu=nn.Event=Gn,qo=nn.Stat={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},Ws.NO_ERROR=0,Ws.TIMEOUT=8,Ws.HTTP_ERROR=6,cs=nn.ErrorCode=Ws,Bd.COMPLETE="complete",Cu=nn.EventType=Bd,Vd.EventType=bi,bi.OPEN="a",bi.CLOSE="b",bi.ERROR="c",bi.MESSAGE="d",Ce.prototype.listen=Ce.prototype.J,Br=nn.WebChannel=Vd,jv=nn.FetchXmlHttpFactory=Js,Be.prototype.listenOnce=Be.prototype.K,Be.prototype.getLastError=Be.prototype.Ha,Be.prototype.getLastErrorCode=Be.prototype.ya,Be.prototype.getStatus=Be.prototype.ca,Be.prototype.getResponseJson=Be.prototype.La,Be.prototype.getResponseText=Be.prototype.la,Be.prototype.send=Be.prototype.ea,Be.prototype.setWithCredentials=Be.prototype.Fa,Pu=nn.XhrIo=Be}).apply(typeof Bo<"u"?Bo:typeof self<"u"?self:typeof window<"u"?window:{});var Wp="@firebase/firestore",Hp="4.9.2";/**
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
 */var di="12.3.0";/**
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
 */var hr=new En("@firebase/firestore");function qr(){return hr.logLevel}function se(n,...e){if(hr.logLevel<=we.DEBUG){let t=e.map(bh);hr.debug(`Firestore (${di}): ${n}`,...t)}}function sn(n,...e){if(hr.logLevel<=we.ERROR){let t=e.map(bh);hr.error(`Firestore (${di}): ${n}`,...t)}}function Hr(n,...e){if(hr.logLevel<=we.WARN){let t=e.map(bh);hr.warn(`Firestore (${di}): ${n}`,...t)}}function bh(n){if(typeof n=="string")return n;try{/**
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
 */function ae(n,e,t){let r="Unexpected state";typeof e=="string"?r=e:t=e,Fm(n,r,t)}function Fm(n,e,t){let r=`FIRESTORE (${di}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{r+=" CONTEXT: "+JSON.stringify(t)}catch{r+=" CONTEXT: "+t}throw sn(r),new Error(r)}function be(n,e,t,r){let i="Unexpected state";typeof t=="string"?i=t:r=t,n||Fm(e,i,r)}function fe(n,e){return n}/**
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
 */var $={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},te=class extends pt{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};/**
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
 */var kt=class{constructor(){this.promise=new Promise(((e,t)=>{this.resolve=e,this.reject=t}))}};/**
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
 */var Ho=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},Fu=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(Ze.UNAUTHENTICATED)))}shutdown(){}},Uu=class{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable((()=>t(this.token.user)))}shutdown(){this.changeListener=null}},Bu=class{constructor(e){this.t=e,this.currentUser=Ze.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){be(this.o===void 0,42304);let r=this.i,i=u=>this.i!==r?(r=this.i,t(u)):Promise.resolve(),s=new kt;this.o=()=>{this.i++,this.currentUser=this.u(),s.resolve(),s=new kt,e.enqueueRetryable((()=>i(this.currentUser)))};let a=()=>{let u=s;e.enqueueRetryable((async()=>{await u.promise,await i(this.currentUser)}))},c=u=>{se("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.o&&(this.auth.addAuthTokenListener(this.o),a())};this.t.onInit((u=>c(u))),setTimeout((()=>{if(!this.auth){let u=this.t.getImmediate({optional:!0});u?c(u):(se("FirebaseAuthCredentialsProvider","Auth not yet detected"),s.resolve(),s=new kt)}}),0),a()}getToken(){let e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then((r=>this.i!==e?(se("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(be(typeof r.accessToken=="string",31837,{l:r}),new Ho(r.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){let e=this.auth&&this.auth.getUid();return be(e===null||typeof e=="string",2055,{h:e}),new Ze(e)}},qu=class{constructor(e,t,r){this.P=e,this.T=t,this.I=r,this.type="FirstParty",this.user=Ze.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);let e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}},ju=class{constructor(e,t,r){this.P=e,this.T=t,this.I=r}getToken(){return Promise.resolve(new qu(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable((()=>t(Ze.FIRST_PARTY)))}shutdown(){}invalidateToken(){}},Qo=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},zu=class{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,At(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){be(this.o===void 0,3512);let r=s=>{s.error!=null&&se("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${s.error.message}`);let a=s.token!==this.m;return this.m=s.token,se("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(s.token):Promise.resolve()};this.o=s=>{e.enqueueRetryable((()=>r(s)))};let i=s=>{se("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=s,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit((s=>i(s))),setTimeout((()=>{if(!this.appCheck){let s=this.V.getImmediate({optional:!0});s?i(s):se("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.p)return Promise.resolve(new Qo(this.p));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((t=>t?(be(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new Qo(t.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}};/**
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
 */function zv(n){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let r=0;r<n;r++)t[r]=Math.floor(256*Math.random());return t}/**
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
 */var gs=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),r="";for(;r.length<20;){let i=zv(40);for(let s=0;s<i.length;++s)r.length<20&&i[s]<t&&(r+=e.charAt(i[s]%62))}return r}};function ve(n,e){return n<e?-1:n>e?1:0}function $u(n,e){let t=Math.min(n.length,e.length);for(let r=0;r<t;r++){let i=n.charAt(r),s=e.charAt(r);if(i!==s)return Ou(i)===Ou(s)?ve(i,s):Ou(i)?1:-1}return ve(n.length,e.length)}var $v=55296,Gv=57343;function Ou(n){let e=n.charCodeAt(0);return e>=$v&&e<=Gv}function Qr(n,e,t){return n.length===e.length&&n.every(((r,i)=>t(r,e[i])))}/**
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
 */var Qp="__name__",Jo=class n{constructor(e,t,r){t===void 0?t=0:t>e.length&&ae(637,{offset:t,range:e.length}),r===void 0?r=e.length-t:r>e.length-t&&ae(1746,{length:r,range:e.length-t}),this.segments=e,this.offset=t,this.len=r}get length(){return this.len}isEqual(e){return n.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof n?e.forEach((r=>{t.push(r)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,r=this.limit();t<r;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let r=Math.min(e.length,t.length);for(let i=0;i<r;i++){let s=n.compareSegments(e.get(i),t.get(i));if(s!==0)return s}return ve(e.length,t.length)}static compareSegments(e,t){let r=n.isNumericId(e),i=n.isNumericId(t);return r&&!i?-1:!r&&i?1:r&&i?n.extractNumericId(e).compare(n.extractNumericId(t)):$u(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return tn.fromString(e.substring(4,e.length-2))}},Ve=class n extends Jo{construct(e,t,r){return new n(e,t,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let r of e){if(r.indexOf("//")>=0)throw new te($.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);t.push(...r.split("/").filter((i=>i.length>0)))}return new n(t)}static emptyPath(){return new n([])}},Kv=/^[_a-zA-Z][_a-zA-Z0-9]*$/,gt=class n extends Jo{construct(e,t,r){return new n(e,t,r)}static isValidIdentifier(e){return Kv.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),n.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Qp}static keyField(){return new n([Qp])}static fromServerFormat(e){let t=[],r="",i=0,s=()=>{if(r.length===0)throw new te($.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(r),r=""},a=!1;for(;i<e.length;){let c=e[i];if(c==="\\"){if(i+1===e.length)throw new te($.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let u=e[i+1];if(u!=="\\"&&u!=="."&&u!=="`")throw new te($.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=u,i+=2}else c==="`"?(a=!a,i++):c!=="."||a?(r+=c,i++):(s(),i++)}if(s(),a)throw new te($.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new n(t)}static emptyPath(){return new n([])}};/**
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
 */var ce=class n{constructor(e){this.path=e}static fromPath(e){return new n(Ve.fromString(e))}static fromName(e){return new n(Ve.fromString(e).popFirst(5))}static empty(){return new n(Ve.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&Ve.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return Ve.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new n(new Ve(e.slice()))}};/**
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
 */function Um(n,e,t){if(!t)throw new te($.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function Wv(n,e,t,r){if(e===!0&&r===!0)throw new te($.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function Jp(n){if(!ce.isDocumentKey(n))throw new te($.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function Yp(n){if(ce.isDocumentKey(n))throw new te($.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function Bm(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function Pa(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{let e=(function(r){return r.constructor?r.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":ae(12329,{type:typeof n})}function Pt(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new te($.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=Pa(n);throw new te($.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}/**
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
 */function We(n,e){let t={typeString:n};return e&&(t.value=e),t}function Ns(n,e){if(!Bm(n))throw new te($.INVALID_ARGUMENT,"JSON must be an object");let t;for(let r in e)if(e[r]){let i=e[r].typeString,s="value"in e[r]?{value:e[r].value}:void 0;if(!(r in n)){t=`JSON missing required field: '${r}'`;break}let a=n[r];if(i&&typeof a!==i){t=`JSON field '${r}' must be a ${i}.`;break}if(s!==void 0&&a!==s.value){t=`Expected '${r}' field to equal '${s.value}'`;break}}if(t)throw new te($.INVALID_ARGUMENT,t);return!0}/**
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
 */var Xp=-62135596800,Zp=1e6,Ne=class n{static now(){return n.fromMillis(Date.now())}static fromDate(e){return n.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),r=Math.floor((e-1e3*t)*Zp);return new n(t,r)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new te($.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new te($.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<Xp)throw new te($.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new te($.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Zp}_compareTo(e){return this.seconds===e.seconds?ve(this.nanoseconds,e.nanoseconds):ve(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:n._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Ns(e,n._jsonSchema))return new n(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-Xp;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};Ne._jsonSchemaVersion="firestore/timestamp/1.0",Ne._jsonSchema={type:We("string",Ne._jsonSchemaVersion),seconds:We("number"),nanoseconds:We("number")};/**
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
 */var he=class n{static fromTimestamp(e){return new n(e)}static min(){return new n(new Ne(0,0))}static max(){return new n(new Ne(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};/**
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
 */var ys=-1,Gu=class{constructor(e,t,r,i){this.indexId=e,this.collectionGroup=t,this.fields=r,this.indexState=i}};Gu.UNKNOWN_ID=-1;function Hv(n,e){let t=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,i=he.fromTimestamp(r===1e9?new Ne(t+1,0):new Ne(t,r));return new dr(i,ce.empty(),e)}function Qv(n){return new dr(n.readTime,n.key,ys)}var dr=class n{constructor(e,t,r){this.readTime=e,this.documentKey=t,this.largestBatchId=r}static min(){return new n(he.min(),ce.empty(),ys)}static max(){return new n(he.max(),ce.empty(),ys)}};function Jv(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=ce.comparator(n.documentKey,e.documentKey),t!==0?t:ve(n.largestBatchId,e.largestBatchId))}/**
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
 */var Yv="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",Ku=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}};/**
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
 */async function fi(n){if(n.code!==$.FAILED_PRECONDITION||n.message!==Yv)throw n;se("LocalStore","Unexpectedly lost primary lease")}/**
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
 */var Q=class n{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)}),(t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)}))}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&ae(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new n(((r,i)=>{this.nextCallback=s=>{this.wrapSuccess(e,s).next(r,i)},this.catchCallback=s=>{this.wrapFailure(t,s).next(r,i)}}))}toPromise(){return new Promise(((e,t)=>{this.next(e,t)}))}wrapUserFunction(e){try{let t=e();return t instanceof n?t:n.resolve(t)}catch(t){return n.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction((()=>e(t))):n.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction((()=>e(t))):n.reject(t)}static resolve(e){return new n(((t,r)=>{t(e)}))}static reject(e){return new n(((t,r)=>{r(e)}))}static waitFor(e){return new n(((t,r)=>{let i=0,s=0,a=!1;e.forEach((c=>{++i,c.next((()=>{++s,a&&s===i&&t()}),(u=>r(u)))})),a=!0,s===i&&t()}))}static or(e){let t=n.resolve(!1);for(let r of e)t=t.next((i=>i?n.resolve(i):r()));return t}static forEach(e,t){let r=[];return e.forEach(((i,s)=>{r.push(t.call(this,i,s))})),this.waitFor(r)}static mapArray(e,t){return new n(((r,i)=>{let s=e.length,a=new Array(s),c=0;for(let u=0;u<s;u++){let l=u;t(e[l]).next((g=>{a[l]=g,++c,c===s&&r(a)}),(g=>i(g)))}}))}static doWhile(e,t){return new n(((r,i)=>{let s=()=>{e()===!0?t().next((()=>{s()}),i):r()};s()}))}};/**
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
 */function Xv(n){let e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function pi(n){return n.name==="IndexedDbTransactionError"}/**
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
 */var Jr=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=r=>this.ae(r),this.ue=r=>t.writeSequenceNumber(r))}ae(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.ue&&this.ue(e),e}};Jr.ce=-1;/**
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
 */var Ah=-1;function Ds(n){return n==null}function _s(n){return n===0&&1/n==-1/0}function Zv(n){return typeof n=="number"&&Number.isInteger(n)&&!_s(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}/**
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
 */var qm="";function eE(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=em(e)),e=tE(n.get(t),e);return em(e)}function tE(n,e){let t=e,r=n.length;for(let i=0;i<r;i++){let s=n.charAt(i);switch(s){case"\0":t+="";break;case qm:t+="";break;default:t+=s}}return t}function em(n){return n+qm+""}/**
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
 */var nE="remoteDocuments",jm="owner";var zm="mutationQueues";var $m="mutations";/**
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
 */var Gm="documentMutations",rE="remoteDocumentsV14";var Km="remoteDocumentGlobal";var Wm="targets";var Hm="targetDocuments";var Qm="targetGlobal",Jm="collectionParents";var Ym="clientMetadata";var Xm="bundles";var Zm="namedQueries";var iE="indexConfiguration";var sE="indexState";var oE="indexEntries";var eg="documentOverlays";var aE="globals";var cE=[zm,$m,Gm,nE,Wm,jm,Qm,Hm,Ym,Km,Jm,Xm,Zm],QA=[...cE,eg],uE=[zm,$m,Gm,rE,Wm,jm,Qm,Hm,Ym,Km,Jm,Xm,Zm,eg],lE=uE,hE=[...lE,iE,sE,oE];var JA=[...hE,aE];/**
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
 */function tm(n){let e=0;for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function Mn(n,e){for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function tg(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}/**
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
 */var qe=class n{constructor(e,t){this.comparator=e,this.root=t||jt.EMPTY}insert(e,t){return new n(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,jt.BLACK,null,null))}remove(e){return new n(this.comparator,this.root.remove(e,this.comparator).copy(null,null,jt.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let r=this.comparator(e,t.key);if(r===0)return t.value;r<0?t=t.left:r>0&&(t=t.right)}return null}indexOf(e){let t=0,r=this.root;for(;!r.isEmpty();){let i=this.comparator(e,r.key);if(i===0)return t+r.left.size;i<0?r=r.left:(t+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((t,r)=>(e(t,r),!1)))}toString(){let e=[];return this.inorderTraversal(((t,r)=>(e.push(`${t}:${r}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new Gr(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new Gr(this.root,e,this.comparator,!1)}getReverseIterator(){return new Gr(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new Gr(this.root,e,this.comparator,!0)}},Gr=class{constructor(e,t,r,i){this.isReverse=i,this.nodeStack=[];let s=1;for(;!e.isEmpty();)if(s=t?r(e.key,t):1,t&&i&&(s*=-1),s<0)e=this.isReverse?e.left:e.right;else{if(s===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},jt=class n{constructor(e,t,r,i,s){this.key=e,this.value=t,this.color=r??n.RED,this.left=i??n.EMPTY,this.right=s??n.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,r,i,s){return new n(e??this.key,t??this.value,r??this.color,i??this.left,s??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,r){let i=this,s=r(e,i.key);return i=s<0?i.copy(null,null,null,i.left.insert(e,t,r),null):s===0?i.copy(null,t,null,null,null):i.copy(null,null,null,null,i.right.insert(e,t,r)),i.fixUp()}removeMin(){if(this.left.isEmpty())return n.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let r,i=this;if(t(e,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(e,t),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),t(e,i.key)===0){if(i.right.isEmpty())return n.EMPTY;r=i.right.min(),i=i.copy(r.key,r.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(e,t))}return i.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,n.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,n.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw ae(43730,{key:this.key,value:this.value});if(this.right.isRed())throw ae(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw ae(27949);return e+(this.isRed()?0:1)}};jt.EMPTY=null,jt.RED=!0,jt.BLACK=!1;jt.EMPTY=new class{constructor(){this.size=0}get key(){throw ae(57766)}get value(){throw ae(16141)}get color(){throw ae(16727)}get left(){throw ae(29726)}get right(){throw ae(36894)}copy(e,t,r,i,s){return this}insert(e,t,r){return new jt(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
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
 */var et=class n{constructor(e){this.comparator=e,this.data=new qe(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((t,r)=>(e(t),!1)))}forEachInRange(e,t){let r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){let i=r.getNext();if(this.comparator(i.key,e[1])>=0)return;t(i.key)}}forEachWhile(e,t){let r;for(r=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new Yo(this.data.getIterator())}getIteratorFrom(e){return new Yo(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach((r=>{t=t.add(r)})),t}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.data.getIterator(),r=e.data.getIterator();for(;t.hasNext();){let i=t.getNext().key,s=r.getNext().key;if(this.comparator(i,s)!==0)return!1}return!0}toArray(){let e=[];return this.forEach((t=>{e.push(t)})),e}toString(){let e=[];return this.forEach((t=>e.push(t))),"SortedSet("+e.toString()+")"}copy(e){let t=new n(this.comparator);return t.data=e,t}},Yo=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};/**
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
 */var Rt=class n{constructor(e){this.fields=e,e.sort(gt.comparator)}static empty(){return new n([])}unionWith(e){let t=new et(gt.comparator);for(let r of this.fields)t=t.add(r);for(let r of e)t=t.add(r);return new n(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Qr(this.fields,e.fields,((t,r)=>t.isEqual(r)))}};/**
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
 */var Xo=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};/**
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
 */var ot=class n{constructor(e){this.binaryString=e}static fromBase64String(e){let t=(function(i){try{return atob(i)}catch(s){throw typeof DOMException<"u"&&s instanceof DOMException?new Xo("Invalid base64 string: "+s):s}})(e);return new n(t)}static fromUint8Array(e){let t=(function(i){let s="";for(let a=0;a<i.length;++a)s+=String.fromCharCode(i[a]);return s})(e);return new n(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){let r=new Uint8Array(t.length);for(let i=0;i<t.length;i++)r[i]=t.charCodeAt(i);return r})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return ve(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};ot.EMPTY_BYTE_STRING=new ot("");var dE=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function on(n){if(be(!!n,39018),typeof n=="string"){let e=0,t=dE.exec(n);if(be(!!t,46558,{timestamp:n}),t[1]){let i=t[1];i=(i+"000000000").substr(0,9),e=Number(i)}let r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:Ue(n.seconds),nanos:Ue(n.nanos)}}function Ue(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function an(n){return typeof n=="string"?ot.fromBase64String(n):ot.fromUint8Array(n)}/**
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
 */var ng="server_timestamp",rg="__type__",ig="__previous_value__",sg="__local_write_time__";function Sh(n){return(n?.mapValue?.fields||{})[rg]?.stringValue===ng}function Ca(n){let e=n.mapValue.fields[ig];return Sh(e)?Ca(e):e}function ws(n){let e=on(n.mapValue.fields[sg].timestampValue);return new Ne(e.seconds,e.nanos)}/**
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
 */var Wu=class{constructor(e,t,r,i,s,a,c,u,l,g){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=i,this.ssl=s,this.forceLongPolling=a,this.autoDetectLongPolling=c,this.longPollingOptions=u,this.useFetchStreams=l,this.isUsingEmulator=g}},Zo="(default)",ea=class n{constructor(e,t){this.projectId=e,this.database=t||Zo}static empty(){return new n("","")}get isDefaultDatabase(){return this.database===Zo}isEqual(e){return e instanceof n&&e.projectId===this.projectId&&e.database===this.database}};/**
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
 */var Rh="__type__",og="__max__",jo={mapValue:{fields:{__type__:{stringValue:og}}}},kh="__vector__",Yr="value";function Dn(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?Sh(n)?4:cg(n)?9007199254740991:ag(n)?10:11:ae(28295,{value:n})}function $t(n,e){if(n===e)return!0;let t=Dn(n);if(t!==Dn(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return ws(n).isEqual(ws(e));case 3:return(function(i,s){if(typeof i.timestampValue=="string"&&typeof s.timestampValue=="string"&&i.timestampValue.length===s.timestampValue.length)return i.timestampValue===s.timestampValue;let a=on(i.timestampValue),c=on(s.timestampValue);return a.seconds===c.seconds&&a.nanos===c.nanos})(n,e);case 5:return n.stringValue===e.stringValue;case 6:return(function(i,s){return an(i.bytesValue).isEqual(an(s.bytesValue))})(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return(function(i,s){return Ue(i.geoPointValue.latitude)===Ue(s.geoPointValue.latitude)&&Ue(i.geoPointValue.longitude)===Ue(s.geoPointValue.longitude)})(n,e);case 2:return(function(i,s){if("integerValue"in i&&"integerValue"in s)return Ue(i.integerValue)===Ue(s.integerValue);if("doubleValue"in i&&"doubleValue"in s){let a=Ue(i.doubleValue),c=Ue(s.doubleValue);return a===c?_s(a)===_s(c):isNaN(a)&&isNaN(c)}return!1})(n,e);case 9:return Qr(n.arrayValue.values||[],e.arrayValue.values||[],$t);case 10:case 11:return(function(i,s){let a=i.mapValue.fields||{},c=s.mapValue.fields||{};if(tm(a)!==tm(c))return!1;for(let u in a)if(a.hasOwnProperty(u)&&(c[u]===void 0||!$t(a[u],c[u])))return!1;return!0})(n,e);default:return ae(52216,{left:n})}}function Is(n,e){return(n.values||[]).find((t=>$t(t,e)))!==void 0}function Xr(n,e){if(n===e)return 0;let t=Dn(n),r=Dn(e);if(t!==r)return ve(t,r);switch(t){case 0:case 9007199254740991:return 0;case 1:return ve(n.booleanValue,e.booleanValue);case 2:return(function(s,a){let c=Ue(s.integerValue||s.doubleValue),u=Ue(a.integerValue||a.doubleValue);return c<u?-1:c>u?1:c===u?0:isNaN(c)?isNaN(u)?0:-1:1})(n,e);case 3:return nm(n.timestampValue,e.timestampValue);case 4:return nm(ws(n),ws(e));case 5:return $u(n.stringValue,e.stringValue);case 6:return(function(s,a){let c=an(s),u=an(a);return c.compareTo(u)})(n.bytesValue,e.bytesValue);case 7:return(function(s,a){let c=s.split("/"),u=a.split("/");for(let l=0;l<c.length&&l<u.length;l++){let g=ve(c[l],u[l]);if(g!==0)return g}return ve(c.length,u.length)})(n.referenceValue,e.referenceValue);case 8:return(function(s,a){let c=ve(Ue(s.latitude),Ue(a.latitude));return c!==0?c:ve(Ue(s.longitude),Ue(a.longitude))})(n.geoPointValue,e.geoPointValue);case 9:return rm(n.arrayValue,e.arrayValue);case 10:return(function(s,a){let c=s.fields||{},u=a.fields||{},l=c[Yr]?.arrayValue,g=u[Yr]?.arrayValue,w=ve(l?.values?.length||0,g?.values?.length||0);return w!==0?w:rm(l,g)})(n.mapValue,e.mapValue);case 11:return(function(s,a){if(s===jo.mapValue&&a===jo.mapValue)return 0;if(s===jo.mapValue)return 1;if(a===jo.mapValue)return-1;let c=s.fields||{},u=Object.keys(c),l=a.fields||{},g=Object.keys(l);u.sort(),g.sort();for(let w=0;w<u.length&&w<g.length;++w){let b=$u(u[w],g[w]);if(b!==0)return b;let A=Xr(c[u[w]],l[g[w]]);if(A!==0)return A}return ve(u.length,g.length)})(n.mapValue,e.mapValue);default:throw ae(23264,{he:t})}}function nm(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return ve(n,e);let t=on(n),r=on(e),i=ve(t.seconds,r.seconds);return i!==0?i:ve(t.nanos,r.nanos)}function rm(n,e){let t=n.values||[],r=e.values||[];for(let i=0;i<t.length&&i<r.length;++i){let s=Xr(t[i],r[i]);if(s)return s}return ve(t.length,r.length)}function Zr(n){return Hu(n)}function Hu(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(t){let r=on(t);return`time(${r.seconds},${r.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(t){return an(t).toBase64()})(n.bytesValue):"referenceValue"in n?(function(t){return ce.fromName(t).toString()})(n.referenceValue):"geoPointValue"in n?(function(t){return`geo(${t.latitude},${t.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(t){let r="[",i=!0;for(let s of t.values||[])i?i=!1:r+=",",r+=Hu(s);return r+"]"})(n.arrayValue):"mapValue"in n?(function(t){let r=Object.keys(t.fields||{}).sort(),i="{",s=!0;for(let a of r)s?s=!1:i+=",",i+=`${a}:${Hu(t.fields[a])}`;return i+"}"})(n.mapValue):ae(61005,{value:n})}function Go(n){switch(Dn(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:let e=Ca(n);return e?16+Go(e):16;case 5:return 2*n.stringValue.length;case 6:return an(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return(function(r){return(r.values||[]).reduce(((i,s)=>i+Go(s)),0)})(n.arrayValue);case 10:case 11:return(function(r){let i=0;return Mn(r.fields,((s,a)=>{i+=s.length+Go(a)})),i})(n.mapValue);default:throw ae(13486,{value:n})}}function im(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function Qu(n){return!!n&&"integerValue"in n}function Ph(n){return!!n&&"arrayValue"in n}function sm(n){return!!n&&"nullValue"in n}function om(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function Ko(n){return!!n&&"mapValue"in n}function ag(n){return(n?.mapValue?.fields||{})[Rh]?.stringValue===kh}function hs(n){if(n.geoPointValue)return{geoPointValue:{...n.geoPointValue}};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:{...n.timestampValue}};if(n.mapValue){let e={mapValue:{fields:{}}};return Mn(n.mapValue.fields,((t,r)=>e.mapValue.fields[t]=hs(r))),e}if(n.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=hs(n.arrayValue.values[t]);return e}return{...n}}function cg(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===og}var XA={mapValue:{fields:{[Rh]:{stringValue:kh},[Yr]:{arrayValue:{}}}}};/**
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
 */var lt=class n{constructor(e){this.value=e}static empty(){return new n({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let r=0;r<e.length-1;++r)if(t=(t.mapValue.fields||{})[e.get(r)],!Ko(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=hs(t)}setAll(e){let t=gt.emptyPath(),r={},i=[];e.forEach(((a,c)=>{if(!t.isImmediateParentOf(c)){let u=this.getFieldsMap(t);this.applyChanges(u,r,i),r={},i=[],t=c.popLast()}a?r[c.lastSegment()]=hs(a):i.push(c.lastSegment())}));let s=this.getFieldsMap(t);this.applyChanges(s,r,i)}delete(e){let t=this.field(e.popLast());Ko(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return $t(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let r=0;r<e.length;++r){let i=t.mapValue.fields[e.get(r)];Ko(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},t.mapValue.fields[e.get(r)]=i),t=i}return t.mapValue.fields}applyChanges(e,t,r){Mn(t,((i,s)=>e[i]=s));for(let i of r)delete e[i]}clone(){return new n(hs(this.value))}};function ug(n){let e=[];return Mn(n.fields,((t,r)=>{let i=new gt([t]);if(Ko(r)){let s=ug(r.mapValue).fields;if(s.length===0)e.push(i);else for(let a of s)e.push(i.child(a))}else e.push(i)})),new Rt(e)}/**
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
 */var _t=class n{constructor(e,t,r,i,s,a,c){this.key=e,this.documentType=t,this.version=r,this.readTime=i,this.createTime=s,this.data=a,this.documentState=c}static newInvalidDocument(e){return new n(e,0,he.min(),he.min(),he.min(),lt.empty(),0)}static newFoundDocument(e,t,r,i){return new n(e,1,t,he.min(),r,i,0)}static newNoDocument(e,t){return new n(e,2,t,he.min(),he.min(),lt.empty(),0)}static newUnknownDocument(e,t){return new n(e,3,t,he.min(),he.min(),lt.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(he.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=lt.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=lt.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=he.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof n&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new n(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};/**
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
 */var ei=class{constructor(e,t){this.position=e,this.inclusive=t}};function am(n,e,t){let r=0;for(let i=0;i<n.position.length;i++){let s=e[i],a=n.position[i];if(s.field.isKeyField()?r=ce.comparator(ce.fromName(a.referenceValue),t.key):r=Xr(a,t.data.field(s.field)),s.dir==="desc"&&(r*=-1),r!==0)break}return r}function cm(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!$t(n.position[t],e.position[t]))return!1;return!0}/**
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
 */var ti=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function fE(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}/**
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
 */var ta=class{},Ke=class n extends ta{constructor(e,t,r){super(),this.field=e,this.op=t,this.value=r}static create(e,t,r){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,r):new Yu(e,t,r):t==="array-contains"?new el(e,r):t==="in"?new tl(e,r):t==="not-in"?new nl(e,r):t==="array-contains-any"?new rl(e,r):new n(e,t,r)}static createKeyFieldInFilter(e,t,r){return t==="in"?new Xu(e,r):new Zu(e,r)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(Xr(t,this.value)):t!==null&&Dn(this.value)===Dn(t)&&this.matchesComparison(Xr(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return ae(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},Ot=class n extends ta{constructor(e,t){super(),this.filters=e,this.op=t,this.Pe=null}static create(e,t){return new n(e,t)}matches(e){return lg(this)?this.filters.find((t=>!t.matches(e)))===void 0:this.filters.find((t=>t.matches(e)))!==void 0}getFlattenedFilters(){return this.Pe!==null||(this.Pe=this.filters.reduce(((e,t)=>e.concat(t.getFlattenedFilters())),[])),this.Pe}getFilters(){return Object.assign([],this.filters)}};function lg(n){return n.op==="and"}function hg(n){return pE(n)&&lg(n)}function pE(n){for(let e of n.filters)if(e instanceof Ot)return!1;return!0}function Ju(n){if(n instanceof Ke)return n.field.canonicalString()+n.op.toString()+Zr(n.value);if(hg(n))return n.filters.map((e=>Ju(e))).join(",");{let e=n.filters.map((t=>Ju(t))).join(",");return`${n.op}(${e})`}}function dg(n,e){return n instanceof Ke?(function(r,i){return i instanceof Ke&&r.op===i.op&&r.field.isEqual(i.field)&&$t(r.value,i.value)})(n,e):n instanceof Ot?(function(r,i){return i instanceof Ot&&r.op===i.op&&r.filters.length===i.filters.length?r.filters.reduce(((s,a,c)=>s&&dg(a,i.filters[c])),!0):!1})(n,e):void ae(19439)}function fg(n){return n instanceof Ke?(function(t){return`${t.field.canonicalString()} ${t.op} ${Zr(t.value)}`})(n):n instanceof Ot?(function(t){return t.op.toString()+" {"+t.getFilters().map(fg).join(" ,")+"}"})(n):"Filter"}var Yu=class extends Ke{constructor(e,t,r){super(e,t,r),this.key=ce.fromName(r.referenceValue)}matches(e){let t=ce.comparator(e.key,this.key);return this.matchesComparison(t)}},Xu=class extends Ke{constructor(e,t){super(e,"in",t),this.keys=pg("in",t)}matches(e){return this.keys.some((t=>t.isEqual(e.key)))}},Zu=class extends Ke{constructor(e,t){super(e,"not-in",t),this.keys=pg("not-in",t)}matches(e){return!this.keys.some((t=>t.isEqual(e.key)))}};function pg(n,e){return(e.arrayValue?.values||[]).map((t=>ce.fromName(t.referenceValue)))}var el=class extends Ke{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return Ph(t)&&Is(t.arrayValue,this.value)}},tl=class extends Ke{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&Is(this.value.arrayValue,t)}},nl=class extends Ke{constructor(e,t){super(e,"not-in",t)}matches(e){if(Is(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!Is(this.value.arrayValue,t)}},rl=class extends Ke{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!Ph(t)||!t.arrayValue.values)&&t.arrayValue.values.some((r=>Is(this.value.arrayValue,r)))}};/**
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
 */var il=class{constructor(e,t=null,r=[],i=[],s=null,a=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=i,this.limit=s,this.startAt=a,this.endAt=c,this.Te=null}};function um(n,e=null,t=[],r=[],i=null,s=null,a=null){return new il(n,e,t,r,i,s,a)}function Ch(n){let e=fe(n);if(e.Te===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map((r=>Ju(r))).join(","),t+="|ob:",t+=e.orderBy.map((r=>(function(s){return s.field.canonicalString()+s.dir})(r))).join(","),Ds(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map((r=>Zr(r))).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map((r=>Zr(r))).join(",")),e.Te=t}return e.Te}function Nh(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!fE(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!dg(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!cm(n.startAt,e.startAt)&&cm(n.endAt,e.endAt)}function sl(n){return ce.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}/**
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
 */var fr=class{constructor(e,t=null,r=[],i=[],s=null,a="F",c=null,u=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=i,this.limit=s,this.limitType=a,this.startAt=c,this.endAt=u,this.Ie=null,this.Ee=null,this.de=null,this.startAt,this.endAt}};function mE(n,e,t,r,i,s,a,c){return new fr(n,e,t,r,i,s,a,c)}function Na(n){return new fr(n)}function lm(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function mg(n){return n.collectionGroup!==null}function ds(n){let e=fe(n);if(e.Ie===null){e.Ie=[];let t=new Set;for(let s of e.explicitOrderBy)e.Ie.push(s),t.add(s.field.canonicalString());let r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let c=new et(gt.comparator);return a.filters.forEach((u=>{u.getFlattenedFilters().forEach((l=>{l.isInequality()&&(c=c.add(l.field))}))})),c})(e).forEach((s=>{t.has(s.canonicalString())||s.isKeyField()||e.Ie.push(new ti(s,r))})),t.has(gt.keyField().canonicalString())||e.Ie.push(new ti(gt.keyField(),r))}return e.Ie}function zt(n){let e=fe(n);return e.Ee||(e.Ee=gE(e,ds(n))),e.Ee}function gE(n,e){if(n.limitType==="F")return um(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map((i=>{let s=i.dir==="desc"?"asc":"desc";return new ti(i.field,s)}));let t=n.endAt?new ei(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new ei(n.startAt.position,n.startAt.inclusive):null;return um(n.path,n.collectionGroup,e,n.filters,n.limit,t,r)}}function ol(n,e){let t=n.filters.concat([e]);return new fr(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function al(n,e,t){return new fr(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function Da(n,e){return Nh(zt(n),zt(e))&&n.limitType===e.limitType}function gg(n){return`${Ch(zt(n))}|lt:${n.limitType}`}function jr(n){return`Query(target=${(function(t){let r=t.path.canonicalString();return t.collectionGroup!==null&&(r+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(r+=`, filters: [${t.filters.map((i=>fg(i))).join(", ")}]`),Ds(t.limit)||(r+=", limit: "+t.limit),t.orderBy.length>0&&(r+=`, orderBy: [${t.orderBy.map((i=>(function(a){return`${a.field.canonicalString()} (${a.dir})`})(i))).join(", ")}]`),t.startAt&&(r+=", startAt: ",r+=t.startAt.inclusive?"b:":"a:",r+=t.startAt.position.map((i=>Zr(i))).join(",")),t.endAt&&(r+=", endAt: ",r+=t.endAt.inclusive?"a:":"b:",r+=t.endAt.position.map((i=>Zr(i))).join(",")),`Target(${r})`})(zt(n))}; limitType=${n.limitType})`}function xa(n,e){return e.isFoundDocument()&&(function(r,i){let s=i.key.path;return r.collectionGroup!==null?i.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(s):ce.isDocumentKey(r.path)?r.path.isEqual(s):r.path.isImmediateParentOf(s)})(n,e)&&(function(r,i){for(let s of ds(r))if(!s.field.isKeyField()&&i.data.field(s.field)===null)return!1;return!0})(n,e)&&(function(r,i){for(let s of r.filters)if(!s.matches(i))return!1;return!0})(n,e)&&(function(r,i){return!(r.startAt&&!(function(a,c,u){let l=am(a,c,u);return a.inclusive?l<=0:l<0})(r.startAt,ds(r),i)||r.endAt&&!(function(a,c,u){let l=am(a,c,u);return a.inclusive?l>=0:l>0})(r.endAt,ds(r),i))})(n,e)}function yE(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function yg(n){return(e,t)=>{let r=!1;for(let i of ds(n)){let s=_E(i,e,t);if(s!==0)return s;r=r||i.field.isKeyField()}return 0}}function _E(n,e,t){let r=n.field.isKeyField()?ce.comparator(e.key,t.key):(function(s,a,c){let u=a.data.field(s),l=c.data.field(s);return u!==null&&l!==null?Xr(u,l):ae(42886)})(n.field,e,t);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return ae(19790,{direction:n.dir})}}/**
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
 */var cn=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r!==void 0){for(let[i,s]of r)if(this.equalsFn(i,e))return s}}has(e){return this.get(e)!==void 0}set(e,t){let r=this.mapKeyFn(e),i=this.inner[r];if(i===void 0)return this.inner[r]=[[e,t]],void this.innerSize++;for(let s=0;s<i.length;s++)if(this.equalsFn(i[s][0],e))return void(i[s]=[e,t]);i.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r===void 0)return!1;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return r.length===1?delete this.inner[t]:r.splice(i,1),this.innerSize--,!0;return!1}forEach(e){Mn(this.inner,((t,r)=>{for(let[i,s]of r)e(i,s)}))}isEmpty(){return tg(this.inner)}size(){return this.innerSize}};/**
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
 */var wE=new qe(ce.comparator);function un(){return wE}var _g=new qe(ce.comparator);function us(...n){let e=_g;for(let t of n)e=e.insert(t.key,t);return e}function wg(n){let e=_g;return n.forEach(((t,r)=>e=e.insert(t,r.overlayedDocument))),e}function cr(){return fs()}function Ig(){return fs()}function fs(){return new cn((n=>n.toString()),((n,e)=>n.isEqual(e)))}var IE=new qe(ce.comparator),vE=new et(ce.comparator);function Ee(...n){let e=vE;for(let t of n)e=e.add(t);return e}var EE=new et(ve);function TE(){return EE}/**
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
 */function Dh(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:_s(e)?"-0":e}}function vg(n){return{integerValue:""+n}}function bE(n,e){return Zv(e)?vg(e):Dh(n,e)}/**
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
 */var ni=class{constructor(){this._=void 0}};function AE(n,e,t){return n instanceof pr?(function(i,s){let a={fields:{[rg]:{stringValue:ng},[sg]:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return s&&Sh(s)&&(s=Ca(s)),s&&(a.fields[ig]=s),{mapValue:a}})(t,e):n instanceof mr?Tg(n,e):n instanceof xn?bg(n,e):(function(i,s){let a=Eg(i,s),c=hm(a)+hm(i.Ae);return Qu(a)&&Qu(i.Ae)?vg(c):Dh(i.serializer,c)})(n,e)}function SE(n,e,t){return n instanceof mr?Tg(n,e):n instanceof xn?bg(n,e):t}function Eg(n,e){return n instanceof ri?(function(r){return Qu(r)||(function(s){return!!s&&"doubleValue"in s})(r)})(e)?e:{integerValue:0}:null}var pr=class extends ni{},mr=class extends ni{constructor(e){super(),this.elements=e}};function Tg(n,e){let t=Ag(e);for(let r of n.elements)t.some((i=>$t(i,r)))||t.push(r);return{arrayValue:{values:t}}}var xn=class extends ni{constructor(e){super(),this.elements=e}};function bg(n,e){let t=Ag(e);for(let r of n.elements)t=t.filter((i=>!$t(i,r)));return{arrayValue:{values:t}}}var ri=class extends ni{constructor(e,t){super(),this.serializer=e,this.Ae=t}};function hm(n){return Ue(n.integerValue||n.doubleValue)}function Ag(n){return Ph(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}/**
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
 */var na=class{constructor(e,t){this.field=e,this.transform=t}};function RE(n,e){return n.field.isEqual(e.field)&&(function(r,i){return r instanceof mr&&i instanceof mr||r instanceof xn&&i instanceof xn?Qr(r.elements,i.elements,$t):r instanceof ri&&i instanceof ri?$t(r.Ae,i.Ae):r instanceof pr&&i instanceof pr})(n.transform,e.transform)}var cl=class{constructor(e,t){this.version=e,this.transformResults=t}},mt=class n{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new n}static exists(e){return new n(void 0,e)}static updateTime(e){return new n(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function Wo(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}var ii=class{};function Sg(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new si(n.key,mt.none()):new gr(n.key,n.data,mt.none());{let t=n.data,r=lt.empty(),i=new et(gt.comparator);for(let s of e.fields)if(!i.has(s)){let a=t.field(s);a===null&&s.length>1&&(s=s.popLast(),a=t.field(s)),a===null?r.delete(s):r.set(s,a),i=i.add(s)}return new Gt(n.key,r,new Rt(i.toArray()),mt.none())}}function kE(n,e,t){n instanceof gr?(function(i,s,a){let c=i.value.clone(),u=fm(i.fieldTransforms,s,a.transformResults);c.setAll(u),s.convertToFoundDocument(a.version,c).setHasCommittedMutations()})(n,e,t):n instanceof Gt?(function(i,s,a){if(!Wo(i.precondition,s))return void s.convertToUnknownDocument(a.version);let c=fm(i.fieldTransforms,s,a.transformResults),u=s.data;u.setAll(Rg(i)),u.setAll(c),s.convertToFoundDocument(a.version,u).setHasCommittedMutations()})(n,e,t):(function(i,s,a){s.convertToNoDocument(a.version).setHasCommittedMutations()})(0,e,t)}function ps(n,e,t,r){return n instanceof gr?(function(s,a,c,u){if(!Wo(s.precondition,a))return c;let l=s.value.clone(),g=pm(s.fieldTransforms,u,a);return l.setAll(g),a.convertToFoundDocument(a.version,l).setHasLocalMutations(),null})(n,e,t,r):n instanceof Gt?(function(s,a,c,u){if(!Wo(s.precondition,a))return c;let l=pm(s.fieldTransforms,u,a),g=a.data;return g.setAll(Rg(s)),g.setAll(l),a.convertToFoundDocument(a.version,g).setHasLocalMutations(),c===null?null:c.unionWith(s.fieldMask.fields).unionWith(s.fieldTransforms.map((w=>w.field)))})(n,e,t,r):(function(s,a,c){return Wo(s.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):c})(n,e,t)}function PE(n,e){let t=null;for(let r of n.fieldTransforms){let i=e.data.field(r.field),s=Eg(r.transform,i||null);s!=null&&(t===null&&(t=lt.empty()),t.set(r.field,s))}return t||null}function dm(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!(function(r,i){return r===void 0&&i===void 0||!(!r||!i)&&Qr(r,i,((s,a)=>RE(s,a)))})(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}var gr=class extends ii{constructor(e,t,r,i=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}},Gt=class extends ii{constructor(e,t,r,i,s=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=i,this.fieldTransforms=s,this.type=1}getFieldMask(){return this.fieldMask}};function Rg(n){let e=new Map;return n.fieldMask.fields.forEach((t=>{if(!t.isEmpty()){let r=n.data.field(t);e.set(t,r)}})),e}function fm(n,e,t){let r=new Map;be(n.length===t.length,32656,{Re:t.length,Ve:n.length});for(let i=0;i<t.length;i++){let s=n[i],a=s.transform,c=e.data.field(s.field);r.set(s.field,SE(a,c,t[i]))}return r}function pm(n,e,t){let r=new Map;for(let i of n){let s=i.transform,a=t.data.field(i.field);r.set(i.field,AE(s,a,e))}return r}var si=class extends ii{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},ra=class extends ii{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};/**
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
 */var ul=class{constructor(e,t,r,i){this.batchId=e,this.localWriteTime=t,this.baseMutations=r,this.mutations=i}applyToRemoteDocument(e,t){let r=t.mutationResults;for(let i=0;i<this.mutations.length;i++){let s=this.mutations[i];s.key.isEqual(e.key)&&kE(s,e,r[i])}}applyToLocalView(e,t){for(let r of this.baseMutations)r.key.isEqual(e.key)&&(t=ps(r,e,t,this.localWriteTime));for(let r of this.mutations)r.key.isEqual(e.key)&&(t=ps(r,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let r=Ig();return this.mutations.forEach((i=>{let s=e.get(i.key),a=s.overlayedDocument,c=this.applyToLocalView(a,s.mutatedFields);c=t.has(i.key)?null:c;let u=Sg(a,c);u!==null&&r.set(i.key,u),a.isValidDocument()||a.convertToNoDocument(he.min())})),r}keys(){return this.mutations.reduce(((e,t)=>e.add(t.key)),Ee())}isEqual(e){return this.batchId===e.batchId&&Qr(this.mutations,e.mutations,((t,r)=>dm(t,r)))&&Qr(this.baseMutations,e.baseMutations,((t,r)=>dm(t,r)))}},ll=class n{constructor(e,t,r,i){this.batch=e,this.commitVersion=t,this.mutationResults=r,this.docVersions=i}static from(e,t,r){be(e.mutations.length===r.length,58842,{me:e.mutations.length,fe:r.length});let i=(function(){return IE})(),s=e.mutations;for(let a=0;a<s.length;a++)i=i.insert(s[a].key,r[a].version);return new n(e,t,r,i)}};/**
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
 */var hl=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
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
 */var dl=class{constructor(e,t){this.count=e,this.unchangedNames=t}};/**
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
 */var $e,Te;function kg(n){switch(n){case $.OK:return ae(64938);case $.CANCELLED:case $.UNKNOWN:case $.DEADLINE_EXCEEDED:case $.RESOURCE_EXHAUSTED:case $.INTERNAL:case $.UNAVAILABLE:case $.UNAUTHENTICATED:return!1;case $.INVALID_ARGUMENT:case $.NOT_FOUND:case $.ALREADY_EXISTS:case $.PERMISSION_DENIED:case $.FAILED_PRECONDITION:case $.ABORTED:case $.OUT_OF_RANGE:case $.UNIMPLEMENTED:case $.DATA_LOSS:return!0;default:return ae(15467,{code:n})}}function Pg(n){if(n===void 0)return sn("GRPC error has no .code"),$.UNKNOWN;switch(n){case $e.OK:return $.OK;case $e.CANCELLED:return $.CANCELLED;case $e.UNKNOWN:return $.UNKNOWN;case $e.DEADLINE_EXCEEDED:return $.DEADLINE_EXCEEDED;case $e.RESOURCE_EXHAUSTED:return $.RESOURCE_EXHAUSTED;case $e.INTERNAL:return $.INTERNAL;case $e.UNAVAILABLE:return $.UNAVAILABLE;case $e.UNAUTHENTICATED:return $.UNAUTHENTICATED;case $e.INVALID_ARGUMENT:return $.INVALID_ARGUMENT;case $e.NOT_FOUND:return $.NOT_FOUND;case $e.ALREADY_EXISTS:return $.ALREADY_EXISTS;case $e.PERMISSION_DENIED:return $.PERMISSION_DENIED;case $e.FAILED_PRECONDITION:return $.FAILED_PRECONDITION;case $e.ABORTED:return $.ABORTED;case $e.OUT_OF_RANGE:return $.OUT_OF_RANGE;case $e.UNIMPLEMENTED:return $.UNIMPLEMENTED;case $e.DATA_LOSS:return $.DATA_LOSS;default:return ae(39323,{code:n})}}(Te=$e||($e={}))[Te.OK=0]="OK",Te[Te.CANCELLED=1]="CANCELLED",Te[Te.UNKNOWN=2]="UNKNOWN",Te[Te.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",Te[Te.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",Te[Te.NOT_FOUND=5]="NOT_FOUND",Te[Te.ALREADY_EXISTS=6]="ALREADY_EXISTS",Te[Te.PERMISSION_DENIED=7]="PERMISSION_DENIED",Te[Te.UNAUTHENTICATED=16]="UNAUTHENTICATED",Te[Te.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",Te[Te.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",Te[Te.ABORTED=10]="ABORTED",Te[Te.OUT_OF_RANGE=11]="OUT_OF_RANGE",Te[Te.UNIMPLEMENTED=12]="UNIMPLEMENTED",Te[Te.INTERNAL=13]="INTERNAL",Te[Te.UNAVAILABLE=14]="UNAVAILABLE",Te[Te.DATA_LOSS=15]="DATA_LOSS";/**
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
 */var CE=null;/**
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
 */function NE(){return new TextEncoder}/**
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
 */var DE=new tn([4294967295,4294967295],0);function mm(n){let e=NE().encode(n),t=new ku;return t.update(e),new Uint8Array(t.digest())}function gm(n){let e=new DataView(n.buffer),t=e.getUint32(0,!0),r=e.getUint32(4,!0),i=e.getUint32(8,!0),s=e.getUint32(12,!0);return[new tn([t,r],0),new tn([i,s],0)]}var fl=class n{constructor(e,t,r){if(this.bitmap=e,this.padding=t,this.hashCount=r,t<0||t>=8)throw new ur(`Invalid padding: ${t}`);if(r<0)throw new ur(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new ur(`Invalid hash count: ${r}`);if(e.length===0&&t!==0)throw new ur(`Invalid padding when bitmap length is 0: ${t}`);this.ge=8*e.length-t,this.pe=tn.fromNumber(this.ge)}ye(e,t,r){let i=e.add(t.multiply(tn.fromNumber(r)));return i.compare(DE)===1&&(i=new tn([i.getBits(0),i.getBits(1)],0)),i.modulo(this.pe).toNumber()}we(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.ge===0)return!1;let t=mm(e),[r,i]=gm(t);for(let s=0;s<this.hashCount;s++){let a=this.ye(r,i,s);if(!this.we(a))return!1}return!0}static create(e,t,r){let i=e%8==0?0:8-e%8,s=new Uint8Array(Math.ceil(e/8)),a=new n(s,i,t);return r.forEach((c=>a.insert(c))),a}insert(e){if(this.ge===0)return;let t=mm(e),[r,i]=gm(t);for(let s=0;s<this.hashCount;s++){let a=this.ye(r,i,s);this.Se(a)}}Se(e){let t=Math.floor(e/8),r=e%8;this.bitmap[t]|=1<<r}},ur=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};/**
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
 */var ia=class n{constructor(e,t,r,i,s){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=r,this.documentUpdates=i,this.resolvedLimboDocuments=s}static createSynthesizedRemoteEventForCurrentChange(e,t,r){let i=new Map;return i.set(e,vs.createSynthesizedTargetChangeForCurrentChange(e,t,r)),new n(he.min(),i,new qe(ve),un(),Ee())}},vs=class n{constructor(e,t,r,i,s){this.resumeToken=e,this.current=t,this.addedDocuments=r,this.modifiedDocuments=i,this.removedDocuments=s}static createSynthesizedTargetChangeForCurrentChange(e,t,r){return new n(r,t,Ee(),Ee(),Ee())}};/**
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
 */var Kr=class{constructor(e,t,r,i){this.be=e,this.removedTargetIds=t,this.key=r,this.De=i}},sa=class{constructor(e,t){this.targetId=e,this.Ce=t}},oa=class{constructor(e,t,r=ot.EMPTY_BYTE_STRING,i=null){this.state=e,this.targetIds=t,this.resumeToken=r,this.cause=i}},aa=class{constructor(){this.ve=0,this.Fe=ym(),this.Me=ot.EMPTY_BYTE_STRING,this.xe=!1,this.Oe=!0}get current(){return this.xe}get resumeToken(){return this.Me}get Ne(){return this.ve!==0}get Be(){return this.Oe}Le(e){e.approximateByteSize()>0&&(this.Oe=!0,this.Me=e)}ke(){let e=Ee(),t=Ee(),r=Ee();return this.Fe.forEach(((i,s)=>{switch(s){case 0:e=e.add(i);break;case 2:t=t.add(i);break;case 1:r=r.add(i);break;default:ae(38017,{changeType:s})}})),new vs(this.Me,this.xe,e,t,r)}qe(){this.Oe=!1,this.Fe=ym()}Qe(e,t){this.Oe=!0,this.Fe=this.Fe.insert(e,t)}$e(e){this.Oe=!0,this.Fe=this.Fe.remove(e)}Ue(){this.ve+=1}Ke(){this.ve-=1,be(this.ve>=0,3241,{ve:this.ve})}We(){this.Oe=!0,this.xe=!0}},pl=class{constructor(e){this.Ge=e,this.ze=new Map,this.je=un(),this.Je=zo(),this.He=zo(),this.Ye=new qe(ve)}Ze(e){for(let t of e.be)e.De&&e.De.isFoundDocument()?this.Xe(t,e.De):this.et(t,e.key,e.De);for(let t of e.removedTargetIds)this.et(t,e.key,e.De)}tt(e){this.forEachTarget(e,(t=>{let r=this.nt(t);switch(e.state){case 0:this.rt(t)&&r.Le(e.resumeToken);break;case 1:r.Ke(),r.Ne||r.qe(),r.Le(e.resumeToken);break;case 2:r.Ke(),r.Ne||this.removeTarget(t);break;case 3:this.rt(t)&&(r.We(),r.Le(e.resumeToken));break;case 4:this.rt(t)&&(this.it(t),r.Le(e.resumeToken));break;default:ae(56790,{state:e.state})}}))}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.ze.forEach(((r,i)=>{this.rt(i)&&t(i)}))}st(e){let t=e.targetId,r=e.Ce.count,i=this.ot(t);if(i){let s=i.target;if(sl(s))if(r===0){let a=new ce(s.path);this.et(t,a,_t.newNoDocument(a,he.min()))}else be(r===1,20013,{expectedCount:r});else{let a=this._t(t);if(a!==r){let c=this.ut(e),u=c?this.ct(c,e,a):1;if(u!==0){this.it(t);let l=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Ye=this.Ye.insert(t,l)}CE?.lt((function(g,w,b,A,k){let N={localCacheCount:g,existenceFilterCount:w.count,databaseId:b.database,projectId:b.projectId},D=w.unchangedNames;return D&&(N.bloomFilter={applied:k===0,hashCount:D?.hashCount??0,bitmapLength:D?.bits?.bitmap?.length??0,padding:D?.bits?.padding??0,mightContain:U=>A?.mightContain(U)??!1}),N})(a,e.Ce,this.Ge.ht(),c,u))}}}}ut(e){let t=e.Ce.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:r="",padding:i=0},hashCount:s=0}=t,a,c;try{a=an(r).toUint8Array()}catch(u){if(u instanceof Xo)return Hr("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{c=new fl(a,i,s)}catch(u){return Hr(u instanceof ur?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return c.ge===0?null:c}ct(e,t,r){return t.Ce.count===r-this.Pt(e,t.targetId)?0:2}Pt(e,t){let r=this.Ge.getRemoteKeysForTarget(t),i=0;return r.forEach((s=>{let a=this.Ge.ht(),c=`projects/${a.projectId}/databases/${a.database}/documents/${s.path.canonicalString()}`;e.mightContain(c)||(this.et(t,s,null),i++)})),i}Tt(e){let t=new Map;this.ze.forEach(((s,a)=>{let c=this.ot(a);if(c){if(s.current&&sl(c.target)){let u=new ce(c.target.path);this.It(u).has(a)||this.Et(a,u)||this.et(a,u,_t.newNoDocument(u,e))}s.Be&&(t.set(a,s.ke()),s.qe())}}));let r=Ee();this.He.forEach(((s,a)=>{let c=!0;a.forEachWhile((u=>{let l=this.ot(u);return!l||l.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)})),c&&(r=r.add(s))})),this.je.forEach(((s,a)=>a.setReadTime(e)));let i=new ia(e,t,this.Ye,this.je,r);return this.je=un(),this.Je=zo(),this.He=zo(),this.Ye=new qe(ve),i}Xe(e,t){if(!this.rt(e))return;let r=this.Et(e,t.key)?2:0;this.nt(e).Qe(t.key,r),this.je=this.je.insert(t.key,t),this.Je=this.Je.insert(t.key,this.It(t.key).add(e)),this.He=this.He.insert(t.key,this.dt(t.key).add(e))}et(e,t,r){if(!this.rt(e))return;let i=this.nt(e);this.Et(e,t)?i.Qe(t,1):i.$e(t),this.He=this.He.insert(t,this.dt(t).delete(e)),this.He=this.He.insert(t,this.dt(t).add(e)),r&&(this.je=this.je.insert(t,r))}removeTarget(e){this.ze.delete(e)}_t(e){let t=this.nt(e).ke();return this.Ge.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}Ue(e){this.nt(e).Ue()}nt(e){let t=this.ze.get(e);return t||(t=new aa,this.ze.set(e,t)),t}dt(e){let t=this.He.get(e);return t||(t=new et(ve),this.He=this.He.insert(e,t)),t}It(e){let t=this.Je.get(e);return t||(t=new et(ve),this.Je=this.Je.insert(e,t)),t}rt(e){let t=this.ot(e)!==null;return t||se("WatchChangeAggregator","Detected inactive target",e),t}ot(e){let t=this.ze.get(e);return t&&t.Ne?null:this.Ge.At(e)}it(e){this.ze.set(e,new aa),this.Ge.getRemoteKeysForTarget(e).forEach((t=>{this.et(e,t,null)}))}Et(e,t){return this.Ge.getRemoteKeysForTarget(e).has(t)}};function zo(){return new qe(ce.comparator)}function ym(){return new qe(ce.comparator)}var xE={asc:"ASCENDING",desc:"DESCENDING"},OE={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},VE={and:"AND",or:"OR"},ml=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function gl(n,e){return n.useProto3Json||Ds(e)?e:{value:e}}function ca(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Cg(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function ME(n,e){return ca(n,e.toTimestamp())}function yt(n){return be(!!n,49232),he.fromTimestamp((function(t){let r=on(t);return new Ne(r.seconds,r.nanos)})(n))}function xh(n,e){return yl(n,e).canonicalString()}function yl(n,e){let t=(function(i){return new Ve(["projects",i.projectId,"databases",i.database])})(n).child("documents");return e===void 0?t:t.child(e)}function Ng(n){let e=Ve.fromString(n);return be(Lg(e),10190,{key:e.toString()}),e}function ua(n,e){return xh(n.databaseId,e.path)}function ms(n,e){let t=Ng(e);if(t.get(1)!==n.databaseId.projectId)throw new te($.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new te($.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new ce(xg(t))}function Dg(n,e){return xh(n.databaseId,e)}function LE(n){let e=Ng(n);return e.length===4?Ve.emptyPath():xg(e)}function _l(n){return new Ve(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function xg(n){return be(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function _m(n,e,t){return{name:ua(n,e),fields:t.value.mapValue.fields}}function FE(n,e){return"found"in e?(function(r,i){be(!!i.found,43571),i.found.name,i.found.updateTime;let s=ms(r,i.found.name),a=yt(i.found.updateTime),c=i.found.createTime?yt(i.found.createTime):he.min(),u=new lt({mapValue:{fields:i.found.fields}});return _t.newFoundDocument(s,a,c,u)})(n,e):"missing"in e?(function(r,i){be(!!i.missing,3894),be(!!i.readTime,22933);let s=ms(r,i.missing),a=yt(i.readTime);return _t.newNoDocument(s,a)})(n,e):ae(7234,{result:e})}function UE(n,e){let t;if("targetChange"in e){e.targetChange;let r=(function(l){return l==="NO_CHANGE"?0:l==="ADD"?1:l==="REMOVE"?2:l==="CURRENT"?3:l==="RESET"?4:ae(39313,{state:l})})(e.targetChange.targetChangeType||"NO_CHANGE"),i=e.targetChange.targetIds||[],s=(function(l,g){return l.useProto3Json?(be(g===void 0||typeof g=="string",58123),ot.fromBase64String(g||"")):(be(g===void 0||g instanceof Buffer||g instanceof Uint8Array,16193),ot.fromUint8Array(g||new Uint8Array))})(n,e.targetChange.resumeToken),a=e.targetChange.cause,c=a&&(function(l){let g=l.code===void 0?$.UNKNOWN:Pg(l.code);return new te(g,l.message||"")})(a);t=new oa(r,i,s,c||null)}else if("documentChange"in e){e.documentChange;let r=e.documentChange;r.document,r.document.name,r.document.updateTime;let i=ms(n,r.document.name),s=yt(r.document.updateTime),a=r.document.createTime?yt(r.document.createTime):he.min(),c=new lt({mapValue:{fields:r.document.fields}}),u=_t.newFoundDocument(i,s,a,c),l=r.targetIds||[],g=r.removedTargetIds||[];t=new Kr(l,g,u.key,u)}else if("documentDelete"in e){e.documentDelete;let r=e.documentDelete;r.document;let i=ms(n,r.document),s=r.readTime?yt(r.readTime):he.min(),a=_t.newNoDocument(i,s),c=r.removedTargetIds||[];t=new Kr([],c,a.key,a)}else if("documentRemove"in e){e.documentRemove;let r=e.documentRemove;r.document;let i=ms(n,r.document),s=r.removedTargetIds||[];t=new Kr([],s,i,null)}else{if(!("filter"in e))return ae(11601,{Rt:e});{e.filter;let r=e.filter;r.targetId;let{count:i=0,unchangedNames:s}=r,a=new dl(i,s),c=r.targetId;t=new sa(c,a)}}return t}function Og(n,e){let t;if(e instanceof gr)t={update:_m(n,e.key,e.value)};else if(e instanceof si)t={delete:ua(n,e.key)};else if(e instanceof Gt)t={update:_m(n,e.key,e.data),updateMask:HE(e.fieldMask)};else{if(!(e instanceof ra))return ae(16599,{Vt:e.type});t={verify:ua(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map((r=>(function(s,a){let c=a.transform;if(c instanceof pr)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof mr)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof xn)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof ri)return{fieldPath:a.field.canonicalString(),increment:c.Ae};throw ae(20930,{transform:a.transform})})(0,r)))),e.precondition.isNone||(t.currentDocument=(function(i,s){return s.updateTime!==void 0?{updateTime:ME(i,s.updateTime)}:s.exists!==void 0?{exists:s.exists}:ae(27497)})(n,e.precondition)),t}function BE(n,e){return n&&n.length>0?(be(e!==void 0,14353),n.map((t=>(function(i,s){let a=i.updateTime?yt(i.updateTime):yt(s);return a.isEqual(he.min())&&(a=yt(s)),new cl(a,i.transformResults||[])})(t,e)))):[]}function qE(n,e){return{documents:[Dg(n,e.path)]}}function jE(n,e){let t={structuredQuery:{}},r=e.path,i;e.collectionGroup!==null?(i=r,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(i=r.popLast(),t.structuredQuery.from=[{collectionId:r.lastSegment()}]),t.parent=Dg(n,i);let s=(function(l){if(l.length!==0)return Mg(Ot.create(l,"and"))})(e.filters);s&&(t.structuredQuery.where=s);let a=(function(l){if(l.length!==0)return l.map((g=>(function(b){return{field:zr(b.field),direction:GE(b.dir)}})(g)))})(e.orderBy);a&&(t.structuredQuery.orderBy=a);let c=gl(n,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=(function(l){return{before:l.inclusive,values:l.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(l){return{before:!l.inclusive,values:l.position}})(e.endAt)),{ft:t,parent:i}}function zE(n){let e=LE(n.parent),t=n.structuredQuery,r=t.from?t.from.length:0,i=null;if(r>0){be(r===1,65062);let g=t.from[0];g.allDescendants?i=g.collectionId:e=e.child(g.collectionId)}let s=[];t.where&&(s=(function(w){let b=Vg(w);return b instanceof Ot&&hg(b)?b.getFilters():[b]})(t.where));let a=[];t.orderBy&&(a=(function(w){return w.map((b=>(function(k){return new ti($r(k.field),(function(D){switch(D){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(k.direction))})(b)))})(t.orderBy));let c=null;t.limit&&(c=(function(w){let b;return b=typeof w=="object"?w.value:w,Ds(b)?null:b})(t.limit));let u=null;t.startAt&&(u=(function(w){let b=!!w.before,A=w.values||[];return new ei(A,b)})(t.startAt));let l=null;return t.endAt&&(l=(function(w){let b=!w.before,A=w.values||[];return new ei(A,b)})(t.endAt)),mE(e,i,a,s,c,"F",u,l)}function $E(n,e){let t=(function(i){switch(i){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return ae(28987,{purpose:i})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function Vg(n){return n.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":let r=$r(t.unaryFilter.field);return Ke.create(r,"==",{doubleValue:NaN});case"IS_NULL":let i=$r(t.unaryFilter.field);return Ke.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let s=$r(t.unaryFilter.field);return Ke.create(s,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let a=$r(t.unaryFilter.field);return Ke.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return ae(61313);default:return ae(60726)}})(n):n.fieldFilter!==void 0?(function(t){return Ke.create($r(t.fieldFilter.field),(function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return ae(58110);default:return ae(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(t){return Ot.create(t.compositeFilter.filters.map((r=>Vg(r))),(function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return ae(1026)}})(t.compositeFilter.op))})(n):ae(30097,{filter:n})}function GE(n){return xE[n]}function KE(n){return OE[n]}function WE(n){return VE[n]}function zr(n){return{fieldPath:n.canonicalString()}}function $r(n){return gt.fromServerFormat(n.fieldPath)}function Mg(n){return n instanceof Ke?(function(t){if(t.op==="=="){if(om(t.value))return{unaryFilter:{field:zr(t.field),op:"IS_NAN"}};if(sm(t.value))return{unaryFilter:{field:zr(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(om(t.value))return{unaryFilter:{field:zr(t.field),op:"IS_NOT_NAN"}};if(sm(t.value))return{unaryFilter:{field:zr(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:zr(t.field),op:KE(t.op),value:t.value}}})(n):n instanceof Ot?(function(t){let r=t.getFilters().map((i=>Mg(i)));return r.length===1?r[0]:{compositeFilter:{op:WE(t.op),filters:r}}})(n):ae(54877,{filter:n})}function HE(n){let e=[];return n.fields.forEach((t=>e.push(t.canonicalString()))),{fieldPaths:e}}function Lg(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}/**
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
 */var Es=class n{constructor(e,t,r,i,s=he.min(),a=he.min(),c=ot.EMPTY_BYTE_STRING,u=null){this.target=e,this.targetId=t,this.purpose=r,this.sequenceNumber=i,this.snapshotVersion=s,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=c,this.expectedCount=u}withSequenceNumber(e){return new n(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};/**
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
 */var wl=class{constructor(e){this.yt=e}};function QE(n){let e=zE({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?al(e,e.limit,"L"):e}/**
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
 */var la=class{constructor(){}Dt(e,t){this.Ct(e,t),t.vt()}Ct(e,t){if("nullValue"in e)this.Ft(t,5);else if("booleanValue"in e)this.Ft(t,10),t.Mt(e.booleanValue?1:0);else if("integerValue"in e)this.Ft(t,15),t.Mt(Ue(e.integerValue));else if("doubleValue"in e){let r=Ue(e.doubleValue);isNaN(r)?this.Ft(t,13):(this.Ft(t,15),_s(r)?t.Mt(0):t.Mt(r))}else if("timestampValue"in e){let r=e.timestampValue;this.Ft(t,20),typeof r=="string"&&(r=on(r)),t.xt(`${r.seconds||""}`),t.Mt(r.nanos||0)}else if("stringValue"in e)this.Ot(e.stringValue,t),this.Nt(t);else if("bytesValue"in e)this.Ft(t,30),t.Bt(an(e.bytesValue)),this.Nt(t);else if("referenceValue"in e)this.Lt(e.referenceValue,t);else if("geoPointValue"in e){let r=e.geoPointValue;this.Ft(t,45),t.Mt(r.latitude||0),t.Mt(r.longitude||0)}else"mapValue"in e?cg(e)?this.Ft(t,Number.MAX_SAFE_INTEGER):ag(e)?this.kt(e.mapValue,t):(this.qt(e.mapValue,t),this.Nt(t)):"arrayValue"in e?(this.Qt(e.arrayValue,t),this.Nt(t)):ae(19022,{$t:e})}Ot(e,t){this.Ft(t,25),this.Ut(e,t)}Ut(e,t){t.xt(e)}qt(e,t){let r=e.fields||{};this.Ft(t,55);for(let i of Object.keys(r))this.Ot(i,t),this.Ct(r[i],t)}kt(e,t){let r=e.fields||{};this.Ft(t,53);let i=Yr,s=r[i].arrayValue?.values?.length||0;this.Ft(t,15),t.Mt(Ue(s)),this.Ot(i,t),this.Ct(r[i],t)}Qt(e,t){let r=e.values||[];this.Ft(t,50);for(let i of r)this.Ct(i,t)}Lt(e,t){this.Ft(t,37),ce.fromName(e).path.forEach((r=>{this.Ft(t,60),this.Ut(r,t)}))}Ft(e,t){e.Mt(t)}Nt(e){e.Mt(2)}};la.Kt=new la;/**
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
 */var Il=class{constructor(){this.Cn=new vl}addToCollectionParentIndex(e,t){return this.Cn.add(t),Q.resolve()}getCollectionParents(e,t){return Q.resolve(this.Cn.getEntries(t))}addFieldIndex(e,t){return Q.resolve()}deleteFieldIndex(e,t){return Q.resolve()}deleteAllFieldIndexes(e){return Q.resolve()}createTargetIndexes(e,t){return Q.resolve()}getDocumentsMatchingTarget(e,t){return Q.resolve(null)}getIndexType(e,t){return Q.resolve(0)}getFieldIndexes(e,t){return Q.resolve([])}getNextCollectionGroupToUpdate(e){return Q.resolve(null)}getMinOffset(e,t){return Q.resolve(dr.min())}getMinOffsetFromCollectionGroup(e,t){return Q.resolve(dr.min())}updateCollectionGroup(e,t,r){return Q.resolve()}updateIndexEntries(e,t){return Q.resolve()}},vl=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),r=e.popLast(),i=this.index[t]||new et(Ve.comparator),s=!i.has(r);return this.index[t]=i.add(r),s}has(e){let t=e.lastSegment(),r=e.popLast(),i=this.index[t];return i&&i.has(r)}getEntries(e){return(this.index[e]||new et(Ve.comparator)).toArray()}};/**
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
 */var ZA=new Uint8Array(0);/**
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
 */var wm={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},Fg=41943040,St=class n{static withCacheSize(e){return new n(e,n.DEFAULT_COLLECTION_PERCENTILE,n.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=r}};/**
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
 */St.DEFAULT_COLLECTION_PERCENTILE=10,St.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,St.DEFAULT=new St(Fg,St.DEFAULT_COLLECTION_PERCENTILE,St.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),St.DISABLED=new St(-1,0,0);/**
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
 */var Ts=class n{constructor(e){this.ar=e}next(){return this.ar+=2,this.ar}static ur(){return new n(0)}static cr(){return new n(-1)}};/**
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
 */var Im="LruGarbageCollector",JE=1048576;function vm([n,e],[t,r]){let i=ve(n,t);return i===0?ve(e,r):i}var El=class{constructor(e){this.Ir=e,this.buffer=new et(vm),this.Er=0}dr(){return++this.Er}Ar(e){let t=[e,this.dr()];if(this.buffer.size<this.Ir)this.buffer=this.buffer.add(t);else{let r=this.buffer.last();vm(t,r)<0&&(this.buffer=this.buffer.delete(r).add(t))}}get maxValue(){return this.buffer.last()[0]}},Tl=class{constructor(e,t,r){this.garbageCollector=e,this.asyncQueue=t,this.localStore=r,this.Rr=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Vr(6e4)}stop(){this.Rr&&(this.Rr.cancel(),this.Rr=null)}get started(){return this.Rr!==null}Vr(e){se(Im,`Garbage collection scheduled in ${e}ms`),this.Rr=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.Rr=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){pi(t)?se(Im,"Ignoring IndexedDB error during garbage collection: ",t):await fi(t)}await this.Vr(3e5)}))}},bl=class{constructor(e,t){this.mr=e,this.params=t}calculateTargetCount(e,t){return this.mr.gr(e).next((r=>Math.floor(t/100*r)))}nthSequenceNumber(e,t){if(t===0)return Q.resolve(Jr.ce);let r=new El(t);return this.mr.forEachTarget(e,(i=>r.Ar(i.sequenceNumber))).next((()=>this.mr.pr(e,(i=>r.Ar(i))))).next((()=>r.maxValue))}removeTargets(e,t,r){return this.mr.removeTargets(e,t,r)}removeOrphanedDocuments(e,t){return this.mr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(se("LruGarbageCollector","Garbage collection skipped; disabled"),Q.resolve(wm)):this.getCacheSize(e).next((r=>r<this.params.cacheSizeCollectionThreshold?(se("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),wm):this.yr(e,t)))}getCacheSize(e){return this.mr.getCacheSize(e)}yr(e,t){let r,i,s,a,c,u,l,g=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((w=>(w>this.params.maximumSequenceNumbersToCollect?(se("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${w}`),i=this.params.maximumSequenceNumbersToCollect):i=w,a=Date.now(),this.nthSequenceNumber(e,i)))).next((w=>(r=w,c=Date.now(),this.removeTargets(e,r,t)))).next((w=>(s=w,u=Date.now(),this.removeOrphanedDocuments(e,r)))).next((w=>(l=Date.now(),qr()<=we.DEBUG&&se("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-g}ms
	Determined least recently used ${i} in `+(c-a)+`ms
	Removed ${s} targets in `+(u-c)+`ms
	Removed ${w} documents in `+(l-u)+`ms
Total Duration: ${l-g}ms`),Q.resolve({didRun:!0,sequenceNumbersCollected:i,targetsRemoved:s,documentsRemoved:w}))))}};function YE(n,e){return new bl(n,e)}/**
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
 */var Al=class{constructor(){this.changes=new cn((e=>e.toString()),((e,t)=>e.isEqual(t))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,_t.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let r=this.changes.get(t);return r!==void 0?Q.resolve(r):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};/**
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
 */var Sl=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};/**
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
 */var Rl=class{constructor(e,t,r,i){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=r,this.indexManager=i}getDocument(e,t){let r=null;return this.documentOverlayCache.getOverlay(e,t).next((i=>(r=i,this.remoteDocumentCache.getEntry(e,t)))).next((i=>(r!==null&&ps(r.mutation,i,Rt.empty(),Ne.now()),i)))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.getLocalViewOfDocuments(e,r,Ee()).next((()=>r))))}getLocalViewOfDocuments(e,t,r=Ee()){let i=cr();return this.populateOverlays(e,i,t).next((()=>this.computeViews(e,t,i,r).next((s=>{let a=us();return s.forEach(((c,u)=>{a=a.insert(c,u.overlayedDocument)})),a}))))}getOverlayedDocuments(e,t){let r=cr();return this.populateOverlays(e,r,t).next((()=>this.computeViews(e,t,r,Ee())))}populateOverlays(e,t,r){let i=[];return r.forEach((s=>{t.has(s)||i.push(s)})),this.documentOverlayCache.getOverlays(e,i).next((s=>{s.forEach(((a,c)=>{t.set(a,c)}))}))}computeViews(e,t,r,i){let s=un(),a=fs(),c=(function(){return fs()})();return t.forEach(((u,l)=>{let g=r.get(l.key);i.has(l.key)&&(g===void 0||g.mutation instanceof Gt)?s=s.insert(l.key,l):g!==void 0?(a.set(l.key,g.mutation.getFieldMask()),ps(g.mutation,l,g.mutation.getFieldMask(),Ne.now())):a.set(l.key,Rt.empty())})),this.recalculateAndSaveOverlays(e,s).next((u=>(u.forEach(((l,g)=>a.set(l,g))),t.forEach(((l,g)=>c.set(l,new Sl(g,a.get(l)??null)))),c)))}recalculateAndSaveOverlays(e,t){let r=fs(),i=new qe(((a,c)=>a-c)),s=Ee();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next((a=>{for(let c of a)c.keys().forEach((u=>{let l=t.get(u);if(l===null)return;let g=r.get(u)||Rt.empty();g=c.applyToLocalView(l,g),r.set(u,g);let w=(i.get(c.batchId)||Ee()).add(u);i=i.insert(c.batchId,w)}))})).next((()=>{let a=[],c=i.getReverseIterator();for(;c.hasNext();){let u=c.getNext(),l=u.key,g=u.value,w=Ig();g.forEach((b=>{if(!s.has(b)){let A=Sg(t.get(b),r.get(b));A!==null&&w.set(b,A),s=s.add(b)}})),a.push(this.documentOverlayCache.saveOverlays(e,l,w))}return Q.waitFor(a)})).next((()=>r))}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.recalculateAndSaveOverlays(e,r)))}getDocumentsMatchingQuery(e,t,r,i){return(function(a){return ce.isDocumentKey(a.path)&&a.collectionGroup===null&&a.filters.length===0})(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):mg(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,r,i):this.getDocumentsMatchingCollectionQuery(e,t,r,i)}getNextDocuments(e,t,r,i){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,r,i).next((s=>{let a=i-s.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,r.largestBatchId,i-s.size):Q.resolve(cr()),c=ys,u=s;return a.next((l=>Q.forEach(l,((g,w)=>(c<w.largestBatchId&&(c=w.largestBatchId),s.get(g)?Q.resolve():this.remoteDocumentCache.getEntry(e,g).next((b=>{u=u.insert(g,b)}))))).next((()=>this.populateOverlays(e,l,s))).next((()=>this.computeViews(e,u,l,Ee()))).next((g=>({batchId:c,changes:wg(g)})))))}))}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new ce(t)).next((r=>{let i=us();return r.isFoundDocument()&&(i=i.insert(r.key,r)),i}))}getDocumentsMatchingCollectionGroupQuery(e,t,r,i){let s=t.collectionGroup,a=us();return this.indexManager.getCollectionParents(e,s).next((c=>Q.forEach(c,(u=>{let l=(function(w,b){return new fr(b,null,w.explicitOrderBy.slice(),w.filters.slice(),w.limit,w.limitType,w.startAt,w.endAt)})(t,u.child(s));return this.getDocumentsMatchingCollectionQuery(e,l,r,i).next((g=>{g.forEach(((w,b)=>{a=a.insert(w,b)}))}))})).next((()=>a))))}getDocumentsMatchingCollectionQuery(e,t,r,i){let s;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,r.largestBatchId).next((a=>(s=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,s,i)))).next((a=>{s.forEach(((u,l)=>{let g=l.getKey();a.get(g)===null&&(a=a.insert(g,_t.newInvalidDocument(g)))}));let c=us();return a.forEach(((u,l)=>{let g=s.get(u);g!==void 0&&ps(g.mutation,l,Rt.empty(),Ne.now()),xa(t,l)&&(c=c.insert(u,l))})),c}))}};/**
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
 */var kl=class{constructor(e){this.serializer=e,this.Lr=new Map,this.kr=new Map}getBundleMetadata(e,t){return Q.resolve(this.Lr.get(t))}saveBundleMetadata(e,t){return this.Lr.set(t.id,(function(i){return{id:i.id,version:i.version,createTime:yt(i.createTime)}})(t)),Q.resolve()}getNamedQuery(e,t){return Q.resolve(this.kr.get(t))}saveNamedQuery(e,t){return this.kr.set(t.name,(function(i){return{name:i.name,query:QE(i.bundledQuery),readTime:yt(i.readTime)}})(t)),Q.resolve()}};/**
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
 */var Pl=class{constructor(){this.overlays=new qe(ce.comparator),this.qr=new Map}getOverlay(e,t){return Q.resolve(this.overlays.get(t))}getOverlays(e,t){let r=cr();return Q.forEach(t,(i=>this.getOverlay(e,i).next((s=>{s!==null&&r.set(i,s)})))).next((()=>r))}saveOverlays(e,t,r){return r.forEach(((i,s)=>{this.St(e,t,s)})),Q.resolve()}removeOverlaysForBatchId(e,t,r){let i=this.qr.get(r);return i!==void 0&&(i.forEach((s=>this.overlays=this.overlays.remove(s))),this.qr.delete(r)),Q.resolve()}getOverlaysForCollection(e,t,r){let i=cr(),s=t.length+1,a=new ce(t.child("")),c=this.overlays.getIteratorFrom(a);for(;c.hasNext();){let u=c.getNext().value,l=u.getKey();if(!t.isPrefixOf(l.path))break;l.path.length===s&&u.largestBatchId>r&&i.set(u.getKey(),u)}return Q.resolve(i)}getOverlaysForCollectionGroup(e,t,r,i){let s=new qe(((l,g)=>l-g)),a=this.overlays.getIterator();for(;a.hasNext();){let l=a.getNext().value;if(l.getKey().getCollectionGroup()===t&&l.largestBatchId>r){let g=s.get(l.largestBatchId);g===null&&(g=cr(),s=s.insert(l.largestBatchId,g)),g.set(l.getKey(),l)}}let c=cr(),u=s.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach(((l,g)=>c.set(l,g))),!(c.size()>=i)););return Q.resolve(c)}St(e,t,r){let i=this.overlays.get(r.key);if(i!==null){let a=this.qr.get(i.largestBatchId).delete(r.key);this.qr.set(i.largestBatchId,a)}this.overlays=this.overlays.insert(r.key,new hl(t,r));let s=this.qr.get(t);s===void 0&&(s=Ee(),this.qr.set(t,s)),this.qr.set(t,s.add(r.key))}};/**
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
 */var Cl=class{constructor(){this.sessionToken=ot.EMPTY_BYTE_STRING}getSessionToken(e){return Q.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,Q.resolve()}};/**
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
 */var bs=class{constructor(){this.Qr=new et(Ge.$r),this.Ur=new et(Ge.Kr)}isEmpty(){return this.Qr.isEmpty()}addReference(e,t){let r=new Ge(e,t);this.Qr=this.Qr.add(r),this.Ur=this.Ur.add(r)}Wr(e,t){e.forEach((r=>this.addReference(r,t)))}removeReference(e,t){this.Gr(new Ge(e,t))}zr(e,t){e.forEach((r=>this.removeReference(r,t)))}jr(e){let t=new ce(new Ve([])),r=new Ge(t,e),i=new Ge(t,e+1),s=[];return this.Ur.forEachInRange([r,i],(a=>{this.Gr(a),s.push(a.key)})),s}Jr(){this.Qr.forEach((e=>this.Gr(e)))}Gr(e){this.Qr=this.Qr.delete(e),this.Ur=this.Ur.delete(e)}Hr(e){let t=new ce(new Ve([])),r=new Ge(t,e),i=new Ge(t,e+1),s=Ee();return this.Ur.forEachInRange([r,i],(a=>{s=s.add(a.key)})),s}containsKey(e){let t=new Ge(e,0),r=this.Qr.firstAfterOrEqual(t);return r!==null&&e.isEqual(r.key)}},Ge=class{constructor(e,t){this.key=e,this.Yr=t}static $r(e,t){return ce.comparator(e.key,t.key)||ve(e.Yr,t.Yr)}static Kr(e,t){return ve(e.Yr,t.Yr)||ce.comparator(e.key,t.key)}};/**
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
 */var Nl=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.tr=1,this.Zr=new et(Ge.$r)}checkEmpty(e){return Q.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,r,i){let s=this.tr;this.tr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let a=new ul(s,t,r,i);this.mutationQueue.push(a);for(let c of i)this.Zr=this.Zr.add(new Ge(c.key,s)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return Q.resolve(a)}lookupMutationBatch(e,t){return Q.resolve(this.Xr(t))}getNextMutationBatchAfterBatchId(e,t){let r=t+1,i=this.ei(r),s=i<0?0:i;return Q.resolve(this.mutationQueue.length>s?this.mutationQueue[s]:null)}getHighestUnacknowledgedBatchId(){return Q.resolve(this.mutationQueue.length===0?Ah:this.tr-1)}getAllMutationBatches(e){return Q.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let r=new Ge(t,0),i=new Ge(t,Number.POSITIVE_INFINITY),s=[];return this.Zr.forEachInRange([r,i],(a=>{let c=this.Xr(a.Yr);s.push(c)})),Q.resolve(s)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new et(ve);return t.forEach((i=>{let s=new Ge(i,0),a=new Ge(i,Number.POSITIVE_INFINITY);this.Zr.forEachInRange([s,a],(c=>{r=r.add(c.Yr)}))})),Q.resolve(this.ti(r))}getAllMutationBatchesAffectingQuery(e,t){let r=t.path,i=r.length+1,s=r;ce.isDocumentKey(s)||(s=s.child(""));let a=new Ge(new ce(s),0),c=new et(ve);return this.Zr.forEachWhile((u=>{let l=u.key.path;return!!r.isPrefixOf(l)&&(l.length===i&&(c=c.add(u.Yr)),!0)}),a),Q.resolve(this.ti(c))}ti(e){let t=[];return e.forEach((r=>{let i=this.Xr(r);i!==null&&t.push(i)})),t}removeMutationBatch(e,t){be(this.ni(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.Zr;return Q.forEach(t.mutations,(i=>{let s=new Ge(i.key,t.batchId);return r=r.delete(s),this.referenceDelegate.markPotentiallyOrphaned(e,i.key)})).next((()=>{this.Zr=r}))}ir(e){}containsKey(e,t){let r=new Ge(t,0),i=this.Zr.firstAfterOrEqual(r);return Q.resolve(t.isEqual(i&&i.key))}performConsistencyCheck(e){return this.mutationQueue.length,Q.resolve()}ni(e,t){return this.ei(e)}ei(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Xr(e){let t=this.ei(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};/**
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
 */var Dl=class{constructor(e){this.ri=e,this.docs=(function(){return new qe(ce.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let r=t.key,i=this.docs.get(r),s=i?i.size:0,a=this.ri(t);return this.docs=this.docs.insert(r,{document:t.mutableCopy(),size:a}),this.size+=a-s,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let r=this.docs.get(t);return Q.resolve(r?r.document.mutableCopy():_t.newInvalidDocument(t))}getEntries(e,t){let r=un();return t.forEach((i=>{let s=this.docs.get(i);r=r.insert(i,s?s.document.mutableCopy():_t.newInvalidDocument(i))})),Q.resolve(r)}getDocumentsMatchingQuery(e,t,r,i){let s=un(),a=t.path,c=new ce(a.child("__id-9223372036854775808__")),u=this.docs.getIteratorFrom(c);for(;u.hasNext();){let{key:l,value:{document:g}}=u.getNext();if(!a.isPrefixOf(l.path))break;l.path.length>a.length+1||Jv(Qv(g),r)<=0||(i.has(g.key)||xa(t,g))&&(s=s.insert(g.key,g.mutableCopy()))}return Q.resolve(s)}getAllFromCollectionGroup(e,t,r,i){ae(9500)}ii(e,t){return Q.forEach(this.docs,(r=>t(r)))}newChangeBuffer(e){return new xl(this)}getSize(e){return Q.resolve(this.size)}},xl=class extends Al{constructor(e){super(),this.Nr=e}applyChanges(e){let t=[];return this.changes.forEach(((r,i)=>{i.isValidDocument()?t.push(this.Nr.addEntry(e,i)):this.Nr.removeEntry(r)})),Q.waitFor(t)}getFromCache(e,t){return this.Nr.getEntry(e,t)}getAllFromCache(e,t){return this.Nr.getEntries(e,t)}};/**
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
 */var Ol=class{constructor(e){this.persistence=e,this.si=new cn((t=>Ch(t)),Nh),this.lastRemoteSnapshotVersion=he.min(),this.highestTargetId=0,this.oi=0,this._i=new bs,this.targetCount=0,this.ai=Ts.ur()}forEachTarget(e,t){return this.si.forEach(((r,i)=>t(i))),Q.resolve()}getLastRemoteSnapshotVersion(e){return Q.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return Q.resolve(this.oi)}allocateTargetId(e){return this.highestTargetId=this.ai.next(),Q.resolve(this.highestTargetId)}setTargetsMetadata(e,t,r){return r&&(this.lastRemoteSnapshotVersion=r),t>this.oi&&(this.oi=t),Q.resolve()}Pr(e){this.si.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this.ai=new Ts(t),this.highestTargetId=t),e.sequenceNumber>this.oi&&(this.oi=e.sequenceNumber)}addTargetData(e,t){return this.Pr(t),this.targetCount+=1,Q.resolve()}updateTargetData(e,t){return this.Pr(t),Q.resolve()}removeTargetData(e,t){return this.si.delete(t.target),this._i.jr(t.targetId),this.targetCount-=1,Q.resolve()}removeTargets(e,t,r){let i=0,s=[];return this.si.forEach(((a,c)=>{c.sequenceNumber<=t&&r.get(c.targetId)===null&&(this.si.delete(a),s.push(this.removeMatchingKeysForTargetId(e,c.targetId)),i++)})),Q.waitFor(s).next((()=>i))}getTargetCount(e){return Q.resolve(this.targetCount)}getTargetData(e,t){let r=this.si.get(t)||null;return Q.resolve(r)}addMatchingKeys(e,t,r){return this._i.Wr(t,r),Q.resolve()}removeMatchingKeys(e,t,r){this._i.zr(t,r);let i=this.persistence.referenceDelegate,s=[];return i&&t.forEach((a=>{s.push(i.markPotentiallyOrphaned(e,a))})),Q.waitFor(s)}removeMatchingKeysForTargetId(e,t){return this._i.jr(t),Q.resolve()}getMatchingKeysForTargetId(e,t){let r=this._i.Hr(t);return Q.resolve(r)}containsKey(e,t){return Q.resolve(this._i.containsKey(t))}};/**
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
 */var ha=class{constructor(e,t){this.ui={},this.overlays={},this.ci=new Jr(0),this.li=!1,this.li=!0,this.hi=new Cl,this.referenceDelegate=e(this),this.Pi=new Ol(this),this.indexManager=new Il,this.remoteDocumentCache=(function(i){return new Dl(i)})((r=>this.referenceDelegate.Ti(r))),this.serializer=new wl(t),this.Ii=new kl(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.li=!1,Promise.resolve()}get started(){return this.li}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new Pl,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let r=this.ui[e.toKey()];return r||(r=new Nl(t,this.referenceDelegate),this.ui[e.toKey()]=r),r}getGlobalsCache(){return this.hi}getTargetCache(){return this.Pi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ii}runTransaction(e,t,r){se("MemoryPersistence","Starting transaction:",e);let i=new Vl(this.ci.next());return this.referenceDelegate.Ei(),r(i).next((s=>this.referenceDelegate.di(i).next((()=>s)))).toPromise().then((s=>(i.raiseOnCommittedEvent(),s)))}Ai(e,t){return Q.or(Object.values(this.ui).map((r=>()=>r.containsKey(e,t))))}},Vl=class extends Ku{constructor(e){super(),this.currentSequenceNumber=e}},Ml=class n{constructor(e){this.persistence=e,this.Ri=new bs,this.Vi=null}static mi(e){return new n(e)}get fi(){if(this.Vi)return this.Vi;throw ae(60996)}addReference(e,t,r){return this.Ri.addReference(r,t),this.fi.delete(r.toString()),Q.resolve()}removeReference(e,t,r){return this.Ri.removeReference(r,t),this.fi.add(r.toString()),Q.resolve()}markPotentiallyOrphaned(e,t){return this.fi.add(t.toString()),Q.resolve()}removeTarget(e,t){this.Ri.jr(t.targetId).forEach((i=>this.fi.add(i.toString())));let r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,t.targetId).next((i=>{i.forEach((s=>this.fi.add(s.toString())))})).next((()=>r.removeTargetData(e,t)))}Ei(){this.Vi=new Set}di(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return Q.forEach(this.fi,(r=>{let i=ce.fromPath(r);return this.gi(e,i).next((s=>{s||t.removeEntry(i,he.min())}))})).next((()=>(this.Vi=null,t.apply(e))))}updateLimboDocument(e,t){return this.gi(e,t).next((r=>{r?this.fi.delete(t.toString()):this.fi.add(t.toString())}))}Ti(e){return 0}gi(e,t){return Q.or([()=>Q.resolve(this.Ri.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ai(e,t)])}},da=class n{constructor(e,t){this.persistence=e,this.pi=new cn((r=>eE(r.path)),((r,i)=>r.isEqual(i))),this.garbageCollector=YE(this,t)}static mi(e,t){return new n(e,t)}Ei(){}di(e){return Q.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}gr(e){let t=this.wr(e);return this.persistence.getTargetCache().getTargetCount(e).next((r=>t.next((i=>r+i))))}wr(e){let t=0;return this.pr(e,(r=>{t++})).next((()=>t))}pr(e,t){return Q.forEach(this.pi,((r,i)=>this.br(e,r,i).next((s=>s?Q.resolve():t(i)))))}removeTargets(e,t,r){return this.persistence.getTargetCache().removeTargets(e,t,r)}removeOrphanedDocuments(e,t){let r=0,i=this.persistence.getRemoteDocumentCache(),s=i.newChangeBuffer();return i.ii(e,(a=>this.br(e,a,t).next((c=>{c||(r++,s.removeEntry(a,he.min()))})))).next((()=>s.apply(e))).next((()=>r))}markPotentiallyOrphaned(e,t){return this.pi.set(t,e.currentSequenceNumber),Q.resolve()}removeTarget(e,t){let r=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,t,r){return this.pi.set(r,e.currentSequenceNumber),Q.resolve()}removeReference(e,t,r){return this.pi.set(r,e.currentSequenceNumber),Q.resolve()}updateLimboDocument(e,t){return this.pi.set(t,e.currentSequenceNumber),Q.resolve()}Ti(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=Go(e.data.value)),t}br(e,t,r){return Q.or([()=>this.persistence.Ai(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{let i=this.pi.get(t);return Q.resolve(i!==void 0&&i>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};/**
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
 */var Ll=class n{constructor(e,t,r,i){this.targetId=e,this.fromCache=t,this.Es=r,this.ds=i}static As(e,t){let r=Ee(),i=Ee();for(let s of t.docChanges)switch(s.type){case 0:r=r.add(s.doc.key);break;case 1:i=i.add(s.doc.key)}return new n(e,t.fromCache,r,i)}};/**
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
 */var Fl=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};/**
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
 */var Ul=class{constructor(){this.Rs=!1,this.Vs=!1,this.fs=100,this.gs=(function(){return jf()?8:Xv(it())>0?6:4})()}initialize(e,t){this.ps=e,this.indexManager=t,this.Rs=!0}getDocumentsMatchingQuery(e,t,r,i){let s={result:null};return this.ys(e,t).next((a=>{s.result=a})).next((()=>{if(!s.result)return this.ws(e,t,i,r).next((a=>{s.result=a}))})).next((()=>{if(s.result)return;let a=new Fl;return this.Ss(e,t,a).next((c=>{if(s.result=c,this.Vs)return this.bs(e,t,a,c.size)}))})).next((()=>s.result))}bs(e,t,r,i){return r.documentReadCount<this.fs?(qr()<=we.DEBUG&&se("QueryEngine","SDK will not create cache indexes for query:",jr(t),"since it only creates cache indexes for collection contains","more than or equal to",this.fs,"documents"),Q.resolve()):(qr()<=we.DEBUG&&se("QueryEngine","Query:",jr(t),"scans",r.documentReadCount,"local documents and returns",i,"documents as results."),r.documentReadCount>this.gs*i?(qr()<=we.DEBUG&&se("QueryEngine","The SDK decides to create cache indexes for query:",jr(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,zt(t))):Q.resolve())}ys(e,t){if(lm(t))return Q.resolve(null);let r=zt(t);return this.indexManager.getIndexType(e,r).next((i=>i===0?null:(t.limit!==null&&i===1&&(t=al(t,null,"F"),r=zt(t)),this.indexManager.getDocumentsMatchingTarget(e,r).next((s=>{let a=Ee(...s);return this.ps.getDocuments(e,a).next((c=>this.indexManager.getMinOffset(e,r).next((u=>{let l=this.Ds(t,c);return this.Cs(t,l,a,u.readTime)?this.ys(e,al(t,null,"F")):this.vs(e,l,t,u)}))))})))))}ws(e,t,r,i){return lm(t)||i.isEqual(he.min())?Q.resolve(null):this.ps.getDocuments(e,r).next((s=>{let a=this.Ds(t,s);return this.Cs(t,a,r,i)?Q.resolve(null):(qr()<=we.DEBUG&&se("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),jr(t)),this.vs(e,a,t,Hv(i,ys)).next((c=>c)))}))}Ds(e,t){let r=new et(yg(e));return t.forEach(((i,s)=>{xa(e,s)&&(r=r.add(s))})),r}Cs(e,t,r,i){if(e.limit===null)return!1;if(r.size!==t.size)return!0;let s=e.limitType==="F"?t.last():t.first();return!!s&&(s.hasPendingWrites||s.version.compareTo(i)>0)}Ss(e,t,r){return qr()<=we.DEBUG&&se("QueryEngine","Using full collection scan to execute query:",jr(t)),this.ps.getDocumentsMatchingQuery(e,t,dr.min(),r)}vs(e,t,r,i){return this.ps.getDocumentsMatchingQuery(e,r,i).next((s=>(t.forEach((a=>{s=s.insert(a.key,a)})),s)))}};/**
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
 */var Oh="LocalStore",XE=3e8,Bl=class{constructor(e,t,r,i){this.persistence=e,this.Fs=t,this.serializer=i,this.Ms=new qe(ve),this.xs=new cn((s=>Ch(s)),Nh),this.Os=new Map,this.Ns=e.getRemoteDocumentCache(),this.Pi=e.getTargetCache(),this.Ii=e.getBundleCache(),this.Bs(r)}Bs(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new Rl(this.Ns,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Ns.setIndexManager(this.indexManager),this.Fs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(t=>e.collect(t,this.Ms)))}};function ZE(n,e,t,r){return new Bl(n,e,t,r)}async function Ug(n,e){let t=fe(n);return await t.persistence.runTransaction("Handle user change","readonly",(r=>{let i;return t.mutationQueue.getAllMutationBatches(r).next((s=>(i=s,t.Bs(e),t.mutationQueue.getAllMutationBatches(r)))).next((s=>{let a=[],c=[],u=Ee();for(let l of i){a.push(l.batchId);for(let g of l.mutations)u=u.add(g.key)}for(let l of s){c.push(l.batchId);for(let g of l.mutations)u=u.add(g.key)}return t.localDocuments.getDocuments(r,u).next((l=>({Ls:l,removedBatchIds:a,addedBatchIds:c})))}))}))}function eT(n,e){let t=fe(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",(r=>{let i=e.batch.keys(),s=t.Ns.newChangeBuffer({trackRemovals:!0});return(function(c,u,l,g){let w=l.batch,b=w.keys(),A=Q.resolve();return b.forEach((k=>{A=A.next((()=>g.getEntry(u,k))).next((N=>{let D=l.docVersions.get(k);be(D!==null,48541),N.version.compareTo(D)<0&&(w.applyToRemoteDocument(N,l),N.isValidDocument()&&(N.setReadTime(l.commitVersion),g.addEntry(N)))}))})),A.next((()=>c.mutationQueue.removeMutationBatch(u,w)))})(t,r,e,s).next((()=>s.apply(r))).next((()=>t.mutationQueue.performConsistencyCheck(r))).next((()=>t.documentOverlayCache.removeOverlaysForBatchId(r,i,e.batch.batchId))).next((()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,(function(c){let u=Ee();for(let l=0;l<c.mutationResults.length;++l)c.mutationResults[l].transformResults.length>0&&(u=u.add(c.batch.mutations[l].key));return u})(e)))).next((()=>t.localDocuments.getDocuments(r,i)))}))}function Bg(n){let e=fe(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(t=>e.Pi.getLastRemoteSnapshotVersion(t)))}function tT(n,e){let t=fe(n),r=e.snapshotVersion,i=t.Ms;return t.persistence.runTransaction("Apply remote event","readwrite-primary",(s=>{let a=t.Ns.newChangeBuffer({trackRemovals:!0});i=t.Ms;let c=[];e.targetChanges.forEach(((g,w)=>{let b=i.get(w);if(!b)return;c.push(t.Pi.removeMatchingKeys(s,g.removedDocuments,w).next((()=>t.Pi.addMatchingKeys(s,g.addedDocuments,w))));let A=b.withSequenceNumber(s.currentSequenceNumber);e.targetMismatches.get(w)!==null?A=A.withResumeToken(ot.EMPTY_BYTE_STRING,he.min()).withLastLimboFreeSnapshotVersion(he.min()):g.resumeToken.approximateByteSize()>0&&(A=A.withResumeToken(g.resumeToken,r)),i=i.insert(w,A),(function(N,D,U){return N.resumeToken.approximateByteSize()===0||D.snapshotVersion.toMicroseconds()-N.snapshotVersion.toMicroseconds()>=XE?!0:U.addedDocuments.size+U.modifiedDocuments.size+U.removedDocuments.size>0})(b,A,g)&&c.push(t.Pi.updateTargetData(s,A))}));let u=un(),l=Ee();if(e.documentUpdates.forEach((g=>{e.resolvedLimboDocuments.has(g)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(s,g))})),c.push(nT(s,a,e.documentUpdates).next((g=>{u=g.ks,l=g.qs}))),!r.isEqual(he.min())){let g=t.Pi.getLastRemoteSnapshotVersion(s).next((w=>t.Pi.setTargetsMetadata(s,s.currentSequenceNumber,r)));c.push(g)}return Q.waitFor(c).next((()=>a.apply(s))).next((()=>t.localDocuments.getLocalViewOfDocuments(s,u,l))).next((()=>u))})).then((s=>(t.Ms=i,s)))}function nT(n,e,t){let r=Ee(),i=Ee();return t.forEach((s=>r=r.add(s))),e.getEntries(n,r).next((s=>{let a=un();return t.forEach(((c,u)=>{let l=s.get(c);u.isFoundDocument()!==l.isFoundDocument()&&(i=i.add(c)),u.isNoDocument()&&u.version.isEqual(he.min())?(e.removeEntry(c,u.readTime),a=a.insert(c,u)):!l.isValidDocument()||u.version.compareTo(l.version)>0||u.version.compareTo(l.version)===0&&l.hasPendingWrites?(e.addEntry(u),a=a.insert(c,u)):se(Oh,"Ignoring outdated watch update for ",c,". Current version:",l.version," Watch version:",u.version)})),{ks:a,qs:i}}))}function rT(n,e){let t=fe(n);return t.persistence.runTransaction("Get next mutation batch","readonly",(r=>(e===void 0&&(e=Ah),t.mutationQueue.getNextMutationBatchAfterBatchId(r,e))))}function iT(n,e){let t=fe(n);return t.persistence.runTransaction("Allocate target","readwrite",(r=>{let i;return t.Pi.getTargetData(r,e).next((s=>s?(i=s,Q.resolve(i)):t.Pi.allocateTargetId(r).next((a=>(i=new Es(e,a,"TargetPurposeListen",r.currentSequenceNumber),t.Pi.addTargetData(r,i).next((()=>i)))))))})).then((r=>{let i=t.Ms.get(r.targetId);return(i===null||r.snapshotVersion.compareTo(i.snapshotVersion)>0)&&(t.Ms=t.Ms.insert(r.targetId,r),t.xs.set(e,r.targetId)),r}))}async function ql(n,e,t){let r=fe(n),i=r.Ms.get(e),s=t?"readwrite":"readwrite-primary";try{t||await r.persistence.runTransaction("Release target",s,(a=>r.persistence.referenceDelegate.removeTarget(a,i)))}catch(a){if(!pi(a))throw a;se(Oh,`Failed to update sequence numbers for target ${e}: ${a}`)}r.Ms=r.Ms.remove(e),r.xs.delete(i.target)}function Em(n,e,t){let r=fe(n),i=he.min(),s=Ee();return r.persistence.runTransaction("Execute query","readwrite",(a=>(function(u,l,g){let w=fe(u),b=w.xs.get(g);return b!==void 0?Q.resolve(w.Ms.get(b)):w.Pi.getTargetData(l,g)})(r,a,zt(e)).next((c=>{if(c)return i=c.lastLimboFreeSnapshotVersion,r.Pi.getMatchingKeysForTargetId(a,c.targetId).next((u=>{s=u}))})).next((()=>r.Fs.getDocumentsMatchingQuery(a,e,t?i:he.min(),t?s:Ee()))).next((c=>(sT(r,yE(e),c),{documents:c,Qs:s})))))}function sT(n,e,t){let r=n.Os.get(e)||he.min();t.forEach(((i,s)=>{s.readTime.compareTo(r)>0&&(r=s.readTime)})),n.Os.set(e,r)}/**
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
 */var fa=class{constructor(){this.activeTargetIds=TE()}zs(e){this.activeTargetIds=this.activeTargetIds.add(e)}js(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Gs(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}};var jl=class{constructor(){this.Mo=new fa,this.xo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,r){}addLocalQueryTarget(e,t=!0){return t&&this.Mo.zs(e),this.xo[e]||"not-current"}updateQueryState(e,t,r){this.xo[e]=t}removeLocalQueryTarget(e){this.Mo.js(e)}isLocalQueryTarget(e){return this.Mo.activeTargetIds.has(e)}clearQueryState(e){delete this.xo[e]}getAllActiveQueryTargets(){return this.Mo.activeTargetIds}isActiveQueryTarget(e){return this.Mo.activeTargetIds.has(e)}start(){return this.Mo=new fa,Promise.resolve()}handleUserChange(e,t,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};/**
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
 */var zl=class{Oo(e){}shutdown(){}};/**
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
 */var Tm="ConnectivityMonitor",pa=class{constructor(){this.No=()=>this.Bo(),this.Lo=()=>this.ko(),this.qo=[],this.Qo()}Oo(e){this.qo.push(e)}shutdown(){window.removeEventListener("online",this.No),window.removeEventListener("offline",this.Lo)}Qo(){window.addEventListener("online",this.No),window.addEventListener("offline",this.Lo)}Bo(){se(Tm,"Network connectivity changed: AVAILABLE");for(let e of this.qo)e(0)}ko(){se(Tm,"Network connectivity changed: UNAVAILABLE");for(let e of this.qo)e(1)}static v(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};/**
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
 */var $o=null;function $l(){return $o===null?$o=(function(){return 268435456+Math.round(2147483648*Math.random())})():$o++,"0x"+$o.toString(16)}/**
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
 */var Vu="RestConnection",oT={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"},Gl=class{get $o(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.Uo=t+"://"+e.host,this.Ko=`projects/${r}/databases/${i}`,this.Wo=this.databaseId.database===Zo?`project_id=${r}`:`project_id=${r}&database_id=${i}`}Go(e,t,r,i,s){let a=$l(),c=this.zo(e,t.toUriEncodedString());se(Vu,`Sending RPC '${e}' ${a}:`,c,r);let u={"google-cloud-resource-prefix":this.Ko,"x-goog-request-params":this.Wo};this.jo(u,i,s);let{host:l}=new URL(c),g=Yn(l);return this.Jo(e,c,u,r,g).then((w=>(se(Vu,`Received RPC '${e}' ${a}: `,w),w)),(w=>{throw Hr(Vu,`RPC '${e}' ${a} failed with error: `,w,"url: ",c,"request:",r),w}))}Ho(e,t,r,i,s,a){return this.Go(e,t,r,i,s)}jo(e,t,r){e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+di})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach(((i,s)=>e[s]=i)),r&&r.headers.forEach(((i,s)=>e[s]=i))}zo(e,t){let r=oT[e];return`${this.Uo}/v1/${t}:${r}`}terminate(){}};/**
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
 */var Kl=class{constructor(e){this.Yo=e.Yo,this.Zo=e.Zo}Xo(e){this.e_=e}t_(e){this.n_=e}r_(e){this.i_=e}onMessage(e){this.s_=e}close(){this.Zo()}send(e){this.Yo(e)}o_(){this.e_()}__(){this.n_()}a_(e){this.i_(e)}u_(e){this.s_(e)}};/**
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
 */var st="WebChannelConnection",Wl=class extends Gl{constructor(e){super(e),this.c_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}Jo(e,t,r,i,s){let a=$l();return new Promise(((c,u)=>{let l=new Pu;l.setWithCredentials(!0),l.listenOnce(Cu.COMPLETE,(()=>{try{switch(l.getLastErrorCode()){case cs.NO_ERROR:let w=l.getResponseJson();se(st,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(w)),c(w);break;case cs.TIMEOUT:se(st,`RPC '${e}' ${a} timed out`),u(new te($.DEADLINE_EXCEEDED,"Request time out"));break;case cs.HTTP_ERROR:let b=l.getStatus();if(se(st,`RPC '${e}' ${a} failed with status:`,b,"response text:",l.getResponseText()),b>0){let A=l.getResponseJson();Array.isArray(A)&&(A=A[0]);let k=A?.error;if(k&&k.status&&k.message){let N=(function(U){let x=U.toLowerCase().replace(/_/g,"-");return Object.values($).indexOf(x)>=0?x:$.UNKNOWN})(k.status);u(new te(N,k.message))}else u(new te($.UNKNOWN,"Server responded with status "+l.getStatus()))}else u(new te($.UNAVAILABLE,"Connection failed."));break;default:ae(9055,{l_:e,streamId:a,h_:l.getLastErrorCode(),P_:l.getLastError()})}}finally{se(st,`RPC '${e}' ${a} completed.`)}}));let g=JSON.stringify(i);se(st,`RPC '${e}' ${a} sending request:`,i),l.send(t,"POST",g,r,15)}))}T_(e,t,r){let i=$l(),s=[this.Uo,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=xu(),c=Du(),u={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},l=this.longPollingOptions.timeoutSeconds;l!==void 0&&(u.longPollingTimeout=Math.round(1e3*l)),this.useFetchStreams&&(u.useFetchStreams=!0),this.jo(u.initMessageHeaders,t,r),u.encodeInitMessageHeaders=!0;let g=s.join("");se(st,`Creating RPC '${e}' stream ${i}: ${g}`,u);let w=a.createWebChannel(g,u);this.I_(w);let b=!1,A=!1,k=new Kl({Yo:D=>{A?se(st,`Not sending because RPC '${e}' stream ${i} is closed:`,D):(b||(se(st,`Opening RPC '${e}' stream ${i} transport.`),w.open(),b=!0),se(st,`RPC '${e}' stream ${i} sending:`,D),w.send(D))},Zo:()=>w.close()}),N=(D,U,x)=>{D.listen(U,(M=>{try{x(M)}catch(O){setTimeout((()=>{throw O}),0)}}))};return N(w,Br.EventType.OPEN,(()=>{A||(se(st,`RPC '${e}' stream ${i} transport opened.`),k.o_())})),N(w,Br.EventType.CLOSE,(()=>{A||(A=!0,se(st,`RPC '${e}' stream ${i} transport closed`),k.a_(),this.E_(w))})),N(w,Br.EventType.ERROR,(D=>{A||(A=!0,Hr(st,`RPC '${e}' stream ${i} transport errored. Name:`,D.name,"Message:",D.message),k.a_(new te($.UNAVAILABLE,"The operation could not be completed")))})),N(w,Br.EventType.MESSAGE,(D=>{if(!A){let U=D.data[0];be(!!U,16349);let x=U,M=x?.error||x[0]?.error;if(M){se(st,`RPC '${e}' stream ${i} received error:`,M);let O=M.status,F=(function(d){let p=$e[d];if(p!==void 0)return Pg(p)})(O),I=M.message;F===void 0&&(F=$.INTERNAL,I="Unknown error status: "+O+" with message "+M.message),A=!0,k.a_(new te(F,I)),w.close()}else se(st,`RPC '${e}' stream ${i} received:`,U),k.u_(U)}})),N(c,Nu.STAT_EVENT,(D=>{D.stat===qo.PROXY?se(st,`RPC '${e}' stream ${i} detected buffering proxy`):D.stat===qo.NOPROXY&&se(st,`RPC '${e}' stream ${i} detected no buffering proxy`)})),setTimeout((()=>{k.__()}),0),k}terminate(){this.c_.forEach((e=>e.close())),this.c_=[]}I_(e){this.c_.push(e)}E_(e){this.c_=this.c_.filter((t=>t===e))}};/**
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
 */function Mu(){return typeof document<"u"?document:null}/**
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
 */function Oa(n){return new ml(n,!0)}/**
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
 */var As=class{constructor(e,t,r=1e3,i=1.5,s=6e4){this.Mi=e,this.timerId=t,this.d_=r,this.A_=i,this.R_=s,this.V_=0,this.m_=null,this.f_=Date.now(),this.reset()}reset(){this.V_=0}g_(){this.V_=this.R_}p_(e){this.cancel();let t=Math.floor(this.V_+this.y_()),r=Math.max(0,Date.now()-this.f_),i=Math.max(0,t-r);i>0&&se("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.V_} ms, delay with jitter: ${t} ms, last attempt: ${r} ms ago)`),this.m_=this.Mi.enqueueAfterDelay(this.timerId,i,(()=>(this.f_=Date.now(),e()))),this.V_*=this.A_,this.V_<this.d_&&(this.V_=this.d_),this.V_>this.R_&&(this.V_=this.R_)}w_(){this.m_!==null&&(this.m_.skipDelay(),this.m_=null)}cancel(){this.m_!==null&&(this.m_.cancel(),this.m_=null)}y_(){return(Math.random()-.5)*this.V_}};/**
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
 */var bm="PersistentStream",ma=class{constructor(e,t,r,i,s,a,c,u){this.Mi=e,this.S_=r,this.b_=i,this.connection=s,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=c,this.listener=u,this.state=0,this.D_=0,this.C_=null,this.v_=null,this.stream=null,this.F_=0,this.M_=new As(e,t)}x_(){return this.state===1||this.state===5||this.O_()}O_(){return this.state===2||this.state===3}start(){this.F_=0,this.state!==4?this.auth():this.N_()}async stop(){this.x_()&&await this.close(0)}B_(){this.state=0,this.M_.reset()}L_(){this.O_()&&this.C_===null&&(this.C_=this.Mi.enqueueAfterDelay(this.S_,6e4,(()=>this.k_())))}q_(e){this.Q_(),this.stream.send(e)}async k_(){if(this.O_())return this.close(0)}Q_(){this.C_&&(this.C_.cancel(),this.C_=null)}U_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.Q_(),this.U_(),this.M_.cancel(),this.D_++,e!==4?this.M_.reset():t&&t.code===$.RESOURCE_EXHAUSTED?(sn(t.toString()),sn("Using maximum backoff delay to prevent overloading the backend."),this.M_.g_()):t&&t.code===$.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.K_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.r_(t)}K_(){}auth(){this.state=1;let e=this.W_(this.D_),t=this.D_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([r,i])=>{this.D_===t&&this.G_(r,i)}),(r=>{e((()=>{let i=new te($.UNKNOWN,"Fetching auth token failed: "+r.message);return this.z_(i)}))}))}G_(e,t){let r=this.W_(this.D_);this.stream=this.j_(e,t),this.stream.Xo((()=>{r((()=>this.listener.Xo()))})),this.stream.t_((()=>{r((()=>(this.state=2,this.v_=this.Mi.enqueueAfterDelay(this.b_,1e4,(()=>(this.O_()&&(this.state=3),Promise.resolve()))),this.listener.t_())))})),this.stream.r_((i=>{r((()=>this.z_(i)))})),this.stream.onMessage((i=>{r((()=>++this.F_==1?this.J_(i):this.onNext(i)))}))}N_(){this.state=5,this.M_.p_((async()=>{this.state=0,this.start()}))}z_(e){return se(bm,`close with error: ${e}`),this.stream=null,this.close(4,e)}W_(e){return t=>{this.Mi.enqueueAndForget((()=>this.D_===e?t():(se(bm,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}},Hl=class extends ma{constructor(e,t,r,i,s,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,r,i,a),this.serializer=s}j_(e,t){return this.connection.T_("Listen",e,t)}J_(e){return this.onNext(e)}onNext(e){this.M_.reset();let t=UE(this.serializer,e),r=(function(s){if(!("targetChange"in s))return he.min();let a=s.targetChange;return a.targetIds&&a.targetIds.length?he.min():a.readTime?yt(a.readTime):he.min()})(e);return this.listener.H_(t,r)}Y_(e){let t={};t.database=_l(this.serializer),t.addTarget=(function(s,a){let c,u=a.target;if(c=sl(u)?{documents:qE(s,u)}:{query:jE(s,u).ft},c.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){c.resumeToken=Cg(s,a.resumeToken);let l=gl(s,a.expectedCount);l!==null&&(c.expectedCount=l)}else if(a.snapshotVersion.compareTo(he.min())>0){c.readTime=ca(s,a.snapshotVersion.toTimestamp());let l=gl(s,a.expectedCount);l!==null&&(c.expectedCount=l)}return c})(this.serializer,e);let r=$E(this.serializer,e);r&&(t.labels=r),this.q_(t)}Z_(e){let t={};t.database=_l(this.serializer),t.removeTarget=e,this.q_(t)}},Ql=class extends ma{constructor(e,t,r,i,s,a){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,r,i,a),this.serializer=s}get X_(){return this.F_>0}start(){this.lastStreamToken=void 0,super.start()}K_(){this.X_&&this.ea([])}j_(e,t){return this.connection.T_("Write",e,t)}J_(e){return be(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,be(!e.writeResults||e.writeResults.length===0,55816),this.listener.ta()}onNext(e){be(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.M_.reset();let t=BE(e.writeResults,e.commitTime),r=yt(e.commitTime);return this.listener.na(r,t)}ra(){let e={};e.database=_l(this.serializer),this.q_(e)}ea(e){let t={streamToken:this.lastStreamToken,writes:e.map((r=>Og(this.serializer,r)))};this.q_(t)}};/**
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
 */var Jl=class{},Yl=class extends Jl{constructor(e,t,r,i){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=i,this.ia=!1}sa(){if(this.ia)throw new te($.FAILED_PRECONDITION,"The client has already been terminated.")}Go(e,t,r,i){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([s,a])=>this.connection.Go(e,yl(t,r),i,s,a))).catch((s=>{throw s.name==="FirebaseError"?(s.code===$.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),s):new te($.UNKNOWN,s.toString())}))}Ho(e,t,r,i,s){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([a,c])=>this.connection.Ho(e,yl(t,r),i,a,c,s))).catch((a=>{throw a.name==="FirebaseError"?(a.code===$.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new te($.UNKNOWN,a.toString())}))}terminate(){this.ia=!0,this.connection.terminate()}},Xl=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.oa=0,this._a=null,this.aa=!0}ua(){this.oa===0&&(this.ca("Unknown"),this._a=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this._a=null,this.la("Backend didn't respond within 10 seconds."),this.ca("Offline"),Promise.resolve()))))}ha(e){this.state==="Online"?this.ca("Unknown"):(this.oa++,this.oa>=1&&(this.Pa(),this.la(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ca("Offline")))}set(e){this.Pa(),this.oa=0,e==="Online"&&(this.aa=!1),this.ca(e)}ca(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}la(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.aa?(sn(t),this.aa=!1):se("OnlineStateTracker",t)}Pa(){this._a!==null&&(this._a.cancel(),this._a=null)}};/**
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
 */var yr="RemoteStore",Zl=class{constructor(e,t,r,i,s){this.localStore=e,this.datastore=t,this.asyncQueue=r,this.remoteSyncer={},this.Ta=[],this.Ia=new Map,this.Ea=new Set,this.da=[],this.Aa=s,this.Aa.Oo((a=>{r.enqueueAndForget((async()=>{Ir(this)&&(se(yr,"Restarting streams for network reachability change."),await(async function(u){let l=fe(u);l.Ea.add(4),await xs(l),l.Ra.set("Unknown"),l.Ea.delete(4),await Va(l)})(this))}))})),this.Ra=new Xl(r,i)}};async function Va(n){if(Ir(n))for(let e of n.da)await e(!0)}async function xs(n){for(let e of n.da)await e(!1)}function qg(n,e){let t=fe(n);t.Ia.has(e.targetId)||(t.Ia.set(e.targetId,e),Fh(t)?Lh(t):mi(t).O_()&&Mh(t,e))}function Vh(n,e){let t=fe(n),r=mi(t);t.Ia.delete(e),r.O_()&&jg(t,e),t.Ia.size===0&&(r.O_()?r.L_():Ir(t)&&t.Ra.set("Unknown"))}function Mh(n,e){if(n.Va.Ue(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(he.min())>0){let t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}mi(n).Y_(e)}function jg(n,e){n.Va.Ue(e),mi(n).Z_(e)}function Lh(n){n.Va=new pl({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),At:e=>n.Ia.get(e)||null,ht:()=>n.datastore.serializer.databaseId}),mi(n).start(),n.Ra.ua()}function Fh(n){return Ir(n)&&!mi(n).x_()&&n.Ia.size>0}function Ir(n){return fe(n).Ea.size===0}function zg(n){n.Va=void 0}async function aT(n){n.Ra.set("Online")}async function cT(n){n.Ia.forEach(((e,t)=>{Mh(n,e)}))}async function uT(n,e){zg(n),Fh(n)?(n.Ra.ha(e),Lh(n)):n.Ra.set("Unknown")}async function lT(n,e,t){if(n.Ra.set("Online"),e instanceof oa&&e.state===2&&e.cause)try{await(async function(i,s){let a=s.cause;for(let c of s.targetIds)i.Ia.has(c)&&(await i.remoteSyncer.rejectListen(c,a),i.Ia.delete(c),i.Va.removeTarget(c))})(n,e)}catch(r){se(yr,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await ga(n,r)}else if(e instanceof Kr?n.Va.Ze(e):e instanceof sa?n.Va.st(e):n.Va.tt(e),!t.isEqual(he.min()))try{let r=await Bg(n.localStore);t.compareTo(r)>=0&&await(function(s,a){let c=s.Va.Tt(a);return c.targetChanges.forEach(((u,l)=>{if(u.resumeToken.approximateByteSize()>0){let g=s.Ia.get(l);g&&s.Ia.set(l,g.withResumeToken(u.resumeToken,a))}})),c.targetMismatches.forEach(((u,l)=>{let g=s.Ia.get(u);if(!g)return;s.Ia.set(u,g.withResumeToken(ot.EMPTY_BYTE_STRING,g.snapshotVersion)),jg(s,u);let w=new Es(g.target,u,l,g.sequenceNumber);Mh(s,w)})),s.remoteSyncer.applyRemoteEvent(c)})(n,t)}catch(r){se(yr,"Failed to raise snapshot:",r),await ga(n,r)}}async function ga(n,e,t){if(!pi(e))throw e;n.Ea.add(1),await xs(n),n.Ra.set("Offline"),t||(t=()=>Bg(n.localStore)),n.asyncQueue.enqueueRetryable((async()=>{se(yr,"Retrying IndexedDB access"),await t(),n.Ea.delete(1),await Va(n)}))}function $g(n,e){return e().catch((t=>ga(n,t,e)))}async function Ma(n){let e=fe(n),t=On(e),r=e.Ta.length>0?e.Ta[e.Ta.length-1].batchId:Ah;for(;hT(e);)try{let i=await rT(e.localStore,r);if(i===null){e.Ta.length===0&&t.L_();break}r=i.batchId,dT(e,i)}catch(i){await ga(e,i)}Gg(e)&&Kg(e)}function hT(n){return Ir(n)&&n.Ta.length<10}function dT(n,e){n.Ta.push(e);let t=On(n);t.O_()&&t.X_&&t.ea(e.mutations)}function Gg(n){return Ir(n)&&!On(n).x_()&&n.Ta.length>0}function Kg(n){On(n).start()}async function fT(n){On(n).ra()}async function pT(n){let e=On(n);for(let t of n.Ta)e.ea(t.mutations)}async function mT(n,e,t){let r=n.Ta.shift(),i=ll.from(r,e,t);await $g(n,(()=>n.remoteSyncer.applySuccessfulWrite(i))),await Ma(n)}async function gT(n,e){e&&On(n).X_&&await(async function(r,i){if((function(a){return kg(a)&&a!==$.ABORTED})(i.code)){let s=r.Ta.shift();On(r).B_(),await $g(r,(()=>r.remoteSyncer.rejectFailedWrite(s.batchId,i))),await Ma(r)}})(n,e),Gg(n)&&Kg(n)}async function Am(n,e){let t=fe(n);t.asyncQueue.verifyOperationInProgress(),se(yr,"RemoteStore received new credentials");let r=Ir(t);t.Ea.add(3),await xs(t),r&&t.Ra.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ea.delete(3),await Va(t)}async function yT(n,e){let t=fe(n);e?(t.Ea.delete(2),await Va(t)):e||(t.Ea.add(2),await xs(t),t.Ra.set("Unknown"))}function mi(n){return n.ma||(n.ma=(function(t,r,i){let s=fe(t);return s.sa(),new Hl(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)})(n.datastore,n.asyncQueue,{Xo:aT.bind(null,n),t_:cT.bind(null,n),r_:uT.bind(null,n),H_:lT.bind(null,n)}),n.da.push((async e=>{e?(n.ma.B_(),Fh(n)?Lh(n):n.Ra.set("Unknown")):(await n.ma.stop(),zg(n))}))),n.ma}function On(n){return n.fa||(n.fa=(function(t,r,i){let s=fe(t);return s.sa(),new Ql(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)})(n.datastore,n.asyncQueue,{Xo:()=>Promise.resolve(),t_:fT.bind(null,n),r_:gT.bind(null,n),ta:pT.bind(null,n),na:mT.bind(null,n)}),n.da.push((async e=>{e?(n.fa.B_(),await Ma(n)):(await n.fa.stop(),n.Ta.length>0&&(se(yr,`Stopping write stream with ${n.Ta.length} pending writes`),n.Ta=[]))}))),n.fa}/**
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
 */var eh=class n{constructor(e,t,r,i,s){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=r,this.op=i,this.removalCallback=s,this.deferred=new kt,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((a=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,t,r,i,s){let a=Date.now()+r,c=new n(e,t,a,i,s);return c.start(r),c}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new te($.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function Uh(n,e){if(sn("AsyncQueue",`${e}: ${n}`),pi(n))return new te($.UNAVAILABLE,`${e}: ${n}`);throw n}/**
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
 */var ya=class n{static emptySet(e){return new n(e.comparator)}constructor(e){this.comparator=e?(t,r)=>e(t,r)||ce.comparator(t.key,r.key):(t,r)=>ce.comparator(t.key,r.key),this.keyedMap=us(),this.sortedSet=new qe(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((t,r)=>(e(t),!1)))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;t.hasNext();){let i=t.getNext().key,s=r.getNext().key;if(!i.isEqual(s))return!1}return!0}toString(){let e=[];return this.forEach((t=>{e.push(t.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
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
 */var _a=class{constructor(){this.ga=new qe(ce.comparator)}track(e){let t=e.doc.key,r=this.ga.get(t);r?e.type!==0&&r.type===3?this.ga=this.ga.insert(t,e):e.type===3&&r.type!==1?this.ga=this.ga.insert(t,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.ga=this.ga.insert(t,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.ga=this.ga.insert(t,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.ga=this.ga.remove(t):e.type===1&&r.type===2?this.ga=this.ga.insert(t,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.ga=this.ga.insert(t,{type:2,doc:e.doc}):ae(63341,{Rt:e,pa:r}):this.ga=this.ga.insert(t,e)}ya(){let e=[];return this.ga.inorderTraversal(((t,r)=>{e.push(r)})),e}},oi=class n{constructor(e,t,r,i,s,a,c,u,l){this.query=e,this.docs=t,this.oldDocs=r,this.docChanges=i,this.mutatedKeys=s,this.fromCache=a,this.syncStateChanged=c,this.excludesMetadataChanges=u,this.hasCachedResults=l}static fromInitialDocuments(e,t,r,i,s){let a=[];return t.forEach((c=>{a.push({type:0,doc:c})})),new n(e,t,ya.emptySet(t),a,r,i,!0,!1,s)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Da(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,r=e.docChanges;if(t.length!==r.length)return!1;for(let i=0;i<t.length;i++)if(t[i].type!==r[i].type||!t[i].doc.isEqual(r[i].doc))return!1;return!0}};/**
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
 */var th=class{constructor(){this.wa=void 0,this.Sa=[]}ba(){return this.Sa.some((e=>e.Da()))}},nh=class{constructor(){this.queries=Sm(),this.onlineState="Unknown",this.Ca=new Set}terminate(){(function(t,r){let i=fe(t),s=i.queries;i.queries=Sm(),s.forEach(((a,c)=>{for(let u of c.Sa)u.onError(r)}))})(this,new te($.ABORTED,"Firestore shutting down"))}};function Sm(){return new cn((n=>gg(n)),Da)}async function Bh(n,e){let t=fe(n),r=3,i=e.query,s=t.queries.get(i);s?!s.ba()&&e.Da()&&(r=2):(s=new th,r=e.Da()?0:1);try{switch(r){case 0:s.wa=await t.onListen(i,!0);break;case 1:s.wa=await t.onListen(i,!1);break;case 2:await t.onFirstRemoteStoreListen(i)}}catch(a){let c=Uh(a,`Initialization of query '${jr(e.query)}' failed`);return void e.onError(c)}t.queries.set(i,s),s.Sa.push(e),e.va(t.onlineState),s.wa&&e.Fa(s.wa)&&jh(t)}async function qh(n,e){let t=fe(n),r=e.query,i=3,s=t.queries.get(r);if(s){let a=s.Sa.indexOf(e);a>=0&&(s.Sa.splice(a,1),s.Sa.length===0?i=e.Da()?0:1:!s.ba()&&e.Da()&&(i=2))}switch(i){case 0:return t.queries.delete(r),t.onUnlisten(r,!0);case 1:return t.queries.delete(r),t.onUnlisten(r,!1);case 2:return t.onLastRemoteStoreUnlisten(r);default:return}}function _T(n,e){let t=fe(n),r=!1;for(let i of e){let s=i.query,a=t.queries.get(s);if(a){for(let c of a.Sa)c.Fa(i)&&(r=!0);a.wa=i}}r&&jh(t)}function wT(n,e,t){let r=fe(n),i=r.queries.get(e);if(i)for(let s of i.Sa)s.onError(t);r.queries.delete(e)}function jh(n){n.Ca.forEach((e=>{e.next()}))}var rh,Rm;(Rm=rh||(rh={})).Ma="default",Rm.Cache="cache";var Ss=class{constructor(e,t,r){this.query=e,this.xa=t,this.Oa=!1,this.Na=null,this.onlineState="Unknown",this.options=r||{}}Fa(e){if(!this.options.includeMetadataChanges){let r=[];for(let i of e.docChanges)i.type!==3&&r.push(i);e=new oi(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.Oa?this.Ba(e)&&(this.xa.next(e),t=!0):this.La(e,this.onlineState)&&(this.ka(e),t=!0),this.Na=e,t}onError(e){this.xa.error(e)}va(e){this.onlineState=e;let t=!1;return this.Na&&!this.Oa&&this.La(this.Na,e)&&(this.ka(this.Na),t=!0),t}La(e,t){if(!e.fromCache||!this.Da())return!0;let r=t!=="Offline";return(!this.options.qa||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Ba(e){if(e.docChanges.length>0)return!0;let t=this.Na&&this.Na.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}ka(e){e=oi.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.Oa=!0,this.xa.next(e)}Da(){return this.options.source!==rh.Cache}};/**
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
 */var wa=class{constructor(e){this.key=e}},Ia=class{constructor(e){this.key=e}},ih=class{constructor(e,t){this.query=e,this.Ya=t,this.Za=null,this.hasCachedResults=!1,this.current=!1,this.Xa=Ee(),this.mutatedKeys=Ee(),this.eu=yg(e),this.tu=new ya(this.eu)}get nu(){return this.Ya}ru(e,t){let r=t?t.iu:new _a,i=t?t.tu:this.tu,s=t?t.mutatedKeys:this.mutatedKeys,a=i,c=!1,u=this.query.limitType==="F"&&i.size===this.query.limit?i.last():null,l=this.query.limitType==="L"&&i.size===this.query.limit?i.first():null;if(e.inorderTraversal(((g,w)=>{let b=i.get(g),A=xa(this.query,w)?w:null,k=!!b&&this.mutatedKeys.has(b.key),N=!!A&&(A.hasLocalMutations||this.mutatedKeys.has(A.key)&&A.hasCommittedMutations),D=!1;b&&A?b.data.isEqual(A.data)?k!==N&&(r.track({type:3,doc:A}),D=!0):this.su(b,A)||(r.track({type:2,doc:A}),D=!0,(u&&this.eu(A,u)>0||l&&this.eu(A,l)<0)&&(c=!0)):!b&&A?(r.track({type:0,doc:A}),D=!0):b&&!A&&(r.track({type:1,doc:b}),D=!0,(u||l)&&(c=!0)),D&&(A?(a=a.add(A),s=N?s.add(g):s.delete(g)):(a=a.delete(g),s=s.delete(g)))})),this.query.limit!==null)for(;a.size>this.query.limit;){let g=this.query.limitType==="F"?a.last():a.first();a=a.delete(g.key),s=s.delete(g.key),r.track({type:1,doc:g})}return{tu:a,iu:r,Cs:c,mutatedKeys:s}}su(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,r,i){let s=this.tu;this.tu=e.tu,this.mutatedKeys=e.mutatedKeys;let a=e.iu.ya();a.sort(((g,w)=>(function(A,k){let N=D=>{switch(D){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return ae(20277,{Rt:D})}};return N(A)-N(k)})(g.type,w.type)||this.eu(g.doc,w.doc))),this.ou(r),i=i??!1;let c=t&&!i?this._u():[],u=this.Xa.size===0&&this.current&&!i?1:0,l=u!==this.Za;return this.Za=u,a.length!==0||l?{snapshot:new oi(this.query,e.tu,s,a,e.mutatedKeys,u===0,l,!1,!!r&&r.resumeToken.approximateByteSize()>0),au:c}:{au:c}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({tu:this.tu,iu:new _a,mutatedKeys:this.mutatedKeys,Cs:!1},!1)):{au:[]}}uu(e){return!this.Ya.has(e)&&!!this.tu.has(e)&&!this.tu.get(e).hasLocalMutations}ou(e){e&&(e.addedDocuments.forEach((t=>this.Ya=this.Ya.add(t))),e.modifiedDocuments.forEach((t=>{})),e.removedDocuments.forEach((t=>this.Ya=this.Ya.delete(t))),this.current=e.current)}_u(){if(!this.current)return[];let e=this.Xa;this.Xa=Ee(),this.tu.forEach((r=>{this.uu(r.key)&&(this.Xa=this.Xa.add(r.key))}));let t=[];return e.forEach((r=>{this.Xa.has(r)||t.push(new Ia(r))})),this.Xa.forEach((r=>{e.has(r)||t.push(new wa(r))})),t}cu(e){this.Ya=e.Qs,this.Xa=Ee();let t=this.ru(e.documents);return this.applyChanges(t,!0)}lu(){return oi.fromInitialDocuments(this.query,this.tu,this.mutatedKeys,this.Za===0,this.hasCachedResults)}},zh="SyncEngine",sh=class{constructor(e,t,r){this.query=e,this.targetId=t,this.view=r}},oh=class{constructor(e){this.key=e,this.hu=!1}},ah=class{constructor(e,t,r,i,s,a){this.localStore=e,this.remoteStore=t,this.eventManager=r,this.sharedClientState=i,this.currentUser=s,this.maxConcurrentLimboResolutions=a,this.Pu={},this.Tu=new cn((c=>gg(c)),Da),this.Iu=new Map,this.Eu=new Set,this.du=new qe(ce.comparator),this.Au=new Map,this.Ru=new bs,this.Vu={},this.mu=new Map,this.fu=Ts.cr(),this.onlineState="Unknown",this.gu=void 0}get isPrimaryClient(){return this.gu===!0}};async function IT(n,e,t=!0){let r=Xg(n),i,s=r.Tu.get(e);return s?(r.sharedClientState.addLocalQueryTarget(s.targetId),i=s.view.lu()):i=await Wg(r,e,t,!0),i}async function vT(n,e){let t=Xg(n);await Wg(t,e,!0,!1)}async function Wg(n,e,t,r){let i=await iT(n.localStore,zt(e)),s=i.targetId,a=n.sharedClientState.addLocalQueryTarget(s,t),c;return r&&(c=await ET(n,e,s,a==="current",i.resumeToken)),n.isPrimaryClient&&t&&qg(n.remoteStore,i),c}async function ET(n,e,t,r,i){n.pu=(w,b,A)=>(async function(N,D,U,x){let M=D.view.ru(U);M.Cs&&(M=await Em(N.localStore,D.query,!1).then((({documents:f})=>D.view.ru(f,M))));let O=x&&x.targetChanges.get(D.targetId),F=x&&x.targetMismatches.get(D.targetId)!=null,I=D.view.applyChanges(M,N.isPrimaryClient,O,F);return Pm(N,D.targetId,I.au),I.snapshot})(n,w,b,A);let s=await Em(n.localStore,e,!0),a=new ih(e,s.Qs),c=a.ru(s.documents),u=vs.createSynthesizedTargetChangeForCurrentChange(t,r&&n.onlineState!=="Offline",i),l=a.applyChanges(c,n.isPrimaryClient,u);Pm(n,t,l.au);let g=new sh(e,t,a);return n.Tu.set(e,g),n.Iu.has(t)?n.Iu.get(t).push(e):n.Iu.set(t,[e]),l.snapshot}async function TT(n,e,t){let r=fe(n),i=r.Tu.get(e),s=r.Iu.get(i.targetId);if(s.length>1)return r.Iu.set(i.targetId,s.filter((a=>!Da(a,e)))),void r.Tu.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(i.targetId),r.sharedClientState.isActiveQueryTarget(i.targetId)||await ql(r.localStore,i.targetId,!1).then((()=>{r.sharedClientState.clearQueryState(i.targetId),t&&Vh(r.remoteStore,i.targetId),ch(r,i.targetId)})).catch(fi)):(ch(r,i.targetId),await ql(r.localStore,i.targetId,!0))}async function bT(n,e){let t=fe(n),r=t.Tu.get(e),i=t.Iu.get(r.targetId);t.isPrimaryClient&&i.length===1&&(t.sharedClientState.removeLocalQueryTarget(r.targetId),Vh(t.remoteStore,r.targetId))}async function AT(n,e,t){let r=DT(n);try{let i=await(function(a,c){let u=fe(a),l=Ne.now(),g=c.reduce(((A,k)=>A.add(k.key)),Ee()),w,b;return u.persistence.runTransaction("Locally write mutations","readwrite",(A=>{let k=un(),N=Ee();return u.Ns.getEntries(A,g).next((D=>{k=D,k.forEach(((U,x)=>{x.isValidDocument()||(N=N.add(U))}))})).next((()=>u.localDocuments.getOverlayedDocuments(A,k))).next((D=>{w=D;let U=[];for(let x of c){let M=PE(x,w.get(x.key).overlayedDocument);M!=null&&U.push(new Gt(x.key,M,ug(M.value.mapValue),mt.exists(!0)))}return u.mutationQueue.addMutationBatch(A,l,U,c)})).next((D=>{b=D;let U=D.applyToLocalDocumentSet(w,N);return u.documentOverlayCache.saveOverlays(A,D.batchId,U)}))})).then((()=>({batchId:b.batchId,changes:wg(w)})))})(r.localStore,e);r.sharedClientState.addPendingMutation(i.batchId),(function(a,c,u){let l=a.Vu[a.currentUser.toKey()];l||(l=new qe(ve)),l=l.insert(c,u),a.Vu[a.currentUser.toKey()]=l})(r,i.batchId,t),await Os(r,i.changes),await Ma(r.remoteStore)}catch(i){let s=Uh(i,"Failed to persist write");t.reject(s)}}async function Hg(n,e){let t=fe(n);try{let r=await tT(t.localStore,e);e.targetChanges.forEach(((i,s)=>{let a=t.Au.get(s);a&&(be(i.addedDocuments.size+i.modifiedDocuments.size+i.removedDocuments.size<=1,22616),i.addedDocuments.size>0?a.hu=!0:i.modifiedDocuments.size>0?be(a.hu,14607):i.removedDocuments.size>0&&(be(a.hu,42227),a.hu=!1))})),await Os(t,r,e)}catch(r){await fi(r)}}function km(n,e,t){let r=fe(n);if(r.isPrimaryClient&&t===0||!r.isPrimaryClient&&t===1){let i=[];r.Tu.forEach(((s,a)=>{let c=a.view.va(e);c.snapshot&&i.push(c.snapshot)})),(function(a,c){let u=fe(a);u.onlineState=c;let l=!1;u.queries.forEach(((g,w)=>{for(let b of w.Sa)b.va(c)&&(l=!0)})),l&&jh(u)})(r.eventManager,e),i.length&&r.Pu.H_(i),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function ST(n,e,t){let r=fe(n);r.sharedClientState.updateQueryState(e,"rejected",t);let i=r.Au.get(e),s=i&&i.key;if(s){let a=new qe(ce.comparator);a=a.insert(s,_t.newNoDocument(s,he.min()));let c=Ee().add(s),u=new ia(he.min(),new Map,new qe(ve),a,c);await Hg(r,u),r.du=r.du.remove(s),r.Au.delete(e),$h(r)}else await ql(r.localStore,e,!1).then((()=>ch(r,e,t))).catch(fi)}async function RT(n,e){let t=fe(n),r=e.batch.batchId;try{let i=await eT(t.localStore,e);Jg(t,r,null),Qg(t,r),t.sharedClientState.updateMutationState(r,"acknowledged"),await Os(t,i)}catch(i){await fi(i)}}async function kT(n,e,t){let r=fe(n);try{let i=await(function(a,c){let u=fe(a);return u.persistence.runTransaction("Reject batch","readwrite-primary",(l=>{let g;return u.mutationQueue.lookupMutationBatch(l,c).next((w=>(be(w!==null,37113),g=w.keys(),u.mutationQueue.removeMutationBatch(l,w)))).next((()=>u.mutationQueue.performConsistencyCheck(l))).next((()=>u.documentOverlayCache.removeOverlaysForBatchId(l,g,c))).next((()=>u.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(l,g))).next((()=>u.localDocuments.getDocuments(l,g)))}))})(r.localStore,e);Jg(r,e,t),Qg(r,e),r.sharedClientState.updateMutationState(e,"rejected",t),await Os(r,i)}catch(i){await fi(i)}}function Qg(n,e){(n.mu.get(e)||[]).forEach((t=>{t.resolve()})),n.mu.delete(e)}function Jg(n,e,t){let r=fe(n),i=r.Vu[r.currentUser.toKey()];if(i){let s=i.get(e);s&&(t?s.reject(t):s.resolve(),i=i.remove(e)),r.Vu[r.currentUser.toKey()]=i}}function ch(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(let r of n.Iu.get(e))n.Tu.delete(r),t&&n.Pu.yu(r,t);n.Iu.delete(e),n.isPrimaryClient&&n.Ru.jr(e).forEach((r=>{n.Ru.containsKey(r)||Yg(n,r)}))}function Yg(n,e){n.Eu.delete(e.path.canonicalString());let t=n.du.get(e);t!==null&&(Vh(n.remoteStore,t),n.du=n.du.remove(e),n.Au.delete(t),$h(n))}function Pm(n,e,t){for(let r of t)r instanceof wa?(n.Ru.addReference(r.key,e),PT(n,r)):r instanceof Ia?(se(zh,"Document no longer in limbo: "+r.key),n.Ru.removeReference(r.key,e),n.Ru.containsKey(r.key)||Yg(n,r.key)):ae(19791,{wu:r})}function PT(n,e){let t=e.key,r=t.path.canonicalString();n.du.get(t)||n.Eu.has(r)||(se(zh,"New document in limbo: "+t),n.Eu.add(r),$h(n))}function $h(n){for(;n.Eu.size>0&&n.du.size<n.maxConcurrentLimboResolutions;){let e=n.Eu.values().next().value;n.Eu.delete(e);let t=new ce(Ve.fromString(e)),r=n.fu.next();n.Au.set(r,new oh(t)),n.du=n.du.insert(t,r),qg(n.remoteStore,new Es(zt(Na(t.path)),r,"TargetPurposeLimboResolution",Jr.ce))}}async function Os(n,e,t){let r=fe(n),i=[],s=[],a=[];r.Tu.isEmpty()||(r.Tu.forEach(((c,u)=>{a.push(r.pu(u,e,t).then((l=>{if((l||t)&&r.isPrimaryClient){let g=l?!l.fromCache:t?.targetChanges.get(u.targetId)?.current;r.sharedClientState.updateQueryState(u.targetId,g?"current":"not-current")}if(l){i.push(l);let g=Ll.As(u.targetId,l);s.push(g)}})))})),await Promise.all(a),r.Pu.H_(i),await(async function(u,l){let g=fe(u);try{await g.persistence.runTransaction("notifyLocalViewChanges","readwrite",(w=>Q.forEach(l,(b=>Q.forEach(b.Es,(A=>g.persistence.referenceDelegate.addReference(w,b.targetId,A))).next((()=>Q.forEach(b.ds,(A=>g.persistence.referenceDelegate.removeReference(w,b.targetId,A)))))))))}catch(w){if(!pi(w))throw w;se(Oh,"Failed to update sequence numbers: "+w)}for(let w of l){let b=w.targetId;if(!w.fromCache){let A=g.Ms.get(b),k=A.snapshotVersion,N=A.withLastLimboFreeSnapshotVersion(k);g.Ms=g.Ms.insert(b,N)}}})(r.localStore,s))}async function CT(n,e){let t=fe(n);if(!t.currentUser.isEqual(e)){se(zh,"User change. New user:",e.toKey());let r=await Ug(t.localStore,e);t.currentUser=e,(function(s,a){s.mu.forEach((c=>{c.forEach((u=>{u.reject(new te($.CANCELLED,a))}))})),s.mu.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await Os(t,r.Ls)}}function NT(n,e){let t=fe(n),r=t.Au.get(e);if(r&&r.hu)return Ee().add(r.key);{let i=Ee(),s=t.Iu.get(e);if(!s)return i;for(let a of s){let c=t.Tu.get(a);i=i.unionWith(c.view.nu)}return i}}function Xg(n){let e=fe(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=Hg.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=NT.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=ST.bind(null,e),e.Pu.H_=_T.bind(null,e.eventManager),e.Pu.yu=wT.bind(null,e.eventManager),e}function DT(n){let e=fe(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=RT.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=kT.bind(null,e),e}var ai=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Oa(e.databaseInfo.databaseId),this.sharedClientState=this.Du(e),this.persistence=this.Cu(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Fu(e,this.localStore),this.indexBackfillerScheduler=this.Mu(e,this.localStore)}Fu(e,t){return null}Mu(e,t){return null}vu(e){return ZE(this.persistence,new Ul,e.initialUser,this.serializer)}Cu(e){return new ha(Ml.mi,this.serializer)}Du(e){return new jl}async terminate(){this.gcScheduler?.stop(),this.indexBackfillerScheduler?.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};ai.provider={build:()=>new ai};var uh=class extends ai{constructor(e){super(),this.cacheSizeBytes=e}Fu(e,t){be(this.persistence.referenceDelegate instanceof da,46915);let r=this.persistence.referenceDelegate.garbageCollector;return new Tl(r,e.asyncQueue,t)}Cu(e){let t=this.cacheSizeBytes!==void 0?St.withCacheSize(this.cacheSizeBytes):St.DEFAULT;return new ha((r=>da.mi(r,t)),this.serializer)}};var Rs=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>km(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=CT.bind(null,this.syncEngine),await yT(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new nh})()}createDatastore(e){let t=Oa(e.databaseInfo.databaseId),r=(function(s){return new Wl(s)})(e.databaseInfo);return(function(s,a,c,u){return new Yl(s,a,c,u)})(e.authCredentials,e.appCheckCredentials,r,t)}createRemoteStore(e){return(function(r,i,s,a,c){return new Zl(r,i,s,a,c)})(this.localStore,this.datastore,e.asyncQueue,(t=>km(this.syncEngine,t,0)),(function(){return pa.v()?new pa:new zl})())}createSyncEngine(e,t){return(function(i,s,a,c,u,l,g){let w=new ah(i,s,a,c,u,l);return g&&(w.gu=!0),w})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){await(async function(t){let r=fe(t);se(yr,"RemoteStore shutting down."),r.Ea.add(5),await xs(r),r.Aa.shutdown(),r.Ra.set("Unknown")})(this.remoteStore),this.datastore?.terminate(),this.eventManager?.terminate()}};Rs.provider={build:()=>new Rs};/**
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
 */var ks=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Ou(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Ou(this.observer.error,e):sn("Uncaught Error in snapshot listener:",e.toString()))}Nu(){this.muted=!0}Ou(e,t){setTimeout((()=>{this.muted||e(t)}),0)}};/**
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
 */var lh=class{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new te($.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;let t=await(async function(i,s){let a=fe(i),c={documents:s.map((w=>ua(a.serializer,w)))},u=await a.Ho("BatchGetDocuments",a.serializer.databaseId,Ve.emptyPath(),c,s.length),l=new Map;u.forEach((w=>{let b=FE(a.serializer,w);l.set(b.key.toString(),b)}));let g=[];return s.forEach((w=>{let b=l.get(w.toString());be(!!b,55234,{key:w}),g.push(b)})),g})(this.datastore,e);return t.forEach((r=>this.recordVersion(r))),t}set(e,t){this.write(t.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,t){try{this.write(t.toMutation(e,this.preconditionForUpdate(e)))}catch(r){this.lastTransactionError=r}this.writtenDocs.add(e.toString())}delete(e){this.write(new si(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;let e=this.readVersions;this.mutations.forEach((t=>{e.delete(t.key.toString())})),e.forEach(((t,r)=>{let i=ce.fromPath(r);this.mutations.push(new ra(i,this.precondition(i)))})),await(async function(r,i){let s=fe(r),a={writes:i.map((c=>Og(s.serializer,c)))};await s.Go("Commit",s.serializer.databaseId,Ve.emptyPath(),a)})(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let t;if(e.isFoundDocument())t=e.version;else{if(!e.isNoDocument())throw ae(50498,{Gu:e.constructor.name});t=he.min()}let r=this.readVersions.get(e.key.toString());if(r){if(!t.isEqual(r))throw new te($.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),t)}precondition(e){let t=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&t?t.isEqual(he.min())?mt.exists(!1):mt.updateTime(t):mt.none()}preconditionForUpdate(e){let t=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&t){if(t.isEqual(he.min()))throw new te($.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return mt.updateTime(t)}return mt.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}};/**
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
 */var hh=class{constructor(e,t,r,i,s){this.asyncQueue=e,this.datastore=t,this.options=r,this.updateFunction=i,this.deferred=s,this.zu=r.maxAttempts,this.M_=new As(this.asyncQueue,"transaction_retry")}ju(){this.zu-=1,this.Ju()}Ju(){this.M_.p_((async()=>{let e=new lh(this.datastore),t=this.Hu(e);t&&t.then((r=>{this.asyncQueue.enqueueAndForget((()=>e.commit().then((()=>{this.deferred.resolve(r)})).catch((i=>{this.Yu(i)}))))})).catch((r=>{this.Yu(r)}))}))}Hu(e){try{let t=this.updateFunction(e);return!Ds(t)&&t.catch&&t.then?t:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(t){return this.deferred.reject(t),null}}Yu(e){this.zu>0&&this.Zu(e)?(this.zu-=1,this.asyncQueue.enqueueAndForget((()=>(this.Ju(),Promise.resolve())))):this.deferred.reject(e)}Zu(e){if(e?.name==="FirebaseError"){let t=e.code;return t==="aborted"||t==="failed-precondition"||t==="already-exists"||!kg(t)}return!1}};/**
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
 */var Vn="FirestoreClient",dh=class{constructor(e,t,r,i,s){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=r,this.databaseInfo=i,this.user=Ze.UNAUTHENTICATED,this.clientId=gs.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=s,this.authCredentials.start(r,(async a=>{se(Vn,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a})),this.appCheckCredentials.start(r,(a=>(se(Vn,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new kt;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let r=Uh(t,"Failed to shutdown persistence");e.reject(r)}})),e.promise}};async function Lu(n,e){n.asyncQueue.verifyOperationInProgress(),se(Vn,"Initializing OfflineComponentProvider");let t=n.configuration;await e.initialize(t);let r=t.initialUser;n.setCredentialChangeListener((async i=>{r.isEqual(i)||(await Ug(e.localStore,i),r=i)})),e.persistence.setDatabaseDeletedListener((()=>n.terminate())),n._offlineComponents=e}async function Cm(n,e){n.asyncQueue.verifyOperationInProgress();let t=await xT(n);se(Vn,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener((r=>Am(e.remoteStore,r))),n.setAppCheckTokenChangeListener(((r,i)=>Am(e.remoteStore,i))),n._onlineComponents=e}async function xT(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){se(Vn,"Using user provided OfflineComponentProvider");try{await Lu(n,n._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!(function(i){return i.name==="FirebaseError"?i.code===$.FAILED_PRECONDITION||i.code===$.UNIMPLEMENTED:!(typeof DOMException<"u"&&i instanceof DOMException)||i.code===22||i.code===20||i.code===11})(t))throw t;Hr("Error using user provided cache. Falling back to memory cache: "+t),await Lu(n,new ai)}}else se(Vn,"Using default OfflineComponentProvider"),await Lu(n,new uh(void 0));return n._offlineComponents}async function Gh(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(se(Vn,"Using user provided OnlineComponentProvider"),await Cm(n,n._uninitializedComponentsProvider._online)):(se(Vn,"Using default OnlineComponentProvider"),await Cm(n,new Rs))),n._onlineComponents}function OT(n){return Gh(n).then((e=>e.syncEngine))}function VT(n){return Gh(n).then((e=>e.datastore))}async function va(n){let e=await Gh(n),t=e.eventManager;return t.onListen=IT.bind(null,e.syncEngine),t.onUnlisten=TT.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=vT.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=bT.bind(null,e.syncEngine),t}function MT(n,e,t={}){let r=new kt;return n.asyncQueue.enqueueAndForget((async()=>(function(s,a,c,u,l){let g=new ks({next:b=>{g.Nu(),a.enqueueAndForget((()=>qh(s,w)));let A=b.docs.has(c);!A&&b.fromCache?l.reject(new te($.UNAVAILABLE,"Failed to get document because the client is offline.")):A&&b.fromCache&&u&&u.source==="server"?l.reject(new te($.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):l.resolve(b)},error:b=>l.reject(b)}),w=new Ss(Na(c.path),g,{includeMetadataChanges:!0,qa:!0});return Bh(s,w)})(await va(n),n.asyncQueue,e,t,r))),r.promise}function LT(n,e,t={}){let r=new kt;return n.asyncQueue.enqueueAndForget((async()=>(function(s,a,c,u,l){let g=new ks({next:b=>{g.Nu(),a.enqueueAndForget((()=>qh(s,w))),b.fromCache&&u.source==="server"?l.reject(new te($.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):l.resolve(b)},error:b=>l.reject(b)}),w=new Ss(c,g,{includeMetadataChanges:!0,qa:!0});return Bh(s,w)})(await va(n),n.asyncQueue,e,t,r))),r.promise}/**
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
 */function Zg(n){let e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}/**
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
 */var Nm=new Map;/**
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
 */var ey="firestore.googleapis.com",Dm=!0,Ea=class{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new te($.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=ey,this.ssl=Dm}else this.host=e.host,this.ssl=e.ssl??Dm;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=Fg;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<JE)throw new te($.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}Wv("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Zg(e.experimentalLongPollingOptions??{}),(function(r){if(r.timeoutSeconds!==void 0){if(isNaN(r.timeoutSeconds))throw new te($.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (must not be NaN)`);if(r.timeoutSeconds<5)throw new te($.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (minimum allowed value is 5)`);if(r.timeoutSeconds>30)throw new te($.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(r,i){return r.timeoutSeconds===i.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}},ci=class{constructor(e,t,r,i){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Ea({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new te($.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new te($.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Ea(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(r){if(!r)return new Fu;switch(r.type){case"firstParty":return new ju(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new te($.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){let r=Nm.get(t);r&&(se("ComponentProvider","Removing Datastore"),Nm.delete(t),r.terminate())})(this),Promise.resolve()}};function FT(n,e,t,r={}){n=Pt(n,ci);let i=Yn(e),s=n._getSettings(),a={...s,emulatorOptions:n._getEmulatorOptions()},c=`${e}:${t}`;i&&(Pc(`https://${c}`),Cc("Firestore",!0)),s.host!==ey&&s.host!==c&&Hr("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");let u={...s,host:c,ssl:i,emulatorOptions:r};if(!Xt(u,a)&&(n._setSettings(u),r.mockUserToken)){let l,g;if(typeof r.mockUserToken=="string")l=r.mockUserToken,g=Ze.MOCK_USER;else{l=Mf(r.mockUserToken,n._app?.options.projectId);let w=r.mockUserToken.sub||r.mockUserToken.user_id;if(!w)throw new te($.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");g=new Ze(w)}n._authCredentials=new Uu(new Ho(l,g))}}/**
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
 */var _r=class n{constructor(e,t,r){this.converter=t,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new n(this.firestore,e,this._query)}},Qe=class n{constructor(e,t,r){this.converter=t,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new kn(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new n(this.firestore,e,this._key)}toJSON(){return{type:n._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,r){if(Ns(t,n._jsonSchema))return new n(e,r||null,new ce(Ve.fromString(t.referencePath)))}};Qe._jsonSchemaVersion="firestore/documentReference/1.0",Qe._jsonSchema={type:We("string",Qe._jsonSchemaVersion),referencePath:We("string")};var kn=class n extends _r{constructor(e,t,r){super(e,t,Na(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new Qe(this.firestore,null,new ce(e))}withConverter(e){return new n(this.firestore,e,this._path)}};function ht(n,e,...t){if(n=ze(n),Um("collection","path",e),n instanceof ci){let r=Ve.fromString(e,...t);return Yp(r),new kn(n,null,r)}{if(!(n instanceof Qe||n instanceof kn))throw new te($.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(Ve.fromString(e,...t));return Yp(r),new kn(n.firestore,null,r)}}function ln(n,e,...t){if(n=ze(n),arguments.length===1&&(e=gs.newId()),Um("doc","path",e),n instanceof ci){let r=Ve.fromString(e,...t);return Jp(r),new Qe(n,null,new ce(r))}{if(!(n instanceof Qe||n instanceof kn))throw new te($.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(Ve.fromString(e,...t));return Jp(r),new Qe(n.firestore,n instanceof kn?n.converter:null,new ce(r))}}/**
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
 */var xm="AsyncQueue",Ta=class{constructor(e=Promise.resolve()){this.Xu=[],this.ec=!1,this.tc=[],this.nc=null,this.rc=!1,this.sc=!1,this.oc=[],this.M_=new As(this,"async_queue_retry"),this._c=()=>{let r=Mu();r&&se(xm,"Visibility state changed to "+r.visibilityState),this.M_.w_()},this.ac=e;let t=Mu();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this._c)}get isShuttingDown(){return this.ec}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.uc(),this.cc(e)}enterRestrictedMode(e){if(!this.ec){this.ec=!0,this.sc=e||!1;let t=Mu();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this._c)}}enqueue(e){if(this.uc(),this.ec)return new Promise((()=>{}));let t=new kt;return this.cc((()=>this.ec&&this.sc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise))).then((()=>t.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Xu.push(e),this.lc())))}async lc(){if(this.Xu.length!==0){try{await this.Xu[0](),this.Xu.shift(),this.M_.reset()}catch(e){if(!pi(e))throw e;se(xm,"Operation failed with retryable error: "+e)}this.Xu.length>0&&this.M_.p_((()=>this.lc()))}}cc(e){let t=this.ac.then((()=>(this.rc=!0,e().catch((r=>{throw this.nc=r,this.rc=!1,sn("INTERNAL UNHANDLED ERROR: ",Om(r)),r})).then((r=>(this.rc=!1,r))))));return this.ac=t,t}enqueueAfterDelay(e,t,r){this.uc(),this.oc.indexOf(e)>-1&&(t=0);let i=eh.createAndSchedule(this,e,t,r,(s=>this.hc(s)));return this.tc.push(i),i}uc(){this.nc&&ae(47125,{Pc:Om(this.nc)})}verifyOperationInProgress(){}async Tc(){let e;do e=this.ac,await e;while(e!==this.ac)}Ic(e){for(let t of this.tc)if(t.timerId===e)return!0;return!1}Ec(e){return this.Tc().then((()=>{this.tc.sort(((t,r)=>t.targetTimeMs-r.targetTimeMs));for(let t of this.tc)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Tc()}))}dc(e){this.oc.push(e)}hc(e){let t=this.tc.indexOf(e);this.tc.splice(t,1)}};function Om(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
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
 */function Vm(n){return(function(t,r){if(typeof t!="object"||t===null)return!1;let i=t;for(let s of r)if(s in i&&typeof i[s]=="function")return!0;return!1})(n,["next","error","complete"])}/**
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
 */var Kt=class extends ci{constructor(e,t,r,i){super(e,t,r,i),this.type="firestore",this._queue=new Ta,this._persistenceKey=i?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new Ta(e),this._firestoreClient=void 0,await e}}};function ty(n,e){let t=typeof n=="object"?n:Wc(),r=typeof n=="string"?n:e||Zo,i=fo(t,"firestore").getImmediate({identifier:r});if(!i._initialized){let s=Of("firestore");s&&FT(i,...s)}return i}function Vs(n){if(n._terminated)throw new te($.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||UT(n),n._firestoreClient}function UT(n){let e=n._freezeSettings(),t=(function(i,s,a,c){return new Wu(i,s,a,c.host,c.ssl,c.experimentalForceLongPolling,c.experimentalAutoDetectLongPolling,Zg(c.experimentalLongPollingOptions),c.useFetchStreams,c.isUsingEmulator)})(n._databaseId,n._app?.options.appId||"",n._persistenceKey,e);n._componentsProvider||e.localCache?._offlineComponentProvider&&e.localCache?._onlineComponentProvider&&(n._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),n._firestoreClient=new dh(n._authCredentials,n._appCheckCredentials,n._queue,t,n._componentsProvider&&(function(i){let s=i?._online.build();return{_offline:i?._offline.build(s),_online:s}})(n._componentsProvider))}/**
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
 */var rn=class n{constructor(e){this._byteString=e}static fromBase64String(e){try{return new n(ot.fromBase64String(e))}catch(t){throw new te($.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new n(ot.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:n._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(Ns(e,n._jsonSchema))return n.fromBase64String(e.bytes)}};rn._jsonSchemaVersion="firestore/bytes/1.0",rn._jsonSchema={type:We("string",rn._jsonSchemaVersion),bytes:We("string")};/**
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
 */var ui=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new te($.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new gt(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};/**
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
 */var wr=class{constructor(e){this._methodName=e}};/**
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
 */var Pn=class n{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new te($.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new te($.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return ve(this._lat,e._lat)||ve(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:n._jsonSchemaVersion}}static fromJSON(e){if(Ns(e,n._jsonSchema))return new n(e.latitude,e.longitude)}};Pn._jsonSchemaVersion="firestore/geoPoint/1.0",Pn._jsonSchema={type:We("string",Pn._jsonSchemaVersion),latitude:We("number"),longitude:We("number")};/**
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
 */var Cn=class n{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(r,i){if(r.length!==i.length)return!1;for(let s=0;s<r.length;++s)if(r[s]!==i[s])return!1;return!0})(this._values,e._values)}toJSON(){return{type:n._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Ns(e,n._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((t=>typeof t=="number")))return new n(e.vectorValues);throw new te($.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};Cn._jsonSchemaVersion="firestore/vectorValue/1.0",Cn._jsonSchema={type:We("string",Cn._jsonSchemaVersion),vectorValues:We("object")};/**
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
 */var BT=/^__.*__$/,fh=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return this.fieldMask!==null?new Gt(e,this.data,this.fieldMask,t,this.fieldTransforms):new gr(e,this.data,t,this.fieldTransforms)}},ba=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return new Gt(e,this.data,this.fieldMask,t,this.fieldTransforms)}};function ny(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw ae(40011,{Ac:n})}}var Aa=class n{constructor(e,t,r,i,s,a){this.settings=e,this.databaseId=t,this.serializer=r,this.ignoreUndefinedProperties=i,s===void 0&&this.Rc(),this.fieldTransforms=s||[],this.fieldMask=a||[]}get path(){return this.settings.path}get Ac(){return this.settings.Ac}Vc(e){return new n({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}mc(e){let t=this.path?.child(e),r=this.Vc({path:t,fc:!1});return r.gc(e),r}yc(e){let t=this.path?.child(e),r=this.Vc({path:t,fc:!1});return r.Rc(),r}wc(e){return this.Vc({path:void 0,fc:!0})}Sc(e){return Sa(e,this.settings.methodName,this.settings.bc||!1,this.path,this.settings.Dc)}contains(e){return this.fieldMask.find((t=>e.isPrefixOf(t)))!==void 0||this.fieldTransforms.find((t=>e.isPrefixOf(t.field)))!==void 0}Rc(){if(this.path)for(let e=0;e<this.path.length;e++)this.gc(this.path.get(e))}gc(e){if(e.length===0)throw this.Sc("Document fields must not be empty");if(ny(this.Ac)&&BT.test(e))throw this.Sc('Document fields cannot begin and end with "__"')}},ph=class{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||Oa(e)}Cc(e,t,r,i=!1){return new Aa({Ac:e,methodName:t,Dc:r,path:gt.emptyPath(),fc:!1,bc:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function Kh(n){let e=n._freezeSettings(),t=Oa(n._databaseId);return new ph(n._databaseId,!!e.ignoreUndefinedProperties,t)}function ry(n,e,t,r,i,s={}){let a=n.Cc(s.merge||s.mergeFields?2:0,e,t,i);Wh("Data must be an object, but it was:",a,r);let c=iy(r,a),u,l;if(s.merge)u=new Rt(a.fieldMask),l=a.fieldTransforms;else if(s.mergeFields){let g=[];for(let w of s.mergeFields){let b=yh(e,w,t);if(!a.contains(b))throw new te($.INVALID_ARGUMENT,`Field '${b}' is specified in your field mask but missing from your input data.`);oy(g,b)||g.push(b)}u=new Rt(g),l=a.fieldTransforms.filter((w=>u.covers(w.field)))}else u=null,l=a.fieldTransforms;return new fh(new lt(c),u,l)}var Ps=class n extends wr{_toFieldTransform(e){if(e.Ac!==2)throw e.Ac===1?e.Sc(`${this._methodName}() can only appear at the top level of your update data`):e.Sc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof n}};function qT(n,e,t){return new Aa({Ac:3,Dc:e.settings.Dc,methodName:n._methodName,fc:t},e.databaseId,e.serializer,e.ignoreUndefinedProperties)}var mh=class n extends wr{_toFieldTransform(e){return new na(e.path,new pr)}isEqual(e){return e instanceof n}};var gh=class n extends wr{constructor(e,t){super(e),this.vc=t}_toFieldTransform(e){let t=qT(this,e,!0),r=this.vc.map((s=>gi(s,t))),i=new xn(r);return new na(e.path,i)}isEqual(e){return e instanceof n&&Xt(this.vc,e.vc)}};function jT(n,e,t,r){let i=n.Cc(1,e,t);Wh("Data must be an object, but it was:",i,r);let s=[],a=lt.empty();Mn(r,((u,l)=>{let g=Hh(e,u,t);l=ze(l);let w=i.yc(g);if(l instanceof Ps)s.push(g);else{let b=gi(l,w);b!=null&&(s.push(g),a.set(g,b))}}));let c=new Rt(s);return new ba(a,c,i.fieldTransforms)}function zT(n,e,t,r,i,s){let a=n.Cc(1,e,t),c=[yh(e,r,t)],u=[i];if(s.length%2!=0)throw new te($.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let b=0;b<s.length;b+=2)c.push(yh(e,s[b])),u.push(s[b+1]);let l=[],g=lt.empty();for(let b=c.length-1;b>=0;--b)if(!oy(l,c[b])){let A=c[b],k=u[b];k=ze(k);let N=a.yc(A);if(k instanceof Ps)l.push(A);else{let D=gi(k,N);D!=null&&(l.push(A),g.set(A,D))}}let w=new Rt(l);return new ba(g,w,a.fieldTransforms)}function $T(n,e,t,r=!1){return gi(t,n.Cc(r?4:3,e))}function gi(n,e){if(sy(n=ze(n)))return Wh("Unsupported field value:",e,n),iy(n,e);if(n instanceof wr)return(function(r,i){if(!ny(i.Ac))throw i.Sc(`${r._methodName}() can only be used with update() and set()`);if(!i.path)throw i.Sc(`${r._methodName}() is not currently supported inside arrays`);let s=r._toFieldTransform(i);s&&i.fieldTransforms.push(s)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.fc&&e.Ac!==4)throw e.Sc("Nested arrays are not supported");return(function(r,i){let s=[],a=0;for(let c of r){let u=gi(c,i.wc(a));u==null&&(u={nullValue:"NULL_VALUE"}),s.push(u),a++}return{arrayValue:{values:s}}})(n,e)}return(function(r,i){if((r=ze(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return bE(i.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){let s=Ne.fromDate(r);return{timestampValue:ca(i.serializer,s)}}if(r instanceof Ne){let s=new Ne(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:ca(i.serializer,s)}}if(r instanceof Pn)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof rn)return{bytesValue:Cg(i.serializer,r._byteString)};if(r instanceof Qe){let s=i.databaseId,a=r.firestore._databaseId;if(!a.isEqual(s))throw i.Sc(`Document reference is for database ${a.projectId}/${a.database} but should be for database ${s.projectId}/${s.database}`);return{referenceValue:xh(r.firestore._databaseId||i.databaseId,r._key.path)}}if(r instanceof Cn)return(function(a,c){return{mapValue:{fields:{[Rh]:{stringValue:kh},[Yr]:{arrayValue:{values:a.toArray().map((l=>{if(typeof l!="number")throw c.Sc("VectorValues must only contain numeric values.");return Dh(c.serializer,l)}))}}}}}})(r,i);throw i.Sc(`Unsupported field value: ${Pa(r)}`)})(n,e)}function iy(n,e){let t={};return tg(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Mn(n,((r,i)=>{let s=gi(i,e.mc(r));s!=null&&(t[r]=s)})),{mapValue:{fields:t}}}function sy(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof Ne||n instanceof Pn||n instanceof rn||n instanceof Qe||n instanceof wr||n instanceof Cn)}function Wh(n,e,t){if(!sy(t)||!Bm(t)){let r=Pa(t);throw r==="an object"?e.Sc(n+" a custom object"):e.Sc(n+" "+r)}}function yh(n,e,t){if((e=ze(e))instanceof ui)return e._internalPath;if(typeof e=="string")return Hh(n,e);throw Sa("Field path arguments must be of type string or ",n,!1,void 0,t)}var GT=new RegExp("[~\\*/\\[\\]]");function Hh(n,e,t){if(e.search(GT)>=0)throw Sa(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new ui(...e.split("."))._internalPath}catch{throw Sa(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function Sa(n,e,t,r,i){let s=r&&!r.isEmpty(),a=i!==void 0,c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let u="";return(s||a)&&(u+=" (found",s&&(u+=` in field ${r}`),a&&(u+=` in document ${i}`),u+=")"),new te($.INVALID_ARGUMENT,c+n+u)}function oy(n,e){return n.some((t=>t.isEqual(e)))}/**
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
 */var li=class{constructor(e,t,r,i,s){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=i,this._converter=s}get id(){return this._key.path.lastSegment()}get ref(){return new Qe(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new _h(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){let t=this._document.data.field(Qh("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},_h=class extends li{data(){return super.data()}};function Qh(n,e){return typeof e=="string"?Hh(n,e):e instanceof ui?e._internalPath:e._delegate._internalPath}/**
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
 */function KT(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new te($.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var Cs=class{},wh=class extends Cs{};function hn(n,e,...t){let r=[];e instanceof Cs&&r.push(e),r=r.concat(t),(function(s){let a=s.filter((u=>u instanceof Ih)).length,c=s.filter((u=>u instanceof Ra)).length;if(a>1||a>0&&c>0)throw new te($.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(r);for(let i of r)n=i._apply(n);return n}var Ra=class n extends wh{constructor(e,t,r){super(),this._field=e,this._op=t,this._value=r,this.type="where"}static _create(e,t,r){return new n(e,t,r)}_apply(e){let t=this._parse(e);return ay(e._query,t),new _r(e.firestore,e.converter,ol(e._query,t))}_parse(e){let t=Kh(e.firestore);return(function(s,a,c,u,l,g,w){let b;if(l.isKeyField()){if(g==="array-contains"||g==="array-contains-any")throw new te($.INVALID_ARGUMENT,`Invalid Query. You can't perform '${g}' queries on documentId().`);if(g==="in"||g==="not-in"){Lm(w,g);let k=[];for(let N of w)k.push(Mm(u,s,N));b={arrayValue:{values:k}}}else b=Mm(u,s,w)}else g!=="in"&&g!=="not-in"&&g!=="array-contains-any"||Lm(w,g),b=$T(c,a,w,g==="in"||g==="not-in");return Ke.create(l,g,b)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}};function dn(n,e,t){let r=e,i=Qh("where",n);return Ra._create(i,r,t)}var Ih=class n extends Cs{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new n(e,t)}_parse(e){let t=this._queryConstraints.map((r=>r._parse(e))).filter((r=>r.getFilters().length>0));return t.length===1?t[0]:Ot.create(t,this._getOperator())}_apply(e){let t=this._parse(e);return t.getFilters().length===0?e:((function(i,s){let a=i,c=s.getFlattenedFilters();for(let u of c)ay(a,u),a=ol(a,u)})(e._query,t),new _r(e.firestore,e.converter,ol(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}};function Mm(n,e,t){if(typeof(t=ze(t))=="string"){if(t==="")throw new te($.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!mg(e)&&t.indexOf("/")!==-1)throw new te($.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);let r=e.path.child(Ve.fromString(t));if(!ce.isDocumentKey(r))throw new te($.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return im(n,new ce(r))}if(t instanceof Qe)return im(n,t._key);throw new te($.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Pa(t)}.`)}function Lm(n,e){if(!Array.isArray(n)||n.length===0)throw new te($.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function ay(n,e){let t=(function(i,s){for(let a of i)for(let c of a.getFlattenedFilters())if(s.indexOf(c.op)>=0)return c.op;return null})(n.filters,(function(i){switch(i){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new te($.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new te($.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}var ka=class{convertValue(e,t="none"){switch(Dn(e)){case 0:return null;case 1:return e.booleanValue;case 2:return Ue(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(an(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw ae(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let r={};return Mn(e,((i,s)=>{r[i]=this.convertValue(s,t)})),r}convertVectorValue(e){let t=e.fields?.[Yr].arrayValue?.values?.map((r=>Ue(r.doubleValue)));return new Cn(t)}convertGeoPoint(e){return new Pn(Ue(e.latitude),Ue(e.longitude))}convertArray(e,t){return(e.values||[]).map((r=>this.convertValue(r,t)))}convertServerTimestamp(e,t){switch(t){case"previous":let r=Ca(e);return r==null?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp(ws(e));default:return null}}convertTimestamp(e){let t=on(e);return new Ne(t.seconds,t.nanos)}convertDocumentKey(e,t){let r=Ve.fromString(e);be(Lg(r),9688,{name:e});let i=new ea(r.get(1),r.get(3)),s=new ce(r.popFirst(5));return i.isEqual(t)||sn(`Document ${s} contains a document reference within a different database (${i.projectId}/${i.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),s}};/**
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
 */function cy(n,e,t){let r;return r=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,r}var vh=class extends ka{constructor(e){super(),this.firestore=e}convertBytes(e){return new rn(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new Qe(this.firestore,null,t)}};/**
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
 */var Rn=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},Nn=class n extends li{constructor(e,t,r,i,s,a){super(e,t,r,i,a),this._firestore=e,this._firestoreImpl=e,this.metadata=s}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new Wr(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let r=this._document.data.field(Qh("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new te($.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,t={};return t.type=n._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};Nn._jsonSchemaVersion="firestore/documentSnapshot/1.0",Nn._jsonSchema={type:We("string",Nn._jsonSchemaVersion),bundleSource:We("string","DocumentSnapshot"),bundleName:We("string"),bundle:We("string")};var Wr=class extends Nn{data(e={}){return super.data(e)}},lr=class n{constructor(e,t,r,i){this._firestore=e,this._userDataWriter=t,this._snapshot=i,this.metadata=new Rn(i.hasPendingWrites,i.fromCache),this.query=r}get docs(){let e=[];return this.forEach((t=>e.push(t))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach((r=>{e.call(t,new Wr(this._firestore,this._userDataWriter,r.key,r,new Rn(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new te($.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(i,s){if(i._snapshot.oldDocs.isEmpty()){let a=0;return i._snapshot.docChanges.map((c=>{let u=new Wr(i._firestore,i._userDataWriter,c.doc.key,c.doc,new Rn(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter);return c.doc,{type:"added",doc:u,oldIndex:-1,newIndex:a++}}))}{let a=i._snapshot.oldDocs;return i._snapshot.docChanges.filter((c=>s||c.type!==3)).map((c=>{let u=new Wr(i._firestore,i._userDataWriter,c.doc.key,c.doc,new Rn(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter),l=-1,g=-1;return c.type!==0&&(l=a.indexOf(c.doc.key),a=a.delete(c.doc.key)),c.type!==1&&(a=a.add(c.doc),g=a.indexOf(c.doc.key)),{type:WT(c.type),doc:u,oldIndex:l,newIndex:g}}))}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new te($.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=n._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=gs.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let t=[],r=[],i=[];return this.docs.forEach((s=>{s._document!==null&&(t.push(s._document),r.push(this._userDataWriter.convertObjectMap(s._document.data.value.mapValue.fields,"previous")),i.push(s.ref.path))})),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function WT(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return ae(61501,{type:n})}}/**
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
 */lr._jsonSchemaVersion="firestore/querySnapshot/1.0",lr._jsonSchema={type:We("string",lr._jsonSchemaVersion),bundleSource:We("string","QuerySnapshot"),bundleName:We("string"),bundle:We("string")};var hi=class extends ka{constructor(e){super(),this.firestore=e}convertBytes(e){return new rn(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new Qe(this.firestore,null,t)}};function wt(n){n=Pt(n,Qe);let e=Pt(n.firestore,Kt);return MT(Vs(e),n._key,{source:"server"}).then((t=>hy(e,n,t)))}function Ct(n){n=Pt(n,_r);let e=Pt(n.firestore,Kt),t=Vs(e),r=new hi(e);return LT(t,n._query,{source:"server"}).then((i=>new lr(e,r,n,i)))}function uy(n,e,t){n=Pt(n,Qe);let r=Pt(n.firestore,Kt),i=cy(n.converter,e,t);return ly(r,[ry(Kh(r),"setDoc",n._key,i,n.converter!==null,t).toMutation(n._key,mt.none())])}function Jh(n){return ly(Pt(n.firestore,Kt),[new si(n._key,mt.none())])}function Vt(n,...e){n=ze(n);let t={includeMetadataChanges:!1,source:"default"},r=0;typeof e[r]!="object"||Vm(e[r])||(t=e[r++]);let i={includeMetadataChanges:t.includeMetadataChanges,source:t.source};if(Vm(e[r])){let u=e[r];e[r]=u.next?.bind(u),e[r+1]=u.error?.bind(u),e[r+2]=u.complete?.bind(u)}let s,a,c;if(n instanceof Qe)a=Pt(n.firestore,Kt),c=Na(n._key.path),s={next:u=>{e[r]&&e[r](hy(a,n,u))},error:e[r+1],complete:e[r+2]};else{let u=Pt(n,_r);a=Pt(u.firestore,Kt),c=u._query;let l=new hi(a);s={next:g=>{e[r]&&e[r](new lr(a,l,u,g))},error:e[r+1],complete:e[r+2]},KT(n._query)}return(function(l,g,w,b){let A=new ks(b),k=new Ss(g,A,w);return l.asyncQueue.enqueueAndForget((async()=>Bh(await va(l),k))),()=>{A.Nu(),l.asyncQueue.enqueueAndForget((async()=>qh(await va(l),k)))}})(Vs(a),c,i,s)}function ly(n,e){return(function(r,i){let s=new kt;return r.asyncQueue.enqueueAndForget((async()=>AT(await OT(r),i,s))),s.promise})(Vs(n),e)}function hy(n,e,t){let r=t.docs.get(e._key),i=new hi(n);return new Nn(n,i,e._key,r,new Rn(t.hasPendingWrites,t.fromCache),e.converter)}/**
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
 */var HT={maxAttempts:5};/**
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
 */function ls(n,e){if((n=ze(n)).firestore!==e)throw new te($.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return n}/**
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
 */var Eh=class{constructor(e,t){this._firestore=e,this._transaction=t,this._dataReader=Kh(e)}get(e){let t=ls(e,this._firestore),r=new vh(this._firestore);return this._transaction.lookup([t._key]).then((i=>{if(!i||i.length!==1)return ae(24041);let s=i[0];if(s.isFoundDocument())return new li(this._firestore,r,s.key,s,t.converter);if(s.isNoDocument())return new li(this._firestore,r,t._key,null,t.converter);throw ae(18433,{doc:s})}))}set(e,t,r){let i=ls(e,this._firestore),s=cy(i.converter,t,r),a=ry(this._dataReader,"Transaction.set",i._key,s,i.converter!==null,r);return this._transaction.set(i._key,a),this}update(e,t,r,...i){let s=ls(e,this._firestore),a;return a=typeof(t=ze(t))=="string"||t instanceof ui?zT(this._dataReader,"Transaction.update",s._key,t,r,i):jT(this._dataReader,"Transaction.update",s._key,t),this._transaction.update(s._key,a),this}delete(e){let t=ls(e,this._firestore);return this._transaction.delete(t._key),this}};/**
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
 */var Th=class extends Eh{constructor(e,t){super(e,t),this._firestore=e}get(e){let t=ls(e,this._firestore),r=new hi(this._firestore);return super.get(e).then((i=>new Nn(this._firestore,r,t._key,i._document,new Rn(!1,!1),t.converter)))}};function Ae(n,e,t){n=Pt(n,Kt);let r={...HT,...t};return(function(s){if(s.maxAttempts<1)throw new te($.INVALID_ARGUMENT,"Max attempts must be at least 1")})(r),(function(s,a,c){let u=new kt;return s.asyncQueue.enqueueAndForget((async()=>{let l=await VT(s);new hh(s.asyncQueue,l,c,a,u).ju()})),u.promise})(Vs(n),(i=>e(new Th(n,i))),r)}/**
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
 */function Yh(){return new Ps("deleteField")}function Nt(){return new mh("serverTimestamp")}function dy(...n){return new gh("arrayRemove",n)}/**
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
 */(function(e,t=!0){(function(i){di=i})(xr),bn(new bt("firestore",((r,{instanceIdentifier:i,options:s})=>{let a=r.getProvider("app").getImmediate(),c=new Kt(new Bu(r.getProvider("auth-internal")),new zu(a,r.getProvider("app-check-internal")),(function(l,g){if(!Object.prototype.hasOwnProperty.apply(l.options,["projectId"]))throw new te($.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new ea(l.options.projectId,g)})(a,i),a);return s={useFetchStreams:t,...s},c._setSettings(s),c}),"PUBLIC").setMultipleInstances(!0)),xt(Wp,Hp,e),xt(Wp,Hp,"esm2020")})();var py=Kc({projectId:"trnasfer-2982c",authDomain:"trnasfer-2982c.firebaseapp.com",apiKey:"AIzaSyB8Yla5zv0r2i8pVqVVPB7W78feo69i99c",appId:"1:285593725279:web:a89cd45fadb20817416eea"},"transfer-academy"),de=ty(py),Ms=bu(py,{persistence:Ru}),Wt=n=>Ae(de,async e=>(await e.get(n)).data()),Fn=["\uBD80\uD3C9","\uAC15\uB0A8","\uC2E0\uCD0C","\uB178\uC6D0","\uC678\uBD80\uC0DD"],me=(n,e,t)=>ln(de,"academy",n,e,t),Ua=n=>new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Seoul"}).format(n),Pe=()=>Ua(new Date),Ln=n=>new Date((n?.toMillis()??Date.now())+324e5).toISOString().slice(0,19);function Y(n,e){if(!n)throw Error(e)}var Je=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),e=>e.toString(16).padStart(2,"0")).join("");async function nt(n){let e=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(n));return Array.from(new Uint8Array(e),t=>t.toString(16).padStart(2,"0")).join("")}var Ht=Zh.default.norm,Ls=n=>/^\d{4}$/.test(n||"");function ed(n){let e=r=>Ls(r.tail)?Zh.default.entryKey(r.name,r.tail):null,t=new Map;for(let r of n){let i=e(r);i&&t.set(i,(t.get(i)||0)+1)}return n.map(r=>{let i=e(r);return i&&t.get(i)===1?i:r.pin})}function Fs(n,e,t){let r=t?e:n;return new Map(ed(r).map((i,s)=>[r[s].id,i]))}var Ba=n=>"kiosk|"+n,Dt=(n,e)=>nt(n.link?[n.link,n.date,n.code,e].join(":"):n.room+":"+e),ye=null,Me=new Map,Er=n=>n.since||(n.events.find(e=>e.category==="\uC218\uAC15\uBC18")?.day||n.created||"").slice(0,10),fn=(n,e,t,r)=>n.attendance.find(i=>i.date===r&&i.lesson===t&&i.branch===e),qa=(n,e,t,r)=>n.attendance.find(i=>i.date===r&&i.branch===e&&i.lesson!==t&&["\uCD9C\uC11D","\uC9C0\uAC01","\uBCF4\uAC15"].includes(i.state));function td(n,e,t,r){for(let i of n.attendance)i.date!==r||i.branch!==e||i.lesson===t||i.state!=="\uACB0\uC11D"||!i.auto||(i.state="",delete i.auto,Re(n,"\uCD9C\uACB0",r+" "+i.lesson+" \uC790\uB3D9 \uACB0\uC11D \uC9C0\uC6C0 \xB7 \uAC19\uC740 \uB0A0 "+t+" \uCD9C\uC11D"))}var La=n=>Array.isArray(n)?n.map(La):n&&typeof n=="object"?Object.fromEntries(Object.keys(n).sort().map(e=>[e,La(n[e])])):n,nd=(n,e)=>JSON.stringify(La(n))===JSON.stringify(La(e)),dt=(n,e)=>[...Me.values()].filter(t=>t.branch===n&&t.status==="\uB4F1\uB85D"&&(e===void 0||t.classroom===e)),Fa=[];function xe(n){return Y(Fn.includes(n)&&(ye?.branch===n||ye?.branch==="\uBCF8\uBD80"),"\uB2F4\uB2F9 \uBD84\uC6D0\uC744 \uD655\uC778\uD558\uC138\uC694."),n}function It(n){let e=Me.get(n);return Y(e,"\uD559\uC0DD \uBA85\uB2E8\uC744 \uB2E4\uC2DC \uD655\uC778\uD574 \uC8FC\uC138\uC694."),xe(e.branch),e}function Re(n,e,t){n.events.unshift({category:e,note:t,actor:ye.login,day:Ln(),branch:n.branch})}var yi=null,my,fy,Xh=!1,gy=n=>{clearTimeout(fy),fy=setTimeout(my,n)};globalThis.document?.addEventListener?.("pointerdown",n=>{n.button||(yi||=new Promise(e=>{my=()=>{yi=null,e()}}),gy(1e3))},!0);for(let n of["pointerup","pointercancel"])globalThis.document?.addEventListener?.(n,()=>{yi&&gy(0)},!0);var yy=()=>yi||Promise.resolve();function ja(){yi?Xh||(Xh=!0,yi.then(()=>{Xh=!1,ja()})):window.dispatchEvent(new Event("academy-changed"))}function vr(n){if(n.code==="permission-denied")sessionStorage.setItem("academy-issue","\uC811\uADFC \uAD8C\uD55C\uC774 \uBCC0\uACBD\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uB85C\uADF8\uC778\uD574 \uC8FC\uC138\uC694."),Us().then(()=>location.replace("./"));else{let e=document.querySelector("#notice,#feedback");e&&(e.textContent="\uB3D9\uAE30\uD654\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694. "+n.message)}}async function QT(n){await Ae(de,async e=>{let t=(await e.get(n)).data();if(!t?.pending)return;let r=n.parent.parent.id,i=me(r,"students",t.id),s=(await e.get(i)).data(),a=(await e.get(me(r,"lessons",t.lesson))).data();Y(s&&a?.room===t.room,"\uC785\uC2E4\xB7\uC81C\uCD9C \uB0B4\uC5ED\uC758 \uC218\uC5C5\uC744 \uD655\uC778\uD558\uC138\uC694: "+t.name);let c=t.date,u=fn(s,r,t.classroom,c);if(!t.answers.length&&(!u||u.state==="\uACB0\uC11D"||!u.state)){let g={date:c,lesson:t.classroom,branch:r,state:"\uCD9C\uC11D",arrived:Ln(t.arrived)},w=u?.state;u?(delete u.auto,delete u.reason,Object.assign(u,g)):s.attendance.unshift(g),Re(s,"\uCD9C\uC11D",c+" "+t.classroom+(a.link?" \xB7 \uAD50\uC2E4 \uC778\uC99D":" \xB7 \uAC1C\uC778 \uC785\uC2E4\uBC88\uD638")+(w?" \xB7 \uACB0\uC11D\uC5D0\uC11C \uBCC0\uACBD":"")),td(s,r,t.classroom,c)}let l={pending:!1,answers:[]};if(t.answers.length){let g=a.bank&&JSON.parse(a.bank),w=op(t.questions,t.answers,g?{groups:g}:{key:a.key}),b=w.map(D=>D.word),A=Math.round(100*(t.questions.length-b.length)/t.questions.length);t.scores.push(A),g&&A<t.cutoff&&(l.questions=Or(g,t.questions));let k=!!g||A>=t.cutoff;l.review=w.map(D=>({word:D.word,chosen:D.chosen,answer:k?D.answer:null}));let N=Object.fromEntries(w.filter(D=>D.answer).map(D=>[D.word,D.answer]));s.grades.unshift({kind:"\uB370\uC77C\uB9AC",subject:"\uC5B4\uD718",date:c,branch:r,lesson:t.lesson,title:t.classroom+" \uC5B4\uD718 \uB370\uC77C\uB9AC",attempt:t.scores.length,score:A,maximum:100,origin:"\uC790\uB3D9 \uCC44\uC810",submitted:Ln(t.submitted),wrong:b,meanings:N}),Re(s,"\uB370\uC77C\uB9AC",c+" "+t.scores.length+"\uCC28 "+A+"\uC810")}e.set(i,s),e.update(n,{...l,scores:t.scores,canSubmit:!!t.questions.length&&(t.scores.at(-1)??-1)<t.cutoff})})}var _y=[],wy=n=>{_y.push(n)};function JT(n,e){let t=new Map([...Me].filter(([,i])=>i.branch===n)),r=new Set;for(let i of new Set([...e.keys(),...t.keys()])){let s=e.get(i),a=t.get(i);if(["status","classroom","name","tail"].some(c=>(s?.[c]||"")!==(a?.[c]||"")))for(let c of[s,a])c?.status==="\uB4F1\uB85D"&&c.classroom&&r.add(c.classroom)}for(let i of r)for(let s of _y)s(n,i)}async function YT(n){return new Promise((e,t)=>{let r=!1,i=ht(de,"academy",n,"students");Fa.push(Vt(i,{includeMetadataChanges:!0},a=>{if(a.metadata.fromCache||a.metadata.hasPendingWrites)return;let c=new Map([...Me].filter(([,u])=>u.branch===n));for(let u of c.keys())Me.delete(u);for(let u of a.docs)Me.set(u.id,u.data());r&&(ja(),JT(n,c)),r=!0,e()},a=>r?vr(a):t(a)));let s=hn(ht(de,"academy",n,"seats"),dn("pending","==",!0));Fa.push(Vt(s,a=>{for(let c of a.docChanges())c.type!=="removed"&&QT(c.doc.ref).catch(vr)},vr))})}async function Us(){for(;Fa.length;)Fa.pop()();ye=null,Me.clear(),await Su(Ms)}async function Iy({login:n,password:e}){await Us();try{await Au(Ms,n.trim().toLowerCase()+"@transfer-ops.invalid",e)}catch(t){throw Error(t.code==="auth/too-many-requests"?"\uC7A0\uC2DC \uD6C4 \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694.":"\uC544\uC774\uB514\uC640 \uC554\uD638\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.")}}async function vy(){if(await Ms.authStateReady(),!Ms.currentUser)return{staff:null};try{ye=(await wt(ln(de,"academyStaff",Ms.currentUser.uid))).data(),Y(ye?.active,"\uB4F1\uB85D\uB41C \uACC4\uC815\uC744 \uD655\uC778\uD558\uC138\uC694.");let n=ye.branch==="\uBCF8\uBD80"?Fn:[xe(ye.branch)];return await Promise.all(n.map(YT)),{staff:{login:ye.login,branch:ye.branch},branches:n,dailyBranches:[]}}catch{throw await Us(),Error("\uBD84\uC6D0 \uB4F1\uB85D\uACFC \uB124\uD2B8\uC6CC\uD06C \uC5F0\uACB0\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.")}}function Ey(n){return new URL("../daily/",location.href).href+"#"+ye.dailyKey+"&scope="+n}globalThis.DiaryExams=(()=>{let n=c=>c.replace(/\s/g,"").replace(/\(예정\)$/,"").replace("\uB300\uD559\uAD50","\uB300").replace("\uC5EC\uC790\uB300","\uC5EC\uB300").replace("\uD55C\uAD6D\uC678\uAD6D\uC5B4\uB300","\uD55C\uAD6D\uC678\uB300").replace("\uC11C\uC6B8\uACFC\uD559\uAE30\uC220\uB300","\uC11C\uC6B8\uACFC\uAE30\uB300").replace(/한양대(?:\(?에리카\)?|\(?ERICA\)?)/i,"\uD55C\uC591\uB300(ERICA)");function e(c,u){let l=n(c.school),g=n(u.name),w=l.split("(")[0],b=(l.match(/\((.+)\)/)?.[1]||c.campus).replace("\uCEA0\uD37C\uC2A4","").trim();if(w!==g.split("(")[0])return!1;let A=g.match(/\((.+)\)/)?.[1];return w==="\uD55C\uC591\uB300"?A===(/에리카|ERICA|안산/i.test(b)?"ERICA":"\uC11C\uC6B8"):w==="\uC0C1\uBA85\uB300"?!!b&&A===b:w==="\uD64D\uC775\uB300"&&b==="\uC138\uC885"&&u.tags.includes("\uD544\uAE30")&&u.detail.includes("\uC11C\uC6B8\uCEA0\uD37C\uC2A4")||w==="\uAC74\uAD6D\uB300"&&/글로컬|충주/.test(b)||w==="\uC5F0\uC138\uB300"&&/미래|원주/.test(b)?!1:!A||A===b||!b&&["\uC11C\uC6B8","\uC8FD\uC804"].includes(A)}let t=c=>Number(c.slice(0,2))*60+Number(c.slice(3)),r=c=>String(Math.floor(c/60)).padStart(2,"0")+":"+String(c%60).padStart(2,"0"),i=([c,u])=>r(c)+"\u2013"+r(u);function s(c,u){let l=n(c.name),g=u.department,w=c.detail,b=u.field;if(!c.tags.some(U=>["\uD544\uAE30","\uBA74\uC811","\uC2E4\uAE30"].includes(U)))return;if(!c.tags.includes("\uD544\uAE30")){if(/군위탁편입|군위탁 편입학|군위탁 면접 영상|북한이탈주민 전형만/.test(w)||/^(의학과|약학과|간호학과|체육학과|ICT디자인학부|음악학과|디자인학과|건축학부 건축학전공)( 면접|\n|$)/.test(w)&&!g.includes(w.split(/[\n ]/)[0].replace(/학[과부]$/,""))||l==="\uC138\uC885\uB300"&&w==="\uCCB4\uC721\uD559\uACFC"&&!g.includes("\uCCB4\uC721")||l==="\uC0BC\uC721\uB300"&&/^(미술|체육|음악)/.test(w)&&!g.includes(w.slice(0,2))||l==="\uD55C\uC131\uB300"&&/동양화·서양화·한국무용/.test(w)&&!/동양화|서양화|한국무용/.test(g)||l==="\uC911\uC559\uB300"&&/약학부·우선선발/.test(w)&&!g.includes("\uC57D\uD559")||l==="\uC544\uC8FC\uB300"&&/자동차특성화/.test(w)&&!/의학|간호|약학|기계/.test(g)||l==="\uC131\uADE0\uAD00\uB300"&&/학사 컴퓨터교육/.test(w)&&u.track==="\uD559\uC0AC"&&!g.includes("\uCEF4\uD4E8\uD130\uAD50\uC721")||l==="\uB355\uC131\uC5EC\uB300"&&/동·서양화/.test(w)&&!/동양화|서양화|미술/.test(g)||l==="\uACBD\uD76C\uB300"&&/의·약학/.test(w)&&!/의학|약학/.test(g)||l==="\uACBD\uD76C\uB300"&&/예술/.test(w)&&!/예술|음악|디자인|미술/.test(g))return;if(!w.startsWith("ICT\uB514\uC790\uC778\uD559\uBD80"))return null}if(l==="\uAC00\uD1A8\uB9AD\uB300"&&w.includes("\uC2E0\uD559\uACFC")&&/신학과 제외/.test(w)===g.includes("\uC2E0\uD559\uACFC")||l==="\uC138\uC885\uB300"&&w.includes("\uCC3D\uC758\uC18C\uD504\uD2B8")&&/창의소프트학부 제외/.test(w)===g.includes("\uCC3D\uC758\uC18C\uD504\uD2B8")||l==="\uB2E8\uAD6D\uB300(\uC8FD\uC804)"&&/^(인문|자연)/.test(w)&&["\uC778\uBB38","\uC790\uC5F0"].includes(b)&&!w.startsWith(b)&&!/체육교육/.test(g))return;if(/예정|미실시 가능/.test(c.name+w))return null;if(l==="\uC131\uADE0\uAD00\uB300"&&["\uC778\uBB38","\uC790\uC5F0"].includes(b)){let U=w.match(/인문\s*(\d\d:\d\d)\s*·\s*자연\s*(\d\d:\d\d)\s*·\s*각\s*(\d+)분/);if(U){let x=t(U[b==="\uC778\uBB38"?1:2]);return[x,x+Number(U[3])]}}let A=w.split(`
`).filter(U=>!/^.*(?:입실|서류|제출|출력|도착|공지)/.test(U.split(/\d\d:\d\d/)[0])&&!/도착 마감|제출 시작|수험표 출력/.test(U));if(l==="\uC11C\uAC15\uB300"&&A.some(U=>U.includes("\uD559\uC0AC")))A=A.filter(U=>U.includes(b)&&U.includes(u.track));else if(A.some(U=>U.startsWith("\uC778\uBB38"))&&A.some(U=>U.startsWith("\uC790\uC5F0"))){let U=l==="\uD55C\uC591\uB300(\uC11C\uC6B8)"&&/간호.*야/.test(g)?"\uC778\uBB38":b;A=A.filter(x=>x.startsWith(U))}let k=A.flatMap(U=>[...U.matchAll(/([01]\d:\d\d|2[0-3]:\d\d)\s*[~–-]\s*([01]\d:\d\d|2[0-3]:\d\d)/g)]);if(k.length!==1||/이내|선택|약학전공 제외/.test(w))return null;let[,N,D]=k[0];return t(N)<t(D)?[t(N),t(D)]:null}function a(c,u){let l=u.map(k=>{let[N,D,U,x,M]=k.split("|");return{school:N,campus:D,department:U,field:x,track:M}}),g=new Set,w=[],b=new Map,A=new Map;for(let k of c){let N=l.filter(M=>e(M,k));if(!N.length)continue;let D=[];for(let M of N){g.add(M);let O=s(k,M);O!==void 0&&D.push({range:O,row:M})}if(k.tags.some(M=>["\uD544\uAE30","\uC2E4\uAE30","\uBA74\uC811"].includes(M))&&!D.length&&k.tags.every(M=>["\uD544\uAE30","\uC2E4\uAE30","\uBA74\uC811"].includes(M)))continue;let x={...k,applications:N,tests:D};w.push(x),D.length&&(b.has(k.date)||b.set(k.date,[]),b.get(k.date).push(x))}for(let[k,N]of b){let D=0,U=new Set,x=new Set;for(let[M,O]of N.entries())for(let F of N.slice(M+1))if(O.name!==F.name){U.add(O.name),U.add(F.name);for(let I of O.tests)for(let f of F.tests){let d=I.range,p=f.range,y=2;if(d&&p){let _=Math.max(d[0],p[0]),v=Math.min(d[1],p[1]);y=_<v?3:1,y===3&&x.add(O.name+" \xB7 "+F.name+" "+i([_,v]))}D=Math.max(D,y);for(let _ of[O,F])_.level=Math.max(_.level||0,y)}}D&&A.set(k,{level:D,names:[...U],overlaps:[...x]})}return{items:w,warnings:A,missing:l.filter(k=>!g.has(k)),rows:l}}return{plan:a,span:i}})();var _i="2027",za={directory:"diaryDirectory"+_i,shares:"diaryShares"+_i,views:"diaryViews"+_i},Ty=()=>new Date(_i+"-04-01T00:00:00Z");var by=new TextEncoder,XT=n=>Array.from(new Uint8Array(n),e=>e.toString(16).padStart(2,"0")).join(""),Ay=async n=>XT(await crypto.subtle.digest("SHA-256",by.encode(n)));async function Sy(n){let{choices:e,token:t,calendar:r}=n,{events:i,basis:s}=JSON.parse(r),{items:a,warnings:c,missing:u}=globalThis.DiaryExams.plan(i,e),l=a.map(({date:D,name:U,tags:x,detail:M,tests:O,level:F})=>({date:D,name:U,tags:x,detail:M,level:F,times:[...new Set(O.filter(I=>I.range).map(I=>globalThis.DiaryExams.span(I.range)))]})),g=by.encode(JSON.stringify({events:l,warnings:[...c],basis:s,missing:[...new Set(u.map(D=>D.school))]})),w=crypto.getRandomValues(new Uint8Array(12)),b=await crypto.subtle.importKey("raw",Uint8Array.from(t.match(/../g),D=>parseInt(D,16)),"AES-GCM",!1,["encrypt"]),A=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:w},b,g)),k=new Uint8Array(12+A.length);k.set(w),k.set(A,12);let N="";for(let D=0;D<k.length;D+=8192)N+=String.fromCharCode(...k.subarray(D,D+8192));return{body:btoa(N),until:Ty()}}var $a;function Ry(){return Y(ye,"\uBD84\uC6D0 \uB85C\uADF8\uC778 \uD6C4 \uC774\uC6A9\uD574 \uC8FC\uC138\uC694."),$a||($a=Promise.all((ye.branch==="\uBCF8\uBD80"?["\uAC15\uB0A8","\uBD80\uD3C9","\uC2E0\uCD0C","\uB178\uC6D0","\uC678\uBD80\uC0DD","\uC2DC\uC5F0"]:[ye.branch,"\uC2DC\uC5F0"]).map(async n=>{let e=await wt(ln(de,za.directory,n));return Y(e.exists(),"\uC9C0\uC6D0 \uBA85\uB2E8\uC774 \uC544\uC9C1 \uC900\uBE44\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4."),Object.entries(e.data().members).map(([t,r])=>({id:t,...r,branch:n}))})).then(n=>n.flat().sort((e,t)=>e.name.localeCompare(t.name,"ko"))).catch(n=>{throw $a=null,n})),$a}var rd=n=>hn(ht(de,"cycles",_i,"students",n,"applications"),dn("confirmed","==",!0)),id=n=>[...new Set(n.docs.map(e=>{let t=e.data();return[t.school,t.campus,t.department,t.field,t.track].join("|")}))];function ZT(n,e,t){return Y(ye&&/^[a-f0-9]{64}$/.test(n),"\uD559\uC0DD\uC744 \uB2E4\uC2DC \uC120\uD0DD\uD574 \uC8FC\uC138\uC694."),Vt(rd(n),{includeMetadataChanges:!0},r=>{!r.metadata.hasPendingWrites&&!r.metadata.fromCache&&e(id(r))},t)}async function e0(n,e){Y(ye&&n.every(r=>/^[a-f0-9]{64}$/.test(r)),"\uD559\uC0DD\uC744 \uB2E4\uC2DC \uC120\uD0DD\uD574 \uC8FC\uC138\uC694.");let t={};for(let r=0;r<n.length;r+=10)await Promise.all(n.slice(r,r+10).map(async i=>{t[i]=id(await Ct(rd(i)))})),e?.(Math.min(r+10,n.length),n.length);return t}async function t0(n,e,t){Y((await Ry()).some(s=>s.id===n),"\uB2F4\uB2F9 \uD559\uC0DD\uC744 \uD655\uC778\uD558\uC138\uC694.");let r=ln(de,za.shares,n),i=async s=>ln(de,za.views,await Ay(s));return Ae(de,async s=>{let a=(await s.get(r)).data();if(e==="revoke"){a&&(s.delete(await i(a.token)),s.delete(r));return}let c=id(await Ct(rd(n)));Y(c.length,"\uC9C0\uC6D0 \uD655\uC815 \uD6C4 \uBC1C\uAE09\uD558\uC138\uC694.");let u=a?.token||Je(32),l={token:u,choices:c,calendar:JSON.stringify(t)};return s.set(r,l),s.set(await i(u),await Sy(l)),new URL("../schedule/#"+u,location.href).href})}var Ga={roster:Ry,watch:ZT,share:t0,choices:e0};var V_=Jn($i());var Xy=Jn(Ny());var ad=3e4,cd=12e4,Wa=new Map;function n0(n,e,t){let r=Wa.get(n);(!r||r.nonce!==e)&&Wa.set(n,{nonce:e,fresh:t,at:Date.now()})}var Tr=n=>me(n,"kiosk","config"),Un=(n,e)=>me(n,"kiosk",e),sd=(n,e)=>me(n,"kiosk","pair-"+e),Ii=n=>/^[0-9a-f]{32}$/.test(n||""),od=()=>({date:"",code:"",nonce:Je(8),prev:"",prev2:""});function r0(n){let e;do e=String(1e5+parseInt(Je(4),16)%9e5);while(e===n);return e}var wi=new Map;async function Bn(n,{fresh:e=!1}={}){xe(n);let t=wi.get(n);if(!e&&t&&Date.now()-t.at<6e4)return t.value;let r;try{r=(await wt(Tr(n))).data()||{enabled:!1}}catch(i){if(i.code!=="permission-denied")throw i;r={enabled:!1,unavailable:!0}}return wi.set(n,{value:r,at:Date.now()}),r}async function xy(n){let e=await Bn(n);return e.unavailable?{enabled:!1,unavailable:!0}:{enabled:!!e.enabled}}async function Oy(n,e){xe(n),Y(ye.branch===n,"\uC18C\uC18D \uBD84\uC6D0\uC5D0\uC11C \uC124\uC815\uD558\uC138\uC694.");let t=await Ae(de,async r=>{let i=(await r.get(Tr(n))).data()||{},s=Ii(i.tablet)?i.tablet:Je(16);s!==i.tablet&&r.set(Un(n,s),{...od(),rotated:Nt()});let a={enabled:!!e,tablet:s,by:ye.login,at:Ne.now()};return r.set(Tr(n),a),a});return wi.set(n,{value:t,at:Date.now()}),{enabled:t.enabled}}async function Vy(n){return(await Bn(n,{fresh:!0})).enabled?Ae(de,async e=>{let t=(await e.get(Tr(n))).data()||{};if(!t.enabled)return null;let r=!Ii(t.tablet),i=r?Je(16):t.tablet,s=Un(n,i),a=r?null:(await e.get(s)).data();if(a?.date===Pe()&&a.code)return a.code;let c=r0(a?.code);return e.set(s,{date:Pe(),code:c,nonce:Je(8),prev:"",prev2:"",rotated:Nt()}),r&&(e.set(Tr(n),{...t,tablet:i}),wi.delete(n)),c}):null}async function My(n,{renew:e=!1}={}){xe(n),Y(ye.branch===n,"\uC18C\uC18D \uBD84\uC6D0 \uACC4\uC815\uC73C\uB85C \uC5F0\uACB0\uD558\uC138\uC694.");let t=await Ae(de,async i=>{let s=(await i.get(Tr(n))).data();Y(s?.enabled,"\uBA3C\uC800 \uC785\uAD6C \uD0DC\uBE14\uB9BF \uC0AC\uC6A9\uC744 \uCF1C\uC138\uC694.");let a=Ii(s.tablet),c=a?(await i.get(Un(n,s.tablet))).data():null;if(a&&!e)return c||i.set(Un(n,s.tablet),{...od(),rotated:Nt()}),s.tablet;let u=Je(16);return i.set(Un(n,u),{...c||od(),rotated:Nt()}),i.set(Tr(n),{...s,tablet:u,by:ye.login,at:Ne.now()}),c&&i.delete(Un(n,s.tablet)),u});wi.delete(n);let r=Je(16);return await uy(sd(n,r),{tablet:t,created:Nt()}),i0(n,r).catch(()=>{}),{token:r,ms:cd}}async function i0(n,e){let t=(await Ct(ht(de,"academy",n,"kiosk"))).docs,r=Date.now()-6e5;await Promise.all(t.filter(i=>i.id.startsWith("pair-")&&i.id!=="pair-"+e&&(i.data().created?.toMillis?.()??0)<r).map(i=>Jh(i.ref)))}async function Ly(n,e){Y(Fn.includes(n)&&/^[0-9a-f]{32}$/.test(e||""),"\uC5F0\uACB0 QR\uC744 \uB2E4\uC2DC \uC2A4\uCE94\uD558\uC138\uC694.");let t;try{t=(await wt(sd(n,e))).data()}catch(r){throw r.code==="permission-denied"?Error("\uC5F0\uACB0 QR \uC2DC\uAC04\uC774 \uC9C0\uB0AC\uAC70\uB098 \uC774\uBBF8 \uC0AC\uC6A9\uD55C QR\uC785\uB2C8\uB2E4. \uAD50\uC9C1\uC6D0 \uD654\uBA74\uC5D0\uC11C \uC0C8 \uC5F0\uACB0 QR\uC744 \uB744\uC6CC \uB2E4\uC2DC \uC2A4\uCE94\uD558\uC138\uC694."):r}return Y(Ii(t?.tablet),"\uC5F0\uACB0 QR\uC744 \uB2E4\uC2DC \uC2A4\uCE94\uD558\uC138\uC694."),await Jh(sd(n,e)).catch(()=>{}),t.tablet}function Fy(n,e,t=vr,r=null){r||Y(ye&&(ye.branch===n||ye.branch==="\uBCF8\uBD80"),"\uB2F4\uB2F9 \uBD84\uC6D0\uC744 \uD655\uC778\uD558\uC138\uC694.");let i=null,s="",a,c="",u=!1,l=()=>{let A=Pe(),k=a===null?{date:A,missing:!0}:a?.date===A&&a.code?{date:A,code:a.code,nonce:a.nonce}:{date:A},N=[k.date,k.code,k.nonce,k.missing].join("|");N!==c&&(c=N,e(k))},g=A=>{if(u||A===s)return;i?.(),s=A,a=void 0;let k=!0;i=Vt(Un(n,A),{includeMetadataChanges:!0},N=>{N.metadata.fromCache||(a=N.data()||null,a?.nonce&&n0(n,a.nonce,!k),k=!1,l(),!a&&!r&&(wi.delete(n),w()))},N=>{i=null,s="",t(N)})},w=async()=>{if(r)return g(r);try{let A=await Bn(n);Ii(A.tablet)&&g(A.tablet)}catch(A){t(A)}};w();let b=setInterval(()=>{l(),r||w()},6e4);return()=>{u=!0,i?.(),clearInterval(b)}}var Ka=new Map;async function Uy(n,e=null){let t=n+"|"+(e||""),r=Ka.get(t);if(r&&Date.now()-r.at<2e4)return;let i={at:Date.now()};Ka.set(t,i);try{if(e)return void await Dy(n,e);xe(n);for(let s of[!1,!0]){let a=(await Bn(n,{fresh:s})).tablet;if(!Ii(a)||await Dy(n,a)!=="missing")return}}finally{Ka.get(t)===i&&Ka.delete(t)}}async function Dy(n,e){let t=Un(n,e),r=null,i=!1;try{await Ae(de,async s=>{r=null,i=!1;let a=(await s.get(t)).data();if(!a){i=!0;return}if(a.date!==Pe())return;let c=Wa.get(n);c&&c.fresh&&c.nonce===a.nonce&&Date.now()-c.at<ad-5e3||(r=Je(8),s.update(t,{nonce:r,prev:a.nonce,prev2:a.prev||"",rotated:Nt()}))})}catch(s){if(s.code!=="permission-denied")throw s;return await wt(t),"raced"}return r&&Wa.set(n,{nonce:r,fresh:!0,at:Date.now()}),i?"missing":r?"rotated":"skipped"}var o0=14,By=async(n,e,t)=>me(n,"lessons",await nt(e+"|"+t)),br=(n,e)=>e.kiosk?{...e,link:Ba(n)}:e,Qt=n=>!!(n?.bank||n?.key?.length);async function qy(n,e,t){for(let r=0;r<n.length;r+=e)await t(n.slice(r,r+e))}var Bs=null;async function ld(n){let e=me(xe(n),"plans","clock"),t=()=>Ua(new Date(Bs.ms+performance.now()-Bs.at));return Bs&&performance.now()-Bs.at<6e5&&t()===Pe()||(await Ae(de,async r=>{r.set(e,{at:Nt()})}),Bs={ms:(await Wt(e)).at.toMillis(),at:performance.now()}),t()}async function qn(n){let e=await ld(n);Y(e===Pe(),"\uC774 PC\uC758 \uB0A0\uC9DC("+Pe()+")\uAC00 \uC2E4\uC81C \uB0A0\uC9DC("+e+")\uC640 \uB2E4\uB985\uB2C8\uB2E4. PC \uC2DC\uACC4\uB97C \uB9DE\uCD98 \uB4A4 \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694.")}var a0=["questions","scores","arrived","submitted","review"],c0=n=>Object.fromEntries(a0.filter(e=>n[e]!==void 0).map(e=>[e,n[e]]));function u0(n,e,t){let r=fn(n,n.branch,e.classroom,e.date),i=r?.arrived&&["\uCD9C\uC11D","\uC9C0\uAC01","\uBCF4\uAC15"].includes(r.state),s=n.grades.filter(a=>a.lesson===t&&a.origin==="\uC790\uB3D9 \uCC44\uC810").sort((a,c)=>a.attempt-c.attempt).map(a=>a.score);return i||s.length?{scores:s,arrived:i?Ne.fromMillis(Date.parse(r.arrived+"+09:00")):null}:null}function hd(n,e,t,{mine:r,old:i,groups:s=[],previous:a=[]}={}){let c=r?.id===n.id?r:null,u={...i?.kept||{},...c?.kept||{}};c&&c.lesson!==t&&(u[c.lesson]=c0(c));let l=c?.lesson===t?c:u[t]||i||u0(n,e,t);delete u[t];let g=l?.scores||[],w=e.key?.length?e.questions:l?.questions?.length?l.questions:Or(s,a);return{id:n.id,name:n.name,room:e.room,classroom:e.classroom,date:e.date,lesson:t,cutoff:e.cutoff,link:e.link||"",questions:w,scores:g,arrived:l?.arrived||null,submitted:l?.submitted||null,pending:!1,answers:[],...l?.review?{review:l.review}:{},...Object.keys(u).length?{kept:u}:{},canSubmit:!!w.length&&(g.at(-1)??-1)<e.cutoff}}var Ha=(n,e)=>!!n&&n.id!==e.id&&!!n.room,Qa=n=>n+" \uD559\uC0DD\uC758 \uC785\uC2E4\xB7\uB2F5\uC548\uC744 \uCC98\uB9AC\uD558\uB294 \uC911\uC785\uB2C8\uB2E4. \uC7A0\uC2DC \uB4A4 \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694.";async function qs(n,e){let t=new Map;for(let i of e){let s=i.branch+"|"+i.classroom;i.classroom&&!t.has(s)&&t.set(s,{ref:await By(i.branch,i.classroom,Pe())})}await Promise.all([...t.values()].map(async i=>{i.data=(await n.get(i.ref)).data()}));let r=(await Promise.all(e.map(async i=>{let s=t.get(i.branch+"|"+i.classroom);if(!s?.data)return null;let a=s.data.seatIds?s.data.seatIds[i.id]:await Dt(br(i.branch,s.data),i.pin);if(!a)return null;let c=me(i.branch,"seats",a),u=(await n.get(c)).data();return!u||u.id!==i.id||u.lesson!==s.ref.id?null:(Y(!u.pending,Qa(i.name)),s.data.opened?{l:s,ref:c,id:i.id}:null)}))).filter(Boolean);return()=>{for(let{l:i,ref:s,id:a}of r)n.update(s,{room:"",canSubmit:!1}),i.data.seatIds&&n.update(i.ref,{["seatIds."+a]:Yh(),byName:dy(a)})}}function jy(n,e,t,r){let i=[...r.values()].filter(a=>a?.branch===n&&a.status==="\uB4F1\uB85D"),s=i.filter(a=>a.classroom===e);return{students:s,creds:Fs(s,i,t.kiosk)}}async function Ja(n,e,t,r=Me){let{students:i,creds:s}=jy(n,e,t,r),a=br(n,t),c=new Set(i.map(l=>l.id));return[...(await Promise.all(i.map(async l=>t.seatIds[l.id]===await Dt(a,s.get(l.id))?null:l.id))).filter(Boolean),...Object.keys(t.seatIds).filter(l=>!c.has(l))]}async function jn(n,e,t=[],r=!1){let i=new Map([...Me].concat(t.map(l=>[l.id,l]))),s=await By(xe(n),e,Pe()),a={added:[],changed:[]},c=await Wt(s);if(!c?.opened||!c.seatIds)return a;let u=new Set(await Ja(n,e,c,i));if(r){let l=await Ct(hn(ht(de,"academy",n,"seats"),dn("lesson","==",s.id))).catch(w=>{if(w.code!=="unavailable")throw w;return null}),g=new Map(l?.docs.map(w=>[w.id,w.data()]));if(l)for(let[w,b]of Object.entries(c.seatIds)){let A=g.get(b);(A?.id!==w||A.room!==c.room)&&u.add(w)}}return u.size?Ae(de,async l=>{let g=(await l.get(s)).data(),w=[],b=[];if(!g?.opened||!g.seatIds)return{added:w,changed:b};let A=new Map(i);for(let d of await Promise.all([...u].map(p=>l.get(me(n,"students",p)))))A.set(d.id,d.data());let{students:k,creds:N}=jy(n,e,g,A),D=new Set(k.map(d=>d.id)),U=br(n,g),x=async d=>(await l.get(me(n,"seats",d))).data(),M=(await Promise.all([...u].map(async d=>{let p=A.get(d),y=g.seatIds[d],_=y&&await x(y),v=_?.id===d&&_.lesson===s.id?_:null,E=!!v&&v.room===g.room;if(!D.has(d))return y&&!v?.pending?{leave:d,shut:E?y:""}:null;if(E&&(v.arrived||v.pending))return{p,keep:y,old:v};let W=N.get(d),j=await Dt(U,W);if(y===j&&E)return null;let X=y===j?_:await x(j);if(Ha(X,p)&&W!==p.pin){if(W=p.pin,j=await Dt(U,W),y===j&&E)return null;X=y===j?_:await x(j)}return Y(!Ha(X,p),p.name+" \uD559\uC0DD\uC758 \uC624\uB298 \uC790\uB9AC\uB97C \uB9CC\uB4E4\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uCD9C\uC11D\uBD80\uC5D0\uC11C \uC218\uC5C5\uC744 \uB9C8\uAC10\uD558\uACE0 \uB2E4\uC2DC \uC5EC\uC138\uC694."),Y(!v?.pending&&!(X?.id===d&&X.pending),Qa(p.name)),{p,have:y,want:j,old:v,mine:X,byName:W.startsWith("n:")}}))).filter(Boolean),O={},F=g.bank?JSON.parse(g.bank):[],I=new Set(g.byName||[]),f=[];for(let{leave:d,shut:p,p:y,keep:_,have:v,want:E,old:W,mine:j,byName:X}of M){if(d){O["seatIds."+d]=Yh(),I.delete(d),p&&l.update(me(n,"seats",p),{room:"",canSubmit:!1});continue}if(_){W.name!==y.name&&l.update(me(n,"seats",_),{name:y.name});continue}let z=hd(y,g,s.id,{mine:j,old:W,groups:F,previous:f});f=z.questions,l.set(me(n,"seats",E),z),W&&v!==E&&l.update(me(n,"seats",v),{room:"",canSubmit:!1}),O["seatIds."+y.id]=E,(v?b:w).push(y.name),X?I.add(y.id):I.delete(y.id)}return Object.keys(O).length&&l.update(s,{...O,byName:[...I]}),{added:w,changed:b}}):a}async function Ar(n,e,t=[],r=[]){let i={added:[],changed:[],failed:[]},s=new Set(e);for(let a of new Set([...s,...r]))if(a)try{let c=await jn(n,a,t,s.has(a));s.has(a)&&(i.added.push(...c.added),i.changed.push(...c.changed))}catch(c){s.has(a)&&i.failed.push(a+" \xB7 "+c.message)}return i}var ud=new Map;wy((n,e)=>{if(ye?.branch===n){let t=n+"|"+e;clearTimeout(ud.get(t)),ud.set(t,setTimeout(()=>{ud.delete(t),jn(n,e).catch(()=>{})},1500+Math.random()*1e3))}});async function zy(n){let e=await Ct(hn(ht(de,"academy",xe(n),"lessons"),dn("date","==",Pe())));for(let t of e.docs){let r=t.data();r.opened&&r.seatIds&&(await Ja(n,r.classroom,r)).length&&await jn(n,r.classroom).catch(()=>{})}}var l0=(n,e,t,r)=>n.classroom===e?Er(n)<t||!r&&Er(n)===t:!!n.past?.some(i=>i.classroom===e&&i.since<t&&t<i.on);function $y(n,e,{classroom:t,date:r},i){let s=me(n,"students",e);return Ae(de,async a=>{let c=(await a.get(s)).data();if(c?.status!=="\uB4F1\uB85D"||!l0(c,t,r,i)||qa(c,n,t,r))return null;let u=fn(c,n,t,r);return(i?u:u?.state)?null:(u?u.state="\uACB0\uC11D":c.attendance.unshift({date:r,lesson:t,branch:n,state:"\uACB0\uC11D",...i?{auto:!0}:{}}),Re(c,"\uACB0\uC11D",r+" "+t+(i?" \xB7 \uBBF8\uC785\uC2E4 \uC790\uB3D9 \uAE30\uB85D":" \xB7 \uCD9C\uACB0 \uC5C6\uB294 \uD559\uC0DD \uC77C\uAD04 \uAE30\uB85D")),a.set(s,c),c)}).then(a=>a?(Me.set(a.id,a),a.name):null)}async function Gy(n,e){let t=me(n,"lessons",e),r=await Wt(t),i=Object.keys(r?.seatIds||{}),s={absent:[],waiting:0};if(!r||r.opened)return s;if(i.length){let a=new Map((await Ct(hn(ht(de,"academy",n,"seats"),dn("lesson","==",e)))).docs.map(l=>[l.id,l.data()])),c=i.filter(l=>a.get(r.seatIds[l])?.arrived),u=i.filter(l=>!c.includes(l));c.length&&u.length&&(Qt(r)||c.length>=3&&c.length*2>=i.length?await qy(u,5,async l=>{s.absent.push(...(await Promise.all(l.map(g=>$y(n,g,r,!0)))).filter(Boolean))}):s.waiting=u.length)}return r.tally&&await Ae(de,async a=>{let c=(await a.get(t)).data();c?.room===r.room&&!c.opened&&a.update(t,{tally:!1})}),s}async function Ky(n,e,t){return Gy(xe(n),await nt(e+"|"+t))}async function Wy(n){await qn(xe(n));let e=ht(de,"academy",n,"lessons"),t=new Map;for(let s of["opened","tally"])for(let a of(await Ct(hn(e,dn(s,"==",!0)))).docs)a.data().date<Pe()&&t.set(a.id,a);let r=Ua(new Date(Date.now()-o0*864e5)),i=[];for(let s of[...t.values()].sort((a,c)=>a.data().date.localeCompare(c.data().date))){let{date:a,classroom:c,room:u}=s.data();await Ae(de,async g=>{let w=(await g.get(s.ref)).data();w?.opened&&w.room===u?g.update(s.ref,{opened:!1,tally:!!w.seatIds&&a>=r}):w?.tally&&a<r&&g.update(s.ref,{tally:!1})});let l=a>=r?await Gy(n,s.id):{absent:[]};l.absent.length&&i.push({date:a,classroom:c,names:l.absent})}return i}async function Hy({branch:n,classroom:e,date:t}){xe(n),Y(e&&/^20\d\d-\d\d-\d\d$/.test(t)&&t<=Pe(),"\uC218\uAC15\uBC18\uACFC \uB0A0\uC9DC\uB97C \uD655\uC778\uD558\uC138\uC694.");let r=[];return await qy(dt(n,e),5,async i=>{r.push(...(await Promise.all(i.map(s=>fn(s,n,e,t)?.state?null:$y(n,s.id,{date:t,classroom:e},!1)))).filter(Boolean))}),{absent:r,waiting:0}}var Mt="",Qy=null,dd=null,pn=null,js=null,fd=null,pd=[];function Zy(n){let e=(0,Xy.default)(0,"M");return e.addData(n),e.make(),e.createDataURL(5,20)}var gd=n=>n.book+" \xB7 "+n.unit+" "+n.start+"~"+n.end;async function Jy(n,e,t,r){let i=!!r,s=i?!!r.kiosk:(await Bn(n)).enabled,a=Fs(e,t,s),c=i&&Array.isArray(r.byName)?new Set(r.byName):null;return u=>{let l=!!a.get(u.id)?.startsWith("n:"),g=Ls(u.tail);return{entry:(c?c.has(u.id):l)?"name":"pin",tail:g,dup:g&&!l}}}function h0(n){let e;do e=String(1e5+parseInt(Je(4),16)%9e5);while(e===n);return e}function md(n,e){Y(n?.format==="eduwill.daily.v1"&&n.groups.includes(e)&&Array.isArray(n.tests),"\uB370\uC77C\uB9AC \uCD9C\uC81C \uD30C\uC77C\uC744 \uD655\uC778\uD558\uC138\uC694.");let t=n.tests.filter(r=>r.group===e);return Y(t.length&&t.every(r=>r.day>=n.first&&r.day<=n.last&&r.words.length>0&&r.words.length<=30&&r.words.every(i=>i.length===2&&i.every(s=>typeof s=="string"&&s.trim()))),"\uC2DC\uD5D8\uC9C0\uC758 \uBC18\uACFC \uBB38\uD56D\uC744 \uD655\uC778\uD558\uC138\uC694."),t}function d0(n,e){if(Mt===n.path)return dd.promise;Qy?.(),dd?.resolve(),Mt=n.path,pd=[],js=null,pn=null,fd=null;let t=[],r=dd={},i=2;return r.promise=new Promise((s,a)=>{r.resolve=s;let c=(u,l)=>{let g=!1;t.push(Vt(u,{includeMetadataChanges:!0},w=>{w.metadata.fromCache||w.metadata.hasPendingWrites||Mt!==n.path||(l(w.data()),g?ja():(g=!0,--i||s()))},w=>{g?vr(w):(Mt===n.path&&(Mt=""),a(w))}))};c(n,u=>pn=u),c(e,u=>js=u?JSON.parse(u.tests):null)}),Qy=()=>t.forEach(s=>s()),r.promise}async function Ya(n,e){let t=Date.now()+2e3;for(;Mt===n.path&&!e(pn)&&Date.now()<t;)await new Promise(i=>setTimeout(i,50));if(Mt!==n.path||e(pn))return;let r=await Wt(n);Mt===n.path&&!e(pn)&&(pn=r)}var Yy=new Map;async function f0(n,e,t,r){let i=Yy.get(t)||{at:0,deep:0,ids:""},s=Date.now(),a=(await Ja(n,e,r)).sort().join(),c=s-i.deep>3e5;!c&&(!a||s-i.at<(a===i.ids?3e5:1e4))||(Yy.set(t,{at:s,deep:c?s:i.deep,ids:a}),setTimeout(()=>jn(n,e,[],c).catch(()=>{}),3e3))}var Xa=async(n,e,t)=>me(n,"lessons",await nt(e+"|"+t)),e_=async(n,e)=>(await nt("class-v2|"+n+"|"+e)).slice(0,40),t_=n=>Y(Number.isInteger(n)&&n>=1&&n<=100,"\uD1B5\uACFC \uAE30\uC900\uC744 \uD655\uC778\uD558\uC138\uC694."),Za="\uB2E4\uB978 PC\uC5D0\uC11C \uC218\uC5C5 \uC0C1\uD0DC\uAC00 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4.";async function n_({branch:n,classroom:e,date:t,sections:r,fixed:i,batch:s,cutoff:a}){await qn(n);let c=await Xa(n,e,t),u=Je(20),l=await Wt(c);Y(dt(n,e).length,"\uB4F1\uB85D\uC0DD\uACFC \uC218\uC5C5\uC744 \uD655\uC778\uD558\uC138\uC694.");let g=await Vy(n),w=await e_(n,e),b=Qt(l)?[]:await Qc(r,i?null:s,ye.dailyKey);return await Ae(de,async A=>{let k=(await A.get(c)).data();if(k?.room===u&&k.opened)return;Y(!k?.opened,Za);let N={opened:!0,tally:!0,until:Ne.fromMillis(new Date(t+"T00:00:00+09:00").getTime()+864e5),classroom:e,date:t,room:u,cutoff:Qt(k)?k.cutoff:a,ranges:Qt(k)?k.ranges:r.map(gd),link:w,code:g||h0(k?.code)};t_(N.cutoff),g&&(N.kiosk=!0),k?.key?.length?Object.assign(N,{questions:k.questions,key:k.key}):(k?.bank||b.length)&&(N.bank=k?.bank||JSON.stringify(b));let D=dt(n,e),U=br(n,N),x=Fs(D,dt(n),N.kiosk),M=async p=>(await A.get(me(n,"seats",p))).data(),O=(await Promise.all(D.map(async p=>{let y=x.get(p.id),_=await Dt(U,y),v=k&&(k.seatIds?k.seatIds[p.id]:await Dt(br(n,k),p.pin)),E=v?await M(v):null,W=v===_?E:N.kiosk?await M(_):null;if(Ha(W,p)&&y!==p.pin&&(y=p.pin,_=await Dt(U,y),W=await M(_)),Y(!E?.pending&&!(W?.id===p.id&&W.pending),Qa(p.name)),W?.id===p.id&&W.lesson!==c.id){let j=(await A.get(me(n,"students",p.id))).data();if(j?.status!=="\uB4F1\uB85D"||j.classroom!==e)return null}return{p,cred:y,want:_,mine:W,old:E?.lesson===c.id?E:null}}))).filter(Boolean);Y(O.length,"\uB4F1\uB85D\uC0DD\uACFC \uC218\uC5C5\uC744 \uD655\uC778\uD558\uC138\uC694.");let F=N.bank?JSON.parse(N.bank):[],I={},f=[],d=[];for(let{p,cred:y,want:_,mine:v,old:E}of O){let W=hd(p,N,c.id,{mine:v,old:E,groups:F,previous:d});d=W.questions,I[p.id]=_,y.startsWith("n:")&&f.push(p.id),A.set(me(n,"seats",_),W)}A.set(c,{...N,seatIds:I,byName:f})}),await jn(n,e).catch(()=>{}),u}async function p0({branch:n,classroom:e,date:t,room:r,sections:i,fixed:s,batch:a,cutoff:c}){t_(c);let u=await Xa(n,e,t),l=await Qc(i,s?null:a,ye.dailyKey),g=JSON.stringify(l);Y(l.length,"\uC2DC\uD5D8\uC9C0 \uC5F0\uACB0 \uC0C1\uD0DC\uB97C \uD655\uC778\uD558\uC138\uC694."),await Ae(de,async w=>{let b=(await w.get(u)).data();if(b?.room===r&&b.opened&&b.bank===g&&b.cutoff===c)return;Y(b?.opened&&b.room===r&&!Qt(b),Za);let A=b.seatIds||Object.fromEntries(await Promise.all(dt(n,e).map(async D=>[D.id,await Dt(br(n,b),D.pin)]))),k=await Promise.all(Object.entries(A).map(async([D,U])=>{let x=me(n,"seats",U);return{id:D,at:x,seat:(await w.get(x)).data()}})),N=[];for(let{id:D,at:U,seat:x}of k){if(x?.id!==D||x.lesson!==u.id)continue;let M=Or(l,N);N=M,w.update(U,{questions:M,cutoff:c,canSubmit:!!M.length&&(x.scores.at(-1)??-1)<c})}w.update(u,{bank:g,cutoff:c,ranges:i.map(gd),...b.seatIds?{}:{seatIds:A,byName:[]}})}),await jn(n,e).catch(()=>{})}async function m0({branch:n,classroom:e,date:t,room:r}){let i=await Xa(n,e,t);await Ae(de,async s=>{let a=(await s.get(i)).data();a?.room===r&&!a.opened||(Y(a?.opened&&a.room===r,Za),s.update(i,{opened:!1,tally:!!a.seatIds}))})}async function r_({branch:n,classroom:e,plan:t,batch:r}){xe(n);let i=Pe(),s=await Xa(n,e,i),a=async()=>{let g=await Wt(s);return g?.opened&&await jn(n,e).catch(()=>{}),g?{skipped:!0,manual:!!g.opened&&!g.kiosk}:null},c=await a();if(c)return c;let u=await Wt(me(n,"plans",s.id)),l=[];try{t?.branch===n&&(l=md(t,e).filter(g=>g.day===i))}catch{}try{await n_({branch:n,classroom:e,date:i,sections:u?JSON.parse(u.tests):l,fixed:!!u,batch:r,cutoff:80})}catch(g){let w=g.message===Za&&await a();if(w)return w;throw g}return{opened:!0}}async function yd(n,e){let{classroom:t,date:r}=e,i=xe(e.branch),s=dt(i);if(n==="rooms")return[...new Set(s.map(A=>A.classroom))].sort();let a=s.filter(A=>A.classroom===t);Y(t&&r,"\uC218\uAC15\uBC18\uACFC \uB0A0\uC9DC\uB97C \uC120\uD0DD\uD558\uC138\uC694.");let c=await nt(t+"|"+r),u=me(i,"lessons",c),l=me(i,"plans",c);if(n==="sync"){Y(e.group===t&&e.plan.branch===i,"\uBD84\uC6D0\uACFC \uBC18\uC774 \uC77C\uCE58\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.");let A=md(e.plan,t);return Mt!==u.path?{state:"current"}:(pd=A.filter(k=>k.day===r),fd=e.batch,{state:js?"manual":"linked"})}if(n==="plan"){let A=md(e.plan,e.group),k=[...new Set(A.map(D=>D.day))];Y(k.length<=200,"\uD55C \uB2EC \uBD84\uB7C9\uC529 \uC5F0\uACB0\uD558\uC138\uC694.");let N=await Promise.all(k.map(async D=>[me(i,"plans",await nt(t+"|"+D)),D]));return Ae(de,async D=>{for(let[U,x]of N)D.set(U,{tests:JSON.stringify(A.filter(M=>M.day===x))})})}if(Y(n==="board"||r===Pe(),"\uC624\uB298 \uC218\uC5C5\uC5D0\uC11C \uC9C4\uD589\uD558\uC138\uC694."),n==="pin"){let A=It(e.student);Y(a.includes(A),"\uBC18\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.");let k=async D=>(await Jy(i,a,s,D?.opened?D:null))(A),N=await k(Mt===u.path?pn:null);if(N.entry!==(N.tail&&!N.dup?"name":"pin")){let D=await Wt(u).catch(()=>pn),U=x=>!!x?.byName?.includes(A.id);await Ya(u,x=>U(x)===U(D)),N=await k(D)}return{...N,pin:A.pin,tail:A.tail||""}}n==="board"&&await d0(u,l),Y(Mt===u.path,"\uC120\uD0DD\uD55C \uBC18\uC744 \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694.");let g=pn,w=js||pd,b={branch:i,classroom:t,date:r,sections:w,fixed:!!js,batch:fd,cutoff:e.cutoff,room:g?.room};if(n==="board"){let A=await e_(i,t),k=!!g?.opened&&Pe()===r,N=new URL("student.html",location.href),D=k&&!g.link;N.search=new URLSearchParams(D?{branch:i,room:g.room}:{branch:i,room:A,v:"2"}),k&&g.seatIds&&await f0(i,t,u.path,g);let U=await Jy(i,a,s,k?g:null);return{people:a.map(M=>{let O=fn(M,i,t,r),F=M.grades.filter(f=>f.date===r&&f.kind==="\uB370\uC77C\uB9AC"&&f.subject==="\uC5B4\uD718"&&(f.lesson?f.lesson===c:f.branch===i)).sort((f,d)=>f.attempt-d.attempt).map(f=>100*f.score/f.maximum),I=F.length?F.at(-1)>=(g?.cutoff??80)?"\uD1B5\uACFC":"\uC7AC\uC2DC\uD5D8":Qt(g)?"\uBBF8\uC751\uC2DC":"\uC2DC\uD5D8 \uC804";return{id:M.id,name:M.name,attendance:O?.state,reason:O?.reason||"",arrived:O?.arrived||"",auto:!!O?.auto,since:Er(M),elsewhere:qa(M,i,t,r)?.lesson||"",state:I,scores:F.map(f=>Math.round(f*10)/10),...U(M)}}),opened:k,today:Pe(),entry:N.href,code:k?g.code:null,legacy:D,kiosk:k&&!!g.kiosk,started:!!g&&g.date===r,published:Qt(g),ranges:Qt(g)?g.ranges:w.map(gd),cutoff:g?.cutoff}}if(n==="open"){let A=await n_(b);return Ya(u,k=>!!k?.opened&&k.room===A)}return Y(["publish","close"].includes(n),"\uC694\uCCAD\uC744 \uD655\uC778\uD558\uC138\uC694."),Y(b.room,"\uBA3C\uC800 \uCD9C\uC11D\uC744 \uC5F4\uC5B4 \uC8FC\uC138\uC694."),n==="publish"?(await p0(b),Ya(u,Qt)):(await m0(b),Ya(u,A=>!!A&&!A.opened))}var $s=new URLSearchParams(location.search),Sr=$s.get("room"),ec=$s.get("branch"),zn,zs=!1;function _d(n){let e=n.scores.length+1,t=sessionStorage.getItem("attempt:"+Sr)===n.room+":"+e;return{id:n.id,name:n.name,day:n.date,classLabel:ec+" "+n.classroom,title:n.questions.length?"\uC5B4\uD718 \uB370\uC77C\uB9AC":"",room:n.link||Sr,opened:!0,count:n.questions.length,arrived:Ln(n.arrived),submitted:n.submitted?Ln(n.submitted):null,scores:n.scores,cutoff:n.cutoff,pending:n.pending,review:n.pending?[]:n.review||[],attempt:t&&n.canSubmit&&!n.pending?{id:e,number:e,questions:n.questions}:null}}function i_(n){zn?.(),zn=Vt(n,{includeMetadataChanges:!0},e=>{if(!(e.metadata.fromCache||e.metadata.hasPendingWrites||zs)){if(!e.data()?.arrived){zn?.(),zn=null,window.dispatchEvent(new CustomEvent("academy-closed",{detail:wd}));return}window.dispatchEvent(new CustomEvent("academy-student",{detail:_d(e.data())}))}},()=>{zn=null,setTimeout(async()=>{if(zn||zs)return;let e=await wt(n).then(t=>t.data(),()=>null);zn||zs||(e?.arrived?i_(n):window.dispatchEvent(new CustomEvent("academy-closed",{detail:e?wd:""})))},1500)})}var wd="\uC218\uC5C5 \uBC18\uC774 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4. \uC0C8 \uBC18 \uC218\uC5C5\uC5D0 \uB4E4\uC5B4\uAC00\uB824\uBA74 \uC785\uAD6C QR\uC744 \uB2E4\uC2DC \uC2A4\uCE94\uD558\uAC70\uB098 \uC0C8 \uBC18 \uB9C1\uD06C\uB85C \uC785\uC2E4\uD558\uC138\uC694.";function g0(n,e){return(String(n?.pin||"").startsWith("n:")?"\uC774\uB984\xB7\uC804\uD654\uBC88\uD638 \uB4B7 4\uC790\uB9AC\uB85C \uC624\uB298 \uC218\uC5C5\uC744 \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uD655\uC778\uD558\uACE0, \uB9DE\uAC8C \uC785\uB825\uD588\uB2E4\uBA74 \uC120\uC0DD\uB2D8\uAED8 \uB9D0\uC500\uD574 \uC8FC\uC138\uC694(\uB4B7\uC790\uB9AC \uBBF8\uB4F1\uB85D\xB7\uBC88\uD638 \uBCC0\uACBD \uB4F1).":"\uC785\uC2E4\uBC88\uD638\uC640 \uAD50\uC2E4 \uC778\uC99D\uBC88\uD638\uB97C \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694.")+(e?" \uC624\uB298 \uBC18\uBCC4 QR\uB85C \uCD9C\uC11D\uC744 \uC5F0 \uBC18\uC774\uBA74 \uAD50\uC2E4 \uD654\uBA74\uC758 QR\uC744 \uC2A4\uCE94\uD558\uC138\uC694.":$s.get("v")==="2"?" \uC785\uAD6C \uD0DC\uBE14\uB9BF\uC744 \uC4F0\uB294 \uBD84\uC6D0\uC740 \uD0DC\uBE14\uB9BF QR\uC744 \uC2A4\uCE94\uD558\uC138\uC694.":"")}async function s_(n,e,t){let r=n==="join",i=r&&$s.get("v")==="2"&&/^[0-9a-f]{16}$/.test(e?.nonce||"");if(Y(Fn.includes(ec)&&(i||/^[0-9a-f]{40}$/.test(Sr)),"\uC120\uC0DD\uB2D8\uC774 \uC5F0 \uC624\uB298 \uC785\uC2E4 QR\uC744 \uD655\uC778\uD558\uC138\uC694."),r){let a=$s.get("v")==="2";a&&Y(/^\d{6}$/.test(e.code),"\uAD50\uC2E4\uC5D0 \uD45C\uC2DC\uB41C \uC778\uC99D\uBC88\uD638 6\uC790\uB9AC\uB97C \uC785\uB825\uD558\uC138\uC694.");let c=i?{link:Ba(ec),date:Pe(),code:e.code}:a?{link:Sr,date:Pe(),code:e.code}:{room:Sr};t=await Dt(c,e.pin.trim().toLowerCase()),sessionStorage.removeItem("attempt:"+Sr)}Y(/^[a-f0-9]{64}$/.test(t),"\uB2E4\uC2DC \uC785\uC2E4\uD558\uC138\uC694.");let s=me(ec,"seats",t);zs=!0;try{let a=null;(r||n==="student/submit")&&await Ae(de,async u=>{let l=await u.get(s).then(g=>g.data(),g=>{if(g.code==="permission-denied")return null;throw g});if(!l)throw Error(r?g0(e,i):"\uC624\uB298 \uC785\uC2E4\xB7\uC751\uC2DC\uAC00 \uB9C8\uAC10\uB418\uC5C8\uC2B5\uB2C8\uB2E4.");if(r){l.arrived||u.update(s,{arrived:Nt(),pending:!0,.../^[0-9a-f]{16}$/.test(e.nonce||"")?{nonce:e.nonce}:{}}),a=l.arrived?l:{...l,arrived:Ne.now(),pending:!0};return}Y(!l.pending&&l.canSubmit&&e.attemptId===l.scores.length+1,"\uC774\uBBF8 \uCC98\uB9AC\uD55C \uB2F5\uC548\uC785\uB2C8\uB2E4."),u.update(s,{answers:e.answers,pending:!0,submitted:Nt()}),a={...l,answers:e.answers,pending:!0,submitted:Ne.now()}});let c=a||(await wt(s)).data();return Y(c?.arrived,wd),n==="student/start"&&(Y(!c.pending&&c.canSubmit,"\uC751\uC2DC \uC0C1\uD0DC\uB97C \uD655\uC778\uD558\uC138\uC694."),sessionStorage.setItem("attempt:"+Sr,c.room+":"+(c.scores.length+1))),(!zn||r)&&i_(s),r?{token:t,state:_d(c)}:_d(c)}catch(a){throw a.code==="permission-denied"?Error(r?e.nonce?"QR \uC720\uD6A8 \uC2DC\uAC04\uC774 \uC9C0\uB0AC\uC2B5\uB2C8\uB2E4. \uC785\uAD6C \uD0DC\uBE14\uB9BF\uC758 QR\uC744 \uD55C \uBC88 \uB354 \uC2A4\uCE94\uD558\uBA74 \uBC29\uAE08 \uC785\uB825\uD55C \uB0B4\uC6A9\uC73C\uB85C \uBC14\uB85C \uC785\uC2E4\uB429\uB2C8\uB2E4.":(String(e.pin||"").startsWith("n:")?"\uC774\uB984\xB7\uB4B7\uC790\uB9AC\uB098":"\uC785\uC2E4\uBC88\uD638\uB098")+" \uAD50\uC2E4 \uC778\uC99D\uBC88\uD638\uAC00 \uB2E4\uB974\uAC70\uB098 \uC218\uC5C5\uC774 \uB9C8\uAC10\uB418\uC5C8\uC2B5\uB2C8\uB2E4.":"\uC624\uB298 \uC785\uC2E4\xB7\uC751\uC2DC\uAC00 \uB9C8\uAC10\uB418\uC5C8\uC2B5\uB2C8\uB2E4."):a}finally{zs=!1}}var P_=Jn(o_());var a_=Jn(Jc());var{STATES:c_,apply:u_,clean:l_,nextDay:y0,talk:_0,turn:w0}=a_.default;function h_(n){let e=l_(n),t=y0(n.next,Pe()),r=Object.fromEntries(Object.entries(e).filter(([,i])=>i!==""));return{...Object.keys(r).length?{base:r}:{},lead:{state:c_[0],...t?{next:t}:{}}}}var d_=l_,f_=(n,e)=>u_(n,e,!0);function p_(n,e){let t=u_(n,e);t.length&&Re(n,"\uC815\uBCF4 \uC218\uC815","\uC0C1\uB2F4 \uC815\uBCF4 \xB7 "+t.join(", "))}function Ed(n,e){let t=_0(n,e,Pe());return t&&Re(n,"\uC0C1\uB2F4",t),!!t}function m_(n,e){let t=w0(n,e);return t&&Re(n,"\uC0C1\uB2F4",t),!!t}function g_(n){Y(c_.includes(n),"\uC9C4\uD589 \uC0C1\uD0DC\uB97C \uACE0\uB974\uC138\uC694.")}var Td=Jn($i()),I0=n=>{let e=n&&Me.get(n);return e?new TextEncoder().encode(JSON.stringify(e)).length:0};async function vi(n,e,t=r=>r){let r=[],i=0;for(let s of n){let a=I0(t(s));r.length&&(r.length===10||i+a>3e6)&&(await e(r),r=[],i=0),r.push(s),i+=a}r.length&&await e(r)}var Ad=["\uD734\uC6D0","\uD1F4\uC6D0"],mn=n=>String(n??"").trim().normalize("NFC");function rc(n){let e=String(n||"").replace(/\D/g,"");return Y(!e||e.length>=4,"\uC804\uD654\uBC88\uD638 \uB4B7 4\uC790\uB9AC\uB97C \uD655\uC778\uD558\uC138\uC694."),e.slice(-4)}var w_=n=>(n.normalize("NFKC").match(/\p{Nd}/gu)||[]).length,I_=n=>n.replace(/\p{Nd}/gu,"*");function ic(n){let e=mn(n);return Y(e&&e.length<=50,"\uC774\uB984\uC744 50\uC790 \uC774\uB0B4\uB85C \uC785\uB825\uD558\uC138\uC694."),Y(w_(e)<4,"\uC774\uB984 \uCE78\uC5D0 \uC804\uD654\uBC88\uD638\uAC00 \uC11E\uC5EC \uC788\uC2B5\uB2C8\uB2E4: "+I_(e)),e}var y_=n=>n.replace(/\s+/g,"").toLowerCase();function sc(n,e,t=new Map){let r=mn(e).replace(/\s+/g," "),i=y_(r);return Y(r&&r.length<=60,"\uC218\uAC15\uBC18\uC744 60\uC790 \uC774\uB0B4\uB85C \uC785\uB825\uD558\uC138\uC694."),Y(w_(r)<7,"\uC218\uAC15\uBC18 \uCE78\uC5D0 \uC804\uD654\uBC88\uD638\uAC00 \uC11E\uC5EC \uC788\uC2B5\uB2C8\uB2E4: "+I_(r)),t.has(i)||t.set(i,dt(n).find(s=>y_(s.classroom)===i)?.classroom||r),t.get(i)}var Sd=(n,e,t,r={})=>({id:n,branch:e,name:t,created:Ln(),track:"\uBBF8\uC815",target:"",intake:"",tail:"",classroom:"",status:"\uC0C1\uB2F4",pin:Je(6),attendance:[],grades:[],reports:[],applications:[],events:[],...r});function oc(n,e){let t=Pe(),r=Er(n),i=n.past||[];if(n.classroom===e)n.since=n.status==="\uB4F1\uB85D"||n.leave?.date===t?r:t;else{let s=i.find(a=>a.classroom===e&&a.on===t);n.classroom&&r<t&&i.unshift({classroom:n.classroom,since:r,on:t}),n.since=s?s.since:t,n.past=i.filter(a=>a!==s).slice(0,5)}n.status!=="\uB4F1\uB85D"&&delete n.lead,Object.assign(n,{classroom:e,status:"\uB4F1\uB85D"}),delete n.leave}var v_=n=>{for(let e of n)Me.set(e.id,e);return n};async function E_(n,e,t){try{await t()}catch(r){throw e.length?(await Ar(n,e.map(i=>i.classroom),e),Error("\uC55E\uC758 "+e.length+"\uBA85\uC740 \uC800\uC7A5\uD588\uACE0 \uB098\uBA38\uC9C0\uB294 \uC800\uC7A5\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. "+r.message)):r}}var tc=(n,e)=>nt("\uBA85\uBD80|"+Ht(n)+":"+e),T_=n=>nt("\uBA85\uBD80|"+n),v0=(n,e,t)=>Promise.all([tc(n,e),...t?[T_(t)]:[]]),nc=(n,e)=>me(n,"plans","roster-"+e);async function b_(n,e){let t=nc(e.branch,"moved"),r=await Promise.all([tc(e.name,""),tc(e.name,e.tail||"*"),...e.placement?[T_(e.placement)]:[]]);return()=>n.set(t,{ids:Object.fromEntries(r.map(i=>[i,e.id]))},{merge:!0})}async function A_(n,e,t){let r=nc(e,"moved"),i=(await n.get(r)).data()?.ids||{},s=Object.entries(i).filter(([,a])=>a!==t);return()=>{s.length<Object.keys(i).length&&n.set(r,{ids:Object.fromEntries(s)})}}var __=new Map;async function E0(n,e,t){Y(Array.isArray(e)&&e.length&&e.length<=500,"\uD55C \uBC88\uC5D0 1\uBA85\uBD80\uD130 500\uBA85\uAE4C\uC9C0 \uB4F1\uB85D\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.");let r=new Map,i=[],s=[...Me.values()].filter(A=>A.branch===n),a=t&&__.get(t)||new Map,c=async A=>{for(let[k,N]of e.entries())try{await A(N,k)}catch(D){throw Error((N.row??k+1)+"\uBC88\uC9F8 \uC904: "+D.message)}};await c((A,k)=>{let N=ic(A.name),D=rc(A.tail),U=sc(n,A.classroom,r),x=A.placement||"",M=(A.row??k)+"|"+Ht(N);Y(!x||/^[a-f0-9]{64}$/.test(x),"\uBC30\uCE58\uC0C1\uB2F4 \uC5F0\uACB0\uC744 \uD655\uC778\uD558\uC138\uC694."),Y(!A.id||Me.get(A.id)?.branch===n,N+" \uD559\uC0DD\uC758 \uC18C\uC18D\uC744 \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694.");let O=A.info?d_(A.info):null,F=!A.id&&!A.fresh&&(s.find(I=>x&&I.placement===x)||s.find(I=>D&&I.tail===D&&Ht(I.name)===Ht(N)));i[k]={id:A.id||!A.fresh&&a.get(M)||F?.id||"",name:N,tail:D,classroom:U,placement:x,info:O,line:M}});let u=new Set(i.map(A=>A.id)),l=new Set;await c(async(A,k)=>{let N=i[k],D=U=>Ht(U.name)===Ht(N.name);Y(N.id||A.fresh||!s.some(U=>D(U)&&!u.has(U.id)&&!A.apart?.includes(U.id)),"\uC774\uB984\uC774 \uAC19\uC740 \uD559\uC0DD\uC774 \uC774\uBBF8 \uC788\uC2B5\uB2C8\uB2E4: "+N.name+". \uAC19\uC740 \uD559\uC0DD\uC778\uC9C0 \uC0C8 \uD559\uC0DD\uC778\uC9C0 \uACE8\uB77C \uC8FC\uC138\uC694."),Y(N.id||A.fresh||N.tail||N.placement||!i.some(U=>U!==N&&D(U)),"\uC774\uB984\uC774 \uAC19\uC740 \uC904\uC774 \uB610 \uC788\uC2B5\uB2C8\uB2E4: "+N.name+". \uB4B7\uC790\uB9AC\uB97C \uB123\uC5B4 \uAD6C\uBCC4\uD558\uC138\uC694."),N.id||(N.slots=A.fresh?[await nt(["\uBA85\uBD80",t,A.row??k,Ht(N.name)].join("|"))]:await v0(N.name,N.tail,N.placement)),!N.id&&!A.fresh&&(N.gone=[...N.slots,...N.tail?[await tc(N.name,"*")]:[]]),Y(!l.has(N.id||N.slots[0]),N.name+" \uD559\uC0DD\uC774 \uBA85\uB2E8\uC5D0 \uB450 \uBC88 \uC788\uC2B5\uB2C8\uB2E4."),l.add(N.id||N.slots[0])});let g={added:0,moved:0,updated:0,same:0,gone:[]},w=[],b=new Set;return t&&__.set(t,a),await E_(n,w,()=>vi(i,async A=>{let k=new Map,{pairs:N,gone:D}=await Ae(de,async U=>{let x=A.some(v=>!v.id),M=nc(n,Pe()),[O,F]=x?(await Promise.all([U.get(M),U.get(nc(n,"moved"))])).map(v=>v.data()?.ids||{}):[{},{}],I=await Promise.all(A.map(async v=>{let E=v.id||v.slots.map(W=>O[W]).find(Boolean);return E?(await U.get(me(n,"students",E))).data():null})),f=A.map((v,E)=>I[E]&&(v.id||Ht(I[E].name)===Ht(v.name)&&(!v.tail||!I[E].tail||I[E].tail===v.tail))?I[E]:null),d=await qs(U,f.filter((v,E)=>v?.status==="\uB4F1\uB85D"&&v.classroom!==A[E].classroom)),p=[],y=[],_={};return A.forEach((v,E)=>{if(!f[E]&&(v.id||v.gone?.some(ne=>F[ne]))){y.push(v.name);return}let W=!f[E],j=f[E]||Sd("S"+Je(6).toUpperCase(),n,v.name),X=j.status==="\uB4F1\uB85D"?j.classroom:"",z=[];if(W){Re(j,"\uC2E0\uADDC\uB4F1\uB85D","\uBA85\uB2E8\uC73C\uB85C \uB4F1\uB85D");for(let ne of v.slots)_[ne]=j.id}if(v.tail&&j.tail!==v.tail&&(j.tail=v.tail,z.push("\uC804\uD654\uBC88\uD638 \uB4B7\uC790\uB9AC \uB4F1\uB85D")),v.placement&&j.placement!==v.placement&&(j.placement=v.placement,z.push("\uBC30\uCE58\uC0C1\uB2F4 \uBA85\uB2E8 \uC5F0\uACB0")),v.info){let ne=f_(j,v.info);ne.length&&z.push("\uC0C1\uB2F4 \uC815\uBCF4("+ne.join(", ")+")")}let ue=X!==v.classroom;if(ue){let ne=X||(Ad.includes(j.status)?j.status:"");oc(j,v.classroom),Re(j,"\uC218\uAC15\uBC18",(ne?ne+" \u2192 ":"")+v.classroom),b.add(X)}z.length&&!W&&Re(j,"\uC815\uBCF4 \uC218\uC815",z.join(" \xB7 "));let K=W?"added":ue?"moved":z.length?"updated":"same";K!=="same"?(U.set(me(n,"students",j.id),j),k.set(v,K)):k.has(v)||k.set(v,K),p.push([v.line,j])}),Object.keys(_).length&&U.set(M,{ids:{...O,..._}}),d(),{pairs:p,gone:y}});for(let U of k.values())g[U]++;for(let[U,x]of N)a.set(U,x.id);g.gone.push(...D),w.push(...v_(N.map(([,U])=>U)))},A=>A.id)),{...g,today:await Ar(n,w.map(A=>A.classroom),w,b)}}async function Rd(n,e,t,r){xe(n),Y(Array.isArray(e)&&e.length&&e.length<=500&&new Set(e).size===e.length,"\uD559\uC0DD\uC744 \uD55C \uBA85 \uC774\uC0C1 \uACE0\uB974\uC138\uC694.");for(let c of e)Y(It(c).branch===n,"\uD55C \uBD84\uC6D0\uC758 \uD559\uC0DD\uB9CC \uD568\uAED8 \uBC14\uAFC0 \uC218 \uC788\uC2B5\uB2C8\uB2E4.");let i=[],s=new Set,a=new Set;return await E_(n,i,()=>vi(e,async c=>{let u=await Ae(de,async l=>{let g=c.map(k=>me(n,"students",k)),w=(await Promise.all(g.map(k=>l.get(k)))).map(k=>k.data());Y(w.every(Boolean),"\uD559\uC0DD \uC18C\uC18D\uC774 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4. \uBA85\uB2E8\uC744 \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694.");let b=w.filter(k=>k.status==="\uB4F1\uB85D"&&t(k)),A=await qs(l,b);for(let k of b)a.add(k.classroom);return w.forEach((k,N)=>{r(k)!==!1&&(l.set(g[N],k),s.add(k.id))}),A(),w});i.push(...v_(u))})),{rows:i,count:s.size,left:a}}async function kd(n,e,t){await qn(xe(n));let r=sc(n,t),{rows:i,count:s,left:a}=await Rd(n,e,c=>c.classroom!==r,c=>{if(c.status==="\uB4F1\uB85D"&&c.classroom===r)return!1;let u=c.status==="\uB4F1\uB85D"?c.classroom:Ad.includes(c.status)?c.status:"";oc(c,r),Re(c,"\uC218\uAC15\uBC18",(u?u+" \u2192 ":"")+r)});return{count:s,today:await Ar(n,[r],i,a)}}async function T0(n,e,t,r){Y(Ad.includes(t),"\uD734\uC6D0 \uB610\uB294 \uD1F4\uC6D0\uC744 \uACE0\uB974\uC138\uC694.");let i=mn(r).slice(0,200),{count:s}=await Rd(n,e,()=>!0,a=>{if(a.status===t)return!1;a.status=t,delete a.lead,a.leave={state:t,date:Pe(),reason:i},Re(a,t,[a.classroom,i].filter(Boolean).join(" \xB7 ")||t)});return{count:s}}async function bd(n){return xe(n),(await Ga.roster()).filter(e=>e.branch===n).map(({id:e,name:t,tail:r})=>({id:e,name:t,tail:/^\d{4}$/.test(r||"")?r:""}))}async function Pd(n,e){if(n==="roster-directory")return bd(e.branch);if(n==="roster-tails"){let r=await bd(e.branch),i=dt(e.branch,e.classroom),s=Td.default.readTails(e.text,i).found,a=Td.default.findTails(i.filter(c=>!c.tail),[...Me.values()].filter(c=>c.branch===e.branch),r);return{...a,found:a.found.map(c=>({...c,typed:s.has(c.id)}))}}let t=xe(e.branch);if(await qn(t),n==="roster-save")return E0(t,e.rows,e.request);if(n==="roster-move")return kd(t,e.ids,e.classroom);if(n==="roster-leave")return T0(t,e.ids,e.state,e.reason);if(n==="roster-lead")return g_(e.state),{count:(await Rd(t,e.ids,()=>!1,r=>m_(r,e.state))).count};throw Error("\uC694\uCCAD\uC744 \uD655\uC778\uD558\uC138\uC694.")}function S_(n,e){let t=ic(e.name),r=mn(e.target).slice(0,200),i=e.track,s=[n.name,n.track,n.target||""];Y(["\uBBF8\uC815","\uC77C\uBC18","\uD559\uC0AC"].includes(i),"\uC9C0\uC6D0 \uC804\uD615\uC744 \uD655\uC778\uD558\uC138\uC694.");let a=[[s[0],t,"\uC774\uB984"],[s[1],i,"\uC804\uD615"],[s[2],r,"\uD76C\uB9DD \uB300\uD559"]].filter(([c,u])=>c!==u).map(([c,u,l])=>l+" "+(c||"\uC5C6\uC74C")+" \u2192 "+(u||"\uC5C6\uC74C"));a.length&&(Object.assign(n,{name:t,track:i,target:r}),Re(n,"\uC815\uBCF4 \uC218\uC815",a.join(" \xB7 ")))}async function R_(n,e){if(e){let t=(await bd(n.branch)).find(i=>i.id===e);Y(t,"\uBC30\uCE58\uC0C1\uB2F4 \uBA85\uB2E8\uC5D0\uC11C \uD559\uC0DD\uC744 \uB2E4\uC2DC \uACE0\uB974\uC138\uC694.");let r=[...Me.values()].find(i=>i.branch===n.branch&&i.placement===e&&i.id!==n.id);Y(!r,"\uC774\uBBF8 "+(r?.name||"\uB2E4\uB978 \uD559\uC0DD")+"("+(r?.id||"")+")\uC5D0\uAC8C \uC5F0\uACB0\uB41C \uBC30\uCE58\uC0C1\uB2F4 \uAE30\uB85D\uC785\uB2C8\uB2E4."),n.placement=e,Re(n,"\uC815\uBCF4 \uC218\uC815","\uBC30\uCE58\uC0C1\uB2F4 \uBA85\uB2E8 \uC5F0\uACB0"+(t.tail?" \xB7 \uB05D "+t.tail:""))}else delete n.placement,Re(n,"\uC815\uBCF4 \uC218\uC815","\uBC30\uCE58\uC0C1\uB2F4 \uC5F0\uACB0 \uD574\uC81C")}var ac=["\uD569\uACA9","\uCD94\uAC00\uD569\uACA9","\uC608\uBE44","\uBD88\uD569\uACA9"],Jt=n=>String(n??"").normalize("NFC").replace(/\s/g,""),Nd=n=>Jt(n).replace(/대학교$/,"\uB300").replace(/여자대$/,"\uC5EC\uB300"),vt=(n,e)=>{if(!n)throw Error(e)};function Dd(n,e){vt(!n||["\uD569\uACA9","\uBD88\uD569\uACA9"].includes(n),"1\uCC28 \uACB0\uACFC\uB97C \uD655\uC778\uD558\uC138\uC694."),vt(!(n==="\uBD88\uD569\uACA9"&&["\uC608\uBE44","\uD569\uACA9","\uCD94\uAC00\uD569\uACA9"].includes(e)),"1\uCC28 \uBD88\uD569\uACA9\uACFC \uCD5C\uC885 \uACB0\uACFC\uAC00 \uCDA9\uB3CC\uD569\uB2C8\uB2E4. \uC6D0\uC11C\xB7\uACB0\uACFC\uC5D0\uC11C \uD655\uC778\uD558\uC138\uC694.")}var Cd=n=>JSON.stringify([n.year,Nd(n.school),Jt(n.department),n.track,Jt(n.campus),Jt(n.field)]);function k_(n,{year:e,branch:t,school:r,stage:i,text:s}){r=r.trim().normalize("NFC"),["\uC774\uD654","\uC774\uD654\uC5EC\uB300"].includes(r)&&(r="\uC774\uD654\uC5EC\uC790\uB300\uD559\uAD50");let a=s.split(/\r?\n/).filter(c=>c.trim());return vt(Number.isInteger(e)&&e>=2e3&&e<=2100&&r&&r.length<=80,"\uD559\uB144\uB3C4\uC640 \uB300\uD559\uC744 \uD655\uC778\uD558\uC138\uC694."),vt(["1\uCC28","\uCD5C\uC885"].includes(i)&&a.length&&a.length<=200,"\uACB0\uACFC\uB97C 1~200\uD589\uC529 \uBD99\uC5EC\uB123\uC5B4 \uC8FC\uC138\uC694."),a.map((c,u)=>{let l=c.split("	").map(x=>x.trim().normalize("NFC")),[g,w,b,A="",k=""]=l,N=u+1+"\uD589 \xB7 ";vt(l.length>=3&&l.length<=5&&g&&w&&w.length<=120&&k.length<=50,N+"\uD559\uC0DD\uBA85, \uBAA8\uC9D1\uB2E8\uC704, \uACB0\uACFC\uB97C \uD0ED\uC73C\uB85C \uAD6C\uBD84\uD558\uC138\uC694."),vt(["","\uBBF8\uD655\uC778","\uC77C\uBC18","\uD559\uC0AC"].includes(A),N+"\uC804\uD615\uC740 \uC77C\uBC18, \uD559\uC0AC \uB610\uB294 \uBBF8\uD655\uC778\uC73C\uB85C \uC785\uB825\uD558\uC138\uC694."),vt((i==="1\uCC28"?["\uD569\uACA9","\uBD88\uD569\uACA9"]:ac).includes(b),N+i+" \uACB0\uACFC\uB97C \uD655\uC778\uD558\uC138\uC694.");let D=n.filter(x=>x.branch===t&&(x.id===g||Jt(x.name)===Jt(g))),U=[];for(let x of D){let M={student:x.id,name:x.name,branch:x.branch,classroom:x.classroom},O=x.applications.filter(F=>F.year===e&&Nd(F.school)===Nd(r)&&Jt(F.department)===Jt(w)&&(!k||Jt(F.campus)===Jt(k)));for(let F of A==="\uC77C\uBC18"||A==="\uD559\uC0AC"?[A]:["\uC77C\uBC18","\uD559\uC0AC"]){let I=O.filter(f=>f.track===F);for(let f of I){if(f.state==="\uCDE8\uC18C")continue;let{campus:d,school:p,field:y,department:_,revision:v,state:E,firstResult:W=""}=f;U.push({...M,year:e,campus:d,school:p,field:y,department:_,revision:v,state:E,firstResult:W,track:F})}!I.length&&!O.length&&U.push({...M,year:e,school:r,campus:k,department:w,track:F,field:"",revision:0})}}return{name:g,department:w,result:b,choices:U,ambiguous:D.length>1,issue:D.length?U.length?"":"\uC804\uD615 \uB610\uB294 \uCDE8\uC18C \uC6D0\uC11C \uD655\uC778":"\uD559\uC0DD \uBBF8\uB4F1\uB85D \xB7 \uBD84\uC6D0 \uD655\uC778"}})}function xd(n,e,t,r){vt(["1\uCC28","\uCD5C\uC885"].includes(e)&&t.length&&t.length<=200,"\uC785\uB825 \uB2E8\uACC4\uC640 \uAC74\uC218\uB97C \uD655\uC778\uD558\uC138\uC694.");let i=new Map,s=new Set,a=0;for(let c of t){let{student:u,branch:l,year:g,school:w,campus:b,department:A,track:k,field:N,revision:D,result:U}=c,x=n.get(u);vt(x&&x.id===u&&x.branch===l&&x.name===c.name&&x.classroom===c.classroom,"\uD559\uC0DD \uB610\uB294 \uC18C\uC18D\uC774 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uB300\uC870\uD558\uC138\uC694."),vt(Number.isInteger(g)&&g>=2e3&&g<=2100&&w&&A&&["\uC77C\uBC18","\uD559\uC0AC"].includes(k)&&(e==="1\uCC28"?["\uD569\uACA9","\uBD88\uD569\uACA9"]:ac).includes(U),"\uBAA8\uC9D1\uB2E8\uC704\uC640 \uACB0\uACFC\uB97C \uD655\uC778\uD558\uC138\uC694.");let M=u+Cd(c),O=w+" "+A+" "+k;if(vt(!i.has(M)||i.get(M)===U,O+" \xB7 \uAC19\uC740 \uC6D0\uC11C\uC5D0 \uB2E4\uB978 \uACB0\uACFC\uAC00 \uC788\uC2B5\uB2C8\uB2E4."),i.has(M))continue;i.set(M,U);let F=x.applications.filter(d=>Cd(d)===Cd(c)),I=F[0];vt(F.length<=1&&(I?I.revision===D&&I.state!=="\uCDE8\uC18C":D===0),O+" \xB7 \uC6D0\uC11C\uAC00 \uBCC0\uACBD\uB418\uC5C8\uAC70\uB098 \uC911\uBCF5\uB429\uB2C8\uB2E4. \uB2E4\uC2DC \uB300\uC870\uD558\uC138\uC694."),I||(I={year:g,school:w,campus:b,department:A,track:k,field:N,student:u,revision:0,state:"\uC811\uC218 \uC644\uB8CC",band:"\uC9C1\uC811 \uB4F1\uB85D"},x.applications.unshift(I));let f=e==="1\uCC28"?I.firstResult:ac.includes(I.state)?I.state:"";f!==U&&(vt(!f||e==="\uCD5C\uC885"&&f==="\uC608\uBE44",O+" \xB7 \uAE30\uC874 \uACB0\uACFC\uC640 \uB2E4\uB985\uB2C8\uB2E4. \uC6D0\uC11C\xB7\uACB0\uACFC\uC5D0\uC11C \uC815\uC815\uD558\uC138\uC694."),e==="1\uCC28"?(I.firstResult=U,ac.includes(I.state)||(I.state="\uC811\uC218 \uC644\uB8CC")):I.state=U,Dd(I.firstResult,I.state),I.revision++,a++,s.add(u),r(x,"\uC804\uD615 \uACB0\uACFC",g+" "+O+" \xB7 "+e+" "+U))}return{changed:s,saved:a}}var C_=Jn($i()),cc=n=>me(It(n).branch,"students",n),b0=["\uCD9C\uC11D","\uC9C0\uAC01","\uACB0\uC11D","\uBCF4\uAC15"],A0=["\uD1B5\uBCF4","\uBCD1\uACB0","\uACF5\uACB0","\uAC1C\uC778\uC0AC\uC815","\uC785\uC2DC","\uAE30\uD0C0"],S0=["kind","title","subject","date","attempt","school","year"],N_=(n,e)=>S0.every(t=>String(n[t]??"")===String(e[t]??"")),Gs=n=>n===""||n==null?null:Number(n);function D_(n){let e=Gs(n.score),t=Gs(n.maximum),r=Gs(n.percentile),i=Gs(n.population);return Y(e!==null&&e>=0&&t>0&&e<=t&&(r===null||r>=0&&r<=100)&&(i===null||Number.isInteger(i)&&i>=1),"\uC810\uC218, \uB9CC\uC810, \uBC31\uBD84\uC704\uC640 \uC751\uC2DC\uC778\uC6D0\uC744 \uD655\uC778\uD558\uC138\uC694."),{score:e,maximum:t,percentile:r,population:i}}function x_(n,e){let t=Gs(e.attempt)||1,r=mn(e.title);Y(n.status==="\uB4F1\uB85D"&&r&&["\uB370\uC77C\uB9AC","\uC8FC\uAC04","\uC6D4\uAC04","\uAE30\uCD9C"].includes(e.kind)&&["\uC5B4\uD718","\uC601\uC5B4","\uC218\uD559"].includes(e.subject)&&/^20\d\d-\d\d-\d\d$/.test(e.date)&&Number.isInteger(t)&&t>0,"\uB4F1\uB85D \uC0C1\uD0DC\uC640 \uC751\uC2DC\uC77C, \uC2DC\uD5D8\uBA85, \uCC28\uC218\uB97C \uD655\uC778\uD558\uC138\uC694.");let{score:i,maximum:s,percentile:a,population:c}=D_(e),u=e.kind==="\uAE30\uCD9C",l=u?mn(e.school):"",g=u?e.year:"";Y(!u||l&&/^20\d\d$/.test(g),"\uAE30\uCD9C \uB300\uD559\uACFC \uD559\uB144\uB3C4\uB97C \uD655\uC778\uD558\uC138\uC694.");let w={kind:e.kind,title:r,subject:e.subject,date:e.date,attempt:t,school:l,year:g,score:i,maximum:s,percentile:a,population:c,origin:e.origin||"\uC9C1\uC811 \uC785\uB825",branch:n.branch},b=n.grades.find(A=>N_(A,w));return b?(Y(["score","maximum","percentile","population"].every(A=>(b[A]??null)===w[A]),"\uAC19\uC740 \uC2DC\uD5D8\xB7\uCC28\uC218\uC5D0 \uB2E4\uB978 \uC810\uC218\uAC00 \uC774\uBBF8 \uC788\uC2B5\uB2C8\uB2E4. \uC798\uBABB \uC785\uB825\uD55C \uC810\uC218\uB77C\uBA74 \uC131\uC801\uD45C\uC5D0\uC11C [\uACE0\uCE58\uAE30]\uB97C \uB204\uB974\uC138\uC694."),0):(n.grades.unshift(w),Re(n,"\uC131\uC801",e.date+" "+r+" "+i+"/"+s),1)}function R0(n,e){let t=n.grades.findIndex(c=>c.origin!=="\uC790\uB3D9 \uCC44\uC810"&&N_(c,e)),r=n.grades[t],i=r&&r.score+"/"+r.maximum;Y(r&&i===e.was,"\uC131\uC801 \uAE30\uB85D\uC774 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4. \uD559\uC0DD\uC744 \uB2E4\uC2DC \uC5F4\uC5B4 \uD655\uC778\uD558\uC138\uC694.");let s=r.date+" "+r.title+" "+(r.attempt||1)+"\uCC28 "+i;if(e.remove){n.grades.splice(t,1),Re(n,"\uC131\uC801 \uC0AD\uC81C",s);return}let a=D_(e);Y(["score","maximum","percentile","population"].some(c=>(r[c]??null)!==a[c]),"\uBC14\uB010 \uB0B4\uC6A9\uC774 \uC5C6\uC2B5\uB2C8\uB2E4."),Object.assign(r,a),Re(n,"\uC131\uC801 \uC815\uC815",s+" \u2192 "+a.score+"/"+a.maximum)}function k0(n,e){let t=mn(e.lesson),r=e.state&&e.reason||"";Y(n.status==="\uB4F1\uB85D"&&t&&/^20\d\d-\d\d-\d\d$/.test(e.date)&&(!e.state||b0.includes(e.state))&&(!r||e.state==="\uACB0\uC11D"&&A0.includes(r)),"\uC218\uC5C5\uACFC \uCD9C\uACB0\uC744 \uD655\uC778\uD558\uC138\uC694."),Y(e.date<=Pe()||!e.state||e.state==="\uACB0\uC11D","\uC55E\uB0A0\uC740 \uBBF8\uB9AC \uC5F0\uB77D\uBC1B\uC740 \uACB0\uC11D\uB9CC \uC801\uC744 \uC218 \uC788\uC2B5\uB2C8\uB2E4.");let i=fn(n,n.branch,t,e.date);if(!e.state){if(!i?.state)return;Re(n,"\uCD9C\uACB0",e.date+" "+t+" \uAE30\uB85D \uC9C0\uC6C0("+i.state+")"),i.state="",delete i.auto,delete i.reason,delete i.arrived;return}let s=i||{date:e.date,lesson:t,branch:n.branch};s.state=e.state,delete s.auto,delete s.reason,r&&(s.reason=r),i||n.attendance.unshift(s),Re(n,"\uCD9C\uACB0",e.date+" "+t+" "+e.state+(r?"("+r+")":"")),e.state!=="\uACB0\uC11D"&&td(n,n.branch,t,e.date)}async function P0({branch:n,classroom:e,text:t}){xe(n);let r=dt(n,e);Y(r.length,"\uBC18 \uBA85\uB2E8\uC744 \uD655\uC778\uD558\uC138\uC694.");let i=String(t||"").split(/\r?\n/).filter(N=>N.trim()).length;Y(i&&i<=200,"\uD55C \uC904\uC5D0 \uD55C \uBA85\uC529, 200\uC904 \uC774\uD558\uB85C \uBD99\uC5EC \uB123\uC73C\uC138\uC694.");let{found:s,missing:a,ambiguous:c,invalid:u}=C_.default.readTails(t,r),l=[];await vi([...s.keys()],async N=>{let D=await Ae(de,async U=>{let M=(await Promise.all(N.map(O=>U.get(me(n,"students",O))))).map(O=>O.data()).filter(O=>O&&O.classroom===e);for(let O of M){let F=s.get(O.id);O.tail!==F&&(O.tail=F,Re(O,"\uC785\uC2E4 \uD655\uC778","\uC804\uD654\uBC88\uD638 \uB4B7\uC790\uB9AC \uB4F1\uB85D"),U.set(me(n,"students",O.id),O))}return M});for(let U of D)Me.set(U.id,U),l.push(U)});let g=await Ar(n,[e],l),w=dt(n),b=(await Bn(n)).enabled?w:w.filter(N=>N.classroom===e),A=ed(b),k=b.filter((N,D)=>N.classroom===e&&Ls(N.tail)&&!A[D].startsWith("n:")).map(N=>N.name);return{saved:l.length,missing:a,ambiguous:c,invalid:u,dup:k,today:g}}async function C0(n){let e=P_.default.parse(n.replace(/^\uFEFF/,""),{skipEmptyLines:"greedy"}),[t,...r]=e.data;Y(!e.errors.length&&t?.join(",")==="\uD559\uC0DD\uBC88\uD638,\uD3C9\uAC00\uAD6C\uBD84,\uC751\uC2DC\uC77C,\uC2DC\uD5D8\uBA85,\uACFC\uBAA9,\uCC28\uC218,\uD559\uAD50,\uAE30\uCD9C\uB144\uB3C4,\uC6D0\uC810\uC218,\uB9CC\uC810,\uBC31\uBD84\uC704,\uC751\uC2DC\uC778\uC6D0"&&r.length,"\uACF5\uD1B5 \uC131\uC801\uD45C CSV \uC591\uC2DD\uC744 \uD655\uC778\uD558\uC138\uC694.");let i=[...new Set(r.map(u=>u[0]))];Y(i.length<=200,"200\uBA85 \uC774\uD558\uC529 \uB098\uB204\uC5B4 \uC8FC\uC138\uC694.");let s=(u,[,l,g,w,b,A,k,N,D,U,x,M])=>x_(u,{kind:l,date:g,title:w,subject:b,attempt:A,school:k,year:N,score:D,maximum:U,percentile:x,population:M,origin:"\uC131\uC801\uD45C"}),a=new Map(i.map(u=>[u,{...It(u),grades:[...It(u).grades],events:[]}]));for(let[u,l]of r.entries())try{s(a.get(l[0]),l)}catch(g){throw Error(u+2+"\uBC88\uC9F8 \uC904: "+g.message)}let c=0;return await vi(i,async u=>{let l=0;await Ae(de,async g=>{let w=await Promise.all(u.map(k=>g.get(cc(k)))),b=new Map(w.map(k=>[k.id,k.data()])),A=0;for(let k of r)b.has(k[0])&&(A+=s(b.get(k[0]),k));if(A)for(let k of w)g.set(k.ref,b.get(k.id));l=Math.max(l,A)}),c+=l}),{saved:c,total:r.length}}async function N0({stage:n,items:e}){Y(Array.isArray(e)&&e.length&&e.length<=200,"\uACB0\uACFC\uB97C 1~200\uD589\uC529 \uC120\uD0DD\uD574 \uC8FC\uC138\uC694.");let t=[...new Set(e.map(s=>s.student))],r=s=>e.filter(a=>s.includes(a.student));xd(new Map(t.map(s=>[s,{...It(s),applications:structuredClone(It(s).applications)}])),n,e,()=>{});let i=0;return await vi(t,async s=>{let a=null,c=await Ae(de,async u=>{let l=await Promise.all(s.map(A=>u.get(cc(A)))),g=new Map(l.map(A=>[A.id,A.data()]));if(a?.updates.every(A=>nd(g.get(A.id),A)))return a;let{changed:w,saved:b}=xd(g,n,r(s),Re);for(let A of l)w.has(A.id)&&u.set(A.ref,g.get(A.id));return a={updates:[...w].map(A=>g.get(A)),saved:b}});for(let u of c.updates)Me.set(u.id,u);i+=c.saved}),{saved:i}}async function O_(n,e){if(n==="outcome-preview")return xe(e.branch),k_([...Me.values()],e);if(n==="outcome-save")return N0(e);if(n==="students")return[...Me.values()].sort((s,a)=>s.name.localeCompare(a.name,"ko"));if(n==="student"&&!e.action){let s=(await wt(cc(e.id))).data();return Y(s,"\uD559\uC0DD \uC18C\uC18D\uC744 \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694."),Me.set(e.id,s),s}if(n==="import")return C0(e.csv);if(n==="tails")return P0(e);if(n.startsWith("roster-"))return Pd(n,e);if(n==="intake"){let s=xe(e.branch),a="S"+(await nt(e.request)).slice(0,12).toUpperCase(),c=ic(e.name),u=me(s,"students",a),l=Sd(a,s,c,{track:e.track,target:e.target,intake:e.note,tail:rc(e.tail),...h_(e)});Re(l,"\uC2E0\uADDC\uC0C1\uB2F4",e.note||"\uC811\uC218");let g=await Ae(de,async w=>{let b=await w.get(u);return b.exists()?b.data():(w.set(u,l),l)});return Me.set(a,g),{id:a}}let t=cc(e.student);if(e.action==="enroll")return kd(It(e.student).branch,[e.student],e.classroom);if(e.action==="leave")return Pd("roster-leave",{branch:It(e.student).branch,ids:[e.student],state:e.state,reason:e.reason});["profile","tail","transfer"].includes(e.action)&&await qn(It(e.student).branch);let r=null,i=await Ae(de,async s=>{let a=(await s.get(t)).data();if(r){let l=a?.branch===r.branch?a:(await s.get(me(r.branch,"students",r.id))).data();if(l&&nd(l,r))return l}Y(a,"\uD559\uC0DD \uC18C\uC18D\uC774 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4.");let c=a.branch,u=()=>{};if(n==="grade")x_(a,e);else if(n==="regrade")R0(a,e);else if(n==="application"){let l={...e,year:Number(e.year)},g=a.applications.find(w=>["school","campus","department","track","field","year"].every(b=>w[b]===l[b]));Y((g?.revision||0)===l.revision,"\uB2E4\uB978 PC\uC5D0\uC11C \uC6D0\uC11C \uC815\uBCF4\uB97C \uBCC0\uACBD\uD588\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694."),l.firstResult&&["\uC0C1\uB2F4 \uCD94\uCC9C","\uC9C0\uC6D0 \uD655\uC815"].includes(l.state)&&(l.state="\uC811\uC218 \uC644\uB8CC"),Dd(l.firstResult??g?.firstResult,l.state),delete l.report,delete l.from,Object.assign(l,{revision:l.revision+1,band:g?.band||(e.from==="placement"?"\uBC30\uCE58\uC0C1\uB2F4":"\uC9C1\uC811 \uB4F1\uB85D")}),g?Object.assign(g,l):a.applications.unshift(l),Re(a,"\uC9C0\uC6D0",l.school+" "+l.department+(l.firstResult?" \xB7 1\uCC28 "+l.firstResult:"")+" \xB7 "+l.state)}else if(e.action==="attendance")k0(a,e);else if(e.action==="profile")S_(a,e);else if(e.action==="link")await R_(a,e.placement);else if(e.action==="consult")Y(e.talk&&Ed(a,e.talk)||e.info,"\uBC14\uB010 \uB0B4\uC6A9\uC774 \uC5C6\uC2B5\uB2C8\uB2E4. \uC0C1\uB2F4 \uB0B4\uC6A9\uC744 \uC801\uAC70\uB098 \uB2E4\uC74C \uC5F0\uB77D\uC77C\uC744 \uBC14\uAFD4 \uC8FC\uC138\uC694."),e.info&&p_(a,e.info);else if(e.action==="tail")a.tail=rc(e.tail),Re(a,"\uC785\uC2E4 \uD655\uC778",a.tail?"\uC804\uD654\uBC88\uD638 \uB4B7\uC790\uB9AC \uB4F1\uB85D":"\uC804\uD654\uBC88\uD638 \uB4B7\uC790\uB9AC \uC0AD\uC81C");else if(e.action==="note")Y(Ed(a,{note:e.note}),"\uBA54\uBAA8\uB97C \uC801\uC5B4 \uC8FC\uC138\uC694.");else if(e.action==="transfer"){Y(ye.branch==="\uBCF8\uBD80"&&xe(e.branch)!==c,"\uBCF8\uBD80\uC5D0\uC11C \uB2E4\uB978 \uBD84\uC6D0\uC73C\uB85C \uC774\uAD00\uD574 \uC8FC\uC138\uC694.");let l=me(e.branch,"students",a.id),g=mn(e.classroom)?sc(e.branch,e.classroom):"";Y(!(await s.get(l)).exists(),"\uC774\uAD00\uD560 \uD559\uC0DD\uBC88\uD638\uB97C \uD655\uC778\uD558\uC138\uC694.");let w=a.status==="\uB4F1\uB85D"?await qs(s,[a]):()=>{},b=await b_(s,a),A=await A_(s,e.branch,a.id);Re(a,"\uBD84\uC6D0 \uC774\uAD00",e.branch+" \xB7 "+e.note),a.placement&&(delete a.placement,Re(a,"\uC815\uBCF4 \uC218\uC815","\uBC30\uCE58\uC0C1\uB2F4 \uC5F0\uACB0 \uD574\uC81C(\uBD84\uC6D0 \uC774\uAD00)")),a.branch=e.branch,a.pin=Je(6),a.classroom="",delete a.past,delete a.since,g?oc(a,g):(a.status="\uC0C1\uB2F4",delete a.leave),Re(a,"\uC218\uAC15\uBC18",g||"\uBBF8\uBC30\uC815"),u=()=>{s.delete(t),w(),b(),A()}}else throw Error("\uC694\uCCAD\uC744 \uD655\uC778\uD558\uC138\uC694.");return s.set(me(a.branch,"students",a.id),a),u(),r=structuredClone(a)});if(Me.set(i.id,i),["profile","tail","transfer"].includes(e.action)&&i.status==="\uB4F1\uB85D")return{today:await Ar(i.branch,[i.classroom],[i])}}var uc=new Map;async function Od(n){let e=await fetch("https://jjsjb88-alt.github.io/transfer-rates-dashboard/"+n);if(!e.ok)throw Error("\uACBD\uC7C1\uB960 \uC790\uB8CC \uC694\uCCAD \uC2E4\uD328");return e.text()}async function D0(n){if(n==="data.js"){let i=await Od("data.js?v=20261217-pools");return JSON.parse(i.slice(i.indexOf("=")+1).trim().replace(/;$/,""))}let t=[...(await Od("")).matchAll(/<script src="(data-2027[\w-]*\.js(?:\?[\w=-]+)?)"/g)].map(i=>i[1]);if(t[0]?.split("?")[0]!==n)throw Error("\uBAA8\uC9D1\uD45C \uD655\uC778 \uD544\uC694");let r={schools:{},records:[]};for(let i of await Promise.all(t.map(Od))){let s=i.indexOf('{"schools":'),{schools:a,records:c}=JSON.parse(i.slice(s,i.indexOf("};",s)+1));if(!c.length||c.some(u=>!a[u.school]))throw Error("\uBAA8\uC9D1\uB2E8\uC704 \uBD88\uC77C\uCE58");r.records=r.records.filter(u=>!a[u.school]).concat(c),Object.assign(r.schools,a)}return r}async function x0({year:n,q:e,track:t,directory:r}){let i=n==="2027"?"data-2027.js":"data.js";uc.has(i)||uc.set(i,D0(i).catch(()=>{throw uc.delete(i),Error("\uACBD\uC7C1\uB960 \uC790\uB8CC\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.")}));let s=await uc.get(i);if(n==="2027"&&!e&&r){let u=[...new Set(s.records.filter(l=>l.track===(t==="\uC77C\uBC18"?"general":"bachelor")).map(l=>l.school))];return{schools:u,totals:Object.fromEntries(u.map(l=>[l,s.schools[l]?.totals]))}}let a=e.replaceAll("\uB300\uD559\uAD50","\uB300").replaceAll("\uC2DD\uC601","\uC2DD\uD488\uC601\uC591").trim().split(/\s+/),c=[];for(let u of s.records){if(u.track!==(t==="\uC77C\uBC18"?"general":"bachelor"))continue;let l=admissionLabels.describe(u.school,u.major,n,t),g=[u.school,u.major,u.division,u.field,l.name,...l.tags].join(" ");if(!a.every(O=>g.includes(O)))continue;let w=n==="2027",b=w?s.schools[u.school]:null,A=w?[u.seats,u.apps,u.rate]:u["y"+n.slice(2)];if(!A)continue;let[k,N,D]=A,U=n==="2026"?s.notices?.[u.notice]:null,x="y"+n.slice(2),M=w?u.seatText||u.kind&&u.kind+" "+k+"\uBA85":u[x+"Text"]||(u.pool?.[x]?"\uACF5\uB3D9 \uCD94\uC815 \xB7 "+k+"\uBA85":u.check?.includes(x)?"\uC120\uBC1C \uBC29\uC2DD \uBBF8\uD655\uC778":"");c.push({school:u.school,major:u.major,seats:k,seatText:M,apps:N,rate:D,asof:b?.asOf||"",guide:b?.guide||U?.source||"",note:w?u.note||b?.note:U?.text})}return{year:n,track:t,total:c.length,rows:c.slice(0,100)}}async function O0(n){let e=["\uC785\uC2DC\uC815\uBCF4","\uAE30\uCD9C\uBD84\uC11D","\uBB38\uC81C\xB7\uD574\uC124","\uC218\uC5C5\uC790\uB8CC","\uBAA8\uC758\uACE0\uC0AC","\uBC30\uCE58\uC0C1\uB2F4","\uBD84\uC6D0\uC6B4\uC601"],t=ht(de,"academyLibrary");if(n.title){Y(!n.bytes&&/^https:\/\//i.test(n.url),"\uD30C\uC77C\uC740 \uC0AC\uB0B4 \uB4DC\uB77C\uC774\uBE0C\uC5D0 \uC62C\uB9AC\uACE0 https \uB9C1\uD06C\uB97C \uB4F1\uB85D\uD558\uC138\uC694.");let r=ln(t,await nt(n.url));return Ae(de,async i=>(await i.get(r)).exists()?{saved:!1}:(i.set(r,{title:n.title,year:n.year,category:n.category,url:n.url,branch:ye.branch}),{saved:!0}))}return{groups:e,tools:[],rows:(await Ct(t)).docs.map(r=>r.data()).filter(r=>/^https:\/\//.test(r.url))}}async function V0(n,e,t){let[r,i]=n.replace(/^\/api\//,"").split("?"),s=e??Object.fromEntries(new URLSearchParams(i));if(r==="session")return vy();if(r==="login")return Iy(s);if(r==="logout")return Us();if(r==="join"||r.startsWith("student/"))return s_(r,e,t);if(Y(ye,"\uBA3C\uC800 \uB85C\uADF8\uC778\uD558\uC138\uC694."),r==="kiosk-config")return s.enabled===void 0?xy(s.branch):Oy(s.branch,s.enabled);if(r==="kiosk-pair")return My(s.branch,{renew:s.renew===!0});if(r==="diary"){let a=await fetch("./diary.enc",{cache:"no-cache"});if(!a.ok)throw Error("\uC77C\uC815 \uC790\uB8CC\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.");return Hc(await a.text(),ye.dailyKey)}return r==="daily-settings"?{key:ye.dailyKey}:r==="class/close"?(await yd("close",s),Ky(s.branch,s.classroom,s.date)):r==="class/absent"?Hy(s):r==="class/sweep"?Wy(s.branch):r==="class/auto"?r_(s):r==="class/settle"?zy(s.branch):r==="class/day"?{day:await ld(s.branch)}:r.startsWith("class/")?yd(r.slice(6),s):r==="materials"?s.tools?{tools:[]}:O0(s):r==="admissions"?x0(s):O_(r,s)}window.Academy={api:V0,qr:Zy,diary:Ga,calm:yy,entryKey:V_.default.entryKey,signedIn:()=>!!ye,kiosk:{watch:Fy,rotate:Uy,claim:Ly,every:ad,pairMs:cd},generator:n=>Ey(n||new URLSearchParams({branch:ye.branch==="\uBCF8\uBD80"?Fn[0]:ye.branch}))};window.addEventListener("pageshow",n=>{n.persisted&&location.reload()});})();
