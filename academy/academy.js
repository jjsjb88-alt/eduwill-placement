(()=>{var eg=Object.create;var kh=Object.defineProperty;var tg=Object.getOwnPropertyDescriptor;var ng=Object.getOwnPropertyNames;var rg=Object.getPrototypeOf,ig=Object.prototype.hasOwnProperty;var Dh=(n,e)=>()=>(e||n((e={exports:{}}).exports,e),e.exports);var sg=(n,e,t,r)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of ng(e))!ig.call(n,i)&&i!==t&&kh(n,i,{get:()=>e[i],enumerable:!(r=tg(e,i))||r.enumerable});return n};var Nh=(n,e,t)=>(t=n!=null?eg(rg(n)):{},sg(e||!n||!n.__esModule?kh(t,"default",{value:n,enumerable:!0}):t,n));var Im=Dh((ym,wm)=>{var _m=(function(){var n=function(L,M){var O=236,D=17,w=L,m=t[M],h=null,f=0,_=null,g=[],E={},v=function(N,R){f=w*4+17,h=(function(S){for(var k=new Array(S),C=0;C<S;C+=1){k[C]=new Array(S);for(var B=0;B<S;B+=1)k[C][B]=null}return k})(f),W(0,0),W(f-7,0),W(0,f-7),Z(),ce(),ne(N,R),w>=7&&ye(N),_==null&&(_=Pe(w,m,g)),oe(_,R)},W=function(N,R){for(var S=-1;S<=7;S+=1)if(!(N+S<=-1||f<=N+S))for(var k=-1;k<=7;k+=1)R+k<=-1||f<=R+k||(0<=S&&S<=6&&(k==0||k==6)||0<=k&&k<=6&&(S==0||S==6)||2<=S&&S<=4&&2<=k&&k<=4?h[N+S][R+k]=!0:h[N+S][R+k]=!1)},$=function(){for(var N=0,R=0,S=0;S<8;S+=1){v(!0,S);var k=i.getLostPoint(E);(S==0||N>k)&&(N=k,R=S)}return R},ce=function(){for(var N=8;N<f-8;N+=1)h[N][6]==null&&(h[N][6]=N%2==0);for(var R=8;R<f-8;R+=1)h[6][R]==null&&(h[6][R]=R%2==0)},Z=function(){for(var N=i.getPatternPosition(w),R=0;R<N.length;R+=1)for(var S=0;S<N.length;S+=1){var k=N[R],C=N[S];if(h[k][C]==null)for(var B=-2;B<=2;B+=1)for(var K=-2;K<=2;K+=1)B==-2||B==2||K==-2||K==2||B==0&&K==0?h[k+B][C+K]=!0:h[k+B][C+K]=!1}},ye=function(N){for(var R=i.getBCHTypeNumber(w),S=0;S<18;S+=1){var k=!N&&(R>>S&1)==1;h[Math.floor(S/3)][S%3+f-8-3]=k}for(var S=0;S<18;S+=1){var k=!N&&(R>>S&1)==1;h[S%3+f-8-3][Math.floor(S/3)]=k}},ne=function(N,R){for(var S=m<<3|R,k=i.getBCHTypeInfo(S),C=0;C<15;C+=1){var B=!N&&(k>>C&1)==1;C<6?h[C][8]=B:C<8?h[C+1][8]=B:h[f-15+C][8]=B}for(var C=0;C<15;C+=1){var B=!N&&(k>>C&1)==1;C<8?h[8][f-C-1]=B:C<9?h[8][15-C-1+1]=B:h[8][15-C-1]=B}h[f-8][8]=!N},oe=function(N,R){for(var S=-1,k=f-1,C=7,B=0,K=i.getMaskFunction(R),z=f-1;z>0;z-=2)for(z==6&&(z-=1);;){for(var te=0;te<2;te+=1)if(h[k][z-te]==null){var ee=!1;B<N.length&&(ee=(N[B]>>>C&1)==1);var X=K(k,z-te);X&&(ee=!ee),h[k][z-te]=ee,C-=1,C==-1&&(B+=1,C=7)}if(k+=S,k<0||f<=k){k-=S,S=-S;break}}},Y=function(N,R){for(var S=0,k=0,C=0,B=new Array(R.length),K=new Array(R.length),z=0;z<R.length;z+=1){var te=R[z].dataCount,ee=R[z].totalCount-te;k=Math.max(k,te),C=Math.max(C,ee),B[z]=new Array(te);for(var X=0;X<B[z].length;X+=1)B[z][X]=255&N.getBuffer()[X+S];S+=te;var ue=i.getErrorCorrectPolynomial(ee),he=a(B[z],ue.getLength()-1),Te=he.mod(ue);K[z]=new Array(ue.getLength()-1);for(var X=0;X<K[z].length;X+=1){var rt=X+Te.getLength()-K[z].length;K[z][X]=rt>=0?Te.getAt(rt):0}}for(var Ie=0,X=0;X<R.length;X+=1)Ie+=R[X].totalCount;for(var Se=new Array(Ie),Ae=0,X=0;X<k;X+=1)for(var z=0;z<R.length;z+=1)X<B[z].length&&(Se[Ae]=B[z][X],Ae+=1);for(var X=0;X<C;X+=1)for(var z=0;z<R.length;z+=1)X<K[z].length&&(Se[Ae]=K[z][X],Ae+=1);return Se},Pe=function(N,R,S){for(var k=c.getRSBlocks(N,R),C=l(),B=0;B<S.length;B+=1){var K=S[B];C.put(K.getMode(),4),C.put(K.getLength(),i.getLengthInBits(K.getMode(),N)),K.write(C)}for(var z=0,B=0;B<k.length;B+=1)z+=k[B].dataCount;if(C.getLengthInBits()>z*8)throw"code length overflow. ("+C.getLengthInBits()+">"+z*8+")";for(C.getLengthInBits()+4<=z*8&&C.put(0,4);C.getLengthInBits()%8!=0;)C.putBit(!1);for(;!(C.getLengthInBits()>=z*8||(C.put(O,8),C.getLengthInBits()>=z*8));)C.put(D,8);return Y(C,k)};E.addData=function(N,R){R=R||"Byte";var S=null;switch(R){case"Numeric":S=p(N);break;case"Alphanumeric":S=I(N);break;case"Byte":S=T(N);break;case"Kanji":S=A(N);break;default:throw"mode:"+R}g.push(S),_=null},E.isDark=function(N,R){if(N<0||f<=N||R<0||f<=R)throw N+","+R;return h[N][R]},E.getModuleCount=function(){return f},E.make=function(){if(w<1){for(var N=1;N<40;N++){for(var R=c.getRSBlocks(N,m),S=l(),k=0;k<g.length;k++){var C=g[k];S.put(C.getMode(),4),S.put(C.getLength(),i.getLengthInBits(C.getMode(),N)),C.write(S)}for(var B=0,k=0;k<R.length;k++)B+=R[k].dataCount;if(S.getLengthInBits()<=B*8)break}w=N}v(!1,$())},E.createTableTag=function(N,R){N=N||2,R=typeof R>"u"?N*4:R;var S="";S+='<table style="',S+=" border-width: 0px; border-style: none;",S+=" border-collapse: collapse;",S+=" padding: 0px; margin: "+R+"px;",S+='">',S+="<tbody>";for(var k=0;k<E.getModuleCount();k+=1){S+="<tr>";for(var C=0;C<E.getModuleCount();C+=1)S+='<td style="',S+=" border-width: 0px; border-style: none;",S+=" border-collapse: collapse;",S+=" padding: 0px; margin: 0px;",S+=" width: "+N+"px;",S+=" height: "+N+"px;",S+=" background-color: ",S+=E.isDark(k,C)?"#000000":"#ffffff",S+=";",S+='"/>';S+="</tr>"}return S+="</tbody>",S+="</table>",S},E.createSvgTag=function(N,R,S,k){var C={};typeof arguments[0]=="object"&&(C=arguments[0],N=C.cellSize,R=C.margin,S=C.alt,k=C.title),N=N||2,R=typeof R>"u"?N*4:R,S=typeof S=="string"?{text:S}:S||{},S.text=S.text||null,S.id=S.text?S.id||"qrcode-description":null,k=typeof k=="string"?{text:k}:k||{},k.text=k.text||null,k.id=k.text?k.id||"qrcode-title":null;var B=E.getModuleCount()*N+R*2,K,z,te,ee,X="",ue;for(ue="l"+N+",0 0,"+N+" -"+N+",0 0,-"+N+"z ",X+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',X+=C.scalable?"":' width="'+B+'px" height="'+B+'px"',X+=' viewBox="0 0 '+B+" "+B+'" ',X+=' preserveAspectRatio="xMinYMin meet"',X+=k.text||S.text?' role="img" aria-labelledby="'+we([k.id,S.id].join(" ").trim())+'"':"",X+=">",X+=k.text?'<title id="'+we(k.id)+'">'+we(k.text)+"</title>":"",X+=S.text?'<description id="'+we(S.id)+'">'+we(S.text)+"</description>":"",X+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',X+='<path d="',te=0;te<E.getModuleCount();te+=1)for(ee=te*N+R,K=0;K<E.getModuleCount();K+=1)E.isDark(te,K)&&(z=K*N+R,X+="M"+z+","+ee+ue);return X+='" stroke="transparent" fill="black"/>',X+="</svg>",X},E.createDataURL=function(N,R){N=N||2,R=typeof R>"u"?N*4:R;var S=E.getModuleCount()*N+R*2,k=R,C=S-R;return J(S,S,function(B,K){if(k<=B&&B<C&&k<=K&&K<C){var z=Math.floor((B-k)/N),te=Math.floor((K-k)/N);return E.isDark(te,z)?0:1}else return 1})},E.createImgTag=function(N,R,S){N=N||2,R=typeof R>"u"?N*4:R;var k=E.getModuleCount()*N+R*2,C="";return C+="<img",C+=' src="',C+=E.createDataURL(N,R),C+='"',C+=' width="',C+=k,C+='"',C+=' height="',C+=k,C+='"',S&&(C+=' alt="',C+=we(S),C+='"'),C+="/>",C};var we=function(N){for(var R="",S=0;S<N.length;S+=1){var k=N.charAt(S);switch(k){case"<":R+="&lt;";break;case">":R+="&gt;";break;case"&":R+="&amp;";break;case'"':R+="&quot;";break;default:R+=k;break}}return R},Ce=function(N){var R=1;N=typeof N>"u"?R*2:N;var S=E.getModuleCount()*R+N*2,k=N,C=S-N,B,K,z,te,ee,X={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},ue={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},he="";for(B=0;B<S;B+=2){for(z=Math.floor((B-k)/R),te=Math.floor((B+1-k)/R),K=0;K<S;K+=1)ee="\u2588",k<=K&&K<C&&k<=B&&B<C&&E.isDark(z,Math.floor((K-k)/R))&&(ee=" "),k<=K&&K<C&&k<=B+1&&B+1<C&&E.isDark(te,Math.floor((K-k)/R))?ee+=" ":ee+="\u2588",he+=N<1&&B+1>=C?ue[ee]:X[ee];he+=`
`}return S%2&&N>0?he.substring(0,he.length-S-1)+Array(S+1).join("\u2580"):he.substring(0,he.length-1)};return E.createASCII=function(N,R){if(N=N||1,N<2)return Ce(R);N-=1,R=typeof R>"u"?N*2:R;var S=E.getModuleCount()*N+R*2,k=R,C=S-R,B,K,z,te,ee=Array(N+1).join("\u2588\u2588"),X=Array(N+1).join("  "),ue="",he="";for(B=0;B<S;B+=1){for(z=Math.floor((B-k)/N),he="",K=0;K<S;K+=1)te=1,k<=K&&K<C&&k<=B&&B<C&&E.isDark(z,Math.floor((K-k)/N))&&(te=0),he+=te?ee:X;for(z=0;z<N;z+=1)ue+=he+`
`}return ue.substring(0,ue.length-1)},E.renderTo2dContext=function(N,R){R=R||2;for(var S=E.getModuleCount(),k=0;k<S;k++)for(var C=0;C<S;C++)N.fillStyle=E.isDark(k,C)?"black":"white",N.fillRect(k*R,C*R,R,R)},E};n.stringToBytesFuncs={default:function(L){for(var M=[],O=0;O<L.length;O+=1){var D=L.charCodeAt(O);M.push(D&255)}return M}},n.stringToBytes=n.stringToBytesFuncs.default,n.createStringToBytes=function(L,M){var O=(function(){for(var w=H(L),m=function(){var ce=w.read();if(ce==-1)throw"eof";return ce},h=0,f={};;){var _=w.read();if(_==-1)break;var g=m(),E=m(),v=m(),W=String.fromCharCode(_<<8|g),$=E<<8|v;f[W]=$,h+=1}if(h!=M)throw h+" != "+M;return f})(),D=63;return function(w){for(var m=[],h=0;h<w.length;h+=1){var f=w.charCodeAt(h);if(f<128)m.push(f);else{var _=O[w.charAt(h)];typeof _=="number"?(_&255)==_?m.push(_):(m.push(_>>>8),m.push(_&255)):m.push(D)}}return m}};var e={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},t={L:1,M:0,Q:3,H:2},r={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},i=(function(){var L=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],M=1335,O=7973,D=21522,w={},m=function(h){for(var f=0;h!=0;)f+=1,h>>>=1;return f};return w.getBCHTypeInfo=function(h){for(var f=h<<10;m(f)-m(M)>=0;)f^=M<<m(f)-m(M);return(h<<10|f)^D},w.getBCHTypeNumber=function(h){for(var f=h<<12;m(f)-m(O)>=0;)f^=O<<m(f)-m(O);return h<<12|f},w.getPatternPosition=function(h){return L[h-1]},w.getMaskFunction=function(h){switch(h){case r.PATTERN000:return function(f,_){return(f+_)%2==0};case r.PATTERN001:return function(f,_){return f%2==0};case r.PATTERN010:return function(f,_){return _%3==0};case r.PATTERN011:return function(f,_){return(f+_)%3==0};case r.PATTERN100:return function(f,_){return(Math.floor(f/2)+Math.floor(_/3))%2==0};case r.PATTERN101:return function(f,_){return f*_%2+f*_%3==0};case r.PATTERN110:return function(f,_){return(f*_%2+f*_%3)%2==0};case r.PATTERN111:return function(f,_){return(f*_%3+(f+_)%2)%2==0};default:throw"bad maskPattern:"+h}},w.getErrorCorrectPolynomial=function(h){for(var f=a([1],0),_=0;_<h;_+=1)f=f.multiply(a([1,s.gexp(_)],0));return f},w.getLengthInBits=function(h,f){if(1<=f&&f<10)switch(h){case e.MODE_NUMBER:return 10;case e.MODE_ALPHA_NUM:return 9;case e.MODE_8BIT_BYTE:return 8;case e.MODE_KANJI:return 8;default:throw"mode:"+h}else if(f<27)switch(h){case e.MODE_NUMBER:return 12;case e.MODE_ALPHA_NUM:return 11;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 10;default:throw"mode:"+h}else if(f<41)switch(h){case e.MODE_NUMBER:return 14;case e.MODE_ALPHA_NUM:return 13;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 12;default:throw"mode:"+h}else throw"type:"+f},w.getLostPoint=function(h){for(var f=h.getModuleCount(),_=0,g=0;g<f;g+=1)for(var E=0;E<f;E+=1){for(var v=0,W=h.isDark(g,E),$=-1;$<=1;$+=1)if(!(g+$<0||f<=g+$))for(var ce=-1;ce<=1;ce+=1)E+ce<0||f<=E+ce||$==0&&ce==0||W==h.isDark(g+$,E+ce)&&(v+=1);v>5&&(_+=3+v-5)}for(var g=0;g<f-1;g+=1)for(var E=0;E<f-1;E+=1){var Z=0;h.isDark(g,E)&&(Z+=1),h.isDark(g+1,E)&&(Z+=1),h.isDark(g,E+1)&&(Z+=1),h.isDark(g+1,E+1)&&(Z+=1),(Z==0||Z==4)&&(_+=3)}for(var g=0;g<f;g+=1)for(var E=0;E<f-6;E+=1)h.isDark(g,E)&&!h.isDark(g,E+1)&&h.isDark(g,E+2)&&h.isDark(g,E+3)&&h.isDark(g,E+4)&&!h.isDark(g,E+5)&&h.isDark(g,E+6)&&(_+=40);for(var E=0;E<f;E+=1)for(var g=0;g<f-6;g+=1)h.isDark(g,E)&&!h.isDark(g+1,E)&&h.isDark(g+2,E)&&h.isDark(g+3,E)&&h.isDark(g+4,E)&&!h.isDark(g+5,E)&&h.isDark(g+6,E)&&(_+=40);for(var ye=0,E=0;E<f;E+=1)for(var g=0;g<f;g+=1)h.isDark(g,E)&&(ye+=1);var ne=Math.abs(100*ye/f/f-50)/5;return _+=ne*10,_},w})(),s=(function(){for(var L=new Array(256),M=new Array(256),O=0;O<8;O+=1)L[O]=1<<O;for(var O=8;O<256;O+=1)L[O]=L[O-4]^L[O-5]^L[O-6]^L[O-8];for(var O=0;O<255;O+=1)M[L[O]]=O;var D={};return D.glog=function(w){if(w<1)throw"glog("+w+")";return M[w]},D.gexp=function(w){for(;w<0;)w+=255;for(;w>=256;)w-=255;return L[w]},D})();function a(L,M){if(typeof L.length>"u")throw L.length+"/"+M;var O=(function(){for(var w=0;w<L.length&&L[w]==0;)w+=1;for(var m=new Array(L.length-w+M),h=0;h<L.length-w;h+=1)m[h]=L[h+w];return m})(),D={};return D.getAt=function(w){return O[w]},D.getLength=function(){return O.length},D.multiply=function(w){for(var m=new Array(D.getLength()+w.getLength()-1),h=0;h<D.getLength();h+=1)for(var f=0;f<w.getLength();f+=1)m[h+f]^=s.gexp(s.glog(D.getAt(h))+s.glog(w.getAt(f)));return a(m,0)},D.mod=function(w){if(D.getLength()-w.getLength()<0)return D;for(var m=s.glog(D.getAt(0))-s.glog(w.getAt(0)),h=new Array(D.getLength()),f=0;f<D.getLength();f+=1)h[f]=D.getAt(f);for(var f=0;f<w.getLength();f+=1)h[f]^=s.gexp(s.glog(w.getAt(f))+m);return a(h,0).mod(w)},D}var c=(function(){var L=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],M=function(w,m){var h={};return h.totalCount=w,h.dataCount=m,h},O={},D=function(w,m){switch(m){case t.L:return L[(w-1)*4+0];case t.M:return L[(w-1)*4+1];case t.Q:return L[(w-1)*4+2];case t.H:return L[(w-1)*4+3];default:return}};return O.getRSBlocks=function(w,m){var h=D(w,m);if(typeof h>"u")throw"bad rs block @ typeNumber:"+w+"/errorCorrectionLevel:"+m;for(var f=h.length/3,_=[],g=0;g<f;g+=1)for(var E=h[g*3+0],v=h[g*3+1],W=h[g*3+2],$=0;$<E;$+=1)_.push(M(v,W));return _},O})(),l=function(){var L=[],M=0,O={};return O.getBuffer=function(){return L},O.getAt=function(D){var w=Math.floor(D/8);return(L[w]>>>7-D%8&1)==1},O.put=function(D,w){for(var m=0;m<w;m+=1)O.putBit((D>>>w-m-1&1)==1)},O.getLengthInBits=function(){return M},O.putBit=function(D){var w=Math.floor(M/8);L.length<=w&&L.push(0),D&&(L[w]|=128>>>M%8),M+=1},O},p=function(L){var M=e.MODE_NUMBER,O=L,D={};D.getMode=function(){return M},D.getLength=function(h){return O.length},D.write=function(h){for(var f=O,_=0;_+2<f.length;)h.put(w(f.substring(_,_+3)),10),_+=3;_<f.length&&(f.length-_==1?h.put(w(f.substring(_,_+1)),4):f.length-_==2&&h.put(w(f.substring(_,_+2)),7))};var w=function(h){for(var f=0,_=0;_<h.length;_+=1)f=f*10+m(h.charAt(_));return f},m=function(h){if("0"<=h&&h<="9")return h.charCodeAt(0)-48;throw"illegal char :"+h};return D},I=function(L){var M=e.MODE_ALPHA_NUM,O=L,D={};D.getMode=function(){return M},D.getLength=function(m){return O.length},D.write=function(m){for(var h=O,f=0;f+1<h.length;)m.put(w(h.charAt(f))*45+w(h.charAt(f+1)),11),f+=2;f<h.length&&m.put(w(h.charAt(f)),6)};var w=function(m){if("0"<=m&&m<="9")return m.charCodeAt(0)-48;if("A"<=m&&m<="Z")return m.charCodeAt(0)-65+10;switch(m){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+m}};return D},T=function(L){var M=e.MODE_8BIT_BYTE,O=L,D=n.stringToBytes(L),w={};return w.getMode=function(){return M},w.getLength=function(m){return D.length},w.write=function(m){for(var h=0;h<D.length;h+=1)m.put(D[h],8)},w},A=function(L){var M=e.MODE_KANJI,O=L,D=n.stringToBytesFuncs.SJIS;if(!D)throw"sjis not supported.";(function(h,f){var _=D(h);if(_.length!=2||(_[0]<<8|_[1])!=f)throw"sjis not supported."})("\u53CB",38726);var w=D(L),m={};return m.getMode=function(){return M},m.getLength=function(h){return~~(w.length/2)},m.write=function(h){for(var f=w,_=0;_+1<f.length;){var g=(255&f[_])<<8|255&f[_+1];if(33088<=g&&g<=40956)g-=33088;else if(57408<=g&&g<=60351)g-=49472;else throw"illegal char at "+(_+1)+"/"+g;g=(g>>>8&255)*192+(g&255),h.put(g,13),_+=2}if(_<f.length)throw"illegal char at "+(_+1)},m},x=function(){var L=[],M={};return M.writeByte=function(O){L.push(O&255)},M.writeShort=function(O){M.writeByte(O),M.writeByte(O>>>8)},M.writeBytes=function(O,D,w){D=D||0,w=w||O.length;for(var m=0;m<w;m+=1)M.writeByte(O[m+D])},M.writeString=function(O){for(var D=0;D<O.length;D+=1)M.writeByte(O.charCodeAt(D))},M.toByteArray=function(){return L},M.toString=function(){var O="";O+="[";for(var D=0;D<L.length;D+=1)D>0&&(O+=","),O+=L[D];return O+="]",O},M},q=function(){var L=0,M=0,O=0,D="",w={},m=function(f){D+=String.fromCharCode(h(f&63))},h=function(f){if(!(f<0)){if(f<26)return 65+f;if(f<52)return 97+(f-26);if(f<62)return 48+(f-52);if(f==62)return 43;if(f==63)return 47}throw"n:"+f};return w.writeByte=function(f){for(L=L<<8|f&255,M+=8,O+=1;M>=6;)m(L>>>M-6),M-=6},w.flush=function(){if(M>0&&(m(L<<6-M),L=0,M=0),O%3!=0)for(var f=3-O%3,_=0;_<f;_+=1)D+="="},w.toString=function(){return D},w},H=function(L){var M=L,O=0,D=0,w=0,m={};m.read=function(){for(;w<8;){if(O>=M.length){if(w==0)return-1;throw"unexpected end of file./"+w}var f=M.charAt(O);if(O+=1,f=="=")return w=0,-1;if(f.match(/^\s$/))continue;D=D<<6|h(f.charCodeAt(0)),w+=6}var _=D>>>w-8&255;return w-=8,_};var h=function(f){if(65<=f&&f<=90)return f-65;if(97<=f&&f<=122)return f-97+26;if(48<=f&&f<=57)return f-48+52;if(f==43)return 62;if(f==47)return 63;throw"c:"+f};return m},F=function(L,M){var O=L,D=M,w=new Array(L*M),m={};m.setPixel=function(g,E,v){w[E*O+g]=v},m.write=function(g){g.writeString("GIF87a"),g.writeShort(O),g.writeShort(D),g.writeByte(128),g.writeByte(0),g.writeByte(0),g.writeByte(0),g.writeByte(0),g.writeByte(0),g.writeByte(255),g.writeByte(255),g.writeByte(255),g.writeString(","),g.writeShort(0),g.writeShort(0),g.writeShort(O),g.writeShort(D),g.writeByte(0);var E=2,v=f(E);g.writeByte(E);for(var W=0;v.length-W>255;)g.writeByte(255),g.writeBytes(v,W,255),W+=255;g.writeByte(v.length-W),g.writeBytes(v,W,v.length-W),g.writeByte(0),g.writeString(";")};var h=function(g){var E=g,v=0,W=0,$={};return $.write=function(ce,Z){if(ce>>>Z)throw"length over";for(;v+Z>=8;)E.writeByte(255&(ce<<v|W)),Z-=8-v,ce>>>=8-v,W=0,v=0;W=ce<<v|W,v=v+Z},$.flush=function(){v>0&&E.writeByte(W)},$},f=function(g){for(var E=1<<g,v=(1<<g)+1,W=g+1,$=_(),ce=0;ce<E;ce+=1)$.add(String.fromCharCode(ce));$.add(String.fromCharCode(E)),$.add(String.fromCharCode(v));var Z=x(),ye=h(Z);ye.write(E,W);var ne=0,oe=String.fromCharCode(w[ne]);for(ne+=1;ne<w.length;){var Y=String.fromCharCode(w[ne]);ne+=1,$.contains(oe+Y)?oe=oe+Y:(ye.write($.indexOf(oe),W),$.size()<4095&&($.size()==1<<W&&(W+=1),$.add(oe+Y)),oe=Y)}return ye.write($.indexOf(oe),W),ye.write(v,W),ye.flush(),Z.toByteArray()},_=function(){var g={},E=0,v={};return v.add=function(W){if(v.contains(W))throw"dup key:"+W;g[W]=E,E+=1},v.size=function(){return E},v.indexOf=function(W){return g[W]},v.contains=function(W){return typeof g[W]<"u"},v};return m},J=function(L,M,O){for(var D=F(L,M),w=0;w<M;w+=1)for(var m=0;m<L;m+=1)D.setPixel(m,w,O(m,w));var h=x();D.write(h);for(var f=q(),_=h.toByteArray(),g=0;g<_.length;g+=1)f.writeByte(_[g]);return f.flush(),"data:image/gif;base64,"+f};return n})();(function(){_m.stringToBytesFuncs["UTF-8"]=function(n){function e(t){for(var r=[],i=0;i<t.length;i++){var s=t.charCodeAt(i);s<128?r.push(s):s<2048?r.push(192|s>>6,128|s&63):s<55296||s>=57344?r.push(224|s>>12,128|s>>6&63,128|s&63):(i++,s=65536+((s&1023)<<10|t.charCodeAt(i)&1023),r.push(240|s>>18,128|s>>12&63,128|s>>6&63,128|s&63))}return r}return e(n)}})();(function(n){typeof define=="function"&&define.amd?define([],n):typeof ym=="object"&&(wm.exports=n())})(function(){return _m})});var Pm=Dh((Ll,Ml)=>{/* @license
Papa Parse
v5.5.3
https://github.com/mholt/PapaParse
License: MIT
*/((n,e)=>{typeof define=="function"&&define.amd?define([],e):typeof Ml=="object"&&typeof Ll<"u"?Ml.exports=e():n.Papa=e()})(Ll,function n(){var e=typeof self<"u"?self:typeof window<"u"?window:e!==void 0?e:{},t,r=!e.document&&!!e.postMessage,i=e.IS_PAPA_WORKER||!1,s={},a=0,c={};function l(w){this._handle=null,this._finished=!1,this._completed=!1,this._halted=!1,this._input=null,this._baseIndex=0,this._partialLine="",this._rowCount=0,this._start=0,this._nextChunk=null,this.isFirstChunk=!0,this._completeResults={data:[],errors:[],meta:{}},function(m){var h=M(m);h.chunkSize=parseInt(h.chunkSize),m.step||m.chunk||(h.chunkSize=null),this._handle=new x(h),(this._handle.streamer=this)._config=h}.call(this,w),this.parseChunk=function(m,h){var f=parseInt(this._config.skipFirstNLines)||0;if(this.isFirstChunk&&0<f){let g=this._config.newline;g||(_=this._config.quoteChar||'"',g=this._handle.guessLineEndings(m,_)),m=[...m.split(g).slice(f)].join(g)}this.isFirstChunk&&D(this._config.beforeFirstChunk)&&(_=this._config.beforeFirstChunk(m))!==void 0&&(m=_),this.isFirstChunk=!1,this._halted=!1;var f=this._partialLine+m,_=(this._partialLine="",this._handle.parse(f,this._baseIndex,!this._finished));if(!this._handle.paused()&&!this._handle.aborted()){if(m=_.meta.cursor,f=(this._finished||(this._partialLine=f.substring(m-this._baseIndex),this._baseIndex=m),_&&_.data&&(this._rowCount+=_.data.length),this._finished||this._config.preview&&this._rowCount>=this._config.preview),i)e.postMessage({results:_,workerId:c.WORKER_ID,finished:f});else if(D(this._config.chunk)&&!h){if(this._config.chunk(_,this._handle),this._handle.paused()||this._handle.aborted())return void(this._halted=!0);this._completeResults=_=void 0}return this._config.step||this._config.chunk||(this._completeResults.data=this._completeResults.data.concat(_.data),this._completeResults.errors=this._completeResults.errors.concat(_.errors),this._completeResults.meta=_.meta),this._completed||!f||!D(this._config.complete)||_&&_.meta.aborted||(this._config.complete(this._completeResults,this._input),this._completed=!0),f||_&&_.meta.paused||this._nextChunk(),_}this._halted=!0},this._sendError=function(m){D(this._config.error)?this._config.error(m):i&&this._config.error&&e.postMessage({workerId:c.WORKER_ID,error:m,finished:!1})}}function p(w){var m;(w=w||{}).chunkSize||(w.chunkSize=c.RemoteChunkSize),l.call(this,w),this._nextChunk=r?function(){this._readChunk(),this._chunkLoaded()}:function(){this._readChunk()},this.stream=function(h){this._input=h,this._nextChunk()},this._readChunk=function(){if(this._finished)this._chunkLoaded();else{if(m=new XMLHttpRequest,this._config.withCredentials&&(m.withCredentials=this._config.withCredentials),r||(m.onload=O(this._chunkLoaded,this),m.onerror=O(this._chunkError,this)),m.open(this._config.downloadRequestBody?"POST":"GET",this._input,!r),this._config.downloadRequestHeaders){var h,f=this._config.downloadRequestHeaders;for(h in f)m.setRequestHeader(h,f[h])}var _;this._config.chunkSize&&(_=this._start+this._config.chunkSize-1,m.setRequestHeader("Range","bytes="+this._start+"-"+_));try{m.send(this._config.downloadRequestBody)}catch(g){this._chunkError(g.message)}r&&m.status===0&&this._chunkError()}},this._chunkLoaded=function(){m.readyState===4&&(m.status<200||400<=m.status?this._chunkError():(this._start+=this._config.chunkSize||m.responseText.length,this._finished=!this._config.chunkSize||this._start>=(h=>(h=h.getResponseHeader("Content-Range"))!==null?parseInt(h.substring(h.lastIndexOf("/")+1)):-1)(m),this.parseChunk(m.responseText)))},this._chunkError=function(h){h=m.statusText||h,this._sendError(new Error(h))}}function I(w){(w=w||{}).chunkSize||(w.chunkSize=c.LocalChunkSize),l.call(this,w);var m,h,f=typeof FileReader<"u";this.stream=function(_){this._input=_,h=_.slice||_.webkitSlice||_.mozSlice,f?((m=new FileReader).onload=O(this._chunkLoaded,this),m.onerror=O(this._chunkError,this)):m=new FileReaderSync,this._nextChunk()},this._nextChunk=function(){this._finished||this._config.preview&&!(this._rowCount<this._config.preview)||this._readChunk()},this._readChunk=function(){var _=this._input,g=(this._config.chunkSize&&(g=Math.min(this._start+this._config.chunkSize,this._input.size),_=h.call(_,this._start,g)),m.readAsText(_,this._config.encoding));f||this._chunkLoaded({target:{result:g}})},this._chunkLoaded=function(_){this._start+=this._config.chunkSize,this._finished=!this._config.chunkSize||this._start>=this._input.size,this.parseChunk(_.target.result)},this._chunkError=function(){this._sendError(m.error)}}function T(w){var m;l.call(this,w=w||{}),this.stream=function(h){return m=h,this._nextChunk()},this._nextChunk=function(){var h,f;if(!this._finished)return h=this._config.chunkSize,m=h?(f=m.substring(0,h),m.substring(h)):(f=m,""),this._finished=!m,this.parseChunk(f)}}function A(w){l.call(this,w=w||{});var m=[],h=!0,f=!1;this.pause=function(){l.prototype.pause.apply(this,arguments),this._input.pause()},this.resume=function(){l.prototype.resume.apply(this,arguments),this._input.resume()},this.stream=function(_){this._input=_,this._input.on("data",this._streamData),this._input.on("end",this._streamEnd),this._input.on("error",this._streamError)},this._checkIsFinished=function(){f&&m.length===1&&(this._finished=!0)},this._nextChunk=function(){this._checkIsFinished(),m.length?this.parseChunk(m.shift()):h=!0},this._streamData=O(function(_){try{m.push(typeof _=="string"?_:_.toString(this._config.encoding)),h&&(h=!1,this._checkIsFinished(),this.parseChunk(m.shift()))}catch(g){this._streamError(g)}},this),this._streamError=O(function(_){this._streamCleanUp(),this._sendError(_)},this),this._streamEnd=O(function(){this._streamCleanUp(),f=!0,this._streamData("")},this),this._streamCleanUp=O(function(){this._input.removeListener("data",this._streamData),this._input.removeListener("end",this._streamEnd),this._input.removeListener("error",this._streamError)},this)}function x(w){var m,h,f,_,g=Math.pow(2,53),E=-g,v=/^\s*-?(\d+\.?|\.\d+|\d+\.\d+)([eE][-+]?\d+)?\s*$/,W=/^((\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d\.\d+([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z)))$/,$=this,ce=0,Z=0,ye=!1,ne=!1,oe=[],Y={data:[],errors:[],meta:{}};function Pe(R){return w.skipEmptyLines==="greedy"?R.join("").trim()==="":R.length===1&&R[0].length===0}function we(){if(Y&&f&&(N("Delimiter","UndetectableDelimiter","Unable to auto-detect delimiting character; defaulted to '"+c.DefaultDelimiter+"'"),f=!1),w.skipEmptyLines&&(Y.data=Y.data.filter(function(B){return!Pe(B)})),Ce()){let B=function(K,z){D(w.transformHeader)&&(K=w.transformHeader(K,z)),oe.push(K)};var C=B;if(Y)if(Array.isArray(Y.data[0])){for(var R=0;Ce()&&R<Y.data.length;R++)Y.data[R].forEach(B);Y.data.splice(0,1)}else Y.data.forEach(B)}function S(B,K){for(var z=w.header?{}:[],te=0;te<B.length;te++){var ee=te,X=B[te],X=((ue,he)=>(Te=>(w.dynamicTypingFunction&&w.dynamicTyping[Te]===void 0&&(w.dynamicTyping[Te]=w.dynamicTypingFunction(Te)),(w.dynamicTyping[Te]||w.dynamicTyping)===!0))(ue)?he==="true"||he==="TRUE"||he!=="false"&&he!=="FALSE"&&((Te=>{if(v.test(Te)&&(Te=parseFloat(Te),E<Te&&Te<g))return 1})(he)?parseFloat(he):W.test(he)?new Date(he):he===""?null:he):he)(ee=w.header?te>=oe.length?"__parsed_extra":oe[te]:ee,X=w.transform?w.transform(X,ee):X);ee==="__parsed_extra"?(z[ee]=z[ee]||[],z[ee].push(X)):z[ee]=X}return w.header&&(te>oe.length?N("FieldMismatch","TooManyFields","Too many fields: expected "+oe.length+" fields but parsed "+te,Z+K):te<oe.length&&N("FieldMismatch","TooFewFields","Too few fields: expected "+oe.length+" fields but parsed "+te,Z+K)),z}var k;Y&&(w.header||w.dynamicTyping||w.transform)&&(k=1,!Y.data.length||Array.isArray(Y.data[0])?(Y.data=Y.data.map(S),k=Y.data.length):Y.data=S(Y.data,0),w.header&&Y.meta&&(Y.meta.fields=oe),Z+=k)}function Ce(){return w.header&&oe.length===0}function N(R,S,k,C){R={type:R,code:S,message:k},C!==void 0&&(R.row=C),Y.errors.push(R)}D(w.step)&&(_=w.step,w.step=function(R){Y=R,Ce()?we():(we(),Y.data.length!==0&&(ce+=R.data.length,w.preview&&ce>w.preview?h.abort():(Y.data=Y.data[0],_(Y,$))))}),this.parse=function(R,S,k){var C=w.quoteChar||'"',C=(w.newline||(w.newline=this.guessLineEndings(R,C)),f=!1,w.delimiter?D(w.delimiter)&&(w.delimiter=w.delimiter(R),Y.meta.delimiter=w.delimiter):((C=((B,K,z,te,ee)=>{var X,ue,he,Te;ee=ee||[",","	","|",";",c.RECORD_SEP,c.UNIT_SEP];for(var rt=0;rt<ee.length;rt++){for(var Ie,Se=ee[rt],Ae=0,ut=0,xe=0,Je=(he=void 0,new H({comments:te,delimiter:Se,newline:K,preview:10}).parse(B)),et=0;et<Je.data.length;et++)z&&Pe(Je.data[et])?xe++:(Ie=Je.data[et].length,ut+=Ie,he===void 0?he=Ie:0<Ie&&(Ae+=Math.abs(Ie-he),he=Ie));0<Je.data.length&&(ut/=Je.data.length-xe),(ue===void 0||Ae<=ue)&&(Te===void 0||Te<ut)&&1.99<ut&&(ue=Ae,X=Se,Te=ut)}return{successful:!!(w.delimiter=X),bestDelimiter:X}})(R,w.newline,w.skipEmptyLines,w.comments,w.delimitersToGuess)).successful?w.delimiter=C.bestDelimiter:(f=!0,w.delimiter=c.DefaultDelimiter),Y.meta.delimiter=w.delimiter),M(w));return w.preview&&w.header&&C.preview++,m=R,h=new H(C),Y=h.parse(m,S,k),we(),ye?{meta:{paused:!0}}:Y||{meta:{paused:!1}}},this.paused=function(){return ye},this.pause=function(){ye=!0,h.abort(),m=D(w.chunk)?"":m.substring(h.getCharIndex())},this.resume=function(){$.streamer._halted?(ye=!1,$.streamer.parseChunk(m,!0)):setTimeout($.resume,3)},this.aborted=function(){return ne},this.abort=function(){ne=!0,h.abort(),Y.meta.aborted=!0,D(w.complete)&&w.complete(Y),m=""},this.guessLineEndings=function(B,C){B=B.substring(0,1048576);var C=new RegExp(q(C)+"([^]*?)"+q(C),"gm"),k=(B=B.replace(C,"")).split("\r"),C=B.split(`
`),B=1<C.length&&C[0].length<k[0].length;if(k.length===1||B)return`
`;for(var K=0,z=0;z<k.length;z++)k[z][0]===`
`&&K++;return K>=k.length/2?`\r
`:"\r"}}function q(w){return w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function H(w){var m=(w=w||{}).delimiter,h=w.newline,f=w.comments,_=w.step,g=w.preview,E=w.fastMode,v=null,W=!1,$=w.quoteChar==null?'"':w.quoteChar,ce=$;if(w.escapeChar!==void 0&&(ce=w.escapeChar),(typeof m!="string"||-1<c.BAD_DELIMITERS.indexOf(m))&&(m=","),f===m)throw new Error("Comment character same as delimiter");f===!0?f="#":(typeof f!="string"||-1<c.BAD_DELIMITERS.indexOf(f))&&(f=!1),h!==`
`&&h!=="\r"&&h!==`\r
`&&(h=`
`);var Z=0,ye=!1;this.parse=function(ne,oe,Y){if(typeof ne!="string")throw new Error("Input must be a string");var Pe=ne.length,we=m.length,Ce=h.length,N=f.length,R=D(_),S=[],k=[],C=[],B=Z=0;if(!ne)return Ae();if(E||E!==!1&&ne.indexOf($)===-1){for(var K=ne.split(h),z=0;z<K.length;z++){if(C=K[z],Z+=C.length,z!==K.length-1)Z+=h.length;else if(Y)return Ae();if(!f||C.substring(0,N)!==f){if(R){if(S=[],Te(C.split(m)),ut(),ye)return Ae()}else Te(C.split(m));if(g&&g<=z)return S=S.slice(0,g),Ae(!0)}}return Ae()}for(var te=ne.indexOf(m,Z),ee=ne.indexOf(h,Z),X=new RegExp(q(ce)+q($),"g"),ue=ne.indexOf($,Z);;)if(ne[Z]===$)for(ue=Z,Z++;;){if((ue=ne.indexOf($,ue+1))===-1)return Y||k.push({type:"Quotes",code:"MissingQuotes",message:"Quoted field unterminated",row:S.length,index:Z}),Ie();if(ue===Pe-1)return Ie(ne.substring(Z,ue).replace(X,$));if($===ce&&ne[ue+1]===ce)ue++;else if($===ce||ue===0||ne[ue-1]!==ce){te!==-1&&te<ue+1&&(te=ne.indexOf(m,ue+1));var he=rt((ee=ee!==-1&&ee<ue+1?ne.indexOf(h,ue+1):ee)===-1?te:Math.min(te,ee));if(ne.substr(ue+1+he,we)===m){C.push(ne.substring(Z,ue).replace(X,$)),ne[Z=ue+1+he+we]!==$&&(ue=ne.indexOf($,Z)),te=ne.indexOf(m,Z),ee=ne.indexOf(h,Z);break}if(he=rt(ee),ne.substring(ue+1+he,ue+1+he+Ce)===h){if(C.push(ne.substring(Z,ue).replace(X,$)),Se(ue+1+he+Ce),te=ne.indexOf(m,Z),ue=ne.indexOf($,Z),R&&(ut(),ye))return Ae();if(g&&S.length>=g)return Ae(!0);break}k.push({type:"Quotes",code:"InvalidQuotes",message:"Trailing quote on quoted field is malformed",row:S.length,index:Z}),ue++}}else if(f&&C.length===0&&ne.substring(Z,Z+N)===f){if(ee===-1)return Ae();Z=ee+Ce,ee=ne.indexOf(h,Z),te=ne.indexOf(m,Z)}else if(te!==-1&&(te<ee||ee===-1))C.push(ne.substring(Z,te)),Z=te+we,te=ne.indexOf(m,Z);else{if(ee===-1)break;if(C.push(ne.substring(Z,ee)),Se(ee+Ce),R&&(ut(),ye))return Ae();if(g&&S.length>=g)return Ae(!0)}return Ie();function Te(xe){S.push(xe),B=Z}function rt(xe){var Je=0;return Je=xe!==-1&&(xe=ne.substring(ue+1,xe))&&xe.trim()===""?xe.length:Je}function Ie(xe){return Y||(xe===void 0&&(xe=ne.substring(Z)),C.push(xe),Z=Pe,Te(C),R&&ut()),Ae()}function Se(xe){Z=xe,Te(C),C=[],ee=ne.indexOf(h,Z)}function Ae(xe){if(w.header&&!oe&&S.length&&!W){var Je=S[0],et=Object.create(null),Hn=new Set(Je);let Mr=!1;for(let It=0;It<Je.length;It++){let lt=Je[It];if(et[lt=D(w.transformHeader)?w.transformHeader(lt,It):lt]){let mn,Fr=et[lt];for(;mn=lt+"_"+Fr,Fr++,Hn.has(mn););Hn.add(mn),Je[It]=mn,et[lt]++,Mr=!0,(v=v===null?{}:v)[mn]=lt}else et[lt]=1,Je[It]=lt;Hn.add(lt)}Mr&&console.warn("Duplicate headers found and renamed."),W=!0}return{data:S,errors:k,meta:{delimiter:m,linebreak:h,aborted:ye,truncated:!!xe,cursor:B+(oe||0),renamedHeaders:v}}}function ut(){_(Ae()),S=[],k=[]}},this.abort=function(){ye=!0},this.getCharIndex=function(){return Z}}function F(w){var m=w.data,h=s[m.workerId],f=!1;if(m.error)h.userError(m.error,m.file);else if(m.results&&m.results.data){var _={abort:function(){f=!0,J(m.workerId,{data:[],errors:[],meta:{aborted:!0}})},pause:L,resume:L};if(D(h.userStep)){for(var g=0;g<m.results.data.length&&(h.userStep({data:m.results.data[g],errors:m.results.errors,meta:m.results.meta},_),!f);g++);delete m.results}else D(h.userChunk)&&(h.userChunk(m.results,_,m.file),delete m.results)}m.finished&&!f&&J(m.workerId,m.results)}function J(w,m){var h=s[w];D(h.userComplete)&&h.userComplete(m),h.terminate(),delete s[w]}function L(){throw new Error("Not implemented.")}function M(w){if(typeof w!="object"||w===null)return w;var m,h=Array.isArray(w)?[]:{};for(m in w)h[m]=M(w[m]);return h}function O(w,m){return function(){w.apply(m,arguments)}}function D(w){return typeof w=="function"}return c.parse=function(w,m){var h=(m=m||{}).dynamicTyping||!1;if(D(h)&&(m.dynamicTypingFunction=h,h={}),m.dynamicTyping=h,m.transform=!!D(m.transform)&&m.transform,!m.worker||!c.WORKERS_SUPPORTED)return h=null,c.NODE_STREAM_INPUT,typeof w=="string"?(w=(f=>f.charCodeAt(0)!==65279?f:f.slice(1))(w),h=new(m.download?p:T)(m)):w.readable===!0&&D(w.read)&&D(w.on)?h=new A(m):(e.File&&w instanceof File||w instanceof Object)&&(h=new I(m)),h.stream(w);(h=(()=>{var f;return!!c.WORKERS_SUPPORTED&&(f=(()=>{var _=e.URL||e.webkitURL||null,g=n.toString();return c.BLOB_URL||(c.BLOB_URL=_.createObjectURL(new Blob(["var global = (function() { if (typeof self !== 'undefined') { return self; } if (typeof window !== 'undefined') { return window; } if (typeof global !== 'undefined') { return global; } return {}; })(); global.IS_PAPA_WORKER=true; ","(",g,")();"],{type:"text/javascript"})))})(),(f=new e.Worker(f)).onmessage=F,f.id=a++,s[f.id]=f)})()).userStep=m.step,h.userChunk=m.chunk,h.userComplete=m.complete,h.userError=m.error,m.step=D(m.step),m.chunk=D(m.chunk),m.complete=D(m.complete),m.error=D(m.error),delete m.worker,h.postMessage({input:w,config:m,workerId:h.id})},c.unparse=function(w,m){var h=!1,f=!0,_=",",g=`\r
`,E='"',v=E+E,W=!1,$=null,ce=!1,Z=((()=>{if(typeof m=="object"){if(typeof m.delimiter!="string"||c.BAD_DELIMITERS.filter(function(oe){return m.delimiter.indexOf(oe)!==-1}).length||(_=m.delimiter),typeof m.quotes!="boolean"&&typeof m.quotes!="function"&&!Array.isArray(m.quotes)||(h=m.quotes),typeof m.skipEmptyLines!="boolean"&&typeof m.skipEmptyLines!="string"||(W=m.skipEmptyLines),typeof m.newline=="string"&&(g=m.newline),typeof m.quoteChar=="string"&&(E=m.quoteChar),typeof m.header=="boolean"&&(f=m.header),Array.isArray(m.columns)){if(m.columns.length===0)throw new Error("Option columns is empty");$=m.columns}m.escapeChar!==void 0&&(v=m.escapeChar+E),m.escapeFormulae instanceof RegExp?ce=m.escapeFormulae:typeof m.escapeFormulae=="boolean"&&m.escapeFormulae&&(ce=/^[=+\-@\t\r].*$/)}})(),new RegExp(q(E),"g"));if(typeof w=="string"&&(w=JSON.parse(w)),Array.isArray(w)){if(!w.length||Array.isArray(w[0]))return ye(null,w,W);if(typeof w[0]=="object")return ye($||Object.keys(w[0]),w,W)}else if(typeof w=="object")return typeof w.data=="string"&&(w.data=JSON.parse(w.data)),Array.isArray(w.data)&&(w.fields||(w.fields=w.meta&&w.meta.fields||$),w.fields||(w.fields=Array.isArray(w.data[0])?w.fields:typeof w.data[0]=="object"?Object.keys(w.data[0]):[]),Array.isArray(w.data[0])||typeof w.data[0]=="object"||(w.data=[w.data])),ye(w.fields||[],w.data||[],W);throw new Error("Unable to serialize unrecognized input");function ye(oe,Y,Pe){var we="",Ce=(typeof oe=="string"&&(oe=JSON.parse(oe)),typeof Y=="string"&&(Y=JSON.parse(Y)),Array.isArray(oe)&&0<oe.length),N=!Array.isArray(Y[0]);if(Ce&&f){for(var R=0;R<oe.length;R++)0<R&&(we+=_),we+=ne(oe[R],R);0<Y.length&&(we+=g)}for(var S=0;S<Y.length;S++){var k=(Ce?oe:Y[S]).length,C=!1,B=Ce?Object.keys(Y[S]).length===0:Y[S].length===0;if(Pe&&!Ce&&(C=Pe==="greedy"?Y[S].join("").trim()==="":Y[S].length===1&&Y[S][0].length===0),Pe==="greedy"&&Ce){for(var K=[],z=0;z<k;z++){var te=N?oe[z]:z;K.push(Y[S][te])}C=K.join("").trim()===""}if(!C){for(var ee=0;ee<k;ee++){0<ee&&!B&&(we+=_);var X=Ce&&N?oe[ee]:ee;we+=ne(Y[S][X],ee)}S<Y.length-1&&(!Pe||0<k&&!B)&&(we+=g)}}return we}function ne(oe,Y){var Pe,we;return oe==null?"":oe.constructor===Date?JSON.stringify(oe).slice(1,25):(we=!1,ce&&typeof oe=="string"&&ce.test(oe)&&(oe="'"+oe,we=!0),Pe=oe.toString().replace(Z,v),(we=we||h===!0||typeof h=="function"&&h(oe,Y)||Array.isArray(h)&&h[Y]||((Ce,N)=>{for(var R=0;R<N.length;R++)if(-1<Ce.indexOf(N[R]))return!0;return!1})(Pe,c.BAD_DELIMITERS)||-1<Pe.indexOf(_)||Pe.charAt(0)===" "||Pe.charAt(Pe.length-1)===" ")?E+Pe+E:Pe)}},c.RECORD_SEP="",c.UNIT_SEP="",c.BYTE_ORDER_MARK="\uFEFF",c.BAD_DELIMITERS=["\r",`
`,'"',c.BYTE_ORDER_MARK],c.WORKERS_SUPPORTED=!r&&!!e.Worker,c.NODE_STREAM_INPUT=1,c.LocalChunkSize=10485760,c.RemoteChunkSize=5242880,c.DefaultDelimiter=",",c.Parser=H,c.ParserHandle=x,c.NetworkStreamer=p,c.FileStreamer=I,c.StringStreamer=T,c.ReadableStreamStreamer=A,e.jQuery&&((t=e.jQuery).fn.parse=function(w){var m=w.config||{},h=[];return this.each(function(g){if(!(t(this).prop("tagName").toUpperCase()==="INPUT"&&t(this).attr("type").toLowerCase()==="file"&&e.FileReader)||!this.files||this.files.length===0)return!0;for(var E=0;E<this.files.length;E++)h.push({file:this.files[E],inputElem:this,instanceConfig:t.extend({},m)})}),f(),this;function f(){if(h.length===0)D(w.complete)&&w.complete();else{var g,E,v,W,$=h[0];if(D(w.before)){var ce=w.before($.file,$.inputElem);if(typeof ce=="object"){if(ce.action==="abort")return g="AbortError",E=$.file,v=$.inputElem,W=ce.reason,void(D(w.error)&&w.error({name:g},E,v,W));if(ce.action==="skip")return void _();typeof ce.config=="object"&&($.instanceConfig=t.extend($.instanceConfig,ce.config))}else if(ce==="skip")return void _()}var Z=$.instanceConfig.complete;$.instanceConfig.complete=function(ye){D(Z)&&Z(ye,$.file,$.inputElem),_()},c.parse($.file,$.instanceConfig)}}function _(){h.splice(0,1),f()}}),i&&(e.onmessage=function(w){w=w.data,c.WORKER_ID===void 0&&w&&(c.WORKER_ID=w.workerId),typeof w.input=="string"?e.postMessage({workerId:c.WORKER_ID,results:c.parse(w.input,w.config),finished:!0}):(e.File&&w.input instanceof File||w.input instanceof Object)&&(w=c.parse(w.input,w.config))&&e.postMessage({workerId:c.WORKER_ID,results:w,finished:!0})}),(p.prototype=Object.create(l.prototype)).constructor=p,(I.prototype=Object.create(l.prototype)).constructor=I,(T.prototype=Object.create(T.prototype)).constructor=T,(A.prototype=Object.create(l.prototype)).constructor=A,c})});/**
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
 */var xh=()=>{};/**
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
 */var Lh=function(n){let e=[],t=0;for(let r=0;r<n.length;r++){let i=n.charCodeAt(r);i<128?e[t++]=i:i<2048?(e[t++]=i>>6|192,e[t++]=i&63|128):(i&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(i=65536+((i&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=i>>18|240,e[t++]=i>>12&63|128,e[t++]=i>>6&63|128,e[t++]=i&63|128):(e[t++]=i>>12|224,e[t++]=i>>6&63|128,e[t++]=i&63|128)}return e},og=function(n){let e=[],t=0,r=0;for(;t<n.length;){let i=n[t++];if(i<128)e[r++]=String.fromCharCode(i);else if(i>191&&i<224){let s=n[t++];e[r++]=String.fromCharCode((i&31)<<6|s&63)}else if(i>239&&i<365){let s=n[t++],a=n[t++],c=n[t++],l=((i&7)<<18|(s&63)<<12|(a&63)<<6|c&63)-65536;e[r++]=String.fromCharCode(55296+(l>>10)),e[r++]=String.fromCharCode(56320+(l&1023))}else{let s=n[t++],a=n[t++];e[r++]=String.fromCharCode((i&15)<<12|(s&63)<<6|a&63)}}return e.join("")},Mh={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<n.length;i+=3){let s=n[i],a=i+1<n.length,c=a?n[i+1]:0,l=i+2<n.length,p=l?n[i+2]:0,I=s>>2,T=(s&3)<<4|c>>4,A=(c&15)<<2|p>>6,x=p&63;l||(x=64,a||(A=64)),r.push(t[I],t[T],t[A],t[x])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(Lh(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):og(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<n.length;){let s=t[n.charAt(i++)],c=i<n.length?t[n.charAt(i)]:0;++i;let p=i<n.length?t[n.charAt(i)]:64;++i;let T=i<n.length?t[n.charAt(i)]:64;if(++i,s==null||c==null||p==null||T==null)throw new da;let A=s<<2|c>>4;if(r.push(A),p!==64){let x=c<<4&240|p>>2;if(r.push(x),T!==64){let q=p<<6&192|T;r.push(q)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}},da=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},ag=function(n){let e=Lh(n);return Mh.encodeByteArray(e,!0)},ti=function(n){return ag(n).replace(/\./g,"")},_s=function(n){try{return Mh.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function Fh(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */var cg=()=>Fh().__FIREBASE_DEFAULTS__,ug=()=>{if(typeof process>"u"||typeof process.env>"u")return;let n=process.env.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},lg=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=n&&_s(n[1]);return e&&JSON.parse(e)},ys=()=>{try{return xh()||cg()||ug()||lg()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},Uh=n=>ys()?.emulatorHosts?.[n],Bh=n=>{let e=Uh(n);if(!e)return;let t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);let r=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),r]:[e.substring(0,t),r]},pa=()=>ys()?.config,qh=n=>ys()?.[`_${n}`];/**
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
 */var gs=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,r))}}};/**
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
 */function vn(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function ma(n){return(await fetch(n,{credentials:"include"})).ok}/**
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
 */function jh(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},r=e||"demo-project",i=n.iat||0,s=n.sub||n.user_id;if(!s)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let a={iss:`https://securetoken.google.com/${r}`,aud:r,iat:i,exp:i+3600,auth_time:i,sub:s,user_id:s,firebase:{sign_in_provider:"custom",identities:{}},...n};return[ti(JSON.stringify(t)),ti(JSON.stringify(a)),""].join(".")}var ei={};function hg(){let n={prod:[],emulator:[]};for(let e of Object.keys(ei))ei[e]?n.emulator.push(e):n.prod.push(e);return n}function dg(n){let e=document.getElementById(n),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",n),t=!0),{created:t,element:e}}var Oh=!1;function ga(n,e){if(typeof window>"u"||typeof document>"u"||!vn(window.location.host)||ei[n]===e||ei[n]||Oh)return;ei[n]=e;function t(A){return`__firebase__banner__${A}`}let r="__firebase__banner",s=hg().prod.length>0;function a(){let A=document.getElementById(r);A&&A.remove()}function c(A){A.style.display="flex",A.style.background="#7faaf0",A.style.position="fixed",A.style.bottom="5px",A.style.left="5px",A.style.padding=".5em",A.style.borderRadius="5px",A.style.alignItems="center"}function l(A,x){A.setAttribute("width","24"),A.setAttribute("id",x),A.setAttribute("height","24"),A.setAttribute("viewBox","0 0 24 24"),A.setAttribute("fill","none"),A.style.marginLeft="-6px"}function p(){let A=document.createElement("span");return A.style.cursor="pointer",A.style.marginLeft="16px",A.style.fontSize="24px",A.innerHTML=" &times;",A.onclick=()=>{Oh=!0,a()},A}function I(A,x){A.setAttribute("id",x),A.innerText="Learn more",A.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",A.setAttribute("target","__blank"),A.style.paddingLeft="5px",A.style.textDecoration="underline"}function T(){let A=dg(r),x=t("text"),q=document.getElementById(x)||document.createElement("span"),H=t("learnmore"),F=document.getElementById(H)||document.createElement("a"),J=t("preprendIcon"),L=document.getElementById(J)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(A.created){let M=A.element;c(M),I(F,H);let O=p();l(L,J),M.append(L,q,F,O),document.body.appendChild(M)}s?(q.innerText="Preview backend disconnected.",L.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(L.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,q.innerText="Preview backend running in this workspace."),q.setAttribute("id",x)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",T):T()}/**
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
 */function Ye(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function zh(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Ye())}function fg(){let n=ys()?.forceEnvironment;if(n==="node")return!0;if(n==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function Gh(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function $h(){let n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function Kh(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Wh(){let n=Ye();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function Hh(){return!fg()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function _a(){try{return typeof indexedDB=="object"}catch{return!1}}function Qh(){return new Promise((n,e)=>{try{let t=!0,r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),t||self.indexedDB.deleteDatabase(r),n(!0)},i.onupgradeneeded=()=>{t=!1},i.onerror=()=>{e(i.error?.message||"")}}catch(t){e(t)}})}/**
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
 */var pg="FirebaseError",st=class n extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=pg,Object.setPrototypeOf(this,n.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Dt.prototype.create)}},Dt=class{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){let r=t[0]||{},i=`${this.service}/${e}`,s=this.errors[e],a=s?mg(s,r):"Error",c=`${this.serviceName}: ${a} (${i}).`;return new st(i,c,r)}};function mg(n,e){return n.replace(gg,(t,r)=>{let i=e[r];return i!=null?String(i):`<${r}?>`})}var gg=/\{\$([^}]+)}/g;/**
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
 */function Jt(n,e){if(n===e)return!0;let t=Object.keys(n),r=Object.keys(e);for(let i of t){if(!r.includes(i))return!1;let s=n[i],a=e[i];if(Vh(s)&&Vh(a)){if(!Jt(s,a))return!1}else if(s!==a)return!1}for(let i of r)if(!t.includes(i))return!1;return!0}function Vh(n){return n!==null&&typeof n=="object"}/**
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
 */function ws(n){let e=[];for(let[t,r]of Object.entries(n))Array.isArray(r)?r.forEach(i=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function Xn(n){let e={};return n.replace(/^\?/,"").split("&").forEach(r=>{if(r){let[i,s]=r.split("=");e[decodeURIComponent(i)]=decodeURIComponent(s)}}),e}function Zn(n){let e=n.indexOf("?");if(!e)return"";let t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}/**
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
 */function Jh(n,e){let t=new fa(n,e);return t.subscribe.bind(t)}var fa=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,r){let i;if(e===void 0&&t===void 0&&r===void 0)throw new Error("Missing Observer.");_g(e,["next","error","complete"])?i=e:i={next:e,error:t,complete:r},i.next===void 0&&(i.next=ha),i.error===void 0&&(i.error=ha),i.complete===void 0&&(i.complete=ha);let s=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),s}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function _g(n,e){if(typeof n!="object"||n===null)return!1;for(let t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function ha(){}/**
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
 */var QI=14400*1e3;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */function Le(n){return n&&n._delegate?n._delegate:n}var ht=class{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};/**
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
 */var En="[DEFAULT]";/**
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
 */var ya=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let r=new gs;if(this.instancesDeferred.set(t,r),this.isInitialized(t)||this.shouldAutoInitialize())try{let i=this.getOrInitializeService({instanceIdentifier:t});i&&r.resolve(i)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){let t=this.normalizeInstanceIdentifier(e?.identifier),r=e?.optional??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(i){if(r)return null;throw i}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(wg(e))try{this.getOrInitializeService({instanceIdentifier:En})}catch{}for(let[t,r]of this.instancesDeferred.entries()){let i=this.normalizeInstanceIdentifier(t);try{let s=this.getOrInitializeService({instanceIdentifier:i});r.resolve(s)}catch{}}}}clearInstance(e=En){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=En){return this.instances.has(e)}getOptions(e=En){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let i=this.getOrInitializeService({instanceIdentifier:r,options:t});for(let[s,a]of this.instancesDeferred.entries()){let c=this.normalizeInstanceIdentifier(s);r===c&&a.resolve(i)}return i}onInit(e,t){let r=this.normalizeInstanceIdentifier(t),i=this.onInitCallbacks.get(r)??new Set;i.add(e),this.onInitCallbacks.set(r,i);let s=this.instances.get(r);return s&&e(s,r),()=>{i.delete(e)}}invokeOnInitCallbacks(e,t){let r=this.onInitCallbacks.get(t);if(r)for(let i of r)try{i(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:yg(e),options:t}),this.instances.set(e,r),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=En){return this.component?this.component.multipleInstances?e:En:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function yg(n){return n===En?void 0:n}function wg(n){return n.instantiationMode==="EAGER"}/**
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
 */var Is=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new ya(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};/**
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
 */var Ig=[],fe;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(fe||(fe={}));var vg={debug:fe.DEBUG,verbose:fe.VERBOSE,info:fe.INFO,warn:fe.WARN,error:fe.ERROR,silent:fe.SILENT},Eg=fe.INFO,Tg={[fe.DEBUG]:"log",[fe.VERBOSE]:"log",[fe.INFO]:"info",[fe.WARN]:"warn",[fe.ERROR]:"error"},Ag=(n,e,...t)=>{if(e<n.logLevel)return;let r=new Date().toISOString(),i=Tg[e];if(i)console[i](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},Yt=class{constructor(e){this.name=e,this._logLevel=Eg,this._logHandler=Ag,this._userLogHandler=null,Ig.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in fe))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?vg[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,fe.DEBUG,...e),this._logHandler(this,fe.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,fe.VERBOSE,...e),this._logHandler(this,fe.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,fe.INFO,...e),this._logHandler(this,fe.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,fe.WARN,...e),this._logHandler(this,fe.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,fe.ERROR,...e),this._logHandler(this,fe.ERROR,...e)}};var bg=(n,e)=>e.some(t=>n instanceof t),Yh,Xh;function Sg(){return Yh||(Yh=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Rg(){return Xh||(Xh=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var Zh=new WeakMap,Ia=new WeakMap,ed=new WeakMap,wa=new WeakMap,Ea=new WeakMap;function Pg(n){let e=new Promise((t,r)=>{let i=()=>{n.removeEventListener("success",s),n.removeEventListener("error",a)},s=()=>{t(Tt(n.result)),i()},a=()=>{r(n.error),i()};n.addEventListener("success",s),n.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&Zh.set(t,n)}).catch(()=>{}),Ea.set(e,n),e}function Cg(n){if(Ia.has(n))return;let e=new Promise((t,r)=>{let i=()=>{n.removeEventListener("complete",s),n.removeEventListener("error",a),n.removeEventListener("abort",a)},s=()=>{t(),i()},a=()=>{r(n.error||new DOMException("AbortError","AbortError")),i()};n.addEventListener("complete",s),n.addEventListener("error",a),n.addEventListener("abort",a)});Ia.set(n,e)}var va={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return Ia.get(n);if(e==="objectStoreNames")return n.objectStoreNames||ed.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Tt(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function td(n){va=n(va)}function kg(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let r=n.call(vs(this),e,...t);return ed.set(r,e.sort?e.sort():[e]),Tt(r)}:Rg().includes(n)?function(...e){return n.apply(vs(this),e),Tt(Zh.get(this))}:function(...e){return Tt(n.apply(vs(this),e))}}function Dg(n){return typeof n=="function"?kg(n):(n instanceof IDBTransaction&&Cg(n),bg(n,Sg())?new Proxy(n,va):n)}function Tt(n){if(n instanceof IDBRequest)return Pg(n);if(wa.has(n))return wa.get(n);let e=Dg(n);return e!==n&&(wa.set(n,e),Ea.set(e,n)),e}var vs=n=>Ea.get(n);function rd(n,e,{blocked:t,upgrade:r,blocking:i,terminated:s}={}){let a=indexedDB.open(n,e),c=Tt(a);return r&&a.addEventListener("upgradeneeded",l=>{r(Tt(a.result),l.oldVersion,l.newVersion,Tt(a.transaction),l)}),t&&a.addEventListener("blocked",l=>t(l.oldVersion,l.newVersion,l)),c.then(l=>{s&&l.addEventListener("close",()=>s()),i&&l.addEventListener("versionchange",p=>i(p.oldVersion,p.newVersion,p))}).catch(()=>{}),c}var Ng=["get","getKey","getAll","getAllKeys","count"],xg=["put","add","delete","clear"],Ta=new Map;function nd(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(Ta.get(e))return Ta.get(e);let t=e.replace(/FromIndex$/,""),r=e!==t,i=xg.includes(t);if(!(t in(r?IDBIndex:IDBObjectStore).prototype)||!(i||Ng.includes(t)))return;let s=async function(a,...c){let l=this.transaction(a,i?"readwrite":"readonly"),p=l.store;return r&&(p=p.index(c.shift())),(await Promise.all([p[t](...c),i&&l.done]))[0]};return Ta.set(e,s),s}td(n=>({...n,get:(e,t,r)=>nd(e,t)||n.get(e,t,r),has:(e,t)=>!!nd(e,t)||n.has(e,t)}));/**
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
 */var ba=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(Og(t)){let r=t.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(t=>t).join(" ")}};function Og(n){return n.getComponent()?.type==="VERSION"}var Sa="@firebase/app",id="0.14.6";/**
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
 */var Nt=new Yt("@firebase/app"),Vg="@firebase/app-compat",Lg="@firebase/analytics-compat",Mg="@firebase/analytics",Fg="@firebase/app-check-compat",Ug="@firebase/app-check",Bg="@firebase/auth",qg="@firebase/auth-compat",jg="@firebase/database",zg="@firebase/data-connect",Gg="@firebase/database-compat",$g="@firebase/functions",Kg="@firebase/functions-compat",Wg="@firebase/installations",Hg="@firebase/installations-compat",Qg="@firebase/messaging",Jg="@firebase/messaging-compat",Yg="@firebase/performance",Xg="@firebase/performance-compat",Zg="@firebase/remote-config",e_="@firebase/remote-config-compat",t_="@firebase/storage",n_="@firebase/storage-compat",r_="@firebase/firestore",i_="@firebase/ai",s_="@firebase/firestore-compat",o_="firebase",a_="12.6.0";/**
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
 */var Ra="[DEFAULT]",c_={[Sa]:"fire-core",[Vg]:"fire-core-compat",[Mg]:"fire-analytics",[Lg]:"fire-analytics-compat",[Ug]:"fire-app-check",[Fg]:"fire-app-check-compat",[Bg]:"fire-auth",[qg]:"fire-auth-compat",[jg]:"fire-rtdb",[zg]:"fire-data-connect",[Gg]:"fire-rtdb-compat",[$g]:"fire-fn",[Kg]:"fire-fn-compat",[Wg]:"fire-iid",[Hg]:"fire-iid-compat",[Qg]:"fire-fcm",[Jg]:"fire-fcm-compat",[Yg]:"fire-perf",[Xg]:"fire-perf-compat",[Zg]:"fire-rc",[e_]:"fire-rc-compat",[t_]:"fire-gcs",[n_]:"fire-gcs-compat",[r_]:"fire-fst",[s_]:"fire-fst-compat",[i_]:"fire-vertex","fire-js":"fire-js",[o_]:"fire-js-all"};/**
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
 */var Es=new Map,u_=new Map,Pa=new Map;function sd(n,e){try{n.container.addComponent(e)}catch(t){Nt.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function Zt(n){let e=n.name;if(Pa.has(e))return Nt.debug(`There were multiple attempts to register component ${e}.`),!1;Pa.set(e,n);for(let t of Es.values())sd(t,n);for(let t of u_.values())sd(t,n);return!0}function Ts(n,e){let t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function dt(n){return n==null?!1:n.settings!==void 0}/**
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
 */var l_={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Xt=new Dt("app","Firebase",l_);/**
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
 */var Ca=class{constructor(e,t,r){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new ht("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Xt.create("app-deleted",{appName:this._name})}};/**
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
 */var er=a_;function Na(n,e={}){let t=n;typeof e!="object"&&(e={name:e});let r={name:Ra,automaticDataCollectionEnabled:!0,...e},i=r.name;if(typeof i!="string"||!i)throw Xt.create("bad-app-name",{appName:String(i)});if(t||(t=pa()),!t)throw Xt.create("no-options");let s=Es.get(i);if(s){if(Jt(t,s.options)&&Jt(r,s.config))return s;throw Xt.create("duplicate-app",{appName:i})}let a=new Is(i);for(let l of Pa.values())a.addComponent(l);let c=new Ca(t,r,a);return Es.set(i,c),c}function xa(n=Ra){let e=Es.get(n);if(!e&&n===Ra&&pa())return Na();if(!e)throw Xt.create("no-app",{appName:n});return e}function gt(n,e,t){let r=c_[n]??n;t&&(r+=`-${t}`);let i=r.match(/\s|\//),s=e.match(/\s|\//);if(i||s){let a=[`Unable to register library "${r}" with version "${e}":`];i&&a.push(`library name "${r}" contains illegal characters (whitespace or "/")`),i&&s&&a.push("and"),s&&a.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Nt.warn(a.join(" "));return}Zt(new ht(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}/**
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
 */var h_="firebase-heartbeat-database",d_=1,ni="firebase-heartbeat-store",Aa=null;function ud(){return Aa||(Aa=rd(h_,d_,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(ni)}catch(t){console.warn(t)}}}}).catch(n=>{throw Xt.create("idb-open",{originalErrorMessage:n.message})})),Aa}async function f_(n){try{let t=(await ud()).transaction(ni),r=await t.objectStore(ni).get(ld(n));return await t.done,r}catch(e){if(e instanceof st)Nt.warn(e.message);else{let t=Xt.create("idb-get",{originalErrorMessage:e?.message});Nt.warn(t.message)}}}async function od(n,e){try{let r=(await ud()).transaction(ni,"readwrite");await r.objectStore(ni).put(e,ld(n)),await r.done}catch(t){if(t instanceof st)Nt.warn(t.message);else{let r=Xt.create("idb-set",{originalErrorMessage:t?.message});Nt.warn(r.message)}}}function ld(n){return`${n.name}!${n.options.appId}`}/**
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
 */var p_=1024,m_=30,ka=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new Da(t),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){try{let t=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),r=ad();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===r||this._heartbeatsCache.heartbeats.some(i=>i.date===r))return;if(this._heartbeatsCache.heartbeats.push({date:r,agent:t}),this._heartbeatsCache.heartbeats.length>m_){let i=__(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(i,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){Nt.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";let e=ad(),{heartbeatsToSend:t,unsentEntries:r}=g_(this._heartbeatsCache.heartbeats),i=ti(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,r.length>0?(this._heartbeatsCache.heartbeats=r,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(e){return Nt.warn(e),""}}};function ad(){return new Date().toISOString().substring(0,10)}function g_(n,e=p_){let t=[],r=n.slice();for(let i of n){let s=t.find(a=>a.agent===i.agent);if(s){if(s.dates.push(i.date),cd(t)>e){s.dates.pop();break}}else if(t.push({agent:i.agent,dates:[i.date]}),cd(t)>e){t.pop();break}r=r.slice(1)}return{heartbeatsToSend:t,unsentEntries:r}}var Da=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return _a()?Qh().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await f_(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){let r=await this.read();return od(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){let r=await this.read();return od(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}};function cd(n){return ti(JSON.stringify({version:2,heartbeats:n})).length}function __(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let r=1;r<n.length;r++)n[r].date<t&&(t=n[r].date,e=r);return e}/**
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
 */function y_(n){Zt(new ht("platform-logger",e=>new ba(e),"PRIVATE")),Zt(new ht("heartbeat",e=>new ka(e),"PRIVATE")),gt(Sa,id,n),gt(Sa,id,"esm2020"),gt("fire-js","")}y_("");var hd=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},dd={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var xt,Oa;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(m,h){function f(){}f.prototype=h.prototype,m.F=h.prototype,m.prototype=new f,m.prototype.constructor=m,m.D=function(_,g,E){for(var v=Array(arguments.length-2),W=2;W<arguments.length;W++)v[W-2]=arguments[W];return h.prototype[g].apply(_,v)}}function t(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(r,t),r.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(m,h,f){f||(f=0);let _=Array(16);if(typeof h=="string")for(var g=0;g<16;++g)_[g]=h.charCodeAt(f++)|h.charCodeAt(f++)<<8|h.charCodeAt(f++)<<16|h.charCodeAt(f++)<<24;else for(g=0;g<16;++g)_[g]=h[f++]|h[f++]<<8|h[f++]<<16|h[f++]<<24;h=m.g[0],f=m.g[1],g=m.g[2];let E=m.g[3],v;v=h+(E^f&(g^E))+_[0]+3614090360&4294967295,h=f+(v<<7&4294967295|v>>>25),v=E+(g^h&(f^g))+_[1]+3905402710&4294967295,E=h+(v<<12&4294967295|v>>>20),v=g+(f^E&(h^f))+_[2]+606105819&4294967295,g=E+(v<<17&4294967295|v>>>15),v=f+(h^g&(E^h))+_[3]+3250441966&4294967295,f=g+(v<<22&4294967295|v>>>10),v=h+(E^f&(g^E))+_[4]+4118548399&4294967295,h=f+(v<<7&4294967295|v>>>25),v=E+(g^h&(f^g))+_[5]+1200080426&4294967295,E=h+(v<<12&4294967295|v>>>20),v=g+(f^E&(h^f))+_[6]+2821735955&4294967295,g=E+(v<<17&4294967295|v>>>15),v=f+(h^g&(E^h))+_[7]+4249261313&4294967295,f=g+(v<<22&4294967295|v>>>10),v=h+(E^f&(g^E))+_[8]+1770035416&4294967295,h=f+(v<<7&4294967295|v>>>25),v=E+(g^h&(f^g))+_[9]+2336552879&4294967295,E=h+(v<<12&4294967295|v>>>20),v=g+(f^E&(h^f))+_[10]+4294925233&4294967295,g=E+(v<<17&4294967295|v>>>15),v=f+(h^g&(E^h))+_[11]+2304563134&4294967295,f=g+(v<<22&4294967295|v>>>10),v=h+(E^f&(g^E))+_[12]+1804603682&4294967295,h=f+(v<<7&4294967295|v>>>25),v=E+(g^h&(f^g))+_[13]+4254626195&4294967295,E=h+(v<<12&4294967295|v>>>20),v=g+(f^E&(h^f))+_[14]+2792965006&4294967295,g=E+(v<<17&4294967295|v>>>15),v=f+(h^g&(E^h))+_[15]+1236535329&4294967295,f=g+(v<<22&4294967295|v>>>10),v=h+(g^E&(f^g))+_[1]+4129170786&4294967295,h=f+(v<<5&4294967295|v>>>27),v=E+(f^g&(h^f))+_[6]+3225465664&4294967295,E=h+(v<<9&4294967295|v>>>23),v=g+(h^f&(E^h))+_[11]+643717713&4294967295,g=E+(v<<14&4294967295|v>>>18),v=f+(E^h&(g^E))+_[0]+3921069994&4294967295,f=g+(v<<20&4294967295|v>>>12),v=h+(g^E&(f^g))+_[5]+3593408605&4294967295,h=f+(v<<5&4294967295|v>>>27),v=E+(f^g&(h^f))+_[10]+38016083&4294967295,E=h+(v<<9&4294967295|v>>>23),v=g+(h^f&(E^h))+_[15]+3634488961&4294967295,g=E+(v<<14&4294967295|v>>>18),v=f+(E^h&(g^E))+_[4]+3889429448&4294967295,f=g+(v<<20&4294967295|v>>>12),v=h+(g^E&(f^g))+_[9]+568446438&4294967295,h=f+(v<<5&4294967295|v>>>27),v=E+(f^g&(h^f))+_[14]+3275163606&4294967295,E=h+(v<<9&4294967295|v>>>23),v=g+(h^f&(E^h))+_[3]+4107603335&4294967295,g=E+(v<<14&4294967295|v>>>18),v=f+(E^h&(g^E))+_[8]+1163531501&4294967295,f=g+(v<<20&4294967295|v>>>12),v=h+(g^E&(f^g))+_[13]+2850285829&4294967295,h=f+(v<<5&4294967295|v>>>27),v=E+(f^g&(h^f))+_[2]+4243563512&4294967295,E=h+(v<<9&4294967295|v>>>23),v=g+(h^f&(E^h))+_[7]+1735328473&4294967295,g=E+(v<<14&4294967295|v>>>18),v=f+(E^h&(g^E))+_[12]+2368359562&4294967295,f=g+(v<<20&4294967295|v>>>12),v=h+(f^g^E)+_[5]+4294588738&4294967295,h=f+(v<<4&4294967295|v>>>28),v=E+(h^f^g)+_[8]+2272392833&4294967295,E=h+(v<<11&4294967295|v>>>21),v=g+(E^h^f)+_[11]+1839030562&4294967295,g=E+(v<<16&4294967295|v>>>16),v=f+(g^E^h)+_[14]+4259657740&4294967295,f=g+(v<<23&4294967295|v>>>9),v=h+(f^g^E)+_[1]+2763975236&4294967295,h=f+(v<<4&4294967295|v>>>28),v=E+(h^f^g)+_[4]+1272893353&4294967295,E=h+(v<<11&4294967295|v>>>21),v=g+(E^h^f)+_[7]+4139469664&4294967295,g=E+(v<<16&4294967295|v>>>16),v=f+(g^E^h)+_[10]+3200236656&4294967295,f=g+(v<<23&4294967295|v>>>9),v=h+(f^g^E)+_[13]+681279174&4294967295,h=f+(v<<4&4294967295|v>>>28),v=E+(h^f^g)+_[0]+3936430074&4294967295,E=h+(v<<11&4294967295|v>>>21),v=g+(E^h^f)+_[3]+3572445317&4294967295,g=E+(v<<16&4294967295|v>>>16),v=f+(g^E^h)+_[6]+76029189&4294967295,f=g+(v<<23&4294967295|v>>>9),v=h+(f^g^E)+_[9]+3654602809&4294967295,h=f+(v<<4&4294967295|v>>>28),v=E+(h^f^g)+_[12]+3873151461&4294967295,E=h+(v<<11&4294967295|v>>>21),v=g+(E^h^f)+_[15]+530742520&4294967295,g=E+(v<<16&4294967295|v>>>16),v=f+(g^E^h)+_[2]+3299628645&4294967295,f=g+(v<<23&4294967295|v>>>9),v=h+(g^(f|~E))+_[0]+4096336452&4294967295,h=f+(v<<6&4294967295|v>>>26),v=E+(f^(h|~g))+_[7]+1126891415&4294967295,E=h+(v<<10&4294967295|v>>>22),v=g+(h^(E|~f))+_[14]+2878612391&4294967295,g=E+(v<<15&4294967295|v>>>17),v=f+(E^(g|~h))+_[5]+4237533241&4294967295,f=g+(v<<21&4294967295|v>>>11),v=h+(g^(f|~E))+_[12]+1700485571&4294967295,h=f+(v<<6&4294967295|v>>>26),v=E+(f^(h|~g))+_[3]+2399980690&4294967295,E=h+(v<<10&4294967295|v>>>22),v=g+(h^(E|~f))+_[10]+4293915773&4294967295,g=E+(v<<15&4294967295|v>>>17),v=f+(E^(g|~h))+_[1]+2240044497&4294967295,f=g+(v<<21&4294967295|v>>>11),v=h+(g^(f|~E))+_[8]+1873313359&4294967295,h=f+(v<<6&4294967295|v>>>26),v=E+(f^(h|~g))+_[15]+4264355552&4294967295,E=h+(v<<10&4294967295|v>>>22),v=g+(h^(E|~f))+_[6]+2734768916&4294967295,g=E+(v<<15&4294967295|v>>>17),v=f+(E^(g|~h))+_[13]+1309151649&4294967295,f=g+(v<<21&4294967295|v>>>11),v=h+(g^(f|~E))+_[4]+4149444226&4294967295,h=f+(v<<6&4294967295|v>>>26),v=E+(f^(h|~g))+_[11]+3174756917&4294967295,E=h+(v<<10&4294967295|v>>>22),v=g+(h^(E|~f))+_[2]+718787259&4294967295,g=E+(v<<15&4294967295|v>>>17),v=f+(E^(g|~h))+_[9]+3951481745&4294967295,m.g[0]=m.g[0]+h&4294967295,m.g[1]=m.g[1]+(g+(v<<21&4294967295|v>>>11))&4294967295,m.g[2]=m.g[2]+g&4294967295,m.g[3]=m.g[3]+E&4294967295}r.prototype.v=function(m,h){h===void 0&&(h=m.length);let f=h-this.blockSize,_=this.C,g=this.h,E=0;for(;E<h;){if(g==0)for(;E<=f;)i(this,m,E),E+=this.blockSize;if(typeof m=="string"){for(;E<h;)if(_[g++]=m.charCodeAt(E++),g==this.blockSize){i(this,_),g=0;break}}else for(;E<h;)if(_[g++]=m[E++],g==this.blockSize){i(this,_),g=0;break}}this.h=g,this.o+=h},r.prototype.A=function(){var m=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);m[0]=128;for(var h=1;h<m.length-8;++h)m[h]=0;h=this.o*8;for(var f=m.length-8;f<m.length;++f)m[f]=h&255,h/=256;for(this.v(m),m=Array(16),h=0,f=0;f<4;++f)for(let _=0;_<32;_+=8)m[h++]=this.g[f]>>>_&255;return m};function s(m,h){var f=c;return Object.prototype.hasOwnProperty.call(f,m)?f[m]:f[m]=h(m)}function a(m,h){this.h=h;let f=[],_=!0;for(let g=m.length-1;g>=0;g--){let E=m[g]|0;_&&E==h||(f[g]=E,_=!1)}this.g=f}var c={};function l(m){return-128<=m&&m<128?s(m,function(h){return new a([h|0],h<0?-1:0)}):new a([m|0],m<0?-1:0)}function p(m){if(isNaN(m)||!isFinite(m))return T;if(m<0)return F(p(-m));let h=[],f=1;for(let _=0;m>=f;_++)h[_]=m/f|0,f*=4294967296;return new a(h,0)}function I(m,h){if(m.length==0)throw Error("number format error: empty string");if(h=h||10,h<2||36<h)throw Error("radix out of range: "+h);if(m.charAt(0)=="-")return F(I(m.substring(1),h));if(m.indexOf("-")>=0)throw Error('number format error: interior "-" character');let f=p(Math.pow(h,8)),_=T;for(let E=0;E<m.length;E+=8){var g=Math.min(8,m.length-E);let v=parseInt(m.substring(E,E+g),h);g<8?(g=p(Math.pow(h,g)),_=_.j(g).add(p(v))):(_=_.j(f),_=_.add(p(v)))}return _}var T=l(0),A=l(1),x=l(16777216);n=a.prototype,n.m=function(){if(H(this))return-F(this).m();let m=0,h=1;for(let f=0;f<this.g.length;f++){let _=this.i(f);m+=(_>=0?_:4294967296+_)*h,h*=4294967296}return m},n.toString=function(m){if(m=m||10,m<2||36<m)throw Error("radix out of range: "+m);if(q(this))return"0";if(H(this))return"-"+F(this).toString(m);let h=p(Math.pow(m,6));var f=this;let _="";for(;;){let g=O(f,h).g;f=J(f,g.j(h));let E=((f.g.length>0?f.g[0]:f.h)>>>0).toString(m);if(f=g,q(f))return E+_;for(;E.length<6;)E="0"+E;_=E+_}},n.i=function(m){return m<0?0:m<this.g.length?this.g[m]:this.h};function q(m){if(m.h!=0)return!1;for(let h=0;h<m.g.length;h++)if(m.g[h]!=0)return!1;return!0}function H(m){return m.h==-1}n.l=function(m){return m=J(this,m),H(m)?-1:q(m)?0:1};function F(m){let h=m.g.length,f=[];for(let _=0;_<h;_++)f[_]=~m.g[_];return new a(f,~m.h).add(A)}n.abs=function(){return H(this)?F(this):this},n.add=function(m){let h=Math.max(this.g.length,m.g.length),f=[],_=0;for(let g=0;g<=h;g++){let E=_+(this.i(g)&65535)+(m.i(g)&65535),v=(E>>>16)+(this.i(g)>>>16)+(m.i(g)>>>16);_=v>>>16,E&=65535,v&=65535,f[g]=v<<16|E}return new a(f,f[f.length-1]&-2147483648?-1:0)};function J(m,h){return m.add(F(h))}n.j=function(m){if(q(this)||q(m))return T;if(H(this))return H(m)?F(this).j(F(m)):F(F(this).j(m));if(H(m))return F(this.j(F(m)));if(this.l(x)<0&&m.l(x)<0)return p(this.m()*m.m());let h=this.g.length+m.g.length,f=[];for(var _=0;_<2*h;_++)f[_]=0;for(_=0;_<this.g.length;_++)for(let g=0;g<m.g.length;g++){let E=this.i(_)>>>16,v=this.i(_)&65535,W=m.i(g)>>>16,$=m.i(g)&65535;f[2*_+2*g]+=v*$,L(f,2*_+2*g),f[2*_+2*g+1]+=E*$,L(f,2*_+2*g+1),f[2*_+2*g+1]+=v*W,L(f,2*_+2*g+1),f[2*_+2*g+2]+=E*W,L(f,2*_+2*g+2)}for(m=0;m<h;m++)f[m]=f[2*m+1]<<16|f[2*m];for(m=h;m<2*h;m++)f[m]=0;return new a(f,0)};function L(m,h){for(;(m[h]&65535)!=m[h];)m[h+1]+=m[h]>>>16,m[h]&=65535,h++}function M(m,h){this.g=m,this.h=h}function O(m,h){if(q(h))throw Error("division by zero");if(q(m))return new M(T,T);if(H(m))return h=O(F(m),h),new M(F(h.g),F(h.h));if(H(h))return h=O(m,F(h)),new M(F(h.g),h.h);if(m.g.length>30){if(H(m)||H(h))throw Error("slowDivide_ only works with positive integers.");for(var f=A,_=h;_.l(m)<=0;)f=D(f),_=D(_);var g=w(f,1),E=w(_,1);for(_=w(_,2),f=w(f,2);!q(_);){var v=E.add(_);v.l(m)<=0&&(g=g.add(f),E=v),_=w(_,1),f=w(f,1)}return h=J(m,g.j(h)),new M(g,h)}for(g=T;m.l(h)>=0;){for(f=Math.max(1,Math.floor(m.m()/h.m())),_=Math.ceil(Math.log(f)/Math.LN2),_=_<=48?1:Math.pow(2,_-48),E=p(f),v=E.j(h);H(v)||v.l(m)>0;)f-=_,E=p(f),v=E.j(h);q(E)&&(E=A),g=g.add(E),m=J(m,v)}return new M(g,m)}n.B=function(m){return O(this,m).h},n.and=function(m){let h=Math.max(this.g.length,m.g.length),f=[];for(let _=0;_<h;_++)f[_]=this.i(_)&m.i(_);return new a(f,this.h&m.h)},n.or=function(m){let h=Math.max(this.g.length,m.g.length),f=[];for(let _=0;_<h;_++)f[_]=this.i(_)|m.i(_);return new a(f,this.h|m.h)},n.xor=function(m){let h=Math.max(this.g.length,m.g.length),f=[];for(let _=0;_<h;_++)f[_]=this.i(_)^m.i(_);return new a(f,this.h^m.h)};function D(m){let h=m.g.length+1,f=[];for(let _=0;_<h;_++)f[_]=m.i(_)<<1|m.i(_-1)>>>31;return new a(f,m.h)}function w(m,h){let f=h>>5;h%=32;let _=m.g.length-f,g=[];for(let E=0;E<_;E++)g[E]=h>0?m.i(E+f)>>>h|m.i(E+f+1)<<32-h:m.i(E+f);return new a(g,m.h)}r.prototype.digest=r.prototype.A,r.prototype.reset=r.prototype.u,r.prototype.update=r.prototype.v,Oa=dd.Md5=r,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.B,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=p,a.fromString=I,xt=dd.Integer=a}).apply(typeof hd<"u"?hd:typeof self<"u"?self:typeof window<"u"?window:{});var As=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},Ot={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Va,w_,tr,La,ri,bs,Ma,Fa,Ua;(function(){var n,e=Object.defineProperty;function t(o){o=[typeof globalThis=="object"&&globalThis,o,typeof window=="object"&&window,typeof self=="object"&&self,typeof As=="object"&&As];for(var u=0;u<o.length;++u){var d=o[u];if(d&&d.Math==Math)return d}throw Error("Cannot find global object")}var r=t(this);function i(o,u){if(u)e:{var d=r;o=o.split(".");for(var y=0;y<o.length-1;y++){var b=o[y];if(!(b in d))break e;d=d[b]}o=o[o.length-1],y=d[o],u=u(y),u!=y&&u!=null&&e(d,o,{configurable:!0,writable:!0,value:u})}}i("Symbol.dispose",function(o){return o||Symbol("Symbol.dispose")}),i("Array.prototype.values",function(o){return o||function(){return this[Symbol.iterator]()}}),i("Object.entries",function(o){return o||function(u){var d=[],y;for(y in u)Object.prototype.hasOwnProperty.call(u,y)&&d.push([y,u[y]]);return d}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var s=s||{},a=this||self;function c(o){var u=typeof o;return u=="object"&&o!=null||u=="function"}function l(o,u,d){return o.call.apply(o.bind,arguments)}function p(o,u,d){return p=l,p.apply(null,arguments)}function I(o,u){var d=Array.prototype.slice.call(arguments,1);return function(){var y=d.slice();return y.push.apply(y,arguments),o.apply(this,y)}}function T(o,u){function d(){}d.prototype=u.prototype,o.Z=u.prototype,o.prototype=new d,o.prototype.constructor=o,o.Ob=function(y,b,P){for(var j=Array(arguments.length-2),de=2;de<arguments.length;de++)j[de-2]=arguments[de];return u.prototype[b].apply(y,j)}}var A=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?o=>o&&AsyncContext.Snapshot.wrap(o):o=>o;function x(o){let u=o.length;if(u>0){let d=Array(u);for(let y=0;y<u;y++)d[y]=o[y];return d}return[]}function q(o,u){for(let y=1;y<arguments.length;y++){let b=arguments[y];var d=typeof b;if(d=d!="object"?d:b?Array.isArray(b)?"array":d:"null",d=="array"||d=="object"&&typeof b.length=="number"){d=o.length||0;let P=b.length||0;o.length=d+P;for(let j=0;j<P;j++)o[d+j]=b[j]}else o.push(b)}}class H{constructor(u,d){this.i=u,this.j=d,this.h=0,this.g=null}get(){let u;return this.h>0?(this.h--,u=this.g,this.g=u.next,u.next=null):u=this.i(),u}}function F(o){a.setTimeout(()=>{throw o},0)}function J(){var o=m;let u=null;return o.g&&(u=o.g,o.g=o.g.next,o.g||(o.h=null),u.next=null),u}class L{constructor(){this.h=this.g=null}add(u,d){let y=M.get();y.set(u,d),this.h?this.h.next=y:this.g=y,this.h=y}}var M=new H(()=>new O,o=>o.reset());class O{constructor(){this.next=this.g=this.h=null}set(u,d){this.h=u,this.g=d,this.next=null}reset(){this.next=this.g=this.h=null}}let D,w=!1,m=new L,h=()=>{let o=Promise.resolve(void 0);D=()=>{o.then(f)}};function f(){for(var o;o=J();){try{o.h.call(o.g)}catch(d){F(d)}var u=M;u.j(o),u.h<100&&(u.h++,o.next=u.g,u.g=o)}w=!1}function _(){this.u=this.u,this.C=this.C}_.prototype.u=!1,_.prototype.dispose=function(){this.u||(this.u=!0,this.N())},_.prototype[Symbol.dispose]=function(){this.dispose()},_.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function g(o,u){this.type=o,this.g=this.target=u,this.defaultPrevented=!1}g.prototype.h=function(){this.defaultPrevented=!0};var E=(function(){if(!a.addEventListener||!Object.defineProperty)return!1;var o=!1,u=Object.defineProperty({},"passive",{get:function(){o=!0}});try{let d=()=>{};a.addEventListener("test",d,u),a.removeEventListener("test",d,u)}catch{}return o})();function v(o){return/^[\s\xa0]*$/.test(o)}function W(o,u){g.call(this,o?o.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,o&&this.init(o,u)}T(W,g),W.prototype.init=function(o,u){let d=this.type=o.type,y=o.changedTouches&&o.changedTouches.length?o.changedTouches[0]:null;this.target=o.target||o.srcElement,this.g=u,u=o.relatedTarget,u||(d=="mouseover"?u=o.fromElement:d=="mouseout"&&(u=o.toElement)),this.relatedTarget=u,y?(this.clientX=y.clientX!==void 0?y.clientX:y.pageX,this.clientY=y.clientY!==void 0?y.clientY:y.pageY,this.screenX=y.screenX||0,this.screenY=y.screenY||0):(this.clientX=o.clientX!==void 0?o.clientX:o.pageX,this.clientY=o.clientY!==void 0?o.clientY:o.pageY,this.screenX=o.screenX||0,this.screenY=o.screenY||0),this.button=o.button,this.key=o.key||"",this.ctrlKey=o.ctrlKey,this.altKey=o.altKey,this.shiftKey=o.shiftKey,this.metaKey=o.metaKey,this.pointerId=o.pointerId||0,this.pointerType=o.pointerType,this.state=o.state,this.i=o,o.defaultPrevented&&W.Z.h.call(this)},W.prototype.h=function(){W.Z.h.call(this);let o=this.i;o.preventDefault?o.preventDefault():o.returnValue=!1};var $="closure_listenable_"+(Math.random()*1e6|0),ce=0;function Z(o,u,d,y,b){this.listener=o,this.proxy=null,this.src=u,this.type=d,this.capture=!!y,this.ha=b,this.key=++ce,this.da=this.fa=!1}function ye(o){o.da=!0,o.listener=null,o.proxy=null,o.src=null,o.ha=null}function ne(o,u,d){for(let y in o)u.call(d,o[y],y,o)}function oe(o,u){for(let d in o)u.call(void 0,o[d],d,o)}function Y(o){let u={};for(let d in o)u[d]=o[d];return u}let Pe="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function we(o,u){let d,y;for(let b=1;b<arguments.length;b++){y=arguments[b];for(d in y)o[d]=y[d];for(let P=0;P<Pe.length;P++)d=Pe[P],Object.prototype.hasOwnProperty.call(y,d)&&(o[d]=y[d])}}function Ce(o){this.src=o,this.g={},this.h=0}Ce.prototype.add=function(o,u,d,y,b){let P=o.toString();o=this.g[P],o||(o=this.g[P]=[],this.h++);let j=R(o,u,y,b);return j>-1?(u=o[j],d||(u.fa=!1)):(u=new Z(u,this.src,P,!!y,b),u.fa=d,o.push(u)),u};function N(o,u){let d=u.type;if(d in o.g){var y=o.g[d],b=Array.prototype.indexOf.call(y,u,void 0),P;(P=b>=0)&&Array.prototype.splice.call(y,b,1),P&&(ye(u),o.g[d].length==0&&(delete o.g[d],o.h--))}}function R(o,u,d,y){for(let b=0;b<o.length;++b){let P=o[b];if(!P.da&&P.listener==u&&P.capture==!!d&&P.ha==y)return b}return-1}var S="closure_lm_"+(Math.random()*1e6|0),k={};function C(o,u,d,y,b){if(y&&y.once)return z(o,u,d,y,b);if(Array.isArray(u)){for(let P=0;P<u.length;P++)C(o,u[P],d,y,b);return null}return d=rt(d),o&&o[$]?o.J(u,d,c(y)?!!y.capture:!!y,b):B(o,u,d,!1,y,b)}function B(o,u,d,y,b,P){if(!u)throw Error("Invalid event type");let j=c(b)?!!b.capture:!!b,de=he(o);if(de||(o[S]=de=new Ce(o)),d=de.add(u,d,y,j,P),d.proxy)return d;if(y=K(),d.proxy=y,y.src=o,y.listener=d,o.addEventListener)E||(b=j),b===void 0&&(b=!1),o.addEventListener(u.toString(),y,b);else if(o.attachEvent)o.attachEvent(X(u.toString()),y);else if(o.addListener&&o.removeListener)o.addListener(y);else throw Error("addEventListener and attachEvent are unavailable.");return d}function K(){function o(d){return u.call(o.src,o.listener,d)}let u=ue;return o}function z(o,u,d,y,b){if(Array.isArray(u)){for(let P=0;P<u.length;P++)z(o,u[P],d,y,b);return null}return d=rt(d),o&&o[$]?o.K(u,d,c(y)?!!y.capture:!!y,b):B(o,u,d,!0,y,b)}function te(o,u,d,y,b){if(Array.isArray(u))for(var P=0;P<u.length;P++)te(o,u[P],d,y,b);else y=c(y)?!!y.capture:!!y,d=rt(d),o&&o[$]?(o=o.i,P=String(u).toString(),P in o.g&&(u=o.g[P],d=R(u,d,y,b),d>-1&&(ye(u[d]),Array.prototype.splice.call(u,d,1),u.length==0&&(delete o.g[P],o.h--)))):o&&(o=he(o))&&(u=o.g[u.toString()],o=-1,u&&(o=R(u,d,y,b)),(d=o>-1?u[o]:null)&&ee(d))}function ee(o){if(typeof o!="number"&&o&&!o.da){var u=o.src;if(u&&u[$])N(u.i,o);else{var d=o.type,y=o.proxy;u.removeEventListener?u.removeEventListener(d,y,o.capture):u.detachEvent?u.detachEvent(X(d),y):u.addListener&&u.removeListener&&u.removeListener(y),(d=he(u))?(N(d,o),d.h==0&&(d.src=null,u[S]=null)):ye(o)}}}function X(o){return o in k?k[o]:k[o]="on"+o}function ue(o,u){if(o.da)o=!0;else{u=new W(u,this);let d=o.listener,y=o.ha||o.src;o.fa&&ee(o),o=d.call(y,u)}return o}function he(o){return o=o[S],o instanceof Ce?o:null}var Te="__closure_events_fn_"+(Math.random()*1e9>>>0);function rt(o){return typeof o=="function"?o:(o[Te]||(o[Te]=function(u){return o.handleEvent(u)}),o[Te])}function Ie(){_.call(this),this.i=new Ce(this),this.M=this,this.G=null}T(Ie,_),Ie.prototype[$]=!0,Ie.prototype.removeEventListener=function(o,u,d,y){te(this,o,u,d,y)};function Se(o,u){var d,y=o.G;if(y)for(d=[];y;y=y.G)d.push(y);if(o=o.M,y=u.type||u,typeof u=="string")u=new g(u,o);else if(u instanceof g)u.target=u.target||o;else{var b=u;u=new g(y,o),we(u,b)}b=!0;let P,j;if(d)for(j=d.length-1;j>=0;j--)P=u.g=d[j],b=Ae(P,y,!0,u)&&b;if(P=u.g=o,b=Ae(P,y,!0,u)&&b,b=Ae(P,y,!1,u)&&b,d)for(j=0;j<d.length;j++)P=u.g=d[j],b=Ae(P,y,!1,u)&&b}Ie.prototype.N=function(){if(Ie.Z.N.call(this),this.i){var o=this.i;for(let u in o.g){let d=o.g[u];for(let y=0;y<d.length;y++)ye(d[y]);delete o.g[u],o.h--}}this.G=null},Ie.prototype.J=function(o,u,d,y){return this.i.add(String(o),u,!1,d,y)},Ie.prototype.K=function(o,u,d,y){return this.i.add(String(o),u,!0,d,y)};function Ae(o,u,d,y){if(u=o.i.g[String(u)],!u)return!0;u=u.concat();let b=!0;for(let P=0;P<u.length;++P){let j=u[P];if(j&&!j.da&&j.capture==d){let de=j.listener,qe=j.ha||j.src;j.fa&&N(o.i,j),b=de.call(qe,y)!==!1&&b}}return b&&!y.defaultPrevented}function ut(o,u){if(typeof o!="function")if(o&&typeof o.handleEvent=="function")o=p(o.handleEvent,o);else throw Error("Invalid listener argument");return Number(u)>2147483647?-1:a.setTimeout(o,u||0)}function xe(o){o.g=ut(()=>{o.g=null,o.i&&(o.i=!1,xe(o))},o.l);let u=o.h;o.h=null,o.m.apply(null,u)}class Je extends _{constructor(u,d){super(),this.m=u,this.l=d,this.h=null,this.i=!1,this.g=null}j(u){this.h=arguments,this.g?this.i=!0:xe(this)}N(){super.N(),this.g&&(a.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function et(o){_.call(this),this.h=o,this.g={}}T(et,_);var Hn=[];function Mr(o){ne(o.g,function(u,d){this.g.hasOwnProperty(d)&&ee(u)},o),o.g={}}et.prototype.N=function(){et.Z.N.call(this),Mr(this)},et.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var It=a.JSON.stringify,lt=a.JSON.parse,mn=class{stringify(o){return a.JSON.stringify(o,void 0)}parse(o){return a.JSON.parse(o,void 0)}};function Fr(){}function Bl(){}var Ur={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function Jo(){g.call(this,"d")}T(Jo,g);function Yo(){g.call(this,"c")}T(Yo,g);var gn={},ql=null;function is(){return ql=ql||new Ie}gn.Ia="serverreachability";function jl(o){g.call(this,gn.Ia,o)}T(jl,g);function Br(o){let u=is();Se(u,new jl(u))}gn.STAT_EVENT="statevent";function zl(o,u){g.call(this,gn.STAT_EVENT,o),this.stat=u}T(zl,g);function tt(o){let u=is();Se(u,new zl(u,o))}gn.Ja="timingevent";function Gl(o,u){g.call(this,gn.Ja,o),this.size=u}T(Gl,g);function qr(o,u){if(typeof o!="function")throw Error("Fn must not be null and must be a function");return a.setTimeout(function(){o()},u)}function jr(){this.g=!0}jr.prototype.ua=function(){this.g=!1};function Nm(o,u,d,y,b,P){o.info(function(){if(o.g)if(P){var j="",de=P.split("&");for(let ve=0;ve<de.length;ve++){var qe=de[ve].split("=");if(qe.length>1){let je=qe[0];qe=qe[1];let Et=je.split("_");j=Et.length>=2&&Et[1]=="type"?j+(je+"="+qe+"&"):j+(je+"=redacted&")}}}else j=null;else j=P;return"XMLHTTP REQ ("+y+") [attempt "+b+"]: "+u+`
`+d+`
`+j})}function xm(o,u,d,y,b,P,j){o.info(function(){return"XMLHTTP RESP ("+y+") [ attempt "+b+"]: "+u+`
`+d+`
`+P+" "+j})}function Qn(o,u,d,y){o.info(function(){return"XMLHTTP TEXT ("+u+"): "+Vm(o,d)+(y?" "+y:"")})}function Om(o,u){o.info(function(){return"TIMEOUT: "+u})}jr.prototype.info=function(){};function Vm(o,u){if(!o.g)return u;if(!u)return null;try{let P=JSON.parse(u);if(P){for(o=0;o<P.length;o++)if(Array.isArray(P[o])){var d=P[o];if(!(d.length<2)){var y=d[1];if(Array.isArray(y)&&!(y.length<1)){var b=y[0];if(b!="noop"&&b!="stop"&&b!="close")for(let j=1;j<y.length;j++)y[j]=""}}}}return It(P)}catch{return u}}var ss={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},$l={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},Kl;function Xo(){}T(Xo,Fr),Xo.prototype.g=function(){return new XMLHttpRequest},Kl=new Xo;function zr(o){return encodeURIComponent(String(o))}function Lm(o){var u=1;o=o.split(":");let d=[];for(;u>0&&o.length;)d.push(o.shift()),u--;return o.length&&d.push(o.join(":")),d}function Gt(o,u,d,y){this.j=o,this.i=u,this.l=d,this.S=y||1,this.V=new et(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new Wl}function Wl(){this.i=null,this.g="",this.h=!1}var Hl={},Zo={};function ea(o,u,d){o.M=1,o.A=as(vt(u)),o.u=d,o.R=!0,Ql(o,null)}function Ql(o,u){o.F=Date.now(),os(o),o.B=vt(o.A);var d=o.B,y=o.S;Array.isArray(y)||(y=[String(y)]),ch(d.i,"t",y),o.C=0,d=o.j.L,o.h=new Wl,o.g=Sh(o.j,d?u:null,!o.u),o.P>0&&(o.O=new Je(p(o.Y,o,o.g),o.P)),u=o.V,d=o.g,y=o.ba;var b="readystatechange";Array.isArray(b)||(b&&(Hn[0]=b.toString()),b=Hn);for(let P=0;P<b.length;P++){let j=C(d,b[P],y||u.handleEvent,!1,u.h||u);if(!j)break;u.g[j.key]=j}u=o.J?Y(o.J):{},o.u?(o.v||(o.v="POST"),u["Content-Type"]="application/x-www-form-urlencoded",o.g.ea(o.B,o.v,o.u,u)):(o.v="GET",o.g.ea(o.B,o.v,null,u)),Br(),Nm(o.i,o.v,o.B,o.l,o.S,o.u)}Gt.prototype.ba=function(o){o=o.target;let u=this.O;u&&Wt(o)==3?u.j():this.Y(o)},Gt.prototype.Y=function(o){try{if(o==this.g)e:{let de=Wt(this.g),qe=this.g.ya(),ve=this.g.ca();if(!(de<3)&&(de!=3||this.g&&(this.h.h||this.g.la()||mh(this.g)))){this.K||de!=4||qe==7||(qe==8||ve<=0?Br(3):Br(2)),ta(this);var u=this.g.ca();this.X=u;var d=Mm(this);if(this.o=u==200,xm(this.i,this.v,this.B,this.l,this.S,de,u),this.o){if(this.U&&!this.L){t:{if(this.g){var y,b=this.g;if((y=b.g?b.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!v(y)){var P=y;break t}}P=null}if(o=P)Qn(this.i,this.l,o,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,na(this,o);else{this.o=!1,this.m=3,tt(12),_n(this),Gr(this);break e}}if(this.R){o=!0;let je;for(;!this.K&&this.C<d.length;)if(je=Fm(this,d),je==Zo){de==4&&(this.m=4,tt(14),o=!1),Qn(this.i,this.l,null,"[Incomplete Response]");break}else if(je==Hl){this.m=4,tt(15),Qn(this.i,this.l,d,"[Invalid Chunk]"),o=!1;break}else Qn(this.i,this.l,je,null),na(this,je);if(Jl(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),de!=4||d.length!=0||this.h.h||(this.m=1,tt(16),o=!1),this.o=this.o&&o,!o)Qn(this.i,this.l,d,"[Invalid Chunked Response]"),_n(this),Gr(this);else if(d.length>0&&!this.W){this.W=!0;var j=this.j;j.g==this&&j.aa&&!j.P&&(j.j.info("Great, no buffering proxy detected. Bytes received: "+d.length),ua(j),j.P=!0,tt(11))}}else Qn(this.i,this.l,d,null),na(this,d);de==4&&_n(this),this.o&&!this.K&&(de==4?Eh(this.j,this):(this.o=!1,os(this)))}else Xm(this.g),u==400&&d.indexOf("Unknown SID")>0?(this.m=3,tt(12)):(this.m=0,tt(13)),_n(this),Gr(this)}}}catch{}finally{}};function Mm(o){if(!Jl(o))return o.g.la();let u=mh(o.g);if(u==="")return"";let d="",y=u.length,b=Wt(o.g)==4;if(!o.h.i){if(typeof TextDecoder>"u")return _n(o),Gr(o),"";o.h.i=new a.TextDecoder}for(let P=0;P<y;P++)o.h.h=!0,d+=o.h.i.decode(u[P],{stream:!(b&&P==y-1)});return u.length=0,o.h.g+=d,o.C=0,o.h.g}function Jl(o){return o.g?o.v=="GET"&&o.M!=2&&o.j.Aa:!1}function Fm(o,u){var d=o.C,y=u.indexOf(`
`,d);return y==-1?Zo:(d=Number(u.substring(d,y)),isNaN(d)?Hl:(y+=1,y+d>u.length?Zo:(u=u.slice(y,y+d),o.C=y+d,u)))}Gt.prototype.cancel=function(){this.K=!0,_n(this)};function os(o){o.T=Date.now()+o.H,Yl(o,o.H)}function Yl(o,u){if(o.D!=null)throw Error("WatchDog timer not null");o.D=qr(p(o.aa,o),u)}function ta(o){o.D&&(a.clearTimeout(o.D),o.D=null)}Gt.prototype.aa=function(){this.D=null;let o=Date.now();o-this.T>=0?(Om(this.i,this.B),this.M!=2&&(Br(),tt(17)),_n(this),this.m=2,Gr(this)):Yl(this,this.T-o)};function Gr(o){o.j.I==0||o.K||Eh(o.j,o)}function _n(o){ta(o);var u=o.O;u&&typeof u.dispose=="function"&&u.dispose(),o.O=null,Mr(o.V),o.g&&(u=o.g,o.g=null,u.abort(),u.dispose())}function na(o,u){try{var d=o.j;if(d.I!=0&&(d.g==o||ra(d.h,o))){if(!o.L&&ra(d.h,o)&&d.I==3){try{var y=d.Ba.g.parse(u)}catch{y=null}if(Array.isArray(y)&&y.length==3){var b=y;if(b[0]==0){e:if(!d.v){if(d.g)if(d.g.F+3e3<o.F)fs(d),hs(d);else break e;ca(d),tt(18)}}else d.xa=b[1],0<d.xa-d.K&&b[2]<37500&&d.F&&d.A==0&&!d.C&&(d.C=qr(p(d.Va,d),6e3));eh(d.h)<=1&&d.ta&&(d.ta=void 0)}else wn(d,11)}else if((o.L||d.g==o)&&fs(d),!v(u))for(b=d.Ba.g.parse(u),u=0;u<b.length;u++){let ve=b[u],je=ve[0];if(!(je<=d.K))if(d.K=je,ve=ve[1],d.I==2)if(ve[0]=="c"){d.M=ve[1],d.ba=ve[2];let Et=ve[3];Et!=null&&(d.ka=Et,d.j.info("VER="+d.ka));let In=ve[4];In!=null&&(d.za=In,d.j.info("SVER="+d.za));let Ht=ve[5];Ht!=null&&typeof Ht=="number"&&Ht>0&&(y=1.5*Ht,d.O=y,d.j.info("backChannelRequestTimeoutMs_="+y)),y=d;let Qt=o.g;if(Qt){let ms=Qt.g?Qt.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(ms){var P=y.h;P.g||ms.indexOf("spdy")==-1&&ms.indexOf("quic")==-1&&ms.indexOf("h2")==-1||(P.j=P.l,P.g=new Set,P.h&&(ia(P,P.h),P.h=null))}if(y.G){let la=Qt.g?Qt.g.getResponseHeader("X-HTTP-Session-Id"):null;la&&(y.wa=la,Re(y.J,y.G,la))}}d.I=3,d.l&&d.l.ra(),d.aa&&(d.T=Date.now()-o.F,d.j.info("Handshake RTT: "+d.T+"ms")),y=d;var j=o;if(y.na=bh(y,y.L?y.ba:null,y.W),j.L){th(y.h,j);var de=j,qe=y.O;qe&&(de.H=qe),de.D&&(ta(de),os(de)),y.g=j}else Ih(y);d.i.length>0&&ds(d)}else ve[0]!="stop"&&ve[0]!="close"||wn(d,7);else d.I==3&&(ve[0]=="stop"||ve[0]=="close"?ve[0]=="stop"?wn(d,7):aa(d):ve[0]!="noop"&&d.l&&d.l.qa(ve),d.A=0)}}Br(4)}catch{}}var Um=class{constructor(o,u){this.g=o,this.map=u}};function Xl(o){this.l=o||10,a.PerformanceNavigationTiming?(o=a.performance.getEntriesByType("navigation"),o=o.length>0&&(o[0].nextHopProtocol=="hq"||o[0].nextHopProtocol=="h2")):o=!!(a.chrome&&a.chrome.loadTimes&&a.chrome.loadTimes()&&a.chrome.loadTimes().wasFetchedViaSpdy),this.j=o?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function Zl(o){return o.h?!0:o.g?o.g.size>=o.j:!1}function eh(o){return o.h?1:o.g?o.g.size:0}function ra(o,u){return o.h?o.h==u:o.g?o.g.has(u):!1}function ia(o,u){o.g?o.g.add(u):o.h=u}function th(o,u){o.h&&o.h==u?o.h=null:o.g&&o.g.has(u)&&o.g.delete(u)}Xl.prototype.cancel=function(){if(this.i=nh(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let o of this.g.values())o.cancel();this.g.clear()}};function nh(o){if(o.h!=null)return o.i.concat(o.h.G);if(o.g!=null&&o.g.size!==0){let u=o.i;for(let d of o.g.values())u=u.concat(d.G);return u}return x(o.i)}var rh=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Bm(o,u){if(o){o=o.split("&");for(let d=0;d<o.length;d++){let y=o[d].indexOf("="),b,P=null;y>=0?(b=o[d].substring(0,y),P=o[d].substring(y+1)):b=o[d],u(b,P?decodeURIComponent(P.replace(/\+/g," ")):"")}}}function $t(o){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let u;o instanceof $t?(this.l=o.l,$r(this,o.j),this.o=o.o,this.g=o.g,Kr(this,o.u),this.h=o.h,sa(this,uh(o.i)),this.m=o.m):o&&(u=String(o).match(rh))?(this.l=!1,$r(this,u[1]||"",!0),this.o=Wr(u[2]||""),this.g=Wr(u[3]||"",!0),Kr(this,u[4]),this.h=Wr(u[5]||"",!0),sa(this,u[6]||"",!0),this.m=Wr(u[7]||"")):(this.l=!1,this.i=new Qr(null,this.l))}$t.prototype.toString=function(){let o=[];var u=this.j;u&&o.push(Hr(u,ih,!0),":");var d=this.g;return(d||u=="file")&&(o.push("//"),(u=this.o)&&o.push(Hr(u,ih,!0),"@"),o.push(zr(d).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),d=this.u,d!=null&&o.push(":",String(d))),(d=this.h)&&(this.g&&d.charAt(0)!="/"&&o.push("/"),o.push(Hr(d,d.charAt(0)=="/"?zm:jm,!0))),(d=this.i.toString())&&o.push("?",d),(d=this.m)&&o.push("#",Hr(d,$m)),o.join("")},$t.prototype.resolve=function(o){let u=vt(this),d=!!o.j;d?$r(u,o.j):d=!!o.o,d?u.o=o.o:d=!!o.g,d?u.g=o.g:d=o.u!=null;var y=o.h;if(d)Kr(u,o.u);else if(d=!!o.h){if(y.charAt(0)!="/")if(this.g&&!this.h)y="/"+y;else{var b=u.h.lastIndexOf("/");b!=-1&&(y=u.h.slice(0,b+1)+y)}if(b=y,b==".."||b==".")y="";else if(b.indexOf("./")!=-1||b.indexOf("/.")!=-1){y=b.lastIndexOf("/",0)==0,b=b.split("/");let P=[];for(let j=0;j<b.length;){let de=b[j++];de=="."?y&&j==b.length&&P.push(""):de==".."?((P.length>1||P.length==1&&P[0]!="")&&P.pop(),y&&j==b.length&&P.push("")):(P.push(de),y=!0)}y=P.join("/")}else y=b}return d?u.h=y:d=o.i.toString()!=="",d?sa(u,uh(o.i)):d=!!o.m,d&&(u.m=o.m),u};function vt(o){return new $t(o)}function $r(o,u,d){o.j=d?Wr(u,!0):u,o.j&&(o.j=o.j.replace(/:$/,""))}function Kr(o,u){if(u){if(u=Number(u),isNaN(u)||u<0)throw Error("Bad port number "+u);o.u=u}else o.u=null}function sa(o,u,d){u instanceof Qr?(o.i=u,Km(o.i,o.l)):(d||(u=Hr(u,Gm)),o.i=new Qr(u,o.l))}function Re(o,u,d){o.i.set(u,d)}function as(o){return Re(o,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),o}function Wr(o,u){return o?u?decodeURI(o.replace(/%25/g,"%2525")):decodeURIComponent(o):""}function Hr(o,u,d){return typeof o=="string"?(o=encodeURI(o).replace(u,qm),d&&(o=o.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),o):null}function qm(o){return o=o.charCodeAt(0),"%"+(o>>4&15).toString(16)+(o&15).toString(16)}var ih=/[#\/\?@]/g,jm=/[#\?:]/g,zm=/[#\?]/g,Gm=/[#\?@]/g,$m=/#/g;function Qr(o,u){this.h=this.g=null,this.i=o||null,this.j=!!u}function yn(o){o.g||(o.g=new Map,o.h=0,o.i&&Bm(o.i,function(u,d){o.add(decodeURIComponent(u.replace(/\+/g," ")),d)}))}n=Qr.prototype,n.add=function(o,u){yn(this),this.i=null,o=Jn(this,o);let d=this.g.get(o);return d||this.g.set(o,d=[]),d.push(u),this.h+=1,this};function sh(o,u){yn(o),u=Jn(o,u),o.g.has(u)&&(o.i=null,o.h-=o.g.get(u).length,o.g.delete(u))}function oh(o,u){return yn(o),u=Jn(o,u),o.g.has(u)}n.forEach=function(o,u){yn(this),this.g.forEach(function(d,y){d.forEach(function(b){o.call(u,b,y,this)},this)},this)};function ah(o,u){yn(o);let d=[];if(typeof u=="string")oh(o,u)&&(d=d.concat(o.g.get(Jn(o,u))));else for(o=Array.from(o.g.values()),u=0;u<o.length;u++)d=d.concat(o[u]);return d}n.set=function(o,u){return yn(this),this.i=null,o=Jn(this,o),oh(this,o)&&(this.h-=this.g.get(o).length),this.g.set(o,[u]),this.h+=1,this},n.get=function(o,u){return o?(o=ah(this,o),o.length>0?String(o[0]):u):u};function ch(o,u,d){sh(o,u),d.length>0&&(o.i=null,o.g.set(Jn(o,u),x(d)),o.h+=d.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";let o=[],u=Array.from(this.g.keys());for(let y=0;y<u.length;y++){var d=u[y];let b=zr(d);d=ah(this,d);for(let P=0;P<d.length;P++){let j=b;d[P]!==""&&(j+="="+zr(d[P])),o.push(j)}}return this.i=o.join("&")};function uh(o){let u=new Qr;return u.i=o.i,o.g&&(u.g=new Map(o.g),u.h=o.h),u}function Jn(o,u){return u=String(u),o.j&&(u=u.toLowerCase()),u}function Km(o,u){u&&!o.j&&(yn(o),o.i=null,o.g.forEach(function(d,y){let b=y.toLowerCase();y!=b&&(sh(this,y),ch(this,b,d))},o)),o.j=u}function Wm(o,u){let d=new jr;if(a.Image){let y=new Image;y.onload=I(Kt,d,"TestLoadImage: loaded",!0,u,y),y.onerror=I(Kt,d,"TestLoadImage: error",!1,u,y),y.onabort=I(Kt,d,"TestLoadImage: abort",!1,u,y),y.ontimeout=I(Kt,d,"TestLoadImage: timeout",!1,u,y),a.setTimeout(function(){y.ontimeout&&y.ontimeout()},1e4),y.src=o}else u(!1)}function Hm(o,u){let d=new jr,y=new AbortController,b=setTimeout(()=>{y.abort(),Kt(d,"TestPingServer: timeout",!1,u)},1e4);fetch(o,{signal:y.signal}).then(P=>{clearTimeout(b),P.ok?Kt(d,"TestPingServer: ok",!0,u):Kt(d,"TestPingServer: server error",!1,u)}).catch(()=>{clearTimeout(b),Kt(d,"TestPingServer: error",!1,u)})}function Kt(o,u,d,y,b){try{b&&(b.onload=null,b.onerror=null,b.onabort=null,b.ontimeout=null),y(d)}catch{}}function Qm(){this.g=new mn}function cs(o){this.i=o.Sb||null,this.h=o.ab||!1}T(cs,Fr),cs.prototype.g=function(){return new us(this.i,this.h)};function us(o,u){Ie.call(this),this.H=o,this.o=u,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}T(us,Ie),n=us.prototype,n.open=function(o,u){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=o,this.D=u,this.readyState=1,Yr(this)},n.send=function(o){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;let u={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};o&&(u.body=o),(this.H||a).fetch(new Request(this.D,u)).then(this.Pa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,Jr(this)),this.readyState=0},n.Pa=function(o){if(this.g&&(this.l=o,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=o.headers,this.readyState=2,Yr(this)),this.g&&(this.readyState=3,Yr(this),this.g)))if(this.responseType==="arraybuffer")o.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof a.ReadableStream<"u"&&"body"in o){if(this.j=o.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;lh(this)}else o.text().then(this.Oa.bind(this),this.ga.bind(this))};function lh(o){o.j.read().then(o.Ma.bind(o)).catch(o.ga.bind(o))}n.Ma=function(o){if(this.g){if(this.o&&o.value)this.response.push(o.value);else if(!this.o){var u=o.value?o.value:new Uint8Array(0);(u=this.B.decode(u,{stream:!o.done}))&&(this.response=this.responseText+=u)}o.done?Jr(this):Yr(this),this.readyState==3&&lh(this)}},n.Oa=function(o){this.g&&(this.response=this.responseText=o,Jr(this))},n.Na=function(o){this.g&&(this.response=o,Jr(this))},n.ga=function(){this.g&&Jr(this)};function Jr(o){o.readyState=4,o.l=null,o.j=null,o.B=null,Yr(o)}n.setRequestHeader=function(o,u){this.A.append(o,u)},n.getResponseHeader=function(o){return this.h&&this.h.get(o.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";let o=[],u=this.h.entries();for(var d=u.next();!d.done;)d=d.value,o.push(d[0]+": "+d[1]),d=u.next();return o.join(`\r
`)};function Yr(o){o.onreadystatechange&&o.onreadystatechange.call(o)}Object.defineProperty(us.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(o){this.m=o?"include":"same-origin"}});function hh(o){let u="";return ne(o,function(d,y){u+=y,u+=":",u+=d,u+=`\r
`}),u}function oa(o,u,d){e:{for(y in d){var y=!1;break e}y=!0}y||(d=hh(d),typeof o=="string"?d!=null&&zr(d):Re(o,u,d))}function De(o){Ie.call(this),this.headers=new Map,this.L=o||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}T(De,Ie);var Jm=/^https?$/i,Ym=["POST","PUT"];n=De.prototype,n.Fa=function(o){this.H=o},n.ea=function(o,u,d,y){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+o);u=u?u.toUpperCase():"GET",this.D=o,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():Kl.g(),this.g.onreadystatechange=A(p(this.Ca,this));try{this.B=!0,this.g.open(u,String(o),!0),this.B=!1}catch(P){dh(this,P);return}if(o=d||"",d=new Map(this.headers),y)if(Object.getPrototypeOf(y)===Object.prototype)for(var b in y)d.set(b,y[b]);else if(typeof y.keys=="function"&&typeof y.get=="function")for(let P of y.keys())d.set(P,y.get(P));else throw Error("Unknown input type for opt_headers: "+String(y));y=Array.from(d.keys()).find(P=>P.toLowerCase()=="content-type"),b=a.FormData&&o instanceof a.FormData,!(Array.prototype.indexOf.call(Ym,u,void 0)>=0)||y||b||d.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[P,j]of d)this.g.setRequestHeader(P,j);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(o),this.v=!1}catch(P){dh(this,P)}};function dh(o,u){o.h=!1,o.g&&(o.j=!0,o.g.abort(),o.j=!1),o.l=u,o.o=5,fh(o),ls(o)}function fh(o){o.A||(o.A=!0,Se(o,"complete"),Se(o,"error"))}n.abort=function(o){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=o||7,Se(this,"complete"),Se(this,"abort"),ls(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),ls(this,!0)),De.Z.N.call(this)},n.Ca=function(){this.u||(this.B||this.v||this.j?ph(this):this.Xa())},n.Xa=function(){ph(this)};function ph(o){if(o.h&&typeof s<"u"){if(o.v&&Wt(o)==4)setTimeout(o.Ca.bind(o),0);else if(Se(o,"readystatechange"),Wt(o)==4){o.h=!1;try{let P=o.ca();e:switch(P){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var u=!0;break e;default:u=!1}var d;if(!(d=u)){var y;if(y=P===0){let j=String(o.D).match(rh)[1]||null;!j&&a.self&&a.self.location&&(j=a.self.location.protocol.slice(0,-1)),y=!Jm.test(j?j.toLowerCase():"")}d=y}if(d)Se(o,"complete"),Se(o,"success");else{o.o=6;try{var b=Wt(o)>2?o.g.statusText:""}catch{b=""}o.l=b+" ["+o.ca()+"]",fh(o)}}finally{ls(o)}}}}function ls(o,u){if(o.g){o.m&&(clearTimeout(o.m),o.m=null);let d=o.g;o.g=null,u||Se(o,"ready");try{d.onreadystatechange=null}catch{}}}n.isActive=function(){return!!this.g};function Wt(o){return o.g?o.g.readyState:0}n.ca=function(){try{return Wt(this)>2?this.g.status:-1}catch{return-1}},n.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.La=function(o){if(this.g){var u=this.g.responseText;return o&&u.indexOf(o)==0&&(u=u.substring(o.length)),lt(u)}};function mh(o){try{if(!o.g)return null;if("response"in o.g)return o.g.response;switch(o.F){case"":case"text":return o.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in o.g)return o.g.mozResponseArrayBuffer}return null}catch{return null}}function Xm(o){let u={};o=(o.g&&Wt(o)>=2&&o.g.getAllResponseHeaders()||"").split(`\r
`);for(let y=0;y<o.length;y++){if(v(o[y]))continue;var d=Lm(o[y]);let b=d[0];if(d=d[1],typeof d!="string")continue;d=d.trim();let P=u[b]||[];u[b]=P,P.push(d)}oe(u,function(y){return y.join(", ")})}n.ya=function(){return this.o},n.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function Xr(o,u,d){return d&&d.internalChannelParams&&d.internalChannelParams[o]||u}function gh(o){this.za=0,this.i=[],this.j=new jr,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=Xr("failFast",!1,o),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=Xr("baseRetryDelayMs",5e3,o),this.Za=Xr("retryDelaySeedMs",1e4,o),this.Ta=Xr("forwardChannelMaxRetries",2,o),this.va=Xr("forwardChannelRequestTimeoutMs",2e4,o),this.ma=o&&o.xmlHttpFactory||void 0,this.Ua=o&&o.Rb||void 0,this.Aa=o&&o.useFetchStreams||!1,this.O=void 0,this.L=o&&o.supportsCrossDomainXhr||!1,this.M="",this.h=new Xl(o&&o.concurrentRequestLimit),this.Ba=new Qm,this.S=o&&o.fastHandshake||!1,this.R=o&&o.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=o&&o.Pb||!1,o&&o.ua&&this.j.ua(),o&&o.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&o&&o.detectBufferingProxy||!1,this.ia=void 0,o&&o.longPollingTimeout&&o.longPollingTimeout>0&&(this.ia=o.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}n=gh.prototype,n.ka=8,n.I=1,n.connect=function(o,u,d,y){tt(0),this.W=o,this.H=u||{},d&&y!==void 0&&(this.H.OSID=d,this.H.OAID=y),this.F=this.X,this.J=bh(this,null,this.W),ds(this)};function aa(o){if(_h(o),o.I==3){var u=o.V++,d=vt(o.J);if(Re(d,"SID",o.M),Re(d,"RID",u),Re(d,"TYPE","terminate"),Zr(o,d),u=new Gt(o,o.j,u),u.M=2,u.A=as(vt(d)),d=!1,a.navigator&&a.navigator.sendBeacon)try{d=a.navigator.sendBeacon(u.A.toString(),"")}catch{}!d&&a.Image&&(new Image().src=u.A,d=!0),d||(u.g=Sh(u.j,null),u.g.ea(u.A)),u.F=Date.now(),os(u)}Ah(o)}function hs(o){o.g&&(ua(o),o.g.cancel(),o.g=null)}function _h(o){hs(o),o.v&&(a.clearTimeout(o.v),o.v=null),fs(o),o.h.cancel(),o.m&&(typeof o.m=="number"&&a.clearTimeout(o.m),o.m=null)}function ds(o){if(!Zl(o.h)&&!o.m){o.m=!0;var u=o.Ea;D||h(),w||(D(),w=!0),m.add(u,o),o.D=0}}function Zm(o,u){return eh(o.h)>=o.h.j-(o.m?1:0)?!1:o.m?(o.i=u.G.concat(o.i),!0):o.I==1||o.I==2||o.D>=(o.Sa?0:o.Ta)?!1:(o.m=qr(p(o.Ea,o,u),Th(o,o.D)),o.D++,!0)}n.Ea=function(o){if(this.m)if(this.m=null,this.I==1){if(!o){this.V=Math.floor(Math.random()*1e5),o=this.V++;let b=new Gt(this,this.j,o),P=this.o;if(this.U&&(P?(P=Y(P),we(P,this.U)):P=this.U),this.u!==null||this.R||(b.J=P,P=null),this.S)e:{for(var u=0,d=0;d<this.i.length;d++){t:{var y=this.i[d];if("__data__"in y.map&&(y=y.map.__data__,typeof y=="string")){y=y.length;break t}y=void 0}if(y===void 0)break;if(u+=y,u>4096){u=d;break e}if(u===4096||d===this.i.length-1){u=d+1;break e}}u=1e3}else u=1e3;u=wh(this,b,u),d=vt(this.J),Re(d,"RID",o),Re(d,"CVER",22),this.G&&Re(d,"X-HTTP-Session-Id",this.G),Zr(this,d),P&&(this.R?u="headers="+zr(hh(P))+"&"+u:this.u&&oa(d,this.u,P)),ia(this.h,b),this.Ra&&Re(d,"TYPE","init"),this.S?(Re(d,"$req",u),Re(d,"SID","null"),b.U=!0,ea(b,d,null)):ea(b,d,u),this.I=2}}else this.I==3&&(o?yh(this,o):this.i.length==0||Zl(this.h)||yh(this))};function yh(o,u){var d;u?d=u.l:d=o.V++;let y=vt(o.J);Re(y,"SID",o.M),Re(y,"RID",d),Re(y,"AID",o.K),Zr(o,y),o.u&&o.o&&oa(y,o.u,o.o),d=new Gt(o,o.j,d,o.D+1),o.u===null&&(d.J=o.o),u&&(o.i=u.G.concat(o.i)),u=wh(o,d,1e3),d.H=Math.round(o.va*.5)+Math.round(o.va*.5*Math.random()),ia(o.h,d),ea(d,y,u)}function Zr(o,u){o.H&&ne(o.H,function(d,y){Re(u,y,d)}),o.l&&ne({},function(d,y){Re(u,y,d)})}function wh(o,u,d){d=Math.min(o.i.length,d);let y=o.l?p(o.l.Ka,o.l,o):null;e:{var b=o.i;let de=-1;for(;;){let qe=["count="+d];de==-1?d>0?(de=b[0].g,qe.push("ofs="+de)):de=0:qe.push("ofs="+de);let ve=!0;for(let je=0;je<d;je++){var P=b[je].g;let Et=b[je].map;if(P-=de,P<0)de=Math.max(0,b[je].g-100),ve=!1;else try{P="req"+P+"_"||"";try{var j=Et instanceof Map?Et:Object.entries(Et);for(let[In,Ht]of j){let Qt=Ht;c(Ht)&&(Qt=It(Ht)),qe.push(P+In+"="+encodeURIComponent(Qt))}}catch(In){throw qe.push(P+"type="+encodeURIComponent("_badmap")),In}}catch{y&&y(Et)}}if(ve){j=qe.join("&");break e}}j=void 0}return o=o.i.splice(0,d),u.G=o,j}function Ih(o){if(!o.g&&!o.v){o.Y=1;var u=o.Da;D||h(),w||(D(),w=!0),m.add(u,o),o.A=0}}function ca(o){return o.g||o.v||o.A>=3?!1:(o.Y++,o.v=qr(p(o.Da,o),Th(o,o.A)),o.A++,!0)}n.Da=function(){if(this.v=null,vh(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var o=4*this.T;this.j.info("BP detection timer enabled: "+o),this.B=qr(p(this.Wa,this),o)}},n.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,tt(10),hs(this),vh(this))};function ua(o){o.B!=null&&(a.clearTimeout(o.B),o.B=null)}function vh(o){o.g=new Gt(o,o.j,"rpc",o.Y),o.u===null&&(o.g.J=o.o),o.g.P=0;var u=vt(o.na);Re(u,"RID","rpc"),Re(u,"SID",o.M),Re(u,"AID",o.K),Re(u,"CI",o.F?"0":"1"),!o.F&&o.ia&&Re(u,"TO",o.ia),Re(u,"TYPE","xmlhttp"),Zr(o,u),o.u&&o.o&&oa(u,o.u,o.o),o.O&&(o.g.H=o.O);var d=o.g;o=o.ba,d.M=1,d.A=as(vt(u)),d.u=null,d.R=!0,Ql(d,o)}n.Va=function(){this.C!=null&&(this.C=null,hs(this),ca(this),tt(19))};function fs(o){o.C!=null&&(a.clearTimeout(o.C),o.C=null)}function Eh(o,u){var d=null;if(o.g==u){fs(o),ua(o),o.g=null;var y=2}else if(ra(o.h,u))d=u.G,th(o.h,u),y=1;else return;if(o.I!=0){if(u.o)if(y==1){d=u.u?u.u.length:0,u=Date.now()-u.F;var b=o.D;y=is(),Se(y,new Gl(y,d)),ds(o)}else Ih(o);else if(b=u.m,b==3||b==0&&u.X>0||!(y==1&&Zm(o,u)||y==2&&ca(o)))switch(d&&d.length>0&&(u=o.h,u.i=u.i.concat(d)),b){case 1:wn(o,5);break;case 4:wn(o,10);break;case 3:wn(o,6);break;default:wn(o,2)}}}function Th(o,u){let d=o.Qa+Math.floor(Math.random()*o.Za);return o.isActive()||(d*=2),d*u}function wn(o,u){if(o.j.info("Error code "+u),u==2){var d=p(o.bb,o),y=o.Ua;let b=!y;y=new $t(y||"//www.google.com/images/cleardot.gif"),a.location&&a.location.protocol=="http"||$r(y,"https"),as(y),b?Wm(y.toString(),d):Hm(y.toString(),d)}else tt(2);o.I=0,o.l&&o.l.pa(u),Ah(o),_h(o)}n.bb=function(o){o?(this.j.info("Successfully pinged google.com"),tt(2)):(this.j.info("Failed to ping google.com"),tt(1))};function Ah(o){if(o.I=0,o.ja=[],o.l){let u=nh(o.h);(u.length!=0||o.i.length!=0)&&(q(o.ja,u),q(o.ja,o.i),o.h.i.length=0,x(o.i),o.i.length=0),o.l.oa()}}function bh(o,u,d){var y=d instanceof $t?vt(d):new $t(d);if(y.g!="")u&&(y.g=u+"."+y.g),Kr(y,y.u);else{var b=a.location;y=b.protocol,u=u?u+"."+b.hostname:b.hostname,b=+b.port;let P=new $t(null);y&&$r(P,y),u&&(P.g=u),b&&Kr(P,b),d&&(P.h=d),y=P}return d=o.G,u=o.wa,d&&u&&Re(y,d,u),Re(y,"VER",o.ka),Zr(o,y),y}function Sh(o,u,d){if(u&&!o.L)throw Error("Can't create secondary domain capable XhrIo object.");return u=o.Aa&&!o.ma?new De(new cs({ab:d})):new De(o.ma),u.Fa(o.L),u}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function Rh(){}n=Rh.prototype,n.ra=function(){},n.qa=function(){},n.pa=function(){},n.oa=function(){},n.isActive=function(){return!0},n.Ka=function(){};function ps(){}ps.prototype.g=function(o,u){return new it(o,u)};function it(o,u){Ie.call(this),this.g=new gh(u),this.l=o,this.h=u&&u.messageUrlParams||null,o=u&&u.messageHeaders||null,u&&u.clientProtocolHeaderRequired&&(o?o["X-Client-Protocol"]="webchannel":o={"X-Client-Protocol":"webchannel"}),this.g.o=o,o=u&&u.initMessageHeaders||null,u&&u.messageContentType&&(o?o["X-WebChannel-Content-Type"]=u.messageContentType:o={"X-WebChannel-Content-Type":u.messageContentType}),u&&u.sa&&(o?o["X-WebChannel-Client-Profile"]=u.sa:o={"X-WebChannel-Client-Profile":u.sa}),this.g.U=o,(o=u&&u.Qb)&&!v(o)&&(this.g.u=o),this.A=u&&u.supportsCrossDomainXhr||!1,this.v=u&&u.sendRawJson||!1,(u=u&&u.httpSessionIdParam)&&!v(u)&&(this.g.G=u,o=this.h,o!==null&&u in o&&(o=this.h,u in o&&delete o[u])),this.j=new Yn(this)}T(it,Ie),it.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},it.prototype.close=function(){aa(this.g)},it.prototype.o=function(o){var u=this.g;if(typeof o=="string"){var d={};d.__data__=o,o=d}else this.v&&(d={},d.__data__=It(o),o=d);u.i.push(new Um(u.Ya++,o)),u.I==3&&ds(u)},it.prototype.N=function(){this.g.l=null,delete this.j,aa(this.g),delete this.g,it.Z.N.call(this)};function Ph(o){Jo.call(this),o.__headers__&&(this.headers=o.__headers__,this.statusCode=o.__status__,delete o.__headers__,delete o.__status__);var u=o.__sm__;if(u){e:{for(let d in u){o=d;break e}o=void 0}(this.i=o)&&(o=this.i,u=u!==null&&o in u?u[o]:void 0),this.data=u}else this.data=o}T(Ph,Jo);function Ch(){Yo.call(this),this.status=1}T(Ch,Yo);function Yn(o){this.g=o}T(Yn,Rh),Yn.prototype.ra=function(){Se(this.g,"a")},Yn.prototype.qa=function(o){Se(this.g,new Ph(o))},Yn.prototype.pa=function(o){Se(this.g,new Ch)},Yn.prototype.oa=function(){Se(this.g,"b")},ps.prototype.createWebChannel=ps.prototype.g,it.prototype.send=it.prototype.o,it.prototype.open=it.prototype.m,it.prototype.close=it.prototype.close,Ua=Ot.createWebChannelTransport=function(){return new ps},Fa=Ot.getStatEventTarget=function(){return is()},Ma=Ot.Event=gn,bs=Ot.Stat={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},ss.NO_ERROR=0,ss.TIMEOUT=8,ss.HTTP_ERROR=6,ri=Ot.ErrorCode=ss,$l.COMPLETE="complete",La=Ot.EventType=$l,Bl.EventType=Ur,Ur.OPEN="a",Ur.CLOSE="b",Ur.ERROR="c",Ur.MESSAGE="d",Ie.prototype.listen=Ie.prototype.J,tr=Ot.WebChannel=Bl,w_=Ot.FetchXmlHttpFactory=cs,De.prototype.listenOnce=De.prototype.K,De.prototype.getLastError=De.prototype.Ha,De.prototype.getLastErrorCode=De.prototype.ya,De.prototype.getStatus=De.prototype.ca,De.prototype.getResponseJson=De.prototype.La,De.prototype.getResponseText=De.prototype.la,De.prototype.send=De.prototype.ea,De.prototype.setWithCredentials=De.prototype.Fa,Va=Ot.XhrIo=De}).apply(typeof As<"u"?As:typeof self<"u"?self:typeof window<"u"?window:{});var fd="@firebase/firestore",pd="4.9.2";/**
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
 */var ze=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};ze.UNAUTHENTICATED=new ze(null),ze.GOOGLE_CREDENTIALS=new ze("google-credentials-uid"),ze.FIRST_PARTY=new ze("first-party-uid"),ze.MOCK_USER=new ze("mock-user");/**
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
 */var Pr="12.3.0";/**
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
 */var Sn=new Yt("@firebase/firestore");function nr(){return Sn.logLevel}function Q(n,...e){if(Sn.logLevel<=fe.DEBUG){let t=e.map(Cu);Sn.debug(`Firestore (${Pr}): ${n}`,...t)}}function Ft(n,...e){if(Sn.logLevel<=fe.ERROR){let t=e.map(Cu);Sn.error(`Firestore (${Pr}): ${n}`,...t)}}function ur(n,...e){if(Sn.logLevel<=fe.WARN){let t=e.map(Cu);Sn.warn(`Firestore (${Pr}): ${n}`,...t)}}function Cu(n){if(typeof n=="string")return n;try{/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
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
 */function re(n,e,t){let r="Unexpected state";typeof e=="string"?r=e:t=e,af(n,r,t)}function af(n,e,t){let r=`FIRESTORE (${Pr}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{r+=" CONTEXT: "+JSON.stringify(t)}catch{r+=" CONTEXT: "+t}throw Ft(r),new Error(r)}function Ee(n,e,t,r){let i="Unexpected state";typeof t=="string"?i=t:r=t,n||af(e,i,r)}function pe(n,e){return n}/**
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
 */var V={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},G=class extends st{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};/**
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
 */var yt=class{constructor(){this.promise=new Promise(((e,t)=>{this.resolve=e,this.reject=t}))}};/**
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
 */var Ds=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},$a=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(ze.UNAUTHENTICATED)))}shutdown(){}},Ka=class{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable((()=>t(this.token.user)))}shutdown(){this.changeListener=null}},Wa=class{constructor(e){this.t=e,this.currentUser=ze.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){Ee(this.o===void 0,42304);let r=this.i,i=l=>this.i!==r?(r=this.i,t(l)):Promise.resolve(),s=new yt;this.o=()=>{this.i++,this.currentUser=this.u(),s.resolve(),s=new yt,e.enqueueRetryable((()=>i(this.currentUser)))};let a=()=>{let l=s;e.enqueueRetryable((async()=>{await l.promise,await i(this.currentUser)}))},c=l=>{Q("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=l,this.o&&(this.auth.addAuthTokenListener(this.o),a())};this.t.onInit((l=>c(l))),setTimeout((()=>{if(!this.auth){let l=this.t.getImmediate({optional:!0});l?c(l):(Q("FirebaseAuthCredentialsProvider","Auth not yet detected"),s.resolve(),s=new yt)}}),0),a()}getToken(){let e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then((r=>this.i!==e?(Q("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(Ee(typeof r.accessToken=="string",31837,{l:r}),new Ds(r.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){let e=this.auth&&this.auth.getUid();return Ee(e===null||typeof e=="string",2055,{h:e}),new ze(e)}},Ha=class{constructor(e,t,r){this.P=e,this.T=t,this.I=r,this.type="FirstParty",this.user=ze.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);let e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}},Qa=class{constructor(e,t,r){this.P=e,this.T=t,this.I=r}getToken(){return Promise.resolve(new Ha(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable((()=>t(ze.FIRST_PARTY)))}shutdown(){}invalidateToken(){}},Ns=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},Ja=class{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,dt(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){Ee(this.o===void 0,3512);let r=s=>{s.error!=null&&Q("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${s.error.message}`);let a=s.token!==this.m;return this.m=s.token,Q("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(s.token):Promise.resolve()};this.o=s=>{e.enqueueRetryable((()=>r(s)))};let i=s=>{Q("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=s,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit((s=>i(s))),setTimeout((()=>{if(!this.appCheck){let s=this.V.getImmediate({optional:!0});s?i(s):Q("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.p)return Promise.resolve(new Ns(this.p));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((t=>t?(Ee(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new Ns(t.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function I_(n){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let r=0;r<n;r++)t[r]=Math.floor(256*Math.random());return t}/**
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
 */var hi=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),r="";for(;r.length<20;){let i=I_(40);for(let s=0;s<i.length;++s)r.length<20&&i[s]<t&&(r+=e.charAt(i[s]%62))}return r}};function me(n,e){return n<e?-1:n>e?1:0}function Ya(n,e){let t=Math.min(n.length,e.length);for(let r=0;r<t;r++){let i=n.charAt(r),s=e.charAt(r);if(i!==s)return Ba(i)===Ba(s)?me(i,s):Ba(i)?1:-1}return me(n.length,e.length)}var v_=55296,E_=57343;function Ba(n){let e=n.charCodeAt(0);return e>=v_&&e<=E_}function lr(n,e,t){return n.length===e.length&&n.every(((r,i)=>t(r,e[i])))}/**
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
 */var md="__name__",xs=class n{constructor(e,t,r){t===void 0?t=0:t>e.length&&re(637,{offset:t,range:e.length}),r===void 0?r=e.length-t:r>e.length-t&&re(1746,{length:r,range:e.length-t}),this.segments=e,this.offset=t,this.len=r}get length(){return this.len}isEqual(e){return n.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof n?e.forEach((r=>{t.push(r)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,r=this.limit();t<r;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let r=Math.min(e.length,t.length);for(let i=0;i<r;i++){let s=n.compareSegments(e.get(i),t.get(i));if(s!==0)return s}return me(e.length,t.length)}static compareSegments(e,t){let r=n.isNumericId(e),i=n.isNumericId(t);return r&&!i?-1:!r&&i?1:r&&i?n.extractNumericId(e).compare(n.extractNumericId(t)):Ya(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return xt.fromString(e.substring(4,e.length-2))}},be=class n extends xs{construct(e,t,r){return new n(e,t,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let r of e){if(r.indexOf("//")>=0)throw new G(V.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);t.push(...r.split("/").filter((i=>i.length>0)))}return new n(t)}static emptyPath(){return new n([])}},T_=/^[_a-zA-Z][_a-zA-Z0-9]*$/,pt=class n extends xs{construct(e,t,r){return new n(e,t,r)}static isValidIdentifier(e){return T_.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),n.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===md}static keyField(){return new n([md])}static fromServerFormat(e){let t=[],r="",i=0,s=()=>{if(r.length===0)throw new G(V.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(r),r=""},a=!1;for(;i<e.length;){let c=e[i];if(c==="\\"){if(i+1===e.length)throw new G(V.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let l=e[i+1];if(l!=="\\"&&l!=="."&&l!=="`")throw new G(V.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=l,i+=2}else c==="`"?(a=!a,i++):c!=="."||a?(r+=c,i++):(s(),i++)}if(s(),a)throw new G(V.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new n(t)}static emptyPath(){return new n([])}};/**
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
 */var ie=class n{constructor(e){this.path=e}static fromPath(e){return new n(be.fromString(e))}static fromName(e){return new n(be.fromString(e).popFirst(5))}static empty(){return new n(be.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&be.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return be.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new n(new be(e.slice()))}};/**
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
 */function cf(n,e,t){if(!t)throw new G(V.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function A_(n,e,t,r){if(e===!0&&r===!0)throw new G(V.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function gd(n){if(!ie.isDocumentKey(n))throw new G(V.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function _d(n){if(ie.isDocumentKey(n))throw new G(V.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function uf(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function uo(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{let e=(function(r){return r.constructor?r.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":re(12329,{type:typeof n})}function Vt(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new G(V.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=uo(n);throw new G(V.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}/**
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
 */function Be(n,e){let t={typeString:n};return e&&(t.value=e),t}function Si(n,e){if(!uf(n))throw new G(V.INVALID_ARGUMENT,"JSON must be an object");let t;for(let r in e)if(e[r]){let i=e[r].typeString,s="value"in e[r]?{value:e[r].value}:void 0;if(!(r in n)){t=`JSON missing required field: '${r}'`;break}let a=n[r];if(i&&typeof a!==i){t=`JSON field '${r}' must be a ${i}.`;break}if(s!==void 0&&a!==s.value){t=`Expected '${r}' field to equal '${s.value}'`;break}}if(t)throw new G(V.INVALID_ARGUMENT,t);return!0}/**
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
 */var yd=-62135596800,wd=1e6,Oe=class n{static now(){return n.fromMillis(Date.now())}static fromDate(e){return n.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),r=Math.floor((e-1e3*t)*wd);return new n(t,r)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new G(V.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new G(V.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<yd)throw new G(V.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new G(V.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/wd}_compareTo(e){return this.seconds===e.seconds?me(this.nanoseconds,e.nanoseconds):me(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:n._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Si(e,n._jsonSchema))return new n(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-yd;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};Oe._jsonSchemaVersion="firestore/timestamp/1.0",Oe._jsonSchema={type:Be("string",Oe._jsonSchemaVersion),seconds:Be("number"),nanoseconds:Be("number")};/**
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
 */var ae=class n{static fromTimestamp(e){return new n(e)}static min(){return new n(new Oe(0,0))}static max(){return new n(new Oe(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};/**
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
 */var di=-1,Xa=class{constructor(e,t,r,i){this.indexId=e,this.collectionGroup=t,this.fields=r,this.indexState=i}};Xa.UNKNOWN_ID=-1;function b_(n,e){let t=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,i=ae.fromTimestamp(r===1e9?new Oe(t+1,0):new Oe(t,r));return new Rn(i,ie.empty(),e)}function S_(n){return new Rn(n.readTime,n.key,di)}var Rn=class n{constructor(e,t,r){this.readTime=e,this.documentKey=t,this.largestBatchId=r}static min(){return new n(ae.min(),ie.empty(),di)}static max(){return new n(ae.max(),ie.empty(),di)}};function R_(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=ie.comparator(n.documentKey,e.documentKey),t!==0?t:me(n.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var P_="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",Za=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}};/**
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
 */async function lo(n){if(n.code!==V.FAILED_PRECONDITION||n.message!==P_)throw n;Q("LocalStore","Unexpectedly lost primary lease")}/**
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
 */var U=class n{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)}),(t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)}))}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&re(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new n(((r,i)=>{this.nextCallback=s=>{this.wrapSuccess(e,s).next(r,i)},this.catchCallback=s=>{this.wrapFailure(t,s).next(r,i)}}))}toPromise(){return new Promise(((e,t)=>{this.next(e,t)}))}wrapUserFunction(e){try{let t=e();return t instanceof n?t:n.resolve(t)}catch(t){return n.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction((()=>e(t))):n.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction((()=>e(t))):n.reject(t)}static resolve(e){return new n(((t,r)=>{t(e)}))}static reject(e){return new n(((t,r)=>{r(e)}))}static waitFor(e){return new n(((t,r)=>{let i=0,s=0,a=!1;e.forEach((c=>{++i,c.next((()=>{++s,a&&s===i&&t()}),(l=>r(l)))})),a=!0,s===i&&t()}))}static or(e){let t=n.resolve(!1);for(let r of e)t=t.next((i=>i?n.resolve(i):r()));return t}static forEach(e,t){let r=[];return e.forEach(((i,s)=>{r.push(t.call(this,i,s))})),this.waitFor(r)}static mapArray(e,t){return new n(((r,i)=>{let s=e.length,a=new Array(s),c=0;for(let l=0;l<s;l++){let p=l;t(e[p]).next((I=>{a[p]=I,++c,c===s&&r(a)}),(I=>i(I)))}}))}static doWhile(e,t){return new n(((r,i)=>{let s=()=>{e()===!0?t().next((()=>{s()}),i):r()};s()}))}};/**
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
 */function C_(n){let e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function Cr(n){return n.name==="IndexedDbTransactionError"}/**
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
 */var hr=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=r=>this.ae(r),this.ue=r=>t.writeSequenceNumber(r))}ae(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.ue&&this.ue(e),e}};hr.ce=-1;/**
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
 */var k_=-1;function Ri(n){return n==null}function fi(n){return n===0&&1/n==-1/0}function D_(n){return typeof n=="number"&&Number.isInteger(n)&&!fi(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}/**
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
 */var lf="";function N_(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=Id(e)),e=x_(n.get(t),e);return Id(e)}function x_(n,e){let t=e,r=n.length;for(let i=0;i<r;i++){let s=n.charAt(i);switch(s){case"\0":t+="";break;case lf:t+="";break;default:t+=s}}return t}function Id(n){return n+lf+""}/**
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
 */var O_="remoteDocuments",hf="owner";var df="mutationQueues";var ff="mutations";/**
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
 */var pf="documentMutations",V_="remoteDocumentsV14";var mf="remoteDocumentGlobal";var gf="targets";var _f="targetDocuments";var yf="targetGlobal",wf="collectionParents";var If="clientMetadata";var vf="bundles";var Ef="namedQueries";var L_="indexConfiguration";var M_="indexState";var F_="indexEntries";var Tf="documentOverlays";var U_="globals";var B_=[df,ff,pf,O_,gf,hf,yf,_f,If,mf,wf,vf,Ef],Sv=[...B_,Tf],q_=[df,ff,pf,V_,gf,hf,yf,_f,If,mf,wf,vf,Ef,Tf],j_=q_,z_=[...j_,L_,M_,F_];var Rv=[...z_,U_];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */function vd(n){let e=0;for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function On(n,e){for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function Af(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}/**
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
 */var Ve=class n{constructor(e,t){this.comparator=e,this.root=t||bt.EMPTY}insert(e,t){return new n(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,bt.BLACK,null,null))}remove(e){return new n(this.comparator,this.root.remove(e,this.comparator).copy(null,null,bt.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let r=this.comparator(e,t.key);if(r===0)return t.value;r<0?t=t.left:r>0&&(t=t.right)}return null}indexOf(e){let t=0,r=this.root;for(;!r.isEmpty();){let i=this.comparator(e,r.key);if(i===0)return t+r.left.size;i<0?r=r.left:(t+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((t,r)=>(e(t,r),!1)))}toString(){let e=[];return this.inorderTraversal(((t,r)=>(e.push(`${t}:${r}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new or(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new or(this.root,e,this.comparator,!1)}getReverseIterator(){return new or(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new or(this.root,e,this.comparator,!0)}},or=class{constructor(e,t,r,i){this.isReverse=i,this.nodeStack=[];let s=1;for(;!e.isEmpty();)if(s=t?r(e.key,t):1,t&&i&&(s*=-1),s<0)e=this.isReverse?e.left:e.right;else{if(s===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},bt=class n{constructor(e,t,r,i,s){this.key=e,this.value=t,this.color=r??n.RED,this.left=i??n.EMPTY,this.right=s??n.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,r,i,s){return new n(e??this.key,t??this.value,r??this.color,i??this.left,s??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,r){let i=this,s=r(e,i.key);return i=s<0?i.copy(null,null,null,i.left.insert(e,t,r),null):s===0?i.copy(null,t,null,null,null):i.copy(null,null,null,null,i.right.insert(e,t,r)),i.fixUp()}removeMin(){if(this.left.isEmpty())return n.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let r,i=this;if(t(e,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(e,t),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),t(e,i.key)===0){if(i.right.isEmpty())return n.EMPTY;r=i.right.min(),i=i.copy(r.key,r.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(e,t))}return i.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,n.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,n.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw re(43730,{key:this.key,value:this.value});if(this.right.isRed())throw re(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw re(27949);return e+(this.isRed()?0:1)}};bt.EMPTY=null,bt.RED=!0,bt.BLACK=!1;bt.EMPTY=new class{constructor(){this.size=0}get key(){throw re(57766)}get value(){throw re(16141)}get color(){throw re(16727)}get left(){throw re(29726)}get right(){throw re(36894)}copy(e,t,r,i,s){return this}insert(e,t,r){return new bt(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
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
 */var Ge=class n{constructor(e){this.comparator=e,this.data=new Ve(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((t,r)=>(e(t),!1)))}forEachInRange(e,t){let r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){let i=r.getNext();if(this.comparator(i.key,e[1])>=0)return;t(i.key)}}forEachWhile(e,t){let r;for(r=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new Os(this.data.getIterator())}getIteratorFrom(e){return new Os(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach((r=>{t=t.add(r)})),t}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.data.getIterator(),r=e.data.getIterator();for(;t.hasNext();){let i=t.getNext().key,s=r.getNext().key;if(this.comparator(i,s)!==0)return!1}return!0}toArray(){let e=[];return this.forEach((t=>{e.push(t)})),e}toString(){let e=[];return this.forEach((t=>e.push(t))),"SortedSet("+e.toString()+")"}copy(e){let t=new n(this.comparator);return t.data=e,t}},Os=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _t=class n{constructor(e){this.fields=e,e.sort(pt.comparator)}static empty(){return new n([])}unionWith(e){let t=new Ge(pt.comparator);for(let r of this.fields)t=t.add(r);for(let r of e)t=t.add(r);return new n(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return lr(this.fields,e.fields,((t,r)=>t.isEqual(r)))}};/**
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
 */var Vs=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var Ze=class n{constructor(e){this.binaryString=e}static fromBase64String(e){let t=(function(i){try{return atob(i)}catch(s){throw typeof DOMException<"u"&&s instanceof DOMException?new Vs("Invalid base64 string: "+s):s}})(e);return new n(t)}static fromUint8Array(e){let t=(function(i){let s="";for(let a=0;a<i.length;++a)s+=String.fromCharCode(i[a]);return s})(e);return new n(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){let r=new Uint8Array(t.length);for(let i=0;i<t.length;i++)r[i]=t.charCodeAt(i);return r})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return me(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};Ze.EMPTY_BYTE_STRING=new Ze("");var G_=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Ut(n){if(Ee(!!n,39018),typeof n=="string"){let e=0,t=G_.exec(n);if(Ee(!!t,46558,{timestamp:n}),t[1]){let i=t[1];i=(i+"000000000").substr(0,9),e=Number(i)}let r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:ke(n.seconds),nanos:ke(n.nanos)}}function ke(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function Bt(n){return typeof n=="string"?Ze.fromBase64String(n):Ze.fromUint8Array(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bf="server_timestamp",Sf="__type__",Rf="__previous_value__",Pf="__local_write_time__";function ku(n){return(n?.mapValue?.fields||{})[Sf]?.stringValue===bf}function ho(n){let e=n.mapValue.fields[Rf];return ku(e)?ho(e):e}function pi(n){let e=Ut(n.mapValue.fields[Pf].timestampValue);return new Oe(e.seconds,e.nanos)}/**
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
 */var ec=class{constructor(e,t,r,i,s,a,c,l,p,I){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=i,this.ssl=s,this.forceLongPolling=a,this.autoDetectLongPolling=c,this.longPollingOptions=l,this.useFetchStreams=p,this.isUsingEmulator=I}},Ls="(default)",Ms=class n{constructor(e,t){this.projectId=e,this.database=t||Ls}static empty(){return new n("","")}get isDefaultDatabase(){return this.database===Ls}isEqual(e){return e instanceof n&&e.projectId===this.projectId&&e.database===this.database}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Du="__type__",Cf="__max__",Ss={mapValue:{fields:{__type__:{stringValue:Cf}}}},Nu="__vector__",dr="value";function on(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?ku(n)?4:Df(n)?9007199254740991:kf(n)?10:11:re(28295,{value:n})}function Rt(n,e){if(n===e)return!0;let t=on(n);if(t!==on(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return pi(n).isEqual(pi(e));case 3:return(function(i,s){if(typeof i.timestampValue=="string"&&typeof s.timestampValue=="string"&&i.timestampValue.length===s.timestampValue.length)return i.timestampValue===s.timestampValue;let a=Ut(i.timestampValue),c=Ut(s.timestampValue);return a.seconds===c.seconds&&a.nanos===c.nanos})(n,e);case 5:return n.stringValue===e.stringValue;case 6:return(function(i,s){return Bt(i.bytesValue).isEqual(Bt(s.bytesValue))})(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return(function(i,s){return ke(i.geoPointValue.latitude)===ke(s.geoPointValue.latitude)&&ke(i.geoPointValue.longitude)===ke(s.geoPointValue.longitude)})(n,e);case 2:return(function(i,s){if("integerValue"in i&&"integerValue"in s)return ke(i.integerValue)===ke(s.integerValue);if("doubleValue"in i&&"doubleValue"in s){let a=ke(i.doubleValue),c=ke(s.doubleValue);return a===c?fi(a)===fi(c):isNaN(a)&&isNaN(c)}return!1})(n,e);case 9:return lr(n.arrayValue.values||[],e.arrayValue.values||[],Rt);case 10:case 11:return(function(i,s){let a=i.mapValue.fields||{},c=s.mapValue.fields||{};if(vd(a)!==vd(c))return!1;for(let l in a)if(a.hasOwnProperty(l)&&(c[l]===void 0||!Rt(a[l],c[l])))return!1;return!0})(n,e);default:return re(52216,{left:n})}}function mi(n,e){return(n.values||[]).find((t=>Rt(t,e)))!==void 0}function fr(n,e){if(n===e)return 0;let t=on(n),r=on(e);if(t!==r)return me(t,r);switch(t){case 0:case 9007199254740991:return 0;case 1:return me(n.booleanValue,e.booleanValue);case 2:return(function(s,a){let c=ke(s.integerValue||s.doubleValue),l=ke(a.integerValue||a.doubleValue);return c<l?-1:c>l?1:c===l?0:isNaN(c)?isNaN(l)?0:-1:1})(n,e);case 3:return Ed(n.timestampValue,e.timestampValue);case 4:return Ed(pi(n),pi(e));case 5:return Ya(n.stringValue,e.stringValue);case 6:return(function(s,a){let c=Bt(s),l=Bt(a);return c.compareTo(l)})(n.bytesValue,e.bytesValue);case 7:return(function(s,a){let c=s.split("/"),l=a.split("/");for(let p=0;p<c.length&&p<l.length;p++){let I=me(c[p],l[p]);if(I!==0)return I}return me(c.length,l.length)})(n.referenceValue,e.referenceValue);case 8:return(function(s,a){let c=me(ke(s.latitude),ke(a.latitude));return c!==0?c:me(ke(s.longitude),ke(a.longitude))})(n.geoPointValue,e.geoPointValue);case 9:return Td(n.arrayValue,e.arrayValue);case 10:return(function(s,a){let c=s.fields||{},l=a.fields||{},p=c[dr]?.arrayValue,I=l[dr]?.arrayValue,T=me(p?.values?.length||0,I?.values?.length||0);return T!==0?T:Td(p,I)})(n.mapValue,e.mapValue);case 11:return(function(s,a){if(s===Ss.mapValue&&a===Ss.mapValue)return 0;if(s===Ss.mapValue)return 1;if(a===Ss.mapValue)return-1;let c=s.fields||{},l=Object.keys(c),p=a.fields||{},I=Object.keys(p);l.sort(),I.sort();for(let T=0;T<l.length&&T<I.length;++T){let A=Ya(l[T],I[T]);if(A!==0)return A;let x=fr(c[l[T]],p[I[T]]);if(x!==0)return x}return me(l.length,I.length)})(n.mapValue,e.mapValue);default:throw re(23264,{he:t})}}function Ed(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return me(n,e);let t=Ut(n),r=Ut(e),i=me(t.seconds,r.seconds);return i!==0?i:me(t.nanos,r.nanos)}function Td(n,e){let t=n.values||[],r=e.values||[];for(let i=0;i<t.length&&i<r.length;++i){let s=fr(t[i],r[i]);if(s)return s}return me(t.length,r.length)}function pr(n){return tc(n)}function tc(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(t){let r=Ut(t);return`time(${r.seconds},${r.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(t){return Bt(t).toBase64()})(n.bytesValue):"referenceValue"in n?(function(t){return ie.fromName(t).toString()})(n.referenceValue):"geoPointValue"in n?(function(t){return`geo(${t.latitude},${t.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(t){let r="[",i=!0;for(let s of t.values||[])i?i=!1:r+=",",r+=tc(s);return r+"]"})(n.arrayValue):"mapValue"in n?(function(t){let r=Object.keys(t.fields||{}).sort(),i="{",s=!0;for(let a of r)s?s=!1:i+=",",i+=`${a}:${tc(t.fields[a])}`;return i+"}"})(n.mapValue):re(61005,{value:n})}function Cs(n){switch(on(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:let e=ho(n);return e?16+Cs(e):16;case 5:return 2*n.stringValue.length;case 6:return Bt(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return(function(r){return(r.values||[]).reduce(((i,s)=>i+Cs(s)),0)})(n.arrayValue);case 10:case 11:return(function(r){let i=0;return On(r.fields,((s,a)=>{i+=s.length+Cs(a)})),i})(n.mapValue);default:throw re(13486,{value:n})}}function Ad(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function nc(n){return!!n&&"integerValue"in n}function xu(n){return!!n&&"arrayValue"in n}function bd(n){return!!n&&"nullValue"in n}function Sd(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function qa(n){return!!n&&"mapValue"in n}function kf(n){return(n?.mapValue?.fields||{})[Du]?.stringValue===Nu}function oi(n){if(n.geoPointValue)return{geoPointValue:{...n.geoPointValue}};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:{...n.timestampValue}};if(n.mapValue){let e={mapValue:{fields:{}}};return On(n.mapValue.fields,((t,r)=>e.mapValue.fields[t]=oi(r))),e}if(n.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=oi(n.arrayValue.values[t]);return e}return{...n}}function Df(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===Cf}var Cv={mapValue:{fields:{[Du]:{stringValue:Nu},[dr]:{arrayValue:{}}}}};/**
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
 */var ot=class n{constructor(e){this.value=e}static empty(){return new n({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let r=0;r<e.length-1;++r)if(t=(t.mapValue.fields||{})[e.get(r)],!qa(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=oi(t)}setAll(e){let t=pt.emptyPath(),r={},i=[];e.forEach(((a,c)=>{if(!t.isImmediateParentOf(c)){let l=this.getFieldsMap(t);this.applyChanges(l,r,i),r={},i=[],t=c.popLast()}a?r[c.lastSegment()]=oi(a):i.push(c.lastSegment())}));let s=this.getFieldsMap(t);this.applyChanges(s,r,i)}delete(e){let t=this.field(e.popLast());qa(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return Rt(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let r=0;r<e.length;++r){let i=t.mapValue.fields[e.get(r)];qa(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},t.mapValue.fields[e.get(r)]=i),t=i}return t.mapValue.fields}applyChanges(e,t,r){On(t,((i,s)=>e[i]=s));for(let i of r)delete e[i]}clone(){return new n(oi(this.value))}};/**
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
 */var at=class n{constructor(e,t,r,i,s,a,c){this.key=e,this.documentType=t,this.version=r,this.readTime=i,this.createTime=s,this.data=a,this.documentState=c}static newInvalidDocument(e){return new n(e,0,ae.min(),ae.min(),ae.min(),ot.empty(),0)}static newFoundDocument(e,t,r,i){return new n(e,1,t,ae.min(),r,i,0)}static newNoDocument(e,t){return new n(e,2,t,ae.min(),ae.min(),ot.empty(),0)}static newUnknownDocument(e,t){return new n(e,3,t,ae.min(),ae.min(),ot.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(ae.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=ot.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=ot.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=ae.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof n&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new n(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};/**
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
 */var mr=class{constructor(e,t){this.position=e,this.inclusive=t}};function Rd(n,e,t){let r=0;for(let i=0;i<n.position.length;i++){let s=e[i],a=n.position[i];if(s.field.isKeyField()?r=ie.comparator(ie.fromName(a.referenceValue),t.key):r=fr(a,t.data.field(s.field)),s.dir==="desc"&&(r*=-1),r!==0)break}return r}function Pd(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!Rt(n.position[t],e.position[t]))return!1;return!0}/**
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
 */var gr=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function $_(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}/**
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
 */var Fs=class{},Ue=class n extends Fs{constructor(e,t,r){super(),this.field=e,this.op=t,this.value=r}static create(e,t,r){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,r):new ic(e,t,r):t==="array-contains"?new ac(e,r):t==="in"?new cc(e,r):t==="not-in"?new uc(e,r):t==="array-contains-any"?new lc(e,r):new n(e,t,r)}static createKeyFieldInFilter(e,t,r){return t==="in"?new sc(e,r):new oc(e,r)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(fr(t,this.value)):t!==null&&on(this.value)===on(t)&&this.matchesComparison(fr(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return re(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},wt=class n extends Fs{constructor(e,t){super(),this.filters=e,this.op=t,this.Pe=null}static create(e,t){return new n(e,t)}matches(e){return Nf(this)?this.filters.find((t=>!t.matches(e)))===void 0:this.filters.find((t=>t.matches(e)))!==void 0}getFlattenedFilters(){return this.Pe!==null||(this.Pe=this.filters.reduce(((e,t)=>e.concat(t.getFlattenedFilters())),[])),this.Pe}getFilters(){return Object.assign([],this.filters)}};function Nf(n){return n.op==="and"}function xf(n){return K_(n)&&Nf(n)}function K_(n){for(let e of n.filters)if(e instanceof wt)return!1;return!0}function rc(n){if(n instanceof Ue)return n.field.canonicalString()+n.op.toString()+pr(n.value);if(xf(n))return n.filters.map((e=>rc(e))).join(",");{let e=n.filters.map((t=>rc(t))).join(",");return`${n.op}(${e})`}}function Of(n,e){return n instanceof Ue?(function(r,i){return i instanceof Ue&&r.op===i.op&&r.field.isEqual(i.field)&&Rt(r.value,i.value)})(n,e):n instanceof wt?(function(r,i){return i instanceof wt&&r.op===i.op&&r.filters.length===i.filters.length?r.filters.reduce(((s,a,c)=>s&&Of(a,i.filters[c])),!0):!1})(n,e):void re(19439)}function Vf(n){return n instanceof Ue?(function(t){return`${t.field.canonicalString()} ${t.op} ${pr(t.value)}`})(n):n instanceof wt?(function(t){return t.op.toString()+" {"+t.getFilters().map(Vf).join(" ,")+"}"})(n):"Filter"}var ic=class extends Ue{constructor(e,t,r){super(e,t,r),this.key=ie.fromName(r.referenceValue)}matches(e){let t=ie.comparator(e.key,this.key);return this.matchesComparison(t)}},sc=class extends Ue{constructor(e,t){super(e,"in",t),this.keys=Lf("in",t)}matches(e){return this.keys.some((t=>t.isEqual(e.key)))}},oc=class extends Ue{constructor(e,t){super(e,"not-in",t),this.keys=Lf("not-in",t)}matches(e){return!this.keys.some((t=>t.isEqual(e.key)))}};function Lf(n,e){return(e.arrayValue?.values||[]).map((t=>ie.fromName(t.referenceValue)))}var ac=class extends Ue{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return xu(t)&&mi(t.arrayValue,this.value)}},cc=class extends Ue{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&mi(this.value.arrayValue,t)}},uc=class extends Ue{constructor(e,t){super(e,"not-in",t)}matches(e){if(mi(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!mi(this.value.arrayValue,t)}},lc=class extends Ue{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!xu(t)||!t.arrayValue.values)&&t.arrayValue.values.some((r=>mi(this.value.arrayValue,r)))}};/**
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
 */var hc=class{constructor(e,t=null,r=[],i=[],s=null,a=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=i,this.limit=s,this.startAt=a,this.endAt=c,this.Te=null}};function Cd(n,e=null,t=[],r=[],i=null,s=null,a=null){return new hc(n,e,t,r,i,s,a)}function Ou(n){let e=pe(n);if(e.Te===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map((r=>rc(r))).join(","),t+="|ob:",t+=e.orderBy.map((r=>(function(s){return s.field.canonicalString()+s.dir})(r))).join(","),Ri(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map((r=>pr(r))).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map((r=>pr(r))).join(",")),e.Te=t}return e.Te}function Vu(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!$_(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!Of(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!Pd(n.startAt,e.startAt)&&Pd(n.endAt,e.endAt)}function dc(n){return ie.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}/**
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
 */var Pn=class{constructor(e,t=null,r=[],i=[],s=null,a="F",c=null,l=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=i,this.limit=s,this.limitType=a,this.startAt=c,this.endAt=l,this.Ie=null,this.Ee=null,this.de=null,this.startAt,this.endAt}};function W_(n,e,t,r,i,s,a,c){return new Pn(n,e,t,r,i,s,a,c)}function fo(n){return new Pn(n)}function kd(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function Mf(n){return n.collectionGroup!==null}function ai(n){let e=pe(n);if(e.Ie===null){e.Ie=[];let t=new Set;for(let s of e.explicitOrderBy)e.Ie.push(s),t.add(s.field.canonicalString());let r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let c=new Ge(pt.comparator);return a.filters.forEach((l=>{l.getFlattenedFilters().forEach((p=>{p.isInequality()&&(c=c.add(p.field))}))})),c})(e).forEach((s=>{t.has(s.canonicalString())||s.isKeyField()||e.Ie.push(new gr(s,r))})),t.has(pt.keyField().canonicalString())||e.Ie.push(new gr(pt.keyField(),r))}return e.Ie}function St(n){let e=pe(n);return e.Ee||(e.Ee=H_(e,ai(n))),e.Ee}function H_(n,e){if(n.limitType==="F")return Cd(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map((i=>{let s=i.dir==="desc"?"asc":"desc";return new gr(i.field,s)}));let t=n.endAt?new mr(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new mr(n.startAt.position,n.startAt.inclusive):null;return Cd(n.path,n.collectionGroup,e,n.filters,n.limit,t,r)}}function fc(n,e){let t=n.filters.concat([e]);return new Pn(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function pc(n,e,t){return new Pn(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function po(n,e){return Vu(St(n),St(e))&&n.limitType===e.limitType}function Ff(n){return`${Ou(St(n))}|lt:${n.limitType}`}function rr(n){return`Query(target=${(function(t){let r=t.path.canonicalString();return t.collectionGroup!==null&&(r+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(r+=`, filters: [${t.filters.map((i=>Vf(i))).join(", ")}]`),Ri(t.limit)||(r+=", limit: "+t.limit),t.orderBy.length>0&&(r+=`, orderBy: [${t.orderBy.map((i=>(function(a){return`${a.field.canonicalString()} (${a.dir})`})(i))).join(", ")}]`),t.startAt&&(r+=", startAt: ",r+=t.startAt.inclusive?"b:":"a:",r+=t.startAt.position.map((i=>pr(i))).join(",")),t.endAt&&(r+=", endAt: ",r+=t.endAt.inclusive?"a:":"b:",r+=t.endAt.position.map((i=>pr(i))).join(",")),`Target(${r})`})(St(n))}; limitType=${n.limitType})`}function mo(n,e){return e.isFoundDocument()&&(function(r,i){let s=i.key.path;return r.collectionGroup!==null?i.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(s):ie.isDocumentKey(r.path)?r.path.isEqual(s):r.path.isImmediateParentOf(s)})(n,e)&&(function(r,i){for(let s of ai(r))if(!s.field.isKeyField()&&i.data.field(s.field)===null)return!1;return!0})(n,e)&&(function(r,i){for(let s of r.filters)if(!s.matches(i))return!1;return!0})(n,e)&&(function(r,i){return!(r.startAt&&!(function(a,c,l){let p=Rd(a,c,l);return a.inclusive?p<=0:p<0})(r.startAt,ai(r),i)||r.endAt&&!(function(a,c,l){let p=Rd(a,c,l);return a.inclusive?p>=0:p>0})(r.endAt,ai(r),i))})(n,e)}function Q_(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function Uf(n){return(e,t)=>{let r=!1;for(let i of ai(n)){let s=J_(i,e,t);if(s!==0)return s;r=r||i.field.isKeyField()}return 0}}function J_(n,e,t){let r=n.field.isKeyField()?ie.comparator(e.key,t.key):(function(s,a,c){let l=a.data.field(s),p=c.data.field(s);return l!==null&&p!==null?fr(l,p):re(42886)})(n.field,e,t);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return re(19790,{direction:n.dir})}}/**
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
 */var qt=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r!==void 0){for(let[i,s]of r)if(this.equalsFn(i,e))return s}}has(e){return this.get(e)!==void 0}set(e,t){let r=this.mapKeyFn(e),i=this.inner[r];if(i===void 0)return this.inner[r]=[[e,t]],void this.innerSize++;for(let s=0;s<i.length;s++)if(this.equalsFn(i[s][0],e))return void(i[s]=[e,t]);i.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r===void 0)return!1;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return r.length===1?delete this.inner[t]:r.splice(i,1),this.innerSize--,!0;return!1}forEach(e){On(this.inner,((t,r)=>{for(let[i,s]of r)e(i,s)}))}isEmpty(){return Af(this.inner)}size(){return this.innerSize}};/**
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
 */var Y_=new Ve(ie.comparator);function an(){return Y_}var Bf=new Ve(ie.comparator);function ii(...n){let e=Bf;for(let t of n)e=e.insert(t.key,t);return e}function X_(n){let e=Bf;return n.forEach(((t,r)=>e=e.insert(t,r.overlayedDocument))),e}function Tn(){return ci()}function qf(){return ci()}function ci(){return new qt((n=>n.toString()),((n,e)=>n.isEqual(e)))}var kv=new Ve(ie.comparator),Z_=new Ge(ie.comparator);function _e(...n){let e=Z_;for(let t of n)e=e.add(t);return e}var ey=new Ge(me);function ty(){return ey}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Lu(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:fi(e)?"-0":e}}function jf(n){return{integerValue:""+n}}function ny(n,e){return D_(e)?jf(e):Lu(n,e)}/**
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
 */var _r=class{constructor(){this._=void 0}};function ry(n,e,t){return n instanceof Cn?(function(i,s){let a={fields:{[Sf]:{stringValue:bf},[Pf]:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return s&&ku(s)&&(s=ho(s)),s&&(a.fields[Rf]=s),{mapValue:a}})(t,e):n instanceof kn?zf(n,e):n instanceof Dn?Gf(n,e):(function(i,s){let a=sy(i,s),c=Dd(a)+Dd(i.Ae);return nc(a)&&nc(i.Ae)?jf(c):Lu(i.serializer,c)})(n,e)}function iy(n,e,t){return n instanceof kn?zf(n,e):n instanceof Dn?Gf(n,e):t}function sy(n,e){return n instanceof yr?(function(r){return nc(r)||(function(s){return!!s&&"doubleValue"in s})(r)})(e)?e:{integerValue:0}:null}var Cn=class extends _r{},kn=class extends _r{constructor(e){super(),this.elements=e}};function zf(n,e){let t=$f(e);for(let r of n.elements)t.some((i=>Rt(i,r)))||t.push(r);return{arrayValue:{values:t}}}var Dn=class extends _r{constructor(e){super(),this.elements=e}};function Gf(n,e){let t=$f(e);for(let r of n.elements)t=t.filter((i=>!Rt(i,r)));return{arrayValue:{values:t}}}var yr=class extends _r{constructor(e,t){super(),this.serializer=e,this.Ae=t}};function Dd(n){return ke(n.integerValue||n.doubleValue)}function $f(n){return xu(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}/**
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
 */var mc=class{constructor(e,t){this.field=e,this.transform=t}};function oy(n,e){return n.field.isEqual(e.field)&&(function(r,i){return r instanceof kn&&i instanceof kn||r instanceof Dn&&i instanceof Dn?lr(r.elements,i.elements,Rt):r instanceof yr&&i instanceof yr?Rt(r.Ae,i.Ae):r instanceof Cn&&i instanceof Cn})(n.transform,e.transform)}var At=class n{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new n}static exists(e){return new n(void 0,e)}static updateTime(e){return new n(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function ks(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}var wr=class{};function Kf(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new gi(n.key,At.none()):new Nn(n.key,n.data,At.none());{let t=n.data,r=ot.empty(),i=new Ge(pt.comparator);for(let s of e.fields)if(!i.has(s)){let a=t.field(s);a===null&&s.length>1&&(s=s.popLast(),a=t.field(s)),a===null?r.delete(s):r.set(s,a),i=i.add(s)}return new jt(n.key,r,new _t(i.toArray()),At.none())}}function ay(n,e,t){n instanceof Nn?(function(i,s,a){let c=i.value.clone(),l=xd(i.fieldTransforms,s,a.transformResults);c.setAll(l),s.convertToFoundDocument(a.version,c).setHasCommittedMutations()})(n,e,t):n instanceof jt?(function(i,s,a){if(!ks(i.precondition,s))return void s.convertToUnknownDocument(a.version);let c=xd(i.fieldTransforms,s,a.transformResults),l=s.data;l.setAll(Wf(i)),l.setAll(c),s.convertToFoundDocument(a.version,l).setHasCommittedMutations()})(n,e,t):(function(i,s,a){s.convertToNoDocument(a.version).setHasCommittedMutations()})(0,e,t)}function ui(n,e,t,r){return n instanceof Nn?(function(s,a,c,l){if(!ks(s.precondition,a))return c;let p=s.value.clone(),I=Od(s.fieldTransforms,l,a);return p.setAll(I),a.convertToFoundDocument(a.version,p).setHasLocalMutations(),null})(n,e,t,r):n instanceof jt?(function(s,a,c,l){if(!ks(s.precondition,a))return c;let p=Od(s.fieldTransforms,l,a),I=a.data;return I.setAll(Wf(s)),I.setAll(p),a.convertToFoundDocument(a.version,I).setHasLocalMutations(),c===null?null:c.unionWith(s.fieldMask.fields).unionWith(s.fieldTransforms.map((T=>T.field)))})(n,e,t,r):(function(s,a,c){return ks(s.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):c})(n,e,t)}function Nd(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!(function(r,i){return r===void 0&&i===void 0||!(!r||!i)&&lr(r,i,((s,a)=>oy(s,a)))})(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}var Nn=class extends wr{constructor(e,t,r,i=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}},jt=class extends wr{constructor(e,t,r,i,s=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=i,this.fieldTransforms=s,this.type=1}getFieldMask(){return this.fieldMask}};function Wf(n){let e=new Map;return n.fieldMask.fields.forEach((t=>{if(!t.isEmpty()){let r=n.data.field(t);e.set(t,r)}})),e}function xd(n,e,t){let r=new Map;Ee(n.length===t.length,32656,{Re:t.length,Ve:n.length});for(let i=0;i<t.length;i++){let s=n[i],a=s.transform,c=e.data.field(s.field);r.set(s.field,iy(a,c,t[i]))}return r}function Od(n,e,t){let r=new Map;for(let i of n){let s=i.transform,a=t.data.field(i.field);r.set(i.field,ry(s,a,e))}return r}var gi=class extends wr{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},Us=class extends wr{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};/**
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
 */var gc=class{constructor(e,t,r,i){this.batchId=e,this.localWriteTime=t,this.baseMutations=r,this.mutations=i}applyToRemoteDocument(e,t){let r=t.mutationResults;for(let i=0;i<this.mutations.length;i++){let s=this.mutations[i];s.key.isEqual(e.key)&&ay(s,e,r[i])}}applyToLocalView(e,t){for(let r of this.baseMutations)r.key.isEqual(e.key)&&(t=ui(r,e,t,this.localWriteTime));for(let r of this.mutations)r.key.isEqual(e.key)&&(t=ui(r,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let r=qf();return this.mutations.forEach((i=>{let s=e.get(i.key),a=s.overlayedDocument,c=this.applyToLocalView(a,s.mutatedFields);c=t.has(i.key)?null:c;let l=Kf(a,c);l!==null&&r.set(i.key,l),a.isValidDocument()||a.convertToNoDocument(ae.min())})),r}keys(){return this.mutations.reduce(((e,t)=>e.add(t.key)),_e())}isEqual(e){return this.batchId===e.batchId&&lr(this.mutations,e.mutations,((t,r)=>Nd(t,r)))&&lr(this.baseMutations,e.baseMutations,((t,r)=>Nd(t,r)))}};/**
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
 */var _c=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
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
 */var yc=class{constructor(e,t){this.count=e,this.unchangedNames=t}};/**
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
 */var Me,ge;function cy(n){switch(n){case V.OK:return re(64938);case V.CANCELLED:case V.UNKNOWN:case V.DEADLINE_EXCEEDED:case V.RESOURCE_EXHAUSTED:case V.INTERNAL:case V.UNAVAILABLE:case V.UNAUTHENTICATED:return!1;case V.INVALID_ARGUMENT:case V.NOT_FOUND:case V.ALREADY_EXISTS:case V.PERMISSION_DENIED:case V.FAILED_PRECONDITION:case V.ABORTED:case V.OUT_OF_RANGE:case V.UNIMPLEMENTED:case V.DATA_LOSS:return!0;default:return re(15467,{code:n})}}function Hf(n){if(n===void 0)return Ft("GRPC error has no .code"),V.UNKNOWN;switch(n){case Me.OK:return V.OK;case Me.CANCELLED:return V.CANCELLED;case Me.UNKNOWN:return V.UNKNOWN;case Me.DEADLINE_EXCEEDED:return V.DEADLINE_EXCEEDED;case Me.RESOURCE_EXHAUSTED:return V.RESOURCE_EXHAUSTED;case Me.INTERNAL:return V.INTERNAL;case Me.UNAVAILABLE:return V.UNAVAILABLE;case Me.UNAUTHENTICATED:return V.UNAUTHENTICATED;case Me.INVALID_ARGUMENT:return V.INVALID_ARGUMENT;case Me.NOT_FOUND:return V.NOT_FOUND;case Me.ALREADY_EXISTS:return V.ALREADY_EXISTS;case Me.PERMISSION_DENIED:return V.PERMISSION_DENIED;case Me.FAILED_PRECONDITION:return V.FAILED_PRECONDITION;case Me.ABORTED:return V.ABORTED;case Me.OUT_OF_RANGE:return V.OUT_OF_RANGE;case Me.UNIMPLEMENTED:return V.UNIMPLEMENTED;case Me.DATA_LOSS:return V.DATA_LOSS;default:return re(39323,{code:n})}}(ge=Me||(Me={}))[ge.OK=0]="OK",ge[ge.CANCELLED=1]="CANCELLED",ge[ge.UNKNOWN=2]="UNKNOWN",ge[ge.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",ge[ge.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",ge[ge.NOT_FOUND=5]="NOT_FOUND",ge[ge.ALREADY_EXISTS=6]="ALREADY_EXISTS",ge[ge.PERMISSION_DENIED=7]="PERMISSION_DENIED",ge[ge.UNAUTHENTICATED=16]="UNAUTHENTICATED",ge[ge.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",ge[ge.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",ge[ge.ABORTED=10]="ABORTED",ge[ge.OUT_OF_RANGE=11]="OUT_OF_RANGE",ge[ge.UNIMPLEMENTED=12]="UNIMPLEMENTED",ge[ge.INTERNAL=13]="INTERNAL",ge[ge.UNAVAILABLE=14]="UNAVAILABLE",ge[ge.DATA_LOSS=15]="DATA_LOSS";/**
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
 */var uy=null;/**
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
 */function ly(){return new TextEncoder}/**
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
 */var hy=new xt([4294967295,4294967295],0);function Vd(n){let e=ly().encode(n),t=new Oa;return t.update(e),new Uint8Array(t.digest())}function Ld(n){let e=new DataView(n.buffer),t=e.getUint32(0,!0),r=e.getUint32(4,!0),i=e.getUint32(8,!0),s=e.getUint32(12,!0);return[new xt([t,r],0),new xt([i,s],0)]}var wc=class n{constructor(e,t,r){if(this.bitmap=e,this.padding=t,this.hashCount=r,t<0||t>=8)throw new An(`Invalid padding: ${t}`);if(r<0)throw new An(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new An(`Invalid hash count: ${r}`);if(e.length===0&&t!==0)throw new An(`Invalid padding when bitmap length is 0: ${t}`);this.ge=8*e.length-t,this.pe=xt.fromNumber(this.ge)}ye(e,t,r){let i=e.add(t.multiply(xt.fromNumber(r)));return i.compare(hy)===1&&(i=new xt([i.getBits(0),i.getBits(1)],0)),i.modulo(this.pe).toNumber()}we(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.ge===0)return!1;let t=Vd(e),[r,i]=Ld(t);for(let s=0;s<this.hashCount;s++){let a=this.ye(r,i,s);if(!this.we(a))return!1}return!0}static create(e,t,r){let i=e%8==0?0:8-e%8,s=new Uint8Array(Math.ceil(e/8)),a=new n(s,i,t);return r.forEach((c=>a.insert(c))),a}insert(e){if(this.ge===0)return;let t=Vd(e),[r,i]=Ld(t);for(let s=0;s<this.hashCount;s++){let a=this.ye(r,i,s);this.Se(a)}}Se(e){let t=Math.floor(e/8),r=e%8;this.bitmap[t]|=1<<r}},An=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};/**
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
 */var Bs=class n{constructor(e,t,r,i,s){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=r,this.documentUpdates=i,this.resolvedLimboDocuments=s}static createSynthesizedRemoteEventForCurrentChange(e,t,r){let i=new Map;return i.set(e,_i.createSynthesizedTargetChangeForCurrentChange(e,t,r)),new n(ae.min(),i,new Ve(me),an(),_e())}},_i=class n{constructor(e,t,r,i,s){this.resumeToken=e,this.current=t,this.addedDocuments=r,this.modifiedDocuments=i,this.removedDocuments=s}static createSynthesizedTargetChangeForCurrentChange(e,t,r){return new n(r,t,_e(),_e(),_e())}};/**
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
 */var ar=class{constructor(e,t,r,i){this.be=e,this.removedTargetIds=t,this.key=r,this.De=i}},qs=class{constructor(e,t){this.targetId=e,this.Ce=t}},js=class{constructor(e,t,r=Ze.EMPTY_BYTE_STRING,i=null){this.state=e,this.targetIds=t,this.resumeToken=r,this.cause=i}},zs=class{constructor(){this.ve=0,this.Fe=Md(),this.Me=Ze.EMPTY_BYTE_STRING,this.xe=!1,this.Oe=!0}get current(){return this.xe}get resumeToken(){return this.Me}get Ne(){return this.ve!==0}get Be(){return this.Oe}Le(e){e.approximateByteSize()>0&&(this.Oe=!0,this.Me=e)}ke(){let e=_e(),t=_e(),r=_e();return this.Fe.forEach(((i,s)=>{switch(s){case 0:e=e.add(i);break;case 2:t=t.add(i);break;case 1:r=r.add(i);break;default:re(38017,{changeType:s})}})),new _i(this.Me,this.xe,e,t,r)}qe(){this.Oe=!1,this.Fe=Md()}Qe(e,t){this.Oe=!0,this.Fe=this.Fe.insert(e,t)}$e(e){this.Oe=!0,this.Fe=this.Fe.remove(e)}Ue(){this.ve+=1}Ke(){this.ve-=1,Ee(this.ve>=0,3241,{ve:this.ve})}We(){this.Oe=!0,this.xe=!0}},Ic=class{constructor(e){this.Ge=e,this.ze=new Map,this.je=an(),this.Je=Rs(),this.He=Rs(),this.Ye=new Ve(me)}Ze(e){for(let t of e.be)e.De&&e.De.isFoundDocument()?this.Xe(t,e.De):this.et(t,e.key,e.De);for(let t of e.removedTargetIds)this.et(t,e.key,e.De)}tt(e){this.forEachTarget(e,(t=>{let r=this.nt(t);switch(e.state){case 0:this.rt(t)&&r.Le(e.resumeToken);break;case 1:r.Ke(),r.Ne||r.qe(),r.Le(e.resumeToken);break;case 2:r.Ke(),r.Ne||this.removeTarget(t);break;case 3:this.rt(t)&&(r.We(),r.Le(e.resumeToken));break;case 4:this.rt(t)&&(this.it(t),r.Le(e.resumeToken));break;default:re(56790,{state:e.state})}}))}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.ze.forEach(((r,i)=>{this.rt(i)&&t(i)}))}st(e){let t=e.targetId,r=e.Ce.count,i=this.ot(t);if(i){let s=i.target;if(dc(s))if(r===0){let a=new ie(s.path);this.et(t,a,at.newNoDocument(a,ae.min()))}else Ee(r===1,20013,{expectedCount:r});else{let a=this._t(t);if(a!==r){let c=this.ut(e),l=c?this.ct(c,e,a):1;if(l!==0){this.it(t);let p=l===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Ye=this.Ye.insert(t,p)}uy?.lt((function(I,T,A,x,q){let H={localCacheCount:I,existenceFilterCount:T.count,databaseId:A.database,projectId:A.projectId},F=T.unchangedNames;return F&&(H.bloomFilter={applied:q===0,hashCount:F?.hashCount??0,bitmapLength:F?.bits?.bitmap?.length??0,padding:F?.bits?.padding??0,mightContain:J=>x?.mightContain(J)??!1}),H})(a,e.Ce,this.Ge.ht(),c,l))}}}}ut(e){let t=e.Ce.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:r="",padding:i=0},hashCount:s=0}=t,a,c;try{a=Bt(r).toUint8Array()}catch(l){if(l instanceof Vs)return ur("Decoding the base64 bloom filter in existence filter failed ("+l.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw l}try{c=new wc(a,i,s)}catch(l){return ur(l instanceof An?"BloomFilter error: ":"Applying bloom filter failed: ",l),null}return c.ge===0?null:c}ct(e,t,r){return t.Ce.count===r-this.Pt(e,t.targetId)?0:2}Pt(e,t){let r=this.Ge.getRemoteKeysForTarget(t),i=0;return r.forEach((s=>{let a=this.Ge.ht(),c=`projects/${a.projectId}/databases/${a.database}/documents/${s.path.canonicalString()}`;e.mightContain(c)||(this.et(t,s,null),i++)})),i}Tt(e){let t=new Map;this.ze.forEach(((s,a)=>{let c=this.ot(a);if(c){if(s.current&&dc(c.target)){let l=new ie(c.target.path);this.It(l).has(a)||this.Et(a,l)||this.et(a,l,at.newNoDocument(l,e))}s.Be&&(t.set(a,s.ke()),s.qe())}}));let r=_e();this.He.forEach(((s,a)=>{let c=!0;a.forEachWhile((l=>{let p=this.ot(l);return!p||p.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)})),c&&(r=r.add(s))})),this.je.forEach(((s,a)=>a.setReadTime(e)));let i=new Bs(e,t,this.Ye,this.je,r);return this.je=an(),this.Je=Rs(),this.He=Rs(),this.Ye=new Ve(me),i}Xe(e,t){if(!this.rt(e))return;let r=this.Et(e,t.key)?2:0;this.nt(e).Qe(t.key,r),this.je=this.je.insert(t.key,t),this.Je=this.Je.insert(t.key,this.It(t.key).add(e)),this.He=this.He.insert(t.key,this.dt(t.key).add(e))}et(e,t,r){if(!this.rt(e))return;let i=this.nt(e);this.Et(e,t)?i.Qe(t,1):i.$e(t),this.He=this.He.insert(t,this.dt(t).delete(e)),this.He=this.He.insert(t,this.dt(t).add(e)),r&&(this.je=this.je.insert(t,r))}removeTarget(e){this.ze.delete(e)}_t(e){let t=this.nt(e).ke();return this.Ge.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}Ue(e){this.nt(e).Ue()}nt(e){let t=this.ze.get(e);return t||(t=new zs,this.ze.set(e,t)),t}dt(e){let t=this.He.get(e);return t||(t=new Ge(me),this.He=this.He.insert(e,t)),t}It(e){let t=this.Je.get(e);return t||(t=new Ge(me),this.Je=this.Je.insert(e,t)),t}rt(e){let t=this.ot(e)!==null;return t||Q("WatchChangeAggregator","Detected inactive target",e),t}ot(e){let t=this.ze.get(e);return t&&t.Ne?null:this.Ge.At(e)}it(e){this.ze.set(e,new zs),this.Ge.getRemoteKeysForTarget(e).forEach((t=>{this.et(e,t,null)}))}Et(e,t){return this.Ge.getRemoteKeysForTarget(e).has(t)}};function Rs(){return new Ve(ie.comparator)}function Md(){return new Ve(ie.comparator)}var dy={asc:"ASCENDING",desc:"DESCENDING"},fy={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},py={and:"AND",or:"OR"},vc=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function Ec(n,e){return n.useProto3Json||Ri(e)?e:{value:e}}function Gs(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Qf(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function my(n,e){return Gs(n,e.toTimestamp())}function Lt(n){return Ee(!!n,49232),ae.fromTimestamp((function(t){let r=Ut(t);return new Oe(r.seconds,r.nanos)})(n))}function Mu(n,e){return Tc(n,e).canonicalString()}function Tc(n,e){let t=(function(i){return new be(["projects",i.projectId,"databases",i.database])})(n).child("documents");return e===void 0?t:t.child(e)}function Jf(n){let e=be.fromString(n);return Ee(tp(e),10190,{key:e.toString()}),e}function $s(n,e){return Mu(n.databaseId,e.path)}function li(n,e){let t=Jf(e);if(t.get(1)!==n.databaseId.projectId)throw new G(V.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new G(V.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new ie(Xf(t))}function Yf(n,e){return Mu(n.databaseId,e)}function gy(n){let e=Jf(n);return e.length===4?be.emptyPath():Xf(e)}function Fd(n){return new be(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function Xf(n){return Ee(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function Ud(n,e,t){return{name:$s(n,e),fields:t.value.mapValue.fields}}function _y(n,e){return"found"in e?(function(r,i){Ee(!!i.found,43571),i.found.name,i.found.updateTime;let s=li(r,i.found.name),a=Lt(i.found.updateTime),c=i.found.createTime?Lt(i.found.createTime):ae.min(),l=new ot({mapValue:{fields:i.found.fields}});return at.newFoundDocument(s,a,c,l)})(n,e):"missing"in e?(function(r,i){Ee(!!i.missing,3894),Ee(!!i.readTime,22933);let s=li(r,i.missing),a=Lt(i.readTime);return at.newNoDocument(s,a)})(n,e):re(7234,{result:e})}function yy(n,e){let t;if("targetChange"in e){e.targetChange;let r=(function(p){return p==="NO_CHANGE"?0:p==="ADD"?1:p==="REMOVE"?2:p==="CURRENT"?3:p==="RESET"?4:re(39313,{state:p})})(e.targetChange.targetChangeType||"NO_CHANGE"),i=e.targetChange.targetIds||[],s=(function(p,I){return p.useProto3Json?(Ee(I===void 0||typeof I=="string",58123),Ze.fromBase64String(I||"")):(Ee(I===void 0||I instanceof Buffer||I instanceof Uint8Array,16193),Ze.fromUint8Array(I||new Uint8Array))})(n,e.targetChange.resumeToken),a=e.targetChange.cause,c=a&&(function(p){let I=p.code===void 0?V.UNKNOWN:Hf(p.code);return new G(I,p.message||"")})(a);t=new js(r,i,s,c||null)}else if("documentChange"in e){e.documentChange;let r=e.documentChange;r.document,r.document.name,r.document.updateTime;let i=li(n,r.document.name),s=Lt(r.document.updateTime),a=r.document.createTime?Lt(r.document.createTime):ae.min(),c=new ot({mapValue:{fields:r.document.fields}}),l=at.newFoundDocument(i,s,a,c),p=r.targetIds||[],I=r.removedTargetIds||[];t=new ar(p,I,l.key,l)}else if("documentDelete"in e){e.documentDelete;let r=e.documentDelete;r.document;let i=li(n,r.document),s=r.readTime?Lt(r.readTime):ae.min(),a=at.newNoDocument(i,s),c=r.removedTargetIds||[];t=new ar([],c,a.key,a)}else if("documentRemove"in e){e.documentRemove;let r=e.documentRemove;r.document;let i=li(n,r.document),s=r.removedTargetIds||[];t=new ar([],s,i,null)}else{if(!("filter"in e))return re(11601,{Rt:e});{e.filter;let r=e.filter;r.targetId;let{count:i=0,unchangedNames:s}=r,a=new yc(i,s),c=r.targetId;t=new qs(c,a)}}return t}function wy(n,e){let t;if(e instanceof Nn)t={update:Ud(n,e.key,e.value)};else if(e instanceof gi)t={delete:$s(n,e.key)};else if(e instanceof jt)t={update:Ud(n,e.key,e.data),updateMask:Ry(e.fieldMask)};else{if(!(e instanceof Us))return re(16599,{Vt:e.type});t={verify:$s(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map((r=>(function(s,a){let c=a.transform;if(c instanceof Cn)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof kn)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof Dn)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof yr)return{fieldPath:a.field.canonicalString(),increment:c.Ae};throw re(20930,{transform:a.transform})})(0,r)))),e.precondition.isNone||(t.currentDocument=(function(i,s){return s.updateTime!==void 0?{updateTime:my(i,s.updateTime)}:s.exists!==void 0?{exists:s.exists}:re(27497)})(n,e.precondition)),t}function Iy(n,e){return{documents:[Yf(n,e.path)]}}function vy(n,e){let t={structuredQuery:{}},r=e.path,i;e.collectionGroup!==null?(i=r,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(i=r.popLast(),t.structuredQuery.from=[{collectionId:r.lastSegment()}]),t.parent=Yf(n,i);let s=(function(p){if(p.length!==0)return ep(wt.create(p,"and"))})(e.filters);s&&(t.structuredQuery.where=s);let a=(function(p){if(p.length!==0)return p.map((I=>(function(A){return{field:ir(A.field),direction:Ay(A.dir)}})(I)))})(e.orderBy);a&&(t.structuredQuery.orderBy=a);let c=Ec(n,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=(function(p){return{before:p.inclusive,values:p.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(p){return{before:!p.inclusive,values:p.position}})(e.endAt)),{ft:t,parent:i}}function Ey(n){let e=gy(n.parent),t=n.structuredQuery,r=t.from?t.from.length:0,i=null;if(r>0){Ee(r===1,65062);let I=t.from[0];I.allDescendants?i=I.collectionId:e=e.child(I.collectionId)}let s=[];t.where&&(s=(function(T){let A=Zf(T);return A instanceof wt&&xf(A)?A.getFilters():[A]})(t.where));let a=[];t.orderBy&&(a=(function(T){return T.map((A=>(function(q){return new gr(sr(q.field),(function(F){switch(F){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(q.direction))})(A)))})(t.orderBy));let c=null;t.limit&&(c=(function(T){let A;return A=typeof T=="object"?T.value:T,Ri(A)?null:A})(t.limit));let l=null;t.startAt&&(l=(function(T){let A=!!T.before,x=T.values||[];return new mr(x,A)})(t.startAt));let p=null;return t.endAt&&(p=(function(T){let A=!T.before,x=T.values||[];return new mr(x,A)})(t.endAt)),W_(e,i,a,s,c,"F",l,p)}function Ty(n,e){let t=(function(i){switch(i){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return re(28987,{purpose:i})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function Zf(n){return n.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":let r=sr(t.unaryFilter.field);return Ue.create(r,"==",{doubleValue:NaN});case"IS_NULL":let i=sr(t.unaryFilter.field);return Ue.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let s=sr(t.unaryFilter.field);return Ue.create(s,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let a=sr(t.unaryFilter.field);return Ue.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return re(61313);default:return re(60726)}})(n):n.fieldFilter!==void 0?(function(t){return Ue.create(sr(t.fieldFilter.field),(function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return re(58110);default:return re(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(t){return wt.create(t.compositeFilter.filters.map((r=>Zf(r))),(function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return re(1026)}})(t.compositeFilter.op))})(n):re(30097,{filter:n})}function Ay(n){return dy[n]}function by(n){return fy[n]}function Sy(n){return py[n]}function ir(n){return{fieldPath:n.canonicalString()}}function sr(n){return pt.fromServerFormat(n.fieldPath)}function ep(n){return n instanceof Ue?(function(t){if(t.op==="=="){if(Sd(t.value))return{unaryFilter:{field:ir(t.field),op:"IS_NAN"}};if(bd(t.value))return{unaryFilter:{field:ir(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(Sd(t.value))return{unaryFilter:{field:ir(t.field),op:"IS_NOT_NAN"}};if(bd(t.value))return{unaryFilter:{field:ir(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:ir(t.field),op:by(t.op),value:t.value}}})(n):n instanceof wt?(function(t){let r=t.getFilters().map((i=>ep(i)));return r.length===1?r[0]:{compositeFilter:{op:Sy(t.op),filters:r}}})(n):re(54877,{filter:n})}function Ry(n){let e=[];return n.fields.forEach((t=>e.push(t.canonicalString()))),{fieldPaths:e}}function tp(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}/**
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
 */var yi=class n{constructor(e,t,r,i,s=ae.min(),a=ae.min(),c=Ze.EMPTY_BYTE_STRING,l=null){this.target=e,this.targetId=t,this.purpose=r,this.sequenceNumber=i,this.snapshotVersion=s,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=c,this.expectedCount=l}withSequenceNumber(e){return new n(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};/**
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
 */var Ac=class{constructor(e){this.yt=e}};function Py(n){let e=Ey({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?pc(e,e.limit,"L"):e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var Ks=class{constructor(){}Dt(e,t){this.Ct(e,t),t.vt()}Ct(e,t){if("nullValue"in e)this.Ft(t,5);else if("booleanValue"in e)this.Ft(t,10),t.Mt(e.booleanValue?1:0);else if("integerValue"in e)this.Ft(t,15),t.Mt(ke(e.integerValue));else if("doubleValue"in e){let r=ke(e.doubleValue);isNaN(r)?this.Ft(t,13):(this.Ft(t,15),fi(r)?t.Mt(0):t.Mt(r))}else if("timestampValue"in e){let r=e.timestampValue;this.Ft(t,20),typeof r=="string"&&(r=Ut(r)),t.xt(`${r.seconds||""}`),t.Mt(r.nanos||0)}else if("stringValue"in e)this.Ot(e.stringValue,t),this.Nt(t);else if("bytesValue"in e)this.Ft(t,30),t.Bt(Bt(e.bytesValue)),this.Nt(t);else if("referenceValue"in e)this.Lt(e.referenceValue,t);else if("geoPointValue"in e){let r=e.geoPointValue;this.Ft(t,45),t.Mt(r.latitude||0),t.Mt(r.longitude||0)}else"mapValue"in e?Df(e)?this.Ft(t,Number.MAX_SAFE_INTEGER):kf(e)?this.kt(e.mapValue,t):(this.qt(e.mapValue,t),this.Nt(t)):"arrayValue"in e?(this.Qt(e.arrayValue,t),this.Nt(t)):re(19022,{$t:e})}Ot(e,t){this.Ft(t,25),this.Ut(e,t)}Ut(e,t){t.xt(e)}qt(e,t){let r=e.fields||{};this.Ft(t,55);for(let i of Object.keys(r))this.Ot(i,t),this.Ct(r[i],t)}kt(e,t){let r=e.fields||{};this.Ft(t,53);let i=dr,s=r[i].arrayValue?.values?.length||0;this.Ft(t,15),t.Mt(ke(s)),this.Ot(i,t),this.Ct(r[i],t)}Qt(e,t){let r=e.values||[];this.Ft(t,50);for(let i of r)this.Ct(i,t)}Lt(e,t){this.Ft(t,37),ie.fromName(e).path.forEach((r=>{this.Ft(t,60),this.Ut(r,t)}))}Ft(e,t){e.Mt(t)}Nt(e){e.Mt(2)}};Ks.Kt=new Ks;/**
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
 */var bc=class{constructor(){this.Cn=new Sc}addToCollectionParentIndex(e,t){return this.Cn.add(t),U.resolve()}getCollectionParents(e,t){return U.resolve(this.Cn.getEntries(t))}addFieldIndex(e,t){return U.resolve()}deleteFieldIndex(e,t){return U.resolve()}deleteAllFieldIndexes(e){return U.resolve()}createTargetIndexes(e,t){return U.resolve()}getDocumentsMatchingTarget(e,t){return U.resolve(null)}getIndexType(e,t){return U.resolve(0)}getFieldIndexes(e,t){return U.resolve([])}getNextCollectionGroupToUpdate(e){return U.resolve(null)}getMinOffset(e,t){return U.resolve(Rn.min())}getMinOffsetFromCollectionGroup(e,t){return U.resolve(Rn.min())}updateCollectionGroup(e,t,r){return U.resolve()}updateIndexEntries(e,t){return U.resolve()}},Sc=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),r=e.popLast(),i=this.index[t]||new Ge(be.comparator),s=!i.has(r);return this.index[t]=i.add(r),s}has(e){let t=e.lastSegment(),r=e.popLast(),i=this.index[t];return i&&i.has(r)}getEntries(e){return(this.index[e]||new Ge(be.comparator)).toArray()}};/**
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
 */var Dv=new Uint8Array(0);/**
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
 */var Bd={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},np=41943040,ft=class n{static withCacheSize(e){return new n(e,n.DEFAULT_COLLECTION_PERCENTILE,n.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=r}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */ft.DEFAULT_COLLECTION_PERCENTILE=10,ft.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,ft.DEFAULT=new ft(np,ft.DEFAULT_COLLECTION_PERCENTILE,ft.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),ft.DISABLED=new ft(-1,0,0);/**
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
 */var wi=class n{constructor(e){this.ar=e}next(){return this.ar+=2,this.ar}static ur(){return new n(0)}static cr(){return new n(-1)}};/**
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
 */var qd="LruGarbageCollector",Cy=1048576;function jd([n,e],[t,r]){let i=me(n,t);return i===0?me(e,r):i}var Rc=class{constructor(e){this.Ir=e,this.buffer=new Ge(jd),this.Er=0}dr(){return++this.Er}Ar(e){let t=[e,this.dr()];if(this.buffer.size<this.Ir)this.buffer=this.buffer.add(t);else{let r=this.buffer.last();jd(t,r)<0&&(this.buffer=this.buffer.delete(r).add(t))}}get maxValue(){return this.buffer.last()[0]}},Pc=class{constructor(e,t,r){this.garbageCollector=e,this.asyncQueue=t,this.localStore=r,this.Rr=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Vr(6e4)}stop(){this.Rr&&(this.Rr.cancel(),this.Rr=null)}get started(){return this.Rr!==null}Vr(e){Q(qd,`Garbage collection scheduled in ${e}ms`),this.Rr=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.Rr=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){Cr(t)?Q(qd,"Ignoring IndexedDB error during garbage collection: ",t):await lo(t)}await this.Vr(3e5)}))}},Cc=class{constructor(e,t){this.mr=e,this.params=t}calculateTargetCount(e,t){return this.mr.gr(e).next((r=>Math.floor(t/100*r)))}nthSequenceNumber(e,t){if(t===0)return U.resolve(hr.ce);let r=new Rc(t);return this.mr.forEachTarget(e,(i=>r.Ar(i.sequenceNumber))).next((()=>this.mr.pr(e,(i=>r.Ar(i))))).next((()=>r.maxValue))}removeTargets(e,t,r){return this.mr.removeTargets(e,t,r)}removeOrphanedDocuments(e,t){return this.mr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(Q("LruGarbageCollector","Garbage collection skipped; disabled"),U.resolve(Bd)):this.getCacheSize(e).next((r=>r<this.params.cacheSizeCollectionThreshold?(Q("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),Bd):this.yr(e,t)))}getCacheSize(e){return this.mr.getCacheSize(e)}yr(e,t){let r,i,s,a,c,l,p,I=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((T=>(T>this.params.maximumSequenceNumbersToCollect?(Q("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${T}`),i=this.params.maximumSequenceNumbersToCollect):i=T,a=Date.now(),this.nthSequenceNumber(e,i)))).next((T=>(r=T,c=Date.now(),this.removeTargets(e,r,t)))).next((T=>(s=T,l=Date.now(),this.removeOrphanedDocuments(e,r)))).next((T=>(p=Date.now(),nr()<=fe.DEBUG&&Q("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-I}ms
	Determined least recently used ${i} in `+(c-a)+`ms
	Removed ${s} targets in `+(l-c)+`ms
	Removed ${T} documents in `+(p-l)+`ms
Total Duration: ${p-I}ms`),U.resolve({didRun:!0,sequenceNumbersCollected:i,targetsRemoved:s,documentsRemoved:T}))))}};function ky(n,e){return new Cc(n,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var kc=class{constructor(){this.changes=new qt((e=>e.toString()),((e,t)=>e.isEqual(t))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,at.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let r=this.changes.get(t);return r!==void 0?U.resolve(r):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};/**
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
 */var Dc=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};/**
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
 */var Nc=class{constructor(e,t,r,i){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=r,this.indexManager=i}getDocument(e,t){let r=null;return this.documentOverlayCache.getOverlay(e,t).next((i=>(r=i,this.remoteDocumentCache.getEntry(e,t)))).next((i=>(r!==null&&ui(r.mutation,i,_t.empty(),Oe.now()),i)))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.getLocalViewOfDocuments(e,r,_e()).next((()=>r))))}getLocalViewOfDocuments(e,t,r=_e()){let i=Tn();return this.populateOverlays(e,i,t).next((()=>this.computeViews(e,t,i,r).next((s=>{let a=ii();return s.forEach(((c,l)=>{a=a.insert(c,l.overlayedDocument)})),a}))))}getOverlayedDocuments(e,t){let r=Tn();return this.populateOverlays(e,r,t).next((()=>this.computeViews(e,t,r,_e())))}populateOverlays(e,t,r){let i=[];return r.forEach((s=>{t.has(s)||i.push(s)})),this.documentOverlayCache.getOverlays(e,i).next((s=>{s.forEach(((a,c)=>{t.set(a,c)}))}))}computeViews(e,t,r,i){let s=an(),a=ci(),c=(function(){return ci()})();return t.forEach(((l,p)=>{let I=r.get(p.key);i.has(p.key)&&(I===void 0||I.mutation instanceof jt)?s=s.insert(p.key,p):I!==void 0?(a.set(p.key,I.mutation.getFieldMask()),ui(I.mutation,p,I.mutation.getFieldMask(),Oe.now())):a.set(p.key,_t.empty())})),this.recalculateAndSaveOverlays(e,s).next((l=>(l.forEach(((p,I)=>a.set(p,I))),t.forEach(((p,I)=>c.set(p,new Dc(I,a.get(p)??null)))),c)))}recalculateAndSaveOverlays(e,t){let r=ci(),i=new Ve(((a,c)=>a-c)),s=_e();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next((a=>{for(let c of a)c.keys().forEach((l=>{let p=t.get(l);if(p===null)return;let I=r.get(l)||_t.empty();I=c.applyToLocalView(p,I),r.set(l,I);let T=(i.get(c.batchId)||_e()).add(l);i=i.insert(c.batchId,T)}))})).next((()=>{let a=[],c=i.getReverseIterator();for(;c.hasNext();){let l=c.getNext(),p=l.key,I=l.value,T=qf();I.forEach((A=>{if(!s.has(A)){let x=Kf(t.get(A),r.get(A));x!==null&&T.set(A,x),s=s.add(A)}})),a.push(this.documentOverlayCache.saveOverlays(e,p,T))}return U.waitFor(a)})).next((()=>r))}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.recalculateAndSaveOverlays(e,r)))}getDocumentsMatchingQuery(e,t,r,i){return(function(a){return ie.isDocumentKey(a.path)&&a.collectionGroup===null&&a.filters.length===0})(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):Mf(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,r,i):this.getDocumentsMatchingCollectionQuery(e,t,r,i)}getNextDocuments(e,t,r,i){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,r,i).next((s=>{let a=i-s.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,r.largestBatchId,i-s.size):U.resolve(Tn()),c=di,l=s;return a.next((p=>U.forEach(p,((I,T)=>(c<T.largestBatchId&&(c=T.largestBatchId),s.get(I)?U.resolve():this.remoteDocumentCache.getEntry(e,I).next((A=>{l=l.insert(I,A)}))))).next((()=>this.populateOverlays(e,p,s))).next((()=>this.computeViews(e,l,p,_e()))).next((I=>({batchId:c,changes:X_(I)})))))}))}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new ie(t)).next((r=>{let i=ii();return r.isFoundDocument()&&(i=i.insert(r.key,r)),i}))}getDocumentsMatchingCollectionGroupQuery(e,t,r,i){let s=t.collectionGroup,a=ii();return this.indexManager.getCollectionParents(e,s).next((c=>U.forEach(c,(l=>{let p=(function(T,A){return new Pn(A,null,T.explicitOrderBy.slice(),T.filters.slice(),T.limit,T.limitType,T.startAt,T.endAt)})(t,l.child(s));return this.getDocumentsMatchingCollectionQuery(e,p,r,i).next((I=>{I.forEach(((T,A)=>{a=a.insert(T,A)}))}))})).next((()=>a))))}getDocumentsMatchingCollectionQuery(e,t,r,i){let s;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,r.largestBatchId).next((a=>(s=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,s,i)))).next((a=>{s.forEach(((l,p)=>{let I=p.getKey();a.get(I)===null&&(a=a.insert(I,at.newInvalidDocument(I)))}));let c=ii();return a.forEach(((l,p)=>{let I=s.get(l);I!==void 0&&ui(I.mutation,p,_t.empty(),Oe.now()),mo(t,p)&&(c=c.insert(l,p))})),c}))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xc=class{constructor(e){this.serializer=e,this.Lr=new Map,this.kr=new Map}getBundleMetadata(e,t){return U.resolve(this.Lr.get(t))}saveBundleMetadata(e,t){return this.Lr.set(t.id,(function(i){return{id:i.id,version:i.version,createTime:Lt(i.createTime)}})(t)),U.resolve()}getNamedQuery(e,t){return U.resolve(this.kr.get(t))}saveNamedQuery(e,t){return this.kr.set(t.name,(function(i){return{name:i.name,query:Py(i.bundledQuery),readTime:Lt(i.readTime)}})(t)),U.resolve()}};/**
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
 */var Oc=class{constructor(){this.overlays=new Ve(ie.comparator),this.qr=new Map}getOverlay(e,t){return U.resolve(this.overlays.get(t))}getOverlays(e,t){let r=Tn();return U.forEach(t,(i=>this.getOverlay(e,i).next((s=>{s!==null&&r.set(i,s)})))).next((()=>r))}saveOverlays(e,t,r){return r.forEach(((i,s)=>{this.St(e,t,s)})),U.resolve()}removeOverlaysForBatchId(e,t,r){let i=this.qr.get(r);return i!==void 0&&(i.forEach((s=>this.overlays=this.overlays.remove(s))),this.qr.delete(r)),U.resolve()}getOverlaysForCollection(e,t,r){let i=Tn(),s=t.length+1,a=new ie(t.child("")),c=this.overlays.getIteratorFrom(a);for(;c.hasNext();){let l=c.getNext().value,p=l.getKey();if(!t.isPrefixOf(p.path))break;p.path.length===s&&l.largestBatchId>r&&i.set(l.getKey(),l)}return U.resolve(i)}getOverlaysForCollectionGroup(e,t,r,i){let s=new Ve(((p,I)=>p-I)),a=this.overlays.getIterator();for(;a.hasNext();){let p=a.getNext().value;if(p.getKey().getCollectionGroup()===t&&p.largestBatchId>r){let I=s.get(p.largestBatchId);I===null&&(I=Tn(),s=s.insert(p.largestBatchId,I)),I.set(p.getKey(),p)}}let c=Tn(),l=s.getIterator();for(;l.hasNext()&&(l.getNext().value.forEach(((p,I)=>c.set(p,I))),!(c.size()>=i)););return U.resolve(c)}St(e,t,r){let i=this.overlays.get(r.key);if(i!==null){let a=this.qr.get(i.largestBatchId).delete(r.key);this.qr.set(i.largestBatchId,a)}this.overlays=this.overlays.insert(r.key,new _c(t,r));let s=this.qr.get(t);s===void 0&&(s=_e(),this.qr.set(t,s)),this.qr.set(t,s.add(r.key))}};/**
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
 */var Vc=class{constructor(){this.sessionToken=Ze.EMPTY_BYTE_STRING}getSessionToken(e){return U.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,U.resolve()}};/**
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
 */var Ii=class{constructor(){this.Qr=new Ge(Fe.$r),this.Ur=new Ge(Fe.Kr)}isEmpty(){return this.Qr.isEmpty()}addReference(e,t){let r=new Fe(e,t);this.Qr=this.Qr.add(r),this.Ur=this.Ur.add(r)}Wr(e,t){e.forEach((r=>this.addReference(r,t)))}removeReference(e,t){this.Gr(new Fe(e,t))}zr(e,t){e.forEach((r=>this.removeReference(r,t)))}jr(e){let t=new ie(new be([])),r=new Fe(t,e),i=new Fe(t,e+1),s=[];return this.Ur.forEachInRange([r,i],(a=>{this.Gr(a),s.push(a.key)})),s}Jr(){this.Qr.forEach((e=>this.Gr(e)))}Gr(e){this.Qr=this.Qr.delete(e),this.Ur=this.Ur.delete(e)}Hr(e){let t=new ie(new be([])),r=new Fe(t,e),i=new Fe(t,e+1),s=_e();return this.Ur.forEachInRange([r,i],(a=>{s=s.add(a.key)})),s}containsKey(e){let t=new Fe(e,0),r=this.Qr.firstAfterOrEqual(t);return r!==null&&e.isEqual(r.key)}},Fe=class{constructor(e,t){this.key=e,this.Yr=t}static $r(e,t){return ie.comparator(e.key,t.key)||me(e.Yr,t.Yr)}static Kr(e,t){return me(e.Yr,t.Yr)||ie.comparator(e.key,t.key)}};/**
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
 */var Lc=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.tr=1,this.Zr=new Ge(Fe.$r)}checkEmpty(e){return U.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,r,i){let s=this.tr;this.tr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let a=new gc(s,t,r,i);this.mutationQueue.push(a);for(let c of i)this.Zr=this.Zr.add(new Fe(c.key,s)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return U.resolve(a)}lookupMutationBatch(e,t){return U.resolve(this.Xr(t))}getNextMutationBatchAfterBatchId(e,t){let r=t+1,i=this.ei(r),s=i<0?0:i;return U.resolve(this.mutationQueue.length>s?this.mutationQueue[s]:null)}getHighestUnacknowledgedBatchId(){return U.resolve(this.mutationQueue.length===0?k_:this.tr-1)}getAllMutationBatches(e){return U.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let r=new Fe(t,0),i=new Fe(t,Number.POSITIVE_INFINITY),s=[];return this.Zr.forEachInRange([r,i],(a=>{let c=this.Xr(a.Yr);s.push(c)})),U.resolve(s)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new Ge(me);return t.forEach((i=>{let s=new Fe(i,0),a=new Fe(i,Number.POSITIVE_INFINITY);this.Zr.forEachInRange([s,a],(c=>{r=r.add(c.Yr)}))})),U.resolve(this.ti(r))}getAllMutationBatchesAffectingQuery(e,t){let r=t.path,i=r.length+1,s=r;ie.isDocumentKey(s)||(s=s.child(""));let a=new Fe(new ie(s),0),c=new Ge(me);return this.Zr.forEachWhile((l=>{let p=l.key.path;return!!r.isPrefixOf(p)&&(p.length===i&&(c=c.add(l.Yr)),!0)}),a),U.resolve(this.ti(c))}ti(e){let t=[];return e.forEach((r=>{let i=this.Xr(r);i!==null&&t.push(i)})),t}removeMutationBatch(e,t){Ee(this.ni(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.Zr;return U.forEach(t.mutations,(i=>{let s=new Fe(i.key,t.batchId);return r=r.delete(s),this.referenceDelegate.markPotentiallyOrphaned(e,i.key)})).next((()=>{this.Zr=r}))}ir(e){}containsKey(e,t){let r=new Fe(t,0),i=this.Zr.firstAfterOrEqual(r);return U.resolve(t.isEqual(i&&i.key))}performConsistencyCheck(e){return this.mutationQueue.length,U.resolve()}ni(e,t){return this.ei(e)}ei(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Xr(e){let t=this.ei(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};/**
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
 */var Mc=class{constructor(e){this.ri=e,this.docs=(function(){return new Ve(ie.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let r=t.key,i=this.docs.get(r),s=i?i.size:0,a=this.ri(t);return this.docs=this.docs.insert(r,{document:t.mutableCopy(),size:a}),this.size+=a-s,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let r=this.docs.get(t);return U.resolve(r?r.document.mutableCopy():at.newInvalidDocument(t))}getEntries(e,t){let r=an();return t.forEach((i=>{let s=this.docs.get(i);r=r.insert(i,s?s.document.mutableCopy():at.newInvalidDocument(i))})),U.resolve(r)}getDocumentsMatchingQuery(e,t,r,i){let s=an(),a=t.path,c=new ie(a.child("__id-9223372036854775808__")),l=this.docs.getIteratorFrom(c);for(;l.hasNext();){let{key:p,value:{document:I}}=l.getNext();if(!a.isPrefixOf(p.path))break;p.path.length>a.length+1||R_(S_(I),r)<=0||(i.has(I.key)||mo(t,I))&&(s=s.insert(I.key,I.mutableCopy()))}return U.resolve(s)}getAllFromCollectionGroup(e,t,r,i){re(9500)}ii(e,t){return U.forEach(this.docs,(r=>t(r)))}newChangeBuffer(e){return new Fc(this)}getSize(e){return U.resolve(this.size)}},Fc=class extends kc{constructor(e){super(),this.Nr=e}applyChanges(e){let t=[];return this.changes.forEach(((r,i)=>{i.isValidDocument()?t.push(this.Nr.addEntry(e,i)):this.Nr.removeEntry(r)})),U.waitFor(t)}getFromCache(e,t){return this.Nr.getEntry(e,t)}getAllFromCache(e,t){return this.Nr.getEntries(e,t)}};/**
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
 */var Uc=class{constructor(e){this.persistence=e,this.si=new qt((t=>Ou(t)),Vu),this.lastRemoteSnapshotVersion=ae.min(),this.highestTargetId=0,this.oi=0,this._i=new Ii,this.targetCount=0,this.ai=wi.ur()}forEachTarget(e,t){return this.si.forEach(((r,i)=>t(i))),U.resolve()}getLastRemoteSnapshotVersion(e){return U.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return U.resolve(this.oi)}allocateTargetId(e){return this.highestTargetId=this.ai.next(),U.resolve(this.highestTargetId)}setTargetsMetadata(e,t,r){return r&&(this.lastRemoteSnapshotVersion=r),t>this.oi&&(this.oi=t),U.resolve()}Pr(e){this.si.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this.ai=new wi(t),this.highestTargetId=t),e.sequenceNumber>this.oi&&(this.oi=e.sequenceNumber)}addTargetData(e,t){return this.Pr(t),this.targetCount+=1,U.resolve()}updateTargetData(e,t){return this.Pr(t),U.resolve()}removeTargetData(e,t){return this.si.delete(t.target),this._i.jr(t.targetId),this.targetCount-=1,U.resolve()}removeTargets(e,t,r){let i=0,s=[];return this.si.forEach(((a,c)=>{c.sequenceNumber<=t&&r.get(c.targetId)===null&&(this.si.delete(a),s.push(this.removeMatchingKeysForTargetId(e,c.targetId)),i++)})),U.waitFor(s).next((()=>i))}getTargetCount(e){return U.resolve(this.targetCount)}getTargetData(e,t){let r=this.si.get(t)||null;return U.resolve(r)}addMatchingKeys(e,t,r){return this._i.Wr(t,r),U.resolve()}removeMatchingKeys(e,t,r){this._i.zr(t,r);let i=this.persistence.referenceDelegate,s=[];return i&&t.forEach((a=>{s.push(i.markPotentiallyOrphaned(e,a))})),U.waitFor(s)}removeMatchingKeysForTargetId(e,t){return this._i.jr(t),U.resolve()}getMatchingKeysForTargetId(e,t){let r=this._i.Hr(t);return U.resolve(r)}containsKey(e,t){return U.resolve(this._i.containsKey(t))}};/**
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
 */var Ws=class{constructor(e,t){this.ui={},this.overlays={},this.ci=new hr(0),this.li=!1,this.li=!0,this.hi=new Vc,this.referenceDelegate=e(this),this.Pi=new Uc(this),this.indexManager=new bc,this.remoteDocumentCache=(function(i){return new Mc(i)})((r=>this.referenceDelegate.Ti(r))),this.serializer=new Ac(t),this.Ii=new xc(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.li=!1,Promise.resolve()}get started(){return this.li}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new Oc,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let r=this.ui[e.toKey()];return r||(r=new Lc(t,this.referenceDelegate),this.ui[e.toKey()]=r),r}getGlobalsCache(){return this.hi}getTargetCache(){return this.Pi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ii}runTransaction(e,t,r){Q("MemoryPersistence","Starting transaction:",e);let i=new Bc(this.ci.next());return this.referenceDelegate.Ei(),r(i).next((s=>this.referenceDelegate.di(i).next((()=>s)))).toPromise().then((s=>(i.raiseOnCommittedEvent(),s)))}Ai(e,t){return U.or(Object.values(this.ui).map((r=>()=>r.containsKey(e,t))))}},Bc=class extends Za{constructor(e){super(),this.currentSequenceNumber=e}},qc=class n{constructor(e){this.persistence=e,this.Ri=new Ii,this.Vi=null}static mi(e){return new n(e)}get fi(){if(this.Vi)return this.Vi;throw re(60996)}addReference(e,t,r){return this.Ri.addReference(r,t),this.fi.delete(r.toString()),U.resolve()}removeReference(e,t,r){return this.Ri.removeReference(r,t),this.fi.add(r.toString()),U.resolve()}markPotentiallyOrphaned(e,t){return this.fi.add(t.toString()),U.resolve()}removeTarget(e,t){this.Ri.jr(t.targetId).forEach((i=>this.fi.add(i.toString())));let r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,t.targetId).next((i=>{i.forEach((s=>this.fi.add(s.toString())))})).next((()=>r.removeTargetData(e,t)))}Ei(){this.Vi=new Set}di(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return U.forEach(this.fi,(r=>{let i=ie.fromPath(r);return this.gi(e,i).next((s=>{s||t.removeEntry(i,ae.min())}))})).next((()=>(this.Vi=null,t.apply(e))))}updateLimboDocument(e,t){return this.gi(e,t).next((r=>{r?this.fi.delete(t.toString()):this.fi.add(t.toString())}))}Ti(e){return 0}gi(e,t){return U.or([()=>U.resolve(this.Ri.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ai(e,t)])}},Hs=class n{constructor(e,t){this.persistence=e,this.pi=new qt((r=>N_(r.path)),((r,i)=>r.isEqual(i))),this.garbageCollector=ky(this,t)}static mi(e,t){return new n(e,t)}Ei(){}di(e){return U.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}gr(e){let t=this.wr(e);return this.persistence.getTargetCache().getTargetCount(e).next((r=>t.next((i=>r+i))))}wr(e){let t=0;return this.pr(e,(r=>{t++})).next((()=>t))}pr(e,t){return U.forEach(this.pi,((r,i)=>this.br(e,r,i).next((s=>s?U.resolve():t(i)))))}removeTargets(e,t,r){return this.persistence.getTargetCache().removeTargets(e,t,r)}removeOrphanedDocuments(e,t){let r=0,i=this.persistence.getRemoteDocumentCache(),s=i.newChangeBuffer();return i.ii(e,(a=>this.br(e,a,t).next((c=>{c||(r++,s.removeEntry(a,ae.min()))})))).next((()=>s.apply(e))).next((()=>r))}markPotentiallyOrphaned(e,t){return this.pi.set(t,e.currentSequenceNumber),U.resolve()}removeTarget(e,t){let r=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,t,r){return this.pi.set(r,e.currentSequenceNumber),U.resolve()}removeReference(e,t,r){return this.pi.set(r,e.currentSequenceNumber),U.resolve()}updateLimboDocument(e,t){return this.pi.set(t,e.currentSequenceNumber),U.resolve()}Ti(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=Cs(e.data.value)),t}br(e,t,r){return U.or([()=>this.persistence.Ai(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{let i=this.pi.get(t);return U.resolve(i!==void 0&&i>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var jc=class n{constructor(e,t,r,i){this.targetId=e,this.fromCache=t,this.Es=r,this.ds=i}static As(e,t){let r=_e(),i=_e();for(let s of t.docChanges)switch(s.type){case 0:r=r.add(s.doc.key);break;case 1:i=i.add(s.doc.key)}return new n(e,t.fromCache,r,i)}};/**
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
 */var zc=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};/**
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
 */var Gc=class{constructor(){this.Rs=!1,this.Vs=!1,this.fs=100,this.gs=(function(){return Hh()?8:C_(Ye())>0?6:4})()}initialize(e,t){this.ps=e,this.indexManager=t,this.Rs=!0}getDocumentsMatchingQuery(e,t,r,i){let s={result:null};return this.ys(e,t).next((a=>{s.result=a})).next((()=>{if(!s.result)return this.ws(e,t,i,r).next((a=>{s.result=a}))})).next((()=>{if(s.result)return;let a=new zc;return this.Ss(e,t,a).next((c=>{if(s.result=c,this.Vs)return this.bs(e,t,a,c.size)}))})).next((()=>s.result))}bs(e,t,r,i){return r.documentReadCount<this.fs?(nr()<=fe.DEBUG&&Q("QueryEngine","SDK will not create cache indexes for query:",rr(t),"since it only creates cache indexes for collection contains","more than or equal to",this.fs,"documents"),U.resolve()):(nr()<=fe.DEBUG&&Q("QueryEngine","Query:",rr(t),"scans",r.documentReadCount,"local documents and returns",i,"documents as results."),r.documentReadCount>this.gs*i?(nr()<=fe.DEBUG&&Q("QueryEngine","The SDK decides to create cache indexes for query:",rr(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,St(t))):U.resolve())}ys(e,t){if(kd(t))return U.resolve(null);let r=St(t);return this.indexManager.getIndexType(e,r).next((i=>i===0?null:(t.limit!==null&&i===1&&(t=pc(t,null,"F"),r=St(t)),this.indexManager.getDocumentsMatchingTarget(e,r).next((s=>{let a=_e(...s);return this.ps.getDocuments(e,a).next((c=>this.indexManager.getMinOffset(e,r).next((l=>{let p=this.Ds(t,c);return this.Cs(t,p,a,l.readTime)?this.ys(e,pc(t,null,"F")):this.vs(e,p,t,l)}))))})))))}ws(e,t,r,i){return kd(t)||i.isEqual(ae.min())?U.resolve(null):this.ps.getDocuments(e,r).next((s=>{let a=this.Ds(t,s);return this.Cs(t,a,r,i)?U.resolve(null):(nr()<=fe.DEBUG&&Q("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),rr(t)),this.vs(e,a,t,b_(i,di)).next((c=>c)))}))}Ds(e,t){let r=new Ge(Uf(e));return t.forEach(((i,s)=>{mo(e,s)&&(r=r.add(s))})),r}Cs(e,t,r,i){if(e.limit===null)return!1;if(r.size!==t.size)return!0;let s=e.limitType==="F"?t.last():t.first();return!!s&&(s.hasPendingWrites||s.version.compareTo(i)>0)}Ss(e,t,r){return nr()<=fe.DEBUG&&Q("QueryEngine","Using full collection scan to execute query:",rr(t)),this.ps.getDocumentsMatchingQuery(e,t,Rn.min(),r)}vs(e,t,r,i){return this.ps.getDocumentsMatchingQuery(e,r,i).next((s=>(t.forEach((a=>{s=s.insert(a.key,a)})),s)))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fu="LocalStore",Dy=3e8,$c=class{constructor(e,t,r,i){this.persistence=e,this.Fs=t,this.serializer=i,this.Ms=new Ve(me),this.xs=new qt((s=>Ou(s)),Vu),this.Os=new Map,this.Ns=e.getRemoteDocumentCache(),this.Pi=e.getTargetCache(),this.Ii=e.getBundleCache(),this.Bs(r)}Bs(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new Nc(this.Ns,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Ns.setIndexManager(this.indexManager),this.Fs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(t=>e.collect(t,this.Ms)))}};function Ny(n,e,t,r){return new $c(n,e,t,r)}async function rp(n,e){let t=pe(n);return await t.persistence.runTransaction("Handle user change","readonly",(r=>{let i;return t.mutationQueue.getAllMutationBatches(r).next((s=>(i=s,t.Bs(e),t.mutationQueue.getAllMutationBatches(r)))).next((s=>{let a=[],c=[],l=_e();for(let p of i){a.push(p.batchId);for(let I of p.mutations)l=l.add(I.key)}for(let p of s){c.push(p.batchId);for(let I of p.mutations)l=l.add(I.key)}return t.localDocuments.getDocuments(r,l).next((p=>({Ls:p,removedBatchIds:a,addedBatchIds:c})))}))}))}function ip(n){let e=pe(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(t=>e.Pi.getLastRemoteSnapshotVersion(t)))}function xy(n,e){let t=pe(n),r=e.snapshotVersion,i=t.Ms;return t.persistence.runTransaction("Apply remote event","readwrite-primary",(s=>{let a=t.Ns.newChangeBuffer({trackRemovals:!0});i=t.Ms;let c=[];e.targetChanges.forEach(((I,T)=>{let A=i.get(T);if(!A)return;c.push(t.Pi.removeMatchingKeys(s,I.removedDocuments,T).next((()=>t.Pi.addMatchingKeys(s,I.addedDocuments,T))));let x=A.withSequenceNumber(s.currentSequenceNumber);e.targetMismatches.get(T)!==null?x=x.withResumeToken(Ze.EMPTY_BYTE_STRING,ae.min()).withLastLimboFreeSnapshotVersion(ae.min()):I.resumeToken.approximateByteSize()>0&&(x=x.withResumeToken(I.resumeToken,r)),i=i.insert(T,x),(function(H,F,J){return H.resumeToken.approximateByteSize()===0||F.snapshotVersion.toMicroseconds()-H.snapshotVersion.toMicroseconds()>=Dy?!0:J.addedDocuments.size+J.modifiedDocuments.size+J.removedDocuments.size>0})(A,x,I)&&c.push(t.Pi.updateTargetData(s,x))}));let l=an(),p=_e();if(e.documentUpdates.forEach((I=>{e.resolvedLimboDocuments.has(I)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(s,I))})),c.push(Oy(s,a,e.documentUpdates).next((I=>{l=I.ks,p=I.qs}))),!r.isEqual(ae.min())){let I=t.Pi.getLastRemoteSnapshotVersion(s).next((T=>t.Pi.setTargetsMetadata(s,s.currentSequenceNumber,r)));c.push(I)}return U.waitFor(c).next((()=>a.apply(s))).next((()=>t.localDocuments.getLocalViewOfDocuments(s,l,p))).next((()=>l))})).then((s=>(t.Ms=i,s)))}function Oy(n,e,t){let r=_e(),i=_e();return t.forEach((s=>r=r.add(s))),e.getEntries(n,r).next((s=>{let a=an();return t.forEach(((c,l)=>{let p=s.get(c);l.isFoundDocument()!==p.isFoundDocument()&&(i=i.add(c)),l.isNoDocument()&&l.version.isEqual(ae.min())?(e.removeEntry(c,l.readTime),a=a.insert(c,l)):!p.isValidDocument()||l.version.compareTo(p.version)>0||l.version.compareTo(p.version)===0&&p.hasPendingWrites?(e.addEntry(l),a=a.insert(c,l)):Q(Fu,"Ignoring outdated watch update for ",c,". Current version:",p.version," Watch version:",l.version)})),{ks:a,qs:i}}))}function Vy(n,e){let t=pe(n);return t.persistence.runTransaction("Allocate target","readwrite",(r=>{let i;return t.Pi.getTargetData(r,e).next((s=>s?(i=s,U.resolve(i)):t.Pi.allocateTargetId(r).next((a=>(i=new yi(e,a,"TargetPurposeListen",r.currentSequenceNumber),t.Pi.addTargetData(r,i).next((()=>i)))))))})).then((r=>{let i=t.Ms.get(r.targetId);return(i===null||r.snapshotVersion.compareTo(i.snapshotVersion)>0)&&(t.Ms=t.Ms.insert(r.targetId,r),t.xs.set(e,r.targetId)),r}))}async function Kc(n,e,t){let r=pe(n),i=r.Ms.get(e),s=t?"readwrite":"readwrite-primary";try{t||await r.persistence.runTransaction("Release target",s,(a=>r.persistence.referenceDelegate.removeTarget(a,i)))}catch(a){if(!Cr(a))throw a;Q(Fu,`Failed to update sequence numbers for target ${e}: ${a}`)}r.Ms=r.Ms.remove(e),r.xs.delete(i.target)}function zd(n,e,t){let r=pe(n),i=ae.min(),s=_e();return r.persistence.runTransaction("Execute query","readwrite",(a=>(function(l,p,I){let T=pe(l),A=T.xs.get(I);return A!==void 0?U.resolve(T.Ms.get(A)):T.Pi.getTargetData(p,I)})(r,a,St(e)).next((c=>{if(c)return i=c.lastLimboFreeSnapshotVersion,r.Pi.getMatchingKeysForTargetId(a,c.targetId).next((l=>{s=l}))})).next((()=>r.Fs.getDocumentsMatchingQuery(a,e,t?i:ae.min(),t?s:_e()))).next((c=>(Ly(r,Q_(e),c),{documents:c,Qs:s})))))}function Ly(n,e,t){let r=n.Os.get(e)||ae.min();t.forEach(((i,s)=>{s.readTime.compareTo(r)>0&&(r=s.readTime)})),n.Os.set(e,r)}/**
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
 */var Qs=class{constructor(){this.activeTargetIds=ty()}zs(e){this.activeTargetIds=this.activeTargetIds.add(e)}js(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Gs(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}};var Wc=class{constructor(){this.Mo=new Qs,this.xo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,r){}addLocalQueryTarget(e,t=!0){return t&&this.Mo.zs(e),this.xo[e]||"not-current"}updateQueryState(e,t,r){this.xo[e]=t}removeLocalQueryTarget(e){this.Mo.js(e)}isLocalQueryTarget(e){return this.Mo.activeTargetIds.has(e)}clearQueryState(e){delete this.xo[e]}getAllActiveQueryTargets(){return this.Mo.activeTargetIds}isActiveQueryTarget(e){return this.Mo.activeTargetIds.has(e)}start(){return this.Mo=new Qs,Promise.resolve()}handleUserChange(e,t,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};/**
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
 */var Hc=class{Oo(e){}shutdown(){}};/**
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
 */var Gd="ConnectivityMonitor",Js=class{constructor(){this.No=()=>this.Bo(),this.Lo=()=>this.ko(),this.qo=[],this.Qo()}Oo(e){this.qo.push(e)}shutdown(){window.removeEventListener("online",this.No),window.removeEventListener("offline",this.Lo)}Qo(){window.addEventListener("online",this.No),window.addEventListener("offline",this.Lo)}Bo(){Q(Gd,"Network connectivity changed: AVAILABLE");for(let e of this.qo)e(0)}ko(){Q(Gd,"Network connectivity changed: UNAVAILABLE");for(let e of this.qo)e(1)}static v(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};/**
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
 */var Ps=null;function Qc(){return Ps===null?Ps=(function(){return 268435456+Math.round(2147483648*Math.random())})():Ps++,"0x"+Ps.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ja="RestConnection",My={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"},Jc=class{get $o(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.Uo=t+"://"+e.host,this.Ko=`projects/${r}/databases/${i}`,this.Wo=this.databaseId.database===Ls?`project_id=${r}`:`project_id=${r}&database_id=${i}`}Go(e,t,r,i,s){let a=Qc(),c=this.zo(e,t.toUriEncodedString());Q(ja,`Sending RPC '${e}' ${a}:`,c,r);let l={"google-cloud-resource-prefix":this.Ko,"x-goog-request-params":this.Wo};this.jo(l,i,s);let{host:p}=new URL(c),I=vn(p);return this.Jo(e,c,l,r,I).then((T=>(Q(ja,`Received RPC '${e}' ${a}: `,T),T)),(T=>{throw ur(ja,`RPC '${e}' ${a} failed with error: `,T,"url: ",c,"request:",r),T}))}Ho(e,t,r,i,s,a){return this.Go(e,t,r,i,s)}jo(e,t,r){e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+Pr})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach(((i,s)=>e[s]=i)),r&&r.headers.forEach(((i,s)=>e[s]=i))}zo(e,t){let r=My[e];return`${this.Uo}/v1/${t}:${r}`}terminate(){}};/**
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
 */var Yc=class{constructor(e){this.Yo=e.Yo,this.Zo=e.Zo}Xo(e){this.e_=e}t_(e){this.n_=e}r_(e){this.i_=e}onMessage(e){this.s_=e}close(){this.Zo()}send(e){this.Yo(e)}o_(){this.e_()}__(){this.n_()}a_(e){this.i_(e)}u_(e){this.s_(e)}};/**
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
 */var Xe="WebChannelConnection",Xc=class extends Jc{constructor(e){super(e),this.c_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}Jo(e,t,r,i,s){let a=Qc();return new Promise(((c,l)=>{let p=new Va;p.setWithCredentials(!0),p.listenOnce(La.COMPLETE,(()=>{try{switch(p.getLastErrorCode()){case ri.NO_ERROR:let T=p.getResponseJson();Q(Xe,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(T)),c(T);break;case ri.TIMEOUT:Q(Xe,`RPC '${e}' ${a} timed out`),l(new G(V.DEADLINE_EXCEEDED,"Request time out"));break;case ri.HTTP_ERROR:let A=p.getStatus();if(Q(Xe,`RPC '${e}' ${a} failed with status:`,A,"response text:",p.getResponseText()),A>0){let x=p.getResponseJson();Array.isArray(x)&&(x=x[0]);let q=x?.error;if(q&&q.status&&q.message){let H=(function(J){let L=J.toLowerCase().replace(/_/g,"-");return Object.values(V).indexOf(L)>=0?L:V.UNKNOWN})(q.status);l(new G(H,q.message))}else l(new G(V.UNKNOWN,"Server responded with status "+p.getStatus()))}else l(new G(V.UNAVAILABLE,"Connection failed."));break;default:re(9055,{l_:e,streamId:a,h_:p.getLastErrorCode(),P_:p.getLastError()})}}finally{Q(Xe,`RPC '${e}' ${a} completed.`)}}));let I=JSON.stringify(i);Q(Xe,`RPC '${e}' ${a} sending request:`,i),p.send(t,"POST",I,r,15)}))}T_(e,t,r){let i=Qc(),s=[this.Uo,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=Ua(),c=Fa(),l={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},p=this.longPollingOptions.timeoutSeconds;p!==void 0&&(l.longPollingTimeout=Math.round(1e3*p)),this.useFetchStreams&&(l.useFetchStreams=!0),this.jo(l.initMessageHeaders,t,r),l.encodeInitMessageHeaders=!0;let I=s.join("");Q(Xe,`Creating RPC '${e}' stream ${i}: ${I}`,l);let T=a.createWebChannel(I,l);this.I_(T);let A=!1,x=!1,q=new Yc({Yo:F=>{x?Q(Xe,`Not sending because RPC '${e}' stream ${i} is closed:`,F):(A||(Q(Xe,`Opening RPC '${e}' stream ${i} transport.`),T.open(),A=!0),Q(Xe,`RPC '${e}' stream ${i} sending:`,F),T.send(F))},Zo:()=>T.close()}),H=(F,J,L)=>{F.listen(J,(M=>{try{L(M)}catch(O){setTimeout((()=>{throw O}),0)}}))};return H(T,tr.EventType.OPEN,(()=>{x||(Q(Xe,`RPC '${e}' stream ${i} transport opened.`),q.o_())})),H(T,tr.EventType.CLOSE,(()=>{x||(x=!0,Q(Xe,`RPC '${e}' stream ${i} transport closed`),q.a_(),this.E_(T))})),H(T,tr.EventType.ERROR,(F=>{x||(x=!0,ur(Xe,`RPC '${e}' stream ${i} transport errored. Name:`,F.name,"Message:",F.message),q.a_(new G(V.UNAVAILABLE,"The operation could not be completed")))})),H(T,tr.EventType.MESSAGE,(F=>{if(!x){let J=F.data[0];Ee(!!J,16349);let L=J,M=L?.error||L[0]?.error;if(M){Q(Xe,`RPC '${e}' stream ${i} received error:`,M);let O=M.status,D=(function(h){let f=Me[h];if(f!==void 0)return Hf(f)})(O),w=M.message;D===void 0&&(D=V.INTERNAL,w="Unknown error status: "+O+" with message "+M.message),x=!0,q.a_(new G(D,w)),T.close()}else Q(Xe,`RPC '${e}' stream ${i} received:`,J),q.u_(J)}})),H(c,Ma.STAT_EVENT,(F=>{F.stat===bs.PROXY?Q(Xe,`RPC '${e}' stream ${i} detected buffering proxy`):F.stat===bs.NOPROXY&&Q(Xe,`RPC '${e}' stream ${i} detected no buffering proxy`)})),setTimeout((()=>{q.__()}),0),q}terminate(){this.c_.forEach((e=>e.close())),this.c_=[]}I_(e){this.c_.push(e)}E_(e){this.c_=this.c_.filter((t=>t===e))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */function za(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function go(n){return new vc(n,!0)}/**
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
 */var vi=class{constructor(e,t,r=1e3,i=1.5,s=6e4){this.Mi=e,this.timerId=t,this.d_=r,this.A_=i,this.R_=s,this.V_=0,this.m_=null,this.f_=Date.now(),this.reset()}reset(){this.V_=0}g_(){this.V_=this.R_}p_(e){this.cancel();let t=Math.floor(this.V_+this.y_()),r=Math.max(0,Date.now()-this.f_),i=Math.max(0,t-r);i>0&&Q("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.V_} ms, delay with jitter: ${t} ms, last attempt: ${r} ms ago)`),this.m_=this.Mi.enqueueAfterDelay(this.timerId,i,(()=>(this.f_=Date.now(),e()))),this.V_*=this.A_,this.V_<this.d_&&(this.V_=this.d_),this.V_>this.R_&&(this.V_=this.R_)}w_(){this.m_!==null&&(this.m_.skipDelay(),this.m_=null)}cancel(){this.m_!==null&&(this.m_.cancel(),this.m_=null)}y_(){return(Math.random()-.5)*this.V_}};/**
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
 */var $d="PersistentStream",Zc=class{constructor(e,t,r,i,s,a,c,l){this.Mi=e,this.S_=r,this.b_=i,this.connection=s,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=c,this.listener=l,this.state=0,this.D_=0,this.C_=null,this.v_=null,this.stream=null,this.F_=0,this.M_=new vi(e,t)}x_(){return this.state===1||this.state===5||this.O_()}O_(){return this.state===2||this.state===3}start(){this.F_=0,this.state!==4?this.auth():this.N_()}async stop(){this.x_()&&await this.close(0)}B_(){this.state=0,this.M_.reset()}L_(){this.O_()&&this.C_===null&&(this.C_=this.Mi.enqueueAfterDelay(this.S_,6e4,(()=>this.k_())))}q_(e){this.Q_(),this.stream.send(e)}async k_(){if(this.O_())return this.close(0)}Q_(){this.C_&&(this.C_.cancel(),this.C_=null)}U_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.Q_(),this.U_(),this.M_.cancel(),this.D_++,e!==4?this.M_.reset():t&&t.code===V.RESOURCE_EXHAUSTED?(Ft(t.toString()),Ft("Using maximum backoff delay to prevent overloading the backend."),this.M_.g_()):t&&t.code===V.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.K_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.r_(t)}K_(){}auth(){this.state=1;let e=this.W_(this.D_),t=this.D_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([r,i])=>{this.D_===t&&this.G_(r,i)}),(r=>{e((()=>{let i=new G(V.UNKNOWN,"Fetching auth token failed: "+r.message);return this.z_(i)}))}))}G_(e,t){let r=this.W_(this.D_);this.stream=this.j_(e,t),this.stream.Xo((()=>{r((()=>this.listener.Xo()))})),this.stream.t_((()=>{r((()=>(this.state=2,this.v_=this.Mi.enqueueAfterDelay(this.b_,1e4,(()=>(this.O_()&&(this.state=3),Promise.resolve()))),this.listener.t_())))})),this.stream.r_((i=>{r((()=>this.z_(i)))})),this.stream.onMessage((i=>{r((()=>++this.F_==1?this.J_(i):this.onNext(i)))}))}N_(){this.state=5,this.M_.p_((async()=>{this.state=0,this.start()}))}z_(e){return Q($d,`close with error: ${e}`),this.stream=null,this.close(4,e)}W_(e){return t=>{this.Mi.enqueueAndForget((()=>this.D_===e?t():(Q($d,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}},eu=class extends Zc{constructor(e,t,r,i,s,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,r,i,a),this.serializer=s}j_(e,t){return this.connection.T_("Listen",e,t)}J_(e){return this.onNext(e)}onNext(e){this.M_.reset();let t=yy(this.serializer,e),r=(function(s){if(!("targetChange"in s))return ae.min();let a=s.targetChange;return a.targetIds&&a.targetIds.length?ae.min():a.readTime?Lt(a.readTime):ae.min()})(e);return this.listener.H_(t,r)}Y_(e){let t={};t.database=Fd(this.serializer),t.addTarget=(function(s,a){let c,l=a.target;if(c=dc(l)?{documents:Iy(s,l)}:{query:vy(s,l).ft},c.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){c.resumeToken=Qf(s,a.resumeToken);let p=Ec(s,a.expectedCount);p!==null&&(c.expectedCount=p)}else if(a.snapshotVersion.compareTo(ae.min())>0){c.readTime=Gs(s,a.snapshotVersion.toTimestamp());let p=Ec(s,a.expectedCount);p!==null&&(c.expectedCount=p)}return c})(this.serializer,e);let r=Ty(this.serializer,e);r&&(t.labels=r),this.q_(t)}Z_(e){let t={};t.database=Fd(this.serializer),t.removeTarget=e,this.q_(t)}};/**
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
 */var tu=class{},nu=class extends tu{constructor(e,t,r,i){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=i,this.ia=!1}sa(){if(this.ia)throw new G(V.FAILED_PRECONDITION,"The client has already been terminated.")}Go(e,t,r,i){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([s,a])=>this.connection.Go(e,Tc(t,r),i,s,a))).catch((s=>{throw s.name==="FirebaseError"?(s.code===V.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),s):new G(V.UNKNOWN,s.toString())}))}Ho(e,t,r,i,s){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([a,c])=>this.connection.Ho(e,Tc(t,r),i,a,c,s))).catch((a=>{throw a.name==="FirebaseError"?(a.code===V.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new G(V.UNKNOWN,a.toString())}))}terminate(){this.ia=!0,this.connection.terminate()}},ru=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.oa=0,this._a=null,this.aa=!0}ua(){this.oa===0&&(this.ca("Unknown"),this._a=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this._a=null,this.la("Backend didn't respond within 10 seconds."),this.ca("Offline"),Promise.resolve()))))}ha(e){this.state==="Online"?this.ca("Unknown"):(this.oa++,this.oa>=1&&(this.Pa(),this.la(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ca("Offline")))}set(e){this.Pa(),this.oa=0,e==="Online"&&(this.aa=!1),this.ca(e)}ca(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}la(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.aa?(Ft(t),this.aa=!1):Q("OnlineStateTracker",t)}Pa(){this._a!==null&&(this._a.cancel(),this._a=null)}};/**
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
 */var Ir="RemoteStore",iu=class{constructor(e,t,r,i,s){this.localStore=e,this.datastore=t,this.asyncQueue=r,this.remoteSyncer={},this.Ta=[],this.Ia=new Map,this.Ea=new Set,this.da=[],this.Aa=s,this.Aa.Oo((a=>{r.enqueueAndForget((async()=>{Ci(this)&&(Q(Ir,"Restarting streams for network reachability change."),await(async function(l){let p=pe(l);p.Ea.add(4),await Pi(p),p.Ra.set("Unknown"),p.Ea.delete(4),await _o(p)})(this))}))})),this.Ra=new ru(r,i)}};async function _o(n){if(Ci(n))for(let e of n.da)await e(!0)}async function Pi(n){for(let e of n.da)await e(!1)}function sp(n,e){let t=pe(n);t.Ia.has(e.targetId)||(t.Ia.set(e.targetId,e),ju(t)?qu(t):kr(t).O_()&&Bu(t,e))}function Uu(n,e){let t=pe(n),r=kr(t);t.Ia.delete(e),r.O_()&&op(t,e),t.Ia.size===0&&(r.O_()?r.L_():Ci(t)&&t.Ra.set("Unknown"))}function Bu(n,e){if(n.Va.Ue(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(ae.min())>0){let t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}kr(n).Y_(e)}function op(n,e){n.Va.Ue(e),kr(n).Z_(e)}function qu(n){n.Va=new Ic({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),At:e=>n.Ia.get(e)||null,ht:()=>n.datastore.serializer.databaseId}),kr(n).start(),n.Ra.ua()}function ju(n){return Ci(n)&&!kr(n).x_()&&n.Ia.size>0}function Ci(n){return pe(n).Ea.size===0}function ap(n){n.Va=void 0}async function Fy(n){n.Ra.set("Online")}async function Uy(n){n.Ia.forEach(((e,t)=>{Bu(n,e)}))}async function By(n,e){ap(n),ju(n)?(n.Ra.ha(e),qu(n)):n.Ra.set("Unknown")}async function qy(n,e,t){if(n.Ra.set("Online"),e instanceof js&&e.state===2&&e.cause)try{await(async function(i,s){let a=s.cause;for(let c of s.targetIds)i.Ia.has(c)&&(await i.remoteSyncer.rejectListen(c,a),i.Ia.delete(c),i.Va.removeTarget(c))})(n,e)}catch(r){Q(Ir,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await Kd(n,r)}else if(e instanceof ar?n.Va.Ze(e):e instanceof qs?n.Va.st(e):n.Va.tt(e),!t.isEqual(ae.min()))try{let r=await ip(n.localStore);t.compareTo(r)>=0&&await(function(s,a){let c=s.Va.Tt(a);return c.targetChanges.forEach(((l,p)=>{if(l.resumeToken.approximateByteSize()>0){let I=s.Ia.get(p);I&&s.Ia.set(p,I.withResumeToken(l.resumeToken,a))}})),c.targetMismatches.forEach(((l,p)=>{let I=s.Ia.get(l);if(!I)return;s.Ia.set(l,I.withResumeToken(Ze.EMPTY_BYTE_STRING,I.snapshotVersion)),op(s,l);let T=new yi(I.target,l,p,I.sequenceNumber);Bu(s,T)})),s.remoteSyncer.applyRemoteEvent(c)})(n,t)}catch(r){Q(Ir,"Failed to raise snapshot:",r),await Kd(n,r)}}async function Kd(n,e,t){if(!Cr(e))throw e;n.Ea.add(1),await Pi(n),n.Ra.set("Offline"),t||(t=()=>ip(n.localStore)),n.asyncQueue.enqueueRetryable((async()=>{Q(Ir,"Retrying IndexedDB access"),await t(),n.Ea.delete(1),await _o(n)}))}async function Wd(n,e){let t=pe(n);t.asyncQueue.verifyOperationInProgress(),Q(Ir,"RemoteStore received new credentials");let r=Ci(t);t.Ea.add(3),await Pi(t),r&&t.Ra.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ea.delete(3),await _o(t)}async function jy(n,e){let t=pe(n);e?(t.Ea.delete(2),await _o(t)):e||(t.Ea.add(2),await Pi(t),t.Ra.set("Unknown"))}function kr(n){return n.ma||(n.ma=(function(t,r,i){let s=pe(t);return s.sa(),new eu(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)})(n.datastore,n.asyncQueue,{Xo:Fy.bind(null,n),t_:Uy.bind(null,n),r_:By.bind(null,n),H_:qy.bind(null,n)}),n.da.push((async e=>{e?(n.ma.B_(),ju(n)?qu(n):n.Ra.set("Unknown")):(await n.ma.stop(),ap(n))}))),n.ma}/**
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
 */var su=class n{constructor(e,t,r,i,s){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=r,this.op=i,this.removalCallback=s,this.deferred=new yt,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((a=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,t,r,i,s){let a=Date.now()+r,c=new n(e,t,a,i,s);return c.start(r),c}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new G(V.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function cp(n,e){if(Ft("AsyncQueue",`${e}: ${n}`),Cr(n))return new G(V.UNAVAILABLE,`${e}: ${n}`);throw n}/**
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
 */var Ys=class n{static emptySet(e){return new n(e.comparator)}constructor(e){this.comparator=e?(t,r)=>e(t,r)||ie.comparator(t.key,r.key):(t,r)=>ie.comparator(t.key,r.key),this.keyedMap=ii(),this.sortedSet=new Ve(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((t,r)=>(e(t),!1)))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;t.hasNext();){let i=t.getNext().key,s=r.getNext().key;if(!i.isEqual(s))return!1}return!0}toString(){let e=[];return this.forEach((t=>{e.push(t.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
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
 */var Xs=class{constructor(){this.ga=new Ve(ie.comparator)}track(e){let t=e.doc.key,r=this.ga.get(t);r?e.type!==0&&r.type===3?this.ga=this.ga.insert(t,e):e.type===3&&r.type!==1?this.ga=this.ga.insert(t,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.ga=this.ga.insert(t,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.ga=this.ga.insert(t,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.ga=this.ga.remove(t):e.type===1&&r.type===2?this.ga=this.ga.insert(t,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.ga=this.ga.insert(t,{type:2,doc:e.doc}):re(63341,{Rt:e,pa:r}):this.ga=this.ga.insert(t,e)}ya(){let e=[];return this.ga.inorderTraversal(((t,r)=>{e.push(r)})),e}},vr=class n{constructor(e,t,r,i,s,a,c,l,p){this.query=e,this.docs=t,this.oldDocs=r,this.docChanges=i,this.mutatedKeys=s,this.fromCache=a,this.syncStateChanged=c,this.excludesMetadataChanges=l,this.hasCachedResults=p}static fromInitialDocuments(e,t,r,i,s){let a=[];return t.forEach((c=>{a.push({type:0,doc:c})})),new n(e,t,Ys.emptySet(t),a,r,i,!0,!1,s)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&po(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,r=e.docChanges;if(t.length!==r.length)return!1;for(let i=0;i<t.length;i++)if(t[i].type!==r[i].type||!t[i].doc.isEqual(r[i].doc))return!1;return!0}};/**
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
 */var ou=class{constructor(){this.wa=void 0,this.Sa=[]}ba(){return this.Sa.some((e=>e.Da()))}},au=class{constructor(){this.queries=Hd(),this.onlineState="Unknown",this.Ca=new Set}terminate(){(function(t,r){let i=pe(t),s=i.queries;i.queries=Hd(),s.forEach(((a,c)=>{for(let l of c.Sa)l.onError(r)}))})(this,new G(V.ABORTED,"Firestore shutting down"))}};function Hd(){return new qt((n=>Ff(n)),po)}async function zu(n,e){let t=pe(n),r=3,i=e.query,s=t.queries.get(i);s?!s.ba()&&e.Da()&&(r=2):(s=new ou,r=e.Da()?0:1);try{switch(r){case 0:s.wa=await t.onListen(i,!0);break;case 1:s.wa=await t.onListen(i,!1);break;case 2:await t.onFirstRemoteStoreListen(i)}}catch(a){let c=cp(a,`Initialization of query '${rr(e.query)}' failed`);return void e.onError(c)}t.queries.set(i,s),s.Sa.push(e),e.va(t.onlineState),s.wa&&e.Fa(s.wa)&&$u(t)}async function Gu(n,e){let t=pe(n),r=e.query,i=3,s=t.queries.get(r);if(s){let a=s.Sa.indexOf(e);a>=0&&(s.Sa.splice(a,1),s.Sa.length===0?i=e.Da()?0:1:!s.ba()&&e.Da()&&(i=2))}switch(i){case 0:return t.queries.delete(r),t.onUnlisten(r,!0);case 1:return t.queries.delete(r),t.onUnlisten(r,!1);case 2:return t.onLastRemoteStoreUnlisten(r);default:return}}function zy(n,e){let t=pe(n),r=!1;for(let i of e){let s=i.query,a=t.queries.get(s);if(a){for(let c of a.Sa)c.Fa(i)&&(r=!0);a.wa=i}}r&&$u(t)}function Gy(n,e,t){let r=pe(n),i=r.queries.get(e);if(i)for(let s of i.Sa)s.onError(t);r.queries.delete(e)}function $u(n){n.Ca.forEach((e=>{e.next()}))}var cu,Qd;(Qd=cu||(cu={})).Ma="default",Qd.Cache="cache";var Ei=class{constructor(e,t,r){this.query=e,this.xa=t,this.Oa=!1,this.Na=null,this.onlineState="Unknown",this.options=r||{}}Fa(e){if(!this.options.includeMetadataChanges){let r=[];for(let i of e.docChanges)i.type!==3&&r.push(i);e=new vr(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.Oa?this.Ba(e)&&(this.xa.next(e),t=!0):this.La(e,this.onlineState)&&(this.ka(e),t=!0),this.Na=e,t}onError(e){this.xa.error(e)}va(e){this.onlineState=e;let t=!1;return this.Na&&!this.Oa&&this.La(this.Na,e)&&(this.ka(this.Na),t=!0),t}La(e,t){if(!e.fromCache||!this.Da())return!0;let r=t!=="Offline";return(!this.options.qa||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Ba(e){if(e.docChanges.length>0)return!0;let t=this.Na&&this.Na.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}ka(e){e=vr.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.Oa=!0,this.xa.next(e)}Da(){return this.options.source!==cu.Cache}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var Zs=class{constructor(e){this.key=e}},eo=class{constructor(e){this.key=e}},uu=class{constructor(e,t){this.query=e,this.Ya=t,this.Za=null,this.hasCachedResults=!1,this.current=!1,this.Xa=_e(),this.mutatedKeys=_e(),this.eu=Uf(e),this.tu=new Ys(this.eu)}get nu(){return this.Ya}ru(e,t){let r=t?t.iu:new Xs,i=t?t.tu:this.tu,s=t?t.mutatedKeys:this.mutatedKeys,a=i,c=!1,l=this.query.limitType==="F"&&i.size===this.query.limit?i.last():null,p=this.query.limitType==="L"&&i.size===this.query.limit?i.first():null;if(e.inorderTraversal(((I,T)=>{let A=i.get(I),x=mo(this.query,T)?T:null,q=!!A&&this.mutatedKeys.has(A.key),H=!!x&&(x.hasLocalMutations||this.mutatedKeys.has(x.key)&&x.hasCommittedMutations),F=!1;A&&x?A.data.isEqual(x.data)?q!==H&&(r.track({type:3,doc:x}),F=!0):this.su(A,x)||(r.track({type:2,doc:x}),F=!0,(l&&this.eu(x,l)>0||p&&this.eu(x,p)<0)&&(c=!0)):!A&&x?(r.track({type:0,doc:x}),F=!0):A&&!x&&(r.track({type:1,doc:A}),F=!0,(l||p)&&(c=!0)),F&&(x?(a=a.add(x),s=H?s.add(I):s.delete(I)):(a=a.delete(I),s=s.delete(I)))})),this.query.limit!==null)for(;a.size>this.query.limit;){let I=this.query.limitType==="F"?a.last():a.first();a=a.delete(I.key),s=s.delete(I.key),r.track({type:1,doc:I})}return{tu:a,iu:r,Cs:c,mutatedKeys:s}}su(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,r,i){let s=this.tu;this.tu=e.tu,this.mutatedKeys=e.mutatedKeys;let a=e.iu.ya();a.sort(((I,T)=>(function(x,q){let H=F=>{switch(F){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return re(20277,{Rt:F})}};return H(x)-H(q)})(I.type,T.type)||this.eu(I.doc,T.doc))),this.ou(r),i=i??!1;let c=t&&!i?this._u():[],l=this.Xa.size===0&&this.current&&!i?1:0,p=l!==this.Za;return this.Za=l,a.length!==0||p?{snapshot:new vr(this.query,e.tu,s,a,e.mutatedKeys,l===0,p,!1,!!r&&r.resumeToken.approximateByteSize()>0),au:c}:{au:c}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({tu:this.tu,iu:new Xs,mutatedKeys:this.mutatedKeys,Cs:!1},!1)):{au:[]}}uu(e){return!this.Ya.has(e)&&!!this.tu.has(e)&&!this.tu.get(e).hasLocalMutations}ou(e){e&&(e.addedDocuments.forEach((t=>this.Ya=this.Ya.add(t))),e.modifiedDocuments.forEach((t=>{})),e.removedDocuments.forEach((t=>this.Ya=this.Ya.delete(t))),this.current=e.current)}_u(){if(!this.current)return[];let e=this.Xa;this.Xa=_e(),this.tu.forEach((r=>{this.uu(r.key)&&(this.Xa=this.Xa.add(r.key))}));let t=[];return e.forEach((r=>{this.Xa.has(r)||t.push(new eo(r))})),this.Xa.forEach((r=>{e.has(r)||t.push(new Zs(r))})),t}cu(e){this.Ya=e.Qs,this.Xa=_e();let t=this.ru(e.documents);return this.applyChanges(t,!0)}lu(){return vr.fromInitialDocuments(this.query,this.tu,this.mutatedKeys,this.Za===0,this.hasCachedResults)}},Ku="SyncEngine",lu=class{constructor(e,t,r){this.query=e,this.targetId=t,this.view=r}},hu=class{constructor(e){this.key=e,this.hu=!1}},du=class{constructor(e,t,r,i,s,a){this.localStore=e,this.remoteStore=t,this.eventManager=r,this.sharedClientState=i,this.currentUser=s,this.maxConcurrentLimboResolutions=a,this.Pu={},this.Tu=new qt((c=>Ff(c)),po),this.Iu=new Map,this.Eu=new Set,this.du=new Ve(ie.comparator),this.Au=new Map,this.Ru=new Ii,this.Vu={},this.mu=new Map,this.fu=wi.cr(),this.onlineState="Unknown",this.gu=void 0}get isPrimaryClient(){return this.gu===!0}};async function $y(n,e,t=!0){let r=fp(n),i,s=r.Tu.get(e);return s?(r.sharedClientState.addLocalQueryTarget(s.targetId),i=s.view.lu()):i=await up(r,e,t,!0),i}async function Ky(n,e){let t=fp(n);await up(t,e,!0,!1)}async function up(n,e,t,r){let i=await Vy(n.localStore,St(e)),s=i.targetId,a=n.sharedClientState.addLocalQueryTarget(s,t),c;return r&&(c=await Wy(n,e,s,a==="current",i.resumeToken)),n.isPrimaryClient&&t&&sp(n.remoteStore,i),c}async function Wy(n,e,t,r,i){n.pu=(T,A,x)=>(async function(H,F,J,L){let M=F.view.ru(J);M.Cs&&(M=await zd(H.localStore,F.query,!1).then((({documents:m})=>F.view.ru(m,M))));let O=L&&L.targetChanges.get(F.targetId),D=L&&L.targetMismatches.get(F.targetId)!=null,w=F.view.applyChanges(M,H.isPrimaryClient,O,D);return Yd(H,F.targetId,w.au),w.snapshot})(n,T,A,x);let s=await zd(n.localStore,e,!0),a=new uu(e,s.Qs),c=a.ru(s.documents),l=_i.createSynthesizedTargetChangeForCurrentChange(t,r&&n.onlineState!=="Offline",i),p=a.applyChanges(c,n.isPrimaryClient,l);Yd(n,t,p.au);let I=new lu(e,t,a);return n.Tu.set(e,I),n.Iu.has(t)?n.Iu.get(t).push(e):n.Iu.set(t,[e]),p.snapshot}async function Hy(n,e,t){let r=pe(n),i=r.Tu.get(e),s=r.Iu.get(i.targetId);if(s.length>1)return r.Iu.set(i.targetId,s.filter((a=>!po(a,e)))),void r.Tu.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(i.targetId),r.sharedClientState.isActiveQueryTarget(i.targetId)||await Kc(r.localStore,i.targetId,!1).then((()=>{r.sharedClientState.clearQueryState(i.targetId),t&&Uu(r.remoteStore,i.targetId),fu(r,i.targetId)})).catch(lo)):(fu(r,i.targetId),await Kc(r.localStore,i.targetId,!0))}async function Qy(n,e){let t=pe(n),r=t.Tu.get(e),i=t.Iu.get(r.targetId);t.isPrimaryClient&&i.length===1&&(t.sharedClientState.removeLocalQueryTarget(r.targetId),Uu(t.remoteStore,r.targetId))}async function lp(n,e){let t=pe(n);try{let r=await xy(t.localStore,e);e.targetChanges.forEach(((i,s)=>{let a=t.Au.get(s);a&&(Ee(i.addedDocuments.size+i.modifiedDocuments.size+i.removedDocuments.size<=1,22616),i.addedDocuments.size>0?a.hu=!0:i.modifiedDocuments.size>0?Ee(a.hu,14607):i.removedDocuments.size>0&&(Ee(a.hu,42227),a.hu=!1))})),await dp(t,r,e)}catch(r){await lo(r)}}function Jd(n,e,t){let r=pe(n);if(r.isPrimaryClient&&t===0||!r.isPrimaryClient&&t===1){let i=[];r.Tu.forEach(((s,a)=>{let c=a.view.va(e);c.snapshot&&i.push(c.snapshot)})),(function(a,c){let l=pe(a);l.onlineState=c;let p=!1;l.queries.forEach(((I,T)=>{for(let A of T.Sa)A.va(c)&&(p=!0)})),p&&$u(l)})(r.eventManager,e),i.length&&r.Pu.H_(i),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function Jy(n,e,t){let r=pe(n);r.sharedClientState.updateQueryState(e,"rejected",t);let i=r.Au.get(e),s=i&&i.key;if(s){let a=new Ve(ie.comparator);a=a.insert(s,at.newNoDocument(s,ae.min()));let c=_e().add(s),l=new Bs(ae.min(),new Map,new Ve(me),a,c);await lp(r,l),r.du=r.du.remove(s),r.Au.delete(e),Wu(r)}else await Kc(r.localStore,e,!1).then((()=>fu(r,e,t))).catch(lo)}function fu(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(let r of n.Iu.get(e))n.Tu.delete(r),t&&n.Pu.yu(r,t);n.Iu.delete(e),n.isPrimaryClient&&n.Ru.jr(e).forEach((r=>{n.Ru.containsKey(r)||hp(n,r)}))}function hp(n,e){n.Eu.delete(e.path.canonicalString());let t=n.du.get(e);t!==null&&(Uu(n.remoteStore,t),n.du=n.du.remove(e),n.Au.delete(t),Wu(n))}function Yd(n,e,t){for(let r of t)r instanceof Zs?(n.Ru.addReference(r.key,e),Yy(n,r)):r instanceof eo?(Q(Ku,"Document no longer in limbo: "+r.key),n.Ru.removeReference(r.key,e),n.Ru.containsKey(r.key)||hp(n,r.key)):re(19791,{wu:r})}function Yy(n,e){let t=e.key,r=t.path.canonicalString();n.du.get(t)||n.Eu.has(r)||(Q(Ku,"New document in limbo: "+t),n.Eu.add(r),Wu(n))}function Wu(n){for(;n.Eu.size>0&&n.du.size<n.maxConcurrentLimboResolutions;){let e=n.Eu.values().next().value;n.Eu.delete(e);let t=new ie(be.fromString(e)),r=n.fu.next();n.Au.set(r,new hu(t)),n.du=n.du.insert(t,r),sp(n.remoteStore,new yi(St(fo(t.path)),r,"TargetPurposeLimboResolution",hr.ce))}}async function dp(n,e,t){let r=pe(n),i=[],s=[],a=[];r.Tu.isEmpty()||(r.Tu.forEach(((c,l)=>{a.push(r.pu(l,e,t).then((p=>{if((p||t)&&r.isPrimaryClient){let I=p?!p.fromCache:t?.targetChanges.get(l.targetId)?.current;r.sharedClientState.updateQueryState(l.targetId,I?"current":"not-current")}if(p){i.push(p);let I=jc.As(l.targetId,p);s.push(I)}})))})),await Promise.all(a),r.Pu.H_(i),await(async function(l,p){let I=pe(l);try{await I.persistence.runTransaction("notifyLocalViewChanges","readwrite",(T=>U.forEach(p,(A=>U.forEach(A.Es,(x=>I.persistence.referenceDelegate.addReference(T,A.targetId,x))).next((()=>U.forEach(A.ds,(x=>I.persistence.referenceDelegate.removeReference(T,A.targetId,x)))))))))}catch(T){if(!Cr(T))throw T;Q(Fu,"Failed to update sequence numbers: "+T)}for(let T of p){let A=T.targetId;if(!T.fromCache){let x=I.Ms.get(A),q=x.snapshotVersion,H=x.withLastLimboFreeSnapshotVersion(q);I.Ms=I.Ms.insert(A,H)}}})(r.localStore,s))}async function Xy(n,e){let t=pe(n);if(!t.currentUser.isEqual(e)){Q(Ku,"User change. New user:",e.toKey());let r=await rp(t.localStore,e);t.currentUser=e,(function(s,a){s.mu.forEach((c=>{c.forEach((l=>{l.reject(new G(V.CANCELLED,a))}))})),s.mu.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await dp(t,r.Ls)}}function Zy(n,e){let t=pe(n),r=t.Au.get(e);if(r&&r.hu)return _e().add(r.key);{let i=_e(),s=t.Iu.get(e);if(!s)return i;for(let a of s){let c=t.Tu.get(a);i=i.unionWith(c.view.nu)}return i}}function fp(n){let e=pe(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=lp.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=Zy.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=Jy.bind(null,e),e.Pu.H_=zy.bind(null,e.eventManager),e.Pu.yu=Gy.bind(null,e.eventManager),e}var Er=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=go(e.databaseInfo.databaseId),this.sharedClientState=this.Du(e),this.persistence=this.Cu(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Fu(e,this.localStore),this.indexBackfillerScheduler=this.Mu(e,this.localStore)}Fu(e,t){return null}Mu(e,t){return null}vu(e){return Ny(this.persistence,new Gc,e.initialUser,this.serializer)}Cu(e){return new Ws(qc.mi,this.serializer)}Du(e){return new Wc}async terminate(){this.gcScheduler?.stop(),this.indexBackfillerScheduler?.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};Er.provider={build:()=>new Er};var pu=class extends Er{constructor(e){super(),this.cacheSizeBytes=e}Fu(e,t){Ee(this.persistence.referenceDelegate instanceof Hs,46915);let r=this.persistence.referenceDelegate.garbageCollector;return new Pc(r,e.asyncQueue,t)}Cu(e){let t=this.cacheSizeBytes!==void 0?ft.withCacheSize(this.cacheSizeBytes):ft.DEFAULT;return new Ws((r=>Hs.mi(r,t)),this.serializer)}};var Ti=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>Jd(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=Xy.bind(null,this.syncEngine),await jy(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new au})()}createDatastore(e){let t=go(e.databaseInfo.databaseId),r=(function(s){return new Xc(s)})(e.databaseInfo);return(function(s,a,c,l){return new nu(s,a,c,l)})(e.authCredentials,e.appCheckCredentials,r,t)}createRemoteStore(e){return(function(r,i,s,a,c){return new iu(r,i,s,a,c)})(this.localStore,this.datastore,e.asyncQueue,(t=>Jd(this.syncEngine,t,0)),(function(){return Js.v()?new Js:new Hc})())}createSyncEngine(e,t){return(function(i,s,a,c,l,p,I){let T=new du(i,s,a,c,l,p);return I&&(T.gu=!0),T})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){await(async function(t){let r=pe(t);Q(Ir,"RemoteStore shutting down."),r.Ea.add(5),await Pi(r),r.Aa.shutdown(),r.Ra.set("Unknown")})(this.remoteStore),this.datastore?.terminate(),this.eventManager?.terminate()}};Ti.provider={build:()=>new Ti};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var Ai=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Ou(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Ou(this.observer.error,e):Ft("Uncaught Error in snapshot listener:",e.toString()))}Nu(){this.muted=!0}Ou(e,t){setTimeout((()=>{this.muted||e(t)}),0)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var mu=class{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new G(V.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;let t=await(async function(i,s){let a=pe(i),c={documents:s.map((T=>$s(a.serializer,T)))},l=await a.Ho("BatchGetDocuments",a.serializer.databaseId,be.emptyPath(),c,s.length),p=new Map;l.forEach((T=>{let A=_y(a.serializer,T);p.set(A.key.toString(),A)}));let I=[];return s.forEach((T=>{let A=p.get(T.toString());Ee(!!A,55234,{key:T}),I.push(A)})),I})(this.datastore,e);return t.forEach((r=>this.recordVersion(r))),t}set(e,t){this.write(t.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,t){try{this.write(t.toMutation(e,this.preconditionForUpdate(e)))}catch(r){this.lastTransactionError=r}this.writtenDocs.add(e.toString())}delete(e){this.write(new gi(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;let e=this.readVersions;this.mutations.forEach((t=>{e.delete(t.key.toString())})),e.forEach(((t,r)=>{let i=ie.fromPath(r);this.mutations.push(new Us(i,this.precondition(i)))})),await(async function(r,i){let s=pe(r),a={writes:i.map((c=>wy(s.serializer,c)))};await s.Go("Commit",s.serializer.databaseId,be.emptyPath(),a)})(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let t;if(e.isFoundDocument())t=e.version;else{if(!e.isNoDocument())throw re(50498,{Gu:e.constructor.name});t=ae.min()}let r=this.readVersions.get(e.key.toString());if(r){if(!t.isEqual(r))throw new G(V.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),t)}precondition(e){let t=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&t?t.isEqual(ae.min())?At.exists(!1):At.updateTime(t):At.none()}preconditionForUpdate(e){let t=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&t){if(t.isEqual(ae.min()))throw new G(V.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return At.updateTime(t)}return At.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}};/**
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
 */var gu=class{constructor(e,t,r,i,s){this.asyncQueue=e,this.datastore=t,this.options=r,this.updateFunction=i,this.deferred=s,this.zu=r.maxAttempts,this.M_=new vi(this.asyncQueue,"transaction_retry")}ju(){this.zu-=1,this.Ju()}Ju(){this.M_.p_((async()=>{let e=new mu(this.datastore),t=this.Hu(e);t&&t.then((r=>{this.asyncQueue.enqueueAndForget((()=>e.commit().then((()=>{this.deferred.resolve(r)})).catch((i=>{this.Yu(i)}))))})).catch((r=>{this.Yu(r)}))}))}Hu(e){try{let t=this.updateFunction(e);return!Ri(t)&&t.catch&&t.then?t:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(t){return this.deferred.reject(t),null}}Yu(e){this.zu>0&&this.Zu(e)?(this.zu-=1,this.asyncQueue.enqueueAndForget((()=>(this.Ju(),Promise.resolve())))):this.deferred.reject(e)}Zu(e){if(e?.name==="FirebaseError"){let t=e.code;return t==="aborted"||t==="failed-precondition"||t==="already-exists"||!cy(t)}return!1}};/**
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
 */var cn="FirestoreClient",_u=class{constructor(e,t,r,i,s){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=r,this.databaseInfo=i,this.user=ze.UNAUTHENTICATED,this.clientId=hi.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=s,this.authCredentials.start(r,(async a=>{Q(cn,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a})),this.appCheckCredentials.start(r,(a=>(Q(cn,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new yt;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let r=cp(t,"Failed to shutdown persistence");e.reject(r)}})),e.promise}};async function Ga(n,e){n.asyncQueue.verifyOperationInProgress(),Q(cn,"Initializing OfflineComponentProvider");let t=n.configuration;await e.initialize(t);let r=t.initialUser;n.setCredentialChangeListener((async i=>{r.isEqual(i)||(await rp(e.localStore,i),r=i)})),e.persistence.setDatabaseDeletedListener((()=>n.terminate())),n._offlineComponents=e}async function Xd(n,e){n.asyncQueue.verifyOperationInProgress();let t=await ew(n);Q(cn,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener((r=>Wd(e.remoteStore,r))),n.setAppCheckTokenChangeListener(((r,i)=>Wd(e.remoteStore,i))),n._onlineComponents=e}async function ew(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){Q(cn,"Using user provided OfflineComponentProvider");try{await Ga(n,n._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!(function(i){return i.name==="FirebaseError"?i.code===V.FAILED_PRECONDITION||i.code===V.UNIMPLEMENTED:!(typeof DOMException<"u"&&i instanceof DOMException)||i.code===22||i.code===20||i.code===11})(t))throw t;ur("Error using user provided cache. Falling back to memory cache: "+t),await Ga(n,new Er)}}else Q(cn,"Using default OfflineComponentProvider"),await Ga(n,new pu(void 0));return n._offlineComponents}async function pp(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(Q(cn,"Using user provided OnlineComponentProvider"),await Xd(n,n._uninitializedComponentsProvider._online)):(Q(cn,"Using default OnlineComponentProvider"),await Xd(n,new Ti))),n._onlineComponents}function tw(n){return pp(n).then((e=>e.datastore))}async function to(n){let e=await pp(n),t=e.eventManager;return t.onListen=$y.bind(null,e.syncEngine),t.onUnlisten=Hy.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=Ky.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=Qy.bind(null,e.syncEngine),t}function nw(n,e,t={}){let r=new yt;return n.asyncQueue.enqueueAndForget((async()=>(function(s,a,c,l,p){let I=new Ai({next:A=>{I.Nu(),a.enqueueAndForget((()=>Gu(s,T)));let x=A.docs.has(c);!x&&A.fromCache?p.reject(new G(V.UNAVAILABLE,"Failed to get document because the client is offline.")):x&&A.fromCache&&l&&l.source==="server"?p.reject(new G(V.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):p.resolve(A)},error:A=>p.reject(A)}),T=new Ei(fo(c.path),I,{includeMetadataChanges:!0,qa:!0});return zu(s,T)})(await to(n),n.asyncQueue,e,t,r))),r.promise}function rw(n,e,t={}){let r=new yt;return n.asyncQueue.enqueueAndForget((async()=>(function(s,a,c,l,p){let I=new Ai({next:A=>{I.Nu(),a.enqueueAndForget((()=>Gu(s,T))),A.fromCache&&l.source==="server"?p.reject(new G(V.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):p.resolve(A)},error:A=>p.reject(A)}),T=new Ei(c,I,{includeMetadataChanges:!0,qa:!0});return zu(s,T)})(await to(n),n.asyncQueue,e,t,r))),r.promise}/**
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
 */function mp(n){let e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zd=new Map;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gp="firestore.googleapis.com",ef=!0,no=class{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new G(V.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=gp,this.ssl=ef}else this.host=e.host,this.ssl=e.ssl??ef;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=np;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<Cy)throw new G(V.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}A_("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=mp(e.experimentalLongPollingOptions??{}),(function(r){if(r.timeoutSeconds!==void 0){if(isNaN(r.timeoutSeconds))throw new G(V.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (must not be NaN)`);if(r.timeoutSeconds<5)throw new G(V.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (minimum allowed value is 5)`);if(r.timeoutSeconds>30)throw new G(V.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(r,i){return r.timeoutSeconds===i.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}},Tr=class{constructor(e,t,r,i){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new no({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new G(V.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new G(V.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new no(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(r){if(!r)return new $a;switch(r.type){case"firstParty":return new Qa(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new G(V.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){let r=Zd.get(t);r&&(Q("ComponentProvider","Removing Datastore"),Zd.delete(t),r.terminate())})(this),Promise.resolve()}};function iw(n,e,t,r={}){n=Vt(n,Tr);let i=vn(e),s=n._getSettings(),a={...s,emulatorOptions:n._getEmulatorOptions()},c=`${e}:${t}`;i&&(ma(`https://${c}`),ga("Firestore",!0)),s.host!==gp&&s.host!==c&&ur("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");let l={...s,host:c,ssl:i,emulatorOptions:r};if(!Jt(l,a)&&(n._setSettings(l),r.mockUserToken)){let p,I;if(typeof r.mockUserToken=="string")p=r.mockUserToken,I=ze.MOCK_USER;else{p=jh(r.mockUserToken,n._app?.options.projectId);let T=r.mockUserToken.sub||r.mockUserToken.user_id;if(!T)throw new G(V.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");I=new ze(T)}n._authCredentials=new Ka(new Ds(p,I))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xn=class n{constructor(e,t,r){this.converter=t,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new n(this.firestore,e,this._query)}},$e=class n{constructor(e,t,r){this.converter=t,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new tn(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new n(this.firestore,e,this._key)}toJSON(){return{type:n._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,r){if(Si(t,n._jsonSchema))return new n(e,r||null,new ie(be.fromString(t.referencePath)))}};$e._jsonSchemaVersion="firestore/documentReference/1.0",$e._jsonSchema={type:Be("string",$e._jsonSchemaVersion),referencePath:Be("string")};var tn=class n extends xn{constructor(e,t,r){super(e,t,fo(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new $e(this.firestore,null,new ie(e))}withConverter(e){return new n(this.firestore,e,this._path)}};function ki(n,e,...t){if(n=Le(n),cf("collection","path",e),n instanceof Tr){let r=be.fromString(e,...t);return _d(r),new tn(n,null,r)}{if(!(n instanceof $e||n instanceof tn))throw new G(V.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(be.fromString(e,...t));return _d(r),new tn(n.firestore,null,r)}}function Di(n,e,...t){if(n=Le(n),arguments.length===1&&(e=hi.newId()),cf("doc","path",e),n instanceof Tr){let r=be.fromString(e,...t);return gd(r),new $e(n,null,new ie(r))}{if(!(n instanceof $e||n instanceof tn))throw new G(V.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(be.fromString(e,...t));return gd(r),new $e(n.firestore,n instanceof tn?n.converter:null,new ie(r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var tf="AsyncQueue",ro=class{constructor(e=Promise.resolve()){this.Xu=[],this.ec=!1,this.tc=[],this.nc=null,this.rc=!1,this.sc=!1,this.oc=[],this.M_=new vi(this,"async_queue_retry"),this._c=()=>{let r=za();r&&Q(tf,"Visibility state changed to "+r.visibilityState),this.M_.w_()},this.ac=e;let t=za();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this._c)}get isShuttingDown(){return this.ec}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.uc(),this.cc(e)}enterRestrictedMode(e){if(!this.ec){this.ec=!0,this.sc=e||!1;let t=za();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this._c)}}enqueue(e){if(this.uc(),this.ec)return new Promise((()=>{}));let t=new yt;return this.cc((()=>this.ec&&this.sc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise))).then((()=>t.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Xu.push(e),this.lc())))}async lc(){if(this.Xu.length!==0){try{await this.Xu[0](),this.Xu.shift(),this.M_.reset()}catch(e){if(!Cr(e))throw e;Q(tf,"Operation failed with retryable error: "+e)}this.Xu.length>0&&this.M_.p_((()=>this.lc()))}}cc(e){let t=this.ac.then((()=>(this.rc=!0,e().catch((r=>{throw this.nc=r,this.rc=!1,Ft("INTERNAL UNHANDLED ERROR: ",nf(r)),r})).then((r=>(this.rc=!1,r))))));return this.ac=t,t}enqueueAfterDelay(e,t,r){this.uc(),this.oc.indexOf(e)>-1&&(t=0);let i=su.createAndSchedule(this,e,t,r,(s=>this.hc(s)));return this.tc.push(i),i}uc(){this.nc&&re(47125,{Pc:nf(this.nc)})}verifyOperationInProgress(){}async Tc(){let e;do e=this.ac,await e;while(e!==this.ac)}Ic(e){for(let t of this.tc)if(t.timerId===e)return!0;return!1}Ec(e){return this.Tc().then((()=>{this.tc.sort(((t,r)=>t.targetTimeMs-r.targetTimeMs));for(let t of this.tc)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Tc()}))}dc(e){this.oc.push(e)}hc(e){let t=this.tc.indexOf(e);this.tc.splice(t,1)}};function nf(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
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
 */function rf(n){return(function(t,r){if(typeof t!="object"||t===null)return!1;let i=t;for(let s of r)if(s in i&&typeof i[s]=="function")return!0;return!1})(n,["next","error","complete"])}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var un=class extends Tr{constructor(e,t,r,i){super(e,t,r,i),this.type="firestore",this._queue=new ro,this._persistenceKey=i?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new ro(e),this._firestoreClient=void 0,await e}}};function _p(n,e){let t=typeof n=="object"?n:xa(),r=typeof n=="string"?n:e||Ls,i=Ts(t,"firestore").getImmediate({identifier:r});if(!i._initialized){let s=Bh("firestore");s&&iw(i,...s)}return i}function yo(n){if(n._terminated)throw new G(V.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||sw(n),n._firestoreClient}function sw(n){let e=n._freezeSettings(),t=(function(i,s,a,c){return new ec(i,s,a,c.host,c.ssl,c.experimentalForceLongPolling,c.experimentalAutoDetectLongPolling,mp(c.experimentalLongPollingOptions),c.useFetchStreams,c.isUsingEmulator)})(n._databaseId,n._app?.options.appId||"",n._persistenceKey,e);n._componentsProvider||e.localCache?._offlineComponentProvider&&e.localCache?._onlineComponentProvider&&(n._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),n._firestoreClient=new _u(n._authCredentials,n._appCheckCredentials,n._queue,t,n._componentsProvider&&(function(i){let s=i?._online.build();return{_offline:i?._offline.build(s),_online:s}})(n._componentsProvider))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var Mt=class n{constructor(e){this._byteString=e}static fromBase64String(e){try{return new n(Ze.fromBase64String(e))}catch(t){throw new G(V.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new n(Ze.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:n._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(Si(e,n._jsonSchema))return n.fromBase64String(e.bytes)}};Mt._jsonSchemaVersion="firestore/bytes/1.0",Mt._jsonSchema={type:Be("string",Mt._jsonSchemaVersion),bytes:Be("string")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ar=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new G(V.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new pt(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var br=class{constructor(e){this._methodName=e}};/**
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
 */var nn=class n{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new G(V.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new G(V.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return me(this._lat,e._lat)||me(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:n._jsonSchemaVersion}}static fromJSON(e){if(Si(e,n._jsonSchema))return new n(e.latitude,e.longitude)}};nn._jsonSchemaVersion="firestore/geoPoint/1.0",nn._jsonSchema={type:Be("string",nn._jsonSchemaVersion),latitude:Be("number"),longitude:Be("number")};/**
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
 */var rn=class n{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(r,i){if(r.length!==i.length)return!1;for(let s=0;s<r.length;++s)if(r[s]!==i[s])return!1;return!0})(this._values,e._values)}toJSON(){return{type:n._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Si(e,n._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((t=>typeof t=="number")))return new n(e.vectorValues);throw new G(V.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};rn._jsonSchemaVersion="firestore/vectorValue/1.0",rn._jsonSchema={type:Be("string",rn._jsonSchemaVersion),vectorValues:Be("object")};/**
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
 */var ow=/^__.*__$/,yu=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return this.fieldMask!==null?new jt(e,this.data,this.fieldMask,t,this.fieldTransforms):new Nn(e,this.data,t,this.fieldTransforms)}},io=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return new jt(e,this.data,this.fieldMask,t,this.fieldTransforms)}};function yp(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw re(40011,{Ac:n})}}var wu=class n{constructor(e,t,r,i,s,a){this.settings=e,this.databaseId=t,this.serializer=r,this.ignoreUndefinedProperties=i,s===void 0&&this.Rc(),this.fieldTransforms=s||[],this.fieldMask=a||[]}get path(){return this.settings.path}get Ac(){return this.settings.Ac}Vc(e){return new n({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}mc(e){let t=this.path?.child(e),r=this.Vc({path:t,fc:!1});return r.gc(e),r}yc(e){let t=this.path?.child(e),r=this.Vc({path:t,fc:!1});return r.Rc(),r}wc(e){return this.Vc({path:void 0,fc:!0})}Sc(e){return oo(e,this.settings.methodName,this.settings.bc||!1,this.path,this.settings.Dc)}contains(e){return this.fieldMask.find((t=>e.isPrefixOf(t)))!==void 0||this.fieldTransforms.find((t=>e.isPrefixOf(t.field)))!==void 0}Rc(){if(this.path)for(let e=0;e<this.path.length;e++)this.gc(this.path.get(e))}gc(e){if(e.length===0)throw this.Sc("Document fields must not be empty");if(yp(this.Ac)&&ow.test(e))throw this.Sc('Document fields cannot begin and end with "__"')}},Iu=class{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||go(e)}Cc(e,t,r,i=!1){return new wu({Ac:e,methodName:t,Dc:r,path:pt.emptyPath(),fc:!1,bc:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function wp(n){let e=n._freezeSettings(),t=go(n._databaseId);return new Iu(n._databaseId,!!e.ignoreUndefinedProperties,t)}function aw(n,e,t,r,i,s={}){let a=n.Cc(s.merge||s.mergeFields?2:0,e,t,i);Hu("Data must be an object, but it was:",a,r);let c=Ip(r,a),l,p;if(s.merge)l=new _t(a.fieldMask),p=a.fieldTransforms;else if(s.mergeFields){let I=[];for(let T of s.mergeFields){let A=Eu(e,T,t);if(!a.contains(A))throw new G(V.INVALID_ARGUMENT,`Field '${A}' is specified in your field mask but missing from your input data.`);Ep(I,A)||I.push(A)}l=new _t(I),p=a.fieldTransforms.filter((T=>l.covers(T.field)))}else l=null,p=a.fieldTransforms;return new yu(new ot(c),l,p)}var so=class n extends br{_toFieldTransform(e){if(e.Ac!==2)throw e.Ac===1?e.Sc(`${this._methodName}() can only appear at the top level of your update data`):e.Sc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof n}};var vu=class n extends br{_toFieldTransform(e){return new mc(e.path,new Cn)}isEqual(e){return e instanceof n}};function cw(n,e,t,r){let i=n.Cc(1,e,t);Hu("Data must be an object, but it was:",i,r);let s=[],a=ot.empty();On(r,((l,p)=>{let I=Qu(e,l,t);p=Le(p);let T=i.yc(I);if(p instanceof so)s.push(I);else{let A=Ni(p,T);A!=null&&(s.push(I),a.set(I,A))}}));let c=new _t(s);return new io(a,c,i.fieldTransforms)}function uw(n,e,t,r,i,s){let a=n.Cc(1,e,t),c=[Eu(e,r,t)],l=[i];if(s.length%2!=0)throw new G(V.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let A=0;A<s.length;A+=2)c.push(Eu(e,s[A])),l.push(s[A+1]);let p=[],I=ot.empty();for(let A=c.length-1;A>=0;--A)if(!Ep(p,c[A])){let x=c[A],q=l[A];q=Le(q);let H=a.yc(x);if(q instanceof so)p.push(x);else{let F=Ni(q,H);F!=null&&(p.push(x),I.set(x,F))}}let T=new _t(p);return new io(I,T,a.fieldTransforms)}function lw(n,e,t,r=!1){return Ni(t,n.Cc(r?4:3,e))}function Ni(n,e){if(vp(n=Le(n)))return Hu("Unsupported field value:",e,n),Ip(n,e);if(n instanceof br)return(function(r,i){if(!yp(i.Ac))throw i.Sc(`${r._methodName}() can only be used with update() and set()`);if(!i.path)throw i.Sc(`${r._methodName}() is not currently supported inside arrays`);let s=r._toFieldTransform(i);s&&i.fieldTransforms.push(s)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.fc&&e.Ac!==4)throw e.Sc("Nested arrays are not supported");return(function(r,i){let s=[],a=0;for(let c of r){let l=Ni(c,i.wc(a));l==null&&(l={nullValue:"NULL_VALUE"}),s.push(l),a++}return{arrayValue:{values:s}}})(n,e)}return(function(r,i){if((r=Le(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return ny(i.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){let s=Oe.fromDate(r);return{timestampValue:Gs(i.serializer,s)}}if(r instanceof Oe){let s=new Oe(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:Gs(i.serializer,s)}}if(r instanceof nn)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof Mt)return{bytesValue:Qf(i.serializer,r._byteString)};if(r instanceof $e){let s=i.databaseId,a=r.firestore._databaseId;if(!a.isEqual(s))throw i.Sc(`Document reference is for database ${a.projectId}/${a.database} but should be for database ${s.projectId}/${s.database}`);return{referenceValue:Mu(r.firestore._databaseId||i.databaseId,r._key.path)}}if(r instanceof rn)return(function(a,c){return{mapValue:{fields:{[Du]:{stringValue:Nu},[dr]:{arrayValue:{values:a.toArray().map((p=>{if(typeof p!="number")throw c.Sc("VectorValues must only contain numeric values.");return Lu(c.serializer,p)}))}}}}}})(r,i);throw i.Sc(`Unsupported field value: ${uo(r)}`)})(n,e)}function Ip(n,e){let t={};return Af(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):On(n,((r,i)=>{let s=Ni(i,e.mc(r));s!=null&&(t[r]=s)})),{mapValue:{fields:t}}}function vp(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof Oe||n instanceof nn||n instanceof Mt||n instanceof $e||n instanceof br||n instanceof rn)}function Hu(n,e,t){if(!vp(t)||!uf(t)){let r=uo(t);throw r==="an object"?e.Sc(n+" a custom object"):e.Sc(n+" "+r)}}function Eu(n,e,t){if((e=Le(e))instanceof Ar)return e._internalPath;if(typeof e=="string")return Qu(n,e);throw oo("Field path arguments must be of type string or ",n,!1,void 0,t)}var hw=new RegExp("[~\\*/\\[\\]]");function Qu(n,e,t){if(e.search(hw)>=0)throw oo(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new Ar(...e.split("."))._internalPath}catch{throw oo(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function oo(n,e,t,r,i){let s=r&&!r.isEmpty(),a=i!==void 0,c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let l="";return(s||a)&&(l+=" (found",s&&(l+=` in field ${r}`),a&&(l+=` in document ${i}`),l+=")"),new G(V.INVALID_ARGUMENT,c+n+l)}function Ep(n,e){return n.some((t=>t.isEqual(e)))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Sr=class{constructor(e,t,r,i,s){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=i,this._converter=s}get id(){return this._key.path.lastSegment()}get ref(){return new $e(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new Tu(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){let t=this._document.data.field(Ju("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},Tu=class extends Sr{data(){return super.data()}};function Ju(n,e){return typeof e=="string"?Qu(n,e):e instanceof Ar?e._internalPath:e._delegate._internalPath}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function dw(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new G(V.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var bi=class{},Au=class extends bi{};function Tp(n,e,...t){let r=[];e instanceof bi&&r.push(e),r=r.concat(t),(function(s){let a=s.filter((l=>l instanceof bu)).length,c=s.filter((l=>l instanceof ao)).length;if(a>1||a>0&&c>0)throw new G(V.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(r);for(let i of r)n=i._apply(n);return n}var ao=class n extends Au{constructor(e,t,r){super(),this._field=e,this._op=t,this._value=r,this.type="where"}static _create(e,t,r){return new n(e,t,r)}_apply(e){let t=this._parse(e);return bp(e._query,t),new xn(e.firestore,e.converter,fc(e._query,t))}_parse(e){let t=wp(e.firestore);return(function(s,a,c,l,p,I,T){let A;if(p.isKeyField()){if(I==="array-contains"||I==="array-contains-any")throw new G(V.INVALID_ARGUMENT,`Invalid Query. You can't perform '${I}' queries on documentId().`);if(I==="in"||I==="not-in"){of(T,I);let q=[];for(let H of T)q.push(sf(l,s,H));A={arrayValue:{values:q}}}else A=sf(l,s,T)}else I!=="in"&&I!=="not-in"&&I!=="array-contains-any"||of(T,I),A=lw(c,a,T,I==="in"||I==="not-in");return Ue.create(p,I,A)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}};function Ap(n,e,t){let r=e,i=Ju("where",n);return ao._create(i,r,t)}var bu=class n extends bi{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new n(e,t)}_parse(e){let t=this._queryConstraints.map((r=>r._parse(e))).filter((r=>r.getFilters().length>0));return t.length===1?t[0]:wt.create(t,this._getOperator())}_apply(e){let t=this._parse(e);return t.getFilters().length===0?e:((function(i,s){let a=i,c=s.getFlattenedFilters();for(let l of c)bp(a,l),a=fc(a,l)})(e._query,t),new xn(e.firestore,e.converter,fc(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}};function sf(n,e,t){if(typeof(t=Le(t))=="string"){if(t==="")throw new G(V.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!Mf(e)&&t.indexOf("/")!==-1)throw new G(V.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);let r=e.path.child(be.fromString(t));if(!ie.isDocumentKey(r))throw new G(V.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return Ad(n,new ie(r))}if(t instanceof $e)return Ad(n,t._key);throw new G(V.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${uo(t)}.`)}function of(n,e){if(!Array.isArray(n)||n.length===0)throw new G(V.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function bp(n,e){let t=(function(i,s){for(let a of i)for(let c of a.getFlattenedFilters())if(s.indexOf(c.op)>=0)return c.op;return null})(n.filters,(function(i){switch(i){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new G(V.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new G(V.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}var co=class{convertValue(e,t="none"){switch(on(e)){case 0:return null;case 1:return e.booleanValue;case 2:return ke(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(Bt(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw re(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let r={};return On(e,((i,s)=>{r[i]=this.convertValue(s,t)})),r}convertVectorValue(e){let t=e.fields?.[dr].arrayValue?.values?.map((r=>ke(r.doubleValue)));return new rn(t)}convertGeoPoint(e){return new nn(ke(e.latitude),ke(e.longitude))}convertArray(e,t){return(e.values||[]).map((r=>this.convertValue(r,t)))}convertServerTimestamp(e,t){switch(t){case"previous":let r=ho(e);return r==null?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp(pi(e));default:return null}}convertTimestamp(e){let t=Ut(e);return new Oe(t.seconds,t.nanos)}convertDocumentKey(e,t){let r=be.fromString(e);Ee(tp(r),9688,{name:e});let i=new Ms(r.get(1),r.get(3)),s=new ie(r.popFirst(5));return i.isEqual(t)||Ft(`Document ${s} contains a document reference within a different database (${i.projectId}/${i.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),s}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function fw(n,e,t){let r;return r=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,r}var Su=class extends co{constructor(e){super(),this.firestore=e}convertBytes(e){return new Mt(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new $e(this.firestore,null,t)}};/**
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
 */var en=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},sn=class n extends Sr{constructor(e,t,r,i,s,a){super(e,t,r,i,a),this._firestore=e,this._firestoreImpl=e,this.metadata=s}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new cr(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let r=this._document.data.field(Ju("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new G(V.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,t={};return t.type=n._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};sn._jsonSchemaVersion="firestore/documentSnapshot/1.0",sn._jsonSchema={type:Be("string",sn._jsonSchemaVersion),bundleSource:Be("string","DocumentSnapshot"),bundleName:Be("string"),bundle:Be("string")};var cr=class extends sn{data(e={}){return super.data(e)}},bn=class n{constructor(e,t,r,i){this._firestore=e,this._userDataWriter=t,this._snapshot=i,this.metadata=new en(i.hasPendingWrites,i.fromCache),this.query=r}get docs(){let e=[];return this.forEach((t=>e.push(t))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach((r=>{e.call(t,new cr(this._firestore,this._userDataWriter,r.key,r,new en(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new G(V.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(i,s){if(i._snapshot.oldDocs.isEmpty()){let a=0;return i._snapshot.docChanges.map((c=>{let l=new cr(i._firestore,i._userDataWriter,c.doc.key,c.doc,new en(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter);return c.doc,{type:"added",doc:l,oldIndex:-1,newIndex:a++}}))}{let a=i._snapshot.oldDocs;return i._snapshot.docChanges.filter((c=>s||c.type!==3)).map((c=>{let l=new cr(i._firestore,i._userDataWriter,c.doc.key,c.doc,new en(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter),p=-1,I=-1;return c.type!==0&&(p=a.indexOf(c.doc.key),a=a.delete(c.doc.key)),c.type!==1&&(a=a.add(c.doc),I=a.indexOf(c.doc.key)),{type:pw(c.type),doc:l,oldIndex:p,newIndex:I}}))}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new G(V.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=n._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=hi.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let t=[],r=[],i=[];return this.docs.forEach((s=>{s._document!==null&&(t.push(s._document),r.push(this._userDataWriter.convertObjectMap(s._document.data.value.mapValue.fields,"previous")),i.push(s.ref.path))})),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function pw(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return re(61501,{type:n})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */bn._jsonSchemaVersion="firestore/querySnapshot/1.0",bn._jsonSchema={type:Be("string",bn._jsonSchemaVersion),bundleSource:Be("string","QuerySnapshot"),bundleName:Be("string"),bundle:Be("string")};var Rr=class extends co{constructor(e){super(),this.firestore=e}convertBytes(e){return new Mt(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new $e(this.firestore,null,t)}};function ln(n){n=Vt(n,$e);let e=Vt(n.firestore,un);return nw(yo(e),n._key,{source:"server"}).then((t=>Rp(e,n,t)))}function Sp(n){n=Vt(n,xn);let e=Vt(n.firestore,un),t=yo(e),r=new Rr(e);return rw(t,n._query,{source:"server"}).then((i=>new bn(e,r,n,i)))}function Vn(n,...e){n=Le(n);let t={includeMetadataChanges:!1,source:"default"},r=0;typeof e[r]!="object"||rf(e[r])||(t=e[r++]);let i={includeMetadataChanges:t.includeMetadataChanges,source:t.source};if(rf(e[r])){let l=e[r];e[r]=l.next?.bind(l),e[r+1]=l.error?.bind(l),e[r+2]=l.complete?.bind(l)}let s,a,c;if(n instanceof $e)a=Vt(n.firestore,un),c=fo(n._key.path),s={next:l=>{e[r]&&e[r](Rp(a,n,l))},error:e[r+1],complete:e[r+2]};else{let l=Vt(n,xn);a=Vt(l.firestore,un),c=l._query;let p=new Rr(a);s={next:I=>{e[r]&&e[r](new bn(a,p,l,I))},error:e[r+1],complete:e[r+2]},dw(n._query)}return(function(p,I,T,A){let x=new Ai(A),q=new Ei(I,x,T);return p.asyncQueue.enqueueAndForget((async()=>zu(await to(p),q))),()=>{x.Nu(),p.asyncQueue.enqueueAndForget((async()=>Gu(await to(p),q)))}})(yo(a),c,i,s)}function Rp(n,e,t){let r=t.docs.get(e._key),i=new Rr(n);return new sn(n,i,e._key,r,new en(t.hasPendingWrites,t.fromCache),e.converter)}/**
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
 */var mw={maxAttempts:5};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function si(n,e){if((n=Le(n)).firestore!==e)throw new G(V.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ru=class{constructor(e,t){this._firestore=e,this._transaction=t,this._dataReader=wp(e)}get(e){let t=si(e,this._firestore),r=new Su(this._firestore);return this._transaction.lookup([t._key]).then((i=>{if(!i||i.length!==1)return re(24041);let s=i[0];if(s.isFoundDocument())return new Sr(this._firestore,r,s.key,s,t.converter);if(s.isNoDocument())return new Sr(this._firestore,r,t._key,null,t.converter);throw re(18433,{doc:s})}))}set(e,t,r){let i=si(e,this._firestore),s=fw(i.converter,t,r),a=aw(this._dataReader,"Transaction.set",i._key,s,i.converter!==null,r);return this._transaction.set(i._key,a),this}update(e,t,r,...i){let s=si(e,this._firestore),a;return a=typeof(t=Le(t))=="string"||t instanceof Ar?uw(this._dataReader,"Transaction.update",s._key,t,r,i):cw(this._dataReader,"Transaction.update",s._key,t),this._transaction.update(s._key,a),this}delete(e){let t=si(e,this._firestore);return this._transaction.delete(t._key),this}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Pu=class extends Ru{constructor(e,t){super(e,t),this._firestore=e}get(e){let t=si(e,this._firestore),r=new Rr(this._firestore);return super.get(e).then((i=>new sn(this._firestore,r,t._key,i._document,new en(!1,!1),t.converter)))}};function ct(n,e,t){n=Vt(n,un);let r={...mw,...t};return(function(s){if(s.maxAttempts<1)throw new G(V.INVALID_ARGUMENT,"Max attempts must be at least 1")})(r),(function(s,a,c){let l=new yt;return s.asyncQueue.enqueueAndForget((async()=>{let p=await tw(s);new gu(s.asyncQueue,p,c,a,l).ju()})),l.promise})(yo(n),(i=>e(new Pu(n,i))),r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Yu(){return new vu("serverTimestamp")}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */(function(e,t=!0){(function(i){Pr=i})(er),Zt(new ht("firestore",((r,{instanceIdentifier:i,options:s})=>{let a=r.getProvider("app").getImmediate(),c=new un(new Wa(r.getProvider("auth-internal")),new Ja(a,r.getProvider("app-check-internal")),(function(p,I){if(!Object.prototype.hasOwnProperty.apply(p.options,["projectId"]))throw new G(V.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Ms(p.options.projectId,I)})(a,i),a);return s={useFetchStreams:t,...s},c._setSettings(s),c}),"PUBLIC").setMultipleInstances(!0)),gt(fd,pd,e),gt(fd,pd,"esm2020")})();var gw="firebase",_w="12.6.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */gt(gw,_w,"app");var wo;async function yw(n){if(wo)return wo;let e=await fetch(new URL("../daily/index.html",location.href),{referrerPolicy:"no-referrer"}),t=(await e.text()).match(/<script id="word-data"[^>]*>([^<]+)<\/script>/)?.[1];if(!e.ok||!t)throw Error("\uB370\uC77C\uB9AC \uAD50\uC7AC\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694.");return wo=await Xu(t,n),wo}async function Xu(n,e){let t=a=>Uint8Array.from(atob(a),c=>c.charCodeAt(0)),r=await crypto.subtle.importKey("raw",t(e.replace(/-/g,"+").replace(/_/g,"/")),"AES-GCM",!1,["decrypt"]),i=t(n),s=await crypto.subtle.decrypt({name:"AES-GCM",iv:i.slice(0,12)},r,i.slice(12));return JSON.parse(new TextDecoder().decode(s))}function ww(n,e,t){let r=e?.classes[0].subjects.find(p=>p.bookName===n.book&&p.unit===(n.baseUnit||n.unit)),i=e?.editions?.find(p=>p.name===n.book&&(p.editionId||p.updatedAt||p.fileName)===r?.edition),s=t[r?.bookKey||n.book],a=i?.db||(!r||s?.source===r.edition)&&s?.db,c={words:n.words,count:n.words.length};if(!a)return c;let l=[];for(let[p,I]of n.ranges||[[n.start,n.end]]){if(!Number.isInteger(p)||!Number.isInteger(I)||p<1||I<p||I-p>1e3)return c;for(let T=p;T<=I;T++){if(!Array.isArray(a[T]))return c;l.push(...a[T])}}return n.words.every(([p,I])=>l.some(T=>T[0]===p&&T[1]===I))?{...c,words:l}:c}async function Pp(n,e,t){if(!n.length)return[];let r=await yw(t);return n.map(i=>ww(i,e,r))}function xi(n){let e=Array.from(n);for(let t=e.length-1;t>0;t--){let r=Math.floor(Math.random()*(t+1));[e[t],e[r]]=[e[r],e[t]]}return e}var Io=n=>n.trim().toLowerCase();function Cp(n){let e=new Map;for(let{words:t}of n)for(let[r,i]of t){let s=Io(r);e.has(s)||e.set(s,new Set),e.get(s).add(i)}return e}function vo(n,e=[]){let t=Cp(n),r=[];for(let{words:s,count:a}of n){let c=new Set(s.map(T=>T[1])),l=new Map(xi(s).map(T=>[Io(T[0]),T])),p=xi(l.values()),I=p.slice(0,a);if(p.length>a&&I.every(([T])=>e.some(A=>A.word===T))){let T=p.slice(a).find(([A])=>!e.some(x=>x.word===A));T&&(I[0]=T)}for(let[T,A]of I){let x=xi(c).filter(q=>!t.get(Io(T)).has(q));if(!x.length)throw Error("\uAC1D\uAD00\uC2DD \uBCF4\uAE30\uB97C \uB9CC\uB4E4 \uC218 \uC788\uB3C4\uB85D \uB2E4\uB978 \uB73B\uC774 \uC788\uB294 \uBC94\uC704\uB97C \uC120\uD0DD\uD558\uC138\uC694.");r.push({word:T,choices:xi([A,...x.slice(0,3)])})}}let i=xi(r);return i.length>1&&i.every((s,a)=>s.word===e[a]?.word)&&i.push(i.shift()),i}function kp(n,e,t){let r=Cp(n);return e.filter((i,s)=>!Number.isInteger(t[s])||!r.get(Io(i.word))?.has(i.choices[t[s]])).map(i=>i.word)}/**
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
 */function $p(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var Kp=$p,Wp=new Dt("auth","Firebase",$p());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bo=new Yt("@firebase/auth");function Iw(n,...e){bo.logLevel<=fe.WARN&&bo.warn(`Auth (${er}): ${n}`,...e)}function To(n,...e){bo.logLevel<=fe.ERROR&&bo.error(`Auth (${er}): ${n}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function zt(n,...e){throw Tl(n,...e)}function Dr(n,...e){return Tl(n,...e)}function Hp(n,e,t){let r={...Kp(),[e]:t};return new Dt("auth","Firebase",r).create(e,{appName:n.name})}function Mn(n){return Hp(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function Tl(n,...e){if(typeof n!="string"){let t=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=n.name),n._errorFactory.create(t,...r)}return Wp.create(n,...e)}function se(n,e,...t){if(!n)throw Tl(e,...t)}function Pt(n){let e="INTERNAL ASSERTION FAILED: "+n;throw To(e),new Error(e)}function Fn(n,e){n||Pt(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function vw(){return Dp()==="http:"||Dp()==="https:"}function Dp(){return typeof self<"u"&&self.location?.protocol||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ew(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(vw()||$h()||"connection"in navigator)?navigator.onLine:!0}function Tw(){if(typeof navigator>"u")return null;let n=navigator;return n.languages&&n.languages[0]||n.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Un=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,Fn(t>e,"Short delay should be less than long delay!"),this.isMobile=zh()||Kh()}get(){return Ew()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Aw(n,e){Fn(n.emulator,"Emulator should always be set here");let{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var So=class{static initialize(e,t,r){this.fetchImpl=e,t&&(this.headersImpl=t),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Pt("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Pt("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Pt("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bw={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Sw=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],Rw=new Un(3e4,6e4);function Ke(n,e){return n.tenantId&&!e.tenantId?{...e,tenantId:n.tenantId}:e}async function nt(n,e,t,r,i={}){return Qp(n,i,async()=>{let s={},a={};r&&(e==="GET"?a=r:s={body:JSON.stringify(r)});let c=ws({key:n.config.apiKey,...a}).slice(1),l=await n._getAdditionalHeaders();l["Content-Type"]="application/json",n.languageCode&&(l["X-Firebase-Locale"]=n.languageCode);let p={method:e,headers:l,...s};return Gh()||(p.referrerPolicy="no-referrer"),n.emulatorConfig&&vn(n.emulatorConfig.host)&&(p.credentials="include"),So.fetch()(await Jp(n,n.config.apiHost,t,c),p)})}async function Qp(n,e,t){n._canInitEmulator=!1;let r={...bw,...e};try{let i=new il(n),s=await Promise.race([t(),i.promise]);i.clearNetworkTimeout();let a=await s.json();if("needConfirmation"in a)throw Vi(n,"account-exists-with-different-credential",a);if(s.ok&&!("errorMessage"in a))return a;{let c=s.ok?a.errorMessage:a.error.message,[l,p]=c.split(" : ");if(l==="FEDERATED_USER_ID_ALREADY_LINKED")throw Vi(n,"credential-already-in-use",a);if(l==="EMAIL_EXISTS")throw Vi(n,"email-already-in-use",a);if(l==="USER_DISABLED")throw Vi(n,"user-disabled",a);let I=r[l]||l.toLowerCase().replace(/[_\s]+/g,"-");if(p)throw Hp(n,I,p);zt(n,I)}}catch(i){if(i instanceof st)throw i;zt(n,"network-request-failed",{message:String(i)})}}async function Gn(n,e,t,r,i={}){let s=await nt(n,e,t,r,i);return"mfaPendingCredential"in s&&zt(n,"multi-factor-auth-required",{_serverResponse:s}),s}async function Jp(n,e,t,r){let i=`${e}${t}?${r}`,s=n,a=s.config.emulator?Aw(n.config,i):`${n.config.apiScheme}://${i}`;return Sw.includes(t)&&(await s._persistenceManagerAvailable,s._getPersistenceType()==="COOKIE")?s._getPersistence()._getFinalTarget(a).toString():a}function Pw(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var il=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,r)=>{this.timer=setTimeout(()=>r(Dr(this.auth,"network-request-failed")),Rw.get())})}};function Vi(n,e,t){let r={appName:n.name};t.email&&(r.email=t.email),t.phoneNumber&&(r.phoneNumber=t.phoneNumber);let i=Dr(n,e,r);return i.customData._tokenResponse=t,i}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Np(n){return n!==void 0&&n.enterprise!==void 0}var Ro=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return Pw(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Yp(n,e){return nt(n,"GET","/v2/recaptchaConfig",Ke(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Cw(n,e){return nt(n,"POST","/v1/accounts:delete",e)}async function Po(n,e){return nt(n,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Li(n){if(n)try{let e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Xp(n,e=!1){let t=Le(n),r=await t.getIdToken(e),i=Al(r);se(i&&i.exp&&i.auth_time&&i.iat,t.auth,"internal-error");let s=typeof i.firebase=="object"?i.firebase:void 0,a=s?.sign_in_provider;return{claims:i,token:r,authTime:Li(Zu(i.auth_time)),issuedAtTime:Li(Zu(i.iat)),expirationTime:Li(Zu(i.exp)),signInProvider:a||null,signInSecondFactor:s?.sign_in_second_factor||null}}function Zu(n){return Number(n)*1e3}function Al(n){let[e,t,r]=n.split(".");if(e===void 0||t===void 0||r===void 0)return To("JWT malformed, contained fewer than 3 sections"),null;try{let i=_s(t);return i?JSON.parse(i):(To("Failed to decode base64 JWT payload"),null)}catch(i){return To("Caught error parsing JWT payload as JSON",i?.toString()),null}}function xp(n){let e=Al(n);return se(e,"internal-error"),se(typeof e.exp<"u","internal-error"),se(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Bi(n,e,t=!1){if(t)return e;try{return await e}catch(r){throw r instanceof st&&kw(r)&&n.auth.currentUser===n&&await n.auth.signOut(),r}}function kw({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var sl=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){if(e){let t=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),t}else{this.errorBackoff=3e4;let r=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,r)}}schedule(e=!1){if(!this.isRunning)return;let t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){e?.code==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qi=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=Li(this.lastLoginAt),this.creationTime=Li(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};/**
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
 */async function Co(n){let e=n.auth,t=await n.getIdToken(),r=await Bi(n,Po(e,{idToken:t}));se(r?.users.length,e,"internal-error");let i=r.users[0];n._notifyReloadListener(i);let s=i.providerUserInfo?.length?em(i.providerUserInfo):[],a=Dw(n.providerData,s),c=n.isAnonymous,l=!(n.email&&i.passwordHash)&&!a?.length,p=c?l:!1,I={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:a,metadata:new qi(i.createdAt,i.lastLoginAt),isAnonymous:p};Object.assign(n,I)}async function Zp(n){let e=Le(n);await Co(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function Dw(n,e){return[...n.filter(r=>!e.some(i=>i.providerId===r.providerId)),...e]}function em(n){return n.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Nw(n,e){let t=await Qp(n,{},async()=>{let r=ws({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:s}=n.config,a=await Jp(n,i,"/v1/token",`key=${s}`),c=await n._getAdditionalHeaders();c["Content-Type"]="application/x-www-form-urlencoded";let l={method:"POST",headers:c,body:r};return n.emulatorConfig&&vn(n.emulatorConfig.host)&&(l.credentials="include"),So.fetch()(a,l)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function xw(n,e){return nt(n,"POST","/v2/accounts:revokeToken",Ke(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Mi=class n{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){se(e.idToken,"internal-error"),se(typeof e.idToken<"u","internal-error"),se(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):xp(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){se(e.length!==0,"internal-error");let t=xp(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(se(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:r,refreshToken:i,expiresIn:s}=await Nw(e,t);this.updateTokensAndExpiration(r,i,Number(s))}updateTokensAndExpiration(e,t,r){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,t){let{refreshToken:r,accessToken:i,expirationTime:s}=t,a=new n;return r&&(se(typeof r=="string","internal-error",{appName:e}),a.refreshToken=r),i&&(se(typeof i=="string","internal-error",{appName:e}),a.accessToken=i),s&&(se(typeof s=="number","internal-error",{appName:e}),a.expirationTime=s),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new n,this.toJSON())}_performRefresh(){return Pt("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hn(n,e){se(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}var dn=class n{constructor({uid:e,auth:t,stsTokenManager:r,...i}){this.providerId="firebase",this.proactiveRefresh=new sl(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new qi(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){let t=await Bi(this,this.stsTokenManager.getToken(this.auth,e));return se(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return Xp(this,e)}reload(){return Zp(this)}_assign(e){this!==e&&(se(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){let t=new n({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){se(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),t&&await Co(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(dt(this.auth.app))return Promise.reject(Mn(this.auth));let e=await this.getIdToken();return await Bi(this,Cw(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){let r=t.displayName??void 0,i=t.email??void 0,s=t.phoneNumber??void 0,a=t.photoURL??void 0,c=t.tenantId??void 0,l=t._redirectEventId??void 0,p=t.createdAt??void 0,I=t.lastLoginAt??void 0,{uid:T,emailVerified:A,isAnonymous:x,providerData:q,stsTokenManager:H}=t;se(T&&H,e,"internal-error");let F=Mi.fromJSON(this.name,H);se(typeof T=="string",e,"internal-error"),hn(r,e.name),hn(i,e.name),se(typeof A=="boolean",e,"internal-error"),se(typeof x=="boolean",e,"internal-error"),hn(s,e.name),hn(a,e.name),hn(c,e.name),hn(l,e.name),hn(p,e.name),hn(I,e.name);let J=new n({uid:T,auth:e,email:i,emailVerified:A,displayName:r,isAnonymous:x,photoURL:a,phoneNumber:s,tenantId:c,stsTokenManager:F,createdAt:p,lastLoginAt:I});return q&&Array.isArray(q)&&(J.providerData=q.map(L=>({...L}))),l&&(J._redirectEventId=l),J}static async _fromIdTokenResponse(e,t,r=!1){let i=new Mi;i.updateFromServerResponse(t);let s=new n({uid:t.localId,auth:e,stsTokenManager:i,isAnonymous:r});return await Co(s),s}static async _fromGetAccountInfoResponse(e,t,r){let i=t.users[0];se(i.localId!==void 0,"internal-error");let s=i.providerUserInfo!==void 0?em(i.providerUserInfo):[],a=!(i.email&&i.passwordHash)&&!s?.length,c=new Mi;c.updateFromIdToken(r);let l=new n({uid:i.localId,auth:e,stsTokenManager:c,isAnonymous:a}),p={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:s,metadata:new qi(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!s?.length};return Object.assign(l,p),l}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Op=new Map;function Ln(n){Fn(n instanceof Function,"Expected a class definition");let e=Op.get(n);return e?(Fn(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,Op.set(n,e),e)}/**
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
 */var ko=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};ko.type="NONE";var ol=ko;/**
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
 */function el(n,e,t){return`firebase:${n}:${e}:${t}`}var Do=class n{constructor(e,t,r){this.persistence=e,this.auth=t,this.userKey=r;let{config:i,name:s}=this.auth;this.fullUserKey=el(this.userKey,i.apiKey,s),this.fullPersistenceKey=el("persistence",i.apiKey,s),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await Po(this.auth,{idToken:e}).catch(()=>{});return t?dn._fromGetAccountInfoResponse(this.auth,t,e):null}return dn._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,r="authUser"){if(!t.length)return new n(Ln(ol),e,r);let i=(await Promise.all(t.map(async p=>{if(await p._isAvailable())return p}))).filter(p=>p),s=i[0]||Ln(ol),a=el(r,e.config.apiKey,e.name),c=null;for(let p of t)try{let I=await p._get(a);if(I){let T;if(typeof I=="string"){let A=await Po(e,{idToken:I}).catch(()=>{});if(!A)break;T=await dn._fromGetAccountInfoResponse(e,A,I)}else T=dn._fromJSON(e,I);p!==s&&(c=T),s=p;break}}catch{}let l=i.filter(p=>p._shouldAllowMigration);return!s._shouldAllowMigration||!l.length?new n(s,e,r):(s=l[0],c&&await s._set(a,c.toJSON()),await Promise.all(t.map(async p=>{if(p!==s)try{await p._remove(a)}catch{}})),new n(s,e,r))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Vp(n){let e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(tm(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Ow(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(rm(e))return"Blackberry";if(im(e))return"Webos";if(Vw(e))return"Safari";if((e.includes("chrome/")||Lw(e))&&!e.includes("edge/"))return"Chrome";if(nm(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=n.match(t);if(r?.length===2)return r[1]}return"Other"}function Ow(n=Ye()){return/firefox\//i.test(n)}function Vw(n=Ye()){let e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function Lw(n=Ye()){return/crios\//i.test(n)}function tm(n=Ye()){return/iemobile/i.test(n)}function nm(n=Ye()){return/android/i.test(n)}function rm(n=Ye()){return/blackberry/i.test(n)}function im(n=Ye()){return/webos/i.test(n)}function Mw(n=Ye()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function Fw(){return Wh()&&document.documentMode===10}function Uw(n=Ye()){return Mw(n)||nm(n)||im(n)||rm(n)||/windows phone/i.test(n)||tm(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function sm(n,e=[]){let t;switch(n){case"Browser":t=Vp(Ye());break;case"Worker":t=`${Vp(Ye())}-${n}`;break;default:t=n}let r=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${er}/${r}`}/**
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
 */var al=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let r=s=>new Promise((a,c)=>{try{let l=e(s);a(l)}catch(l){c(l)}});r.onAbort=t,this.queue.push(r);let i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let r of this.queue)await r(e),r.onAbort&&t.push(r.onAbort)}catch(r){t.reverse();for(let i of t)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r?.message})}}};/**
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
 */async function Bw(n,e={}){return nt(n,"GET","/v2/passwordPolicy",Ke(n,e))}/**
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
 */var qw=6,cl=class{constructor(e){let t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??qw,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join("")??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){let t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){let r=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;r&&(t.meetsMinPasswordLength=e.length>=r),i&&(t.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let r;for(let i=0;i<e.length;i++)r=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(t,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,t,r,i,s){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=s))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ul=class{constructor(e,t,r,i){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=r,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new No(this),this.idTokenSubscription=new No(this),this.beforeStateQueue=new al(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Wp,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise(s=>this._resolvePersistenceManagerAvailable=s)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=Ln(t)),this._initializationPromise=this.queue(async()=>{if(!this._deleted&&(this.persistenceManager=await Do.create(this,e),this._resolvePersistenceManagerAvailable?.(),!this._deleted)){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=this.currentUser?.uid||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{let t=await Po(this,{idToken:e}),r=await dn._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(r)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if(dt(this.app)){let s=this.app.settings.authIdToken;return s?new Promise(a=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(s).then(a,a))}):this.directlySetCurrentUser(null)}let t=await this.assertedPersistence.getCurrentUser(),r=t,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let s=this.redirectUser?._redirectEventId,a=r?._redirectEventId,c=await this.tryRedirectSignIn(e);(!s||s===a)&&c?.user&&(r=c.user,i=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(r)}catch(s){r=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(s))}return r?this.reloadAndSetCurrentUserOrClear(r):this.directlySetCurrentUser(null)}return se(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r):this.reloadAndSetCurrentUserOrClear(r)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await Co(e)}catch(t){if(t?.code!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=Tw()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(dt(this.app))return Promise.reject(Mn(this));let t=e?Le(e):null;return t&&se(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&se(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return dt(this.app)?Promise.reject(Mn(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return dt(this.app)?Promise.reject(Mn(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Ln(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await Bw(this),t=new cl(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new Dt("auth","Firebase",e())}onAuthStateChanged(e,t,r){return this.registerStateListener(this.authStateSubscription,e,t,r)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,r){return this.registerStateListener(this.idTokenSubscription,e,t,r)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let r=this.onAuthStateChanged(()=>{r(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(r.tenantId=this.tenantId),await xw(this,r)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,t){let r=await this.getOrInitRedirectPersistenceManager(t);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&Ln(e)||this._popupRedirectResolver;se(t,this,"argument-error"),this.redirectPersistenceManager=await Do.create(this,[Ln(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);let e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,r,i){if(this._deleted)return()=>{};let s=typeof t=="function"?t:t.next.bind(t),a=!1,c=this._isInitialized?Promise.resolve():this._initializationPromise;if(se(c,this,"internal-error"),c.then(()=>{a||s(this.currentUser)}),typeof t=="function"){let l=e.addObserver(t,r,i);return()=>{a=!0,l()}}else{let l=e.addObserver(t);return()=>{a=!0,l()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return se(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=sm(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){let e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);let t=await this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader();t&&(e["X-Firebase-Client"]=t);let r=await this._getAppCheckToken();return r&&(e["X-Firebase-AppCheck"]=r),e}async _getAppCheckToken(){if(dt(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let e=await this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken();return e?.error&&Iw(`Error while retrieving App Check token: ${e.error}`),e?.token}};function Or(n){return Le(n)}var No=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=Jh(t=>this.observer=t)}get next(){return se(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bl={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function jw(n){bl=n}function zw(n){return bl.loadJS(n)}function Gw(){return bl.recaptchaEnterpriseScript}function $w(n){return`__${n}${Math.floor(Math.random()*1e6)}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ll=class{constructor(){this.enterprise=new hl}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},hl=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};var Kw="recaptcha-enterprise",Fi="NO_RECAPTCHA",xo=class{constructor(e){this.type=Kw,this.auth=Or(e)}async verify(e="verify",t=!1){async function r(s){if(!t){if(s.tenantId==null&&s._agentRecaptchaConfig!=null)return s._agentRecaptchaConfig.siteKey;if(s.tenantId!=null&&s._tenantRecaptchaConfigs[s.tenantId]!==void 0)return s._tenantRecaptchaConfigs[s.tenantId].siteKey}return new Promise(async(a,c)=>{Yp(s,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(l=>{if(l.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{let p=new Ro(l);return s.tenantId==null?s._agentRecaptchaConfig=p:s._tenantRecaptchaConfigs[s.tenantId]=p,a(p.siteKey)}}).catch(l=>{c(l)})})}function i(s,a,c){let l=window.grecaptcha;Np(l)?l.enterprise.ready(()=>{l.enterprise.execute(s,{action:e}).then(p=>{a(p)}).catch(()=>{a(Fi)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new ll().execute("siteKey",{action:"verify"}):new Promise((s,a)=>{r(this.auth).then(c=>{if(!t&&Np(window.grecaptcha))i(c,s,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let l=Gw();l.length!==0&&(l+=c),zw(l).then(()=>{i(c,s,a)}).catch(p=>{a(p)})}}).catch(c=>{a(c)})})}};async function Oi(n,e,t,r=!1,i=!1){let s=new xo(n),a;if(i)a=Fi;else try{a=await s.verify(t)}catch{a=await s.verify(t,!0)}let c={...e};if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in c){let l=c.phoneEnrollmentInfo.phoneNumber,p=c.phoneEnrollmentInfo.recaptchaToken;Object.assign(c,{phoneEnrollmentInfo:{phoneNumber:l,recaptchaToken:p,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in c){let l=c.phoneSignInInfo.recaptchaToken;Object.assign(c,{phoneSignInInfo:{recaptchaToken:l,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return c}return r?Object.assign(c,{captchaResp:a}):Object.assign(c,{captchaResponse:a}),Object.assign(c,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(c,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),c}async function Ui(n,e,t,r,i){if(i==="EMAIL_PASSWORD_PROVIDER")if(n._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let s=await Oi(n,e,t,t==="getOobCode");return r(n,s)}else return r(n,e).catch(async s=>{if(s.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let a=await Oi(n,e,t,t==="getOobCode");return r(n,a)}else return Promise.reject(s)});else if(i==="PHONE_PROVIDER")if(n._getRecaptchaConfig()?.isProviderEnabled("PHONE_PROVIDER")){let s=await Oi(n,e,t);return r(n,s).catch(async a=>{if(n._getRecaptchaConfig()?.getProviderEnforcementState("PHONE_PROVIDER")==="AUDIT"&&(a.code==="auth/missing-recaptcha-token"||a.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let c=await Oi(n,e,t,!1,!0);return r(n,c)}return Promise.reject(a)})}else{let s=await Oi(n,e,t,!1,!0);return r(n,s)}else return Promise.reject(i+" provider is not supported.")}async function Ww(n){let e=Or(n),t=await Yp(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),r=new Ro(t);e.tenantId==null?e._agentRecaptchaConfig=r:e._tenantRecaptchaConfigs[e.tenantId]=r,r.isAnyProviderEnabled()&&new xo(e).verify()}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Sl(n,e){let t=Ts(n,"auth");if(t.isInitialized()){let i=t.getImmediate(),s=t.getOptions();if(Jt(s,e??{}))return i;zt(i,"already-initialized")}return t.initialize({options:e})}function Hw(n,e){let t=e?.persistence||[],r=(Array.isArray(t)?t:[t]).map(Ln);e?.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(r,e?.popupRedirectResolver)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Bn=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return Pt("not implemented")}_getIdTokenResponse(e){return Pt("not implemented")}_linkToIdToken(e,t){return Pt("not implemented")}_getReauthenticationResolver(e){return Pt("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Qw(n,e){return nt(n,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Jw(n,e){return Gn(n,"POST","/v1/accounts:signInWithPassword",Ke(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Yw(n,e){return Gn(n,"POST","/v1/accounts:signInWithEmailLink",Ke(n,e))}async function Xw(n,e){return Gn(n,"POST","/v1/accounts:signInWithEmailLink",Ke(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ji=class n extends Bn{constructor(e,t,r,i=null){super("password",r),this._email=e,this._password=t,this._tenantId=i}static _fromEmailAndPassword(e,t){return new n(e,t,"password")}static _fromEmailAndCode(e,t,r=null){return new n(e,t,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Ui(e,t,"signInWithPassword",Jw,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return Yw(e,{email:this._email,oobCode:this._password});default:zt(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let r={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Ui(e,r,"signUpPassword",Qw,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return Xw(e,{idToken:t,email:this._email,oobCode:this._password});default:zt(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Nr(n,e){return Gn(n,"POST","/v1/accounts:signInWithIdp",Ke(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zw="http://localhost",qn=class n extends Bn{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new n(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):zt("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:i,...s}=t;if(!r||!i)return null;let a=new n(r,i);return a.idToken=s.idToken||void 0,a.accessToken=s.accessToken||void 0,a.secret=s.secret,a.nonce=s.nonce,a.pendingToken=s.pendingToken||null,a}_getIdTokenResponse(e){let t=this.buildRequest();return Nr(e,t)}_linkToIdToken(e,t){let r=this.buildRequest();return r.idToken=t,Nr(e,r)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,Nr(e,t)}buildRequest(){let e={requestUri:Zw,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=ws(t)}return e}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Lp(n,e){return nt(n,"POST","/v1/accounts:sendVerificationCode",Ke(n,e))}async function eI(n,e){return Gn(n,"POST","/v1/accounts:signInWithPhoneNumber",Ke(n,e))}async function tI(n,e){let t=await Gn(n,"POST","/v1/accounts:signInWithPhoneNumber",Ke(n,e));if(t.temporaryProof)throw Vi(n,"account-exists-with-different-credential",t);return t}var nI={USER_NOT_FOUND:"user-not-found"};async function rI(n,e){let t={...e,operation:"REAUTH"};return Gn(n,"POST","/v1/accounts:signInWithPhoneNumber",Ke(n,t),nI)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zi=class n extends Bn{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new n({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new n({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return eI(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return tI(e,{idToken:t,...this._makeVerificationRequest()})}_getReauthenticationResolver(e){return rI(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:r,verificationCode:i}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:r,code:i}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:r,phoneNumber:i,temporaryProof:s}=e;return!r&&!t&&!i&&!s?null:new n({verificationId:t,verificationCode:r,phoneNumber:i,temporaryProof:s})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function iI(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function sI(n){let e=Xn(Zn(n)).link,t=e?Xn(Zn(e)).deep_link_id:null,r=Xn(Zn(n)).deep_link_id;return(r?Xn(Zn(r)).link:null)||r||t||e||n}var Oo=class n{constructor(e){let t=Xn(Zn(e)),r=t.apiKey??null,i=t.oobCode??null,s=iI(t.mode??null);se(r&&i&&s,"argument-error"),this.apiKey=r,this.operation=s,this.code=i,this.continueUrl=t.continueUrl??null,this.languageCode=t.lang??null,this.tenantId=t.tenantId??null}static parseLink(e){let t=sI(e);try{return new n(t)}catch{return null}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jn=class n{constructor(){this.providerId=n.PROVIDER_ID}static credential(e,t){return ji._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let r=Oo.parseLink(t);return se(r,"argument-error"),ji._fromEmailAndCode(e,r.code,r.tenantId)}};jn.PROVIDER_ID="password";jn.EMAIL_PASSWORD_SIGN_IN_METHOD="password";jn.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dl=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};/**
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
 */var xr=class extends dl{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Gi=class n extends xr{constructor(){super("facebook.com")}static credential(e){return qn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};Gi.FACEBOOK_SIGN_IN_METHOD="facebook.com";Gi.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $i=class n extends xr{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return qn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:r}=e;if(!t&&!r)return null;try{return n.credential(t,r)}catch{return null}}};$i.GOOGLE_SIGN_IN_METHOD="google.com";$i.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ki=class n extends xr{constructor(){super("github.com")}static credential(e){return qn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};Ki.GITHUB_SIGN_IN_METHOD="github.com";Ki.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var Wi=class n extends xr{constructor(){super("twitter.com")}static credential(e,t){return qn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:r}=e;if(!t||!r)return null;try{return n.credential(t,r)}catch{return null}}};Wi.TWITTER_SIGN_IN_METHOD="twitter.com";Wi.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var Hi=class n{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,r,i=!1){let s=await dn._fromIdTokenResponse(e,r,i),a=Mp(r);return new n({user:s,providerId:a,_tokenResponse:r,operationType:t})}static async _forOperation(e,t,r){await e._updateTokensIfNecessary(r,!0);let i=Mp(r);return new n({user:e,providerId:i,_tokenResponse:r,operationType:t})}};function Mp(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var fl=class n extends st{constructor(e,t,r,i){super(t.code,t.message),this.operationType=r,this.user=i,Object.setPrototypeOf(this,n.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,t,r,i){return new n(e,t,r,i)}};function om(n,e,t,r){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(s=>{throw s.code==="auth/multi-factor-auth-required"?fl._fromErrorAndOperation(n,s,e,r):s})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */async function oI(n,e,t=!1){let r=await Bi(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return Hi._forOperation(n,"link",r)}/**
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
 */async function aI(n,e,t=!1){let{auth:r}=n;if(dt(r.app))return Promise.reject(Mn(r));let i="reauthenticate";try{let s=await Bi(n,om(r,i,e,n),t);se(s.idToken,r,"internal-error");let a=Al(s.idToken);se(a,r,"internal-error");let{sub:c}=a;return se(n.uid===c,r,"user-mismatch"),Hi._forOperation(n,i,s)}catch(s){throw s?.code==="auth/user-not-found"&&zt(r,"user-mismatch"),s}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function am(n,e,t=!1){if(dt(n.app))return Promise.reject(Mn(n));let r="signIn",i=await om(n,r,e),s=await Hi._fromIdTokenResponse(n,r,i);return t||await n._updateCurrentUser(s.user),s}async function cm(n,e){return am(Or(n),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */async function cI(n){let e=Or(n);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}function Rl(n,e,t){return dt(n.app)?Promise.reject(Mn(n)):cm(Le(n),jn.credential(e,t)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&cI(n),r})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */function Pl(n){return Le(n).signOut()}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */function Fp(n,e){return nt(n,"POST","/v2/accounts/mfaEnrollment:start",Ke(n,e))}function uI(n,e){return nt(n,"POST","/v2/accounts/mfaEnrollment:finalize",Ke(n,e))}function lI(n,e){return nt(n,"POST","/v2/accounts/mfaEnrollment:start",Ke(n,e))}function hI(n,e){return nt(n,"POST","/v2/accounts/mfaEnrollment:finalize",Ke(n,e))}var Vo="__sak";/**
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
 */var Lo=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(Vo,"1"),this.storage.removeItem(Vo),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dI=1e3,fI=10,pl=class extends Lo{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=Uw(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let r=this.storage.getItem(t),i=this.localCache[t];r!==i&&e(t,i,r)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,c,l)=>{this.notifyListeners(a,l)});return}let r=e.key;t?this.detachListener():this.stopPolling();let i=()=>{let a=this.storage.getItem(r);!t&&this.localCache[r]===a||this.notifyListeners(r,a)},s=this.storage.getItem(r);Fw()&&s!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,fI):i()}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let i of Array.from(r))i(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:r}),!0)})},dI)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};pl.type="LOCAL";/**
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
 */var pI=1e3;function tl(n){let e=n.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),t=RegExp(`${e}=([^;]+)`);return document.cookie.match(t)?.[1]??null}function nl(n){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${n.split(":")[3]}`}var ml=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:navigator.cookieEnabled??!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=nl(e);return window.cookieStore?(await window.cookieStore.get(t))?.value:tl(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let r=nl(e);document.cookie=`${r}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let r=nl(e);if(window.cookieStore){let c=(p=>{let I=p.changed.find(A=>A.name===r);I&&t(I.value),p.deleted.find(A=>A.name===r)&&t(null)}),l=()=>window.cookieStore.removeEventListener("change",c);return this.listenerUnsubscribes.set(t,l),window.cookieStore.addEventListener("change",c)}let i=tl(r),s=setInterval(()=>{let c=tl(r);c!==i&&(t(c),i=c)},pI),a=()=>clearInterval(s);this.listenerUnsubscribes.set(t,a)}_removeListener(e,t){let r=this.listenerUnsubscribes.get(t);r&&(r(),this.listenerUnsubscribes.delete(t))}};ml.type="COOKIE";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Mo=class extends Lo{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};Mo.type="SESSION";var Cl=Mo;/**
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
 */function mI(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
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
 */var Fo=class n{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(i=>i.isListeningto(e));if(t)return t;let r=new n(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:r,eventType:i,data:s}=t.data,a=this.handlersMap[i];if(!a?.size)return;t.ports[0].postMessage({status:"ack",eventId:r,eventType:i});let c=Array.from(a).map(async p=>p(t.origin,s)),l=await mI(c);t.ports[0].postMessage({status:"done",eventId:r,eventType:i,response:l})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};Fo.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function um(n="",e=10){let t="";for(let r=0;r<e;r++)t+=Math.floor(Math.random()*10);return n+t}/**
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
 */var gl=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,r=50){let i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let s,a;return new Promise((c,l)=>{let p=um("",20);i.port1.start();let I=setTimeout(()=>{l(new Error("unsupported_event"))},r);a={messageChannel:i,onMessage(T){let A=T;if(A.data.eventId===p)switch(A.data.status){case"ack":clearTimeout(I),s=setTimeout(()=>{l(new Error("timeout"))},3e3);break;case"done":clearTimeout(s),c(A.data.response);break;default:clearTimeout(I),clearTimeout(s),l(new Error("invalid_response"));break}}},this.handlers.add(a),i.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:p,data:t},[i.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Up(){return window}/**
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
 */function lm(){return typeof Up().WorkerGlobalScope<"u"&&typeof Up().importScripts=="function"}async function gI(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function _I(){return navigator?.serviceWorker?.controller||null}function yI(){return lm()?self:null}/**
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
 */var hm="firebaseLocalStorageDb",wI=1,Uo="firebaseLocalStorage",dm="fbase_key",zn=class{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}};function $o(n,e){return n.transaction([Uo],e?"readwrite":"readonly").objectStore(Uo)}function II(){let n=indexedDB.deleteDatabase(hm);return new zn(n).toPromise()}function _l(){let n=indexedDB.open(hm,wI);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{let r=n.result;try{r.createObjectStore(Uo,{keyPath:dm})}catch(i){t(i)}}),n.addEventListener("success",async()=>{let r=n.result;r.objectStoreNames.contains(Uo)?e(r):(r.close(),await II(),e(await _l()))})})}async function Bp(n,e,t){let r=$o(n,!0).put({[dm]:e,value:t});return new zn(r).toPromise()}async function vI(n,e){let t=$o(n,!1).get(e),r=await new zn(t).toPromise();return r===void 0?null:r.value}function qp(n,e){let t=$o(n,!0).delete(e);return new zn(t).toPromise()}var EI=800,TI=3,yl=class{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await _l(),this.db)}async _withRetries(e){let t=0;for(;;)try{let r=await this._openDb();return await e(r)}catch(r){if(t++>TI)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return lm()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Fo._getInstance(yI()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await gI(),!this.activeServiceWorker)return;this.sender=new gl(this.activeServiceWorker);let e=await this.sender._send("ping",{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||_I()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;let e=await _l();return await Bp(e,Vo,"1"),await qp(e,Vo),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(r=>Bp(r,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){let t=await this._withRetries(r=>vI(r,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>qp(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){let e=await this._withRetries(i=>{let s=$o(i,!1).getAll();return new zn(s).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];let t=[],r=new Set;if(e.length!==0)for(let{fbase_key:i,value:s}of e)r.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(s)&&(this.notifyListeners(i,s),t.push(i));for(let i of Object.keys(this.localCache))this.localCache[i]&&!r.has(i)&&(this.notifyListeners(i,null),t.push(i));return t}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let i of Array.from(r))i(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),EI)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}};yl.type="LOCAL";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function jp(n,e){return nt(n,"POST","/v2/accounts/mfaSignIn:start",Ke(n,e))}function AI(n,e){return nt(n,"POST","/v2/accounts/mfaSignIn:finalize",Ke(n,e))}function bI(n,e){return nt(n,"POST","/v2/accounts/mfaSignIn:finalize",Ke(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Gv=$w("rcb"),$v=new Un(3e4,6e4);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ao="recaptcha";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function SI(n,e,t){if(!n._getRecaptchaConfig())try{await Ww(n)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let r;if(typeof e=="string"?r={phoneNumber:e}:r=e,"session"in r){let i=r.session;if("phoneNumber"in r){se(i.type==="enroll",n,"internal-error");let s={idToken:i.credential,phoneEnrollmentInfo:{phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await Ui(n,s,"mfaSmsEnrollment",async(p,I)=>{if(I.phoneEnrollmentInfo.captchaResponse===Fi){se(t?.type===Ao,p,"argument-error");let T=await rl(p,I,t);return Fp(p,T)}return Fp(p,I)},"PHONE_PROVIDER").catch(p=>Promise.reject(p))).phoneSessionInfo.sessionInfo}else{se(i.type==="signin",n,"internal-error");let s=r.multiFactorHint?.uid||r.multiFactorUid;se(s,n,"missing-multi-factor-info");let a={mfaPendingCredential:i.credential,mfaEnrollmentId:s,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await Ui(n,a,"mfaSmsSignIn",async(I,T)=>{if(T.phoneSignInInfo.captchaResponse===Fi){se(t?.type===Ao,I,"argument-error");let A=await rl(I,T,t);return jp(I,A)}return jp(I,T)},"PHONE_PROVIDER").catch(I=>Promise.reject(I))).phoneResponseInfo.sessionInfo}}else{let i={phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await Ui(n,i,"sendVerificationCode",async(l,p)=>{if(p.captchaResponse===Fi){se(t?.type===Ao,l,"argument-error");let I=await rl(l,p,t);return Lp(l,I)}return Lp(l,p)},"PHONE_PROVIDER").catch(l=>Promise.reject(l))).sessionInfo}}finally{t?._reset()}}async function rl(n,e,t){se(t.type===Ao,n,"argument-error");let r=await t.verify();se(typeof r=="string",n,"argument-error");let i={...e};if("phoneEnrollmentInfo"in i){let s=i.phoneEnrollmentInfo.phoneNumber,a=i.phoneEnrollmentInfo.captchaResponse,c=i.phoneEnrollmentInfo.clientType,l=i.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(i,{phoneEnrollmentInfo:{phoneNumber:s,recaptchaToken:r,captchaResponse:a,clientType:c,recaptchaVersion:l}}),i}else if("phoneSignInInfo"in i){let s=i.phoneSignInInfo.captchaResponse,a=i.phoneSignInInfo.clientType,c=i.phoneSignInInfo.recaptchaVersion;return Object.assign(i,{phoneSignInInfo:{recaptchaToken:r,captchaResponse:s,clientType:a,recaptchaVersion:c}}),i}else return Object.assign(i,{recaptchaToken:r}),i}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qi=class n{constructor(e){this.providerId=n.PROVIDER_ID,this.auth=Or(e)}verifyPhoneNumber(e,t){return SI(this.auth,e,Le(t))}static credential(e,t){return zi._fromVerification(e,t)}static credentialFromResult(e){let t=e;return n.credentialFromTaggedObject(t)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:r}=e;return t&&r?zi._fromTokenResponse(t,r):null}};Qi.PROVIDER_ID="phone";Qi.PHONE_SIGN_IN_METHOD="phone";/**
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
 */var Ji=class extends Bn{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Nr(e,this._buildIdpRequest())}_linkToIdToken(e,t){return Nr(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return Nr(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function RI(n){return am(n.auth,new Ji(n),n.bypassAuthState)}function PI(n){let{auth:e,user:t}=n;return se(t,e,"internal-error"),aI(t,new Ji(n),n.bypassAuthState)}async function CI(n){let{auth:e,user:t}=n;return se(t,e,"internal-error"),oI(t,new Ji(n),n.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wl=class{constructor(e,t,r,i,s=!1){this.auth=e,this.resolver=r,this.user=i,this.bypassAuthState=s,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){let{urlResponse:t,sessionId:r,postBody:i,tenantId:s,error:a,type:c}=e;if(a){this.reject(a);return}let l={auth:this.auth,requestUri:t,sessionId:r,tenantId:s||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(l))}catch(p){this.reject(p)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return RI;case"linkViaPopup":case"linkViaRedirect":return CI;case"reauthViaPopup":case"reauthViaRedirect":return PI;default:zt(this.auth,"internal-error")}}resolve(e){Fn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){Fn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var kI=new Un(2e3,1e4);var Il=class n extends wl{constructor(e,t,r,i,s){super(e,t,i,s),this.provider=r,this.authWindow=null,this.pollId=null,n.currentPopupAction&&n.currentPopupAction.cancel(),n.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return se(e,this.auth,"internal-error"),e}async onExecution(){Fn(this.filter.length===1,"Popup operations only handle one event");let e=um();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(Dr(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(Dr(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,n.currentPopupAction=null}pollUserCancellation(){let e=()=>{if(this.authWindow?.window?.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Dr(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,kI.get())};e()}};Il.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var Kv=600*1e3;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var Wv=new Un(3e4,6e4);/**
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
 */var Hv=new Un(5e3,15e3);/**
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
 */var Qv=encodeURIComponent("fac");/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Bo=class{constructor(e){this.factorId=e}_process(e,t,r){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,r);case"signin":return this._finalizeSignIn(e,t.credential);default:return Pt("unexpected MultiFactorSessionType")}}},vl=class n extends Bo{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new n(e)}_finalizeEnroll(e,t,r){return uI(e,{idToken:t,displayName:r,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return AI(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},qo=class{constructor(){}static assertion(e){return vl._fromCredential(e)}};qo.FACTOR_ID="phone";var jo=class{static assertionForEnrollment(e,t){return zo._fromSecret(e,t)}static assertionForSignIn(e,t){return zo._fromEnrollmentId(e,t)}static async generateSecret(e){let t=e;se(typeof t.user?.auth<"u","internal-error");let r=await lI(t.user.auth,{idToken:t.credential,totpEnrollmentInfo:{}});return Go._fromStartTotpMfaEnrollmentResponse(r,t.user.auth)}};jo.FACTOR_ID="totp";var zo=class n extends Bo{constructor(e,t,r){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=r}static _fromSecret(e,t){return new n(t,void 0,e)}static _fromEnrollmentId(e,t){return new n(t,e)}async _finalizeEnroll(e,t,r){return se(typeof this.secret<"u",e,"argument-error"),hI(e,{idToken:t,displayName:r,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){se(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let r={verificationCode:this.otp};return bI(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:r})}},Go=class n{constructor(e,t,r,i,s,a,c){this.sessionInfo=a,this.auth=c,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=r,this.codeIntervalSeconds=i,this.enrollmentCompletionDeadline=s}static _fromStartTotpMfaEnrollmentResponse(e,t){return new n(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){let r=!1;return(Eo(e)||Eo(t))&&(r=!0),r&&(Eo(e)&&(e=this.auth.currentUser?.email||"unknownuser"),Eo(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function Eo(n){return typeof n>"u"||n?.length===0}var zp="@firebase/auth",Gp="1.11.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var El=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(r=>{e(r?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){se(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function DI(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function NI(n){Zt(new ht("auth",(e,{options:t})=>{let r=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),s=e.getProvider("app-check-internal"),{apiKey:a,authDomain:c}=r.options;se(a&&!a.includes(":"),"invalid-api-key",{appName:r.name});let l={apiKey:a,authDomain:c,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:sm(n)},p=new ul(r,i,s,l);return Hw(p,t),p},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider("auth-internal").initialize()})),Zt(new ht("auth-internal",e=>{let t=Or(e.getProvider("auth").getImmediate());return(r=>new El(r))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),gt(zp,Gp,DI(n)),gt(zp,Gp,"esm2020")}/**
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
 */var xI=300,Jv=qh("authIdTokenMaxAge")||xI;function OI(){return document.getElementsByTagName("head")?.[0]??document}jw({loadJS(n){return new Promise((e,t)=>{let r=document.createElement("script");r.setAttribute("src",n),r.onload=e,r.onerror=i=>{let s=Dr("internal-error");s.customData=i,t(s)},r.type="text/javascript",r.charset="UTF-8",OI().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});NI("Browser");var fm=Na({projectId:"trnasfer-2982c",authDomain:"trnasfer-2982c.firebaseapp.com",apiKey:"AIzaSyB8Yla5zv0r2i8pVqVVPB7W78feo69i99c",appId:"1:285593725279:web:a89cd45fadb20817416eea"},"transfer-academy"),We=_p(fm),Yi=Sl(fm,{persistence:Cl}),Vr=["\uBD80\uD3C9","\uAC15\uB0A8","\uC2E0\uCD0C","\uB178\uC6D0","\uC678\uBD80\uC0DD"],He=(n,e,t)=>Di(We,"academy",n,e,t),pn=()=>new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Seoul"}).format(new Date),fn=n=>new Date((n?.toMillis()??Date.now())+324e5).toISOString().slice(0,19);function le(n,e){if(!n)throw Error(e)}var Lr=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),e=>e.toString(16).padStart(2,"0")).join("");async function kt(n){let e=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(n));return Array.from(new Uint8Array(e),t=>t.toString(16).padStart(2,"0")).join("")}var Zi=(n,e)=>kt(n.link?[n.link,n.date,n.code,e].join(":"):n.room+":"+e),Ne=null,mt=new Map,Ko=[];function $n(n){return le(Vr.includes(n)&&(Ne?.branch===n||Ne?.branch==="\uBCF8\uBD80"),"\uB2F4\uB2F9 \uBD84\uC6D0\uC744 \uD655\uC778\uD558\uC138\uC694."),n}function Wo(n){let e=mt.get(n);return le(e,"\uD559\uC0DD \uBA85\uB2E8\uC744 \uB2E4\uC2DC \uD655\uC778\uD574 \uC8FC\uC138\uC694."),$n(e.branch),e}function Ct(n,e,t){n.events.unshift({category:e,note:t,actor:Ne.login,day:fn(),branch:n.branch})}function VI(){window.dispatchEvent(new Event("academy-changed"))}function Xi(n){if(n.code==="permission-denied")sessionStorage.setItem("academy-issue","\uC811\uADFC \uAD8C\uD55C\uC774 \uBCC0\uACBD\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uB85C\uADF8\uC778\uD574 \uC8FC\uC138\uC694."),es().then(()=>location.replace("./"));else{let e=document.querySelector("#notice,#feedback");e&&(e.textContent="\uB3D9\uAE30\uD654\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694. "+n.message)}}async function LI(n){await ct(We,async e=>{let t=(await e.get(n)).data();if(!t?.pending)return;let r=n.parent.parent.id,i=He(r,"students",t.id),s=(await e.get(i)).data(),a=(await e.get(He(r,"lessons",t.lesson))).data();le(s&&s.classroom===t.classroom&&a.room===t.room,"\uBC18 \uBCC0\uACBD \uC804 \uC81C\uCD9C \uB0B4\uC5ED\uC744 \uD655\uC778\uD558\uC138\uC694.");let c=t.date;s.attendance.some(p=>p.date===c&&p.lesson===t.classroom&&p.branch===r)||(s.attendance.unshift({date:c,lesson:t.classroom,branch:r,state:"\uCD9C\uC11D",arrived:fn(t.arrived)}),Ct(s,"\uCD9C\uC11D",c+" "+t.classroom+(a.link?" \xB7 \uAD50\uC2E4 \uC778\uC99D":" \xB7 \uAC1C\uC778 \uC785\uC2E4\uBC88\uD638")));let l={pending:!1,answers:[]};if(t.answers.length){let p=a.bank&&JSON.parse(a.bank),I=p?kp(p,t.questions,t.answers):t.questions.filter((A,x)=>t.answers[x]!==a.key[x]).map(A=>A.word),T=Math.round(100*(t.questions.length-I.length)/t.questions.length);t.scores.push(T),p&&T<t.cutoff&&(l.questions=vo(p,t.questions)),s.grades.unshift({kind:"\uB370\uC77C\uB9AC",subject:"\uC5B4\uD718",date:c,branch:r,lesson:t.lesson,title:t.classroom+" \uC5B4\uD718 \uB370\uC77C\uB9AC",attempt:t.scores.length,score:T,maximum:100,origin:"\uC790\uB3D9 \uCC44\uC810",submitted:fn(t.submitted),wrong:I}),Ct(s,"\uB370\uC77C\uB9AC",c+" "+t.scores.length+"\uCC28 "+T+"\uC810")}e.set(i,s),e.update(n,{...l,scores:t.scores,canSubmit:!!t.questions.length&&(t.scores.at(-1)??-1)<t.cutoff})})}async function MI(n){return new Promise((e,t)=>{let r=!1,i=ki(We,"academy",n,"students");Ko.push(Vn(i,{includeMetadataChanges:!0},a=>{if(!(a.metadata.fromCache||a.metadata.hasPendingWrites)){for(let[c,l]of mt)l.branch===n&&mt.delete(c);for(let c of a.docs)mt.set(c.id,c.data());r&&VI(),r=!0,e()}},a=>r?Xi(a):t(a)));let s=Tp(ki(We,"academy",n,"seats"),Ap("pending","==",!0));Ko.push(Vn(s,a=>{for(let c of a.docChanges())c.type!=="removed"&&LI(c.doc.ref).catch(Xi)},Xi))})}async function es(){for(;Ko.length;)Ko.pop()();Ne=null,mt.clear(),await Pl(Yi)}async function pm({login:n,password:e}){await es();try{await Rl(Yi,n.trim().toLowerCase()+"@transfer-ops.invalid",e)}catch(t){throw Error(t.code==="auth/too-many-requests"?"\uC7A0\uC2DC \uD6C4 \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694.":"\uC544\uC774\uB514\uC640 \uC554\uD638\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.")}}async function mm(){if(await Yi.authStateReady(),!Yi.currentUser)return{staff:null};try{Ne=(await ln(Di(We,"academyStaff",Yi.currentUser.uid))).data(),le(Ne?.active,"\uB4F1\uB85D\uB41C \uACC4\uC815\uC744 \uD655\uC778\uD558\uC138\uC694.");let n=Ne.branch==="\uBCF8\uBD80"?Vr:[$n(Ne.branch)];return await Promise.all(n.map(MI)),{staff:{login:Ne.login,branch:Ne.branch},branches:n,dailyBranches:[]}}catch{throw await es(),Error("\uBD84\uC6D0 \uB4F1\uB85D\uACFC \uB124\uD2B8\uC6CC\uD06C \uC5F0\uACB0\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.")}}function gm(n){return new URL("../daily/",location.href).href+"#"+Ne.dailyKey+"&scope="+n}var Am=Nh(Im());var ts="",vm,Qe,ns,kl,Dl=[];function bm(n){let e=(0,Am.default)(0,"M");return e.addData(n),e.make(),e.createDataURL(5,20)}var Em=n=>n.book+" \xB7 "+n.unit+" "+n.start+"~"+n.end,Kn=n=>!!(n?.bank||n?.key?.length);function FI(n){let e;do e=String(1e5+parseInt(Lr(4),16)%9e5);while(e===n);return e}function Tm(n,e){le(n?.format==="eduwill.daily.v1"&&n.groups.includes(e)&&Array.isArray(n.tests),"\uB370\uC77C\uB9AC \uCD9C\uC81C \uD30C\uC77C\uC744 \uD655\uC778\uD558\uC138\uC694.");let t=n.tests.filter(r=>r.group===e);return le(t.length&&t.every(r=>r.day>=n.first&&r.day<=n.last&&r.words.length>0&&r.words.length<=30&&r.words.every(i=>i.length===2&&i.every(s=>typeof s=="string"&&s.trim()))),"\uC2DC\uD5D8\uC9C0\uC758 \uBC18\uACFC \uBB38\uD56D\uC744 \uD655\uC778\uD558\uC138\uC694."),t}async function UI(n,e){if(ts===n.path)return;vm?.(),ts=n.path,Dl=[],ns=null,Qe=null,kl=null;let t=()=>window.dispatchEvent(new Event("academy-changed")),r=(s,a)=>new Promise((c,l)=>{let p=!1,I=Vn(s,{includeMetadataChanges:!0},T=>{T.metadata.fromCache||T.metadata.hasPendingWrites||(ts===n.path&&a(T.data()),p&&t(),p=!0,c())},T=>p?Xi(T):l(T));i.push(I)}),i=[];vm=()=>i.forEach(s=>s()),await Promise.all([r(n,s=>Qe=s),r(e,s=>ns=s&&JSON.parse(s.tests))])}async function Sm(n,e){let{classroom:t,date:r}=e,i=$n(e.branch),s=[...mt.values()].filter(F=>F.branch===i&&F.status==="\uB4F1\uB85D");if(n==="rooms")return[...new Set(s.map(F=>F.classroom))].sort();let a=s.filter(F=>F.classroom===t);le(t&&r,"\uC218\uAC15\uBC18\uACFC \uB0A0\uC9DC\uB97C \uC120\uD0DD\uD558\uC138\uC694.");let c=await kt(t+"|"+r),l=He(i,"lessons",c),p=He(i,"plans",c);if(n==="sync"){le(e.group===t&&e.plan.branch===i,"\uBD84\uC6D0\uACFC \uBC18\uC774 \uC77C\uCE58\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.");let F=Tm(e.plan,t);return ts!==l.path?{state:"current"}:(Dl=F.filter(J=>J.day===r),kl=e.batch,{state:ns?"manual":"linked"})}if(n==="plan"){let F=Tm(e.plan,e.group),J=[...new Set(F.map(M=>M.day))];le(J.length<=200,"\uD55C \uB2EC \uBD84\uB7C9\uC529 \uC5F0\uACB0\uD558\uC138\uC694.");let L=await Promise.all(J.map(async M=>[He(i,"plans",await kt(t+"|"+M)),M]));return ct(We,async M=>{for(let[O,D]of L)M.set(O,{tests:JSON.stringify(F.filter(w=>w.day===D))})})}if(le(n==="board"||r===pn(),"\uC624\uB298 \uC218\uC5C5\uC5D0\uC11C \uC9C4\uD589\uD558\uC138\uC694."),n==="pin"){let F=Wo(e.student);return le(a.includes(F),"\uBC18\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694."),{pin:F.pin}}n==="board"&&await UI(l,p),le(ts===l.path,"\uC120\uD0DD\uD55C \uBC18\uC744 \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694.");let I=ns||Dl,T=(await kt("class-v2|"+i+"|"+t)).slice(0,40);if(n==="board"){let F=!!Qe?.opened&&pn()===r,J=new URL("student.html",location.href),L=F&&!Qe.link;return J.search=new URLSearchParams(L?{branch:i,room:Qe.room}:{branch:i,room:T,v:"2"}),{people:a.map(O=>{let D=O.attendance.find(h=>h.lesson===t&&h.date===r&&h.branch===i)?.state,w=O.grades.filter(h=>h.date===r&&h.kind==="\uB370\uC77C\uB9AC"&&h.subject==="\uC5B4\uD718"&&(h.lesson?h.lesson===c:h.branch===i)).sort((h,f)=>h.attempt-f.attempt).map(h=>100*h.score/h.maximum),m=w.length?w.at(-1)>=(Qe?.cutoff??80)?"\uD1B5\uACFC":"\uC7AC\uC2DC\uD5D8":Kn(Qe)?"\uBBF8\uC751\uC2DC":"\uC2DC\uD5D8 \uC804";return{id:O.id,name:O.name,attendance:D,state:m,scores:w.map(h=>Math.round(h*10)/10)}}),opened:F,today:pn(),entry:J.href,code:F?Qe.code:null,legacy:L,published:Kn(Qe),ranges:Kn(Qe)?Qe.ranges:I.map(Em),cutoff:Qe?.cutoff}}le(["open","publish","close"].includes(n)&&a.length,"\uB4F1\uB85D\uC0DD\uACFC \uC218\uC5C5\uC744 \uD655\uC778\uD558\uC138\uC694.");let A=n==="open"?Lr(20):Qe?.room;le(A,"\uBA3C\uC800 \uCD9C\uC11D\uC744 \uC5F4\uC5B4 \uC8FC\uC138\uC694.");let x=n==="open"?{link:T,room:A,date:r,code:FI(Qe?.code)}:Qe,q=await Promise.all(a.map(async F=>He(i,"seats",await Zi(x,F.pin)))),H=n!=="close"&&!Kn(Qe)?await Pp(I,ns?null:kl,Ne.dailyKey):[];await ct(We,async F=>{let J=(await F.get(l)).data();if(le(n==="open"?!J?.opened:J?.opened&&J.room===A,"\uB2E4\uB978 PC\uC5D0\uC11C \uC218\uC5C5 \uC0C1\uD0DC\uAC00 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4."),n==="close"){F.update(l,{opened:!1});return}let L=Kn(J)?J.cutoff:e.cutoff;le(Number.isInteger(L)&&L>=1&&L<=100,"\uD1B5\uACFC \uAE30\uC900\uC744 \uD655\uC778\uD558\uC138\uC694."),le(n!=="publish"||!Kn(J)&&H.length,"\uC2DC\uD5D8\uC9C0 \uC5F0\uACB0 \uC0C1\uD0DC\uB97C \uD655\uC778\uD558\uC138\uC694.");let M=J?.bank?JSON.parse(J.bank):H,O=!!J?.key?.length,D=new Date(r+"T00:00:00+09:00").getTime()+864e5,w=await Promise.all(a.map(_=>F.get(He(i,"students",_.id)))),m=J?await Promise.all(a.map(async _=>F.get(He(i,"seats",await Zi(J,_.pin))))):[],h={opened:!0,until:Oe.fromMillis(D),classroom:t,date:r,room:A,cutoff:L,ranges:Kn(J)?J.ranges:I.map(Em)};x.link&&Object.assign(h,{link:T,code:x.code}),O?Object.assign(h,{questions:J.questions,key:J.key}):M.length&&(h.bank=JSON.stringify(M)),F.set(l,h);let f=[];w.forEach((_,g)=>{let E=_.data(),v=m[g]?.data();le(E?.classroom===t&&!v?.pending,"\uBA85\uB2E8 \uBCC0\uACBD \uB610\uB294 \uCC44\uC810 \uC911\uC785\uB2C8\uB2E4. \uC7A0\uC2DC \uD6C4 \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694.");let W=v?.scores||[],$=O?J.questions:v?.questions.length?v.questions:vo(M,f);f=$,F.set(q[g],{id:E.id,name:E.name,room:A,classroom:t,date:r,lesson:c,cutoff:L,questions:$,scores:W,arrived:v?.arrived||null,submitted:v?.submitted||null,pending:!1,answers:[],canSubmit:!!$.length&&(W.at(-1)??-1)<L})})}),Qe=(await ln(l)).data()}var Vl=new URLSearchParams(location.search),Wn=Vl.get("room"),Nl=Vl.get("branch"),Ho,xl=!1;function Ol(n){let e=n.scores.length+1,t=sessionStorage.getItem("attempt:"+Wn)===n.room+":"+e;return{id:n.id,name:n.name,day:n.date,classLabel:Nl+" "+n.classroom,title:n.questions.length?"\uC5B4\uD718 \uB370\uC77C\uB9AC":"",room:Wn,opened:!0,count:n.questions.length,arrived:fn(n.arrived),submitted:n.submitted?fn(n.submitted):null,scores:n.scores,cutoff:n.cutoff,pending:n.pending,attempt:t&&n.canSubmit&&!n.pending?{id:e,number:e,questions:n.questions}:null}}function BI(n){Ho?.(),Ho=Vn(n,{includeMetadataChanges:!0},e=>{e.metadata.fromCache||e.metadata.hasPendingWrites||xl||window.dispatchEvent(new CustomEvent("academy-student",{detail:Ol(e.data())}))},()=>{Ho=null,window.dispatchEvent(new Event("academy-closed"))})}async function Rm(n,e,t){le(Vr.includes(Nl)&&/^[0-9a-f]{40}$/.test(Wn),"\uC120\uC0DD\uB2D8\uC774 \uC5F0 \uC624\uB298 \uC785\uC2E4 QR\uC744 \uD655\uC778\uD558\uC138\uC694.");let r=n==="join";if(r){let s=Vl.get("v")==="2";s&&le(/^\d{6}$/.test(e.code),"\uAD50\uC2E4\uC5D0 \uD45C\uC2DC\uB41C \uC778\uC99D\uBC88\uD638 6\uC790\uB9AC\uB97C \uC785\uB825\uD558\uC138\uC694."),t=await Zi(s?{link:Wn,date:pn(),code:e.code}:{room:Wn},e.pin.trim().toLowerCase()),sessionStorage.removeItem("attempt:"+Wn)}le(/^[a-f0-9]{64}$/.test(t),"\uB2E4\uC2DC \uC785\uC2E4\uD558\uC138\uC694.");let i=He(Nl,"seats",t);xl=!0;try{(r||n==="student/submit")&&await ct(We,async a=>{let c=(await a.get(i)).data();if(le(c,"\uC785\uC2E4\uBC88\uD638\uC640 \uAD50\uC2E4 \uC778\uC99D\uBC88\uD638\uB97C \uD655\uC778\uD558\uC138\uC694."),r){c.arrived||a.update(i,{arrived:Yu(),pending:!0});return}le(!c.pending&&c.canSubmit&&e.attemptId===c.scores.length+1,"\uC774\uBBF8 \uCC98\uB9AC\uD55C \uB2F5\uC548\uC785\uB2C8\uB2E4."),a.update(i,{answers:e.answers,pending:!0,submitted:Yu()})});let s=(await ln(i)).data();return n==="student/start"&&(le(!s.pending&&s.canSubmit,"\uC751\uC2DC \uC0C1\uD0DC\uB97C \uD655\uC778\uD558\uC138\uC694."),sessionStorage.setItem("attempt:"+Wn,s.room+":"+(s.scores.length+1))),(!Ho||r)&&BI(i),r?{token:t,state:Ol(s)}:Ol(s)}catch(s){throw s.code==="permission-denied"?Error("\uC785\uC2E4\uBC88\uD638\uB098 \uAD50\uC2E4 \uC778\uC99D\uBC88\uD638\uAC00 \uB2E4\uB974\uAC70\uB098 \uC218\uC5C5\uC774 \uB9C8\uAC10\uB418\uC5C8\uC2B5\uB2C8\uB2E4."):s}finally{xl=!1}}var Cm=Nh(Pm());var Fl=n=>He(Wo(n).branch,"students",n),rs=n=>n.trim().normalize("NFC");function km(n,e){let t=q=>q===""||q==null?null:Number(q),r=t(e.score),i=t(e.maximum),s=t(e.attempt)||1,a=t(e.percentile),c=t(e.population),l=rs(e.title);le(n.status==="\uB4F1\uB85D"&&l&&["\uB370\uC77C\uB9AC","\uC8FC\uAC04","\uC6D4\uAC04","\uAE30\uCD9C"].includes(e.kind)&&["\uC5B4\uD718","\uC601\uC5B4","\uC218\uD559"].includes(e.subject)&&/^20\d\d-\d\d-\d\d$/.test(e.date)&&Number.isInteger(s)&&s>0&&r!==null&&r>=0&&i>0&&r<=i&&(a===null||a>=0&&a<=100)&&(c===null||Number.isInteger(c)&&c>=1),"\uB4F1\uB85D \uC0C1\uD0DC\uC640 \uC751\uC2DC\uC77C, \uC810\uC218, \uB9CC\uC810\uC744 \uD655\uC778\uD558\uC138\uC694.");let p=e.kind==="\uAE30\uCD9C",I=p?rs(e.school):"",T=p?e.year:"";le(!p||I&&/^20\d\d$/.test(T),"\uAE30\uCD9C \uB300\uD559\uACFC \uD559\uB144\uB3C4\uB97C \uD655\uC778\uD558\uC138\uC694.");let A={kind:e.kind,title:l,subject:e.subject,date:e.date,attempt:s,school:I,year:T,score:r,maximum:i,percentile:a,population:c,origin:e.origin||"\uC9C1\uC811 \uC785\uB825",branch:n.branch},x=n.grades.find(q=>["kind","title","subject","date","attempt","school","year"].every(H=>(q[H]??"")===A[H]));return x?(le(["score","maximum","percentile","population"].every(q=>(x[q]??null)===A[q]),"\uAE30\uC874 \uC810\uC218\uC640 \uB2E4\uB985\uB2C8\uB2E4. \uC2DC\uD5D8\uBA85\xB7\uCC28\uC218\uC640 \uC6D0\uBCF8\uC744 \uD655\uC778\uD558\uC138\uC694."),0):(n.grades.unshift(A),Ct(n,"\uC131\uC801",e.date+" "+l+" "+r+"/"+i),1)}async function qI(n){let e=Cm.default.parse(n.replace(/^\uFEFF/,""),{skipEmptyLines:"greedy"}),[t,...r]=e.data;le(!e.errors.length&&t?.join(",")==="\uD559\uC0DD\uBC88\uD638,\uD3C9\uAC00\uAD6C\uBD84,\uC751\uC2DC\uC77C,\uC2DC\uD5D8\uBA85,\uACFC\uBAA9,\uCC28\uC218,\uD559\uAD50,\uAE30\uCD9C\uB144\uB3C4,\uC6D0\uC810\uC218,\uB9CC\uC810,\uBC31\uBD84\uC704,\uC751\uC2DC\uC778\uC6D0"&&r.length,"\uACF5\uD1B5 \uC131\uC801\uD45C CSV \uC591\uC2DD\uC744 \uD655\uC778\uD558\uC138\uC694.");let i=[...new Set(r.map(s=>s[0]))];return le(i.length<=200,"200\uBA85 \uC774\uD558\uC529 \uB098\uB204\uC5B4 \uC8FC\uC138\uC694."),ct(We,async s=>{let a=await Promise.all(i.map(p=>s.get(Fl(p)))),c=new Map(a.map(p=>[p.id,p.data()])),l=0;for(let[p,I,T,A,x,q,H,F,J,L,M,O]of r)l+=km(c.get(p),{kind:I,date:T,title:A,subject:x,attempt:q,school:H,year:F,score:J,maximum:L,percentile:M,population:O,origin:"\uC131\uC801\uD45C"});for(let p of a)s.set(p.ref,c.get(p.id));return{saved:l,total:r.length}})}async function Dm(n,e){if(n==="students")return[...mt.values()].sort((i,s)=>i.name.localeCompare(s.name,"ko"));if(n==="student"&&!e.action){let i=(await ln(Fl(e.id))).data();return le(i,"\uD559\uC0DD \uC18C\uC18D\uC744 \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694."),mt.set(e.id,i),i}if(n==="import")return qI(e.csv);if(n==="intake"){let i=$n(e.branch),s="S"+(await kt(e.request)).slice(0,12).toUpperCase(),a=rs(e.name);le(a&&a.length<=50,"\uC774\uB984\uC744 \uD655\uC778\uD558\uC138\uC694.");let c=He(i,"students",s),l={id:s,branch:i,name:a,created:fn(),track:e.track,target:e.target,intake:e.note,classroom:"",status:"\uC0C1\uB2F4",pin:Lr(6),attendance:[],grades:[],reports:[],applications:[],events:[]};Ct(l,"\uC2E0\uADDC\uC0C1\uB2F4",e.note||"\uC811\uC218");let p=await ct(We,async I=>{let T=await I.get(c);return T.exists()?T.data():(I.set(c,l),l)});return mt.set(s,p),{id:s}}let t=Fl(e.student),r=await ct(We,async i=>{let s=(await i.get(t)).data();le(s,"\uD559\uC0DD \uC18C\uC18D\uC774 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4.");let a=s.branch;if(n==="grade")km(s,e);else if(n==="application"){let c={...e,year:Number(e.year)},l=s.applications.find(p=>["school","campus","department","track","field","year"].every(I=>p[I]===c[I]));le((l?.revision||0)===c.revision,"\uB2E4\uB978 PC\uC5D0\uC11C \uC6D0\uC11C \uC815\uBCF4\uB97C \uBCC0\uACBD\uD588\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694."),delete c.report,Object.assign(c,{revision:c.revision+1,band:l?.band||"\uC9C1\uC811 \uB4F1\uB85D"}),l?Object.assign(l,c):s.applications.unshift(c),Ct(s,"\uC9C0\uC6D0",c.school+" "+c.department+" \xB7 "+c.state)}else if(e.action==="attendance"){let c=rs(e.lesson);le(s.status==="\uB4F1\uB85D"&&c&&e.date&&["\uCD9C\uC11D","\uC9C0\uAC01","\uACB0\uC11D","\uBCF4\uAC15"].includes(e.state),"\uC218\uC5C5\uACFC \uCD9C\uACB0\uC744 \uD655\uC778\uD558\uC138\uC694.");let l=s.attendance.find(p=>p.date===e.date&&p.lesson===c&&p.branch===a);l?l.state=e.state:s.attendance.unshift({date:e.date,lesson:c,branch:a,state:e.state}),Ct(s,"\uCD9C\uACB0",e.date+" "+c+" "+e.state)}else if(e.action==="note")Ct(s,"\uC0C1\uB2F4",e.note);else if(e.action==="enroll"||e.action==="transfer"){let c=e.action==="transfer",l=rs(e.classroom);if(le(c||l&&l.length<=60,"\uC218\uAC15\uBC18\uC744 60\uC790 \uC774\uB0B4\uB85C \uC785\uB825\uD558\uC138\uC694."),s.classroom&&(s.classroom!==l||c)){let p=await i.get(He(a,"lessons",await kt(s.classroom+"|"+pn())));le(!p.data()?.opened,"\uC9C4\uD589 \uC911\uC778 \uC218\uC5C5\uC744 \uB9C8\uAC10\uD55C \uB4A4 \uBC18\uC744 \uBCC0\uACBD\uD558\uC138\uC694.")}if(c){le(Ne.branch==="\uBCF8\uBD80"&&$n(e.branch)!==a,"\uBCF8\uBD80\uC5D0\uC11C \uB2E4\uB978 \uBD84\uC6D0\uC73C\uB85C \uC774\uAD00\uD574 \uC8FC\uC138\uC694.");let p=He(e.branch,"students",s.id);le(!(await i.get(p)).exists(),"\uC774\uAD00\uD560 \uD559\uC0DD\uBC88\uD638\uB97C \uD655\uC778\uD558\uC138\uC694."),Ct(s,"\uBD84\uC6D0 \uC774\uAD00",e.branch+" \xB7 "+e.note),s.branch=e.branch,s.pin=Lr(6),i.delete(t)}s.classroom=l,s.status=l?"\uB4F1\uB85D":"\uC0C1\uB2F4",Ct(s,"\uC218\uAC15\uBC18",l||"\uBBF8\uBC30\uC815")}else throw Error("\uC694\uCCAD\uC744 \uD655\uC778\uD558\uC138\uC694.");return i.set(He(s.branch,"students",s.id),s),s});mt.set(r.id,r)}var Qo=new Map;async function Ul(n){let e=await fetch("https://jjsjb88-alt.github.io/transfer-rates-dashboard/"+n);if(!e.ok)throw Error("\uACBD\uC7C1\uB960 \uC790\uB8CC \uC694\uCCAD \uC2E4\uD328");return e.text()}async function jI(n){if(n==="data.js"){let i=await Ul(n);return JSON.parse(i.slice(i.indexOf("=")+1).trim().replace(/;$/,""))}let t=[...(await Ul("")).matchAll(/<script src="(data-2027[\w-]*\.js(?:\?[\w=-]+)?)"/g)].map(i=>i[1]);if(t[0]?.split("?")[0]!==n)throw Error("\uBAA8\uC9D1\uD45C \uD655\uC778 \uD544\uC694");let r={schools:{},records:[]};for(let i of await Promise.all(t.map(Ul))){let s=i.indexOf('{"schools":'),{schools:a,records:c}=JSON.parse(i.slice(s,i.indexOf("};",s)+1));if(!c.length||c.some(l=>!a[l.school]))throw Error("\uBAA8\uC9D1\uB2E8\uC704 \uBD88\uC77C\uCE58");r.records=r.records.filter(l=>!a[l.school]).concat(c),Object.assign(r.schools,a)}return r}async function zI({year:n,q:e,track:t,directory:r}){let i=n==="2027"?"data-2027.js":"data.js";Qo.has(i)||Qo.set(i,jI(i).catch(()=>{throw Qo.delete(i),Error("\uACBD\uC7C1\uB960 \uC790\uB8CC\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.")}));let s=await Qo.get(i);if(n==="2027"&&!e&&r){let l=[...new Set(s.records.filter(p=>p.track===(t==="\uC77C\uBC18"?"general":"bachelor")).map(p=>p.school))];return{schools:l,totals:Object.fromEntries(l.map(p=>[p,s.schools[p]?.totals]))}}let a=e.replaceAll("\uB300\uD559\uAD50","\uB300").replaceAll("\uC2DD\uC601","\uC2DD\uD488\uC601\uC591").trim().split(/\s+/),c=[];for(let l of s.records){if(l.track!==(t==="\uC77C\uBC18"?"general":"bachelor"))continue;let p=admissionLabels.describe(l.school,l.major,n,t),I=[l.school,l.major,l.division,l.field,p.name,...p.tags].join(" ");if(!a.every(L=>I.includes(L)))continue;let T=n==="2027",A=T?s.schools[l.school]:null,x=T?[l.seats,l.apps,l.rate]:l["y"+n.slice(2)];if(!x)continue;let[q,H,F]=x,J=n==="2026"?s.notices?.[l.notice]:null;c.push({school:l.school,major:l.major,seats:q,apps:H,rate:F,asof:A?.asOf||"",guide:A?.guide||J?.source||"",note:T?l.note||A?.note:J?.text})}return{year:n,track:t,total:c.length,rows:c.slice(0,100)}}async function GI(n){let e=["\uC785\uC2DC\uC815\uBCF4","\uAE30\uCD9C\uBD84\uC11D","\uBB38\uC81C\xB7\uD574\uC124","\uC218\uC5C5\uC790\uB8CC","\uBAA8\uC758\uACE0\uC0AC","\uBC30\uCE58\uC0C1\uB2F4","\uBD84\uC6D0\uC6B4\uC601"],t=ki(We,"academyLibrary");if(n.title){le(!n.bytes&&/^https:\/\//i.test(n.url),"\uD30C\uC77C\uC740 \uC0AC\uB0B4 \uB4DC\uB77C\uC774\uBE0C\uC5D0 \uC62C\uB9AC\uACE0 https \uB9C1\uD06C\uB97C \uB4F1\uB85D\uD558\uC138\uC694.");let r=Di(t,await kt(n.url));return ct(We,async i=>(await i.get(r)).exists()?{saved:!1}:(i.set(r,{title:n.title,year:n.year,category:n.category,url:n.url,branch:Ne.branch}),{saved:!0}))}return{groups:e,tools:[],rows:(await Sp(t)).docs.map(r=>r.data()).filter(r=>/^https:\/\//.test(r.url))}}async function $I(n,e,t){let[r,i]=n.replace(/^\/api\//,"").split("?"),s=e??Object.fromEntries(new URLSearchParams(i));if(r==="session")return mm();if(r==="login")return pm(s);if(r==="logout")return es();if(r==="join"||r.startsWith("student/"))return Rm(r,e,t);if(le(Ne,"\uBA3C\uC800 \uB85C\uADF8\uC778\uD558\uC138\uC694."),r==="diary"){let a=await fetch("./diary.enc",{cache:"no-cache"});if(!a.ok)throw Error("\uC77C\uC815 \uC790\uB8CC\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.");return Xu(await a.text(),Ne.dailyKey)}return r==="daily-settings"?{key:Ne.dailyKey}:r.startsWith("class/")?Sm(r.slice(6),s):r==="materials"?s.tools?{tools:[]}:GI(s):r==="admissions"?zI(s):Dm(r,s)}window.Academy={api:$I,qr:bm,generator:n=>gm(n||new URLSearchParams({branch:Ne.branch==="\uBCF8\uBD80"?Vr[0]:Ne.branch}))};window.addEventListener("pageshow",n=>{n.persisted&&location.reload()});})();
