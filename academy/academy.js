(()=>{var py=Object.create;var nf=Object.defineProperty;var my=Object.getOwnPropertyDescriptor;var gy=Object.getOwnPropertyNames;var _y=Object.getPrototypeOf,yy=Object.prototype.hasOwnProperty;var rf=(n,e)=>()=>(e||n((e={exports:{}}).exports,e),e.exports);var wy=(n,e,t,r)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of gy(e))!yy.call(n,i)&&i!==t&&nf(n,i,{get:()=>e[i],enumerable:!(r=my(e,i))||r.enumerable});return n};var sf=(n,e,t)=>(t=n!=null?py(_y(n)):{},wy(e||!n||!n.__esModule?nf(t,"default",{value:n,enumerable:!0}):t,n));var o_=rf((i_,s_)=>{var r_=(function(){var n=function(N,L){var D=236,x=17,v=N,p=t[L],d=null,f=0,y=null,w=[],b={},E=function(U,O){f=v*4+17,d=(function(P){for(var F=new Array(P),M=0;M<P;M+=1){F[M]=new Array(P);for(var z=0;z<P;z+=1)F[M][z]=null}return F})(f),$(0,0),$(f-7,0),$(0,f-7),X(),ae(),re(U,O),v>=7&&Ie(U),y==null&&(y=Ve(v,p,w)),ue(y,O)},$=function(U,O){for(var P=-1;P<=7;P+=1)if(!(U+P<=-1||f<=U+P))for(var F=-1;F<=7;F+=1)O+F<=-1||f<=O+F||(0<=P&&P<=6&&(F==0||F==6)||0<=F&&F<=6&&(P==0||P==6)||2<=P&&P<=4&&2<=F&&F<=4?d[U+P][O+F]=!0:d[U+P][O+F]=!1)},K=function(){for(var U=0,O=0,P=0;P<8;P+=1){E(!0,P);var F=i.getLostPoint(b);(P==0||U>F)&&(U=F,O=P)}return O},ae=function(){for(var U=8;U<f-8;U+=1)d[U][6]==null&&(d[U][6]=U%2==0);for(var O=8;O<f-8;O+=1)d[6][O]==null&&(d[6][O]=O%2==0)},X=function(){for(var U=i.getPatternPosition(v),O=0;O<U.length;O+=1)for(var P=0;P<U.length;P+=1){var F=U[O],M=U[P];if(d[F][M]==null)for(var z=-2;z<=2;z+=1)for(var J=-2;J<=2;J+=1)z==-2||z==2||J==-2||J==2||z==0&&J==0?d[F+z][M+J]=!0:d[F+z][M+J]=!1}},Ie=function(U){for(var O=i.getBCHTypeNumber(v),P=0;P<18;P+=1){var F=!U&&(O>>P&1)==1;d[Math.floor(P/3)][P%3+f-8-3]=F}for(var P=0;P<18;P+=1){var F=!U&&(O>>P&1)==1;d[P%3+f-8-3][Math.floor(P/3)]=F}},re=function(U,O){for(var P=p<<3|O,F=i.getBCHTypeInfo(P),M=0;M<15;M+=1){var z=!U&&(F>>M&1)==1;M<6?d[M][8]=z:M<8?d[M+1][8]=z:d[f-15+M][8]=z}for(var M=0;M<15;M+=1){var z=!U&&(F>>M&1)==1;M<8?d[8][f-M-1]=z:M<9?d[8][15-M-1+1]=z:d[8][15-M-1]=z}d[f-8][8]=!U},ue=function(U,O){for(var P=-1,F=f-1,M=7,z=0,J=i.getMaskFunction(O),H=f-1;H>0;H-=2)for(H==6&&(H-=1);;){for(var ne=0;ne<2;ne+=1)if(d[F][H-ne]==null){var te=!1;z<U.length&&(te=(U[z]>>>M&1)==1);var ee=J(F,H-ne);ee&&(te=!te),d[F][H-ne]=te,M-=1,M==-1&&(z+=1,M=7)}if(F+=P,F<0||f<=F){F-=P,P=-P;break}}},Z=function(U,O){for(var P=0,F=0,M=0,z=new Array(O.length),J=new Array(O.length),H=0;H<O.length;H+=1){var ne=O[H].dataCount,te=O[H].totalCount-ne;F=Math.max(F,ne),M=Math.max(M,te),z[H]=new Array(ne);for(var ee=0;ee<z[H].length;ee+=1)z[H][ee]=255&U.getBuffer()[ee+P];P+=ne;var he=i.getErrorCorrectPolynomial(te),fe=a(z[H],he.getLength()-1),Ce=fe.mod(he);J[H]=new Array(he.getLength()-1);for(var ee=0;ee<J[H].length;ee+=1){var ht=ee+Ce.getLength()-J[H].length;J[H][ee]=ht>=0?Ce.getAt(ht):0}}for(var Ae=0,ee=0;ee<O.length;ee+=1)Ae+=O[ee].totalCount;for(var xe=new Array(Ae),De=0,ee=0;ee<F;ee+=1)for(var H=0;H<O.length;H+=1)ee<z[H].length&&(xe[De]=z[H][ee],De+=1);for(var ee=0;ee<M;ee+=1)for(var H=0;H<O.length;H+=1)ee<J[H].length&&(xe[De]=J[H][ee],De+=1);return xe},Ve=function(U,O,P){for(var F=c.getRSBlocks(U,O),M=u(),z=0;z<P.length;z+=1){var J=P[z];M.put(J.getMode(),4),M.put(J.getLength(),i.getLengthInBits(J.getMode(),U)),J.write(M)}for(var H=0,z=0;z<F.length;z+=1)H+=F[z].dataCount;if(M.getLengthInBits()>H*8)throw"code length overflow. ("+M.getLengthInBits()+">"+H*8+")";for(M.getLengthInBits()+4<=H*8&&M.put(0,4);M.getLengthInBits()%8!=0;)M.putBit(!1);for(;!(M.getLengthInBits()>=H*8||(M.put(D,8),M.getLengthInBits()>=H*8));)M.put(x,8);return Z(M,F)};b.addData=function(U,O){O=O||"Byte";var P=null;switch(O){case"Numeric":P=h(U);break;case"Alphanumeric":P=g(U);break;case"Byte":P=_(U);break;case"Kanji":P=T(U);break;default:throw"mode:"+O}w.push(P),y=null},b.isDark=function(U,O){if(U<0||f<=U||O<0||f<=O)throw U+","+O;return d[U][O]},b.getModuleCount=function(){return f},b.make=function(){if(v<1){for(var U=1;U<40;U++){for(var O=c.getRSBlocks(U,p),P=u(),F=0;F<w.length;F++){var M=w[F];P.put(M.getMode(),4),P.put(M.getLength(),i.getLengthInBits(M.getMode(),U)),M.write(P)}for(var z=0,F=0;F<O.length;F++)z+=O[F].dataCount;if(P.getLengthInBits()<=z*8)break}v=U}E(!1,K())},b.createTableTag=function(U,O){U=U||2,O=typeof O>"u"?U*4:O;var P="";P+='<table style="',P+=" border-width: 0px; border-style: none;",P+=" border-collapse: collapse;",P+=" padding: 0px; margin: "+O+"px;",P+='">',P+="<tbody>";for(var F=0;F<b.getModuleCount();F+=1){P+="<tr>";for(var M=0;M<b.getModuleCount();M+=1)P+='<td style="',P+=" border-width: 0px; border-style: none;",P+=" border-collapse: collapse;",P+=" padding: 0px; margin: 0px;",P+=" width: "+U+"px;",P+=" height: "+U+"px;",P+=" background-color: ",P+=b.isDark(F,M)?"#000000":"#ffffff",P+=";",P+='"/>';P+="</tr>"}return P+="</tbody>",P+="</table>",P},b.createSvgTag=function(U,O,P,F){var M={};typeof arguments[0]=="object"&&(M=arguments[0],U=M.cellSize,O=M.margin,P=M.alt,F=M.title),U=U||2,O=typeof O>"u"?U*4:O,P=typeof P=="string"?{text:P}:P||{},P.text=P.text||null,P.id=P.text?P.id||"qrcode-description":null,F=typeof F=="string"?{text:F}:F||{},F.text=F.text||null,F.id=F.text?F.id||"qrcode-title":null;var z=b.getModuleCount()*U+O*2,J,H,ne,te,ee="",he;for(he="l"+U+",0 0,"+U+" -"+U+",0 0,-"+U+"z ",ee+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',ee+=M.scalable?"":' width="'+z+'px" height="'+z+'px"',ee+=' viewBox="0 0 '+z+" "+z+'" ',ee+=' preserveAspectRatio="xMinYMin meet"',ee+=F.text||P.text?' role="img" aria-labelledby="'+be([F.id,P.id].join(" ").trim())+'"':"",ee+=">",ee+=F.text?'<title id="'+be(F.id)+'">'+be(F.text)+"</title>":"",ee+=P.text?'<description id="'+be(P.id)+'">'+be(P.text)+"</description>":"",ee+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',ee+='<path d="',ne=0;ne<b.getModuleCount();ne+=1)for(te=ne*U+O,J=0;J<b.getModuleCount();J+=1)b.isDark(ne,J)&&(H=J*U+O,ee+="M"+H+","+te+he);return ee+='" stroke="transparent" fill="black"/>',ee+="</svg>",ee},b.createDataURL=function(U,O){U=U||2,O=typeof O>"u"?U*4:O;var P=b.getModuleCount()*U+O*2,F=O,M=P-O;return q(P,P,function(z,J){if(F<=z&&z<M&&F<=J&&J<M){var H=Math.floor((z-F)/U),ne=Math.floor((J-F)/U);return b.isDark(ne,H)?0:1}else return 1})},b.createImgTag=function(U,O,P){U=U||2,O=typeof O>"u"?U*4:O;var F=b.getModuleCount()*U+O*2,M="";return M+="<img",M+=' src="',M+=b.createDataURL(U,O),M+='"',M+=' width="',M+=F,M+='"',M+=' height="',M+=F,M+='"',P&&(M+=' alt="',M+=be(P),M+='"'),M+="/>",M};var be=function(U){for(var O="",P=0;P<U.length;P+=1){var F=U.charAt(P);switch(F){case"<":O+="&lt;";break;case">":O+="&gt;";break;case"&":O+="&amp;";break;case'"':O+="&quot;";break;default:O+=F;break}}return O},Me=function(U){var O=1;U=typeof U>"u"?O*2:U;var P=b.getModuleCount()*O+U*2,F=U,M=P-U,z,J,H,ne,te,ee={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},he={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},fe="";for(z=0;z<P;z+=2){for(H=Math.floor((z-F)/O),ne=Math.floor((z+1-F)/O),J=0;J<P;J+=1)te="\u2588",F<=J&&J<M&&F<=z&&z<M&&b.isDark(H,Math.floor((J-F)/O))&&(te=" "),F<=J&&J<M&&F<=z+1&&z+1<M&&b.isDark(ne,Math.floor((J-F)/O))?te+=" ":te+="\u2588",fe+=U<1&&z+1>=M?he[te]:ee[te];fe+=`
`}return P%2&&U>0?fe.substring(0,fe.length-P-1)+Array(P+1).join("\u2580"):fe.substring(0,fe.length-1)};return b.createASCII=function(U,O){if(U=U||1,U<2)return Me(O);U-=1,O=typeof O>"u"?U*2:O;var P=b.getModuleCount()*U+O*2,F=O,M=P-O,z,J,H,ne,te=Array(U+1).join("\u2588\u2588"),ee=Array(U+1).join("  "),he="",fe="";for(z=0;z<P;z+=1){for(H=Math.floor((z-F)/U),fe="",J=0;J<P;J+=1)ne=1,F<=J&&J<M&&F<=z&&z<M&&b.isDark(H,Math.floor((J-F)/U))&&(ne=0),fe+=ne?te:ee;for(H=0;H<U;H+=1)he+=fe+`
`}return he.substring(0,he.length-1)},b.renderTo2dContext=function(U,O){O=O||2;for(var P=b.getModuleCount(),F=0;F<P;F++)for(var M=0;M<P;M++)U.fillStyle=b.isDark(F,M)?"black":"white",U.fillRect(F*O,M*O,O,O)},b};n.stringToBytesFuncs={default:function(N){for(var L=[],D=0;D<N.length;D+=1){var x=N.charCodeAt(D);L.push(x&255)}return L}},n.stringToBytes=n.stringToBytesFuncs.default,n.createStringToBytes=function(N,L){var D=(function(){for(var v=C(N),p=function(){var ae=v.read();if(ae==-1)throw"eof";return ae},d=0,f={};;){var y=v.read();if(y==-1)break;var w=p(),b=p(),E=p(),$=String.fromCharCode(y<<8|w),K=b<<8|E;f[$]=K,d+=1}if(d!=L)throw d+" != "+L;return f})(),x=63;return function(v){for(var p=[],d=0;d<v.length;d+=1){var f=v.charCodeAt(d);if(f<128)p.push(f);else{var y=D[v.charAt(d)];typeof y=="number"?(y&255)==y?p.push(y):(p.push(y>>>8),p.push(y&255)):p.push(x)}}return p}};var e={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},t={L:1,M:0,Q:3,H:2},r={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},i=(function(){var N=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],L=1335,D=7973,x=21522,v={},p=function(d){for(var f=0;d!=0;)f+=1,d>>>=1;return f};return v.getBCHTypeInfo=function(d){for(var f=d<<10;p(f)-p(L)>=0;)f^=L<<p(f)-p(L);return(d<<10|f)^x},v.getBCHTypeNumber=function(d){for(var f=d<<12;p(f)-p(D)>=0;)f^=D<<p(f)-p(D);return d<<12|f},v.getPatternPosition=function(d){return N[d-1]},v.getMaskFunction=function(d){switch(d){case r.PATTERN000:return function(f,y){return(f+y)%2==0};case r.PATTERN001:return function(f,y){return f%2==0};case r.PATTERN010:return function(f,y){return y%3==0};case r.PATTERN011:return function(f,y){return(f+y)%3==0};case r.PATTERN100:return function(f,y){return(Math.floor(f/2)+Math.floor(y/3))%2==0};case r.PATTERN101:return function(f,y){return f*y%2+f*y%3==0};case r.PATTERN110:return function(f,y){return(f*y%2+f*y%3)%2==0};case r.PATTERN111:return function(f,y){return(f*y%3+(f+y)%2)%2==0};default:throw"bad maskPattern:"+d}},v.getErrorCorrectPolynomial=function(d){for(var f=a([1],0),y=0;y<d;y+=1)f=f.multiply(a([1,s.gexp(y)],0));return f},v.getLengthInBits=function(d,f){if(1<=f&&f<10)switch(d){case e.MODE_NUMBER:return 10;case e.MODE_ALPHA_NUM:return 9;case e.MODE_8BIT_BYTE:return 8;case e.MODE_KANJI:return 8;default:throw"mode:"+d}else if(f<27)switch(d){case e.MODE_NUMBER:return 12;case e.MODE_ALPHA_NUM:return 11;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 10;default:throw"mode:"+d}else if(f<41)switch(d){case e.MODE_NUMBER:return 14;case e.MODE_ALPHA_NUM:return 13;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 12;default:throw"mode:"+d}else throw"type:"+f},v.getLostPoint=function(d){for(var f=d.getModuleCount(),y=0,w=0;w<f;w+=1)for(var b=0;b<f;b+=1){for(var E=0,$=d.isDark(w,b),K=-1;K<=1;K+=1)if(!(w+K<0||f<=w+K))for(var ae=-1;ae<=1;ae+=1)b+ae<0||f<=b+ae||K==0&&ae==0||$==d.isDark(w+K,b+ae)&&(E+=1);E>5&&(y+=3+E-5)}for(var w=0;w<f-1;w+=1)for(var b=0;b<f-1;b+=1){var X=0;d.isDark(w,b)&&(X+=1),d.isDark(w+1,b)&&(X+=1),d.isDark(w,b+1)&&(X+=1),d.isDark(w+1,b+1)&&(X+=1),(X==0||X==4)&&(y+=3)}for(var w=0;w<f;w+=1)for(var b=0;b<f-6;b+=1)d.isDark(w,b)&&!d.isDark(w,b+1)&&d.isDark(w,b+2)&&d.isDark(w,b+3)&&d.isDark(w,b+4)&&!d.isDark(w,b+5)&&d.isDark(w,b+6)&&(y+=40);for(var b=0;b<f;b+=1)for(var w=0;w<f-6;w+=1)d.isDark(w,b)&&!d.isDark(w+1,b)&&d.isDark(w+2,b)&&d.isDark(w+3,b)&&d.isDark(w+4,b)&&!d.isDark(w+5,b)&&d.isDark(w+6,b)&&(y+=40);for(var Ie=0,b=0;b<f;b+=1)for(var w=0;w<f;w+=1)d.isDark(w,b)&&(Ie+=1);var re=Math.abs(100*Ie/f/f-50)/5;return y+=re*10,y},v})(),s=(function(){for(var N=new Array(256),L=new Array(256),D=0;D<8;D+=1)N[D]=1<<D;for(var D=8;D<256;D+=1)N[D]=N[D-4]^N[D-5]^N[D-6]^N[D-8];for(var D=0;D<255;D+=1)L[N[D]]=D;var x={};return x.glog=function(v){if(v<1)throw"glog("+v+")";return L[v]},x.gexp=function(v){for(;v<0;)v+=255;for(;v>=256;)v-=255;return N[v]},x})();function a(N,L){if(typeof N.length>"u")throw N.length+"/"+L;var D=(function(){for(var v=0;v<N.length&&N[v]==0;)v+=1;for(var p=new Array(N.length-v+L),d=0;d<N.length-v;d+=1)p[d]=N[d+v];return p})(),x={};return x.getAt=function(v){return D[v]},x.getLength=function(){return D.length},x.multiply=function(v){for(var p=new Array(x.getLength()+v.getLength()-1),d=0;d<x.getLength();d+=1)for(var f=0;f<v.getLength();f+=1)p[d+f]^=s.gexp(s.glog(x.getAt(d))+s.glog(v.getAt(f)));return a(p,0)},x.mod=function(v){if(x.getLength()-v.getLength()<0)return x;for(var p=s.glog(x.getAt(0))-s.glog(v.getAt(0)),d=new Array(x.getLength()),f=0;f<x.getLength();f+=1)d[f]=x.getAt(f);for(var f=0;f<v.getLength();f+=1)d[f]^=s.gexp(s.glog(v.getAt(f))+p);return a(d,0).mod(v)},x}var c=(function(){var N=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],L=function(v,p){var d={};return d.totalCount=v,d.dataCount=p,d},D={},x=function(v,p){switch(p){case t.L:return N[(v-1)*4+0];case t.M:return N[(v-1)*4+1];case t.Q:return N[(v-1)*4+2];case t.H:return N[(v-1)*4+3];default:return}};return D.getRSBlocks=function(v,p){var d=x(v,p);if(typeof d>"u")throw"bad rs block @ typeNumber:"+v+"/errorCorrectionLevel:"+p;for(var f=d.length/3,y=[],w=0;w<f;w+=1)for(var b=d[w*3+0],E=d[w*3+1],$=d[w*3+2],K=0;K<b;K+=1)y.push(L(E,$));return y},D})(),u=function(){var N=[],L=0,D={};return D.getBuffer=function(){return N},D.getAt=function(x){var v=Math.floor(x/8);return(N[v]>>>7-x%8&1)==1},D.put=function(x,v){for(var p=0;p<v;p+=1)D.putBit((x>>>v-p-1&1)==1)},D.getLengthInBits=function(){return L},D.putBit=function(x){var v=Math.floor(L/8);N.length<=v&&N.push(0),x&&(N[v]|=128>>>L%8),L+=1},D},h=function(N){var L=e.MODE_NUMBER,D=N,x={};x.getMode=function(){return L},x.getLength=function(d){return D.length},x.write=function(d){for(var f=D,y=0;y+2<f.length;)d.put(v(f.substring(y,y+3)),10),y+=3;y<f.length&&(f.length-y==1?d.put(v(f.substring(y,y+1)),4):f.length-y==2&&d.put(v(f.substring(y,y+2)),7))};var v=function(d){for(var f=0,y=0;y<d.length;y+=1)f=f*10+p(d.charAt(y));return f},p=function(d){if("0"<=d&&d<="9")return d.charCodeAt(0)-48;throw"illegal char :"+d};return x},g=function(N){var L=e.MODE_ALPHA_NUM,D=N,x={};x.getMode=function(){return L},x.getLength=function(p){return D.length},x.write=function(p){for(var d=D,f=0;f+1<d.length;)p.put(v(d.charAt(f))*45+v(d.charAt(f+1)),11),f+=2;f<d.length&&p.put(v(d.charAt(f)),6)};var v=function(p){if("0"<=p&&p<="9")return p.charCodeAt(0)-48;if("A"<=p&&p<="Z")return p.charCodeAt(0)-65+10;switch(p){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+p}};return x},_=function(N){var L=e.MODE_8BIT_BYTE,D=N,x=n.stringToBytes(N),v={};return v.getMode=function(){return L},v.getLength=function(p){return x.length},v.write=function(p){for(var d=0;d<x.length;d+=1)p.put(x[d],8)},v},T=function(N){var L=e.MODE_KANJI,D=N,x=n.stringToBytesFuncs.SJIS;if(!x)throw"sjis not supported.";(function(d,f){var y=x(d);if(y.length!=2||(y[0]<<8|y[1])!=f)throw"sjis not supported."})("\u53CB",38726);var v=x(N),p={};return p.getMode=function(){return L},p.getLength=function(d){return~~(v.length/2)},p.write=function(d){for(var f=v,y=0;y+1<f.length;){var w=(255&f[y])<<8|255&f[y+1];if(33088<=w&&w<=40956)w-=33088;else if(57408<=w&&w<=60351)w-=49472;else throw"illegal char at "+(y+1)+"/"+w;w=(w>>>8&255)*192+(w&255),d.put(w,13),y+=2}if(y<f.length)throw"illegal char at "+(y+1)},p},A=function(){var N=[],L={};return L.writeByte=function(D){N.push(D&255)},L.writeShort=function(D){L.writeByte(D),L.writeByte(D>>>8)},L.writeBytes=function(D,x,v){x=x||0,v=v||D.length;for(var p=0;p<v;p+=1)L.writeByte(D[p+x])},L.writeString=function(D){for(var x=0;x<D.length;x+=1)L.writeByte(D.charCodeAt(x))},L.toByteArray=function(){return N},L.toString=function(){var D="";D+="[";for(var x=0;x<N.length;x+=1)x>0&&(D+=","),D+=N[x];return D+="]",D},L},S=function(){var N=0,L=0,D=0,x="",v={},p=function(f){x+=String.fromCharCode(d(f&63))},d=function(f){if(!(f<0)){if(f<26)return 65+f;if(f<52)return 97+(f-26);if(f<62)return 48+(f-52);if(f==62)return 43;if(f==63)return 47}throw"n:"+f};return v.writeByte=function(f){for(N=N<<8|f&255,L+=8,D+=1;L>=6;)p(N>>>L-6),L-=6},v.flush=function(){if(L>0&&(p(N<<6-L),N=0,L=0),D%3!=0)for(var f=3-D%3,y=0;y<f;y+=1)x+="="},v.toString=function(){return x},v},C=function(N){var L=N,D=0,x=0,v=0,p={};p.read=function(){for(;v<8;){if(D>=L.length){if(v==0)return-1;throw"unexpected end of file./"+v}var f=L.charAt(D);if(D+=1,f=="=")return v=0,-1;if(f.match(/^\s$/))continue;x=x<<6|d(f.charCodeAt(0)),v+=6}var y=x>>>v-8&255;return v-=8,y};var d=function(f){if(65<=f&&f<=90)return f-65;if(97<=f&&f<=122)return f-97+26;if(48<=f&&f<=57)return f-48+52;if(f==43)return 62;if(f==47)return 63;throw"c:"+f};return p},k=function(N,L){var D=N,x=L,v=new Array(N*L),p={};p.setPixel=function(w,b,E){v[b*D+w]=E},p.write=function(w){w.writeString("GIF87a"),w.writeShort(D),w.writeShort(x),w.writeByte(128),w.writeByte(0),w.writeByte(0),w.writeByte(0),w.writeByte(0),w.writeByte(0),w.writeByte(255),w.writeByte(255),w.writeByte(255),w.writeString(","),w.writeShort(0),w.writeShort(0),w.writeShort(D),w.writeShort(x),w.writeByte(0);var b=2,E=f(b);w.writeByte(b);for(var $=0;E.length-$>255;)w.writeByte(255),w.writeBytes(E,$,255),$+=255;w.writeByte(E.length-$),w.writeBytes(E,$,E.length-$),w.writeByte(0),w.writeString(";")};var d=function(w){var b=w,E=0,$=0,K={};return K.write=function(ae,X){if(ae>>>X)throw"length over";for(;E+X>=8;)b.writeByte(255&(ae<<E|$)),X-=8-E,ae>>>=8-E,$=0,E=0;$=ae<<E|$,E=E+X},K.flush=function(){E>0&&b.writeByte($)},K},f=function(w){for(var b=1<<w,E=(1<<w)+1,$=w+1,K=y(),ae=0;ae<b;ae+=1)K.add(String.fromCharCode(ae));K.add(String.fromCharCode(b)),K.add(String.fromCharCode(E));var X=A(),Ie=d(X);Ie.write(b,$);var re=0,ue=String.fromCharCode(v[re]);for(re+=1;re<v.length;){var Z=String.fromCharCode(v[re]);re+=1,K.contains(ue+Z)?ue=ue+Z:(Ie.write(K.indexOf(ue),$),K.size()<4095&&(K.size()==1<<$&&($+=1),K.add(ue+Z)),ue=Z)}return Ie.write(K.indexOf(ue),$),Ie.write(E,$),Ie.flush(),X.toByteArray()},y=function(){var w={},b=0,E={};return E.add=function($){if(E.contains($))throw"dup key:"+$;w[$]=b,b+=1},E.size=function(){return b},E.indexOf=function($){return w[$]},E.contains=function($){return typeof w[$]<"u"},E};return p},q=function(N,L,D){for(var x=k(N,L),v=0;v<L;v+=1)for(var p=0;p<N;p+=1)x.setPixel(p,v,D(p,v));var d=A();x.write(d);for(var f=S(),y=d.toByteArray(),w=0;w<y.length;w+=1)f.writeByte(y[w]);return f.flush(),"data:image/gif;base64,"+f};return n})();(function(){r_.stringToBytesFuncs["UTF-8"]=function(n){function e(t){for(var r=[],i=0;i<t.length;i++){var s=t.charCodeAt(i);s<128?r.push(s):s<2048?r.push(192|s>>6,128|s&63):s<55296||s>=57344?r.push(224|s>>12,128|s>>6&63,128|s&63):(i++,s=65536+((s&1023)<<10|t.charCodeAt(i)&1023),r.push(240|s>>18,128|s>>12&63,128|s>>6&63,128|s&63))}return r}return e(n)}})();(function(n){typeof define=="function"&&define.amd?define([],n):typeof i_=="object"&&(s_.exports=n())})(function(){return r_})});var N_=rf((td,nd)=>{/* @license
Papa Parse
v5.5.3
https://github.com/mholt/PapaParse
License: MIT
*/((n,e)=>{typeof define=="function"&&define.amd?define([],e):typeof nd=="object"&&typeof td<"u"?nd.exports=e():n.Papa=e()})(td,function n(){var e=typeof self<"u"?self:typeof window<"u"?window:e!==void 0?e:{},t,r=!e.document&&!!e.postMessage,i=e.IS_PAPA_WORKER||!1,s={},a=0,c={};function u(v){this._handle=null,this._finished=!1,this._completed=!1,this._halted=!1,this._input=null,this._baseIndex=0,this._partialLine="",this._rowCount=0,this._start=0,this._nextChunk=null,this.isFirstChunk=!0,this._completeResults={data:[],errors:[],meta:{}},function(p){var d=L(p);d.chunkSize=parseInt(d.chunkSize),p.step||p.chunk||(d.chunkSize=null),this._handle=new A(d),(this._handle.streamer=this)._config=d}.call(this,v),this.parseChunk=function(p,d){var f=parseInt(this._config.skipFirstNLines)||0;if(this.isFirstChunk&&0<f){let w=this._config.newline;w||(y=this._config.quoteChar||'"',w=this._handle.guessLineEndings(p,y)),p=[...p.split(w).slice(f)].join(w)}this.isFirstChunk&&x(this._config.beforeFirstChunk)&&(y=this._config.beforeFirstChunk(p))!==void 0&&(p=y),this.isFirstChunk=!1,this._halted=!1;var f=this._partialLine+p,y=(this._partialLine="",this._handle.parse(f,this._baseIndex,!this._finished));if(!this._handle.paused()&&!this._handle.aborted()){if(p=y.meta.cursor,f=(this._finished||(this._partialLine=f.substring(p-this._baseIndex),this._baseIndex=p),y&&y.data&&(this._rowCount+=y.data.length),this._finished||this._config.preview&&this._rowCount>=this._config.preview),i)e.postMessage({results:y,workerId:c.WORKER_ID,finished:f});else if(x(this._config.chunk)&&!d){if(this._config.chunk(y,this._handle),this._handle.paused()||this._handle.aborted())return void(this._halted=!0);this._completeResults=y=void 0}return this._config.step||this._config.chunk||(this._completeResults.data=this._completeResults.data.concat(y.data),this._completeResults.errors=this._completeResults.errors.concat(y.errors),this._completeResults.meta=y.meta),this._completed||!f||!x(this._config.complete)||y&&y.meta.aborted||(this._config.complete(this._completeResults,this._input),this._completed=!0),f||y&&y.meta.paused||this._nextChunk(),y}this._halted=!0},this._sendError=function(p){x(this._config.error)?this._config.error(p):i&&this._config.error&&e.postMessage({workerId:c.WORKER_ID,error:p,finished:!1})}}function h(v){var p;(v=v||{}).chunkSize||(v.chunkSize=c.RemoteChunkSize),u.call(this,v),this._nextChunk=r?function(){this._readChunk(),this._chunkLoaded()}:function(){this._readChunk()},this.stream=function(d){this._input=d,this._nextChunk()},this._readChunk=function(){if(this._finished)this._chunkLoaded();else{if(p=new XMLHttpRequest,this._config.withCredentials&&(p.withCredentials=this._config.withCredentials),r||(p.onload=D(this._chunkLoaded,this),p.onerror=D(this._chunkError,this)),p.open(this._config.downloadRequestBody?"POST":"GET",this._input,!r),this._config.downloadRequestHeaders){var d,f=this._config.downloadRequestHeaders;for(d in f)p.setRequestHeader(d,f[d])}var y;this._config.chunkSize&&(y=this._start+this._config.chunkSize-1,p.setRequestHeader("Range","bytes="+this._start+"-"+y));try{p.send(this._config.downloadRequestBody)}catch(w){this._chunkError(w.message)}r&&p.status===0&&this._chunkError()}},this._chunkLoaded=function(){p.readyState===4&&(p.status<200||400<=p.status?this._chunkError():(this._start+=this._config.chunkSize||p.responseText.length,this._finished=!this._config.chunkSize||this._start>=(d=>(d=d.getResponseHeader("Content-Range"))!==null?parseInt(d.substring(d.lastIndexOf("/")+1)):-1)(p),this.parseChunk(p.responseText)))},this._chunkError=function(d){d=p.statusText||d,this._sendError(new Error(d))}}function g(v){(v=v||{}).chunkSize||(v.chunkSize=c.LocalChunkSize),u.call(this,v);var p,d,f=typeof FileReader<"u";this.stream=function(y){this._input=y,d=y.slice||y.webkitSlice||y.mozSlice,f?((p=new FileReader).onload=D(this._chunkLoaded,this),p.onerror=D(this._chunkError,this)):p=new FileReaderSync,this._nextChunk()},this._nextChunk=function(){this._finished||this._config.preview&&!(this._rowCount<this._config.preview)||this._readChunk()},this._readChunk=function(){var y=this._input,w=(this._config.chunkSize&&(w=Math.min(this._start+this._config.chunkSize,this._input.size),y=d.call(y,this._start,w)),p.readAsText(y,this._config.encoding));f||this._chunkLoaded({target:{result:w}})},this._chunkLoaded=function(y){this._start+=this._config.chunkSize,this._finished=!this._config.chunkSize||this._start>=this._input.size,this.parseChunk(y.target.result)},this._chunkError=function(){this._sendError(p.error)}}function _(v){var p;u.call(this,v=v||{}),this.stream=function(d){return p=d,this._nextChunk()},this._nextChunk=function(){var d,f;if(!this._finished)return d=this._config.chunkSize,p=d?(f=p.substring(0,d),p.substring(d)):(f=p,""),this._finished=!p,this.parseChunk(f)}}function T(v){u.call(this,v=v||{});var p=[],d=!0,f=!1;this.pause=function(){u.prototype.pause.apply(this,arguments),this._input.pause()},this.resume=function(){u.prototype.resume.apply(this,arguments),this._input.resume()},this.stream=function(y){this._input=y,this._input.on("data",this._streamData),this._input.on("end",this._streamEnd),this._input.on("error",this._streamError)},this._checkIsFinished=function(){f&&p.length===1&&(this._finished=!0)},this._nextChunk=function(){this._checkIsFinished(),p.length?this.parseChunk(p.shift()):d=!0},this._streamData=D(function(y){try{p.push(typeof y=="string"?y:y.toString(this._config.encoding)),d&&(d=!1,this._checkIsFinished(),this.parseChunk(p.shift()))}catch(w){this._streamError(w)}},this),this._streamError=D(function(y){this._streamCleanUp(),this._sendError(y)},this),this._streamEnd=D(function(){this._streamCleanUp(),f=!0,this._streamData("")},this),this._streamCleanUp=D(function(){this._input.removeListener("data",this._streamData),this._input.removeListener("end",this._streamEnd),this._input.removeListener("error",this._streamError)},this)}function A(v){var p,d,f,y,w=Math.pow(2,53),b=-w,E=/^\s*-?(\d+\.?|\.\d+|\d+\.\d+)([eE][-+]?\d+)?\s*$/,$=/^((\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d\.\d+([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z)))$/,K=this,ae=0,X=0,Ie=!1,re=!1,ue=[],Z={data:[],errors:[],meta:{}};function Ve(O){return v.skipEmptyLines==="greedy"?O.join("").trim()==="":O.length===1&&O[0].length===0}function be(){if(Z&&f&&(U("Delimiter","UndetectableDelimiter","Unable to auto-detect delimiting character; defaulted to '"+c.DefaultDelimiter+"'"),f=!1),v.skipEmptyLines&&(Z.data=Z.data.filter(function(z){return!Ve(z)})),Me()){let z=function(J,H){x(v.transformHeader)&&(J=v.transformHeader(J,H)),ue.push(J)};var M=z;if(Z)if(Array.isArray(Z.data[0])){for(var O=0;Me()&&O<Z.data.length;O++)Z.data[O].forEach(z);Z.data.splice(0,1)}else Z.data.forEach(z)}function P(z,J){for(var H=v.header?{}:[],ne=0;ne<z.length;ne++){var te=ne,ee=z[ne],ee=((he,fe)=>(Ce=>(v.dynamicTypingFunction&&v.dynamicTyping[Ce]===void 0&&(v.dynamicTyping[Ce]=v.dynamicTypingFunction(Ce)),(v.dynamicTyping[Ce]||v.dynamicTyping)===!0))(he)?fe==="true"||fe==="TRUE"||fe!=="false"&&fe!=="FALSE"&&((Ce=>{if(E.test(Ce)&&(Ce=parseFloat(Ce),b<Ce&&Ce<w))return 1})(fe)?parseFloat(fe):$.test(fe)?new Date(fe):fe===""?null:fe):fe)(te=v.header?ne>=ue.length?"__parsed_extra":ue[ne]:te,ee=v.transform?v.transform(ee,te):ee);te==="__parsed_extra"?(H[te]=H[te]||[],H[te].push(ee)):H[te]=ee}return v.header&&(ne>ue.length?U("FieldMismatch","TooManyFields","Too many fields: expected "+ue.length+" fields but parsed "+ne,X+J):ne<ue.length&&U("FieldMismatch","TooFewFields","Too few fields: expected "+ue.length+" fields but parsed "+ne,X+J)),H}var F;Z&&(v.header||v.dynamicTyping||v.transform)&&(F=1,!Z.data.length||Array.isArray(Z.data[0])?(Z.data=Z.data.map(P),F=Z.data.length):Z.data=P(Z.data,0),v.header&&Z.meta&&(Z.meta.fields=ue),X+=F)}function Me(){return v.header&&ue.length===0}function U(O,P,F,M){O={type:O,code:P,message:F},M!==void 0&&(O.row=M),Z.errors.push(O)}x(v.step)&&(y=v.step,v.step=function(O){Z=O,Me()?be():(be(),Z.data.length!==0&&(ae+=O.data.length,v.preview&&ae>v.preview?d.abort():(Z.data=Z.data[0],y(Z,K))))}),this.parse=function(O,P,F){var M=v.quoteChar||'"',M=(v.newline||(v.newline=this.guessLineEndings(O,M)),f=!1,v.delimiter?x(v.delimiter)&&(v.delimiter=v.delimiter(O),Z.meta.delimiter=v.delimiter):((M=((z,J,H,ne,te)=>{var ee,he,fe,Ce;te=te||[",","	","|",";",c.RECORD_SEP,c.UNIT_SEP];for(var ht=0;ht<te.length;ht++){for(var Ae,xe=te[ht],De=0,Tt=0,qe=0,nt=(fe=void 0,new C({comments:ne,delimiter:xe,newline:J,preview:10}).parse(z)),at=0;at<nt.data.length;at++)H&&Ve(nt.data[at])?qe++:(Ae=nt.data[at].length,Tt+=Ae,fe===void 0?fe=Ae:0<Ae&&(De+=Math.abs(Ae-fe),fe=Ae));0<nt.data.length&&(Tt/=nt.data.length-qe),(he===void 0||De<=he)&&(Ce===void 0||Ce<Tt)&&1.99<Tt&&(he=De,ee=xe,Ce=Tt)}return{successful:!!(v.delimiter=ee),bestDelimiter:ee}})(O,v.newline,v.skipEmptyLines,v.comments,v.delimitersToGuess)).successful?v.delimiter=M.bestDelimiter:(f=!0,v.delimiter=c.DefaultDelimiter),Z.meta.delimiter=v.delimiter),L(v));return v.preview&&v.header&&M.preview++,p=O,d=new C(M),Z=d.parse(p,P,F),be(),Ie?{meta:{paused:!0}}:Z||{meta:{paused:!1}}},this.paused=function(){return Ie},this.pause=function(){Ie=!0,d.abort(),p=x(v.chunk)?"":p.substring(d.getCharIndex())},this.resume=function(){K.streamer._halted?(Ie=!1,K.streamer.parseChunk(p,!0)):setTimeout(K.resume,3)},this.aborted=function(){return re},this.abort=function(){re=!0,d.abort(),Z.meta.aborted=!0,x(v.complete)&&v.complete(Z),p=""},this.guessLineEndings=function(z,M){z=z.substring(0,1048576);var M=new RegExp(S(M)+"([^]*?)"+S(M),"gm"),F=(z=z.replace(M,"")).split("\r"),M=z.split(`
`),z=1<M.length&&M[0].length<F[0].length;if(F.length===1||z)return`
`;for(var J=0,H=0;H<F.length;H++)F[H][0]===`
`&&J++;return J>=F.length/2?`\r
`:"\r"}}function S(v){return v.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function C(v){var p=(v=v||{}).delimiter,d=v.newline,f=v.comments,y=v.step,w=v.preview,b=v.fastMode,E=null,$=!1,K=v.quoteChar==null?'"':v.quoteChar,ae=K;if(v.escapeChar!==void 0&&(ae=v.escapeChar),(typeof p!="string"||-1<c.BAD_DELIMITERS.indexOf(p))&&(p=","),f===p)throw new Error("Comment character same as delimiter");f===!0?f="#":(typeof f!="string"||-1<c.BAD_DELIMITERS.indexOf(f))&&(f=!1),d!==`
`&&d!=="\r"&&d!==`\r
`&&(d=`
`);var X=0,Ie=!1;this.parse=function(re,ue,Z){if(typeof re!="string")throw new Error("Input must be a string");var Ve=re.length,be=p.length,Me=d.length,U=f.length,O=x(y),P=[],F=[],M=[],z=X=0;if(!re)return De();if(b||b!==!1&&re.indexOf(K)===-1){for(var J=re.split(d),H=0;H<J.length;H++){if(M=J[H],X+=M.length,H!==J.length-1)X+=d.length;else if(Z)return De();if(!f||M.substring(0,U)!==f){if(O){if(P=[],Ce(M.split(p)),Tt(),Ie)return De()}else Ce(M.split(p));if(w&&w<=H)return P=P.slice(0,w),De(!0)}}return De()}for(var ne=re.indexOf(p,X),te=re.indexOf(d,X),ee=new RegExp(S(ae)+S(K),"g"),he=re.indexOf(K,X);;)if(re[X]===K)for(he=X,X++;;){if((he=re.indexOf(K,he+1))===-1)return Z||F.push({type:"Quotes",code:"MissingQuotes",message:"Quoted field unterminated",row:P.length,index:X}),Ae();if(he===Ve-1)return Ae(re.substring(X,he).replace(ee,K));if(K===ae&&re[he+1]===ae)he++;else if(K===ae||he===0||re[he-1]!==ae){ne!==-1&&ne<he+1&&(ne=re.indexOf(p,he+1));var fe=ht((te=te!==-1&&te<he+1?re.indexOf(d,he+1):te)===-1?ne:Math.min(ne,te));if(re.substr(he+1+fe,be)===p){M.push(re.substring(X,he).replace(ee,K)),re[X=he+1+fe+be]!==K&&(he=re.indexOf(K,X)),ne=re.indexOf(p,X),te=re.indexOf(d,X);break}if(fe=ht(te),re.substring(he+1+fe,he+1+fe+Me)===d){if(M.push(re.substring(X,he).replace(ee,K)),xe(he+1+fe+Me),ne=re.indexOf(p,X),he=re.indexOf(K,X),O&&(Tt(),Ie))return De();if(w&&P.length>=w)return De(!0);break}F.push({type:"Quotes",code:"InvalidQuotes",message:"Trailing quote on quoted field is malformed",row:P.length,index:X}),he++}}else if(f&&M.length===0&&re.substring(X,X+U)===f){if(te===-1)return De();X=te+Me,te=re.indexOf(d,X),ne=re.indexOf(p,X)}else if(ne!==-1&&(ne<te||te===-1))M.push(re.substring(X,ne)),X=ne+be,ne=re.indexOf(p,X);else{if(te===-1)break;if(M.push(re.substring(X,te)),xe(te+Me),O&&(Tt(),Ie))return De();if(w&&P.length>=w)return De(!0)}return Ae();function Ce(qe){P.push(qe),z=X}function ht(qe){var nt=0;return nt=qe!==-1&&(qe=re.substring(he+1,qe))&&qe.trim()===""?qe.length:nt}function Ae(qe){return Z||(qe===void 0&&(qe=re.substring(X)),M.push(qe),X=Ve,Ce(M),O&&Tt()),De()}function xe(qe){X=qe,Ce(M),M=[],te=re.indexOf(d,X)}function De(qe){if(v.header&&!ue&&P.length&&!$){var nt=P[0],at=Object.create(null),Ir=new Set(nt);let pi=!1;for(let Vt=0;Vt<nt.length;Vt++){let bt=nt[Vt];if(at[bt=x(v.transformHeader)?v.transformHeader(bt,Vt):bt]){let Fn,mi=at[bt];for(;Fn=bt+"_"+mi,mi++,Ir.has(Fn););Ir.add(Fn),nt[Vt]=Fn,at[bt]++,pi=!0,(E=E===null?{}:E)[Fn]=bt}else at[bt]=1,nt[Vt]=bt;Ir.add(bt)}pi&&console.warn("Duplicate headers found and renamed."),$=!0}return{data:P,errors:F,meta:{delimiter:p,linebreak:d,aborted:Ie,truncated:!!qe,cursor:z+(ue||0),renamedHeaders:E}}}function Tt(){y(De()),P=[],F=[]}},this.abort=function(){Ie=!0},this.getCharIndex=function(){return X}}function k(v){var p=v.data,d=s[p.workerId],f=!1;if(p.error)d.userError(p.error,p.file);else if(p.results&&p.results.data){var y={abort:function(){f=!0,q(p.workerId,{data:[],errors:[],meta:{aborted:!0}})},pause:N,resume:N};if(x(d.userStep)){for(var w=0;w<p.results.data.length&&(d.userStep({data:p.results.data[w],errors:p.results.errors,meta:p.results.meta},y),!f);w++);delete p.results}else x(d.userChunk)&&(d.userChunk(p.results,y,p.file),delete p.results)}p.finished&&!f&&q(p.workerId,p.results)}function q(v,p){var d=s[v];x(d.userComplete)&&d.userComplete(p),d.terminate(),delete s[v]}function N(){throw new Error("Not implemented.")}function L(v){if(typeof v!="object"||v===null)return v;var p,d=Array.isArray(v)?[]:{};for(p in v)d[p]=L(v[p]);return d}function D(v,p){return function(){v.apply(p,arguments)}}function x(v){return typeof v=="function"}return c.parse=function(v,p){var d=(p=p||{}).dynamicTyping||!1;if(x(d)&&(p.dynamicTypingFunction=d,d={}),p.dynamicTyping=d,p.transform=!!x(p.transform)&&p.transform,!p.worker||!c.WORKERS_SUPPORTED)return d=null,c.NODE_STREAM_INPUT,typeof v=="string"?(v=(f=>f.charCodeAt(0)!==65279?f:f.slice(1))(v),d=new(p.download?h:_)(p)):v.readable===!0&&x(v.read)&&x(v.on)?d=new T(p):(e.File&&v instanceof File||v instanceof Object)&&(d=new g(p)),d.stream(v);(d=(()=>{var f;return!!c.WORKERS_SUPPORTED&&(f=(()=>{var y=e.URL||e.webkitURL||null,w=n.toString();return c.BLOB_URL||(c.BLOB_URL=y.createObjectURL(new Blob(["var global = (function() { if (typeof self !== 'undefined') { return self; } if (typeof window !== 'undefined') { return window; } if (typeof global !== 'undefined') { return global; } return {}; })(); global.IS_PAPA_WORKER=true; ","(",w,")();"],{type:"text/javascript"})))})(),(f=new e.Worker(f)).onmessage=k,f.id=a++,s[f.id]=f)})()).userStep=p.step,d.userChunk=p.chunk,d.userComplete=p.complete,d.userError=p.error,p.step=x(p.step),p.chunk=x(p.chunk),p.complete=x(p.complete),p.error=x(p.error),delete p.worker,d.postMessage({input:v,config:p,workerId:d.id})},c.unparse=function(v,p){var d=!1,f=!0,y=",",w=`\r
`,b='"',E=b+b,$=!1,K=null,ae=!1,X=((()=>{if(typeof p=="object"){if(typeof p.delimiter!="string"||c.BAD_DELIMITERS.filter(function(ue){return p.delimiter.indexOf(ue)!==-1}).length||(y=p.delimiter),typeof p.quotes!="boolean"&&typeof p.quotes!="function"&&!Array.isArray(p.quotes)||(d=p.quotes),typeof p.skipEmptyLines!="boolean"&&typeof p.skipEmptyLines!="string"||($=p.skipEmptyLines),typeof p.newline=="string"&&(w=p.newline),typeof p.quoteChar=="string"&&(b=p.quoteChar),typeof p.header=="boolean"&&(f=p.header),Array.isArray(p.columns)){if(p.columns.length===0)throw new Error("Option columns is empty");K=p.columns}p.escapeChar!==void 0&&(E=p.escapeChar+b),p.escapeFormulae instanceof RegExp?ae=p.escapeFormulae:typeof p.escapeFormulae=="boolean"&&p.escapeFormulae&&(ae=/^[=+\-@\t\r].*$/)}})(),new RegExp(S(b),"g"));if(typeof v=="string"&&(v=JSON.parse(v)),Array.isArray(v)){if(!v.length||Array.isArray(v[0]))return Ie(null,v,$);if(typeof v[0]=="object")return Ie(K||Object.keys(v[0]),v,$)}else if(typeof v=="object")return typeof v.data=="string"&&(v.data=JSON.parse(v.data)),Array.isArray(v.data)&&(v.fields||(v.fields=v.meta&&v.meta.fields||K),v.fields||(v.fields=Array.isArray(v.data[0])?v.fields:typeof v.data[0]=="object"?Object.keys(v.data[0]):[]),Array.isArray(v.data[0])||typeof v.data[0]=="object"||(v.data=[v.data])),Ie(v.fields||[],v.data||[],$);throw new Error("Unable to serialize unrecognized input");function Ie(ue,Z,Ve){var be="",Me=(typeof ue=="string"&&(ue=JSON.parse(ue)),typeof Z=="string"&&(Z=JSON.parse(Z)),Array.isArray(ue)&&0<ue.length),U=!Array.isArray(Z[0]);if(Me&&f){for(var O=0;O<ue.length;O++)0<O&&(be+=y),be+=re(ue[O],O);0<Z.length&&(be+=w)}for(var P=0;P<Z.length;P++){var F=(Me?ue:Z[P]).length,M=!1,z=Me?Object.keys(Z[P]).length===0:Z[P].length===0;if(Ve&&!Me&&(M=Ve==="greedy"?Z[P].join("").trim()==="":Z[P].length===1&&Z[P][0].length===0),Ve==="greedy"&&Me){for(var J=[],H=0;H<F;H++){var ne=U?ue[H]:H;J.push(Z[P][ne])}M=J.join("").trim()===""}if(!M){for(var te=0;te<F;te++){0<te&&!z&&(be+=y);var ee=Me&&U?ue[te]:te;be+=re(Z[P][ee],te)}P<Z.length-1&&(!Ve||0<F&&!z)&&(be+=w)}}return be}function re(ue,Z){var Ve,be;return ue==null?"":ue.constructor===Date?JSON.stringify(ue).slice(1,25):(be=!1,ae&&typeof ue=="string"&&ae.test(ue)&&(ue="'"+ue,be=!0),Ve=ue.toString().replace(X,E),(be=be||d===!0||typeof d=="function"&&d(ue,Z)||Array.isArray(d)&&d[Z]||((Me,U)=>{for(var O=0;O<U.length;O++)if(-1<Me.indexOf(U[O]))return!0;return!1})(Ve,c.BAD_DELIMITERS)||-1<Ve.indexOf(y)||Ve.charAt(0)===" "||Ve.charAt(Ve.length-1)===" ")?b+Ve+b:Ve)}},c.RECORD_SEP="",c.UNIT_SEP="",c.BYTE_ORDER_MARK="\uFEFF",c.BAD_DELIMITERS=["\r",`
`,'"',c.BYTE_ORDER_MARK],c.WORKERS_SUPPORTED=!r&&!!e.Worker,c.NODE_STREAM_INPUT=1,c.LocalChunkSize=10485760,c.RemoteChunkSize=5242880,c.DefaultDelimiter=",",c.Parser=C,c.ParserHandle=A,c.NetworkStreamer=h,c.FileStreamer=g,c.StringStreamer=_,c.ReadableStreamStreamer=T,e.jQuery&&((t=e.jQuery).fn.parse=function(v){var p=v.config||{},d=[];return this.each(function(w){if(!(t(this).prop("tagName").toUpperCase()==="INPUT"&&t(this).attr("type").toLowerCase()==="file"&&e.FileReader)||!this.files||this.files.length===0)return!0;for(var b=0;b<this.files.length;b++)d.push({file:this.files[b],inputElem:this,instanceConfig:t.extend({},p)})}),f(),this;function f(){if(d.length===0)x(v.complete)&&v.complete();else{var w,b,E,$,K=d[0];if(x(v.before)){var ae=v.before(K.file,K.inputElem);if(typeof ae=="object"){if(ae.action==="abort")return w="AbortError",b=K.file,E=K.inputElem,$=ae.reason,void(x(v.error)&&v.error({name:w},b,E,$));if(ae.action==="skip")return void y();typeof ae.config=="object"&&(K.instanceConfig=t.extend(K.instanceConfig,ae.config))}else if(ae==="skip")return void y()}var X=K.instanceConfig.complete;K.instanceConfig.complete=function(Ie){x(X)&&X(Ie,K.file,K.inputElem),y()},c.parse(K.file,K.instanceConfig)}}function y(){d.splice(0,1),f()}}),i&&(e.onmessage=function(v){v=v.data,c.WORKER_ID===void 0&&v&&(c.WORKER_ID=v.workerId),typeof v.input=="string"?e.postMessage({workerId:c.WORKER_ID,results:c.parse(v.input,v.config),finished:!0}):(e.File&&v.input instanceof File||v.input instanceof Object)&&(v=c.parse(v.input,v.config))&&e.postMessage({workerId:c.WORKER_ID,results:v,finished:!0})}),(h.prototype=Object.create(u.prototype)).constructor=h,(g.prototype=Object.create(u.prototype)).constructor=g,(_.prototype=Object.create(_.prototype)).constructor=_,(T.prototype=Object.create(u.prototype)).constructor=T,c})});/**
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
 */var of=()=>{};/**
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
 */var uf=function(n){let e=[],t=0;for(let r=0;r<n.length;r++){let i=n.charCodeAt(r);i<128?e[t++]=i:i<2048?(e[t++]=i>>6|192,e[t++]=i&63|128):(i&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(i=65536+((i&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=i>>18|240,e[t++]=i>>12&63|128,e[t++]=i>>6&63|128,e[t++]=i&63|128):(e[t++]=i>>12|224,e[t++]=i>>6&63|128,e[t++]=i&63|128)}return e},Iy=function(n){let e=[],t=0,r=0;for(;t<n.length;){let i=n[t++];if(i<128)e[r++]=String.fromCharCode(i);else if(i>191&&i<224){let s=n[t++];e[r++]=String.fromCharCode((i&31)<<6|s&63)}else if(i>239&&i<365){let s=n[t++],a=n[t++],c=n[t++],u=((i&7)<<18|(s&63)<<12|(a&63)<<6|c&63)-65536;e[r++]=String.fromCharCode(55296+(u>>10)),e[r++]=String.fromCharCode(56320+(u&1023))}else{let s=n[t++],a=n[t++];e[r++]=String.fromCharCode((i&15)<<12|(s&63)<<6|a&63)}}return e.join("")},lf={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<n.length;i+=3){let s=n[i],a=i+1<n.length,c=a?n[i+1]:0,u=i+2<n.length,h=u?n[i+2]:0,g=s>>2,_=(s&3)<<4|c>>4,T=(c&15)<<2|h>>6,A=h&63;u||(A=64,a||(T=64)),r.push(t[g],t[_],t[T],t[A])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(uf(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):Iy(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<n.length;){let s=t[n.charAt(i++)],c=i<n.length?t[n.charAt(i)]:0;++i;let h=i<n.length?t[n.charAt(i)]:64;++i;let _=i<n.length?t[n.charAt(i)]:64;if(++i,s==null||c==null||h==null||_==null)throw new cc;let T=s<<2|c>>4;if(r.push(T),h!==64){let A=c<<4&240|h>>2;if(r.push(A),_!==64){let S=h<<6&192|_;r.push(S)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}},cc=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},vy=function(n){let e=uf(n);return lf.encodeByteArray(e,!0)},Ni=function(n){return vy(n).replace(/\./g,"")},Qs=function(n){try{return lf.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function hf(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */var Ey=()=>hf().__FIREBASE_DEFAULTS__,Ty=()=>{if(typeof process>"u"||typeof process.env>"u")return;let n=process.env.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},by=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=n&&Qs(n[1]);return e&&JSON.parse(e)},Js=()=>{try{return of()||Ey()||Ty()||by()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},df=n=>Js()?.emulatorHosts?.[n],ff=n=>{let e=df(n);if(!e)return;let t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);let r=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),r]:[e.substring(0,t),r]},lc=()=>Js()?.config,pf=n=>Js()?.[`_${n}`];/**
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
 */var Hs=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,r))}}};/**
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
 */function Gn(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function hc(n){return(await fetch(n,{credentials:"include"})).ok}/**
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
 */function mf(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},r=e||"demo-project",i=n.iat||0,s=n.sub||n.user_id;if(!s)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let a={iss:`https://securetoken.google.com/${r}`,aud:r,iat:i,exp:i+3600,auth_time:i,sub:s,user_id:s,firebase:{sign_in_provider:"custom",identities:{}},...n};return[Ni(JSON.stringify(t)),Ni(JSON.stringify(a)),""].join(".")}var Di={};function Ay(){let n={prod:[],emulator:[]};for(let e of Object.keys(Di))Di[e]?n.emulator.push(e):n.prod.push(e);return n}function Sy(n){let e=document.getElementById(n),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",n),t=!0),{created:t,element:e}}var af=!1;function dc(n,e){if(typeof window>"u"||typeof document>"u"||!Gn(window.location.host)||Di[n]===e||Di[n]||af)return;Di[n]=e;function t(T){return`__firebase__banner__${T}`}let r="__firebase__banner",s=Ay().prod.length>0;function a(){let T=document.getElementById(r);T&&T.remove()}function c(T){T.style.display="flex",T.style.background="#7faaf0",T.style.position="fixed",T.style.bottom="5px",T.style.left="5px",T.style.padding=".5em",T.style.borderRadius="5px",T.style.alignItems="center"}function u(T,A){T.setAttribute("width","24"),T.setAttribute("id",A),T.setAttribute("height","24"),T.setAttribute("viewBox","0 0 24 24"),T.setAttribute("fill","none"),T.style.marginLeft="-6px"}function h(){let T=document.createElement("span");return T.style.cursor="pointer",T.style.marginLeft="16px",T.style.fontSize="24px",T.innerHTML=" &times;",T.onclick=()=>{af=!0,a()},T}function g(T,A){T.setAttribute("id",A),T.innerText="Learn more",T.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",T.setAttribute("target","__blank"),T.style.paddingLeft="5px",T.style.textDecoration="underline"}function _(){let T=Sy(r),A=t("text"),S=document.getElementById(A)||document.createElement("span"),C=t("learnmore"),k=document.getElementById(C)||document.createElement("a"),q=t("preprendIcon"),N=document.getElementById(q)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(T.created){let L=T.element;c(L),g(k,C);let D=h();u(N,q),L.append(N,S,k,D),document.body.appendChild(L)}s?(S.innerText="Preview backend disconnected.",N.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(N.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,S.innerText="Preview backend running in this workspace."),S.setAttribute("id",A)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",_):_()}/**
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
 */function rt(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function gf(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(rt())}function Ry(){let n=Js()?.forceEnvironment;if(n==="node")return!0;if(n==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function _f(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function yf(){let n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function wf(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function If(){let n=rt();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function vf(){return!Ry()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function fc(){try{return typeof indexedDB=="object"}catch{return!1}}function Ef(){return new Promise((n,e)=>{try{let t=!0,r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),t||self.indexedDB.deleteDatabase(r),n(!0)},i.onupgradeneeded=()=>{t=!1},i.onerror=()=>{e(i.error?.message||"")}}catch(t){e(t)}})}/**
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
 */var Py="FirebaseError",ft=class n extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=Py,Object.setPrototypeOf(this,n.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Kt.prototype.create)}},Kt=class{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){let r=t[0]||{},i=`${this.service}/${e}`,s=this.errors[e],a=s?ky(s,r):"Error",c=`${this.serviceName}: ${a} (${i}).`;return new ft(i,c,r)}};function ky(n,e){return n.replace(Cy,(t,r)=>{let i=e[r];return i!=null?String(i):`<${r}?>`})}var Cy=/\{\$([^}]+)}/g;/**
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
 */function Wt(n,e){if(n===e)return!0;let t=Object.keys(n),r=Object.keys(e);for(let i of t){if(!r.includes(i))return!1;let s=n[i],a=e[i];if(cf(s)&&cf(a)){if(!Wt(s,a))return!1}else if(s!==a)return!1}for(let i of r)if(!t.includes(i))return!1;return!0}function cf(n){return n!==null&&typeof n=="object"}/**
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
 */function Ys(n){let e=[];for(let[t,r]of Object.entries(n))Array.isArray(r)?r.forEach(i=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function br(n){let e={};return n.replace(/^\?/,"").split("&").forEach(r=>{if(r){let[i,s]=r.split("=");e[decodeURIComponent(i)]=decodeURIComponent(s)}}),e}function Ar(n){let e=n.indexOf("?");if(!e)return"";let t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}/**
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
 */function Tf(n,e){let t=new uc(n,e);return t.subscribe.bind(t)}var uc=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,r){let i;if(e===void 0&&t===void 0&&r===void 0)throw new Error("Missing Observer.");Dy(e,["next","error","complete"])?i=e:i={next:e,error:t,complete:r},i.next===void 0&&(i.next=ac),i.error===void 0&&(i.error=ac),i.complete===void 0&&(i.complete=ac);let s=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),s}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function Dy(n,e){if(typeof n!="object"||n===null)return!1;for(let t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function ac(){}/**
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
 */var WT=14400*1e3;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */function Ge(n){return n&&n._delegate?n._delegate:n}var At=class{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};/**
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
 */var $n="[DEFAULT]";/**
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
 */var pc=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let r=new Hs;if(this.instancesDeferred.set(t,r),this.isInitialized(t)||this.shouldAutoInitialize())try{let i=this.getOrInitializeService({instanceIdentifier:t});i&&r.resolve(i)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){let t=this.normalizeInstanceIdentifier(e?.identifier),r=e?.optional??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(i){if(r)return null;throw i}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(xy(e))try{this.getOrInitializeService({instanceIdentifier:$n})}catch{}for(let[t,r]of this.instancesDeferred.entries()){let i=this.normalizeInstanceIdentifier(t);try{let s=this.getOrInitializeService({instanceIdentifier:i});r.resolve(s)}catch{}}}}clearInstance(e=$n){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=$n){return this.instances.has(e)}getOptions(e=$n){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let i=this.getOrInitializeService({instanceIdentifier:r,options:t});for(let[s,a]of this.instancesDeferred.entries()){let c=this.normalizeInstanceIdentifier(s);r===c&&a.resolve(i)}return i}onInit(e,t){let r=this.normalizeInstanceIdentifier(t),i=this.onInitCallbacks.get(r)??new Set;i.add(e),this.onInitCallbacks.set(r,i);let s=this.instances.get(r);return s&&e(s,r),()=>{i.delete(e)}}invokeOnInitCallbacks(e,t){let r=this.onInitCallbacks.get(t);if(r)for(let i of r)try{i(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:Ny(e),options:t}),this.instances.set(e,r),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=$n){return this.component?this.component.multipleInstances?e:$n:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function Ny(n){return n===$n?void 0:n}function xy(n){return n.instantiationMode==="EAGER"}/**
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
 */var Xs=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new pc(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};/**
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
 */var Oy=[],ge;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(ge||(ge={}));var Vy={debug:ge.DEBUG,verbose:ge.VERBOSE,info:ge.INFO,warn:ge.WARN,error:ge.ERROR,silent:ge.SILENT},My=ge.INFO,Ly={[ge.DEBUG]:"log",[ge.VERBOSE]:"log",[ge.INFO]:"info",[ge.WARN]:"warn",[ge.ERROR]:"error"},Fy=(n,e,...t)=>{if(e<n.logLevel)return;let r=new Date().toISOString(),i=Ly[e];if(i)console[i](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},gn=class{constructor(e){this.name=e,this._logLevel=My,this._logHandler=Fy,this._userLogHandler=null,Oy.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in ge))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?Vy[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,ge.DEBUG,...e),this._logHandler(this,ge.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,ge.VERBOSE,...e),this._logHandler(this,ge.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,ge.INFO,...e),this._logHandler(this,ge.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,ge.WARN,...e),this._logHandler(this,ge.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,ge.ERROR,...e),this._logHandler(this,ge.ERROR,...e)}};var Uy=(n,e)=>e.some(t=>n instanceof t),bf,Af;function By(){return bf||(bf=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function qy(){return Af||(Af=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var Sf=new WeakMap,gc=new WeakMap,Rf=new WeakMap,mc=new WeakMap,yc=new WeakMap;function jy(n){let e=new Promise((t,r)=>{let i=()=>{n.removeEventListener("success",s),n.removeEventListener("error",a)},s=()=>{t(Ft(n.result)),i()},a=()=>{r(n.error),i()};n.addEventListener("success",s),n.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&Sf.set(t,n)}).catch(()=>{}),yc.set(e,n),e}function zy(n){if(gc.has(n))return;let e=new Promise((t,r)=>{let i=()=>{n.removeEventListener("complete",s),n.removeEventListener("error",a),n.removeEventListener("abort",a)},s=()=>{t(),i()},a=()=>{r(n.error||new DOMException("AbortError","AbortError")),i()};n.addEventListener("complete",s),n.addEventListener("error",a),n.addEventListener("abort",a)});gc.set(n,e)}var _c={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return gc.get(n);if(e==="objectStoreNames")return n.objectStoreNames||Rf.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Ft(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function Pf(n){_c=n(_c)}function Gy(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let r=n.call(Zs(this),e,...t);return Rf.set(r,e.sort?e.sort():[e]),Ft(r)}:qy().includes(n)?function(...e){return n.apply(Zs(this),e),Ft(Sf.get(this))}:function(...e){return Ft(n.apply(Zs(this),e))}}function $y(n){return typeof n=="function"?Gy(n):(n instanceof IDBTransaction&&zy(n),Uy(n,By())?new Proxy(n,_c):n)}function Ft(n){if(n instanceof IDBRequest)return jy(n);if(mc.has(n))return mc.get(n);let e=$y(n);return e!==n&&(mc.set(n,e),yc.set(e,n)),e}var Zs=n=>yc.get(n);function Cf(n,e,{blocked:t,upgrade:r,blocking:i,terminated:s}={}){let a=indexedDB.open(n,e),c=Ft(a);return r&&a.addEventListener("upgradeneeded",u=>{r(Ft(a.result),u.oldVersion,u.newVersion,Ft(a.transaction),u)}),t&&a.addEventListener("blocked",u=>t(u.oldVersion,u.newVersion,u)),c.then(u=>{s&&u.addEventListener("close",()=>s()),i&&u.addEventListener("versionchange",h=>i(h.oldVersion,h.newVersion,h))}).catch(()=>{}),c}var Ky=["get","getKey","getAll","getAllKeys","count"],Wy=["put","add","delete","clear"],wc=new Map;function kf(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(wc.get(e))return wc.get(e);let t=e.replace(/FromIndex$/,""),r=e!==t,i=Wy.includes(t);if(!(t in(r?IDBIndex:IDBObjectStore).prototype)||!(i||Ky.includes(t)))return;let s=async function(a,...c){let u=this.transaction(a,i?"readwrite":"readonly"),h=u.store;return r&&(h=h.index(c.shift())),(await Promise.all([h[t](...c),i&&u.done]))[0]};return wc.set(e,s),s}Pf(n=>({...n,get:(e,t,r)=>kf(e,t)||n.get(e,t,r),has:(e,t)=>!!kf(e,t)||n.has(e,t)}));/**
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
 */var vc=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(Hy(t)){let r=t.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(t=>t).join(" ")}};function Hy(n){return n.getComponent()?.type==="VERSION"}var Ec="@firebase/app",Df="0.14.6";/**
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
 */var Ht=new gn("@firebase/app"),Qy="@firebase/app-compat",Jy="@firebase/analytics-compat",Yy="@firebase/analytics",Xy="@firebase/app-check-compat",Zy="@firebase/app-check",ew="@firebase/auth",tw="@firebase/auth-compat",nw="@firebase/database",rw="@firebase/data-connect",iw="@firebase/database-compat",sw="@firebase/functions",ow="@firebase/functions-compat",aw="@firebase/installations",cw="@firebase/installations-compat",uw="@firebase/messaging",lw="@firebase/messaging-compat",hw="@firebase/performance",dw="@firebase/performance-compat",fw="@firebase/remote-config",pw="@firebase/remote-config-compat",mw="@firebase/storage",gw="@firebase/storage-compat",_w="@firebase/firestore",yw="@firebase/ai",ww="@firebase/firestore-compat",Iw="firebase",vw="12.6.0";/**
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
 */var Tc="[DEFAULT]",Ew={[Ec]:"fire-core",[Qy]:"fire-core-compat",[Yy]:"fire-analytics",[Jy]:"fire-analytics-compat",[Zy]:"fire-app-check",[Xy]:"fire-app-check-compat",[ew]:"fire-auth",[tw]:"fire-auth-compat",[nw]:"fire-rtdb",[rw]:"fire-data-connect",[iw]:"fire-rtdb-compat",[sw]:"fire-fn",[ow]:"fire-fn-compat",[aw]:"fire-iid",[cw]:"fire-iid-compat",[uw]:"fire-fcm",[lw]:"fire-fcm-compat",[hw]:"fire-perf",[dw]:"fire-perf-compat",[fw]:"fire-rc",[pw]:"fire-rc-compat",[mw]:"fire-gcs",[gw]:"fire-gcs-compat",[_w]:"fire-fst",[ww]:"fire-fst-compat",[yw]:"fire-vertex","fire-js":"fire-js",[Iw]:"fire-js-all"};/**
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
 */var eo=new Map,Tw=new Map,bc=new Map;function Nf(n,e){try{n.container.addComponent(e)}catch(t){Ht.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function yn(n){let e=n.name;if(bc.has(e))return Ht.debug(`There were multiple attempts to register component ${e}.`),!1;bc.set(e,n);for(let t of eo.values())Nf(t,n);for(let t of Tw.values())Nf(t,n);return!0}function to(n,e){let t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function St(n){return n==null?!1:n.settings!==void 0}/**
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
 */var bw={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},_n=new Kt("app","Firebase",bw);/**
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
 */var Ac=class{constructor(e,t,r){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new At("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw _n.create("app-deleted",{appName:this._name})}};/**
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
 */var Sr=vw;function Pc(n,e={}){let t=n;typeof e!="object"&&(e={name:e});let r={name:Tc,automaticDataCollectionEnabled:!0,...e},i=r.name;if(typeof i!="string"||!i)throw _n.create("bad-app-name",{appName:String(i)});if(t||(t=lc()),!t)throw _n.create("no-options");let s=eo.get(i);if(s){if(Wt(t,s.options)&&Wt(r,s.config))return s;throw _n.create("duplicate-app",{appName:i})}let a=new Xs(i);for(let u of bc.values())a.addComponent(u);let c=new Ac(t,r,a);return eo.set(i,c),c}function kc(n=Tc){let e=eo.get(n);if(!e&&n===Tc&&lc())return Pc();if(!e)throw _n.create("no-app",{appName:n});return e}function Dt(n,e,t){let r=Ew[n]??n;t&&(r+=`-${t}`);let i=r.match(/\s|\//),s=e.match(/\s|\//);if(i||s){let a=[`Unable to register library "${r}" with version "${e}":`];i&&a.push(`library name "${r}" contains illegal characters (whitespace or "/")`),i&&s&&a.push("and"),s&&a.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Ht.warn(a.join(" "));return}yn(new At(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}/**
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
 */var Aw="firebase-heartbeat-database",Sw=1,xi="firebase-heartbeat-store",Ic=null;function Mf(){return Ic||(Ic=Cf(Aw,Sw,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(xi)}catch(t){console.warn(t)}}}}).catch(n=>{throw _n.create("idb-open",{originalErrorMessage:n.message})})),Ic}async function Rw(n){try{let t=(await Mf()).transaction(xi),r=await t.objectStore(xi).get(Lf(n));return await t.done,r}catch(e){if(e instanceof ft)Ht.warn(e.message);else{let t=_n.create("idb-get",{originalErrorMessage:e?.message});Ht.warn(t.message)}}}async function xf(n,e){try{let r=(await Mf()).transaction(xi,"readwrite");await r.objectStore(xi).put(e,Lf(n)),await r.done}catch(t){if(t instanceof ft)Ht.warn(t.message);else{let r=_n.create("idb-set",{originalErrorMessage:t?.message});Ht.warn(r.message)}}}function Lf(n){return`${n.name}!${n.options.appId}`}/**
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
 */var Pw=1024,kw=30,Sc=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new Rc(t),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){try{let t=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),r=Of();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===r||this._heartbeatsCache.heartbeats.some(i=>i.date===r))return;if(this._heartbeatsCache.heartbeats.push({date:r,agent:t}),this._heartbeatsCache.heartbeats.length>kw){let i=Dw(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(i,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){Ht.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";let e=Of(),{heartbeatsToSend:t,unsentEntries:r}=Cw(this._heartbeatsCache.heartbeats),i=Ni(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,r.length>0?(this._heartbeatsCache.heartbeats=r,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(e){return Ht.warn(e),""}}};function Of(){return new Date().toISOString().substring(0,10)}function Cw(n,e=Pw){let t=[],r=n.slice();for(let i of n){let s=t.find(a=>a.agent===i.agent);if(s){if(s.dates.push(i.date),Vf(t)>e){s.dates.pop();break}}else if(t.push({agent:i.agent,dates:[i.date]}),Vf(t)>e){t.pop();break}r=r.slice(1)}return{heartbeatsToSend:t,unsentEntries:r}}var Rc=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return fc()?Ef().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await Rw(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){let r=await this.read();return xf(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){let r=await this.read();return xf(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}};function Vf(n){return Ni(JSON.stringify({version:2,heartbeats:n})).length}function Dw(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let r=1;r<n.length;r++)n[r].date<t&&(t=n[r].date,e=r);return e}/**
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
 */function Nw(n){yn(new At("platform-logger",e=>new vc(e),"PRIVATE")),yn(new At("heartbeat",e=>new Sc(e),"PRIVATE")),Dt(Ec,Df,n),Dt(Ec,Df,"esm2020"),Dt("fire-js","")}Nw("");var xw="firebase",Ow="12.6.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Dt(xw,Ow,"app");var no;async function Vw(n){if(no)return no;let e=await fetch(new URL("../daily/index.html",location.href),{referrerPolicy:"no-referrer"}),t=(await e.text()).match(/<script id="word-data"[^>]*>([^<]+)<\/script>/)?.[1];if(!e.ok||!t)throw Error("\uB370\uC77C\uB9AC \uAD50\uC7AC\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694.");return no=await Cc(t,n),no}async function Cc(n,e){let t=a=>Uint8Array.from(atob(a),c=>c.charCodeAt(0)),r=await crypto.subtle.importKey("raw",t(e.replace(/-/g,"+").replace(/_/g,"/")),"AES-GCM",!1,["decrypt"]),i=t(n),s=await crypto.subtle.decrypt({name:"AES-GCM",iv:i.slice(0,12)},r,i.slice(12));return JSON.parse(new TextDecoder().decode(s))}function Mw(n,e,t){let r=e?.classes[0].subjects.find(h=>h.bookName===n.book&&h.unit===(n.baseUnit||n.unit)),i=e?.editions?.find(h=>h.name===n.book&&(h.editionId||h.updatedAt||h.fileName)===r?.edition),s=t[r?.bookKey||n.book],a=i?.db||(!r||s?.source===r.edition)&&s?.db,c={words:n.words,count:n.words.length};if(!a)return c;let u=[];for(let[h,g]of n.ranges||[[n.start,n.end]]){if(!Number.isInteger(h)||!Number.isInteger(g)||h<1||g<h||g-h>1e3)return c;for(let _=h;_<=g;_++){if(!Array.isArray(a[_]))return c;u.push(...a[_])}}return n.words.every(([h,g])=>u.some(_=>_[0]===h&&_[1]===g))?{...c,words:u}:c}async function Dc(n,e,t){if(!n.length)return[];let r=await Vw(t);return n.map(i=>Mw(i,e,r))}function Oi(n){let e=Array.from(n);for(let t=e.length-1;t>0;t--){let r=Math.floor(Math.random()*(t+1));[e[t],e[r]]=[e[r],e[t]]}return e}var Vi=n=>n.trim().toLowerCase();function Ff(n){let e=new Map;for(let{words:t}of n)for(let[r,i]of t){let s=Vi(r);e.has(s)||e.set(s,new Set),e.get(s).add(i)}return e}function Rr(n,e=[]){let t=Ff(n),r=[];for(let{words:s,count:a}of n){let c=new Set(s.map(_=>_[1])),u=new Map(Oi(s).map(_=>[Vi(_[0]),_])),h=Oi(u.values()),g=h.slice(0,a);if(h.length>a&&g.every(([_])=>e.some(T=>T.word===_))){let _=h.slice(a).find(([T])=>!e.some(A=>A.word===T));_&&(g[0]=_)}for(let[_,T]of g){let A=Oi(c).filter(S=>!t.get(Vi(_)).has(S));if(!A.length)throw Error("\uAC1D\uAD00\uC2DD \uBCF4\uAE30\uB97C \uB9CC\uB4E4 \uC218 \uC788\uB3C4\uB85D \uB2E4\uB978 \uB73B\uC774 \uC788\uB294 \uBC94\uC704\uB97C \uC120\uD0DD\uD558\uC138\uC694.");r.push({word:_,choices:Oi([T,...A.slice(0,3)])})}}let i=Oi(r);return i.length>1&&i.every((s,a)=>s.word===e[a]?.word)&&i.push(i.shift()),i}function Uf(n,e,{groups:t,key:r}={}){let i=t&&Ff(t),s=[];return n.forEach((a,c)=>{let u=Number.isInteger(e[c])?a.choices[e[c]]??null:null,h=i?a.choices.find(_=>i.get(Vi(a.word))?.has(_))??null:a.choices[r?.[c]]??null;(i?u!==null&&!!i.get(Vi(a.word))?.has(u):Number.isInteger(e[c])&&e[c]===r?.[c])||s.push({word:a.word,chosen:u,answer:h})}),s}/**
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
 */function ep(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var tp=ep,np=new Kt("auth","Firebase",ep());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var oo=new gn("@firebase/auth");function Lw(n,...e){oo.logLevel<=ge.WARN&&oo.warn(`Auth (${Sr}): ${n}`,...e)}function io(n,...e){oo.logLevel<=ge.ERROR&&oo.error(`Auth (${Sr}): ${n}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Qt(n,...e){throw nu(n,...e)}function Pr(n,...e){return nu(n,...e)}function rp(n,e,t){let r={...tp(),[e]:t};return new Kt("auth","Firebase",r).create(e,{appName:n.name})}function Wn(n){return rp(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function nu(n,...e){if(typeof n!="string"){let t=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=n.name),n._errorFactory.create(t,...r)}return np.create(n,...e)}function oe(n,e,...t){if(!n)throw nu(e,...t)}function Ut(n){let e="INTERNAL ASSERTION FAILED: "+n;throw io(e),new Error(e)}function Hn(n,e){n||Ut(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Fw(){return Bf()==="http:"||Bf()==="https:"}function Bf(){return typeof self<"u"&&self.location?.protocol||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Uw(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(Fw()||yf()||"connection"in navigator)?navigator.onLine:!0}function Bw(){if(typeof navigator>"u")return null;let n=navigator;return n.languages&&n.languages[0]||n.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qn=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,Hn(t>e,"Short delay should be less than long delay!"),this.isMobile=gf()||wf()}get(){return Uw()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qw(n,e){Hn(n.emulator,"Emulator should always be set here");let{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ao=class{static initialize(e,t,r){this.fetchImpl=e,t&&(this.headersImpl=t),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Ut("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Ut("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Ut("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jw={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zw=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],Gw=new Qn(3e4,6e4);function Ze(n,e){return n.tenantId&&!e.tenantId?{...e,tenantId:n.tenantId}:e}async function ut(n,e,t,r,i={}){return ip(n,i,async()=>{let s={},a={};r&&(e==="GET"?a=r:s={body:JSON.stringify(r)});let c=Ys({key:n.config.apiKey,...a}).slice(1),u=await n._getAdditionalHeaders();u["Content-Type"]="application/json",n.languageCode&&(u["X-Firebase-Locale"]=n.languageCode);let h={method:e,headers:u,...s};return _f()||(h.referrerPolicy="no-referrer"),n.emulatorConfig&&Gn(n.emulatorConfig.host)&&(h.credentials="include"),ao.fetch()(await sp(n,n.config.apiHost,t,c),h)})}async function ip(n,e,t){n._canInitEmulator=!1;let r={...jw,...e};try{let i=new Lc(n),s=await Promise.race([t(),i.promise]);i.clearNetworkTimeout();let a=await s.json();if("needConfirmation"in a)throw Li(n,"account-exists-with-different-credential",a);if(s.ok&&!("errorMessage"in a))return a;{let c=s.ok?a.errorMessage:a.error.message,[u,h]=c.split(" : ");if(u==="FEDERATED_USER_ID_ALREADY_LINKED")throw Li(n,"credential-already-in-use",a);if(u==="EMAIL_EXISTS")throw Li(n,"email-already-in-use",a);if(u==="USER_DISABLED")throw Li(n,"user-disabled",a);let g=r[u]||u.toLowerCase().replace(/[_\s]+/g,"-");if(h)throw rp(n,g,h);Qt(n,g)}}catch(i){if(i instanceof ft)throw i;Qt(n,"network-request-failed",{message:String(i)})}}async function er(n,e,t,r,i={}){let s=await ut(n,e,t,r,i);return"mfaPendingCredential"in s&&Qt(n,"multi-factor-auth-required",{_serverResponse:s}),s}async function sp(n,e,t,r){let i=`${e}${t}?${r}`,s=n,a=s.config.emulator?qw(n.config,i):`${n.config.apiScheme}://${i}`;return zw.includes(t)&&(await s._persistenceManagerAvailable,s._getPersistenceType()==="COOKIE")?s._getPersistence()._getFinalTarget(a).toString():a}function $w(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var Lc=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,r)=>{this.timer=setTimeout(()=>r(Pr(this.auth,"network-request-failed")),Gw.get())})}};function Li(n,e,t){let r={appName:n.name};t.email&&(r.email=t.email),t.phoneNumber&&(r.phoneNumber=t.phoneNumber);let i=Pr(n,e,r);return i.customData._tokenResponse=t,i}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qf(n){return n!==void 0&&n.enterprise!==void 0}var co=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return $w(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function op(n,e){return ut(n,"GET","/v2/recaptchaConfig",Ze(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Kw(n,e){return ut(n,"POST","/v1/accounts:delete",e)}async function uo(n,e){return ut(n,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Fi(n){if(n)try{let e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ap(n,e=!1){let t=Ge(n),r=await t.getIdToken(e),i=ru(r);oe(i&&i.exp&&i.auth_time&&i.iat,t.auth,"internal-error");let s=typeof i.firebase=="object"?i.firebase:void 0,a=s?.sign_in_provider;return{claims:i,token:r,authTime:Fi(Nc(i.auth_time)),issuedAtTime:Fi(Nc(i.iat)),expirationTime:Fi(Nc(i.exp)),signInProvider:a||null,signInSecondFactor:s?.sign_in_second_factor||null}}function Nc(n){return Number(n)*1e3}function ru(n){let[e,t,r]=n.split(".");if(e===void 0||t===void 0||r===void 0)return io("JWT malformed, contained fewer than 3 sections"),null;try{let i=Qs(t);return i?JSON.parse(i):(io("Failed to decode base64 JWT payload"),null)}catch(i){return io("Caught error parsing JWT payload as JSON",i?.toString()),null}}function jf(n){let e=ru(n);return oe(e,"internal-error"),oe(typeof e.exp<"u","internal-error"),oe(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ji(n,e,t=!1){if(t)return e;try{return await e}catch(r){throw r instanceof ft&&Ww(r)&&n.auth.currentUser===n&&await n.auth.signOut(),r}}function Ww({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fc=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){if(e){let t=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),t}else{this.errorBackoff=3e4;let r=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,r)}}schedule(e=!1){if(!this.isRunning)return;let t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){e?.code==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zi=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=Fi(this.lastLoginAt),this.creationTime=Fi(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};/**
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
 */async function lo(n){let e=n.auth,t=await n.getIdToken(),r=await ji(n,uo(e,{idToken:t}));oe(r?.users.length,e,"internal-error");let i=r.users[0];n._notifyReloadListener(i);let s=i.providerUserInfo?.length?up(i.providerUserInfo):[],a=Hw(n.providerData,s),c=n.isAnonymous,u=!(n.email&&i.passwordHash)&&!a?.length,h=c?u:!1,g={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:a,metadata:new zi(i.createdAt,i.lastLoginAt),isAnonymous:h};Object.assign(n,g)}async function cp(n){let e=Ge(n);await lo(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function Hw(n,e){return[...n.filter(r=>!e.some(i=>i.providerId===r.providerId)),...e]}function up(n){return n.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Qw(n,e){let t=await ip(n,{},async()=>{let r=Ys({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:s}=n.config,a=await sp(n,i,"/v1/token",`key=${s}`),c=await n._getAdditionalHeaders();c["Content-Type"]="application/x-www-form-urlencoded";let u={method:"POST",headers:c,body:r};return n.emulatorConfig&&Gn(n.emulatorConfig.host)&&(u.credentials="include"),ao.fetch()(a,u)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function Jw(n,e){return ut(n,"POST","/v2/accounts:revokeToken",Ze(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ui=class n{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){oe(e.idToken,"internal-error"),oe(typeof e.idToken<"u","internal-error"),oe(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):jf(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){oe(e.length!==0,"internal-error");let t=jf(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(oe(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:r,refreshToken:i,expiresIn:s}=await Qw(e,t);this.updateTokensAndExpiration(r,i,Number(s))}updateTokensAndExpiration(e,t,r){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,t){let{refreshToken:r,accessToken:i,expirationTime:s}=t,a=new n;return r&&(oe(typeof r=="string","internal-error",{appName:e}),a.refreshToken=r),i&&(oe(typeof i=="string","internal-error",{appName:e}),a.accessToken=i),s&&(oe(typeof s=="number","internal-error",{appName:e}),a.expirationTime=s),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new n,this.toJSON())}_performRefresh(){return Ut("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wn(n,e){oe(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}var In=class n{constructor({uid:e,auth:t,stsTokenManager:r,...i}){this.providerId="firebase",this.proactiveRefresh=new Fc(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new zi(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){let t=await ji(this,this.stsTokenManager.getToken(this.auth,e));return oe(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return ap(this,e)}reload(){return cp(this)}_assign(e){this!==e&&(oe(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){let t=new n({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){oe(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),t&&await lo(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(St(this.auth.app))return Promise.reject(Wn(this.auth));let e=await this.getIdToken();return await ji(this,Kw(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){let r=t.displayName??void 0,i=t.email??void 0,s=t.phoneNumber??void 0,a=t.photoURL??void 0,c=t.tenantId??void 0,u=t._redirectEventId??void 0,h=t.createdAt??void 0,g=t.lastLoginAt??void 0,{uid:_,emailVerified:T,isAnonymous:A,providerData:S,stsTokenManager:C}=t;oe(_&&C,e,"internal-error");let k=Ui.fromJSON(this.name,C);oe(typeof _=="string",e,"internal-error"),wn(r,e.name),wn(i,e.name),oe(typeof T=="boolean",e,"internal-error"),oe(typeof A=="boolean",e,"internal-error"),wn(s,e.name),wn(a,e.name),wn(c,e.name),wn(u,e.name),wn(h,e.name),wn(g,e.name);let q=new n({uid:_,auth:e,email:i,emailVerified:T,displayName:r,isAnonymous:A,photoURL:a,phoneNumber:s,tenantId:c,stsTokenManager:k,createdAt:h,lastLoginAt:g});return S&&Array.isArray(S)&&(q.providerData=S.map(N=>({...N}))),u&&(q._redirectEventId=u),q}static async _fromIdTokenResponse(e,t,r=!1){let i=new Ui;i.updateFromServerResponse(t);let s=new n({uid:t.localId,auth:e,stsTokenManager:i,isAnonymous:r});return await lo(s),s}static async _fromGetAccountInfoResponse(e,t,r){let i=t.users[0];oe(i.localId!==void 0,"internal-error");let s=i.providerUserInfo!==void 0?up(i.providerUserInfo):[],a=!(i.email&&i.passwordHash)&&!s?.length,c=new Ui;c.updateFromIdToken(r);let u=new n({uid:i.localId,auth:e,stsTokenManager:c,isAnonymous:a}),h={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:s,metadata:new zi(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!s?.length};return Object.assign(u,h),u}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zf=new Map;function Kn(n){Hn(n instanceof Function,"Expected a class definition");let e=zf.get(n);return e?(Hn(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,zf.set(n,e),e)}/**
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
 */var ho=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};ho.type="NONE";var Uc=ho;/**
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
 */function xc(n,e,t){return`firebase:${n}:${e}:${t}`}var fo=class n{constructor(e,t,r){this.persistence=e,this.auth=t,this.userKey=r;let{config:i,name:s}=this.auth;this.fullUserKey=xc(this.userKey,i.apiKey,s),this.fullPersistenceKey=xc("persistence",i.apiKey,s),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await uo(this.auth,{idToken:e}).catch(()=>{});return t?In._fromGetAccountInfoResponse(this.auth,t,e):null}return In._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,r="authUser"){if(!t.length)return new n(Kn(Uc),e,r);let i=(await Promise.all(t.map(async h=>{if(await h._isAvailable())return h}))).filter(h=>h),s=i[0]||Kn(Uc),a=xc(r,e.config.apiKey,e.name),c=null;for(let h of t)try{let g=await h._get(a);if(g){let _;if(typeof g=="string"){let T=await uo(e,{idToken:g}).catch(()=>{});if(!T)break;_=await In._fromGetAccountInfoResponse(e,T,g)}else _=In._fromJSON(e,g);h!==s&&(c=_),s=h;break}}catch{}let u=i.filter(h=>h._shouldAllowMigration);return!s._shouldAllowMigration||!u.length?new n(s,e,r):(s=u[0],c&&await s._set(a,c.toJSON()),await Promise.all(t.map(async h=>{if(h!==s)try{await h._remove(a)}catch{}})),new n(s,e,r))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Gf(n){let e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(lp(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Yw(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(dp(e))return"Blackberry";if(fp(e))return"Webos";if(Xw(e))return"Safari";if((e.includes("chrome/")||Zw(e))&&!e.includes("edge/"))return"Chrome";if(hp(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=n.match(t);if(r?.length===2)return r[1]}return"Other"}function Yw(n=rt()){return/firefox\//i.test(n)}function Xw(n=rt()){let e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function Zw(n=rt()){return/crios\//i.test(n)}function lp(n=rt()){return/iemobile/i.test(n)}function hp(n=rt()){return/android/i.test(n)}function dp(n=rt()){return/blackberry/i.test(n)}function fp(n=rt()){return/webos/i.test(n)}function eI(n=rt()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function tI(){return If()&&document.documentMode===10}function nI(n=rt()){return eI(n)||hp(n)||fp(n)||dp(n)||/windows phone/i.test(n)||lp(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pp(n,e=[]){let t;switch(n){case"Browser":t=Gf(rt());break;case"Worker":t=`${Gf(rt())}-${n}`;break;default:t=n}let r=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Sr}/${r}`}/**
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
 */var Bc=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let r=s=>new Promise((a,c)=>{try{let u=e(s);a(u)}catch(u){c(u)}});r.onAbort=t,this.queue.push(r);let i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let r of this.queue)await r(e),r.onAbort&&t.push(r.onAbort)}catch(r){t.reverse();for(let i of t)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r?.message})}}};/**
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
 */async function rI(n,e={}){return ut(n,"GET","/v2/passwordPolicy",Ze(n,e))}/**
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
 */var iI=6,qc=class{constructor(e){let t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??iI,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join("")??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){let t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){let r=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;r&&(t.meetsMinPasswordLength=e.length>=r),i&&(t.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let r;for(let i=0;i<e.length;i++)r=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(t,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,t,r,i,s){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=s))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jc=class{constructor(e,t,r,i){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=r,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new po(this),this.idTokenSubscription=new po(this),this.beforeStateQueue=new Bc(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=np,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise(s=>this._resolvePersistenceManagerAvailable=s)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=Kn(t)),this._initializationPromise=this.queue(async()=>{if(!this._deleted&&(this.persistenceManager=await fo.create(this,e),this._resolvePersistenceManagerAvailable?.(),!this._deleted)){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=this.currentUser?.uid||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{let t=await uo(this,{idToken:e}),r=await In._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(r)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if(St(this.app)){let s=this.app.settings.authIdToken;return s?new Promise(a=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(s).then(a,a))}):this.directlySetCurrentUser(null)}let t=await this.assertedPersistence.getCurrentUser(),r=t,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let s=this.redirectUser?._redirectEventId,a=r?._redirectEventId,c=await this.tryRedirectSignIn(e);(!s||s===a)&&c?.user&&(r=c.user,i=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(r)}catch(s){r=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(s))}return r?this.reloadAndSetCurrentUserOrClear(r):this.directlySetCurrentUser(null)}return oe(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r):this.reloadAndSetCurrentUserOrClear(r)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await lo(e)}catch(t){if(t?.code!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=Bw()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(St(this.app))return Promise.reject(Wn(this));let t=e?Ge(e):null;return t&&oe(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&oe(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return St(this.app)?Promise.reject(Wn(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return St(this.app)?Promise.reject(Wn(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Kn(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await rI(this),t=new qc(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new Kt("auth","Firebase",e())}onAuthStateChanged(e,t,r){return this.registerStateListener(this.authStateSubscription,e,t,r)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,r){return this.registerStateListener(this.idTokenSubscription,e,t,r)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let r=this.onAuthStateChanged(()=>{r(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(r.tenantId=this.tenantId),await Jw(this,r)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,t){let r=await this.getOrInitRedirectPersistenceManager(t);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&Kn(e)||this._popupRedirectResolver;oe(t,this,"argument-error"),this.redirectPersistenceManager=await fo.create(this,[Kn(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);let e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,r,i){if(this._deleted)return()=>{};let s=typeof t=="function"?t:t.next.bind(t),a=!1,c=this._isInitialized?Promise.resolve():this._initializationPromise;if(oe(c,this,"internal-error"),c.then(()=>{a||s(this.currentUser)}),typeof t=="function"){let u=e.addObserver(t,r,i);return()=>{a=!0,u()}}else{let u=e.addObserver(t);return()=>{a=!0,u()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return oe(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=pp(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){let e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);let t=await this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader();t&&(e["X-Firebase-Client"]=t);let r=await this._getAppCheckToken();return r&&(e["X-Firebase-AppCheck"]=r),e}async _getAppCheckToken(){if(St(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let e=await this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken();return e?.error&&Lw(`Error while retrieving App Check token: ${e.error}`),e?.token}};function Dr(n){return Ge(n)}var po=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=Tf(t=>this.observer=t)}get next(){return oe(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var iu={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function sI(n){iu=n}function oI(n){return iu.loadJS(n)}function aI(){return iu.recaptchaEnterpriseScript}function cI(n){return`__${n}${Math.floor(Math.random()*1e6)}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zc=class{constructor(){this.enterprise=new Gc}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},Gc=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};var uI="recaptcha-enterprise",Bi="NO_RECAPTCHA",mo=class{constructor(e){this.type=uI,this.auth=Dr(e)}async verify(e="verify",t=!1){async function r(s){if(!t){if(s.tenantId==null&&s._agentRecaptchaConfig!=null)return s._agentRecaptchaConfig.siteKey;if(s.tenantId!=null&&s._tenantRecaptchaConfigs[s.tenantId]!==void 0)return s._tenantRecaptchaConfigs[s.tenantId].siteKey}return new Promise(async(a,c)=>{op(s,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(u=>{if(u.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{let h=new co(u);return s.tenantId==null?s._agentRecaptchaConfig=h:s._tenantRecaptchaConfigs[s.tenantId]=h,a(h.siteKey)}}).catch(u=>{c(u)})})}function i(s,a,c){let u=window.grecaptcha;qf(u)?u.enterprise.ready(()=>{u.enterprise.execute(s,{action:e}).then(h=>{a(h)}).catch(()=>{a(Bi)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new zc().execute("siteKey",{action:"verify"}):new Promise((s,a)=>{r(this.auth).then(c=>{if(!t&&qf(window.grecaptcha))i(c,s,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let u=aI();u.length!==0&&(u+=c),oI(u).then(()=>{i(c,s,a)}).catch(h=>{a(h)})}}).catch(c=>{a(c)})})}};async function Mi(n,e,t,r=!1,i=!1){let s=new mo(n),a;if(i)a=Bi;else try{a=await s.verify(t)}catch{a=await s.verify(t,!0)}let c={...e};if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in c){let u=c.phoneEnrollmentInfo.phoneNumber,h=c.phoneEnrollmentInfo.recaptchaToken;Object.assign(c,{phoneEnrollmentInfo:{phoneNumber:u,recaptchaToken:h,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in c){let u=c.phoneSignInInfo.recaptchaToken;Object.assign(c,{phoneSignInInfo:{recaptchaToken:u,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return c}return r?Object.assign(c,{captchaResp:a}):Object.assign(c,{captchaResponse:a}),Object.assign(c,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(c,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),c}async function qi(n,e,t,r,i){if(i==="EMAIL_PASSWORD_PROVIDER")if(n._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let s=await Mi(n,e,t,t==="getOobCode");return r(n,s)}else return r(n,e).catch(async s=>{if(s.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let a=await Mi(n,e,t,t==="getOobCode");return r(n,a)}else return Promise.reject(s)});else if(i==="PHONE_PROVIDER")if(n._getRecaptchaConfig()?.isProviderEnabled("PHONE_PROVIDER")){let s=await Mi(n,e,t);return r(n,s).catch(async a=>{if(n._getRecaptchaConfig()?.getProviderEnforcementState("PHONE_PROVIDER")==="AUDIT"&&(a.code==="auth/missing-recaptcha-token"||a.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let c=await Mi(n,e,t,!1,!0);return r(n,c)}return Promise.reject(a)})}else{let s=await Mi(n,e,t,!1,!0);return r(n,s)}else return Promise.reject(i+" provider is not supported.")}async function lI(n){let e=Dr(n),t=await op(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),r=new co(t);e.tenantId==null?e._agentRecaptchaConfig=r:e._tenantRecaptchaConfigs[e.tenantId]=r,r.isAnyProviderEnabled()&&new mo(e).verify()}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function su(n,e){let t=to(n,"auth");if(t.isInitialized()){let i=t.getImmediate(),s=t.getOptions();if(Wt(s,e??{}))return i;Qt(i,"already-initialized")}return t.initialize({options:e})}function hI(n,e){let t=e?.persistence||[],r=(Array.isArray(t)?t:[t]).map(Kn);e?.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(r,e?.popupRedirectResolver)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Jn=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return Ut("not implemented")}_getIdTokenResponse(e){return Ut("not implemented")}_linkToIdToken(e,t){return Ut("not implemented")}_getReauthenticationResolver(e){return Ut("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function dI(n,e){return ut(n,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function fI(n,e){return er(n,"POST","/v1/accounts:signInWithPassword",Ze(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function pI(n,e){return er(n,"POST","/v1/accounts:signInWithEmailLink",Ze(n,e))}async function mI(n,e){return er(n,"POST","/v1/accounts:signInWithEmailLink",Ze(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Gi=class n extends Jn{constructor(e,t,r,i=null){super("password",r),this._email=e,this._password=t,this._tenantId=i}static _fromEmailAndPassword(e,t){return new n(e,t,"password")}static _fromEmailAndCode(e,t,r=null){return new n(e,t,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return qi(e,t,"signInWithPassword",fI,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return pI(e,{email:this._email,oobCode:this._password});default:Qt(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let r={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return qi(e,r,"signUpPassword",dI,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return mI(e,{idToken:t,email:this._email,oobCode:this._password});default:Qt(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function kr(n,e){return er(n,"POST","/v1/accounts:signInWithIdp",Ze(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gI="http://localhost",Yn=class n extends Jn{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new n(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):Qt("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:i,...s}=t;if(!r||!i)return null;let a=new n(r,i);return a.idToken=s.idToken||void 0,a.accessToken=s.accessToken||void 0,a.secret=s.secret,a.nonce=s.nonce,a.pendingToken=s.pendingToken||null,a}_getIdTokenResponse(e){let t=this.buildRequest();return kr(e,t)}_linkToIdToken(e,t){let r=this.buildRequest();return r.idToken=t,kr(e,r)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,kr(e,t)}buildRequest(){let e={requestUri:gI,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=Ys(t)}return e}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function $f(n,e){return ut(n,"POST","/v1/accounts:sendVerificationCode",Ze(n,e))}async function _I(n,e){return er(n,"POST","/v1/accounts:signInWithPhoneNumber",Ze(n,e))}async function yI(n,e){let t=await er(n,"POST","/v1/accounts:signInWithPhoneNumber",Ze(n,e));if(t.temporaryProof)throw Li(n,"account-exists-with-different-credential",t);return t}var wI={USER_NOT_FOUND:"user-not-found"};async function II(n,e){let t={...e,operation:"REAUTH"};return er(n,"POST","/v1/accounts:signInWithPhoneNumber",Ze(n,t),wI)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $i=class n extends Jn{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new n({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new n({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return _I(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return yI(e,{idToken:t,...this._makeVerificationRequest()})}_getReauthenticationResolver(e){return II(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:r,verificationCode:i}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:r,code:i}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:r,phoneNumber:i,temporaryProof:s}=e;return!r&&!t&&!i&&!s?null:new n({verificationId:t,verificationCode:r,phoneNumber:i,temporaryProof:s})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function vI(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function EI(n){let e=br(Ar(n)).link,t=e?br(Ar(e)).deep_link_id:null,r=br(Ar(n)).deep_link_id;return(r?br(Ar(r)).link:null)||r||t||e||n}var go=class n{constructor(e){let t=br(Ar(e)),r=t.apiKey??null,i=t.oobCode??null,s=vI(t.mode??null);oe(r&&i&&s,"argument-error"),this.apiKey=r,this.operation=s,this.code=i,this.continueUrl=t.continueUrl??null,this.languageCode=t.lang??null,this.tenantId=t.tenantId??null}static parseLink(e){let t=EI(e);try{return new n(t)}catch{return null}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xn=class n{constructor(){this.providerId=n.PROVIDER_ID}static credential(e,t){return Gi._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let r=go.parseLink(t);return oe(r,"argument-error"),Gi._fromEmailAndCode(e,r.code,r.tenantId)}};Xn.PROVIDER_ID="password";Xn.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Xn.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $c=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};/**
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
 */var Cr=class extends $c{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ki=class n extends Cr{constructor(){super("facebook.com")}static credential(e){return Yn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};Ki.FACEBOOK_SIGN_IN_METHOD="facebook.com";Ki.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Wi=class n extends Cr{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return Yn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:r}=e;if(!t&&!r)return null;try{return n.credential(t,r)}catch{return null}}};Wi.GOOGLE_SIGN_IN_METHOD="google.com";Wi.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Hi=class n extends Cr{constructor(){super("github.com")}static credential(e){return Yn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};Hi.GITHUB_SIGN_IN_METHOD="github.com";Hi.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var Qi=class n extends Cr{constructor(){super("twitter.com")}static credential(e,t){return Yn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:r}=e;if(!t||!r)return null;try{return n.credential(t,r)}catch{return null}}};Qi.TWITTER_SIGN_IN_METHOD="twitter.com";Qi.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var Ji=class n{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,r,i=!1){let s=await In._fromIdTokenResponse(e,r,i),a=Kf(r);return new n({user:s,providerId:a,_tokenResponse:r,operationType:t})}static async _forOperation(e,t,r){await e._updateTokensIfNecessary(r,!0);let i=Kf(r);return new n({user:e,providerId:i,_tokenResponse:r,operationType:t})}};function Kf(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var Kc=class n extends ft{constructor(e,t,r,i){super(t.code,t.message),this.operationType=r,this.user=i,Object.setPrototypeOf(this,n.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,t,r,i){return new n(e,t,r,i)}};function mp(n,e,t,r){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(s=>{throw s.code==="auth/multi-factor-auth-required"?Kc._fromErrorAndOperation(n,s,e,r):s})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */async function TI(n,e,t=!1){let r=await ji(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return Ji._forOperation(n,"link",r)}/**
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
 */async function bI(n,e,t=!1){let{auth:r}=n;if(St(r.app))return Promise.reject(Wn(r));let i="reauthenticate";try{let s=await ji(n,mp(r,i,e,n),t);oe(s.idToken,r,"internal-error");let a=ru(s.idToken);oe(a,r,"internal-error");let{sub:c}=a;return oe(n.uid===c,r,"user-mismatch"),Ji._forOperation(n,i,s)}catch(s){throw s?.code==="auth/user-not-found"&&Qt(r,"user-mismatch"),s}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function gp(n,e,t=!1){if(St(n.app))return Promise.reject(Wn(n));let r="signIn",i=await mp(n,r,e),s=await Ji._fromIdTokenResponse(n,r,i);return t||await n._updateCurrentUser(s.user),s}async function _p(n,e){return gp(Dr(n),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */async function AI(n){let e=Dr(n);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}function ou(n,e,t){return St(n.app)?Promise.reject(Wn(n)):_p(Ge(n),Xn.credential(e,t)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&AI(n),r})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */function au(n){return Ge(n).signOut()}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */function Wf(n,e){return ut(n,"POST","/v2/accounts/mfaEnrollment:start",Ze(n,e))}function SI(n,e){return ut(n,"POST","/v2/accounts/mfaEnrollment:finalize",Ze(n,e))}function RI(n,e){return ut(n,"POST","/v2/accounts/mfaEnrollment:start",Ze(n,e))}function PI(n,e){return ut(n,"POST","/v2/accounts/mfaEnrollment:finalize",Ze(n,e))}var _o="__sak";/**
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
 */var yo=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(_o,"1"),this.storage.removeItem(_o),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var kI=1e3,CI=10,Wc=class extends yo{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=nI(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let r=this.storage.getItem(t),i=this.localCache[t];r!==i&&e(t,i,r)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,c,u)=>{this.notifyListeners(a,u)});return}let r=e.key;t?this.detachListener():this.stopPolling();let i=()=>{let a=this.storage.getItem(r);!t&&this.localCache[r]===a||this.notifyListeners(r,a)},s=this.storage.getItem(r);tI()&&s!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,CI):i()}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let i of Array.from(r))i(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:r}),!0)})},kI)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};Wc.type="LOCAL";/**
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
 */var DI=1e3;function Oc(n){let e=n.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),t=RegExp(`${e}=([^;]+)`);return document.cookie.match(t)?.[1]??null}function Vc(n){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${n.split(":")[3]}`}var Hc=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:navigator.cookieEnabled??!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=Vc(e);return window.cookieStore?(await window.cookieStore.get(t))?.value:Oc(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let r=Vc(e);document.cookie=`${r}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let r=Vc(e);if(window.cookieStore){let c=(h=>{let g=h.changed.find(T=>T.name===r);g&&t(g.value),h.deleted.find(T=>T.name===r)&&t(null)}),u=()=>window.cookieStore.removeEventListener("change",c);return this.listenerUnsubscribes.set(t,u),window.cookieStore.addEventListener("change",c)}let i=Oc(r),s=setInterval(()=>{let c=Oc(r);c!==i&&(t(c),i=c)},DI),a=()=>clearInterval(s);this.listenerUnsubscribes.set(t,a)}_removeListener(e,t){let r=this.listenerUnsubscribes.get(t);r&&(r(),this.listenerUnsubscribes.delete(t))}};Hc.type="COOKIE";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wo=class extends yo{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};wo.type="SESSION";var cu=wo;/**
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
 */function NI(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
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
 */var Io=class n{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(i=>i.isListeningto(e));if(t)return t;let r=new n(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:r,eventType:i,data:s}=t.data,a=this.handlersMap[i];if(!a?.size)return;t.ports[0].postMessage({status:"ack",eventId:r,eventType:i});let c=Array.from(a).map(async h=>h(t.origin,s)),u=await NI(c);t.ports[0].postMessage({status:"done",eventId:r,eventType:i,response:u})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};Io.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function yp(n="",e=10){let t="";for(let r=0;r<e;r++)t+=Math.floor(Math.random()*10);return n+t}/**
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
 */var Qc=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,r=50){let i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let s,a;return new Promise((c,u)=>{let h=yp("",20);i.port1.start();let g=setTimeout(()=>{u(new Error("unsupported_event"))},r);a={messageChannel:i,onMessage(_){let T=_;if(T.data.eventId===h)switch(T.data.status){case"ack":clearTimeout(g),s=setTimeout(()=>{u(new Error("timeout"))},3e3);break;case"done":clearTimeout(s),c(T.data.response);break;default:clearTimeout(g),clearTimeout(s),u(new Error("invalid_response"));break}}},this.handlers.add(a),i.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:h,data:t},[i.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Hf(){return window}/**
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
 */function wp(){return typeof Hf().WorkerGlobalScope<"u"&&typeof Hf().importScripts=="function"}async function xI(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function OI(){return navigator?.serviceWorker?.controller||null}function VI(){return wp()?self:null}/**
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
 */var Ip="firebaseLocalStorageDb",MI=1,vo="firebaseLocalStorage",vp="fbase_key",Zn=class{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}};function Ro(n,e){return n.transaction([vo],e?"readwrite":"readonly").objectStore(vo)}function LI(){let n=indexedDB.deleteDatabase(Ip);return new Zn(n).toPromise()}function Jc(){let n=indexedDB.open(Ip,MI);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{let r=n.result;try{r.createObjectStore(vo,{keyPath:vp})}catch(i){t(i)}}),n.addEventListener("success",async()=>{let r=n.result;r.objectStoreNames.contains(vo)?e(r):(r.close(),await LI(),e(await Jc()))})})}async function Qf(n,e,t){let r=Ro(n,!0).put({[vp]:e,value:t});return new Zn(r).toPromise()}async function FI(n,e){let t=Ro(n,!1).get(e),r=await new Zn(t).toPromise();return r===void 0?null:r.value}function Jf(n,e){let t=Ro(n,!0).delete(e);return new Zn(t).toPromise()}var UI=800,BI=3,Yc=class{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Jc(),this.db)}async _withRetries(e){let t=0;for(;;)try{let r=await this._openDb();return await e(r)}catch(r){if(t++>BI)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return wp()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Io._getInstance(VI()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await xI(),!this.activeServiceWorker)return;this.sender=new Qc(this.activeServiceWorker);let e=await this.sender._send("ping",{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||OI()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;let e=await Jc();return await Qf(e,_o,"1"),await Jf(e,_o),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(r=>Qf(r,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){let t=await this._withRetries(r=>FI(r,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>Jf(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){let e=await this._withRetries(i=>{let s=Ro(i,!1).getAll();return new Zn(s).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];let t=[],r=new Set;if(e.length!==0)for(let{fbase_key:i,value:s}of e)r.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(s)&&(this.notifyListeners(i,s),t.push(i));for(let i of Object.keys(this.localCache))this.localCache[i]&&!r.has(i)&&(this.notifyListeners(i,null),t.push(i));return t}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let i of Array.from(r))i(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),UI)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}};Yc.type="LOCAL";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Yf(n,e){return ut(n,"POST","/v2/accounts/mfaSignIn:start",Ze(n,e))}function qI(n,e){return ut(n,"POST","/v2/accounts/mfaSignIn:finalize",Ze(n,e))}function jI(n,e){return ut(n,"POST","/v2/accounts/mfaSignIn:finalize",Ze(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var v0=cI("rcb"),E0=new Qn(3e4,6e4);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var so="recaptcha";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function zI(n,e,t){if(!n._getRecaptchaConfig())try{await lI(n)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let r;if(typeof e=="string"?r={phoneNumber:e}:r=e,"session"in r){let i=r.session;if("phoneNumber"in r){oe(i.type==="enroll",n,"internal-error");let s={idToken:i.credential,phoneEnrollmentInfo:{phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await qi(n,s,"mfaSmsEnrollment",async(h,g)=>{if(g.phoneEnrollmentInfo.captchaResponse===Bi){oe(t?.type===so,h,"argument-error");let _=await Mc(h,g,t);return Wf(h,_)}return Wf(h,g)},"PHONE_PROVIDER").catch(h=>Promise.reject(h))).phoneSessionInfo.sessionInfo}else{oe(i.type==="signin",n,"internal-error");let s=r.multiFactorHint?.uid||r.multiFactorUid;oe(s,n,"missing-multi-factor-info");let a={mfaPendingCredential:i.credential,mfaEnrollmentId:s,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await qi(n,a,"mfaSmsSignIn",async(g,_)=>{if(_.phoneSignInInfo.captchaResponse===Bi){oe(t?.type===so,g,"argument-error");let T=await Mc(g,_,t);return Yf(g,T)}return Yf(g,_)},"PHONE_PROVIDER").catch(g=>Promise.reject(g))).phoneResponseInfo.sessionInfo}}else{let i={phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await qi(n,i,"sendVerificationCode",async(u,h)=>{if(h.captchaResponse===Bi){oe(t?.type===so,u,"argument-error");let g=await Mc(u,h,t);return $f(u,g)}return $f(u,h)},"PHONE_PROVIDER").catch(u=>Promise.reject(u))).sessionInfo}}finally{t?._reset()}}async function Mc(n,e,t){oe(t.type===so,n,"argument-error");let r=await t.verify();oe(typeof r=="string",n,"argument-error");let i={...e};if("phoneEnrollmentInfo"in i){let s=i.phoneEnrollmentInfo.phoneNumber,a=i.phoneEnrollmentInfo.captchaResponse,c=i.phoneEnrollmentInfo.clientType,u=i.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(i,{phoneEnrollmentInfo:{phoneNumber:s,recaptchaToken:r,captchaResponse:a,clientType:c,recaptchaVersion:u}}),i}else if("phoneSignInInfo"in i){let s=i.phoneSignInInfo.captchaResponse,a=i.phoneSignInInfo.clientType,c=i.phoneSignInInfo.recaptchaVersion;return Object.assign(i,{phoneSignInInfo:{recaptchaToken:r,captchaResponse:s,clientType:a,recaptchaVersion:c}}),i}else return Object.assign(i,{recaptchaToken:r}),i}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yi=class n{constructor(e){this.providerId=n.PROVIDER_ID,this.auth=Dr(e)}verifyPhoneNumber(e,t){return zI(this.auth,e,Ge(t))}static credential(e,t){return $i._fromVerification(e,t)}static credentialFromResult(e){let t=e;return n.credentialFromTaggedObject(t)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:r}=e;return t&&r?$i._fromTokenResponse(t,r):null}};Yi.PROVIDER_ID="phone";Yi.PHONE_SIGN_IN_METHOD="phone";/**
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
 */var Xi=class extends Jn{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return kr(e,this._buildIdpRequest())}_linkToIdToken(e,t){return kr(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return kr(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function GI(n){return gp(n.auth,new Xi(n),n.bypassAuthState)}function $I(n){let{auth:e,user:t}=n;return oe(t,e,"internal-error"),bI(t,new Xi(n),n.bypassAuthState)}async function KI(n){let{auth:e,user:t}=n;return oe(t,e,"internal-error"),TI(t,new Xi(n),n.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xc=class{constructor(e,t,r,i,s=!1){this.auth=e,this.resolver=r,this.user=i,this.bypassAuthState=s,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){let{urlResponse:t,sessionId:r,postBody:i,tenantId:s,error:a,type:c}=e;if(a){this.reject(a);return}let u={auth:this.auth,requestUri:t,sessionId:r,tenantId:s||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(u))}catch(h){this.reject(h)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return GI;case"linkViaPopup":case"linkViaRedirect":return KI;case"reauthViaPopup":case"reauthViaRedirect":return $I;default:Qt(this.auth,"internal-error")}}resolve(e){Hn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){Hn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var WI=new Qn(2e3,1e4);var Zc=class n extends Xc{constructor(e,t,r,i,s){super(e,t,i,s),this.provider=r,this.authWindow=null,this.pollId=null,n.currentPopupAction&&n.currentPopupAction.cancel(),n.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return oe(e,this.auth,"internal-error"),e}async onExecution(){Hn(this.filter.length===1,"Popup operations only handle one event");let e=yp();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(Pr(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(Pr(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,n.currentPopupAction=null}pollUserCancellation(){let e=()=>{if(this.authWindow?.window?.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Pr(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,WI.get())};e()}};Zc.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var T0=600*1e3;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var b0=new Qn(3e4,6e4);/**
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
 */var A0=new Qn(5e3,15e3);/**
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
 */var S0=encodeURIComponent("fac");/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Eo=class{constructor(e){this.factorId=e}_process(e,t,r){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,r);case"signin":return this._finalizeSignIn(e,t.credential);default:return Ut("unexpected MultiFactorSessionType")}}},eu=class n extends Eo{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new n(e)}_finalizeEnroll(e,t,r){return SI(e,{idToken:t,displayName:r,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return qI(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},To=class{constructor(){}static assertion(e){return eu._fromCredential(e)}};To.FACTOR_ID="phone";var bo=class{static assertionForEnrollment(e,t){return Ao._fromSecret(e,t)}static assertionForSignIn(e,t){return Ao._fromEnrollmentId(e,t)}static async generateSecret(e){let t=e;oe(typeof t.user?.auth<"u","internal-error");let r=await RI(t.user.auth,{idToken:t.credential,totpEnrollmentInfo:{}});return So._fromStartTotpMfaEnrollmentResponse(r,t.user.auth)}};bo.FACTOR_ID="totp";var Ao=class n extends Eo{constructor(e,t,r){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=r}static _fromSecret(e,t){return new n(t,void 0,e)}static _fromEnrollmentId(e,t){return new n(t,e)}async _finalizeEnroll(e,t,r){return oe(typeof this.secret<"u",e,"argument-error"),PI(e,{idToken:t,displayName:r,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){oe(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let r={verificationCode:this.otp};return jI(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:r})}},So=class n{constructor(e,t,r,i,s,a,c){this.sessionInfo=a,this.auth=c,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=r,this.codeIntervalSeconds=i,this.enrollmentCompletionDeadline=s}static _fromStartTotpMfaEnrollmentResponse(e,t){return new n(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){let r=!1;return(ro(e)||ro(t))&&(r=!0),r&&(ro(e)&&(e=this.auth.currentUser?.email||"unknownuser"),ro(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function ro(n){return typeof n>"u"||n?.length===0}var Xf="@firebase/auth",Zf="1.11.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var tu=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(r=>{e(r?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){oe(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function HI(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function QI(n){yn(new At("auth",(e,{options:t})=>{let r=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),s=e.getProvider("app-check-internal"),{apiKey:a,authDomain:c}=r.options;oe(a&&!a.includes(":"),"invalid-api-key",{appName:r.name});let u={apiKey:a,authDomain:c,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:pp(n)},h=new jc(r,i,s,u);return hI(h,t),h},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider("auth-internal").initialize()})),yn(new At("auth-internal",e=>{let t=Dr(e.getProvider("auth").getImmediate());return(r=>new tu(r))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),Dt(Xf,Zf,HI(n)),Dt(Xf,Zf,"esm2020")}/**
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
 */var JI=300,R0=pf("authIdTokenMaxAge")||JI;function YI(){return document.getElementsByTagName("head")?.[0]??document}sI({loadJS(n){return new Promise((e,t)=>{let r=document.createElement("script");r.setAttribute("src",n),r.onload=e,r.onerror=i=>{let s=Pr("internal-error");s.customData=i,t(s)},r.type="text/javascript",r.charset="UTF-8",YI().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});QI("Browser");var Ep=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},Tp={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Jt,uu;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(p,d){function f(){}f.prototype=d.prototype,p.F=d.prototype,p.prototype=new f,p.prototype.constructor=p,p.D=function(y,w,b){for(var E=Array(arguments.length-2),$=2;$<arguments.length;$++)E[$-2]=arguments[$];return d.prototype[w].apply(y,E)}}function t(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(r,t),r.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(p,d,f){f||(f=0);let y=Array(16);if(typeof d=="string")for(var w=0;w<16;++w)y[w]=d.charCodeAt(f++)|d.charCodeAt(f++)<<8|d.charCodeAt(f++)<<16|d.charCodeAt(f++)<<24;else for(w=0;w<16;++w)y[w]=d[f++]|d[f++]<<8|d[f++]<<16|d[f++]<<24;d=p.g[0],f=p.g[1],w=p.g[2];let b=p.g[3],E;E=d+(b^f&(w^b))+y[0]+3614090360&4294967295,d=f+(E<<7&4294967295|E>>>25),E=b+(w^d&(f^w))+y[1]+3905402710&4294967295,b=d+(E<<12&4294967295|E>>>20),E=w+(f^b&(d^f))+y[2]+606105819&4294967295,w=b+(E<<17&4294967295|E>>>15),E=f+(d^w&(b^d))+y[3]+3250441966&4294967295,f=w+(E<<22&4294967295|E>>>10),E=d+(b^f&(w^b))+y[4]+4118548399&4294967295,d=f+(E<<7&4294967295|E>>>25),E=b+(w^d&(f^w))+y[5]+1200080426&4294967295,b=d+(E<<12&4294967295|E>>>20),E=w+(f^b&(d^f))+y[6]+2821735955&4294967295,w=b+(E<<17&4294967295|E>>>15),E=f+(d^w&(b^d))+y[7]+4249261313&4294967295,f=w+(E<<22&4294967295|E>>>10),E=d+(b^f&(w^b))+y[8]+1770035416&4294967295,d=f+(E<<7&4294967295|E>>>25),E=b+(w^d&(f^w))+y[9]+2336552879&4294967295,b=d+(E<<12&4294967295|E>>>20),E=w+(f^b&(d^f))+y[10]+4294925233&4294967295,w=b+(E<<17&4294967295|E>>>15),E=f+(d^w&(b^d))+y[11]+2304563134&4294967295,f=w+(E<<22&4294967295|E>>>10),E=d+(b^f&(w^b))+y[12]+1804603682&4294967295,d=f+(E<<7&4294967295|E>>>25),E=b+(w^d&(f^w))+y[13]+4254626195&4294967295,b=d+(E<<12&4294967295|E>>>20),E=w+(f^b&(d^f))+y[14]+2792965006&4294967295,w=b+(E<<17&4294967295|E>>>15),E=f+(d^w&(b^d))+y[15]+1236535329&4294967295,f=w+(E<<22&4294967295|E>>>10),E=d+(w^b&(f^w))+y[1]+4129170786&4294967295,d=f+(E<<5&4294967295|E>>>27),E=b+(f^w&(d^f))+y[6]+3225465664&4294967295,b=d+(E<<9&4294967295|E>>>23),E=w+(d^f&(b^d))+y[11]+643717713&4294967295,w=b+(E<<14&4294967295|E>>>18),E=f+(b^d&(w^b))+y[0]+3921069994&4294967295,f=w+(E<<20&4294967295|E>>>12),E=d+(w^b&(f^w))+y[5]+3593408605&4294967295,d=f+(E<<5&4294967295|E>>>27),E=b+(f^w&(d^f))+y[10]+38016083&4294967295,b=d+(E<<9&4294967295|E>>>23),E=w+(d^f&(b^d))+y[15]+3634488961&4294967295,w=b+(E<<14&4294967295|E>>>18),E=f+(b^d&(w^b))+y[4]+3889429448&4294967295,f=w+(E<<20&4294967295|E>>>12),E=d+(w^b&(f^w))+y[9]+568446438&4294967295,d=f+(E<<5&4294967295|E>>>27),E=b+(f^w&(d^f))+y[14]+3275163606&4294967295,b=d+(E<<9&4294967295|E>>>23),E=w+(d^f&(b^d))+y[3]+4107603335&4294967295,w=b+(E<<14&4294967295|E>>>18),E=f+(b^d&(w^b))+y[8]+1163531501&4294967295,f=w+(E<<20&4294967295|E>>>12),E=d+(w^b&(f^w))+y[13]+2850285829&4294967295,d=f+(E<<5&4294967295|E>>>27),E=b+(f^w&(d^f))+y[2]+4243563512&4294967295,b=d+(E<<9&4294967295|E>>>23),E=w+(d^f&(b^d))+y[7]+1735328473&4294967295,w=b+(E<<14&4294967295|E>>>18),E=f+(b^d&(w^b))+y[12]+2368359562&4294967295,f=w+(E<<20&4294967295|E>>>12),E=d+(f^w^b)+y[5]+4294588738&4294967295,d=f+(E<<4&4294967295|E>>>28),E=b+(d^f^w)+y[8]+2272392833&4294967295,b=d+(E<<11&4294967295|E>>>21),E=w+(b^d^f)+y[11]+1839030562&4294967295,w=b+(E<<16&4294967295|E>>>16),E=f+(w^b^d)+y[14]+4259657740&4294967295,f=w+(E<<23&4294967295|E>>>9),E=d+(f^w^b)+y[1]+2763975236&4294967295,d=f+(E<<4&4294967295|E>>>28),E=b+(d^f^w)+y[4]+1272893353&4294967295,b=d+(E<<11&4294967295|E>>>21),E=w+(b^d^f)+y[7]+4139469664&4294967295,w=b+(E<<16&4294967295|E>>>16),E=f+(w^b^d)+y[10]+3200236656&4294967295,f=w+(E<<23&4294967295|E>>>9),E=d+(f^w^b)+y[13]+681279174&4294967295,d=f+(E<<4&4294967295|E>>>28),E=b+(d^f^w)+y[0]+3936430074&4294967295,b=d+(E<<11&4294967295|E>>>21),E=w+(b^d^f)+y[3]+3572445317&4294967295,w=b+(E<<16&4294967295|E>>>16),E=f+(w^b^d)+y[6]+76029189&4294967295,f=w+(E<<23&4294967295|E>>>9),E=d+(f^w^b)+y[9]+3654602809&4294967295,d=f+(E<<4&4294967295|E>>>28),E=b+(d^f^w)+y[12]+3873151461&4294967295,b=d+(E<<11&4294967295|E>>>21),E=w+(b^d^f)+y[15]+530742520&4294967295,w=b+(E<<16&4294967295|E>>>16),E=f+(w^b^d)+y[2]+3299628645&4294967295,f=w+(E<<23&4294967295|E>>>9),E=d+(w^(f|~b))+y[0]+4096336452&4294967295,d=f+(E<<6&4294967295|E>>>26),E=b+(f^(d|~w))+y[7]+1126891415&4294967295,b=d+(E<<10&4294967295|E>>>22),E=w+(d^(b|~f))+y[14]+2878612391&4294967295,w=b+(E<<15&4294967295|E>>>17),E=f+(b^(w|~d))+y[5]+4237533241&4294967295,f=w+(E<<21&4294967295|E>>>11),E=d+(w^(f|~b))+y[12]+1700485571&4294967295,d=f+(E<<6&4294967295|E>>>26),E=b+(f^(d|~w))+y[3]+2399980690&4294967295,b=d+(E<<10&4294967295|E>>>22),E=w+(d^(b|~f))+y[10]+4293915773&4294967295,w=b+(E<<15&4294967295|E>>>17),E=f+(b^(w|~d))+y[1]+2240044497&4294967295,f=w+(E<<21&4294967295|E>>>11),E=d+(w^(f|~b))+y[8]+1873313359&4294967295,d=f+(E<<6&4294967295|E>>>26),E=b+(f^(d|~w))+y[15]+4264355552&4294967295,b=d+(E<<10&4294967295|E>>>22),E=w+(d^(b|~f))+y[6]+2734768916&4294967295,w=b+(E<<15&4294967295|E>>>17),E=f+(b^(w|~d))+y[13]+1309151649&4294967295,f=w+(E<<21&4294967295|E>>>11),E=d+(w^(f|~b))+y[4]+4149444226&4294967295,d=f+(E<<6&4294967295|E>>>26),E=b+(f^(d|~w))+y[11]+3174756917&4294967295,b=d+(E<<10&4294967295|E>>>22),E=w+(d^(b|~f))+y[2]+718787259&4294967295,w=b+(E<<15&4294967295|E>>>17),E=f+(b^(w|~d))+y[9]+3951481745&4294967295,p.g[0]=p.g[0]+d&4294967295,p.g[1]=p.g[1]+(w+(E<<21&4294967295|E>>>11))&4294967295,p.g[2]=p.g[2]+w&4294967295,p.g[3]=p.g[3]+b&4294967295}r.prototype.v=function(p,d){d===void 0&&(d=p.length);let f=d-this.blockSize,y=this.C,w=this.h,b=0;for(;b<d;){if(w==0)for(;b<=f;)i(this,p,b),b+=this.blockSize;if(typeof p=="string"){for(;b<d;)if(y[w++]=p.charCodeAt(b++),w==this.blockSize){i(this,y),w=0;break}}else for(;b<d;)if(y[w++]=p[b++],w==this.blockSize){i(this,y),w=0;break}}this.h=w,this.o+=d},r.prototype.A=function(){var p=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);p[0]=128;for(var d=1;d<p.length-8;++d)p[d]=0;d=this.o*8;for(var f=p.length-8;f<p.length;++f)p[f]=d&255,d/=256;for(this.v(p),p=Array(16),d=0,f=0;f<4;++f)for(let y=0;y<32;y+=8)p[d++]=this.g[f]>>>y&255;return p};function s(p,d){var f=c;return Object.prototype.hasOwnProperty.call(f,p)?f[p]:f[p]=d(p)}function a(p,d){this.h=d;let f=[],y=!0;for(let w=p.length-1;w>=0;w--){let b=p[w]|0;y&&b==d||(f[w]=b,y=!1)}this.g=f}var c={};function u(p){return-128<=p&&p<128?s(p,function(d){return new a([d|0],d<0?-1:0)}):new a([p|0],p<0?-1:0)}function h(p){if(isNaN(p)||!isFinite(p))return _;if(p<0)return k(h(-p));let d=[],f=1;for(let y=0;p>=f;y++)d[y]=p/f|0,f*=4294967296;return new a(d,0)}function g(p,d){if(p.length==0)throw Error("number format error: empty string");if(d=d||10,d<2||36<d)throw Error("radix out of range: "+d);if(p.charAt(0)=="-")return k(g(p.substring(1),d));if(p.indexOf("-")>=0)throw Error('number format error: interior "-" character');let f=h(Math.pow(d,8)),y=_;for(let b=0;b<p.length;b+=8){var w=Math.min(8,p.length-b);let E=parseInt(p.substring(b,b+w),d);w<8?(w=h(Math.pow(d,w)),y=y.j(w).add(h(E))):(y=y.j(f),y=y.add(h(E)))}return y}var _=u(0),T=u(1),A=u(16777216);n=a.prototype,n.m=function(){if(C(this))return-k(this).m();let p=0,d=1;for(let f=0;f<this.g.length;f++){let y=this.i(f);p+=(y>=0?y:4294967296+y)*d,d*=4294967296}return p},n.toString=function(p){if(p=p||10,p<2||36<p)throw Error("radix out of range: "+p);if(S(this))return"0";if(C(this))return"-"+k(this).toString(p);let d=h(Math.pow(p,6));var f=this;let y="";for(;;){let w=D(f,d).g;f=q(f,w.j(d));let b=((f.g.length>0?f.g[0]:f.h)>>>0).toString(p);if(f=w,S(f))return b+y;for(;b.length<6;)b="0"+b;y=b+y}},n.i=function(p){return p<0?0:p<this.g.length?this.g[p]:this.h};function S(p){if(p.h!=0)return!1;for(let d=0;d<p.g.length;d++)if(p.g[d]!=0)return!1;return!0}function C(p){return p.h==-1}n.l=function(p){return p=q(this,p),C(p)?-1:S(p)?0:1};function k(p){let d=p.g.length,f=[];for(let y=0;y<d;y++)f[y]=~p.g[y];return new a(f,~p.h).add(T)}n.abs=function(){return C(this)?k(this):this},n.add=function(p){let d=Math.max(this.g.length,p.g.length),f=[],y=0;for(let w=0;w<=d;w++){let b=y+(this.i(w)&65535)+(p.i(w)&65535),E=(b>>>16)+(this.i(w)>>>16)+(p.i(w)>>>16);y=E>>>16,b&=65535,E&=65535,f[w]=E<<16|b}return new a(f,f[f.length-1]&-2147483648?-1:0)};function q(p,d){return p.add(k(d))}n.j=function(p){if(S(this)||S(p))return _;if(C(this))return C(p)?k(this).j(k(p)):k(k(this).j(p));if(C(p))return k(this.j(k(p)));if(this.l(A)<0&&p.l(A)<0)return h(this.m()*p.m());let d=this.g.length+p.g.length,f=[];for(var y=0;y<2*d;y++)f[y]=0;for(y=0;y<this.g.length;y++)for(let w=0;w<p.g.length;w++){let b=this.i(y)>>>16,E=this.i(y)&65535,$=p.i(w)>>>16,K=p.i(w)&65535;f[2*y+2*w]+=E*K,N(f,2*y+2*w),f[2*y+2*w+1]+=b*K,N(f,2*y+2*w+1),f[2*y+2*w+1]+=E*$,N(f,2*y+2*w+1),f[2*y+2*w+2]+=b*$,N(f,2*y+2*w+2)}for(p=0;p<d;p++)f[p]=f[2*p+1]<<16|f[2*p];for(p=d;p<2*d;p++)f[p]=0;return new a(f,0)};function N(p,d){for(;(p[d]&65535)!=p[d];)p[d+1]+=p[d]>>>16,p[d]&=65535,d++}function L(p,d){this.g=p,this.h=d}function D(p,d){if(S(d))throw Error("division by zero");if(S(p))return new L(_,_);if(C(p))return d=D(k(p),d),new L(k(d.g),k(d.h));if(C(d))return d=D(p,k(d)),new L(k(d.g),d.h);if(p.g.length>30){if(C(p)||C(d))throw Error("slowDivide_ only works with positive integers.");for(var f=T,y=d;y.l(p)<=0;)f=x(f),y=x(y);var w=v(f,1),b=v(y,1);for(y=v(y,2),f=v(f,2);!S(y);){var E=b.add(y);E.l(p)<=0&&(w=w.add(f),b=E),y=v(y,1),f=v(f,1)}return d=q(p,w.j(d)),new L(w,d)}for(w=_;p.l(d)>=0;){for(f=Math.max(1,Math.floor(p.m()/d.m())),y=Math.ceil(Math.log(f)/Math.LN2),y=y<=48?1:Math.pow(2,y-48),b=h(f),E=b.j(d);C(E)||E.l(p)>0;)f-=y,b=h(f),E=b.j(d);S(b)&&(b=T),w=w.add(b),p=q(p,E)}return new L(w,p)}n.B=function(p){return D(this,p).h},n.and=function(p){let d=Math.max(this.g.length,p.g.length),f=[];for(let y=0;y<d;y++)f[y]=this.i(y)&p.i(y);return new a(f,this.h&p.h)},n.or=function(p){let d=Math.max(this.g.length,p.g.length),f=[];for(let y=0;y<d;y++)f[y]=this.i(y)|p.i(y);return new a(f,this.h|p.h)},n.xor=function(p){let d=Math.max(this.g.length,p.g.length),f=[];for(let y=0;y<d;y++)f[y]=this.i(y)^p.i(y);return new a(f,this.h^p.h)};function x(p){let d=p.g.length+1,f=[];for(let y=0;y<d;y++)f[y]=p.i(y)<<1|p.i(y-1)>>>31;return new a(f,p.h)}function v(p,d){let f=d>>5;d%=32;let y=p.g.length-f,w=[];for(let b=0;b<y;b++)w[b]=d>0?p.i(b+f)>>>d|p.i(b+f+1)<<32-d:p.i(b+f);return new a(w,p.h)}r.prototype.digest=r.prototype.A,r.prototype.reset=r.prototype.u,r.prototype.update=r.prototype.v,uu=Tp.Md5=r,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.B,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=h,a.fromString=g,Jt=Tp.Integer=a}).apply(typeof Ep<"u"?Ep:typeof self<"u"?self:typeof window<"u"?window:{});var Po=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},Yt={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var lu,XI,Nr,hu,Zi,ko,du,fu,pu;(function(){var n,e=Object.defineProperty;function t(o){o=[typeof globalThis=="object"&&globalThis,o,typeof window=="object"&&window,typeof self=="object"&&self,typeof Po=="object"&&Po];for(var l=0;l<o.length;++l){var m=o[l];if(m&&m.Math==Math)return m}throw Error("Cannot find global object")}var r=t(this);function i(o,l){if(l)e:{var m=r;o=o.split(".");for(var I=0;I<o.length-1;I++){var R=o[I];if(!(R in m))break e;m=m[R]}o=o[o.length-1],I=m[o],l=l(I),l!=I&&l!=null&&e(m,o,{configurable:!0,writable:!0,value:l})}}i("Symbol.dispose",function(o){return o||Symbol("Symbol.dispose")}),i("Array.prototype.values",function(o){return o||function(){return this[Symbol.iterator]()}}),i("Object.entries",function(o){return o||function(l){var m=[],I;for(I in l)Object.prototype.hasOwnProperty.call(l,I)&&m.push([I,l[I]]);return m}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var s=s||{},a=this||self;function c(o){var l=typeof o;return l=="object"&&o!=null||l=="function"}function u(o,l,m){return o.call.apply(o.bind,arguments)}function h(o,l,m){return h=u,h.apply(null,arguments)}function g(o,l){var m=Array.prototype.slice.call(arguments,1);return function(){var I=m.slice();return I.push.apply(I,arguments),o.apply(this,I)}}function _(o,l){function m(){}m.prototype=l.prototype,o.Z=l.prototype,o.prototype=new m,o.prototype.constructor=o,o.Ob=function(I,R,V){for(var W=Array(arguments.length-2),me=2;me<arguments.length;me++)W[me-2]=arguments[me];return l.prototype[R].apply(I,W)}}var T=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?o=>o&&AsyncContext.Snapshot.wrap(o):o=>o;function A(o){let l=o.length;if(l>0){let m=Array(l);for(let I=0;I<l;I++)m[I]=o[I];return m}return[]}function S(o,l){for(let I=1;I<arguments.length;I++){let R=arguments[I];var m=typeof R;if(m=m!="object"?m:R?Array.isArray(R)?"array":m:"null",m=="array"||m=="object"&&typeof R.length=="number"){m=o.length||0;let V=R.length||0;o.length=m+V;for(let W=0;W<V;W++)o[m+W]=R[W]}else o.push(R)}}class C{constructor(l,m){this.i=l,this.j=m,this.h=0,this.g=null}get(){let l;return this.h>0?(this.h--,l=this.g,this.g=l.next,l.next=null):l=this.i(),l}}function k(o){a.setTimeout(()=>{throw o},0)}function q(){var o=p;let l=null;return o.g&&(l=o.g,o.g=o.g.next,o.g||(o.h=null),l.next=null),l}class N{constructor(){this.h=this.g=null}add(l,m){let I=L.get();I.set(l,m),this.h?this.h.next=I:this.g=I,this.h=I}}var L=new C(()=>new D,o=>o.reset());class D{constructor(){this.next=this.g=this.h=null}set(l,m){this.h=l,this.g=m,this.next=null}reset(){this.next=this.g=this.h=null}}let x,v=!1,p=new N,d=()=>{let o=Promise.resolve(void 0);x=()=>{o.then(f)}};function f(){for(var o;o=q();){try{o.h.call(o.g)}catch(m){k(m)}var l=L;l.j(o),l.h<100&&(l.h++,o.next=l.g,l.g=o)}v=!1}function y(){this.u=this.u,this.C=this.C}y.prototype.u=!1,y.prototype.dispose=function(){this.u||(this.u=!0,this.N())},y.prototype[Symbol.dispose]=function(){this.dispose()},y.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function w(o,l){this.type=o,this.g=this.target=l,this.defaultPrevented=!1}w.prototype.h=function(){this.defaultPrevented=!0};var b=(function(){if(!a.addEventListener||!Object.defineProperty)return!1;var o=!1,l=Object.defineProperty({},"passive",{get:function(){o=!0}});try{let m=()=>{};a.addEventListener("test",m,l),a.removeEventListener("test",m,l)}catch{}return o})();function E(o){return/^[\s\xa0]*$/.test(o)}function $(o,l){w.call(this,o?o.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,o&&this.init(o,l)}_($,w),$.prototype.init=function(o,l){let m=this.type=o.type,I=o.changedTouches&&o.changedTouches.length?o.changedTouches[0]:null;this.target=o.target||o.srcElement,this.g=l,l=o.relatedTarget,l||(m=="mouseover"?l=o.fromElement:m=="mouseout"&&(l=o.toElement)),this.relatedTarget=l,I?(this.clientX=I.clientX!==void 0?I.clientX:I.pageX,this.clientY=I.clientY!==void 0?I.clientY:I.pageY,this.screenX=I.screenX||0,this.screenY=I.screenY||0):(this.clientX=o.clientX!==void 0?o.clientX:o.pageX,this.clientY=o.clientY!==void 0?o.clientY:o.pageY,this.screenX=o.screenX||0,this.screenY=o.screenY||0),this.button=o.button,this.key=o.key||"",this.ctrlKey=o.ctrlKey,this.altKey=o.altKey,this.shiftKey=o.shiftKey,this.metaKey=o.metaKey,this.pointerId=o.pointerId||0,this.pointerType=o.pointerType,this.state=o.state,this.i=o,o.defaultPrevented&&$.Z.h.call(this)},$.prototype.h=function(){$.Z.h.call(this);let o=this.i;o.preventDefault?o.preventDefault():o.returnValue=!1};var K="closure_listenable_"+(Math.random()*1e6|0),ae=0;function X(o,l,m,I,R){this.listener=o,this.proxy=null,this.src=l,this.type=m,this.capture=!!I,this.ha=R,this.key=++ae,this.da=this.fa=!1}function Ie(o){o.da=!0,o.listener=null,o.proxy=null,o.src=null,o.ha=null}function re(o,l,m){for(let I in o)l.call(m,o[I],I,o)}function ue(o,l){for(let m in o)l.call(void 0,o[m],m,o)}function Z(o){let l={};for(let m in o)l[m]=o[m];return l}let Ve="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function be(o,l){let m,I;for(let R=1;R<arguments.length;R++){I=arguments[R];for(m in I)o[m]=I[m];for(let V=0;V<Ve.length;V++)m=Ve[V],Object.prototype.hasOwnProperty.call(I,m)&&(o[m]=I[m])}}function Me(o){this.src=o,this.g={},this.h=0}Me.prototype.add=function(o,l,m,I,R){let V=o.toString();o=this.g[V],o||(o=this.g[V]=[],this.h++);let W=O(o,l,I,R);return W>-1?(l=o[W],m||(l.fa=!1)):(l=new X(l,this.src,V,!!I,R),l.fa=m,o.push(l)),l};function U(o,l){let m=l.type;if(m in o.g){var I=o.g[m],R=Array.prototype.indexOf.call(I,l,void 0),V;(V=R>=0)&&Array.prototype.splice.call(I,R,1),V&&(Ie(l),o.g[m].length==0&&(delete o.g[m],o.h--))}}function O(o,l,m,I){for(let R=0;R<o.length;++R){let V=o[R];if(!V.da&&V.listener==l&&V.capture==!!m&&V.ha==I)return R}return-1}var P="closure_lm_"+(Math.random()*1e6|0),F={};function M(o,l,m,I,R){if(I&&I.once)return H(o,l,m,I,R);if(Array.isArray(l)){for(let V=0;V<l.length;V++)M(o,l[V],m,I,R);return null}return m=ht(m),o&&o[K]?o.J(l,m,c(I)?!!I.capture:!!I,R):z(o,l,m,!1,I,R)}function z(o,l,m,I,R,V){if(!l)throw Error("Invalid event type");let W=c(R)?!!R.capture:!!R,me=fe(o);if(me||(o[P]=me=new Me(o)),m=me.add(l,m,I,W,V),m.proxy)return m;if(I=J(),m.proxy=I,I.src=o,I.listener=m,o.addEventListener)b||(R=W),R===void 0&&(R=!1),o.addEventListener(l.toString(),I,R);else if(o.attachEvent)o.attachEvent(ee(l.toString()),I);else if(o.addListener&&o.removeListener)o.addListener(I);else throw Error("addEventListener and attachEvent are unavailable.");return m}function J(){function o(m){return l.call(o.src,o.listener,m)}let l=he;return o}function H(o,l,m,I,R){if(Array.isArray(l)){for(let V=0;V<l.length;V++)H(o,l[V],m,I,R);return null}return m=ht(m),o&&o[K]?o.K(l,m,c(I)?!!I.capture:!!I,R):z(o,l,m,!0,I,R)}function ne(o,l,m,I,R){if(Array.isArray(l))for(var V=0;V<l.length;V++)ne(o,l[V],m,I,R);else I=c(I)?!!I.capture:!!I,m=ht(m),o&&o[K]?(o=o.i,V=String(l).toString(),V in o.g&&(l=o.g[V],m=O(l,m,I,R),m>-1&&(Ie(l[m]),Array.prototype.splice.call(l,m,1),l.length==0&&(delete o.g[V],o.h--)))):o&&(o=fe(o))&&(l=o.g[l.toString()],o=-1,l&&(o=O(l,m,I,R)),(m=o>-1?l[o]:null)&&te(m))}function te(o){if(typeof o!="number"&&o&&!o.da){var l=o.src;if(l&&l[K])U(l.i,o);else{var m=o.type,I=o.proxy;l.removeEventListener?l.removeEventListener(m,I,o.capture):l.detachEvent?l.detachEvent(ee(m),I):l.addListener&&l.removeListener&&l.removeListener(I),(m=fe(l))?(U(m,o),m.h==0&&(m.src=null,l[P]=null)):Ie(o)}}}function ee(o){return o in F?F[o]:F[o]="on"+o}function he(o,l){if(o.da)o=!0;else{l=new $(l,this);let m=o.listener,I=o.ha||o.src;o.fa&&te(o),o=m.call(I,l)}return o}function fe(o){return o=o[P],o instanceof Me?o:null}var Ce="__closure_events_fn_"+(Math.random()*1e9>>>0);function ht(o){return typeof o=="function"?o:(o[Ce]||(o[Ce]=function(l){return o.handleEvent(l)}),o[Ce])}function Ae(){y.call(this),this.i=new Me(this),this.M=this,this.G=null}_(Ae,y),Ae.prototype[K]=!0,Ae.prototype.removeEventListener=function(o,l,m,I){ne(this,o,l,m,I)};function xe(o,l){var m,I=o.G;if(I)for(m=[];I;I=I.G)m.push(I);if(o=o.M,I=l.type||l,typeof l=="string")l=new w(l,o);else if(l instanceof w)l.target=l.target||o;else{var R=l;l=new w(I,o),be(l,R)}R=!0;let V,W;if(m)for(W=m.length-1;W>=0;W--)V=l.g=m[W],R=De(V,I,!0,l)&&R;if(V=l.g=o,R=De(V,I,!0,l)&&R,R=De(V,I,!1,l)&&R,m)for(W=0;W<m.length;W++)V=l.g=m[W],R=De(V,I,!1,l)&&R}Ae.prototype.N=function(){if(Ae.Z.N.call(this),this.i){var o=this.i;for(let l in o.g){let m=o.g[l];for(let I=0;I<m.length;I++)Ie(m[I]);delete o.g[l],o.h--}}this.G=null},Ae.prototype.J=function(o,l,m,I){return this.i.add(String(o),l,!1,m,I)},Ae.prototype.K=function(o,l,m,I){return this.i.add(String(o),l,!0,m,I)};function De(o,l,m,I){if(l=o.i.g[String(l)],!l)return!0;l=l.concat();let R=!0;for(let V=0;V<l.length;++V){let W=l[V];if(W&&!W.da&&W.capture==m){let me=W.listener,Qe=W.ha||W.src;W.fa&&U(o.i,W),R=me.call(Qe,I)!==!1&&R}}return R&&!I.defaultPrevented}function Tt(o,l){if(typeof o!="function")if(o&&typeof o.handleEvent=="function")o=h(o.handleEvent,o);else throw Error("Invalid listener argument");return Number(l)>2147483647?-1:a.setTimeout(o,l||0)}function qe(o){o.g=Tt(()=>{o.g=null,o.i&&(o.i=!1,qe(o))},o.l);let l=o.h;o.h=null,o.m.apply(null,l)}class nt extends y{constructor(l,m){super(),this.m=l,this.l=m,this.h=null,this.i=!1,this.g=null}j(l){this.h=arguments,this.g?this.i=!0:qe(this)}N(){super.N(),this.g&&(a.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function at(o){y.call(this),this.h=o,this.g={}}_(at,y);var Ir=[];function pi(o){re(o.g,function(l,m){this.g.hasOwnProperty(m)&&te(l)},o),o.g={}}at.prototype.N=function(){at.Z.N.call(this),pi(this)},at.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var Vt=a.JSON.stringify,bt=a.JSON.parse,Fn=class{stringify(o){return a.JSON.stringify(o,void 0)}parse(o){return a.JSON.parse(o,void 0)}};function mi(){}function dd(){}var gi={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function Ka(){w.call(this,"d")}_(Ka,w);function Wa(){w.call(this,"c")}_(Wa,w);var Un={},fd=null;function Ms(){return fd=fd||new Ae}Un.Ia="serverreachability";function pd(o){w.call(this,Un.Ia,o)}_(pd,w);function _i(o){let l=Ms();xe(l,new pd(l))}Un.STAT_EVENT="statevent";function md(o,l){w.call(this,Un.STAT_EVENT,o),this.stat=l}_(md,w);function ct(o){let l=Ms();xe(l,new md(l,o))}Un.Ja="timingevent";function gd(o,l){w.call(this,Un.Ja,o),this.size=l}_(gd,w);function yi(o,l){if(typeof o!="function")throw Error("Fn must not be null and must be a function");return a.setTimeout(function(){o()},l)}function wi(){this.g=!0}wi.prototype.ua=function(){this.g=!1};function K_(o,l,m,I,R,V){o.info(function(){if(o.g)if(V){var W="",me=V.split("&");for(let Pe=0;Pe<me.length;Pe++){var Qe=me[Pe].split("=");if(Qe.length>1){let Xe=Qe[0];Qe=Qe[1];let Lt=Xe.split("_");W=Lt.length>=2&&Lt[1]=="type"?W+(Xe+"="+Qe+"&"):W+(Xe+"=redacted&")}}}else W=null;else W=V;return"XMLHTTP REQ ("+I+") [attempt "+R+"]: "+l+`
`+m+`
`+W})}function W_(o,l,m,I,R,V,W){o.info(function(){return"XMLHTTP RESP ("+I+") [ attempt "+R+"]: "+l+`
`+m+`
`+V+" "+W})}function vr(o,l,m,I){o.info(function(){return"XMLHTTP TEXT ("+l+"): "+Q_(o,m)+(I?" "+I:"")})}function H_(o,l){o.info(function(){return"TIMEOUT: "+l})}wi.prototype.info=function(){};function Q_(o,l){if(!o.g)return l;if(!l)return null;try{let V=JSON.parse(l);if(V){for(o=0;o<V.length;o++)if(Array.isArray(V[o])){var m=V[o];if(!(m.length<2)){var I=m[1];if(Array.isArray(I)&&!(I.length<1)){var R=I[0];if(R!="noop"&&R!="stop"&&R!="close")for(let W=1;W<I.length;W++)I[W]=""}}}}return Vt(V)}catch{return l}}var Ls={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},_d={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},yd;function Ha(){}_(Ha,mi),Ha.prototype.g=function(){return new XMLHttpRequest},yd=new Ha;function Ii(o){return encodeURIComponent(String(o))}function J_(o){var l=1;o=o.split(":");let m=[];for(;l>0&&o.length;)m.push(o.shift()),l--;return o.length&&m.push(o.join(":")),m}function ln(o,l,m,I){this.j=o,this.i=l,this.l=m,this.S=I||1,this.V=new at(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new wd}function wd(){this.i=null,this.g="",this.h=!1}var Id={},Qa={};function Ja(o,l,m){o.M=1,o.A=Us(Mt(l)),o.u=m,o.R=!0,vd(o,null)}function vd(o,l){o.F=Date.now(),Fs(o),o.B=Mt(o.A);var m=o.B,I=o.S;Array.isArray(I)||(I=[String(I)]),Od(m.i,"t",I),o.C=0,m=o.j.L,o.h=new wd,o.g=Xd(o.j,m?l:null,!o.u),o.P>0&&(o.O=new nt(h(o.Y,o,o.g),o.P)),l=o.V,m=o.g,I=o.ba;var R="readystatechange";Array.isArray(R)||(R&&(Ir[0]=R.toString()),R=Ir);for(let V=0;V<R.length;V++){let W=M(m,R[V],I||l.handleEvent,!1,l.h||l);if(!W)break;l.g[W.key]=W}l=o.J?Z(o.J):{},o.u?(o.v||(o.v="POST"),l["Content-Type"]="application/x-www-form-urlencoded",o.g.ea(o.B,o.v,o.u,l)):(o.v="GET",o.g.ea(o.B,o.v,null,l)),_i(),K_(o.i,o.v,o.B,o.l,o.S,o.u)}ln.prototype.ba=function(o){o=o.target;let l=this.O;l&&fn(o)==3?l.j():this.Y(o)},ln.prototype.Y=function(o){try{if(o==this.g)e:{let me=fn(this.g),Qe=this.g.ya(),Pe=this.g.ca();if(!(me<3)&&(me!=3||this.g&&(this.h.h||this.g.la()||qd(this.g)))){this.K||me!=4||Qe==7||(Qe==8||Pe<=0?_i(3):_i(2)),Ya(this);var l=this.g.ca();this.X=l;var m=Y_(this);if(this.o=l==200,W_(this.i,this.v,this.B,this.l,this.S,me,l),this.o){if(this.U&&!this.L){t:{if(this.g){var I,R=this.g;if((I=R.g?R.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!E(I)){var V=I;break t}}V=null}if(o=V)vr(this.i,this.l,o,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,Xa(this,o);else{this.o=!1,this.m=3,ct(12),Bn(this),vi(this);break e}}if(this.R){o=!0;let Xe;for(;!this.K&&this.C<m.length;)if(Xe=X_(this,m),Xe==Qa){me==4&&(this.m=4,ct(14),o=!1),vr(this.i,this.l,null,"[Incomplete Response]");break}else if(Xe==Id){this.m=4,ct(15),vr(this.i,this.l,m,"[Invalid Chunk]"),o=!1;break}else vr(this.i,this.l,Xe,null),Xa(this,Xe);if(Ed(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),me!=4||m.length!=0||this.h.h||(this.m=1,ct(16),o=!1),this.o=this.o&&o,!o)vr(this.i,this.l,m,"[Invalid Chunked Response]"),Bn(this),vi(this);else if(m.length>0&&!this.W){this.W=!0;var W=this.j;W.g==this&&W.aa&&!W.P&&(W.j.info("Great, no buffering proxy detected. Bytes received: "+m.length),sc(W),W.P=!0,ct(11))}}else vr(this.i,this.l,m,null),Xa(this,m);me==4&&Bn(this),this.o&&!this.K&&(me==4?Hd(this.j,this):(this.o=!1,Fs(this)))}else dy(this.g),l==400&&m.indexOf("Unknown SID")>0?(this.m=3,ct(12)):(this.m=0,ct(13)),Bn(this),vi(this)}}}catch{}finally{}};function Y_(o){if(!Ed(o))return o.g.la();let l=qd(o.g);if(l==="")return"";let m="",I=l.length,R=fn(o.g)==4;if(!o.h.i){if(typeof TextDecoder>"u")return Bn(o),vi(o),"";o.h.i=new a.TextDecoder}for(let V=0;V<I;V++)o.h.h=!0,m+=o.h.i.decode(l[V],{stream:!(R&&V==I-1)});return l.length=0,o.h.g+=m,o.C=0,o.h.g}function Ed(o){return o.g?o.v=="GET"&&o.M!=2&&o.j.Aa:!1}function X_(o,l){var m=o.C,I=l.indexOf(`
`,m);return I==-1?Qa:(m=Number(l.substring(m,I)),isNaN(m)?Id:(I+=1,I+m>l.length?Qa:(l=l.slice(I,I+m),o.C=I+m,l)))}ln.prototype.cancel=function(){this.K=!0,Bn(this)};function Fs(o){o.T=Date.now()+o.H,Td(o,o.H)}function Td(o,l){if(o.D!=null)throw Error("WatchDog timer not null");o.D=yi(h(o.aa,o),l)}function Ya(o){o.D&&(a.clearTimeout(o.D),o.D=null)}ln.prototype.aa=function(){this.D=null;let o=Date.now();o-this.T>=0?(H_(this.i,this.B),this.M!=2&&(_i(),ct(17)),Bn(this),this.m=2,vi(this)):Td(this,this.T-o)};function vi(o){o.j.I==0||o.K||Hd(o.j,o)}function Bn(o){Ya(o);var l=o.O;l&&typeof l.dispose=="function"&&l.dispose(),o.O=null,pi(o.V),o.g&&(l=o.g,o.g=null,l.abort(),l.dispose())}function Xa(o,l){try{var m=o.j;if(m.I!=0&&(m.g==o||Za(m.h,o))){if(!o.L&&Za(m.h,o)&&m.I==3){try{var I=m.Ba.g.parse(l)}catch{I=null}if(Array.isArray(I)&&I.length==3){var R=I;if(R[0]==0){e:if(!m.v){if(m.g)if(m.g.F+3e3<o.F)$s(m),zs(m);else break e;ic(m),ct(18)}}else m.xa=R[1],0<m.xa-m.K&&R[2]<37500&&m.F&&m.A==0&&!m.C&&(m.C=yi(h(m.Va,m),6e3));Sd(m.h)<=1&&m.ta&&(m.ta=void 0)}else jn(m,11)}else if((o.L||m.g==o)&&$s(m),!E(l))for(R=m.Ba.g.parse(l),l=0;l<R.length;l++){let Pe=R[l],Xe=Pe[0];if(!(Xe<=m.K))if(m.K=Xe,Pe=Pe[1],m.I==2)if(Pe[0]=="c"){m.M=Pe[1],m.ba=Pe[2];let Lt=Pe[3];Lt!=null&&(m.ka=Lt,m.j.info("VER="+m.ka));let zn=Pe[4];zn!=null&&(m.za=zn,m.j.info("SVER="+m.za));let pn=Pe[5];pn!=null&&typeof pn=="number"&&pn>0&&(I=1.5*pn,m.O=I,m.j.info("backChannelRequestTimeoutMs_="+I)),I=m;let mn=o.g;if(mn){let Ws=mn.g?mn.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Ws){var V=I.h;V.g||Ws.indexOf("spdy")==-1&&Ws.indexOf("quic")==-1&&Ws.indexOf("h2")==-1||(V.j=V.l,V.g=new Set,V.h&&(ec(V,V.h),V.h=null))}if(I.G){let oc=mn.g?mn.g.getResponseHeader("X-HTTP-Session-Id"):null;oc&&(I.wa=oc,Oe(I.J,I.G,oc))}}m.I=3,m.l&&m.l.ra(),m.aa&&(m.T=Date.now()-o.F,m.j.info("Handshake RTT: "+m.T+"ms")),I=m;var W=o;if(I.na=Yd(I,I.L?I.ba:null,I.W),W.L){Rd(I.h,W);var me=W,Qe=I.O;Qe&&(me.H=Qe),me.D&&(Ya(me),Fs(me)),I.g=W}else Kd(I);m.i.length>0&&Gs(m)}else Pe[0]!="stop"&&Pe[0]!="close"||jn(m,7);else m.I==3&&(Pe[0]=="stop"||Pe[0]=="close"?Pe[0]=="stop"?jn(m,7):rc(m):Pe[0]!="noop"&&m.l&&m.l.qa(Pe),m.A=0)}}_i(4)}catch{}}var Z_=class{constructor(o,l){this.g=o,this.map=l}};function bd(o){this.l=o||10,a.PerformanceNavigationTiming?(o=a.performance.getEntriesByType("navigation"),o=o.length>0&&(o[0].nextHopProtocol=="hq"||o[0].nextHopProtocol=="h2")):o=!!(a.chrome&&a.chrome.loadTimes&&a.chrome.loadTimes()&&a.chrome.loadTimes().wasFetchedViaSpdy),this.j=o?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function Ad(o){return o.h?!0:o.g?o.g.size>=o.j:!1}function Sd(o){return o.h?1:o.g?o.g.size:0}function Za(o,l){return o.h?o.h==l:o.g?o.g.has(l):!1}function ec(o,l){o.g?o.g.add(l):o.h=l}function Rd(o,l){o.h&&o.h==l?o.h=null:o.g&&o.g.has(l)&&o.g.delete(l)}bd.prototype.cancel=function(){if(this.i=Pd(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let o of this.g.values())o.cancel();this.g.clear()}};function Pd(o){if(o.h!=null)return o.i.concat(o.h.G);if(o.g!=null&&o.g.size!==0){let l=o.i;for(let m of o.g.values())l=l.concat(m.G);return l}return A(o.i)}var kd=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function ey(o,l){if(o){o=o.split("&");for(let m=0;m<o.length;m++){let I=o[m].indexOf("="),R,V=null;I>=0?(R=o[m].substring(0,I),V=o[m].substring(I+1)):R=o[m],l(R,V?decodeURIComponent(V.replace(/\+/g," ")):"")}}}function hn(o){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let l;o instanceof hn?(this.l=o.l,Ei(this,o.j),this.o=o.o,this.g=o.g,Ti(this,o.u),this.h=o.h,tc(this,Vd(o.i)),this.m=o.m):o&&(l=String(o).match(kd))?(this.l=!1,Ei(this,l[1]||"",!0),this.o=bi(l[2]||""),this.g=bi(l[3]||"",!0),Ti(this,l[4]),this.h=bi(l[5]||"",!0),tc(this,l[6]||"",!0),this.m=bi(l[7]||"")):(this.l=!1,this.i=new Si(null,this.l))}hn.prototype.toString=function(){let o=[];var l=this.j;l&&o.push(Ai(l,Cd,!0),":");var m=this.g;return(m||l=="file")&&(o.push("//"),(l=this.o)&&o.push(Ai(l,Cd,!0),"@"),o.push(Ii(m).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),m=this.u,m!=null&&o.push(":",String(m))),(m=this.h)&&(this.g&&m.charAt(0)!="/"&&o.push("/"),o.push(Ai(m,m.charAt(0)=="/"?ry:ny,!0))),(m=this.i.toString())&&o.push("?",m),(m=this.m)&&o.push("#",Ai(m,sy)),o.join("")},hn.prototype.resolve=function(o){let l=Mt(this),m=!!o.j;m?Ei(l,o.j):m=!!o.o,m?l.o=o.o:m=!!o.g,m?l.g=o.g:m=o.u!=null;var I=o.h;if(m)Ti(l,o.u);else if(m=!!o.h){if(I.charAt(0)!="/")if(this.g&&!this.h)I="/"+I;else{var R=l.h.lastIndexOf("/");R!=-1&&(I=l.h.slice(0,R+1)+I)}if(R=I,R==".."||R==".")I="";else if(R.indexOf("./")!=-1||R.indexOf("/.")!=-1){I=R.lastIndexOf("/",0)==0,R=R.split("/");let V=[];for(let W=0;W<R.length;){let me=R[W++];me=="."?I&&W==R.length&&V.push(""):me==".."?((V.length>1||V.length==1&&V[0]!="")&&V.pop(),I&&W==R.length&&V.push("")):(V.push(me),I=!0)}I=V.join("/")}else I=R}return m?l.h=I:m=o.i.toString()!=="",m?tc(l,Vd(o.i)):m=!!o.m,m&&(l.m=o.m),l};function Mt(o){return new hn(o)}function Ei(o,l,m){o.j=m?bi(l,!0):l,o.j&&(o.j=o.j.replace(/:$/,""))}function Ti(o,l){if(l){if(l=Number(l),isNaN(l)||l<0)throw Error("Bad port number "+l);o.u=l}else o.u=null}function tc(o,l,m){l instanceof Si?(o.i=l,oy(o.i,o.l)):(m||(l=Ai(l,iy)),o.i=new Si(l,o.l))}function Oe(o,l,m){o.i.set(l,m)}function Us(o){return Oe(o,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),o}function bi(o,l){return o?l?decodeURI(o.replace(/%25/g,"%2525")):decodeURIComponent(o):""}function Ai(o,l,m){return typeof o=="string"?(o=encodeURI(o).replace(l,ty),m&&(o=o.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),o):null}function ty(o){return o=o.charCodeAt(0),"%"+(o>>4&15).toString(16)+(o&15).toString(16)}var Cd=/[#\/\?@]/g,ny=/[#\?:]/g,ry=/[#\?]/g,iy=/[#\?@]/g,sy=/#/g;function Si(o,l){this.h=this.g=null,this.i=o||null,this.j=!!l}function qn(o){o.g||(o.g=new Map,o.h=0,o.i&&ey(o.i,function(l,m){o.add(decodeURIComponent(l.replace(/\+/g," ")),m)}))}n=Si.prototype,n.add=function(o,l){qn(this),this.i=null,o=Er(this,o);let m=this.g.get(o);return m||this.g.set(o,m=[]),m.push(l),this.h+=1,this};function Dd(o,l){qn(o),l=Er(o,l),o.g.has(l)&&(o.i=null,o.h-=o.g.get(l).length,o.g.delete(l))}function Nd(o,l){return qn(o),l=Er(o,l),o.g.has(l)}n.forEach=function(o,l){qn(this),this.g.forEach(function(m,I){m.forEach(function(R){o.call(l,R,I,this)},this)},this)};function xd(o,l){qn(o);let m=[];if(typeof l=="string")Nd(o,l)&&(m=m.concat(o.g.get(Er(o,l))));else for(o=Array.from(o.g.values()),l=0;l<o.length;l++)m=m.concat(o[l]);return m}n.set=function(o,l){return qn(this),this.i=null,o=Er(this,o),Nd(this,o)&&(this.h-=this.g.get(o).length),this.g.set(o,[l]),this.h+=1,this},n.get=function(o,l){return o?(o=xd(this,o),o.length>0?String(o[0]):l):l};function Od(o,l,m){Dd(o,l),m.length>0&&(o.i=null,o.g.set(Er(o,l),A(m)),o.h+=m.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";let o=[],l=Array.from(this.g.keys());for(let I=0;I<l.length;I++){var m=l[I];let R=Ii(m);m=xd(this,m);for(let V=0;V<m.length;V++){let W=R;m[V]!==""&&(W+="="+Ii(m[V])),o.push(W)}}return this.i=o.join("&")};function Vd(o){let l=new Si;return l.i=o.i,o.g&&(l.g=new Map(o.g),l.h=o.h),l}function Er(o,l){return l=String(l),o.j&&(l=l.toLowerCase()),l}function oy(o,l){l&&!o.j&&(qn(o),o.i=null,o.g.forEach(function(m,I){let R=I.toLowerCase();I!=R&&(Dd(this,I),Od(this,R,m))},o)),o.j=l}function ay(o,l){let m=new wi;if(a.Image){let I=new Image;I.onload=g(dn,m,"TestLoadImage: loaded",!0,l,I),I.onerror=g(dn,m,"TestLoadImage: error",!1,l,I),I.onabort=g(dn,m,"TestLoadImage: abort",!1,l,I),I.ontimeout=g(dn,m,"TestLoadImage: timeout",!1,l,I),a.setTimeout(function(){I.ontimeout&&I.ontimeout()},1e4),I.src=o}else l(!1)}function cy(o,l){let m=new wi,I=new AbortController,R=setTimeout(()=>{I.abort(),dn(m,"TestPingServer: timeout",!1,l)},1e4);fetch(o,{signal:I.signal}).then(V=>{clearTimeout(R),V.ok?dn(m,"TestPingServer: ok",!0,l):dn(m,"TestPingServer: server error",!1,l)}).catch(()=>{clearTimeout(R),dn(m,"TestPingServer: error",!1,l)})}function dn(o,l,m,I,R){try{R&&(R.onload=null,R.onerror=null,R.onabort=null,R.ontimeout=null),I(m)}catch{}}function uy(){this.g=new Fn}function Bs(o){this.i=o.Sb||null,this.h=o.ab||!1}_(Bs,mi),Bs.prototype.g=function(){return new qs(this.i,this.h)};function qs(o,l){Ae.call(this),this.H=o,this.o=l,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}_(qs,Ae),n=qs.prototype,n.open=function(o,l){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=o,this.D=l,this.readyState=1,Pi(this)},n.send=function(o){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;let l={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};o&&(l.body=o),(this.H||a).fetch(new Request(this.D,l)).then(this.Pa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,Ri(this)),this.readyState=0},n.Pa=function(o){if(this.g&&(this.l=o,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=o.headers,this.readyState=2,Pi(this)),this.g&&(this.readyState=3,Pi(this),this.g)))if(this.responseType==="arraybuffer")o.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof a.ReadableStream<"u"&&"body"in o){if(this.j=o.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;Md(this)}else o.text().then(this.Oa.bind(this),this.ga.bind(this))};function Md(o){o.j.read().then(o.Ma.bind(o)).catch(o.ga.bind(o))}n.Ma=function(o){if(this.g){if(this.o&&o.value)this.response.push(o.value);else if(!this.o){var l=o.value?o.value:new Uint8Array(0);(l=this.B.decode(l,{stream:!o.done}))&&(this.response=this.responseText+=l)}o.done?Ri(this):Pi(this),this.readyState==3&&Md(this)}},n.Oa=function(o){this.g&&(this.response=this.responseText=o,Ri(this))},n.Na=function(o){this.g&&(this.response=o,Ri(this))},n.ga=function(){this.g&&Ri(this)};function Ri(o){o.readyState=4,o.l=null,o.j=null,o.B=null,Pi(o)}n.setRequestHeader=function(o,l){this.A.append(o,l)},n.getResponseHeader=function(o){return this.h&&this.h.get(o.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";let o=[],l=this.h.entries();for(var m=l.next();!m.done;)m=m.value,o.push(m[0]+": "+m[1]),m=l.next();return o.join(`\r
`)};function Pi(o){o.onreadystatechange&&o.onreadystatechange.call(o)}Object.defineProperty(qs.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(o){this.m=o?"include":"same-origin"}});function Ld(o){let l="";return re(o,function(m,I){l+=I,l+=":",l+=m,l+=`\r
`}),l}function nc(o,l,m){e:{for(I in m){var I=!1;break e}I=!0}I||(m=Ld(m),typeof o=="string"?m!=null&&Ii(m):Oe(o,l,m))}function Ue(o){Ae.call(this),this.headers=new Map,this.L=o||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}_(Ue,Ae);var ly=/^https?$/i,hy=["POST","PUT"];n=Ue.prototype,n.Fa=function(o){this.H=o},n.ea=function(o,l,m,I){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+o);l=l?l.toUpperCase():"GET",this.D=o,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():yd.g(),this.g.onreadystatechange=T(h(this.Ca,this));try{this.B=!0,this.g.open(l,String(o),!0),this.B=!1}catch(V){Fd(this,V);return}if(o=m||"",m=new Map(this.headers),I)if(Object.getPrototypeOf(I)===Object.prototype)for(var R in I)m.set(R,I[R]);else if(typeof I.keys=="function"&&typeof I.get=="function")for(let V of I.keys())m.set(V,I.get(V));else throw Error("Unknown input type for opt_headers: "+String(I));I=Array.from(m.keys()).find(V=>V.toLowerCase()=="content-type"),R=a.FormData&&o instanceof a.FormData,!(Array.prototype.indexOf.call(hy,l,void 0)>=0)||I||R||m.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[V,W]of m)this.g.setRequestHeader(V,W);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(o),this.v=!1}catch(V){Fd(this,V)}};function Fd(o,l){o.h=!1,o.g&&(o.j=!0,o.g.abort(),o.j=!1),o.l=l,o.o=5,Ud(o),js(o)}function Ud(o){o.A||(o.A=!0,xe(o,"complete"),xe(o,"error"))}n.abort=function(o){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=o||7,xe(this,"complete"),xe(this,"abort"),js(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),js(this,!0)),Ue.Z.N.call(this)},n.Ca=function(){this.u||(this.B||this.v||this.j?Bd(this):this.Xa())},n.Xa=function(){Bd(this)};function Bd(o){if(o.h&&typeof s<"u"){if(o.v&&fn(o)==4)setTimeout(o.Ca.bind(o),0);else if(xe(o,"readystatechange"),fn(o)==4){o.h=!1;try{let V=o.ca();e:switch(V){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var l=!0;break e;default:l=!1}var m;if(!(m=l)){var I;if(I=V===0){let W=String(o.D).match(kd)[1]||null;!W&&a.self&&a.self.location&&(W=a.self.location.protocol.slice(0,-1)),I=!ly.test(W?W.toLowerCase():"")}m=I}if(m)xe(o,"complete"),xe(o,"success");else{o.o=6;try{var R=fn(o)>2?o.g.statusText:""}catch{R=""}o.l=R+" ["+o.ca()+"]",Ud(o)}}finally{js(o)}}}}function js(o,l){if(o.g){o.m&&(clearTimeout(o.m),o.m=null);let m=o.g;o.g=null,l||xe(o,"ready");try{m.onreadystatechange=null}catch{}}}n.isActive=function(){return!!this.g};function fn(o){return o.g?o.g.readyState:0}n.ca=function(){try{return fn(this)>2?this.g.status:-1}catch{return-1}},n.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.La=function(o){if(this.g){var l=this.g.responseText;return o&&l.indexOf(o)==0&&(l=l.substring(o.length)),bt(l)}};function qd(o){try{if(!o.g)return null;if("response"in o.g)return o.g.response;switch(o.F){case"":case"text":return o.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in o.g)return o.g.mozResponseArrayBuffer}return null}catch{return null}}function dy(o){let l={};o=(o.g&&fn(o)>=2&&o.g.getAllResponseHeaders()||"").split(`\r
`);for(let I=0;I<o.length;I++){if(E(o[I]))continue;var m=J_(o[I]);let R=m[0];if(m=m[1],typeof m!="string")continue;m=m.trim();let V=l[R]||[];l[R]=V,V.push(m)}ue(l,function(I){return I.join(", ")})}n.ya=function(){return this.o},n.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function ki(o,l,m){return m&&m.internalChannelParams&&m.internalChannelParams[o]||l}function jd(o){this.za=0,this.i=[],this.j=new wi,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=ki("failFast",!1,o),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=ki("baseRetryDelayMs",5e3,o),this.Za=ki("retryDelaySeedMs",1e4,o),this.Ta=ki("forwardChannelMaxRetries",2,o),this.va=ki("forwardChannelRequestTimeoutMs",2e4,o),this.ma=o&&o.xmlHttpFactory||void 0,this.Ua=o&&o.Rb||void 0,this.Aa=o&&o.useFetchStreams||!1,this.O=void 0,this.L=o&&o.supportsCrossDomainXhr||!1,this.M="",this.h=new bd(o&&o.concurrentRequestLimit),this.Ba=new uy,this.S=o&&o.fastHandshake||!1,this.R=o&&o.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=o&&o.Pb||!1,o&&o.ua&&this.j.ua(),o&&o.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&o&&o.detectBufferingProxy||!1,this.ia=void 0,o&&o.longPollingTimeout&&o.longPollingTimeout>0&&(this.ia=o.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}n=jd.prototype,n.ka=8,n.I=1,n.connect=function(o,l,m,I){ct(0),this.W=o,this.H=l||{},m&&I!==void 0&&(this.H.OSID=m,this.H.OAID=I),this.F=this.X,this.J=Yd(this,null,this.W),Gs(this)};function rc(o){if(zd(o),o.I==3){var l=o.V++,m=Mt(o.J);if(Oe(m,"SID",o.M),Oe(m,"RID",l),Oe(m,"TYPE","terminate"),Ci(o,m),l=new ln(o,o.j,l),l.M=2,l.A=Us(Mt(m)),m=!1,a.navigator&&a.navigator.sendBeacon)try{m=a.navigator.sendBeacon(l.A.toString(),"")}catch{}!m&&a.Image&&(new Image().src=l.A,m=!0),m||(l.g=Xd(l.j,null),l.g.ea(l.A)),l.F=Date.now(),Fs(l)}Jd(o)}function zs(o){o.g&&(sc(o),o.g.cancel(),o.g=null)}function zd(o){zs(o),o.v&&(a.clearTimeout(o.v),o.v=null),$s(o),o.h.cancel(),o.m&&(typeof o.m=="number"&&a.clearTimeout(o.m),o.m=null)}function Gs(o){if(!Ad(o.h)&&!o.m){o.m=!0;var l=o.Ea;x||d(),v||(x(),v=!0),p.add(l,o),o.D=0}}function fy(o,l){return Sd(o.h)>=o.h.j-(o.m?1:0)?!1:o.m?(o.i=l.G.concat(o.i),!0):o.I==1||o.I==2||o.D>=(o.Sa?0:o.Ta)?!1:(o.m=yi(h(o.Ea,o,l),Qd(o,o.D)),o.D++,!0)}n.Ea=function(o){if(this.m)if(this.m=null,this.I==1){if(!o){this.V=Math.floor(Math.random()*1e5),o=this.V++;let R=new ln(this,this.j,o),V=this.o;if(this.U&&(V?(V=Z(V),be(V,this.U)):V=this.U),this.u!==null||this.R||(R.J=V,V=null),this.S)e:{for(var l=0,m=0;m<this.i.length;m++){t:{var I=this.i[m];if("__data__"in I.map&&(I=I.map.__data__,typeof I=="string")){I=I.length;break t}I=void 0}if(I===void 0)break;if(l+=I,l>4096){l=m;break e}if(l===4096||m===this.i.length-1){l=m+1;break e}}l=1e3}else l=1e3;l=$d(this,R,l),m=Mt(this.J),Oe(m,"RID",o),Oe(m,"CVER",22),this.G&&Oe(m,"X-HTTP-Session-Id",this.G),Ci(this,m),V&&(this.R?l="headers="+Ii(Ld(V))+"&"+l:this.u&&nc(m,this.u,V)),ec(this.h,R),this.Ra&&Oe(m,"TYPE","init"),this.S?(Oe(m,"$req",l),Oe(m,"SID","null"),R.U=!0,Ja(R,m,null)):Ja(R,m,l),this.I=2}}else this.I==3&&(o?Gd(this,o):this.i.length==0||Ad(this.h)||Gd(this))};function Gd(o,l){var m;l?m=l.l:m=o.V++;let I=Mt(o.J);Oe(I,"SID",o.M),Oe(I,"RID",m),Oe(I,"AID",o.K),Ci(o,I),o.u&&o.o&&nc(I,o.u,o.o),m=new ln(o,o.j,m,o.D+1),o.u===null&&(m.J=o.o),l&&(o.i=l.G.concat(o.i)),l=$d(o,m,1e3),m.H=Math.round(o.va*.5)+Math.round(o.va*.5*Math.random()),ec(o.h,m),Ja(m,I,l)}function Ci(o,l){o.H&&re(o.H,function(m,I){Oe(l,I,m)}),o.l&&re({},function(m,I){Oe(l,I,m)})}function $d(o,l,m){m=Math.min(o.i.length,m);let I=o.l?h(o.l.Ka,o.l,o):null;e:{var R=o.i;let me=-1;for(;;){let Qe=["count="+m];me==-1?m>0?(me=R[0].g,Qe.push("ofs="+me)):me=0:Qe.push("ofs="+me);let Pe=!0;for(let Xe=0;Xe<m;Xe++){var V=R[Xe].g;let Lt=R[Xe].map;if(V-=me,V<0)me=Math.max(0,R[Xe].g-100),Pe=!1;else try{V="req"+V+"_"||"";try{var W=Lt instanceof Map?Lt:Object.entries(Lt);for(let[zn,pn]of W){let mn=pn;c(pn)&&(mn=Vt(pn)),Qe.push(V+zn+"="+encodeURIComponent(mn))}}catch(zn){throw Qe.push(V+"type="+encodeURIComponent("_badmap")),zn}}catch{I&&I(Lt)}}if(Pe){W=Qe.join("&");break e}}W=void 0}return o=o.i.splice(0,m),l.G=o,W}function Kd(o){if(!o.g&&!o.v){o.Y=1;var l=o.Da;x||d(),v||(x(),v=!0),p.add(l,o),o.A=0}}function ic(o){return o.g||o.v||o.A>=3?!1:(o.Y++,o.v=yi(h(o.Da,o),Qd(o,o.A)),o.A++,!0)}n.Da=function(){if(this.v=null,Wd(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var o=4*this.T;this.j.info("BP detection timer enabled: "+o),this.B=yi(h(this.Wa,this),o)}},n.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,ct(10),zs(this),Wd(this))};function sc(o){o.B!=null&&(a.clearTimeout(o.B),o.B=null)}function Wd(o){o.g=new ln(o,o.j,"rpc",o.Y),o.u===null&&(o.g.J=o.o),o.g.P=0;var l=Mt(o.na);Oe(l,"RID","rpc"),Oe(l,"SID",o.M),Oe(l,"AID",o.K),Oe(l,"CI",o.F?"0":"1"),!o.F&&o.ia&&Oe(l,"TO",o.ia),Oe(l,"TYPE","xmlhttp"),Ci(o,l),o.u&&o.o&&nc(l,o.u,o.o),o.O&&(o.g.H=o.O);var m=o.g;o=o.ba,m.M=1,m.A=Us(Mt(l)),m.u=null,m.R=!0,vd(m,o)}n.Va=function(){this.C!=null&&(this.C=null,zs(this),ic(this),ct(19))};function $s(o){o.C!=null&&(a.clearTimeout(o.C),o.C=null)}function Hd(o,l){var m=null;if(o.g==l){$s(o),sc(o),o.g=null;var I=2}else if(Za(o.h,l))m=l.G,Rd(o.h,l),I=1;else return;if(o.I!=0){if(l.o)if(I==1){m=l.u?l.u.length:0,l=Date.now()-l.F;var R=o.D;I=Ms(),xe(I,new gd(I,m)),Gs(o)}else Kd(o);else if(R=l.m,R==3||R==0&&l.X>0||!(I==1&&fy(o,l)||I==2&&ic(o)))switch(m&&m.length>0&&(l=o.h,l.i=l.i.concat(m)),R){case 1:jn(o,5);break;case 4:jn(o,10);break;case 3:jn(o,6);break;default:jn(o,2)}}}function Qd(o,l){let m=o.Qa+Math.floor(Math.random()*o.Za);return o.isActive()||(m*=2),m*l}function jn(o,l){if(o.j.info("Error code "+l),l==2){var m=h(o.bb,o),I=o.Ua;let R=!I;I=new hn(I||"//www.google.com/images/cleardot.gif"),a.location&&a.location.protocol=="http"||Ei(I,"https"),Us(I),R?ay(I.toString(),m):cy(I.toString(),m)}else ct(2);o.I=0,o.l&&o.l.pa(l),Jd(o),zd(o)}n.bb=function(o){o?(this.j.info("Successfully pinged google.com"),ct(2)):(this.j.info("Failed to ping google.com"),ct(1))};function Jd(o){if(o.I=0,o.ja=[],o.l){let l=Pd(o.h);(l.length!=0||o.i.length!=0)&&(S(o.ja,l),S(o.ja,o.i),o.h.i.length=0,A(o.i),o.i.length=0),o.l.oa()}}function Yd(o,l,m){var I=m instanceof hn?Mt(m):new hn(m);if(I.g!="")l&&(I.g=l+"."+I.g),Ti(I,I.u);else{var R=a.location;I=R.protocol,l=l?l+"."+R.hostname:R.hostname,R=+R.port;let V=new hn(null);I&&Ei(V,I),l&&(V.g=l),R&&Ti(V,R),m&&(V.h=m),I=V}return m=o.G,l=o.wa,m&&l&&Oe(I,m,l),Oe(I,"VER",o.ka),Ci(o,I),I}function Xd(o,l,m){if(l&&!o.L)throw Error("Can't create secondary domain capable XhrIo object.");return l=o.Aa&&!o.ma?new Ue(new Bs({ab:m})):new Ue(o.ma),l.Fa(o.L),l}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function Zd(){}n=Zd.prototype,n.ra=function(){},n.qa=function(){},n.pa=function(){},n.oa=function(){},n.isActive=function(){return!0},n.Ka=function(){};function Ks(){}Ks.prototype.g=function(o,l){return new dt(o,l)};function dt(o,l){Ae.call(this),this.g=new jd(l),this.l=o,this.h=l&&l.messageUrlParams||null,o=l&&l.messageHeaders||null,l&&l.clientProtocolHeaderRequired&&(o?o["X-Client-Protocol"]="webchannel":o={"X-Client-Protocol":"webchannel"}),this.g.o=o,o=l&&l.initMessageHeaders||null,l&&l.messageContentType&&(o?o["X-WebChannel-Content-Type"]=l.messageContentType:o={"X-WebChannel-Content-Type":l.messageContentType}),l&&l.sa&&(o?o["X-WebChannel-Client-Profile"]=l.sa:o={"X-WebChannel-Client-Profile":l.sa}),this.g.U=o,(o=l&&l.Qb)&&!E(o)&&(this.g.u=o),this.A=l&&l.supportsCrossDomainXhr||!1,this.v=l&&l.sendRawJson||!1,(l=l&&l.httpSessionIdParam)&&!E(l)&&(this.g.G=l,o=this.h,o!==null&&l in o&&(o=this.h,l in o&&delete o[l])),this.j=new Tr(this)}_(dt,Ae),dt.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},dt.prototype.close=function(){rc(this.g)},dt.prototype.o=function(o){var l=this.g;if(typeof o=="string"){var m={};m.__data__=o,o=m}else this.v&&(m={},m.__data__=Vt(o),o=m);l.i.push(new Z_(l.Ya++,o)),l.I==3&&Gs(l)},dt.prototype.N=function(){this.g.l=null,delete this.j,rc(this.g),delete this.g,dt.Z.N.call(this)};function ef(o){Ka.call(this),o.__headers__&&(this.headers=o.__headers__,this.statusCode=o.__status__,delete o.__headers__,delete o.__status__);var l=o.__sm__;if(l){e:{for(let m in l){o=m;break e}o=void 0}(this.i=o)&&(o=this.i,l=l!==null&&o in l?l[o]:void 0),this.data=l}else this.data=o}_(ef,Ka);function tf(){Wa.call(this),this.status=1}_(tf,Wa);function Tr(o){this.g=o}_(Tr,Zd),Tr.prototype.ra=function(){xe(this.g,"a")},Tr.prototype.qa=function(o){xe(this.g,new ef(o))},Tr.prototype.pa=function(o){xe(this.g,new tf)},Tr.prototype.oa=function(){xe(this.g,"b")},Ks.prototype.createWebChannel=Ks.prototype.g,dt.prototype.send=dt.prototype.o,dt.prototype.open=dt.prototype.m,dt.prototype.close=dt.prototype.close,pu=Yt.createWebChannelTransport=function(){return new Ks},fu=Yt.getStatEventTarget=function(){return Ms()},du=Yt.Event=Un,ko=Yt.Stat={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},Ls.NO_ERROR=0,Ls.TIMEOUT=8,Ls.HTTP_ERROR=6,Zi=Yt.ErrorCode=Ls,_d.COMPLETE="complete",hu=Yt.EventType=_d,dd.EventType=gi,gi.OPEN="a",gi.CLOSE="b",gi.ERROR="c",gi.MESSAGE="d",Ae.prototype.listen=Ae.prototype.J,Nr=Yt.WebChannel=dd,XI=Yt.FetchXmlHttpFactory=Bs,Ue.prototype.listenOnce=Ue.prototype.K,Ue.prototype.getLastError=Ue.prototype.Ha,Ue.prototype.getLastErrorCode=Ue.prototype.ya,Ue.prototype.getStatus=Ue.prototype.ca,Ue.prototype.getResponseJson=Ue.prototype.La,Ue.prototype.getResponseText=Ue.prototype.la,Ue.prototype.send=Ue.prototype.ea,Ue.prototype.setWithCredentials=Ue.prototype.Fa,lu=Yt.XhrIo=Ue}).apply(typeof Po<"u"?Po:typeof self<"u"?self:typeof window<"u"?window:{});var bp="@firebase/firestore",Ap="4.9.2";/**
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
 */var et=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};et.UNAUTHENTICATED=new et(null),et.GOOGLE_CREDENTIALS=new et("google-credentials-uid"),et.FIRST_PARTY=new et("first-party-uid"),et.MOCK_USER=new et("mock-user");/**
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
 */var ni="12.3.0";/**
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
 */var ir=new gn("@firebase/firestore");function xr(){return ir.logLevel}function Y(n,...e){if(ir.logLevel<=ge.DEBUG){let t=e.map(ch);ir.debug(`Firestore (${ni}): ${n}`,...t)}}function Zt(n,...e){if(ir.logLevel<=ge.ERROR){let t=e.map(ch);ir.error(`Firestore (${ni}): ${n}`,...t)}}function Ur(n,...e){if(ir.logLevel<=ge.WARN){let t=e.map(ch);ir.warn(`Firestore (${ni}): ${n}`,...t)}}function ch(n){if(typeof n=="string")return n;try{/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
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
 */function ie(n,e,t){let r="Unexpected state";typeof e=="string"?r=e:t=e,mm(n,r,t)}function mm(n,e,t){let r=`FIRESTORE (${ni}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{r+=" CONTEXT: "+JSON.stringify(t)}catch{r+=" CONTEXT: "+t}throw Zt(r),new Error(r)}function ve(n,e,t,r){let i="Unexpected state";typeof t=="string"?i=t:r=t,n||mm(e,i,r)}function ce(n,e){return n}/**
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
 */var B={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},Q=class extends ft{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};/**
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
 */var mt=class{constructor(){this.promise=new Promise(((e,t)=>{this.resolve=e,this.reject=t}))}};/**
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
 */var Mo=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},wu=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(et.UNAUTHENTICATED)))}shutdown(){}},Iu=class{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable((()=>t(this.token.user)))}shutdown(){this.changeListener=null}},vu=class{constructor(e){this.t=e,this.currentUser=et.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){ve(this.o===void 0,42304);let r=this.i,i=u=>this.i!==r?(r=this.i,t(u)):Promise.resolve(),s=new mt;this.o=()=>{this.i++,this.currentUser=this.u(),s.resolve(),s=new mt,e.enqueueRetryable((()=>i(this.currentUser)))};let a=()=>{let u=s;e.enqueueRetryable((async()=>{await u.promise,await i(this.currentUser)}))},c=u=>{Y("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.o&&(this.auth.addAuthTokenListener(this.o),a())};this.t.onInit((u=>c(u))),setTimeout((()=>{if(!this.auth){let u=this.t.getImmediate({optional:!0});u?c(u):(Y("FirebaseAuthCredentialsProvider","Auth not yet detected"),s.resolve(),s=new mt)}}),0),a()}getToken(){let e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then((r=>this.i!==e?(Y("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(ve(typeof r.accessToken=="string",31837,{l:r}),new Mo(r.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){let e=this.auth&&this.auth.getUid();return ve(e===null||typeof e=="string",2055,{h:e}),new et(e)}},Eu=class{constructor(e,t,r){this.P=e,this.T=t,this.I=r,this.type="FirstParty",this.user=et.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);let e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}},Tu=class{constructor(e,t,r){this.P=e,this.T=t,this.I=r}getToken(){return Promise.resolve(new Eu(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable((()=>t(et.FIRST_PARTY)))}shutdown(){}invalidateToken(){}},Lo=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},bu=class{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,St(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){ve(this.o===void 0,3512);let r=s=>{s.error!=null&&Y("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${s.error.message}`);let a=s.token!==this.m;return this.m=s.token,Y("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(s.token):Promise.resolve()};this.o=s=>{e.enqueueRetryable((()=>r(s)))};let i=s=>{Y("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=s,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit((s=>i(s))),setTimeout((()=>{if(!this.appCheck){let s=this.V.getImmediate({optional:!0});s?i(s):Y("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.p)return Promise.resolve(new Lo(this.p));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((t=>t?(ve(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new Lo(t.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ZI(n){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let r=0;r<n;r++)t[r]=Math.floor(256*Math.random());return t}/**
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
 */var as=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),r="";for(;r.length<20;){let i=ZI(40);for(let s=0;s<i.length;++s)r.length<20&&i[s]<t&&(r+=e.charAt(i[s]%62))}return r}};function ye(n,e){return n<e?-1:n>e?1:0}function Au(n,e){let t=Math.min(n.length,e.length);for(let r=0;r<t;r++){let i=n.charAt(r),s=e.charAt(r);if(i!==s)return mu(i)===mu(s)?ye(i,s):mu(i)?1:-1}return ye(n.length,e.length)}var ev=55296,tv=57343;function mu(n){let e=n.charCodeAt(0);return e>=ev&&e<=tv}function Br(n,e,t){return n.length===e.length&&n.every(((r,i)=>t(r,e[i])))}/**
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
 */var Sp="__name__",Fo=class n{constructor(e,t,r){t===void 0?t=0:t>e.length&&ie(637,{offset:t,range:e.length}),r===void 0?r=e.length-t:r>e.length-t&&ie(1746,{length:r,range:e.length-t}),this.segments=e,this.offset=t,this.len=r}get length(){return this.len}isEqual(e){return n.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof n?e.forEach((r=>{t.push(r)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,r=this.limit();t<r;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let r=Math.min(e.length,t.length);for(let i=0;i<r;i++){let s=n.compareSegments(e.get(i),t.get(i));if(s!==0)return s}return ye(e.length,t.length)}static compareSegments(e,t){let r=n.isNumericId(e),i=n.isNumericId(t);return r&&!i?-1:!r&&i?1:r&&i?n.extractNumericId(e).compare(n.extractNumericId(t)):Au(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return Jt.fromString(e.substring(4,e.length-2))}},Ne=class n extends Fo{construct(e,t,r){return new n(e,t,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let r of e){if(r.indexOf("//")>=0)throw new Q(B.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);t.push(...r.split("/").filter((i=>i.length>0)))}return new n(t)}static emptyPath(){return new n([])}},nv=/^[_a-zA-Z][_a-zA-Z0-9]*$/,gt=class n extends Fo{construct(e,t,r){return new n(e,t,r)}static isValidIdentifier(e){return nv.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),n.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Sp}static keyField(){return new n([Sp])}static fromServerFormat(e){let t=[],r="",i=0,s=()=>{if(r.length===0)throw new Q(B.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(r),r=""},a=!1;for(;i<e.length;){let c=e[i];if(c==="\\"){if(i+1===e.length)throw new Q(B.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let u=e[i+1];if(u!=="\\"&&u!=="."&&u!=="`")throw new Q(B.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=u,i+=2}else c==="`"?(a=!a,i++):c!=="."||a?(r+=c,i++):(s(),i++)}if(s(),a)throw new Q(B.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new n(t)}static emptyPath(){return new n([])}};/**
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
 */var se=class n{constructor(e){this.path=e}static fromPath(e){return new n(Ne.fromString(e))}static fromName(e){return new n(Ne.fromString(e).popFirst(5))}static empty(){return new n(Ne.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&Ne.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return Ne.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new n(new Ne(e.slice()))}};/**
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
 */function gm(n,e,t){if(!t)throw new Q(B.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function rv(n,e,t,r){if(e===!0&&r===!0)throw new Q(B.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function Rp(n){if(!se.isDocumentKey(n))throw new Q(B.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function Pp(n){if(se.isDocumentKey(n))throw new Q(B.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function _m(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function _a(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{let e=(function(r){return r.constructor?r.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":ie(12329,{type:typeof n})}function _t(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new Q(B.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=_a(n);throw new Q(B.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}/**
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
 */function He(n,e){let t={typeString:n};return e&&(t.value=e),t}function Es(n,e){if(!_m(n))throw new Q(B.INVALID_ARGUMENT,"JSON must be an object");let t;for(let r in e)if(e[r]){let i=e[r].typeString,s="value"in e[r]?{value:e[r].value}:void 0;if(!(r in n)){t=`JSON missing required field: '${r}'`;break}let a=n[r];if(i&&typeof a!==i){t=`JSON field '${r}' must be a ${i}.`;break}if(s!==void 0&&a!==s.value){t=`Expected '${r}' field to equal '${s.value}'`;break}}if(t)throw new Q(B.INVALID_ARGUMENT,t);return!0}/**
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
 */var kp=-62135596800,Cp=1e6,Se=class n{static now(){return n.fromMillis(Date.now())}static fromDate(e){return n.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),r=Math.floor((e-1e3*t)*Cp);return new n(t,r)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new Q(B.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new Q(B.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<kp)throw new Q(B.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new Q(B.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Cp}_compareTo(e){return this.seconds===e.seconds?ye(this.nanoseconds,e.nanoseconds):ye(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:n._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Es(e,n._jsonSchema))return new n(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-kp;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};Se._jsonSchemaVersion="firestore/timestamp/1.0",Se._jsonSchema={type:He("string",Se._jsonSchemaVersion),seconds:He("number"),nanoseconds:He("number")};/**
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
 */var le=class n{static fromTimestamp(e){return new n(e)}static min(){return new n(new Se(0,0))}static max(){return new n(new Se(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};/**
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
 */var cs=-1,Su=class{constructor(e,t,r,i){this.indexId=e,this.collectionGroup=t,this.fields=r,this.indexState=i}};Su.UNKNOWN_ID=-1;function iv(n,e){let t=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,i=le.fromTimestamp(r===1e9?new Se(t+1,0):new Se(t,r));return new sr(i,se.empty(),e)}function sv(n){return new sr(n.readTime,n.key,cs)}var sr=class n{constructor(e,t,r){this.readTime=e,this.documentKey=t,this.largestBatchId=r}static min(){return new n(le.min(),se.empty(),cs)}static max(){return new n(le.max(),se.empty(),cs)}};function ov(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=se.comparator(n.documentKey,e.documentKey),t!==0?t:ye(n.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var av="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",Ru=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}};/**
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
 */async function ri(n){if(n.code!==B.FAILED_PRECONDITION||n.message!==av)throw n;Y("LocalStore","Unexpectedly lost primary lease")}/**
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
 */var j=class n{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)}),(t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)}))}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&ie(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new n(((r,i)=>{this.nextCallback=s=>{this.wrapSuccess(e,s).next(r,i)},this.catchCallback=s=>{this.wrapFailure(t,s).next(r,i)}}))}toPromise(){return new Promise(((e,t)=>{this.next(e,t)}))}wrapUserFunction(e){try{let t=e();return t instanceof n?t:n.resolve(t)}catch(t){return n.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction((()=>e(t))):n.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction((()=>e(t))):n.reject(t)}static resolve(e){return new n(((t,r)=>{t(e)}))}static reject(e){return new n(((t,r)=>{r(e)}))}static waitFor(e){return new n(((t,r)=>{let i=0,s=0,a=!1;e.forEach((c=>{++i,c.next((()=>{++s,a&&s===i&&t()}),(u=>r(u)))})),a=!0,s===i&&t()}))}static or(e){let t=n.resolve(!1);for(let r of e)t=t.next((i=>i?n.resolve(i):r()));return t}static forEach(e,t){let r=[];return e.forEach(((i,s)=>{r.push(t.call(this,i,s))})),this.waitFor(r)}static mapArray(e,t){return new n(((r,i)=>{let s=e.length,a=new Array(s),c=0;for(let u=0;u<s;u++){let h=u;t(e[h]).next((g=>{a[h]=g,++c,c===s&&r(a)}),(g=>i(g)))}}))}static doWhile(e,t){return new n(((r,i)=>{let s=()=>{e()===!0?t().next((()=>{s()}),i):r()};s()}))}};/**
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
 */function cv(n){let e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function ii(n){return n.name==="IndexedDbTransactionError"}/**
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
 */var qr=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=r=>this.ae(r),this.ue=r=>t.writeSequenceNumber(r))}ae(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.ue&&this.ue(e),e}};qr.ce=-1;/**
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
 */var uh=-1;function Ts(n){return n==null}function us(n){return n===0&&1/n==-1/0}function uv(n){return typeof n=="number"&&Number.isInteger(n)&&!us(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}/**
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
 */var ym="";function lv(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=Dp(e)),e=hv(n.get(t),e);return Dp(e)}function hv(n,e){let t=e,r=n.length;for(let i=0;i<r;i++){let s=n.charAt(i);switch(s){case"\0":t+="";break;case ym:t+="";break;default:t+=s}}return t}function Dp(n){return n+ym+""}/**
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
 */var dv="remoteDocuments",wm="owner";var Im="mutationQueues";var vm="mutations";/**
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
 */var Em="documentMutations",fv="remoteDocumentsV14";var Tm="remoteDocumentGlobal";var bm="targets";var Am="targetDocuments";var Sm="targetGlobal",Rm="collectionParents";var Pm="clientMetadata";var km="bundles";var Cm="namedQueries";var pv="indexConfiguration";var mv="indexState";var gv="indexEntries";var Dm="documentOverlays";var _v="globals";var yv=[Im,vm,Em,dv,bm,wm,Sm,Am,Pm,Tm,Rm,km,Cm],rA=[...yv,Dm],wv=[Im,vm,Em,fv,bm,wm,Sm,Am,Pm,Tm,Rm,km,Cm,Dm],Iv=wv,vv=[...Iv,pv,mv,gv];var iA=[...vv,_v];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */function Np(n){let e=0;for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function Dn(n,e){for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function Ev(n,e){let t=[];for(let r in n)Object.prototype.hasOwnProperty.call(n,r)&&t.push(e(n[r],r,n));return t}function Nm(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}/**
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
 */var Be=class n{constructor(e,t){this.comparator=e,this.root=t||Bt.EMPTY}insert(e,t){return new n(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,Bt.BLACK,null,null))}remove(e){return new n(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Bt.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let r=this.comparator(e,t.key);if(r===0)return t.value;r<0?t=t.left:r>0&&(t=t.right)}return null}indexOf(e){let t=0,r=this.root;for(;!r.isEmpty();){let i=this.comparator(e,r.key);if(i===0)return t+r.left.size;i<0?r=r.left:(t+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((t,r)=>(e(t,r),!1)))}toString(){let e=[];return this.inorderTraversal(((t,r)=>(e.push(`${t}:${r}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new Mr(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new Mr(this.root,e,this.comparator,!1)}getReverseIterator(){return new Mr(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new Mr(this.root,e,this.comparator,!0)}},Mr=class{constructor(e,t,r,i){this.isReverse=i,this.nodeStack=[];let s=1;for(;!e.isEmpty();)if(s=t?r(e.key,t):1,t&&i&&(s*=-1),s<0)e=this.isReverse?e.left:e.right;else{if(s===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},Bt=class n{constructor(e,t,r,i,s){this.key=e,this.value=t,this.color=r??n.RED,this.left=i??n.EMPTY,this.right=s??n.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,r,i,s){return new n(e??this.key,t??this.value,r??this.color,i??this.left,s??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,r){let i=this,s=r(e,i.key);return i=s<0?i.copy(null,null,null,i.left.insert(e,t,r),null):s===0?i.copy(null,t,null,null,null):i.copy(null,null,null,null,i.right.insert(e,t,r)),i.fixUp()}removeMin(){if(this.left.isEmpty())return n.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let r,i=this;if(t(e,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(e,t),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),t(e,i.key)===0){if(i.right.isEmpty())return n.EMPTY;r=i.right.min(),i=i.copy(r.key,r.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(e,t))}return i.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,n.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,n.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw ie(43730,{key:this.key,value:this.value});if(this.right.isRed())throw ie(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw ie(27949);return e+(this.isRed()?0:1)}};Bt.EMPTY=null,Bt.RED=!0,Bt.BLACK=!1;Bt.EMPTY=new class{constructor(){this.size=0}get key(){throw ie(57766)}get value(){throw ie(16141)}get color(){throw ie(16727)}get left(){throw ie(29726)}get right(){throw ie(36894)}copy(e,t,r,i,s){return this}insert(e,t,r){return new Bt(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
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
 */var tt=class n{constructor(e){this.comparator=e,this.data=new Be(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((t,r)=>(e(t),!1)))}forEachInRange(e,t){let r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){let i=r.getNext();if(this.comparator(i.key,e[1])>=0)return;t(i.key)}}forEachWhile(e,t){let r;for(r=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new Uo(this.data.getIterator())}getIteratorFrom(e){return new Uo(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach((r=>{t=t.add(r)})),t}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.data.getIterator(),r=e.data.getIterator();for(;t.hasNext();){let i=t.getNext().key,s=r.getNext().key;if(this.comparator(i,s)!==0)return!1}return!0}toArray(){let e=[];return this.forEach((t=>{e.push(t)})),e}toString(){let e=[];return this.forEach((t=>e.push(t))),"SortedSet("+e.toString()+")"}copy(e){let t=new n(this.comparator);return t.data=e,t}},Uo=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Pt=class n{constructor(e){this.fields=e,e.sort(gt.comparator)}static empty(){return new n([])}unionWith(e){let t=new tt(gt.comparator);for(let r of this.fields)t=t.add(r);for(let r of e)t=t.add(r);return new n(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Br(this.fields,e.fields,((t,r)=>t.isEqual(r)))}};/**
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
 */var Bo=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var st=class n{constructor(e){this.binaryString=e}static fromBase64String(e){let t=(function(i){try{return atob(i)}catch(s){throw typeof DOMException<"u"&&s instanceof DOMException?new Bo("Invalid base64 string: "+s):s}})(e);return new n(t)}static fromUint8Array(e){let t=(function(i){let s="";for(let a=0;a<i.length;++a)s+=String.fromCharCode(i[a]);return s})(e);return new n(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){let r=new Uint8Array(t.length);for(let i=0;i<t.length;i++)r[i]=t.charCodeAt(i);return r})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return ye(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};st.EMPTY_BYTE_STRING=new st("");var Tv=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function en(n){if(ve(!!n,39018),typeof n=="string"){let e=0,t=Tv.exec(n);if(ve(!!t,46558,{timestamp:n}),t[1]){let i=t[1];i=(i+"000000000").substr(0,9),e=Number(i)}let r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:Le(n.seconds),nanos:Le(n.nanos)}}function Le(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function tn(n){return typeof n=="string"?st.fromBase64String(n):st.fromUint8Array(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xm="server_timestamp",Om="__type__",Vm="__previous_value__",Mm="__local_write_time__";function lh(n){return(n?.mapValue?.fields||{})[Om]?.stringValue===xm}function ya(n){let e=n.mapValue.fields[Vm];return lh(e)?ya(e):e}function ls(n){let e=en(n.mapValue.fields[Mm].timestampValue);return new Se(e.seconds,e.nanos)}/**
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
 */var Pu=class{constructor(e,t,r,i,s,a,c,u,h,g){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=i,this.ssl=s,this.forceLongPolling=a,this.autoDetectLongPolling=c,this.longPollingOptions=u,this.useFetchStreams=h,this.isUsingEmulator=g}},qo="(default)",jo=class n{constructor(e,t){this.projectId=e,this.database=t||qo}static empty(){return new n("","")}get isDefaultDatabase(){return this.database===qo}isEqual(e){return e instanceof n&&e.projectId===this.projectId&&e.database===this.database}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var hh="__type__",Lm="__max__",Co={mapValue:{fields:{__type__:{stringValue:Lm}}}},dh="__vector__",jr="value";function Rn(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?lh(n)?4:Um(n)?9007199254740991:Fm(n)?10:11:ie(28295,{value:n})}function jt(n,e){if(n===e)return!0;let t=Rn(n);if(t!==Rn(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return ls(n).isEqual(ls(e));case 3:return(function(i,s){if(typeof i.timestampValue=="string"&&typeof s.timestampValue=="string"&&i.timestampValue.length===s.timestampValue.length)return i.timestampValue===s.timestampValue;let a=en(i.timestampValue),c=en(s.timestampValue);return a.seconds===c.seconds&&a.nanos===c.nanos})(n,e);case 5:return n.stringValue===e.stringValue;case 6:return(function(i,s){return tn(i.bytesValue).isEqual(tn(s.bytesValue))})(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return(function(i,s){return Le(i.geoPointValue.latitude)===Le(s.geoPointValue.latitude)&&Le(i.geoPointValue.longitude)===Le(s.geoPointValue.longitude)})(n,e);case 2:return(function(i,s){if("integerValue"in i&&"integerValue"in s)return Le(i.integerValue)===Le(s.integerValue);if("doubleValue"in i&&"doubleValue"in s){let a=Le(i.doubleValue),c=Le(s.doubleValue);return a===c?us(a)===us(c):isNaN(a)&&isNaN(c)}return!1})(n,e);case 9:return Br(n.arrayValue.values||[],e.arrayValue.values||[],jt);case 10:case 11:return(function(i,s){let a=i.mapValue.fields||{},c=s.mapValue.fields||{};if(Np(a)!==Np(c))return!1;for(let u in a)if(a.hasOwnProperty(u)&&(c[u]===void 0||!jt(a[u],c[u])))return!1;return!0})(n,e);default:return ie(52216,{left:n})}}function hs(n,e){return(n.values||[]).find((t=>jt(t,e)))!==void 0}function zr(n,e){if(n===e)return 0;let t=Rn(n),r=Rn(e);if(t!==r)return ye(t,r);switch(t){case 0:case 9007199254740991:return 0;case 1:return ye(n.booleanValue,e.booleanValue);case 2:return(function(s,a){let c=Le(s.integerValue||s.doubleValue),u=Le(a.integerValue||a.doubleValue);return c<u?-1:c>u?1:c===u?0:isNaN(c)?isNaN(u)?0:-1:1})(n,e);case 3:return xp(n.timestampValue,e.timestampValue);case 4:return xp(ls(n),ls(e));case 5:return Au(n.stringValue,e.stringValue);case 6:return(function(s,a){let c=tn(s),u=tn(a);return c.compareTo(u)})(n.bytesValue,e.bytesValue);case 7:return(function(s,a){let c=s.split("/"),u=a.split("/");for(let h=0;h<c.length&&h<u.length;h++){let g=ye(c[h],u[h]);if(g!==0)return g}return ye(c.length,u.length)})(n.referenceValue,e.referenceValue);case 8:return(function(s,a){let c=ye(Le(s.latitude),Le(a.latitude));return c!==0?c:ye(Le(s.longitude),Le(a.longitude))})(n.geoPointValue,e.geoPointValue);case 9:return Op(n.arrayValue,e.arrayValue);case 10:return(function(s,a){let c=s.fields||{},u=a.fields||{},h=c[jr]?.arrayValue,g=u[jr]?.arrayValue,_=ye(h?.values?.length||0,g?.values?.length||0);return _!==0?_:Op(h,g)})(n.mapValue,e.mapValue);case 11:return(function(s,a){if(s===Co.mapValue&&a===Co.mapValue)return 0;if(s===Co.mapValue)return 1;if(a===Co.mapValue)return-1;let c=s.fields||{},u=Object.keys(c),h=a.fields||{},g=Object.keys(h);u.sort(),g.sort();for(let _=0;_<u.length&&_<g.length;++_){let T=Au(u[_],g[_]);if(T!==0)return T;let A=zr(c[u[_]],h[g[_]]);if(A!==0)return A}return ye(u.length,g.length)})(n.mapValue,e.mapValue);default:throw ie(23264,{he:t})}}function xp(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return ye(n,e);let t=en(n),r=en(e),i=ye(t.seconds,r.seconds);return i!==0?i:ye(t.nanos,r.nanos)}function Op(n,e){let t=n.values||[],r=e.values||[];for(let i=0;i<t.length&&i<r.length;++i){let s=zr(t[i],r[i]);if(s)return s}return ye(t.length,r.length)}function Gr(n){return ku(n)}function ku(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(t){let r=en(t);return`time(${r.seconds},${r.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(t){return tn(t).toBase64()})(n.bytesValue):"referenceValue"in n?(function(t){return se.fromName(t).toString()})(n.referenceValue):"geoPointValue"in n?(function(t){return`geo(${t.latitude},${t.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(t){let r="[",i=!0;for(let s of t.values||[])i?i=!1:r+=",",r+=ku(s);return r+"]"})(n.arrayValue):"mapValue"in n?(function(t){let r=Object.keys(t.fields||{}).sort(),i="{",s=!0;for(let a of r)s?s=!1:i+=",",i+=`${a}:${ku(t.fields[a])}`;return i+"}"})(n.mapValue):ie(61005,{value:n})}function xo(n){switch(Rn(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:let e=ya(n);return e?16+xo(e):16;case 5:return 2*n.stringValue.length;case 6:return tn(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return(function(r){return(r.values||[]).reduce(((i,s)=>i+xo(s)),0)})(n.arrayValue);case 10:case 11:return(function(r){let i=0;return Dn(r.fields,((s,a)=>{i+=s.length+xo(a)})),i})(n.mapValue);default:throw ie(13486,{value:n})}}function Vp(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function Cu(n){return!!n&&"integerValue"in n}function fh(n){return!!n&&"arrayValue"in n}function Mp(n){return!!n&&"nullValue"in n}function Lp(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function Oo(n){return!!n&&"mapValue"in n}function Fm(n){return(n?.mapValue?.fields||{})[hh]?.stringValue===dh}function ns(n){if(n.geoPointValue)return{geoPointValue:{...n.geoPointValue}};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:{...n.timestampValue}};if(n.mapValue){let e={mapValue:{fields:{}}};return Dn(n.mapValue.fields,((t,r)=>e.mapValue.fields[t]=ns(r))),e}if(n.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=ns(n.arrayValue.values[t]);return e}return{...n}}function Um(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===Lm}var oA={mapValue:{fields:{[hh]:{stringValue:dh},[jr]:{arrayValue:{}}}}};/**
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
 */var lt=class n{constructor(e){this.value=e}static empty(){return new n({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let r=0;r<e.length-1;++r)if(t=(t.mapValue.fields||{})[e.get(r)],!Oo(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=ns(t)}setAll(e){let t=gt.emptyPath(),r={},i=[];e.forEach(((a,c)=>{if(!t.isImmediateParentOf(c)){let u=this.getFieldsMap(t);this.applyChanges(u,r,i),r={},i=[],t=c.popLast()}a?r[c.lastSegment()]=ns(a):i.push(c.lastSegment())}));let s=this.getFieldsMap(t);this.applyChanges(s,r,i)}delete(e){let t=this.field(e.popLast());Oo(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return jt(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let r=0;r<e.length;++r){let i=t.mapValue.fields[e.get(r)];Oo(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},t.mapValue.fields[e.get(r)]=i),t=i}return t.mapValue.fields}applyChanges(e,t,r){Dn(t,((i,s)=>e[i]=s));for(let i of r)delete e[i]}clone(){return new n(ns(this.value))}};function Bm(n){let e=[];return Dn(n.fields,((t,r)=>{let i=new gt([t]);if(Oo(r)){let s=Bm(r.mapValue).fields;if(s.length===0)e.push(i);else for(let a of s)e.push(i.child(a))}else e.push(i)})),new Pt(e)}/**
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
 */var wt=class n{constructor(e,t,r,i,s,a,c){this.key=e,this.documentType=t,this.version=r,this.readTime=i,this.createTime=s,this.data=a,this.documentState=c}static newInvalidDocument(e){return new n(e,0,le.min(),le.min(),le.min(),lt.empty(),0)}static newFoundDocument(e,t,r,i){return new n(e,1,t,le.min(),r,i,0)}static newNoDocument(e,t){return new n(e,2,t,le.min(),le.min(),lt.empty(),0)}static newUnknownDocument(e,t){return new n(e,3,t,le.min(),le.min(),lt.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(le.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=lt.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=lt.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=le.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof n&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new n(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};/**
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
 */var $r=class{constructor(e,t){this.position=e,this.inclusive=t}};function Fp(n,e,t){let r=0;for(let i=0;i<n.position.length;i++){let s=e[i],a=n.position[i];if(s.field.isKeyField()?r=se.comparator(se.fromName(a.referenceValue),t.key):r=zr(a,t.data.field(s.field)),s.dir==="desc"&&(r*=-1),r!==0)break}return r}function Up(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!jt(n.position[t],e.position[t]))return!1;return!0}/**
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
 */var Kr=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function bv(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}/**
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
 */var zo=class{},We=class n extends zo{constructor(e,t,r){super(),this.field=e,this.op=t,this.value=r}static create(e,t,r){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,r):new Nu(e,t,r):t==="array-contains"?new Vu(e,r):t==="in"?new Mu(e,r):t==="not-in"?new Lu(e,r):t==="array-contains-any"?new Fu(e,r):new n(e,t,r)}static createKeyFieldInFilter(e,t,r){return t==="in"?new xu(e,r):new Ou(e,r)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(zr(t,this.value)):t!==null&&Rn(this.value)===Rn(t)&&this.matchesComparison(zr(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return ie(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},Nt=class n extends zo{constructor(e,t){super(),this.filters=e,this.op=t,this.Pe=null}static create(e,t){return new n(e,t)}matches(e){return qm(this)?this.filters.find((t=>!t.matches(e)))===void 0:this.filters.find((t=>t.matches(e)))!==void 0}getFlattenedFilters(){return this.Pe!==null||(this.Pe=this.filters.reduce(((e,t)=>e.concat(t.getFlattenedFilters())),[])),this.Pe}getFilters(){return Object.assign([],this.filters)}};function qm(n){return n.op==="and"}function jm(n){return Av(n)&&qm(n)}function Av(n){for(let e of n.filters)if(e instanceof Nt)return!1;return!0}function Du(n){if(n instanceof We)return n.field.canonicalString()+n.op.toString()+Gr(n.value);if(jm(n))return n.filters.map((e=>Du(e))).join(",");{let e=n.filters.map((t=>Du(t))).join(",");return`${n.op}(${e})`}}function zm(n,e){return n instanceof We?(function(r,i){return i instanceof We&&r.op===i.op&&r.field.isEqual(i.field)&&jt(r.value,i.value)})(n,e):n instanceof Nt?(function(r,i){return i instanceof Nt&&r.op===i.op&&r.filters.length===i.filters.length?r.filters.reduce(((s,a,c)=>s&&zm(a,i.filters[c])),!0):!1})(n,e):void ie(19439)}function Gm(n){return n instanceof We?(function(t){return`${t.field.canonicalString()} ${t.op} ${Gr(t.value)}`})(n):n instanceof Nt?(function(t){return t.op.toString()+" {"+t.getFilters().map(Gm).join(" ,")+"}"})(n):"Filter"}var Nu=class extends We{constructor(e,t,r){super(e,t,r),this.key=se.fromName(r.referenceValue)}matches(e){let t=se.comparator(e.key,this.key);return this.matchesComparison(t)}},xu=class extends We{constructor(e,t){super(e,"in",t),this.keys=$m("in",t)}matches(e){return this.keys.some((t=>t.isEqual(e.key)))}},Ou=class extends We{constructor(e,t){super(e,"not-in",t),this.keys=$m("not-in",t)}matches(e){return!this.keys.some((t=>t.isEqual(e.key)))}};function $m(n,e){return(e.arrayValue?.values||[]).map((t=>se.fromName(t.referenceValue)))}var Vu=class extends We{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return fh(t)&&hs(t.arrayValue,this.value)}},Mu=class extends We{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&hs(this.value.arrayValue,t)}},Lu=class extends We{constructor(e,t){super(e,"not-in",t)}matches(e){if(hs(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!hs(this.value.arrayValue,t)}},Fu=class extends We{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!fh(t)||!t.arrayValue.values)&&t.arrayValue.values.some((r=>hs(this.value.arrayValue,r)))}};/**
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
 */var Uu=class{constructor(e,t=null,r=[],i=[],s=null,a=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=i,this.limit=s,this.startAt=a,this.endAt=c,this.Te=null}};function Bp(n,e=null,t=[],r=[],i=null,s=null,a=null){return new Uu(n,e,t,r,i,s,a)}function ph(n){let e=ce(n);if(e.Te===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map((r=>Du(r))).join(","),t+="|ob:",t+=e.orderBy.map((r=>(function(s){return s.field.canonicalString()+s.dir})(r))).join(","),Ts(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map((r=>Gr(r))).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map((r=>Gr(r))).join(",")),e.Te=t}return e.Te}function mh(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!bv(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!zm(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!Up(n.startAt,e.startAt)&&Up(n.endAt,e.endAt)}function Bu(n){return se.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}/**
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
 */var or=class{constructor(e,t=null,r=[],i=[],s=null,a="F",c=null,u=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=i,this.limit=s,this.limitType=a,this.startAt=c,this.endAt=u,this.Ie=null,this.Ee=null,this.de=null,this.startAt,this.endAt}};function Sv(n,e,t,r,i,s,a,c){return new or(n,e,t,r,i,s,a,c)}function wa(n){return new or(n)}function qp(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function Km(n){return n.collectionGroup!==null}function rs(n){let e=ce(n);if(e.Ie===null){e.Ie=[];let t=new Set;for(let s of e.explicitOrderBy)e.Ie.push(s),t.add(s.field.canonicalString());let r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let c=new tt(gt.comparator);return a.filters.forEach((u=>{u.getFlattenedFilters().forEach((h=>{h.isInequality()&&(c=c.add(h.field))}))})),c})(e).forEach((s=>{t.has(s.canonicalString())||s.isKeyField()||e.Ie.push(new Kr(s,r))})),t.has(gt.keyField().canonicalString())||e.Ie.push(new Kr(gt.keyField(),r))}return e.Ie}function qt(n){let e=ce(n);return e.Ee||(e.Ee=Wm(e,rs(n))),e.Ee}function Rv(n){let e=ce(n);return e.de||(e.de=Wm(e,n.explicitOrderBy)),e.de}function Wm(n,e){if(n.limitType==="F")return Bp(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map((i=>{let s=i.dir==="desc"?"asc":"desc";return new Kr(i.field,s)}));let t=n.endAt?new $r(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new $r(n.startAt.position,n.startAt.inclusive):null;return Bp(n.path,n.collectionGroup,e,n.filters,n.limit,t,r)}}function qu(n,e){let t=n.filters.concat([e]);return new or(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function ju(n,e,t){return new or(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function Ia(n,e){return mh(qt(n),qt(e))&&n.limitType===e.limitType}function Hm(n){return`${ph(qt(n))}|lt:${n.limitType}`}function Or(n){return`Query(target=${(function(t){let r=t.path.canonicalString();return t.collectionGroup!==null&&(r+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(r+=`, filters: [${t.filters.map((i=>Gm(i))).join(", ")}]`),Ts(t.limit)||(r+=", limit: "+t.limit),t.orderBy.length>0&&(r+=`, orderBy: [${t.orderBy.map((i=>(function(a){return`${a.field.canonicalString()} (${a.dir})`})(i))).join(", ")}]`),t.startAt&&(r+=", startAt: ",r+=t.startAt.inclusive?"b:":"a:",r+=t.startAt.position.map((i=>Gr(i))).join(",")),t.endAt&&(r+=", endAt: ",r+=t.endAt.inclusive?"a:":"b:",r+=t.endAt.position.map((i=>Gr(i))).join(",")),`Target(${r})`})(qt(n))}; limitType=${n.limitType})`}function va(n,e){return e.isFoundDocument()&&(function(r,i){let s=i.key.path;return r.collectionGroup!==null?i.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(s):se.isDocumentKey(r.path)?r.path.isEqual(s):r.path.isImmediateParentOf(s)})(n,e)&&(function(r,i){for(let s of rs(r))if(!s.field.isKeyField()&&i.data.field(s.field)===null)return!1;return!0})(n,e)&&(function(r,i){for(let s of r.filters)if(!s.matches(i))return!1;return!0})(n,e)&&(function(r,i){return!(r.startAt&&!(function(a,c,u){let h=Fp(a,c,u);return a.inclusive?h<=0:h<0})(r.startAt,rs(r),i)||r.endAt&&!(function(a,c,u){let h=Fp(a,c,u);return a.inclusive?h>=0:h>0})(r.endAt,rs(r),i))})(n,e)}function Pv(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function Qm(n){return(e,t)=>{let r=!1;for(let i of rs(n)){let s=kv(i,e,t);if(s!==0)return s;r=r||i.field.isKeyField()}return 0}}function kv(n,e,t){let r=n.field.isKeyField()?se.comparator(e.key,t.key):(function(s,a,c){let u=a.data.field(s),h=c.data.field(s);return u!==null&&h!==null?zr(u,h):ie(42886)})(n.field,e,t);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return ie(19790,{direction:n.dir})}}/**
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
 */var nn=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r!==void 0){for(let[i,s]of r)if(this.equalsFn(i,e))return s}}has(e){return this.get(e)!==void 0}set(e,t){let r=this.mapKeyFn(e),i=this.inner[r];if(i===void 0)return this.inner[r]=[[e,t]],void this.innerSize++;for(let s=0;s<i.length;s++)if(this.equalsFn(i[s][0],e))return void(i[s]=[e,t]);i.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r===void 0)return!1;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return r.length===1?delete this.inner[t]:r.splice(i,1),this.innerSize--,!0;return!1}forEach(e){Dn(this.inner,((t,r)=>{for(let[i,s]of r)e(i,s)}))}isEmpty(){return Nm(this.inner)}size(){return this.innerSize}};/**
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
 */var Cv=new Be(se.comparator);function rn(){return Cv}var Jm=new Be(se.comparator);function es(...n){let e=Jm;for(let t of n)e=e.insert(t.key,t);return e}function Ym(n){let e=Jm;return n.forEach(((t,r)=>e=e.insert(t,r.overlayedDocument))),e}function tr(){return is()}function Xm(){return is()}function is(){return new nn((n=>n.toString()),((n,e)=>n.isEqual(e)))}var Dv=new Be(se.comparator),Nv=new tt(se.comparator);function we(...n){let e=Nv;for(let t of n)e=e.add(t);return e}var xv=new tt(ye);function Ov(){return xv}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gh(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:us(e)?"-0":e}}function Zm(n){return{integerValue:""+n}}function Vv(n,e){return uv(e)?Zm(e):gh(n,e)}/**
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
 */var Wr=class{constructor(){this._=void 0}};function Mv(n,e,t){return n instanceof ar?(function(i,s){let a={fields:{[Om]:{stringValue:xm},[Mm]:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return s&&lh(s)&&(s=ya(s)),s&&(a.fields[Vm]=s),{mapValue:a}})(t,e):n instanceof cr?tg(n,e):n instanceof Pn?ng(n,e):(function(i,s){let a=eg(i,s),c=jp(a)+jp(i.Ae);return Cu(a)&&Cu(i.Ae)?Zm(c):gh(i.serializer,c)})(n,e)}function Lv(n,e,t){return n instanceof cr?tg(n,e):n instanceof Pn?ng(n,e):t}function eg(n,e){return n instanceof Hr?(function(r){return Cu(r)||(function(s){return!!s&&"doubleValue"in s})(r)})(e)?e:{integerValue:0}:null}var ar=class extends Wr{},cr=class extends Wr{constructor(e){super(),this.elements=e}};function tg(n,e){let t=rg(e);for(let r of n.elements)t.some((i=>jt(i,r)))||t.push(r);return{arrayValue:{values:t}}}var Pn=class extends Wr{constructor(e){super(),this.elements=e}};function ng(n,e){let t=rg(e);for(let r of n.elements)t=t.filter((i=>!jt(i,r)));return{arrayValue:{values:t}}}var Hr=class extends Wr{constructor(e,t){super(),this.serializer=e,this.Ae=t}};function jp(n){return Le(n.integerValue||n.doubleValue)}function rg(n){return fh(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}/**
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
 */var Go=class{constructor(e,t){this.field=e,this.transform=t}};function Fv(n,e){return n.field.isEqual(e.field)&&(function(r,i){return r instanceof cr&&i instanceof cr||r instanceof Pn&&i instanceof Pn?Br(r.elements,i.elements,jt):r instanceof Hr&&i instanceof Hr?jt(r.Ae,i.Ae):r instanceof ar&&i instanceof ar})(n.transform,e.transform)}var zu=class{constructor(e,t){this.version=e,this.transformResults=t}},pt=class n{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new n}static exists(e){return new n(void 0,e)}static updateTime(e){return new n(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function Vo(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}var Qr=class{};function ig(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new Jr(n.key,pt.none()):new ur(n.key,n.data,pt.none());{let t=n.data,r=lt.empty(),i=new tt(gt.comparator);for(let s of e.fields)if(!i.has(s)){let a=t.field(s);a===null&&s.length>1&&(s=s.popLast(),a=t.field(s)),a===null?r.delete(s):r.set(s,a),i=i.add(s)}return new zt(n.key,r,new Pt(i.toArray()),pt.none())}}function Uv(n,e,t){n instanceof ur?(function(i,s,a){let c=i.value.clone(),u=Gp(i.fieldTransforms,s,a.transformResults);c.setAll(u),s.convertToFoundDocument(a.version,c).setHasCommittedMutations()})(n,e,t):n instanceof zt?(function(i,s,a){if(!Vo(i.precondition,s))return void s.convertToUnknownDocument(a.version);let c=Gp(i.fieldTransforms,s,a.transformResults),u=s.data;u.setAll(sg(i)),u.setAll(c),s.convertToFoundDocument(a.version,u).setHasCommittedMutations()})(n,e,t):(function(i,s,a){s.convertToNoDocument(a.version).setHasCommittedMutations()})(0,e,t)}function ss(n,e,t,r){return n instanceof ur?(function(s,a,c,u){if(!Vo(s.precondition,a))return c;let h=s.value.clone(),g=$p(s.fieldTransforms,u,a);return h.setAll(g),a.convertToFoundDocument(a.version,h).setHasLocalMutations(),null})(n,e,t,r):n instanceof zt?(function(s,a,c,u){if(!Vo(s.precondition,a))return c;let h=$p(s.fieldTransforms,u,a),g=a.data;return g.setAll(sg(s)),g.setAll(h),a.convertToFoundDocument(a.version,g).setHasLocalMutations(),c===null?null:c.unionWith(s.fieldMask.fields).unionWith(s.fieldTransforms.map((_=>_.field)))})(n,e,t,r):(function(s,a,c){return Vo(s.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):c})(n,e,t)}function Bv(n,e){let t=null;for(let r of n.fieldTransforms){let i=e.data.field(r.field),s=eg(r.transform,i||null);s!=null&&(t===null&&(t=lt.empty()),t.set(r.field,s))}return t||null}function zp(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!(function(r,i){return r===void 0&&i===void 0||!(!r||!i)&&Br(r,i,((s,a)=>Fv(s,a)))})(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}var ur=class extends Qr{constructor(e,t,r,i=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}},zt=class extends Qr{constructor(e,t,r,i,s=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=i,this.fieldTransforms=s,this.type=1}getFieldMask(){return this.fieldMask}};function sg(n){let e=new Map;return n.fieldMask.fields.forEach((t=>{if(!t.isEmpty()){let r=n.data.field(t);e.set(t,r)}})),e}function Gp(n,e,t){let r=new Map;ve(n.length===t.length,32656,{Re:t.length,Ve:n.length});for(let i=0;i<t.length;i++){let s=n[i],a=s.transform,c=e.data.field(s.field);r.set(s.field,Lv(a,c,t[i]))}return r}function $p(n,e,t){let r=new Map;for(let i of n){let s=i.transform,a=t.data.field(i.field);r.set(i.field,Mv(s,a,e))}return r}var Jr=class extends Qr{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},$o=class extends Qr{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};/**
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
 */var Gu=class{constructor(e,t,r,i){this.batchId=e,this.localWriteTime=t,this.baseMutations=r,this.mutations=i}applyToRemoteDocument(e,t){let r=t.mutationResults;for(let i=0;i<this.mutations.length;i++){let s=this.mutations[i];s.key.isEqual(e.key)&&Uv(s,e,r[i])}}applyToLocalView(e,t){for(let r of this.baseMutations)r.key.isEqual(e.key)&&(t=ss(r,e,t,this.localWriteTime));for(let r of this.mutations)r.key.isEqual(e.key)&&(t=ss(r,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let r=Xm();return this.mutations.forEach((i=>{let s=e.get(i.key),a=s.overlayedDocument,c=this.applyToLocalView(a,s.mutatedFields);c=t.has(i.key)?null:c;let u=ig(a,c);u!==null&&r.set(i.key,u),a.isValidDocument()||a.convertToNoDocument(le.min())})),r}keys(){return this.mutations.reduce(((e,t)=>e.add(t.key)),we())}isEqual(e){return this.batchId===e.batchId&&Br(this.mutations,e.mutations,((t,r)=>zp(t,r)))&&Br(this.baseMutations,e.baseMutations,((t,r)=>zp(t,r)))}},$u=class n{constructor(e,t,r,i){this.batch=e,this.commitVersion=t,this.mutationResults=r,this.docVersions=i}static from(e,t,r){ve(e.mutations.length===r.length,58842,{me:e.mutations.length,fe:r.length});let i=(function(){return Dv})(),s=e.mutations;for(let a=0;a<s.length;a++)i=i.insert(s[a].key,r[a].version);return new n(e,t,r,i)}};/**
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
 */var Ku=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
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
 */var Wu=class{constructor(e,t,r){this.alias=e,this.aggregateType=t,this.fieldPath=r}};/**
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
 */var Hu=class{constructor(e,t){this.count=e,this.unchangedNames=t}};/**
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
 */var $e,Ee;function og(n){switch(n){case B.OK:return ie(64938);case B.CANCELLED:case B.UNKNOWN:case B.DEADLINE_EXCEEDED:case B.RESOURCE_EXHAUSTED:case B.INTERNAL:case B.UNAVAILABLE:case B.UNAUTHENTICATED:return!1;case B.INVALID_ARGUMENT:case B.NOT_FOUND:case B.ALREADY_EXISTS:case B.PERMISSION_DENIED:case B.FAILED_PRECONDITION:case B.ABORTED:case B.OUT_OF_RANGE:case B.UNIMPLEMENTED:case B.DATA_LOSS:return!0;default:return ie(15467,{code:n})}}function ag(n){if(n===void 0)return Zt("GRPC error has no .code"),B.UNKNOWN;switch(n){case $e.OK:return B.OK;case $e.CANCELLED:return B.CANCELLED;case $e.UNKNOWN:return B.UNKNOWN;case $e.DEADLINE_EXCEEDED:return B.DEADLINE_EXCEEDED;case $e.RESOURCE_EXHAUSTED:return B.RESOURCE_EXHAUSTED;case $e.INTERNAL:return B.INTERNAL;case $e.UNAVAILABLE:return B.UNAVAILABLE;case $e.UNAUTHENTICATED:return B.UNAUTHENTICATED;case $e.INVALID_ARGUMENT:return B.INVALID_ARGUMENT;case $e.NOT_FOUND:return B.NOT_FOUND;case $e.ALREADY_EXISTS:return B.ALREADY_EXISTS;case $e.PERMISSION_DENIED:return B.PERMISSION_DENIED;case $e.FAILED_PRECONDITION:return B.FAILED_PRECONDITION;case $e.ABORTED:return B.ABORTED;case $e.OUT_OF_RANGE:return B.OUT_OF_RANGE;case $e.UNIMPLEMENTED:return B.UNIMPLEMENTED;case $e.DATA_LOSS:return B.DATA_LOSS;default:return ie(39323,{code:n})}}(Ee=$e||($e={}))[Ee.OK=0]="OK",Ee[Ee.CANCELLED=1]="CANCELLED",Ee[Ee.UNKNOWN=2]="UNKNOWN",Ee[Ee.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",Ee[Ee.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",Ee[Ee.NOT_FOUND=5]="NOT_FOUND",Ee[Ee.ALREADY_EXISTS=6]="ALREADY_EXISTS",Ee[Ee.PERMISSION_DENIED=7]="PERMISSION_DENIED",Ee[Ee.UNAUTHENTICATED=16]="UNAUTHENTICATED",Ee[Ee.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",Ee[Ee.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",Ee[Ee.ABORTED=10]="ABORTED",Ee[Ee.OUT_OF_RANGE=11]="OUT_OF_RANGE",Ee[Ee.UNIMPLEMENTED=12]="UNIMPLEMENTED",Ee[Ee.INTERNAL=13]="INTERNAL",Ee[Ee.UNAVAILABLE=14]="UNAVAILABLE",Ee[Ee.DATA_LOSS=15]="DATA_LOSS";/**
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
 */var qv=null;/**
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
 */function jv(){return new TextEncoder}/**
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
 */var zv=new Jt([4294967295,4294967295],0);function Kp(n){let e=jv().encode(n),t=new uu;return t.update(e),new Uint8Array(t.digest())}function Wp(n){let e=new DataView(n.buffer),t=e.getUint32(0,!0),r=e.getUint32(4,!0),i=e.getUint32(8,!0),s=e.getUint32(12,!0);return[new Jt([t,r],0),new Jt([i,s],0)]}var Qu=class n{constructor(e,t,r){if(this.bitmap=e,this.padding=t,this.hashCount=r,t<0||t>=8)throw new nr(`Invalid padding: ${t}`);if(r<0)throw new nr(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new nr(`Invalid hash count: ${r}`);if(e.length===0&&t!==0)throw new nr(`Invalid padding when bitmap length is 0: ${t}`);this.ge=8*e.length-t,this.pe=Jt.fromNumber(this.ge)}ye(e,t,r){let i=e.add(t.multiply(Jt.fromNumber(r)));return i.compare(zv)===1&&(i=new Jt([i.getBits(0),i.getBits(1)],0)),i.modulo(this.pe).toNumber()}we(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.ge===0)return!1;let t=Kp(e),[r,i]=Wp(t);for(let s=0;s<this.hashCount;s++){let a=this.ye(r,i,s);if(!this.we(a))return!1}return!0}static create(e,t,r){let i=e%8==0?0:8-e%8,s=new Uint8Array(Math.ceil(e/8)),a=new n(s,i,t);return r.forEach((c=>a.insert(c))),a}insert(e){if(this.ge===0)return;let t=Kp(e),[r,i]=Wp(t);for(let s=0;s<this.hashCount;s++){let a=this.ye(r,i,s);this.Se(a)}}Se(e){let t=Math.floor(e/8),r=e%8;this.bitmap[t]|=1<<r}},nr=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};/**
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
 */var Ko=class n{constructor(e,t,r,i,s){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=r,this.documentUpdates=i,this.resolvedLimboDocuments=s}static createSynthesizedRemoteEventForCurrentChange(e,t,r){let i=new Map;return i.set(e,ds.createSynthesizedTargetChangeForCurrentChange(e,t,r)),new n(le.min(),i,new Be(ye),rn(),we())}},ds=class n{constructor(e,t,r,i,s){this.resumeToken=e,this.current=t,this.addedDocuments=r,this.modifiedDocuments=i,this.removedDocuments=s}static createSynthesizedTargetChangeForCurrentChange(e,t,r){return new n(r,t,we(),we(),we())}};/**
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
 */var Lr=class{constructor(e,t,r,i){this.be=e,this.removedTargetIds=t,this.key=r,this.De=i}},Wo=class{constructor(e,t){this.targetId=e,this.Ce=t}},Ho=class{constructor(e,t,r=st.EMPTY_BYTE_STRING,i=null){this.state=e,this.targetIds=t,this.resumeToken=r,this.cause=i}},Qo=class{constructor(){this.ve=0,this.Fe=Hp(),this.Me=st.EMPTY_BYTE_STRING,this.xe=!1,this.Oe=!0}get current(){return this.xe}get resumeToken(){return this.Me}get Ne(){return this.ve!==0}get Be(){return this.Oe}Le(e){e.approximateByteSize()>0&&(this.Oe=!0,this.Me=e)}ke(){let e=we(),t=we(),r=we();return this.Fe.forEach(((i,s)=>{switch(s){case 0:e=e.add(i);break;case 2:t=t.add(i);break;case 1:r=r.add(i);break;default:ie(38017,{changeType:s})}})),new ds(this.Me,this.xe,e,t,r)}qe(){this.Oe=!1,this.Fe=Hp()}Qe(e,t){this.Oe=!0,this.Fe=this.Fe.insert(e,t)}$e(e){this.Oe=!0,this.Fe=this.Fe.remove(e)}Ue(){this.ve+=1}Ke(){this.ve-=1,ve(this.ve>=0,3241,{ve:this.ve})}We(){this.Oe=!0,this.xe=!0}},Ju=class{constructor(e){this.Ge=e,this.ze=new Map,this.je=rn(),this.Je=Do(),this.He=Do(),this.Ye=new Be(ye)}Ze(e){for(let t of e.be)e.De&&e.De.isFoundDocument()?this.Xe(t,e.De):this.et(t,e.key,e.De);for(let t of e.removedTargetIds)this.et(t,e.key,e.De)}tt(e){this.forEachTarget(e,(t=>{let r=this.nt(t);switch(e.state){case 0:this.rt(t)&&r.Le(e.resumeToken);break;case 1:r.Ke(),r.Ne||r.qe(),r.Le(e.resumeToken);break;case 2:r.Ke(),r.Ne||this.removeTarget(t);break;case 3:this.rt(t)&&(r.We(),r.Le(e.resumeToken));break;case 4:this.rt(t)&&(this.it(t),r.Le(e.resumeToken));break;default:ie(56790,{state:e.state})}}))}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.ze.forEach(((r,i)=>{this.rt(i)&&t(i)}))}st(e){let t=e.targetId,r=e.Ce.count,i=this.ot(t);if(i){let s=i.target;if(Bu(s))if(r===0){let a=new se(s.path);this.et(t,a,wt.newNoDocument(a,le.min()))}else ve(r===1,20013,{expectedCount:r});else{let a=this._t(t);if(a!==r){let c=this.ut(e),u=c?this.ct(c,e,a):1;if(u!==0){this.it(t);let h=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Ye=this.Ye.insert(t,h)}qv?.lt((function(g,_,T,A,S){let C={localCacheCount:g,existenceFilterCount:_.count,databaseId:T.database,projectId:T.projectId},k=_.unchangedNames;return k&&(C.bloomFilter={applied:S===0,hashCount:k?.hashCount??0,bitmapLength:k?.bits?.bitmap?.length??0,padding:k?.bits?.padding??0,mightContain:q=>A?.mightContain(q)??!1}),C})(a,e.Ce,this.Ge.ht(),c,u))}}}}ut(e){let t=e.Ce.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:r="",padding:i=0},hashCount:s=0}=t,a,c;try{a=tn(r).toUint8Array()}catch(u){if(u instanceof Bo)return Ur("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{c=new Qu(a,i,s)}catch(u){return Ur(u instanceof nr?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return c.ge===0?null:c}ct(e,t,r){return t.Ce.count===r-this.Pt(e,t.targetId)?0:2}Pt(e,t){let r=this.Ge.getRemoteKeysForTarget(t),i=0;return r.forEach((s=>{let a=this.Ge.ht(),c=`projects/${a.projectId}/databases/${a.database}/documents/${s.path.canonicalString()}`;e.mightContain(c)||(this.et(t,s,null),i++)})),i}Tt(e){let t=new Map;this.ze.forEach(((s,a)=>{let c=this.ot(a);if(c){if(s.current&&Bu(c.target)){let u=new se(c.target.path);this.It(u).has(a)||this.Et(a,u)||this.et(a,u,wt.newNoDocument(u,e))}s.Be&&(t.set(a,s.ke()),s.qe())}}));let r=we();this.He.forEach(((s,a)=>{let c=!0;a.forEachWhile((u=>{let h=this.ot(u);return!h||h.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)})),c&&(r=r.add(s))})),this.je.forEach(((s,a)=>a.setReadTime(e)));let i=new Ko(e,t,this.Ye,this.je,r);return this.je=rn(),this.Je=Do(),this.He=Do(),this.Ye=new Be(ye),i}Xe(e,t){if(!this.rt(e))return;let r=this.Et(e,t.key)?2:0;this.nt(e).Qe(t.key,r),this.je=this.je.insert(t.key,t),this.Je=this.Je.insert(t.key,this.It(t.key).add(e)),this.He=this.He.insert(t.key,this.dt(t.key).add(e))}et(e,t,r){if(!this.rt(e))return;let i=this.nt(e);this.Et(e,t)?i.Qe(t,1):i.$e(t),this.He=this.He.insert(t,this.dt(t).delete(e)),this.He=this.He.insert(t,this.dt(t).add(e)),r&&(this.je=this.je.insert(t,r))}removeTarget(e){this.ze.delete(e)}_t(e){let t=this.nt(e).ke();return this.Ge.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}Ue(e){this.nt(e).Ue()}nt(e){let t=this.ze.get(e);return t||(t=new Qo,this.ze.set(e,t)),t}dt(e){let t=this.He.get(e);return t||(t=new tt(ye),this.He=this.He.insert(e,t)),t}It(e){let t=this.Je.get(e);return t||(t=new tt(ye),this.Je=this.Je.insert(e,t)),t}rt(e){let t=this.ot(e)!==null;return t||Y("WatchChangeAggregator","Detected inactive target",e),t}ot(e){let t=this.ze.get(e);return t&&t.Ne?null:this.Ge.At(e)}it(e){this.ze.set(e,new Qo),this.Ge.getRemoteKeysForTarget(e).forEach((t=>{this.et(e,t,null)}))}Et(e,t){return this.Ge.getRemoteKeysForTarget(e).has(t)}};function Do(){return new Be(se.comparator)}function Hp(){return new Be(se.comparator)}var Gv={asc:"ASCENDING",desc:"DESCENDING"},$v={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},Kv={and:"AND",or:"OR"},Yu=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function Xu(n,e){return n.useProto3Json||Ts(e)?e:{value:e}}function Jo(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function cg(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function Wv(n,e){return Jo(n,e.toTimestamp())}function yt(n){return ve(!!n,49232),le.fromTimestamp((function(t){let r=en(t);return new Se(r.seconds,r.nanos)})(n))}function _h(n,e){return Zu(n,e).canonicalString()}function Zu(n,e){let t=(function(i){return new Ne(["projects",i.projectId,"databases",i.database])})(n).child("documents");return e===void 0?t:t.child(e)}function ug(n){let e=Ne.fromString(n);return ve(gg(e),10190,{key:e.toString()}),e}function Yo(n,e){return _h(n.databaseId,e.path)}function os(n,e){let t=ug(e);if(t.get(1)!==n.databaseId.projectId)throw new Q(B.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new Q(B.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new se(hg(t))}function lg(n,e){return _h(n.databaseId,e)}function Hv(n){let e=ug(n);return e.length===4?Ne.emptyPath():hg(e)}function el(n){return new Ne(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function hg(n){return ve(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function Qp(n,e,t){return{name:Yo(n,e),fields:t.value.mapValue.fields}}function Qv(n,e){return"found"in e?(function(r,i){ve(!!i.found,43571),i.found.name,i.found.updateTime;let s=os(r,i.found.name),a=yt(i.found.updateTime),c=i.found.createTime?yt(i.found.createTime):le.min(),u=new lt({mapValue:{fields:i.found.fields}});return wt.newFoundDocument(s,a,c,u)})(n,e):"missing"in e?(function(r,i){ve(!!i.missing,3894),ve(!!i.readTime,22933);let s=os(r,i.missing),a=yt(i.readTime);return wt.newNoDocument(s,a)})(n,e):ie(7234,{result:e})}function Jv(n,e){let t;if("targetChange"in e){e.targetChange;let r=(function(h){return h==="NO_CHANGE"?0:h==="ADD"?1:h==="REMOVE"?2:h==="CURRENT"?3:h==="RESET"?4:ie(39313,{state:h})})(e.targetChange.targetChangeType||"NO_CHANGE"),i=e.targetChange.targetIds||[],s=(function(h,g){return h.useProto3Json?(ve(g===void 0||typeof g=="string",58123),st.fromBase64String(g||"")):(ve(g===void 0||g instanceof Buffer||g instanceof Uint8Array,16193),st.fromUint8Array(g||new Uint8Array))})(n,e.targetChange.resumeToken),a=e.targetChange.cause,c=a&&(function(h){let g=h.code===void 0?B.UNKNOWN:ag(h.code);return new Q(g,h.message||"")})(a);t=new Ho(r,i,s,c||null)}else if("documentChange"in e){e.documentChange;let r=e.documentChange;r.document,r.document.name,r.document.updateTime;let i=os(n,r.document.name),s=yt(r.document.updateTime),a=r.document.createTime?yt(r.document.createTime):le.min(),c=new lt({mapValue:{fields:r.document.fields}}),u=wt.newFoundDocument(i,s,a,c),h=r.targetIds||[],g=r.removedTargetIds||[];t=new Lr(h,g,u.key,u)}else if("documentDelete"in e){e.documentDelete;let r=e.documentDelete;r.document;let i=os(n,r.document),s=r.readTime?yt(r.readTime):le.min(),a=wt.newNoDocument(i,s),c=r.removedTargetIds||[];t=new Lr([],c,a.key,a)}else if("documentRemove"in e){e.documentRemove;let r=e.documentRemove;r.document;let i=os(n,r.document),s=r.removedTargetIds||[];t=new Lr([],s,i,null)}else{if(!("filter"in e))return ie(11601,{Rt:e});{e.filter;let r=e.filter;r.targetId;let{count:i=0,unchangedNames:s}=r,a=new Hu(i,s),c=r.targetId;t=new Wo(c,a)}}return t}function dg(n,e){let t;if(e instanceof ur)t={update:Qp(n,e.key,e.value)};else if(e instanceof Jr)t={delete:Yo(n,e.key)};else if(e instanceof zt)t={update:Qp(n,e.key,e.data),updateMask:sE(e.fieldMask)};else{if(!(e instanceof $o))return ie(16599,{Vt:e.type});t={verify:Yo(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map((r=>(function(s,a){let c=a.transform;if(c instanceof ar)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof cr)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof Pn)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof Hr)return{fieldPath:a.field.canonicalString(),increment:c.Ae};throw ie(20930,{transform:a.transform})})(0,r)))),e.precondition.isNone||(t.currentDocument=(function(i,s){return s.updateTime!==void 0?{updateTime:Wv(i,s.updateTime)}:s.exists!==void 0?{exists:s.exists}:ie(27497)})(n,e.precondition)),t}function Yv(n,e){return n&&n.length>0?(ve(e!==void 0,14353),n.map((t=>(function(i,s){let a=i.updateTime?yt(i.updateTime):yt(s);return a.isEqual(le.min())&&(a=yt(s)),new zu(a,i.transformResults||[])})(t,e)))):[]}function Xv(n,e){return{documents:[lg(n,e.path)]}}function fg(n,e){let t={structuredQuery:{}},r=e.path,i;e.collectionGroup!==null?(i=r,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(i=r.popLast(),t.structuredQuery.from=[{collectionId:r.lastSegment()}]),t.parent=lg(n,i);let s=(function(h){if(h.length!==0)return mg(Nt.create(h,"and"))})(e.filters);s&&(t.structuredQuery.where=s);let a=(function(h){if(h.length!==0)return h.map((g=>(function(T){return{field:vn(T.field),direction:nE(T.dir)}})(g)))})(e.orderBy);a&&(t.structuredQuery.orderBy=a);let c=Xu(n,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=(function(h){return{before:h.inclusive,values:h.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(h){return{before:!h.inclusive,values:h.position}})(e.endAt)),{ft:t,parent:i}}function Zv(n,e,t,r){let{ft:i,parent:s}=fg(n,e),a={},c=[],u=0;return t.forEach((h=>{let g=r?h.alias:"aggregate_"+u++;a[g]=h.alias,h.aggregateType==="count"?c.push({alias:g,count:{}}):h.aggregateType==="avg"?c.push({alias:g,avg:{field:vn(h.fieldPath)}}):h.aggregateType==="sum"&&c.push({alias:g,sum:{field:vn(h.fieldPath)}})})),{request:{structuredAggregationQuery:{aggregations:c,structuredQuery:i.structuredQuery},parent:i.parent},gt:a,parent:s}}function eE(n){let e=Hv(n.parent),t=n.structuredQuery,r=t.from?t.from.length:0,i=null;if(r>0){ve(r===1,65062);let g=t.from[0];g.allDescendants?i=g.collectionId:e=e.child(g.collectionId)}let s=[];t.where&&(s=(function(_){let T=pg(_);return T instanceof Nt&&jm(T)?T.getFilters():[T]})(t.where));let a=[];t.orderBy&&(a=(function(_){return _.map((T=>(function(S){return new Kr(Vr(S.field),(function(k){switch(k){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(S.direction))})(T)))})(t.orderBy));let c=null;t.limit&&(c=(function(_){let T;return T=typeof _=="object"?_.value:_,Ts(T)?null:T})(t.limit));let u=null;t.startAt&&(u=(function(_){let T=!!_.before,A=_.values||[];return new $r(A,T)})(t.startAt));let h=null;return t.endAt&&(h=(function(_){let T=!_.before,A=_.values||[];return new $r(A,T)})(t.endAt)),Sv(e,i,a,s,c,"F",u,h)}function tE(n,e){let t=(function(i){switch(i){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return ie(28987,{purpose:i})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function pg(n){return n.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":let r=Vr(t.unaryFilter.field);return We.create(r,"==",{doubleValue:NaN});case"IS_NULL":let i=Vr(t.unaryFilter.field);return We.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let s=Vr(t.unaryFilter.field);return We.create(s,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let a=Vr(t.unaryFilter.field);return We.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return ie(61313);default:return ie(60726)}})(n):n.fieldFilter!==void 0?(function(t){return We.create(Vr(t.fieldFilter.field),(function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return ie(58110);default:return ie(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(t){return Nt.create(t.compositeFilter.filters.map((r=>pg(r))),(function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return ie(1026)}})(t.compositeFilter.op))})(n):ie(30097,{filter:n})}function nE(n){return Gv[n]}function rE(n){return $v[n]}function iE(n){return Kv[n]}function vn(n){return{fieldPath:n.canonicalString()}}function Vr(n){return gt.fromServerFormat(n.fieldPath)}function mg(n){return n instanceof We?(function(t){if(t.op==="=="){if(Lp(t.value))return{unaryFilter:{field:vn(t.field),op:"IS_NAN"}};if(Mp(t.value))return{unaryFilter:{field:vn(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(Lp(t.value))return{unaryFilter:{field:vn(t.field),op:"IS_NOT_NAN"}};if(Mp(t.value))return{unaryFilter:{field:vn(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:vn(t.field),op:rE(t.op),value:t.value}}})(n):n instanceof Nt?(function(t){let r=t.getFilters().map((i=>mg(i)));return r.length===1?r[0]:{compositeFilter:{op:iE(t.op),filters:r}}})(n):ie(54877,{filter:n})}function sE(n){let e=[];return n.fields.forEach((t=>e.push(t.canonicalString()))),{fieldPaths:e}}function gg(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}/**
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
 */var fs=class n{constructor(e,t,r,i,s=le.min(),a=le.min(),c=st.EMPTY_BYTE_STRING,u=null){this.target=e,this.targetId=t,this.purpose=r,this.sequenceNumber=i,this.snapshotVersion=s,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=c,this.expectedCount=u}withSequenceNumber(e){return new n(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};/**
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
 */var tl=class{constructor(e){this.yt=e}};function oE(n){let e=eE({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?ju(e,e.limit,"L"):e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var Xo=class{constructor(){}Dt(e,t){this.Ct(e,t),t.vt()}Ct(e,t){if("nullValue"in e)this.Ft(t,5);else if("booleanValue"in e)this.Ft(t,10),t.Mt(e.booleanValue?1:0);else if("integerValue"in e)this.Ft(t,15),t.Mt(Le(e.integerValue));else if("doubleValue"in e){let r=Le(e.doubleValue);isNaN(r)?this.Ft(t,13):(this.Ft(t,15),us(r)?t.Mt(0):t.Mt(r))}else if("timestampValue"in e){let r=e.timestampValue;this.Ft(t,20),typeof r=="string"&&(r=en(r)),t.xt(`${r.seconds||""}`),t.Mt(r.nanos||0)}else if("stringValue"in e)this.Ot(e.stringValue,t),this.Nt(t);else if("bytesValue"in e)this.Ft(t,30),t.Bt(tn(e.bytesValue)),this.Nt(t);else if("referenceValue"in e)this.Lt(e.referenceValue,t);else if("geoPointValue"in e){let r=e.geoPointValue;this.Ft(t,45),t.Mt(r.latitude||0),t.Mt(r.longitude||0)}else"mapValue"in e?Um(e)?this.Ft(t,Number.MAX_SAFE_INTEGER):Fm(e)?this.kt(e.mapValue,t):(this.qt(e.mapValue,t),this.Nt(t)):"arrayValue"in e?(this.Qt(e.arrayValue,t),this.Nt(t)):ie(19022,{$t:e})}Ot(e,t){this.Ft(t,25),this.Ut(e,t)}Ut(e,t){t.xt(e)}qt(e,t){let r=e.fields||{};this.Ft(t,55);for(let i of Object.keys(r))this.Ot(i,t),this.Ct(r[i],t)}kt(e,t){let r=e.fields||{};this.Ft(t,53);let i=jr,s=r[i].arrayValue?.values?.length||0;this.Ft(t,15),t.Mt(Le(s)),this.Ot(i,t),this.Ct(r[i],t)}Qt(e,t){let r=e.values||[];this.Ft(t,50);for(let i of r)this.Ct(i,t)}Lt(e,t){this.Ft(t,37),se.fromName(e).path.forEach((r=>{this.Ft(t,60),this.Ut(r,t)}))}Ft(e,t){e.Mt(t)}Nt(e){e.Mt(2)}};Xo.Kt=new Xo;/**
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
 */var nl=class{constructor(){this.Cn=new rl}addToCollectionParentIndex(e,t){return this.Cn.add(t),j.resolve()}getCollectionParents(e,t){return j.resolve(this.Cn.getEntries(t))}addFieldIndex(e,t){return j.resolve()}deleteFieldIndex(e,t){return j.resolve()}deleteAllFieldIndexes(e){return j.resolve()}createTargetIndexes(e,t){return j.resolve()}getDocumentsMatchingTarget(e,t){return j.resolve(null)}getIndexType(e,t){return j.resolve(0)}getFieldIndexes(e,t){return j.resolve([])}getNextCollectionGroupToUpdate(e){return j.resolve(null)}getMinOffset(e,t){return j.resolve(sr.min())}getMinOffsetFromCollectionGroup(e,t){return j.resolve(sr.min())}updateCollectionGroup(e,t,r){return j.resolve()}updateIndexEntries(e,t){return j.resolve()}},rl=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),r=e.popLast(),i=this.index[t]||new tt(Ne.comparator),s=!i.has(r);return this.index[t]=i.add(r),s}has(e){let t=e.lastSegment(),r=e.popLast(),i=this.index[t];return i&&i.has(r)}getEntries(e){return(this.index[e]||new tt(Ne.comparator)).toArray()}};/**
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
 */var aA=new Uint8Array(0);/**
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
 */var Jp={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},_g=41943040,Rt=class n{static withCacheSize(e){return new n(e,n.DEFAULT_COLLECTION_PERCENTILE,n.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=r}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */Rt.DEFAULT_COLLECTION_PERCENTILE=10,Rt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,Rt.DEFAULT=new Rt(_g,Rt.DEFAULT_COLLECTION_PERCENTILE,Rt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),Rt.DISABLED=new Rt(-1,0,0);/**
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
 */var ps=class n{constructor(e){this.ar=e}next(){return this.ar+=2,this.ar}static ur(){return new n(0)}static cr(){return new n(-1)}};/**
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
 */var Yp="LruGarbageCollector",aE=1048576;function Xp([n,e],[t,r]){let i=ye(n,t);return i===0?ye(e,r):i}var il=class{constructor(e){this.Ir=e,this.buffer=new tt(Xp),this.Er=0}dr(){return++this.Er}Ar(e){let t=[e,this.dr()];if(this.buffer.size<this.Ir)this.buffer=this.buffer.add(t);else{let r=this.buffer.last();Xp(t,r)<0&&(this.buffer=this.buffer.delete(r).add(t))}}get maxValue(){return this.buffer.last()[0]}},sl=class{constructor(e,t,r){this.garbageCollector=e,this.asyncQueue=t,this.localStore=r,this.Rr=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Vr(6e4)}stop(){this.Rr&&(this.Rr.cancel(),this.Rr=null)}get started(){return this.Rr!==null}Vr(e){Y(Yp,`Garbage collection scheduled in ${e}ms`),this.Rr=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.Rr=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){ii(t)?Y(Yp,"Ignoring IndexedDB error during garbage collection: ",t):await ri(t)}await this.Vr(3e5)}))}},ol=class{constructor(e,t){this.mr=e,this.params=t}calculateTargetCount(e,t){return this.mr.gr(e).next((r=>Math.floor(t/100*r)))}nthSequenceNumber(e,t){if(t===0)return j.resolve(qr.ce);let r=new il(t);return this.mr.forEachTarget(e,(i=>r.Ar(i.sequenceNumber))).next((()=>this.mr.pr(e,(i=>r.Ar(i))))).next((()=>r.maxValue))}removeTargets(e,t,r){return this.mr.removeTargets(e,t,r)}removeOrphanedDocuments(e,t){return this.mr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(Y("LruGarbageCollector","Garbage collection skipped; disabled"),j.resolve(Jp)):this.getCacheSize(e).next((r=>r<this.params.cacheSizeCollectionThreshold?(Y("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),Jp):this.yr(e,t)))}getCacheSize(e){return this.mr.getCacheSize(e)}yr(e,t){let r,i,s,a,c,u,h,g=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((_=>(_>this.params.maximumSequenceNumbersToCollect?(Y("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${_}`),i=this.params.maximumSequenceNumbersToCollect):i=_,a=Date.now(),this.nthSequenceNumber(e,i)))).next((_=>(r=_,c=Date.now(),this.removeTargets(e,r,t)))).next((_=>(s=_,u=Date.now(),this.removeOrphanedDocuments(e,r)))).next((_=>(h=Date.now(),xr()<=ge.DEBUG&&Y("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-g}ms
	Determined least recently used ${i} in `+(c-a)+`ms
	Removed ${s} targets in `+(u-c)+`ms
	Removed ${_} documents in `+(h-u)+`ms
Total Duration: ${h-g}ms`),j.resolve({didRun:!0,sequenceNumbersCollected:i,targetsRemoved:s,documentsRemoved:_}))))}};function cE(n,e){return new ol(n,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var al=class{constructor(){this.changes=new nn((e=>e.toString()),((e,t)=>e.isEqual(t))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,wt.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let r=this.changes.get(t);return r!==void 0?j.resolve(r):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};/**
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
 */var cl=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};/**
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
 */var ul=class{constructor(e,t,r,i){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=r,this.indexManager=i}getDocument(e,t){let r=null;return this.documentOverlayCache.getOverlay(e,t).next((i=>(r=i,this.remoteDocumentCache.getEntry(e,t)))).next((i=>(r!==null&&ss(r.mutation,i,Pt.empty(),Se.now()),i)))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.getLocalViewOfDocuments(e,r,we()).next((()=>r))))}getLocalViewOfDocuments(e,t,r=we()){let i=tr();return this.populateOverlays(e,i,t).next((()=>this.computeViews(e,t,i,r).next((s=>{let a=es();return s.forEach(((c,u)=>{a=a.insert(c,u.overlayedDocument)})),a}))))}getOverlayedDocuments(e,t){let r=tr();return this.populateOverlays(e,r,t).next((()=>this.computeViews(e,t,r,we())))}populateOverlays(e,t,r){let i=[];return r.forEach((s=>{t.has(s)||i.push(s)})),this.documentOverlayCache.getOverlays(e,i).next((s=>{s.forEach(((a,c)=>{t.set(a,c)}))}))}computeViews(e,t,r,i){let s=rn(),a=is(),c=(function(){return is()})();return t.forEach(((u,h)=>{let g=r.get(h.key);i.has(h.key)&&(g===void 0||g.mutation instanceof zt)?s=s.insert(h.key,h):g!==void 0?(a.set(h.key,g.mutation.getFieldMask()),ss(g.mutation,h,g.mutation.getFieldMask(),Se.now())):a.set(h.key,Pt.empty())})),this.recalculateAndSaveOverlays(e,s).next((u=>(u.forEach(((h,g)=>a.set(h,g))),t.forEach(((h,g)=>c.set(h,new cl(g,a.get(h)??null)))),c)))}recalculateAndSaveOverlays(e,t){let r=is(),i=new Be(((a,c)=>a-c)),s=we();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next((a=>{for(let c of a)c.keys().forEach((u=>{let h=t.get(u);if(h===null)return;let g=r.get(u)||Pt.empty();g=c.applyToLocalView(h,g),r.set(u,g);let _=(i.get(c.batchId)||we()).add(u);i=i.insert(c.batchId,_)}))})).next((()=>{let a=[],c=i.getReverseIterator();for(;c.hasNext();){let u=c.getNext(),h=u.key,g=u.value,_=Xm();g.forEach((T=>{if(!s.has(T)){let A=ig(t.get(T),r.get(T));A!==null&&_.set(T,A),s=s.add(T)}})),a.push(this.documentOverlayCache.saveOverlays(e,h,_))}return j.waitFor(a)})).next((()=>r))}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.recalculateAndSaveOverlays(e,r)))}getDocumentsMatchingQuery(e,t,r,i){return(function(a){return se.isDocumentKey(a.path)&&a.collectionGroup===null&&a.filters.length===0})(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):Km(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,r,i):this.getDocumentsMatchingCollectionQuery(e,t,r,i)}getNextDocuments(e,t,r,i){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,r,i).next((s=>{let a=i-s.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,r.largestBatchId,i-s.size):j.resolve(tr()),c=cs,u=s;return a.next((h=>j.forEach(h,((g,_)=>(c<_.largestBatchId&&(c=_.largestBatchId),s.get(g)?j.resolve():this.remoteDocumentCache.getEntry(e,g).next((T=>{u=u.insert(g,T)}))))).next((()=>this.populateOverlays(e,h,s))).next((()=>this.computeViews(e,u,h,we()))).next((g=>({batchId:c,changes:Ym(g)})))))}))}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new se(t)).next((r=>{let i=es();return r.isFoundDocument()&&(i=i.insert(r.key,r)),i}))}getDocumentsMatchingCollectionGroupQuery(e,t,r,i){let s=t.collectionGroup,a=es();return this.indexManager.getCollectionParents(e,s).next((c=>j.forEach(c,(u=>{let h=(function(_,T){return new or(T,null,_.explicitOrderBy.slice(),_.filters.slice(),_.limit,_.limitType,_.startAt,_.endAt)})(t,u.child(s));return this.getDocumentsMatchingCollectionQuery(e,h,r,i).next((g=>{g.forEach(((_,T)=>{a=a.insert(_,T)}))}))})).next((()=>a))))}getDocumentsMatchingCollectionQuery(e,t,r,i){let s;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,r.largestBatchId).next((a=>(s=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,s,i)))).next((a=>{s.forEach(((u,h)=>{let g=h.getKey();a.get(g)===null&&(a=a.insert(g,wt.newInvalidDocument(g)))}));let c=es();return a.forEach(((u,h)=>{let g=s.get(u);g!==void 0&&ss(g.mutation,h,Pt.empty(),Se.now()),va(t,h)&&(c=c.insert(u,h))})),c}))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ll=class{constructor(e){this.serializer=e,this.Lr=new Map,this.kr=new Map}getBundleMetadata(e,t){return j.resolve(this.Lr.get(t))}saveBundleMetadata(e,t){return this.Lr.set(t.id,(function(i){return{id:i.id,version:i.version,createTime:yt(i.createTime)}})(t)),j.resolve()}getNamedQuery(e,t){return j.resolve(this.kr.get(t))}saveNamedQuery(e,t){return this.kr.set(t.name,(function(i){return{name:i.name,query:oE(i.bundledQuery),readTime:yt(i.readTime)}})(t)),j.resolve()}};/**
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
 */var hl=class{constructor(){this.overlays=new Be(se.comparator),this.qr=new Map}getOverlay(e,t){return j.resolve(this.overlays.get(t))}getOverlays(e,t){let r=tr();return j.forEach(t,(i=>this.getOverlay(e,i).next((s=>{s!==null&&r.set(i,s)})))).next((()=>r))}saveOverlays(e,t,r){return r.forEach(((i,s)=>{this.St(e,t,s)})),j.resolve()}removeOverlaysForBatchId(e,t,r){let i=this.qr.get(r);return i!==void 0&&(i.forEach((s=>this.overlays=this.overlays.remove(s))),this.qr.delete(r)),j.resolve()}getOverlaysForCollection(e,t,r){let i=tr(),s=t.length+1,a=new se(t.child("")),c=this.overlays.getIteratorFrom(a);for(;c.hasNext();){let u=c.getNext().value,h=u.getKey();if(!t.isPrefixOf(h.path))break;h.path.length===s&&u.largestBatchId>r&&i.set(u.getKey(),u)}return j.resolve(i)}getOverlaysForCollectionGroup(e,t,r,i){let s=new Be(((h,g)=>h-g)),a=this.overlays.getIterator();for(;a.hasNext();){let h=a.getNext().value;if(h.getKey().getCollectionGroup()===t&&h.largestBatchId>r){let g=s.get(h.largestBatchId);g===null&&(g=tr(),s=s.insert(h.largestBatchId,g)),g.set(h.getKey(),h)}}let c=tr(),u=s.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach(((h,g)=>c.set(h,g))),!(c.size()>=i)););return j.resolve(c)}St(e,t,r){let i=this.overlays.get(r.key);if(i!==null){let a=this.qr.get(i.largestBatchId).delete(r.key);this.qr.set(i.largestBatchId,a)}this.overlays=this.overlays.insert(r.key,new Ku(t,r));let s=this.qr.get(t);s===void 0&&(s=we(),this.qr.set(t,s)),this.qr.set(t,s.add(r.key))}};/**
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
 */var dl=class{constructor(){this.sessionToken=st.EMPTY_BYTE_STRING}getSessionToken(e){return j.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,j.resolve()}};/**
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
 */var ms=class{constructor(){this.Qr=new tt(Ke.$r),this.Ur=new tt(Ke.Kr)}isEmpty(){return this.Qr.isEmpty()}addReference(e,t){let r=new Ke(e,t);this.Qr=this.Qr.add(r),this.Ur=this.Ur.add(r)}Wr(e,t){e.forEach((r=>this.addReference(r,t)))}removeReference(e,t){this.Gr(new Ke(e,t))}zr(e,t){e.forEach((r=>this.removeReference(r,t)))}jr(e){let t=new se(new Ne([])),r=new Ke(t,e),i=new Ke(t,e+1),s=[];return this.Ur.forEachInRange([r,i],(a=>{this.Gr(a),s.push(a.key)})),s}Jr(){this.Qr.forEach((e=>this.Gr(e)))}Gr(e){this.Qr=this.Qr.delete(e),this.Ur=this.Ur.delete(e)}Hr(e){let t=new se(new Ne([])),r=new Ke(t,e),i=new Ke(t,e+1),s=we();return this.Ur.forEachInRange([r,i],(a=>{s=s.add(a.key)})),s}containsKey(e){let t=new Ke(e,0),r=this.Qr.firstAfterOrEqual(t);return r!==null&&e.isEqual(r.key)}},Ke=class{constructor(e,t){this.key=e,this.Yr=t}static $r(e,t){return se.comparator(e.key,t.key)||ye(e.Yr,t.Yr)}static Kr(e,t){return ye(e.Yr,t.Yr)||se.comparator(e.key,t.key)}};/**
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
 */var fl=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.tr=1,this.Zr=new tt(Ke.$r)}checkEmpty(e){return j.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,r,i){let s=this.tr;this.tr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let a=new Gu(s,t,r,i);this.mutationQueue.push(a);for(let c of i)this.Zr=this.Zr.add(new Ke(c.key,s)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return j.resolve(a)}lookupMutationBatch(e,t){return j.resolve(this.Xr(t))}getNextMutationBatchAfterBatchId(e,t){let r=t+1,i=this.ei(r),s=i<0?0:i;return j.resolve(this.mutationQueue.length>s?this.mutationQueue[s]:null)}getHighestUnacknowledgedBatchId(){return j.resolve(this.mutationQueue.length===0?uh:this.tr-1)}getAllMutationBatches(e){return j.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let r=new Ke(t,0),i=new Ke(t,Number.POSITIVE_INFINITY),s=[];return this.Zr.forEachInRange([r,i],(a=>{let c=this.Xr(a.Yr);s.push(c)})),j.resolve(s)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new tt(ye);return t.forEach((i=>{let s=new Ke(i,0),a=new Ke(i,Number.POSITIVE_INFINITY);this.Zr.forEachInRange([s,a],(c=>{r=r.add(c.Yr)}))})),j.resolve(this.ti(r))}getAllMutationBatchesAffectingQuery(e,t){let r=t.path,i=r.length+1,s=r;se.isDocumentKey(s)||(s=s.child(""));let a=new Ke(new se(s),0),c=new tt(ye);return this.Zr.forEachWhile((u=>{let h=u.key.path;return!!r.isPrefixOf(h)&&(h.length===i&&(c=c.add(u.Yr)),!0)}),a),j.resolve(this.ti(c))}ti(e){let t=[];return e.forEach((r=>{let i=this.Xr(r);i!==null&&t.push(i)})),t}removeMutationBatch(e,t){ve(this.ni(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.Zr;return j.forEach(t.mutations,(i=>{let s=new Ke(i.key,t.batchId);return r=r.delete(s),this.referenceDelegate.markPotentiallyOrphaned(e,i.key)})).next((()=>{this.Zr=r}))}ir(e){}containsKey(e,t){let r=new Ke(t,0),i=this.Zr.firstAfterOrEqual(r);return j.resolve(t.isEqual(i&&i.key))}performConsistencyCheck(e){return this.mutationQueue.length,j.resolve()}ni(e,t){return this.ei(e)}ei(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Xr(e){let t=this.ei(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};/**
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
 */var pl=class{constructor(e){this.ri=e,this.docs=(function(){return new Be(se.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let r=t.key,i=this.docs.get(r),s=i?i.size:0,a=this.ri(t);return this.docs=this.docs.insert(r,{document:t.mutableCopy(),size:a}),this.size+=a-s,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let r=this.docs.get(t);return j.resolve(r?r.document.mutableCopy():wt.newInvalidDocument(t))}getEntries(e,t){let r=rn();return t.forEach((i=>{let s=this.docs.get(i);r=r.insert(i,s?s.document.mutableCopy():wt.newInvalidDocument(i))})),j.resolve(r)}getDocumentsMatchingQuery(e,t,r,i){let s=rn(),a=t.path,c=new se(a.child("__id-9223372036854775808__")),u=this.docs.getIteratorFrom(c);for(;u.hasNext();){let{key:h,value:{document:g}}=u.getNext();if(!a.isPrefixOf(h.path))break;h.path.length>a.length+1||ov(sv(g),r)<=0||(i.has(g.key)||va(t,g))&&(s=s.insert(g.key,g.mutableCopy()))}return j.resolve(s)}getAllFromCollectionGroup(e,t,r,i){ie(9500)}ii(e,t){return j.forEach(this.docs,(r=>t(r)))}newChangeBuffer(e){return new ml(this)}getSize(e){return j.resolve(this.size)}},ml=class extends al{constructor(e){super(),this.Nr=e}applyChanges(e){let t=[];return this.changes.forEach(((r,i)=>{i.isValidDocument()?t.push(this.Nr.addEntry(e,i)):this.Nr.removeEntry(r)})),j.waitFor(t)}getFromCache(e,t){return this.Nr.getEntry(e,t)}getAllFromCache(e,t){return this.Nr.getEntries(e,t)}};/**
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
 */var gl=class{constructor(e){this.persistence=e,this.si=new nn((t=>ph(t)),mh),this.lastRemoteSnapshotVersion=le.min(),this.highestTargetId=0,this.oi=0,this._i=new ms,this.targetCount=0,this.ai=ps.ur()}forEachTarget(e,t){return this.si.forEach(((r,i)=>t(i))),j.resolve()}getLastRemoteSnapshotVersion(e){return j.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return j.resolve(this.oi)}allocateTargetId(e){return this.highestTargetId=this.ai.next(),j.resolve(this.highestTargetId)}setTargetsMetadata(e,t,r){return r&&(this.lastRemoteSnapshotVersion=r),t>this.oi&&(this.oi=t),j.resolve()}Pr(e){this.si.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this.ai=new ps(t),this.highestTargetId=t),e.sequenceNumber>this.oi&&(this.oi=e.sequenceNumber)}addTargetData(e,t){return this.Pr(t),this.targetCount+=1,j.resolve()}updateTargetData(e,t){return this.Pr(t),j.resolve()}removeTargetData(e,t){return this.si.delete(t.target),this._i.jr(t.targetId),this.targetCount-=1,j.resolve()}removeTargets(e,t,r){let i=0,s=[];return this.si.forEach(((a,c)=>{c.sequenceNumber<=t&&r.get(c.targetId)===null&&(this.si.delete(a),s.push(this.removeMatchingKeysForTargetId(e,c.targetId)),i++)})),j.waitFor(s).next((()=>i))}getTargetCount(e){return j.resolve(this.targetCount)}getTargetData(e,t){let r=this.si.get(t)||null;return j.resolve(r)}addMatchingKeys(e,t,r){return this._i.Wr(t,r),j.resolve()}removeMatchingKeys(e,t,r){this._i.zr(t,r);let i=this.persistence.referenceDelegate,s=[];return i&&t.forEach((a=>{s.push(i.markPotentiallyOrphaned(e,a))})),j.waitFor(s)}removeMatchingKeysForTargetId(e,t){return this._i.jr(t),j.resolve()}getMatchingKeysForTargetId(e,t){let r=this._i.Hr(t);return j.resolve(r)}containsKey(e,t){return j.resolve(this._i.containsKey(t))}};/**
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
 */var Zo=class{constructor(e,t){this.ui={},this.overlays={},this.ci=new qr(0),this.li=!1,this.li=!0,this.hi=new dl,this.referenceDelegate=e(this),this.Pi=new gl(this),this.indexManager=new nl,this.remoteDocumentCache=(function(i){return new pl(i)})((r=>this.referenceDelegate.Ti(r))),this.serializer=new tl(t),this.Ii=new ll(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.li=!1,Promise.resolve()}get started(){return this.li}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new hl,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let r=this.ui[e.toKey()];return r||(r=new fl(t,this.referenceDelegate),this.ui[e.toKey()]=r),r}getGlobalsCache(){return this.hi}getTargetCache(){return this.Pi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ii}runTransaction(e,t,r){Y("MemoryPersistence","Starting transaction:",e);let i=new _l(this.ci.next());return this.referenceDelegate.Ei(),r(i).next((s=>this.referenceDelegate.di(i).next((()=>s)))).toPromise().then((s=>(i.raiseOnCommittedEvent(),s)))}Ai(e,t){return j.or(Object.values(this.ui).map((r=>()=>r.containsKey(e,t))))}},_l=class extends Ru{constructor(e){super(),this.currentSequenceNumber=e}},yl=class n{constructor(e){this.persistence=e,this.Ri=new ms,this.Vi=null}static mi(e){return new n(e)}get fi(){if(this.Vi)return this.Vi;throw ie(60996)}addReference(e,t,r){return this.Ri.addReference(r,t),this.fi.delete(r.toString()),j.resolve()}removeReference(e,t,r){return this.Ri.removeReference(r,t),this.fi.add(r.toString()),j.resolve()}markPotentiallyOrphaned(e,t){return this.fi.add(t.toString()),j.resolve()}removeTarget(e,t){this.Ri.jr(t.targetId).forEach((i=>this.fi.add(i.toString())));let r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,t.targetId).next((i=>{i.forEach((s=>this.fi.add(s.toString())))})).next((()=>r.removeTargetData(e,t)))}Ei(){this.Vi=new Set}di(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return j.forEach(this.fi,(r=>{let i=se.fromPath(r);return this.gi(e,i).next((s=>{s||t.removeEntry(i,le.min())}))})).next((()=>(this.Vi=null,t.apply(e))))}updateLimboDocument(e,t){return this.gi(e,t).next((r=>{r?this.fi.delete(t.toString()):this.fi.add(t.toString())}))}Ti(e){return 0}gi(e,t){return j.or([()=>j.resolve(this.Ri.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ai(e,t)])}},ea=class n{constructor(e,t){this.persistence=e,this.pi=new nn((r=>lv(r.path)),((r,i)=>r.isEqual(i))),this.garbageCollector=cE(this,t)}static mi(e,t){return new n(e,t)}Ei(){}di(e){return j.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}gr(e){let t=this.wr(e);return this.persistence.getTargetCache().getTargetCount(e).next((r=>t.next((i=>r+i))))}wr(e){let t=0;return this.pr(e,(r=>{t++})).next((()=>t))}pr(e,t){return j.forEach(this.pi,((r,i)=>this.br(e,r,i).next((s=>s?j.resolve():t(i)))))}removeTargets(e,t,r){return this.persistence.getTargetCache().removeTargets(e,t,r)}removeOrphanedDocuments(e,t){let r=0,i=this.persistence.getRemoteDocumentCache(),s=i.newChangeBuffer();return i.ii(e,(a=>this.br(e,a,t).next((c=>{c||(r++,s.removeEntry(a,le.min()))})))).next((()=>s.apply(e))).next((()=>r))}markPotentiallyOrphaned(e,t){return this.pi.set(t,e.currentSequenceNumber),j.resolve()}removeTarget(e,t){let r=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,t,r){return this.pi.set(r,e.currentSequenceNumber),j.resolve()}removeReference(e,t,r){return this.pi.set(r,e.currentSequenceNumber),j.resolve()}updateLimboDocument(e,t){return this.pi.set(t,e.currentSequenceNumber),j.resolve()}Ti(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=xo(e.data.value)),t}br(e,t,r){return j.or([()=>this.persistence.Ai(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{let i=this.pi.get(t);return j.resolve(i!==void 0&&i>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var wl=class n{constructor(e,t,r,i){this.targetId=e,this.fromCache=t,this.Es=r,this.ds=i}static As(e,t){let r=we(),i=we();for(let s of t.docChanges)switch(s.type){case 0:r=r.add(s.doc.key);break;case 1:i=i.add(s.doc.key)}return new n(e,t.fromCache,r,i)}};/**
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
 */var Il=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};/**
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
 */var vl=class{constructor(){this.Rs=!1,this.Vs=!1,this.fs=100,this.gs=(function(){return vf()?8:cv(rt())>0?6:4})()}initialize(e,t){this.ps=e,this.indexManager=t,this.Rs=!0}getDocumentsMatchingQuery(e,t,r,i){let s={result:null};return this.ys(e,t).next((a=>{s.result=a})).next((()=>{if(!s.result)return this.ws(e,t,i,r).next((a=>{s.result=a}))})).next((()=>{if(s.result)return;let a=new Il;return this.Ss(e,t,a).next((c=>{if(s.result=c,this.Vs)return this.bs(e,t,a,c.size)}))})).next((()=>s.result))}bs(e,t,r,i){return r.documentReadCount<this.fs?(xr()<=ge.DEBUG&&Y("QueryEngine","SDK will not create cache indexes for query:",Or(t),"since it only creates cache indexes for collection contains","more than or equal to",this.fs,"documents"),j.resolve()):(xr()<=ge.DEBUG&&Y("QueryEngine","Query:",Or(t),"scans",r.documentReadCount,"local documents and returns",i,"documents as results."),r.documentReadCount>this.gs*i?(xr()<=ge.DEBUG&&Y("QueryEngine","The SDK decides to create cache indexes for query:",Or(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,qt(t))):j.resolve())}ys(e,t){if(qp(t))return j.resolve(null);let r=qt(t);return this.indexManager.getIndexType(e,r).next((i=>i===0?null:(t.limit!==null&&i===1&&(t=ju(t,null,"F"),r=qt(t)),this.indexManager.getDocumentsMatchingTarget(e,r).next((s=>{let a=we(...s);return this.ps.getDocuments(e,a).next((c=>this.indexManager.getMinOffset(e,r).next((u=>{let h=this.Ds(t,c);return this.Cs(t,h,a,u.readTime)?this.ys(e,ju(t,null,"F")):this.vs(e,h,t,u)}))))})))))}ws(e,t,r,i){return qp(t)||i.isEqual(le.min())?j.resolve(null):this.ps.getDocuments(e,r).next((s=>{let a=this.Ds(t,s);return this.Cs(t,a,r,i)?j.resolve(null):(xr()<=ge.DEBUG&&Y("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),Or(t)),this.vs(e,a,t,iv(i,cs)).next((c=>c)))}))}Ds(e,t){let r=new tt(Qm(e));return t.forEach(((i,s)=>{va(e,s)&&(r=r.add(s))})),r}Cs(e,t,r,i){if(e.limit===null)return!1;if(r.size!==t.size)return!0;let s=e.limitType==="F"?t.last():t.first();return!!s&&(s.hasPendingWrites||s.version.compareTo(i)>0)}Ss(e,t,r){return xr()<=ge.DEBUG&&Y("QueryEngine","Using full collection scan to execute query:",Or(t)),this.ps.getDocumentsMatchingQuery(e,t,sr.min(),r)}vs(e,t,r,i){return this.ps.getDocumentsMatchingQuery(e,r,i).next((s=>(t.forEach((a=>{s=s.insert(a.key,a)})),s)))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var yh="LocalStore",uE=3e8,El=class{constructor(e,t,r,i){this.persistence=e,this.Fs=t,this.serializer=i,this.Ms=new Be(ye),this.xs=new nn((s=>ph(s)),mh),this.Os=new Map,this.Ns=e.getRemoteDocumentCache(),this.Pi=e.getTargetCache(),this.Ii=e.getBundleCache(),this.Bs(r)}Bs(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new ul(this.Ns,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Ns.setIndexManager(this.indexManager),this.Fs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(t=>e.collect(t,this.Ms)))}};function lE(n,e,t,r){return new El(n,e,t,r)}async function yg(n,e){let t=ce(n);return await t.persistence.runTransaction("Handle user change","readonly",(r=>{let i;return t.mutationQueue.getAllMutationBatches(r).next((s=>(i=s,t.Bs(e),t.mutationQueue.getAllMutationBatches(r)))).next((s=>{let a=[],c=[],u=we();for(let h of i){a.push(h.batchId);for(let g of h.mutations)u=u.add(g.key)}for(let h of s){c.push(h.batchId);for(let g of h.mutations)u=u.add(g.key)}return t.localDocuments.getDocuments(r,u).next((h=>({Ls:h,removedBatchIds:a,addedBatchIds:c})))}))}))}function hE(n,e){let t=ce(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",(r=>{let i=e.batch.keys(),s=t.Ns.newChangeBuffer({trackRemovals:!0});return(function(c,u,h,g){let _=h.batch,T=_.keys(),A=j.resolve();return T.forEach((S=>{A=A.next((()=>g.getEntry(u,S))).next((C=>{let k=h.docVersions.get(S);ve(k!==null,48541),C.version.compareTo(k)<0&&(_.applyToRemoteDocument(C,h),C.isValidDocument()&&(C.setReadTime(h.commitVersion),g.addEntry(C)))}))})),A.next((()=>c.mutationQueue.removeMutationBatch(u,_)))})(t,r,e,s).next((()=>s.apply(r))).next((()=>t.mutationQueue.performConsistencyCheck(r))).next((()=>t.documentOverlayCache.removeOverlaysForBatchId(r,i,e.batch.batchId))).next((()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,(function(c){let u=we();for(let h=0;h<c.mutationResults.length;++h)c.mutationResults[h].transformResults.length>0&&(u=u.add(c.batch.mutations[h].key));return u})(e)))).next((()=>t.localDocuments.getDocuments(r,i)))}))}function wg(n){let e=ce(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(t=>e.Pi.getLastRemoteSnapshotVersion(t)))}function dE(n,e){let t=ce(n),r=e.snapshotVersion,i=t.Ms;return t.persistence.runTransaction("Apply remote event","readwrite-primary",(s=>{let a=t.Ns.newChangeBuffer({trackRemovals:!0});i=t.Ms;let c=[];e.targetChanges.forEach(((g,_)=>{let T=i.get(_);if(!T)return;c.push(t.Pi.removeMatchingKeys(s,g.removedDocuments,_).next((()=>t.Pi.addMatchingKeys(s,g.addedDocuments,_))));let A=T.withSequenceNumber(s.currentSequenceNumber);e.targetMismatches.get(_)!==null?A=A.withResumeToken(st.EMPTY_BYTE_STRING,le.min()).withLastLimboFreeSnapshotVersion(le.min()):g.resumeToken.approximateByteSize()>0&&(A=A.withResumeToken(g.resumeToken,r)),i=i.insert(_,A),(function(C,k,q){return C.resumeToken.approximateByteSize()===0||k.snapshotVersion.toMicroseconds()-C.snapshotVersion.toMicroseconds()>=uE?!0:q.addedDocuments.size+q.modifiedDocuments.size+q.removedDocuments.size>0})(T,A,g)&&c.push(t.Pi.updateTargetData(s,A))}));let u=rn(),h=we();if(e.documentUpdates.forEach((g=>{e.resolvedLimboDocuments.has(g)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(s,g))})),c.push(fE(s,a,e.documentUpdates).next((g=>{u=g.ks,h=g.qs}))),!r.isEqual(le.min())){let g=t.Pi.getLastRemoteSnapshotVersion(s).next((_=>t.Pi.setTargetsMetadata(s,s.currentSequenceNumber,r)));c.push(g)}return j.waitFor(c).next((()=>a.apply(s))).next((()=>t.localDocuments.getLocalViewOfDocuments(s,u,h))).next((()=>u))})).then((s=>(t.Ms=i,s)))}function fE(n,e,t){let r=we(),i=we();return t.forEach((s=>r=r.add(s))),e.getEntries(n,r).next((s=>{let a=rn();return t.forEach(((c,u)=>{let h=s.get(c);u.isFoundDocument()!==h.isFoundDocument()&&(i=i.add(c)),u.isNoDocument()&&u.version.isEqual(le.min())?(e.removeEntry(c,u.readTime),a=a.insert(c,u)):!h.isValidDocument()||u.version.compareTo(h.version)>0||u.version.compareTo(h.version)===0&&h.hasPendingWrites?(e.addEntry(u),a=a.insert(c,u)):Y(yh,"Ignoring outdated watch update for ",c,". Current version:",h.version," Watch version:",u.version)})),{ks:a,qs:i}}))}function pE(n,e){let t=ce(n);return t.persistence.runTransaction("Get next mutation batch","readonly",(r=>(e===void 0&&(e=uh),t.mutationQueue.getNextMutationBatchAfterBatchId(r,e))))}function mE(n,e){let t=ce(n);return t.persistence.runTransaction("Allocate target","readwrite",(r=>{let i;return t.Pi.getTargetData(r,e).next((s=>s?(i=s,j.resolve(i)):t.Pi.allocateTargetId(r).next((a=>(i=new fs(e,a,"TargetPurposeListen",r.currentSequenceNumber),t.Pi.addTargetData(r,i).next((()=>i)))))))})).then((r=>{let i=t.Ms.get(r.targetId);return(i===null||r.snapshotVersion.compareTo(i.snapshotVersion)>0)&&(t.Ms=t.Ms.insert(r.targetId,r),t.xs.set(e,r.targetId)),r}))}async function Tl(n,e,t){let r=ce(n),i=r.Ms.get(e),s=t?"readwrite":"readwrite-primary";try{t||await r.persistence.runTransaction("Release target",s,(a=>r.persistence.referenceDelegate.removeTarget(a,i)))}catch(a){if(!ii(a))throw a;Y(yh,`Failed to update sequence numbers for target ${e}: ${a}`)}r.Ms=r.Ms.remove(e),r.xs.delete(i.target)}function Zp(n,e,t){let r=ce(n),i=le.min(),s=we();return r.persistence.runTransaction("Execute query","readwrite",(a=>(function(u,h,g){let _=ce(u),T=_.xs.get(g);return T!==void 0?j.resolve(_.Ms.get(T)):_.Pi.getTargetData(h,g)})(r,a,qt(e)).next((c=>{if(c)return i=c.lastLimboFreeSnapshotVersion,r.Pi.getMatchingKeysForTargetId(a,c.targetId).next((u=>{s=u}))})).next((()=>r.Fs.getDocumentsMatchingQuery(a,e,t?i:le.min(),t?s:we()))).next((c=>(gE(r,Pv(e),c),{documents:c,Qs:s})))))}function gE(n,e,t){let r=n.Os.get(e)||le.min();t.forEach(((i,s)=>{s.readTime.compareTo(r)>0&&(r=s.readTime)})),n.Os.set(e,r)}/**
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
 */var ta=class{constructor(){this.activeTargetIds=Ov()}zs(e){this.activeTargetIds=this.activeTargetIds.add(e)}js(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Gs(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}};var bl=class{constructor(){this.Mo=new ta,this.xo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,r){}addLocalQueryTarget(e,t=!0){return t&&this.Mo.zs(e),this.xo[e]||"not-current"}updateQueryState(e,t,r){this.xo[e]=t}removeLocalQueryTarget(e){this.Mo.js(e)}isLocalQueryTarget(e){return this.Mo.activeTargetIds.has(e)}clearQueryState(e){delete this.xo[e]}getAllActiveQueryTargets(){return this.Mo.activeTargetIds}isActiveQueryTarget(e){return this.Mo.activeTargetIds.has(e)}start(){return this.Mo=new ta,Promise.resolve()}handleUserChange(e,t,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};/**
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
 */var Al=class{Oo(e){}shutdown(){}};/**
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
 */var em="ConnectivityMonitor",na=class{constructor(){this.No=()=>this.Bo(),this.Lo=()=>this.ko(),this.qo=[],this.Qo()}Oo(e){this.qo.push(e)}shutdown(){window.removeEventListener("online",this.No),window.removeEventListener("offline",this.Lo)}Qo(){window.addEventListener("online",this.No),window.addEventListener("offline",this.Lo)}Bo(){Y(em,"Network connectivity changed: AVAILABLE");for(let e of this.qo)e(0)}ko(){Y(em,"Network connectivity changed: UNAVAILABLE");for(let e of this.qo)e(1)}static v(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};/**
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
 */var No=null;function Sl(){return No===null?No=(function(){return 268435456+Math.round(2147483648*Math.random())})():No++,"0x"+No.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gu="RestConnection",_E={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"},Rl=class{get $o(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.Uo=t+"://"+e.host,this.Ko=`projects/${r}/databases/${i}`,this.Wo=this.databaseId.database===qo?`project_id=${r}`:`project_id=${r}&database_id=${i}`}Go(e,t,r,i,s){let a=Sl(),c=this.zo(e,t.toUriEncodedString());Y(gu,`Sending RPC '${e}' ${a}:`,c,r);let u={"google-cloud-resource-prefix":this.Ko,"x-goog-request-params":this.Wo};this.jo(u,i,s);let{host:h}=new URL(c),g=Gn(h);return this.Jo(e,c,u,r,g).then((_=>(Y(gu,`Received RPC '${e}' ${a}: `,_),_)),(_=>{throw Ur(gu,`RPC '${e}' ${a} failed with error: `,_,"url: ",c,"request:",r),_}))}Ho(e,t,r,i,s,a){return this.Go(e,t,r,i,s)}jo(e,t,r){e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+ni})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach(((i,s)=>e[s]=i)),r&&r.headers.forEach(((i,s)=>e[s]=i))}zo(e,t){let r=_E[e];return`${this.Uo}/v1/${t}:${r}`}terminate(){}};/**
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
 */var Pl=class{constructor(e){this.Yo=e.Yo,this.Zo=e.Zo}Xo(e){this.e_=e}t_(e){this.n_=e}r_(e){this.i_=e}onMessage(e){this.s_=e}close(){this.Zo()}send(e){this.Yo(e)}o_(){this.e_()}__(){this.n_()}a_(e){this.i_(e)}u_(e){this.s_(e)}};/**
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
 */var it="WebChannelConnection",kl=class extends Rl{constructor(e){super(e),this.c_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}Jo(e,t,r,i,s){let a=Sl();return new Promise(((c,u)=>{let h=new lu;h.setWithCredentials(!0),h.listenOnce(hu.COMPLETE,(()=>{try{switch(h.getLastErrorCode()){case Zi.NO_ERROR:let _=h.getResponseJson();Y(it,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(_)),c(_);break;case Zi.TIMEOUT:Y(it,`RPC '${e}' ${a} timed out`),u(new Q(B.DEADLINE_EXCEEDED,"Request time out"));break;case Zi.HTTP_ERROR:let T=h.getStatus();if(Y(it,`RPC '${e}' ${a} failed with status:`,T,"response text:",h.getResponseText()),T>0){let A=h.getResponseJson();Array.isArray(A)&&(A=A[0]);let S=A?.error;if(S&&S.status&&S.message){let C=(function(q){let N=q.toLowerCase().replace(/_/g,"-");return Object.values(B).indexOf(N)>=0?N:B.UNKNOWN})(S.status);u(new Q(C,S.message))}else u(new Q(B.UNKNOWN,"Server responded with status "+h.getStatus()))}else u(new Q(B.UNAVAILABLE,"Connection failed."));break;default:ie(9055,{l_:e,streamId:a,h_:h.getLastErrorCode(),P_:h.getLastError()})}}finally{Y(it,`RPC '${e}' ${a} completed.`)}}));let g=JSON.stringify(i);Y(it,`RPC '${e}' ${a} sending request:`,i),h.send(t,"POST",g,r,15)}))}T_(e,t,r){let i=Sl(),s=[this.Uo,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=pu(),c=fu(),u={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},h=this.longPollingOptions.timeoutSeconds;h!==void 0&&(u.longPollingTimeout=Math.round(1e3*h)),this.useFetchStreams&&(u.useFetchStreams=!0),this.jo(u.initMessageHeaders,t,r),u.encodeInitMessageHeaders=!0;let g=s.join("");Y(it,`Creating RPC '${e}' stream ${i}: ${g}`,u);let _=a.createWebChannel(g,u);this.I_(_);let T=!1,A=!1,S=new Pl({Yo:k=>{A?Y(it,`Not sending because RPC '${e}' stream ${i} is closed:`,k):(T||(Y(it,`Opening RPC '${e}' stream ${i} transport.`),_.open(),T=!0),Y(it,`RPC '${e}' stream ${i} sending:`,k),_.send(k))},Zo:()=>_.close()}),C=(k,q,N)=>{k.listen(q,(L=>{try{N(L)}catch(D){setTimeout((()=>{throw D}),0)}}))};return C(_,Nr.EventType.OPEN,(()=>{A||(Y(it,`RPC '${e}' stream ${i} transport opened.`),S.o_())})),C(_,Nr.EventType.CLOSE,(()=>{A||(A=!0,Y(it,`RPC '${e}' stream ${i} transport closed`),S.a_(),this.E_(_))})),C(_,Nr.EventType.ERROR,(k=>{A||(A=!0,Ur(it,`RPC '${e}' stream ${i} transport errored. Name:`,k.name,"Message:",k.message),S.a_(new Q(B.UNAVAILABLE,"The operation could not be completed")))})),C(_,Nr.EventType.MESSAGE,(k=>{if(!A){let q=k.data[0];ve(!!q,16349);let N=q,L=N?.error||N[0]?.error;if(L){Y(it,`RPC '${e}' stream ${i} received error:`,L);let D=L.status,x=(function(d){let f=$e[d];if(f!==void 0)return ag(f)})(D),v=L.message;x===void 0&&(x=B.INTERNAL,v="Unknown error status: "+D+" with message "+L.message),A=!0,S.a_(new Q(x,v)),_.close()}else Y(it,`RPC '${e}' stream ${i} received:`,q),S.u_(q)}})),C(c,du.STAT_EVENT,(k=>{k.stat===ko.PROXY?Y(it,`RPC '${e}' stream ${i} detected buffering proxy`):k.stat===ko.NOPROXY&&Y(it,`RPC '${e}' stream ${i} detected no buffering proxy`)})),setTimeout((()=>{S.__()}),0),S}terminate(){this.c_.forEach((e=>e.close())),this.c_=[]}I_(e){this.c_.push(e)}E_(e){this.c_=this.c_.filter((t=>t===e))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */function _u(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ea(n){return new Yu(n,!0)}/**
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
 */var gs=class{constructor(e,t,r=1e3,i=1.5,s=6e4){this.Mi=e,this.timerId=t,this.d_=r,this.A_=i,this.R_=s,this.V_=0,this.m_=null,this.f_=Date.now(),this.reset()}reset(){this.V_=0}g_(){this.V_=this.R_}p_(e){this.cancel();let t=Math.floor(this.V_+this.y_()),r=Math.max(0,Date.now()-this.f_),i=Math.max(0,t-r);i>0&&Y("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.V_} ms, delay with jitter: ${t} ms, last attempt: ${r} ms ago)`),this.m_=this.Mi.enqueueAfterDelay(this.timerId,i,(()=>(this.f_=Date.now(),e()))),this.V_*=this.A_,this.V_<this.d_&&(this.V_=this.d_),this.V_>this.R_&&(this.V_=this.R_)}w_(){this.m_!==null&&(this.m_.skipDelay(),this.m_=null)}cancel(){this.m_!==null&&(this.m_.cancel(),this.m_=null)}y_(){return(Math.random()-.5)*this.V_}};/**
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
 */var tm="PersistentStream",ra=class{constructor(e,t,r,i,s,a,c,u){this.Mi=e,this.S_=r,this.b_=i,this.connection=s,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=c,this.listener=u,this.state=0,this.D_=0,this.C_=null,this.v_=null,this.stream=null,this.F_=0,this.M_=new gs(e,t)}x_(){return this.state===1||this.state===5||this.O_()}O_(){return this.state===2||this.state===3}start(){this.F_=0,this.state!==4?this.auth():this.N_()}async stop(){this.x_()&&await this.close(0)}B_(){this.state=0,this.M_.reset()}L_(){this.O_()&&this.C_===null&&(this.C_=this.Mi.enqueueAfterDelay(this.S_,6e4,(()=>this.k_())))}q_(e){this.Q_(),this.stream.send(e)}async k_(){if(this.O_())return this.close(0)}Q_(){this.C_&&(this.C_.cancel(),this.C_=null)}U_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.Q_(),this.U_(),this.M_.cancel(),this.D_++,e!==4?this.M_.reset():t&&t.code===B.RESOURCE_EXHAUSTED?(Zt(t.toString()),Zt("Using maximum backoff delay to prevent overloading the backend."),this.M_.g_()):t&&t.code===B.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.K_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.r_(t)}K_(){}auth(){this.state=1;let e=this.W_(this.D_),t=this.D_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([r,i])=>{this.D_===t&&this.G_(r,i)}),(r=>{e((()=>{let i=new Q(B.UNKNOWN,"Fetching auth token failed: "+r.message);return this.z_(i)}))}))}G_(e,t){let r=this.W_(this.D_);this.stream=this.j_(e,t),this.stream.Xo((()=>{r((()=>this.listener.Xo()))})),this.stream.t_((()=>{r((()=>(this.state=2,this.v_=this.Mi.enqueueAfterDelay(this.b_,1e4,(()=>(this.O_()&&(this.state=3),Promise.resolve()))),this.listener.t_())))})),this.stream.r_((i=>{r((()=>this.z_(i)))})),this.stream.onMessage((i=>{r((()=>++this.F_==1?this.J_(i):this.onNext(i)))}))}N_(){this.state=5,this.M_.p_((async()=>{this.state=0,this.start()}))}z_(e){return Y(tm,`close with error: ${e}`),this.stream=null,this.close(4,e)}W_(e){return t=>{this.Mi.enqueueAndForget((()=>this.D_===e?t():(Y(tm,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}},Cl=class extends ra{constructor(e,t,r,i,s,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,r,i,a),this.serializer=s}j_(e,t){return this.connection.T_("Listen",e,t)}J_(e){return this.onNext(e)}onNext(e){this.M_.reset();let t=Jv(this.serializer,e),r=(function(s){if(!("targetChange"in s))return le.min();let a=s.targetChange;return a.targetIds&&a.targetIds.length?le.min():a.readTime?yt(a.readTime):le.min()})(e);return this.listener.H_(t,r)}Y_(e){let t={};t.database=el(this.serializer),t.addTarget=(function(s,a){let c,u=a.target;if(c=Bu(u)?{documents:Xv(s,u)}:{query:fg(s,u).ft},c.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){c.resumeToken=cg(s,a.resumeToken);let h=Xu(s,a.expectedCount);h!==null&&(c.expectedCount=h)}else if(a.snapshotVersion.compareTo(le.min())>0){c.readTime=Jo(s,a.snapshotVersion.toTimestamp());let h=Xu(s,a.expectedCount);h!==null&&(c.expectedCount=h)}return c})(this.serializer,e);let r=tE(this.serializer,e);r&&(t.labels=r),this.q_(t)}Z_(e){let t={};t.database=el(this.serializer),t.removeTarget=e,this.q_(t)}},Dl=class extends ra{constructor(e,t,r,i,s,a){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,r,i,a),this.serializer=s}get X_(){return this.F_>0}start(){this.lastStreamToken=void 0,super.start()}K_(){this.X_&&this.ea([])}j_(e,t){return this.connection.T_("Write",e,t)}J_(e){return ve(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,ve(!e.writeResults||e.writeResults.length===0,55816),this.listener.ta()}onNext(e){ve(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.M_.reset();let t=Yv(e.writeResults,e.commitTime),r=yt(e.commitTime);return this.listener.na(r,t)}ra(){let e={};e.database=el(this.serializer),this.q_(e)}ea(e){let t={streamToken:this.lastStreamToken,writes:e.map((r=>dg(this.serializer,r)))};this.q_(t)}};/**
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
 */var Nl=class{},xl=class extends Nl{constructor(e,t,r,i){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=i,this.ia=!1}sa(){if(this.ia)throw new Q(B.FAILED_PRECONDITION,"The client has already been terminated.")}Go(e,t,r,i){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([s,a])=>this.connection.Go(e,Zu(t,r),i,s,a))).catch((s=>{throw s.name==="FirebaseError"?(s.code===B.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),s):new Q(B.UNKNOWN,s.toString())}))}Ho(e,t,r,i,s){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([a,c])=>this.connection.Ho(e,Zu(t,r),i,a,c,s))).catch((a=>{throw a.name==="FirebaseError"?(a.code===B.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new Q(B.UNKNOWN,a.toString())}))}terminate(){this.ia=!0,this.connection.terminate()}},Ol=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.oa=0,this._a=null,this.aa=!0}ua(){this.oa===0&&(this.ca("Unknown"),this._a=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this._a=null,this.la("Backend didn't respond within 10 seconds."),this.ca("Offline"),Promise.resolve()))))}ha(e){this.state==="Online"?this.ca("Unknown"):(this.oa++,this.oa>=1&&(this.Pa(),this.la(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ca("Offline")))}set(e){this.Pa(),this.oa=0,e==="Online"&&(this.aa=!1),this.ca(e)}ca(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}la(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.aa?(Zt(t),this.aa=!1):Y("OnlineStateTracker",t)}Pa(){this._a!==null&&(this._a.cancel(),this._a=null)}};/**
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
 */var lr="RemoteStore",Vl=class{constructor(e,t,r,i,s){this.localStore=e,this.datastore=t,this.asyncQueue=r,this.remoteSyncer={},this.Ta=[],this.Ia=new Map,this.Ea=new Set,this.da=[],this.Aa=s,this.Aa.Oo((a=>{r.enqueueAndForget((async()=>{pr(this)&&(Y(lr,"Restarting streams for network reachability change."),await(async function(u){let h=ce(u);h.Ea.add(4),await bs(h),h.Ra.set("Unknown"),h.Ea.delete(4),await Ta(h)})(this))}))})),this.Ra=new Ol(r,i)}};async function Ta(n){if(pr(n))for(let e of n.da)await e(!0)}async function bs(n){for(let e of n.da)await e(!1)}function Ig(n,e){let t=ce(n);t.Ia.has(e.targetId)||(t.Ia.set(e.targetId,e),Eh(t)?vh(t):si(t).O_()&&Ih(t,e))}function wh(n,e){let t=ce(n),r=si(t);t.Ia.delete(e),r.O_()&&vg(t,e),t.Ia.size===0&&(r.O_()?r.L_():pr(t)&&t.Ra.set("Unknown"))}function Ih(n,e){if(n.Va.Ue(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(le.min())>0){let t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}si(n).Y_(e)}function vg(n,e){n.Va.Ue(e),si(n).Z_(e)}function vh(n){n.Va=new Ju({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),At:e=>n.Ia.get(e)||null,ht:()=>n.datastore.serializer.databaseId}),si(n).start(),n.Ra.ua()}function Eh(n){return pr(n)&&!si(n).x_()&&n.Ia.size>0}function pr(n){return ce(n).Ea.size===0}function Eg(n){n.Va=void 0}async function yE(n){n.Ra.set("Online")}async function wE(n){n.Ia.forEach(((e,t)=>{Ih(n,e)}))}async function IE(n,e){Eg(n),Eh(n)?(n.Ra.ha(e),vh(n)):n.Ra.set("Unknown")}async function vE(n,e,t){if(n.Ra.set("Online"),e instanceof Ho&&e.state===2&&e.cause)try{await(async function(i,s){let a=s.cause;for(let c of s.targetIds)i.Ia.has(c)&&(await i.remoteSyncer.rejectListen(c,a),i.Ia.delete(c),i.Va.removeTarget(c))})(n,e)}catch(r){Y(lr,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await ia(n,r)}else if(e instanceof Lr?n.Va.Ze(e):e instanceof Wo?n.Va.st(e):n.Va.tt(e),!t.isEqual(le.min()))try{let r=await wg(n.localStore);t.compareTo(r)>=0&&await(function(s,a){let c=s.Va.Tt(a);return c.targetChanges.forEach(((u,h)=>{if(u.resumeToken.approximateByteSize()>0){let g=s.Ia.get(h);g&&s.Ia.set(h,g.withResumeToken(u.resumeToken,a))}})),c.targetMismatches.forEach(((u,h)=>{let g=s.Ia.get(u);if(!g)return;s.Ia.set(u,g.withResumeToken(st.EMPTY_BYTE_STRING,g.snapshotVersion)),vg(s,u);let _=new fs(g.target,u,h,g.sequenceNumber);Ih(s,_)})),s.remoteSyncer.applyRemoteEvent(c)})(n,t)}catch(r){Y(lr,"Failed to raise snapshot:",r),await ia(n,r)}}async function ia(n,e,t){if(!ii(e))throw e;n.Ea.add(1),await bs(n),n.Ra.set("Offline"),t||(t=()=>wg(n.localStore)),n.asyncQueue.enqueueRetryable((async()=>{Y(lr,"Retrying IndexedDB access"),await t(),n.Ea.delete(1),await Ta(n)}))}function Tg(n,e){return e().catch((t=>ia(n,t,e)))}async function ba(n){let e=ce(n),t=kn(e),r=e.Ta.length>0?e.Ta[e.Ta.length-1].batchId:uh;for(;EE(e);)try{let i=await pE(e.localStore,r);if(i===null){e.Ta.length===0&&t.L_();break}r=i.batchId,TE(e,i)}catch(i){await ia(e,i)}bg(e)&&Ag(e)}function EE(n){return pr(n)&&n.Ta.length<10}function TE(n,e){n.Ta.push(e);let t=kn(n);t.O_()&&t.X_&&t.ea(e.mutations)}function bg(n){return pr(n)&&!kn(n).x_()&&n.Ta.length>0}function Ag(n){kn(n).start()}async function bE(n){kn(n).ra()}async function AE(n){let e=kn(n);for(let t of n.Ta)e.ea(t.mutations)}async function SE(n,e,t){let r=n.Ta.shift(),i=$u.from(r,e,t);await Tg(n,(()=>n.remoteSyncer.applySuccessfulWrite(i))),await ba(n)}async function RE(n,e){e&&kn(n).X_&&await(async function(r,i){if((function(a){return og(a)&&a!==B.ABORTED})(i.code)){let s=r.Ta.shift();kn(r).B_(),await Tg(r,(()=>r.remoteSyncer.rejectFailedWrite(s.batchId,i))),await ba(r)}})(n,e),bg(n)&&Ag(n)}async function nm(n,e){let t=ce(n);t.asyncQueue.verifyOperationInProgress(),Y(lr,"RemoteStore received new credentials");let r=pr(t);t.Ea.add(3),await bs(t),r&&t.Ra.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ea.delete(3),await Ta(t)}async function PE(n,e){let t=ce(n);e?(t.Ea.delete(2),await Ta(t)):e||(t.Ea.add(2),await bs(t),t.Ra.set("Unknown"))}function si(n){return n.ma||(n.ma=(function(t,r,i){let s=ce(t);return s.sa(),new Cl(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)})(n.datastore,n.asyncQueue,{Xo:yE.bind(null,n),t_:wE.bind(null,n),r_:IE.bind(null,n),H_:vE.bind(null,n)}),n.da.push((async e=>{e?(n.ma.B_(),Eh(n)?vh(n):n.Ra.set("Unknown")):(await n.ma.stop(),Eg(n))}))),n.ma}function kn(n){return n.fa||(n.fa=(function(t,r,i){let s=ce(t);return s.sa(),new Dl(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)})(n.datastore,n.asyncQueue,{Xo:()=>Promise.resolve(),t_:bE.bind(null,n),r_:RE.bind(null,n),ta:AE.bind(null,n),na:SE.bind(null,n)}),n.da.push((async e=>{e?(n.fa.B_(),await ba(n)):(await n.fa.stop(),n.Ta.length>0&&(Y(lr,`Stopping write stream with ${n.Ta.length} pending writes`),n.Ta=[]))}))),n.fa}/**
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
 */var Ml=class n{constructor(e,t,r,i,s){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=r,this.op=i,this.removalCallback=s,this.deferred=new mt,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((a=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,t,r,i,s){let a=Date.now()+r,c=new n(e,t,a,i,s);return c.start(r),c}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new Q(B.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function Th(n,e){if(Zt("AsyncQueue",`${e}: ${n}`),ii(n))return new Q(B.UNAVAILABLE,`${e}: ${n}`);throw n}/**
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
 */var sa=class n{static emptySet(e){return new n(e.comparator)}constructor(e){this.comparator=e?(t,r)=>e(t,r)||se.comparator(t.key,r.key):(t,r)=>se.comparator(t.key,r.key),this.keyedMap=es(),this.sortedSet=new Be(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((t,r)=>(e(t),!1)))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;t.hasNext();){let i=t.getNext().key,s=r.getNext().key;if(!i.isEqual(s))return!1}return!0}toString(){let e=[];return this.forEach((t=>{e.push(t.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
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
 */var oa=class{constructor(){this.ga=new Be(se.comparator)}track(e){let t=e.doc.key,r=this.ga.get(t);r?e.type!==0&&r.type===3?this.ga=this.ga.insert(t,e):e.type===3&&r.type!==1?this.ga=this.ga.insert(t,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.ga=this.ga.insert(t,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.ga=this.ga.insert(t,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.ga=this.ga.remove(t):e.type===1&&r.type===2?this.ga=this.ga.insert(t,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.ga=this.ga.insert(t,{type:2,doc:e.doc}):ie(63341,{Rt:e,pa:r}):this.ga=this.ga.insert(t,e)}ya(){let e=[];return this.ga.inorderTraversal(((t,r)=>{e.push(r)})),e}},Yr=class n{constructor(e,t,r,i,s,a,c,u,h){this.query=e,this.docs=t,this.oldDocs=r,this.docChanges=i,this.mutatedKeys=s,this.fromCache=a,this.syncStateChanged=c,this.excludesMetadataChanges=u,this.hasCachedResults=h}static fromInitialDocuments(e,t,r,i,s){let a=[];return t.forEach((c=>{a.push({type:0,doc:c})})),new n(e,t,sa.emptySet(t),a,r,i,!0,!1,s)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Ia(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,r=e.docChanges;if(t.length!==r.length)return!1;for(let i=0;i<t.length;i++)if(t[i].type!==r[i].type||!t[i].doc.isEqual(r[i].doc))return!1;return!0}};/**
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
 */var Ll=class{constructor(){this.wa=void 0,this.Sa=[]}ba(){return this.Sa.some((e=>e.Da()))}},Fl=class{constructor(){this.queries=rm(),this.onlineState="Unknown",this.Ca=new Set}terminate(){(function(t,r){let i=ce(t),s=i.queries;i.queries=rm(),s.forEach(((a,c)=>{for(let u of c.Sa)u.onError(r)}))})(this,new Q(B.ABORTED,"Firestore shutting down"))}};function rm(){return new nn((n=>Hm(n)),Ia)}async function bh(n,e){let t=ce(n),r=3,i=e.query,s=t.queries.get(i);s?!s.ba()&&e.Da()&&(r=2):(s=new Ll,r=e.Da()?0:1);try{switch(r){case 0:s.wa=await t.onListen(i,!0);break;case 1:s.wa=await t.onListen(i,!1);break;case 2:await t.onFirstRemoteStoreListen(i)}}catch(a){let c=Th(a,`Initialization of query '${Or(e.query)}' failed`);return void e.onError(c)}t.queries.set(i,s),s.Sa.push(e),e.va(t.onlineState),s.wa&&e.Fa(s.wa)&&Sh(t)}async function Ah(n,e){let t=ce(n),r=e.query,i=3,s=t.queries.get(r);if(s){let a=s.Sa.indexOf(e);a>=0&&(s.Sa.splice(a,1),s.Sa.length===0?i=e.Da()?0:1:!s.ba()&&e.Da()&&(i=2))}switch(i){case 0:return t.queries.delete(r),t.onUnlisten(r,!0);case 1:return t.queries.delete(r),t.onUnlisten(r,!1);case 2:return t.onLastRemoteStoreUnlisten(r);default:return}}function kE(n,e){let t=ce(n),r=!1;for(let i of e){let s=i.query,a=t.queries.get(s);if(a){for(let c of a.Sa)c.Fa(i)&&(r=!0);a.wa=i}}r&&Sh(t)}function CE(n,e,t){let r=ce(n),i=r.queries.get(e);if(i)for(let s of i.Sa)s.onError(t);r.queries.delete(e)}function Sh(n){n.Ca.forEach((e=>{e.next()}))}var Ul,im;(im=Ul||(Ul={})).Ma="default",im.Cache="cache";var _s=class{constructor(e,t,r){this.query=e,this.xa=t,this.Oa=!1,this.Na=null,this.onlineState="Unknown",this.options=r||{}}Fa(e){if(!this.options.includeMetadataChanges){let r=[];for(let i of e.docChanges)i.type!==3&&r.push(i);e=new Yr(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.Oa?this.Ba(e)&&(this.xa.next(e),t=!0):this.La(e,this.onlineState)&&(this.ka(e),t=!0),this.Na=e,t}onError(e){this.xa.error(e)}va(e){this.onlineState=e;let t=!1;return this.Na&&!this.Oa&&this.La(this.Na,e)&&(this.ka(this.Na),t=!0),t}La(e,t){if(!e.fromCache||!this.Da())return!0;let r=t!=="Offline";return(!this.options.qa||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Ba(e){if(e.docChanges.length>0)return!0;let t=this.Na&&this.Na.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}ka(e){e=Yr.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.Oa=!0,this.xa.next(e)}Da(){return this.options.source!==Ul.Cache}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var aa=class{constructor(e){this.key=e}},ca=class{constructor(e){this.key=e}},Bl=class{constructor(e,t){this.query=e,this.Ya=t,this.Za=null,this.hasCachedResults=!1,this.current=!1,this.Xa=we(),this.mutatedKeys=we(),this.eu=Qm(e),this.tu=new sa(this.eu)}get nu(){return this.Ya}ru(e,t){let r=t?t.iu:new oa,i=t?t.tu:this.tu,s=t?t.mutatedKeys:this.mutatedKeys,a=i,c=!1,u=this.query.limitType==="F"&&i.size===this.query.limit?i.last():null,h=this.query.limitType==="L"&&i.size===this.query.limit?i.first():null;if(e.inorderTraversal(((g,_)=>{let T=i.get(g),A=va(this.query,_)?_:null,S=!!T&&this.mutatedKeys.has(T.key),C=!!A&&(A.hasLocalMutations||this.mutatedKeys.has(A.key)&&A.hasCommittedMutations),k=!1;T&&A?T.data.isEqual(A.data)?S!==C&&(r.track({type:3,doc:A}),k=!0):this.su(T,A)||(r.track({type:2,doc:A}),k=!0,(u&&this.eu(A,u)>0||h&&this.eu(A,h)<0)&&(c=!0)):!T&&A?(r.track({type:0,doc:A}),k=!0):T&&!A&&(r.track({type:1,doc:T}),k=!0,(u||h)&&(c=!0)),k&&(A?(a=a.add(A),s=C?s.add(g):s.delete(g)):(a=a.delete(g),s=s.delete(g)))})),this.query.limit!==null)for(;a.size>this.query.limit;){let g=this.query.limitType==="F"?a.last():a.first();a=a.delete(g.key),s=s.delete(g.key),r.track({type:1,doc:g})}return{tu:a,iu:r,Cs:c,mutatedKeys:s}}su(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,r,i){let s=this.tu;this.tu=e.tu,this.mutatedKeys=e.mutatedKeys;let a=e.iu.ya();a.sort(((g,_)=>(function(A,S){let C=k=>{switch(k){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return ie(20277,{Rt:k})}};return C(A)-C(S)})(g.type,_.type)||this.eu(g.doc,_.doc))),this.ou(r),i=i??!1;let c=t&&!i?this._u():[],u=this.Xa.size===0&&this.current&&!i?1:0,h=u!==this.Za;return this.Za=u,a.length!==0||h?{snapshot:new Yr(this.query,e.tu,s,a,e.mutatedKeys,u===0,h,!1,!!r&&r.resumeToken.approximateByteSize()>0),au:c}:{au:c}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({tu:this.tu,iu:new oa,mutatedKeys:this.mutatedKeys,Cs:!1},!1)):{au:[]}}uu(e){return!this.Ya.has(e)&&!!this.tu.has(e)&&!this.tu.get(e).hasLocalMutations}ou(e){e&&(e.addedDocuments.forEach((t=>this.Ya=this.Ya.add(t))),e.modifiedDocuments.forEach((t=>{})),e.removedDocuments.forEach((t=>this.Ya=this.Ya.delete(t))),this.current=e.current)}_u(){if(!this.current)return[];let e=this.Xa;this.Xa=we(),this.tu.forEach((r=>{this.uu(r.key)&&(this.Xa=this.Xa.add(r.key))}));let t=[];return e.forEach((r=>{this.Xa.has(r)||t.push(new ca(r))})),this.Xa.forEach((r=>{e.has(r)||t.push(new aa(r))})),t}cu(e){this.Ya=e.Qs,this.Xa=we();let t=this.ru(e.documents);return this.applyChanges(t,!0)}lu(){return Yr.fromInitialDocuments(this.query,this.tu,this.mutatedKeys,this.Za===0,this.hasCachedResults)}},Rh="SyncEngine",ql=class{constructor(e,t,r){this.query=e,this.targetId=t,this.view=r}},jl=class{constructor(e){this.key=e,this.hu=!1}},zl=class{constructor(e,t,r,i,s,a){this.localStore=e,this.remoteStore=t,this.eventManager=r,this.sharedClientState=i,this.currentUser=s,this.maxConcurrentLimboResolutions=a,this.Pu={},this.Tu=new nn((c=>Hm(c)),Ia),this.Iu=new Map,this.Eu=new Set,this.du=new Be(se.comparator),this.Au=new Map,this.Ru=new ms,this.Vu={},this.mu=new Map,this.fu=ps.cr(),this.onlineState="Unknown",this.gu=void 0}get isPrimaryClient(){return this.gu===!0}};async function DE(n,e,t=!0){let r=Dg(n),i,s=r.Tu.get(e);return s?(r.sharedClientState.addLocalQueryTarget(s.targetId),i=s.view.lu()):i=await Sg(r,e,t,!0),i}async function NE(n,e){let t=Dg(n);await Sg(t,e,!0,!1)}async function Sg(n,e,t,r){let i=await mE(n.localStore,qt(e)),s=i.targetId,a=n.sharedClientState.addLocalQueryTarget(s,t),c;return r&&(c=await xE(n,e,s,a==="current",i.resumeToken)),n.isPrimaryClient&&t&&Ig(n.remoteStore,i),c}async function xE(n,e,t,r,i){n.pu=(_,T,A)=>(async function(C,k,q,N){let L=k.view.ru(q);L.Cs&&(L=await Zp(C.localStore,k.query,!1).then((({documents:p})=>k.view.ru(p,L))));let D=N&&N.targetChanges.get(k.targetId),x=N&&N.targetMismatches.get(k.targetId)!=null,v=k.view.applyChanges(L,C.isPrimaryClient,D,x);return om(C,k.targetId,v.au),v.snapshot})(n,_,T,A);let s=await Zp(n.localStore,e,!0),a=new Bl(e,s.Qs),c=a.ru(s.documents),u=ds.createSynthesizedTargetChangeForCurrentChange(t,r&&n.onlineState!=="Offline",i),h=a.applyChanges(c,n.isPrimaryClient,u);om(n,t,h.au);let g=new ql(e,t,a);return n.Tu.set(e,g),n.Iu.has(t)?n.Iu.get(t).push(e):n.Iu.set(t,[e]),h.snapshot}async function OE(n,e,t){let r=ce(n),i=r.Tu.get(e),s=r.Iu.get(i.targetId);if(s.length>1)return r.Iu.set(i.targetId,s.filter((a=>!Ia(a,e)))),void r.Tu.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(i.targetId),r.sharedClientState.isActiveQueryTarget(i.targetId)||await Tl(r.localStore,i.targetId,!1).then((()=>{r.sharedClientState.clearQueryState(i.targetId),t&&wh(r.remoteStore,i.targetId),Gl(r,i.targetId)})).catch(ri)):(Gl(r,i.targetId),await Tl(r.localStore,i.targetId,!0))}async function VE(n,e){let t=ce(n),r=t.Tu.get(e),i=t.Iu.get(r.targetId);t.isPrimaryClient&&i.length===1&&(t.sharedClientState.removeLocalQueryTarget(r.targetId),wh(t.remoteStore,r.targetId))}async function ME(n,e,t){let r=zE(n);try{let i=await(function(a,c){let u=ce(a),h=Se.now(),g=c.reduce(((A,S)=>A.add(S.key)),we()),_,T;return u.persistence.runTransaction("Locally write mutations","readwrite",(A=>{let S=rn(),C=we();return u.Ns.getEntries(A,g).next((k=>{S=k,S.forEach(((q,N)=>{N.isValidDocument()||(C=C.add(q))}))})).next((()=>u.localDocuments.getOverlayedDocuments(A,S))).next((k=>{_=k;let q=[];for(let N of c){let L=Bv(N,_.get(N.key).overlayedDocument);L!=null&&q.push(new zt(N.key,L,Bm(L.value.mapValue),pt.exists(!0)))}return u.mutationQueue.addMutationBatch(A,h,q,c)})).next((k=>{T=k;let q=k.applyToLocalDocumentSet(_,C);return u.documentOverlayCache.saveOverlays(A,k.batchId,q)}))})).then((()=>({batchId:T.batchId,changes:Ym(_)})))})(r.localStore,e);r.sharedClientState.addPendingMutation(i.batchId),(function(a,c,u){let h=a.Vu[a.currentUser.toKey()];h||(h=new Be(ye)),h=h.insert(c,u),a.Vu[a.currentUser.toKey()]=h})(r,i.batchId,t),await As(r,i.changes),await ba(r.remoteStore)}catch(i){let s=Th(i,"Failed to persist write");t.reject(s)}}async function Rg(n,e){let t=ce(n);try{let r=await dE(t.localStore,e);e.targetChanges.forEach(((i,s)=>{let a=t.Au.get(s);a&&(ve(i.addedDocuments.size+i.modifiedDocuments.size+i.removedDocuments.size<=1,22616),i.addedDocuments.size>0?a.hu=!0:i.modifiedDocuments.size>0?ve(a.hu,14607):i.removedDocuments.size>0&&(ve(a.hu,42227),a.hu=!1))})),await As(t,r,e)}catch(r){await ri(r)}}function sm(n,e,t){let r=ce(n);if(r.isPrimaryClient&&t===0||!r.isPrimaryClient&&t===1){let i=[];r.Tu.forEach(((s,a)=>{let c=a.view.va(e);c.snapshot&&i.push(c.snapshot)})),(function(a,c){let u=ce(a);u.onlineState=c;let h=!1;u.queries.forEach(((g,_)=>{for(let T of _.Sa)T.va(c)&&(h=!0)})),h&&Sh(u)})(r.eventManager,e),i.length&&r.Pu.H_(i),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function LE(n,e,t){let r=ce(n);r.sharedClientState.updateQueryState(e,"rejected",t);let i=r.Au.get(e),s=i&&i.key;if(s){let a=new Be(se.comparator);a=a.insert(s,wt.newNoDocument(s,le.min()));let c=we().add(s),u=new Ko(le.min(),new Map,new Be(ye),a,c);await Rg(r,u),r.du=r.du.remove(s),r.Au.delete(e),Ph(r)}else await Tl(r.localStore,e,!1).then((()=>Gl(r,e,t))).catch(ri)}async function FE(n,e){let t=ce(n),r=e.batch.batchId;try{let i=await hE(t.localStore,e);kg(t,r,null),Pg(t,r),t.sharedClientState.updateMutationState(r,"acknowledged"),await As(t,i)}catch(i){await ri(i)}}async function UE(n,e,t){let r=ce(n);try{let i=await(function(a,c){let u=ce(a);return u.persistence.runTransaction("Reject batch","readwrite-primary",(h=>{let g;return u.mutationQueue.lookupMutationBatch(h,c).next((_=>(ve(_!==null,37113),g=_.keys(),u.mutationQueue.removeMutationBatch(h,_)))).next((()=>u.mutationQueue.performConsistencyCheck(h))).next((()=>u.documentOverlayCache.removeOverlaysForBatchId(h,g,c))).next((()=>u.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(h,g))).next((()=>u.localDocuments.getDocuments(h,g)))}))})(r.localStore,e);kg(r,e,t),Pg(r,e),r.sharedClientState.updateMutationState(e,"rejected",t),await As(r,i)}catch(i){await ri(i)}}function Pg(n,e){(n.mu.get(e)||[]).forEach((t=>{t.resolve()})),n.mu.delete(e)}function kg(n,e,t){let r=ce(n),i=r.Vu[r.currentUser.toKey()];if(i){let s=i.get(e);s&&(t?s.reject(t):s.resolve(),i=i.remove(e)),r.Vu[r.currentUser.toKey()]=i}}function Gl(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(let r of n.Iu.get(e))n.Tu.delete(r),t&&n.Pu.yu(r,t);n.Iu.delete(e),n.isPrimaryClient&&n.Ru.jr(e).forEach((r=>{n.Ru.containsKey(r)||Cg(n,r)}))}function Cg(n,e){n.Eu.delete(e.path.canonicalString());let t=n.du.get(e);t!==null&&(wh(n.remoteStore,t),n.du=n.du.remove(e),n.Au.delete(t),Ph(n))}function om(n,e,t){for(let r of t)r instanceof aa?(n.Ru.addReference(r.key,e),BE(n,r)):r instanceof ca?(Y(Rh,"Document no longer in limbo: "+r.key),n.Ru.removeReference(r.key,e),n.Ru.containsKey(r.key)||Cg(n,r.key)):ie(19791,{wu:r})}function BE(n,e){let t=e.key,r=t.path.canonicalString();n.du.get(t)||n.Eu.has(r)||(Y(Rh,"New document in limbo: "+t),n.Eu.add(r),Ph(n))}function Ph(n){for(;n.Eu.size>0&&n.du.size<n.maxConcurrentLimboResolutions;){let e=n.Eu.values().next().value;n.Eu.delete(e);let t=new se(Ne.fromString(e)),r=n.fu.next();n.Au.set(r,new jl(t)),n.du=n.du.insert(t,r),Ig(n.remoteStore,new fs(qt(wa(t.path)),r,"TargetPurposeLimboResolution",qr.ce))}}async function As(n,e,t){let r=ce(n),i=[],s=[],a=[];r.Tu.isEmpty()||(r.Tu.forEach(((c,u)=>{a.push(r.pu(u,e,t).then((h=>{if((h||t)&&r.isPrimaryClient){let g=h?!h.fromCache:t?.targetChanges.get(u.targetId)?.current;r.sharedClientState.updateQueryState(u.targetId,g?"current":"not-current")}if(h){i.push(h);let g=wl.As(u.targetId,h);s.push(g)}})))})),await Promise.all(a),r.Pu.H_(i),await(async function(u,h){let g=ce(u);try{await g.persistence.runTransaction("notifyLocalViewChanges","readwrite",(_=>j.forEach(h,(T=>j.forEach(T.Es,(A=>g.persistence.referenceDelegate.addReference(_,T.targetId,A))).next((()=>j.forEach(T.ds,(A=>g.persistence.referenceDelegate.removeReference(_,T.targetId,A)))))))))}catch(_){if(!ii(_))throw _;Y(yh,"Failed to update sequence numbers: "+_)}for(let _ of h){let T=_.targetId;if(!_.fromCache){let A=g.Ms.get(T),S=A.snapshotVersion,C=A.withLastLimboFreeSnapshotVersion(S);g.Ms=g.Ms.insert(T,C)}}})(r.localStore,s))}async function qE(n,e){let t=ce(n);if(!t.currentUser.isEqual(e)){Y(Rh,"User change. New user:",e.toKey());let r=await yg(t.localStore,e);t.currentUser=e,(function(s,a){s.mu.forEach((c=>{c.forEach((u=>{u.reject(new Q(B.CANCELLED,a))}))})),s.mu.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await As(t,r.Ls)}}function jE(n,e){let t=ce(n),r=t.Au.get(e);if(r&&r.hu)return we().add(r.key);{let i=we(),s=t.Iu.get(e);if(!s)return i;for(let a of s){let c=t.Tu.get(a);i=i.unionWith(c.view.nu)}return i}}function Dg(n){let e=ce(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=Rg.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=jE.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=LE.bind(null,e),e.Pu.H_=kE.bind(null,e.eventManager),e.Pu.yu=CE.bind(null,e.eventManager),e}function zE(n){let e=ce(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=FE.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=UE.bind(null,e),e}var Xr=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Ea(e.databaseInfo.databaseId),this.sharedClientState=this.Du(e),this.persistence=this.Cu(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Fu(e,this.localStore),this.indexBackfillerScheduler=this.Mu(e,this.localStore)}Fu(e,t){return null}Mu(e,t){return null}vu(e){return lE(this.persistence,new vl,e.initialUser,this.serializer)}Cu(e){return new Zo(yl.mi,this.serializer)}Du(e){return new bl}async terminate(){this.gcScheduler?.stop(),this.indexBackfillerScheduler?.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};Xr.provider={build:()=>new Xr};var $l=class extends Xr{constructor(e){super(),this.cacheSizeBytes=e}Fu(e,t){ve(this.persistence.referenceDelegate instanceof ea,46915);let r=this.persistence.referenceDelegate.garbageCollector;return new sl(r,e.asyncQueue,t)}Cu(e){let t=this.cacheSizeBytes!==void 0?Rt.withCacheSize(this.cacheSizeBytes):Rt.DEFAULT;return new Zo((r=>ea.mi(r,t)),this.serializer)}};var ys=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>sm(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=qE.bind(null,this.syncEngine),await PE(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new Fl})()}createDatastore(e){let t=Ea(e.databaseInfo.databaseId),r=(function(s){return new kl(s)})(e.databaseInfo);return(function(s,a,c,u){return new xl(s,a,c,u)})(e.authCredentials,e.appCheckCredentials,r,t)}createRemoteStore(e){return(function(r,i,s,a,c){return new Vl(r,i,s,a,c)})(this.localStore,this.datastore,e.asyncQueue,(t=>sm(this.syncEngine,t,0)),(function(){return na.v()?new na:new Al})())}createSyncEngine(e,t){return(function(i,s,a,c,u,h,g){let _=new zl(i,s,a,c,u,h);return g&&(_.gu=!0),_})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){await(async function(t){let r=ce(t);Y(lr,"RemoteStore shutting down."),r.Ea.add(5),await bs(r),r.Aa.shutdown(),r.Ra.set("Unknown")})(this.remoteStore),this.datastore?.terminate(),this.eventManager?.terminate()}};ys.provider={build:()=>new ys};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var ws=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Ou(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Ou(this.observer.error,e):Zt("Uncaught Error in snapshot listener:",e.toString()))}Nu(){this.muted=!0}Ou(e,t){setTimeout((()=>{this.muted||e(t)}),0)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var Kl=class{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new Q(B.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;let t=await(async function(i,s){let a=ce(i),c={documents:s.map((_=>Yo(a.serializer,_)))},u=await a.Ho("BatchGetDocuments",a.serializer.databaseId,Ne.emptyPath(),c,s.length),h=new Map;u.forEach((_=>{let T=Qv(a.serializer,_);h.set(T.key.toString(),T)}));let g=[];return s.forEach((_=>{let T=h.get(_.toString());ve(!!T,55234,{key:_}),g.push(T)})),g})(this.datastore,e);return t.forEach((r=>this.recordVersion(r))),t}set(e,t){this.write(t.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,t){try{this.write(t.toMutation(e,this.preconditionForUpdate(e)))}catch(r){this.lastTransactionError=r}this.writtenDocs.add(e.toString())}delete(e){this.write(new Jr(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;let e=this.readVersions;this.mutations.forEach((t=>{e.delete(t.key.toString())})),e.forEach(((t,r)=>{let i=se.fromPath(r);this.mutations.push(new $o(i,this.precondition(i)))})),await(async function(r,i){let s=ce(r),a={writes:i.map((c=>dg(s.serializer,c)))};await s.Go("Commit",s.serializer.databaseId,Ne.emptyPath(),a)})(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let t;if(e.isFoundDocument())t=e.version;else{if(!e.isNoDocument())throw ie(50498,{Gu:e.constructor.name});t=le.min()}let r=this.readVersions.get(e.key.toString());if(r){if(!t.isEqual(r))throw new Q(B.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),t)}precondition(e){let t=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&t?t.isEqual(le.min())?pt.exists(!1):pt.updateTime(t):pt.none()}preconditionForUpdate(e){let t=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&t){if(t.isEqual(le.min()))throw new Q(B.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return pt.updateTime(t)}return pt.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}};/**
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
 */var Wl=class{constructor(e,t,r,i,s){this.asyncQueue=e,this.datastore=t,this.options=r,this.updateFunction=i,this.deferred=s,this.zu=r.maxAttempts,this.M_=new gs(this.asyncQueue,"transaction_retry")}ju(){this.zu-=1,this.Ju()}Ju(){this.M_.p_((async()=>{let e=new Kl(this.datastore),t=this.Hu(e);t&&t.then((r=>{this.asyncQueue.enqueueAndForget((()=>e.commit().then((()=>{this.deferred.resolve(r)})).catch((i=>{this.Yu(i)}))))})).catch((r=>{this.Yu(r)}))}))}Hu(e){try{let t=this.updateFunction(e);return!Ts(t)&&t.catch&&t.then?t:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(t){return this.deferred.reject(t),null}}Yu(e){this.zu>0&&this.Zu(e)?(this.zu-=1,this.asyncQueue.enqueueAndForget((()=>(this.Ju(),Promise.resolve())))):this.deferred.reject(e)}Zu(e){if(e?.name==="FirebaseError"){let t=e.code;return t==="aborted"||t==="failed-precondition"||t==="already-exists"||!og(t)}return!1}};/**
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
 */var Cn="FirestoreClient",Hl=class{constructor(e,t,r,i,s){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=r,this.databaseInfo=i,this.user=et.UNAUTHENTICATED,this.clientId=as.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=s,this.authCredentials.start(r,(async a=>{Y(Cn,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a})),this.appCheckCredentials.start(r,(a=>(Y(Cn,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new mt;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let r=Th(t,"Failed to shutdown persistence");e.reject(r)}})),e.promise}};async function yu(n,e){n.asyncQueue.verifyOperationInProgress(),Y(Cn,"Initializing OfflineComponentProvider");let t=n.configuration;await e.initialize(t);let r=t.initialUser;n.setCredentialChangeListener((async i=>{r.isEqual(i)||(await yg(e.localStore,i),r=i)})),e.persistence.setDatabaseDeletedListener((()=>n.terminate())),n._offlineComponents=e}async function am(n,e){n.asyncQueue.verifyOperationInProgress();let t=await GE(n);Y(Cn,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener((r=>nm(e.remoteStore,r))),n.setAppCheckTokenChangeListener(((r,i)=>nm(e.remoteStore,i))),n._onlineComponents=e}async function GE(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){Y(Cn,"Using user provided OfflineComponentProvider");try{await yu(n,n._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!(function(i){return i.name==="FirebaseError"?i.code===B.FAILED_PRECONDITION||i.code===B.UNIMPLEMENTED:!(typeof DOMException<"u"&&i instanceof DOMException)||i.code===22||i.code===20||i.code===11})(t))throw t;Ur("Error using user provided cache. Falling back to memory cache: "+t),await yu(n,new Xr)}}else Y(Cn,"Using default OfflineComponentProvider"),await yu(n,new $l(void 0));return n._offlineComponents}async function kh(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(Y(Cn,"Using user provided OnlineComponentProvider"),await am(n,n._uninitializedComponentsProvider._online)):(Y(Cn,"Using default OnlineComponentProvider"),await am(n,new ys))),n._onlineComponents}function $E(n){return kh(n).then((e=>e.syncEngine))}function Ng(n){return kh(n).then((e=>e.datastore))}async function ua(n){let e=await kh(n),t=e.eventManager;return t.onListen=DE.bind(null,e.syncEngine),t.onUnlisten=OE.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=NE.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=VE.bind(null,e.syncEngine),t}function KE(n,e,t={}){let r=new mt;return n.asyncQueue.enqueueAndForget((async()=>(function(s,a,c,u,h){let g=new ws({next:T=>{g.Nu(),a.enqueueAndForget((()=>Ah(s,_)));let A=T.docs.has(c);!A&&T.fromCache?h.reject(new Q(B.UNAVAILABLE,"Failed to get document because the client is offline.")):A&&T.fromCache&&u&&u.source==="server"?h.reject(new Q(B.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):h.resolve(T)},error:T=>h.reject(T)}),_=new _s(wa(c.path),g,{includeMetadataChanges:!0,qa:!0});return bh(s,_)})(await ua(n),n.asyncQueue,e,t,r))),r.promise}function WE(n,e,t={}){let r=new mt;return n.asyncQueue.enqueueAndForget((async()=>(function(s,a,c,u,h){let g=new ws({next:T=>{g.Nu(),a.enqueueAndForget((()=>Ah(s,_))),T.fromCache&&u.source==="server"?h.reject(new Q(B.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):h.resolve(T)},error:T=>h.reject(T)}),_=new _s(c,g,{includeMetadataChanges:!0,qa:!0});return bh(s,_)})(await ua(n),n.asyncQueue,e,t,r))),r.promise}function HE(n,e,t){let r=new mt;return n.asyncQueue.enqueueAndForget((async()=>{try{let i=await Ng(n);r.resolve((async function(a,c,u){let h=ce(a),{request:g,gt:_,parent:T}=Zv(h.serializer,Rv(c),u);h.connection.$o||delete g.parent;let A=(await h.Ho("RunAggregationQuery",h.serializer.databaseId,T,g,1)).filter((C=>!!C.result));ve(A.length===1,64727);let S=A[0].result?.aggregateFields;return Object.keys(S).reduce(((C,k)=>(C[_[k]]=S[k],C)),{})})(i,e,t))}catch(i){r.reject(i)}})),r.promise}/**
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
 */function xg(n){let e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var cm=new Map;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Og="firestore.googleapis.com",um=!0,la=class{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new Q(B.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=Og,this.ssl=um}else this.host=e.host,this.ssl=e.ssl??um;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=_g;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<aE)throw new Q(B.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}rv("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=xg(e.experimentalLongPollingOptions??{}),(function(r){if(r.timeoutSeconds!==void 0){if(isNaN(r.timeoutSeconds))throw new Q(B.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (must not be NaN)`);if(r.timeoutSeconds<5)throw new Q(B.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (minimum allowed value is 5)`);if(r.timeoutSeconds>30)throw new Q(B.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(r,i){return r.timeoutSeconds===i.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}},Zr=class{constructor(e,t,r,i){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new la({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new Q(B.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new Q(B.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new la(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(r){if(!r)return new wu;switch(r.type){case"firstParty":return new Tu(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new Q(B.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){let r=cm.get(t);r&&(Y("ComponentProvider","Removing Datastore"),cm.delete(t),r.terminate())})(this),Promise.resolve()}};function QE(n,e,t,r={}){n=_t(n,Zr);let i=Gn(e),s=n._getSettings(),a={...s,emulatorOptions:n._getEmulatorOptions()},c=`${e}:${t}`;i&&(hc(`https://${c}`),dc("Firestore",!0)),s.host!==Og&&s.host!==c&&Ur("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");let u={...s,host:c,ssl:i,emulatorOptions:r};if(!Wt(u,a)&&(n._setSettings(u),r.mockUserToken)){let h,g;if(typeof r.mockUserToken=="string")h=r.mockUserToken,g=et.MOCK_USER;else{h=mf(r.mockUserToken,n._app?.options.projectId);let _=r.mockUserToken.sub||r.mockUserToken.user_id;if(!_)throw new Q(B.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");g=new et(_)}n._authCredentials=new Iu(new Mo(h,g))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var hr=class n{constructor(e,t,r){this.converter=t,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new n(this.firestore,e,this._query)}},Je=class n{constructor(e,t,r){this.converter=t,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Tn(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new n(this.firestore,e,this._key)}toJSON(){return{type:n._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,r){if(Es(t,n._jsonSchema))return new n(e,r||null,new se(Ne.fromString(t.referencePath)))}};Je._jsonSchemaVersion="firestore/documentReference/1.0",Je._jsonSchema={type:He("string",Je._jsonSchemaVersion),referencePath:He("string")};var Tn=class n extends hr{constructor(e,t,r){super(e,t,wa(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new Je(this.firestore,null,new se(e))}withConverter(e){return new n(this.firestore,e,this._path)}};function It(n,e,...t){if(n=Ge(n),gm("collection","path",e),n instanceof Zr){let r=Ne.fromString(e,...t);return Pp(r),new Tn(n,null,r)}{if(!(n instanceof Je||n instanceof Tn))throw new Q(B.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(Ne.fromString(e,...t));return Pp(r),new Tn(n.firestore,null,r)}}function sn(n,e,...t){if(n=Ge(n),arguments.length===1&&(e=as.newId()),gm("doc","path",e),n instanceof Zr){let r=Ne.fromString(e,...t);return Rp(r),new Je(n,null,new se(r))}{if(!(n instanceof Je||n instanceof Tn))throw new Q(B.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(Ne.fromString(e,...t));return Rp(r),new Je(n.firestore,n instanceof Tn?n.converter:null,new se(r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var lm="AsyncQueue",ha=class{constructor(e=Promise.resolve()){this.Xu=[],this.ec=!1,this.tc=[],this.nc=null,this.rc=!1,this.sc=!1,this.oc=[],this.M_=new gs(this,"async_queue_retry"),this._c=()=>{let r=_u();r&&Y(lm,"Visibility state changed to "+r.visibilityState),this.M_.w_()},this.ac=e;let t=_u();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this._c)}get isShuttingDown(){return this.ec}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.uc(),this.cc(e)}enterRestrictedMode(e){if(!this.ec){this.ec=!0,this.sc=e||!1;let t=_u();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this._c)}}enqueue(e){if(this.uc(),this.ec)return new Promise((()=>{}));let t=new mt;return this.cc((()=>this.ec&&this.sc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise))).then((()=>t.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Xu.push(e),this.lc())))}async lc(){if(this.Xu.length!==0){try{await this.Xu[0](),this.Xu.shift(),this.M_.reset()}catch(e){if(!ii(e))throw e;Y(lm,"Operation failed with retryable error: "+e)}this.Xu.length>0&&this.M_.p_((()=>this.lc()))}}cc(e){let t=this.ac.then((()=>(this.rc=!0,e().catch((r=>{throw this.nc=r,this.rc=!1,Zt("INTERNAL UNHANDLED ERROR: ",hm(r)),r})).then((r=>(this.rc=!1,r))))));return this.ac=t,t}enqueueAfterDelay(e,t,r){this.uc(),this.oc.indexOf(e)>-1&&(t=0);let i=Ml.createAndSchedule(this,e,t,r,(s=>this.hc(s)));return this.tc.push(i),i}uc(){this.nc&&ie(47125,{Pc:hm(this.nc)})}verifyOperationInProgress(){}async Tc(){let e;do e=this.ac,await e;while(e!==this.ac)}Ic(e){for(let t of this.tc)if(t.timerId===e)return!0;return!1}Ec(e){return this.Tc().then((()=>{this.tc.sort(((t,r)=>t.targetTimeMs-r.targetTimeMs));for(let t of this.tc)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Tc()}))}dc(e){this.oc.push(e)}hc(e){let t=this.tc.indexOf(e);this.tc.splice(t,1)}};function hm(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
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
 */function dm(n){return(function(t,r){if(typeof t!="object"||t===null)return!1;let i=t;for(let s of r)if(s in i&&typeof i[s]=="function")return!0;return!1})(n,["next","error","complete"])}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xt=class extends Zr{constructor(e,t,r,i){super(e,t,r,i),this.type="firestore",this._queue=new ha,this._persistenceKey=i?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new ha(e),this._firestoreClient=void 0,await e}}};function Vg(n,e){let t=typeof n=="object"?n:kc(),r=typeof n=="string"?n:e||qo,i=to(t,"firestore").getImmediate({identifier:r});if(!i._initialized){let s=ff("firestore");s&&QE(i,...s)}return i}function oi(n){if(n._terminated)throw new Q(B.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||JE(n),n._firestoreClient}function JE(n){let e=n._freezeSettings(),t=(function(i,s,a,c){return new Pu(i,s,a,c.host,c.ssl,c.experimentalForceLongPolling,c.experimentalAutoDetectLongPolling,xg(c.experimentalLongPollingOptions),c.useFetchStreams,c.isUsingEmulator)})(n._databaseId,n._app?.options.appId||"",n._persistenceKey,e);n._componentsProvider||e.localCache?._offlineComponentProvider&&e.localCache?._onlineComponentProvider&&(n._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),n._firestoreClient=new Hl(n._authCredentials,n._appCheckCredentials,n._queue,t,n._componentsProvider&&(function(i){let s=i?._online.build();return{_offline:i?._offline.build(s),_online:s}})(n._componentsProvider))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var Ql=class{constructor(e="count",t){this._internalFieldPath=t,this.type="AggregateField",this.aggregateType=e}},Jl=class{constructor(e,t,r){this._userDataWriter=t,this._data=r,this.type="AggregateQuerySnapshot",this.query=e}data(){return this._userDataWriter.convertObjectMap(this._data)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xt=class n{constructor(e){this._byteString=e}static fromBase64String(e){try{return new n(st.fromBase64String(e))}catch(t){throw new Q(B.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new n(st.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:n._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(Es(e,n._jsonSchema))return n.fromBase64String(e.bytes)}};Xt._jsonSchemaVersion="firestore/bytes/1.0",Xt._jsonSchema={type:He("string",Xt._jsonSchemaVersion),bytes:He("string")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ei=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new Q(B.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new gt(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dr=class{constructor(e){this._methodName=e}};/**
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
 */var bn=class n{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new Q(B.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new Q(B.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return ye(this._lat,e._lat)||ye(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:n._jsonSchemaVersion}}static fromJSON(e){if(Es(e,n._jsonSchema))return new n(e.latitude,e.longitude)}};bn._jsonSchemaVersion="firestore/geoPoint/1.0",bn._jsonSchema={type:He("string",bn._jsonSchemaVersion),latitude:He("number"),longitude:He("number")};/**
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
 */var An=class n{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(r,i){if(r.length!==i.length)return!1;for(let s=0;s<r.length;++s)if(r[s]!==i[s])return!1;return!0})(this._values,e._values)}toJSON(){return{type:n._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Es(e,n._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((t=>typeof t=="number")))return new n(e.vectorValues);throw new Q(B.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};An._jsonSchemaVersion="firestore/vectorValue/1.0",An._jsonSchema={type:He("string",An._jsonSchemaVersion),vectorValues:He("object")};/**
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
 */var YE=/^__.*__$/,Yl=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return this.fieldMask!==null?new zt(e,this.data,this.fieldMask,t,this.fieldTransforms):new ur(e,this.data,t,this.fieldTransforms)}},da=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return new zt(e,this.data,this.fieldMask,t,this.fieldTransforms)}};function Mg(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw ie(40011,{Ac:n})}}var fa=class n{constructor(e,t,r,i,s,a){this.settings=e,this.databaseId=t,this.serializer=r,this.ignoreUndefinedProperties=i,s===void 0&&this.Rc(),this.fieldTransforms=s||[],this.fieldMask=a||[]}get path(){return this.settings.path}get Ac(){return this.settings.Ac}Vc(e){return new n({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}mc(e){let t=this.path?.child(e),r=this.Vc({path:t,fc:!1});return r.gc(e),r}yc(e){let t=this.path?.child(e),r=this.Vc({path:t,fc:!1});return r.Rc(),r}wc(e){return this.Vc({path:void 0,fc:!0})}Sc(e){return pa(e,this.settings.methodName,this.settings.bc||!1,this.path,this.settings.Dc)}contains(e){return this.fieldMask.find((t=>e.isPrefixOf(t)))!==void 0||this.fieldTransforms.find((t=>e.isPrefixOf(t.field)))!==void 0}Rc(){if(this.path)for(let e=0;e<this.path.length;e++)this.gc(this.path.get(e))}gc(e){if(e.length===0)throw this.Sc("Document fields must not be empty");if(Mg(this.Ac)&&YE.test(e))throw this.Sc('Document fields cannot begin and end with "__"')}},Xl=class{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||Ea(e)}Cc(e,t,r,i=!1){return new fa({Ac:e,methodName:t,Dc:r,path:gt.emptyPath(),fc:!1,bc:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function Ch(n){let e=n._freezeSettings(),t=Ea(n._databaseId);return new Xl(n._databaseId,!!e.ignoreUndefinedProperties,t)}function Lg(n,e,t,r,i,s={}){let a=n.Cc(s.merge||s.mergeFields?2:0,e,t,i);Dh("Data must be an object, but it was:",a,r);let c=Fg(r,a),u,h;if(s.merge)u=new Pt(a.fieldMask),h=a.fieldTransforms;else if(s.mergeFields){let g=[];for(let _ of s.mergeFields){let T=th(e,_,t);if(!a.contains(T))throw new Q(B.INVALID_ARGUMENT,`Field '${T}' is specified in your field mask but missing from your input data.`);Bg(g,T)||g.push(T)}u=new Pt(g),h=a.fieldTransforms.filter((_=>u.covers(_.field)))}else u=null,h=a.fieldTransforms;return new Yl(new lt(c),u,h)}var Is=class n extends dr{_toFieldTransform(e){if(e.Ac!==2)throw e.Ac===1?e.Sc(`${this._methodName}() can only appear at the top level of your update data`):e.Sc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof n}};function XE(n,e,t){return new fa({Ac:3,Dc:e.settings.Dc,methodName:n._methodName,fc:t},e.databaseId,e.serializer,e.ignoreUndefinedProperties)}var Zl=class n extends dr{_toFieldTransform(e){return new Go(e.path,new ar)}isEqual(e){return e instanceof n}};var eh=class n extends dr{constructor(e,t){super(e),this.vc=t}_toFieldTransform(e){let t=XE(this,e,!0),r=this.vc.map((s=>ai(s,t))),i=new Pn(r);return new Go(e.path,i)}isEqual(e){return e instanceof n&&Wt(this.vc,e.vc)}};function ZE(n,e,t,r){let i=n.Cc(1,e,t);Dh("Data must be an object, but it was:",i,r);let s=[],a=lt.empty();Dn(r,((u,h)=>{let g=Nh(e,u,t);h=Ge(h);let _=i.yc(g);if(h instanceof Is)s.push(g);else{let T=ai(h,_);T!=null&&(s.push(g),a.set(g,T))}}));let c=new Pt(s);return new da(a,c,i.fieldTransforms)}function eT(n,e,t,r,i,s){let a=n.Cc(1,e,t),c=[th(e,r,t)],u=[i];if(s.length%2!=0)throw new Q(B.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let T=0;T<s.length;T+=2)c.push(th(e,s[T])),u.push(s[T+1]);let h=[],g=lt.empty();for(let T=c.length-1;T>=0;--T)if(!Bg(h,c[T])){let A=c[T],S=u[T];S=Ge(S);let C=a.yc(A);if(S instanceof Is)h.push(A);else{let k=ai(S,C);k!=null&&(h.push(A),g.set(A,k))}}let _=new Pt(h);return new da(g,_,a.fieldTransforms)}function tT(n,e,t,r=!1){return ai(t,n.Cc(r?4:3,e))}function ai(n,e){if(Ug(n=Ge(n)))return Dh("Unsupported field value:",e,n),Fg(n,e);if(n instanceof dr)return(function(r,i){if(!Mg(i.Ac))throw i.Sc(`${r._methodName}() can only be used with update() and set()`);if(!i.path)throw i.Sc(`${r._methodName}() is not currently supported inside arrays`);let s=r._toFieldTransform(i);s&&i.fieldTransforms.push(s)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.fc&&e.Ac!==4)throw e.Sc("Nested arrays are not supported");return(function(r,i){let s=[],a=0;for(let c of r){let u=ai(c,i.wc(a));u==null&&(u={nullValue:"NULL_VALUE"}),s.push(u),a++}return{arrayValue:{values:s}}})(n,e)}return(function(r,i){if((r=Ge(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return Vv(i.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){let s=Se.fromDate(r);return{timestampValue:Jo(i.serializer,s)}}if(r instanceof Se){let s=new Se(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:Jo(i.serializer,s)}}if(r instanceof bn)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof Xt)return{bytesValue:cg(i.serializer,r._byteString)};if(r instanceof Je){let s=i.databaseId,a=r.firestore._databaseId;if(!a.isEqual(s))throw i.Sc(`Document reference is for database ${a.projectId}/${a.database} but should be for database ${s.projectId}/${s.database}`);return{referenceValue:_h(r.firestore._databaseId||i.databaseId,r._key.path)}}if(r instanceof An)return(function(a,c){return{mapValue:{fields:{[hh]:{stringValue:dh},[jr]:{arrayValue:{values:a.toArray().map((h=>{if(typeof h!="number")throw c.Sc("VectorValues must only contain numeric values.");return gh(c.serializer,h)}))}}}}}})(r,i);throw i.Sc(`Unsupported field value: ${_a(r)}`)})(n,e)}function Fg(n,e){let t={};return Nm(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Dn(n,((r,i)=>{let s=ai(i,e.mc(r));s!=null&&(t[r]=s)})),{mapValue:{fields:t}}}function Ug(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof Se||n instanceof bn||n instanceof Xt||n instanceof Je||n instanceof dr||n instanceof An)}function Dh(n,e,t){if(!Ug(t)||!_m(t)){let r=_a(t);throw r==="an object"?e.Sc(n+" a custom object"):e.Sc(n+" "+r)}}function th(n,e,t){if((e=Ge(e))instanceof ei)return e._internalPath;if(typeof e=="string")return Nh(n,e);throw pa("Field path arguments must be of type string or ",n,!1,void 0,t)}var nT=new RegExp("[~\\*/\\[\\]]");function Nh(n,e,t){if(e.search(nT)>=0)throw pa(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new ei(...e.split("."))._internalPath}catch{throw pa(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function pa(n,e,t,r,i){let s=r&&!r.isEmpty(),a=i!==void 0,c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let u="";return(s||a)&&(u+=" (found",s&&(u+=` in field ${r}`),a&&(u+=` in document ${i}`),u+=")"),new Q(B.INVALID_ARGUMENT,c+n+u)}function Bg(n,e){return n.some((t=>t.isEqual(e)))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ti=class{constructor(e,t,r,i,s){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=i,this._converter=s}get id(){return this._key.path.lastSegment()}get ref(){return new Je(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new nh(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){let t=this._document.data.field(xh("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},nh=class extends ti{data(){return super.data()}};function xh(n,e){return typeof e=="string"?Nh(n,e):e instanceof ei?e._internalPath:e._delegate._internalPath}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function rT(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new Q(B.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var vs=class{},rh=class extends vs{};function Nn(n,e,...t){let r=[];e instanceof vs&&r.push(e),r=r.concat(t),(function(s){let a=s.filter((u=>u instanceof ih)).length,c=s.filter((u=>u instanceof ma)).length;if(a>1||a>0&&c>0)throw new Q(B.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(r);for(let i of r)n=i._apply(n);return n}var ma=class n extends rh{constructor(e,t,r){super(),this._field=e,this._op=t,this._value=r,this.type="where"}static _create(e,t,r){return new n(e,t,r)}_apply(e){let t=this._parse(e);return qg(e._query,t),new hr(e.firestore,e.converter,qu(e._query,t))}_parse(e){let t=Ch(e.firestore);return(function(s,a,c,u,h,g,_){let T;if(h.isKeyField()){if(g==="array-contains"||g==="array-contains-any")throw new Q(B.INVALID_ARGUMENT,`Invalid Query. You can't perform '${g}' queries on documentId().`);if(g==="in"||g==="not-in"){pm(_,g);let S=[];for(let C of _)S.push(fm(u,s,C));T={arrayValue:{values:S}}}else T=fm(u,s,_)}else g!=="in"&&g!=="not-in"&&g!=="array-contains-any"||pm(_,g),T=tT(c,a,_,g==="in"||g==="not-in");return We.create(h,g,T)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}};function on(n,e,t){let r=e,i=xh("where",n);return ma._create(i,r,t)}var ih=class n extends vs{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new n(e,t)}_parse(e){let t=this._queryConstraints.map((r=>r._parse(e))).filter((r=>r.getFilters().length>0));return t.length===1?t[0]:Nt.create(t,this._getOperator())}_apply(e){let t=this._parse(e);return t.getFilters().length===0?e:((function(i,s){let a=i,c=s.getFlattenedFilters();for(let u of c)qg(a,u),a=qu(a,u)})(e._query,t),new hr(e.firestore,e.converter,qu(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}};function fm(n,e,t){if(typeof(t=Ge(t))=="string"){if(t==="")throw new Q(B.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!Km(e)&&t.indexOf("/")!==-1)throw new Q(B.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);let r=e.path.child(Ne.fromString(t));if(!se.isDocumentKey(r))throw new Q(B.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return Vp(n,new se(r))}if(t instanceof Je)return Vp(n,t._key);throw new Q(B.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${_a(t)}.`)}function pm(n,e){if(!Array.isArray(n)||n.length===0)throw new Q(B.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function qg(n,e){let t=(function(i,s){for(let a of i)for(let c of a.getFlattenedFilters())if(s.indexOf(c.op)>=0)return c.op;return null})(n.filters,(function(i){switch(i){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new Q(B.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new Q(B.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}var ga=class{convertValue(e,t="none"){switch(Rn(e)){case 0:return null;case 1:return e.booleanValue;case 2:return Le(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(tn(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw ie(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let r={};return Dn(e,((i,s)=>{r[i]=this.convertValue(s,t)})),r}convertVectorValue(e){let t=e.fields?.[jr].arrayValue?.values?.map((r=>Le(r.doubleValue)));return new An(t)}convertGeoPoint(e){return new bn(Le(e.latitude),Le(e.longitude))}convertArray(e,t){return(e.values||[]).map((r=>this.convertValue(r,t)))}convertServerTimestamp(e,t){switch(t){case"previous":let r=ya(e);return r==null?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp(ls(e));default:return null}}convertTimestamp(e){let t=en(e);return new Se(t.seconds,t.nanos)}convertDocumentKey(e,t){let r=Ne.fromString(e);ve(gg(r),9688,{name:e});let i=new jo(r.get(1),r.get(3)),s=new se(r.popFirst(5));return i.isEqual(t)||Zt(`Document ${s} contains a document reference within a different database (${i.projectId}/${i.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),s}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function jg(n,e,t){let r;return r=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,r}var sh=class extends ga{constructor(e){super(),this.firestore=e}convertBytes(e){return new Xt(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new Je(this.firestore,null,t)}};/**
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
 */function iT(){return new Ql("count")}/**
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
 */var En=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},Sn=class n extends ti{constructor(e,t,r,i,s,a){super(e,t,r,i,a),this._firestore=e,this._firestoreImpl=e,this.metadata=s}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new Fr(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let r=this._document.data.field(xh("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new Q(B.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,t={};return t.type=n._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};Sn._jsonSchemaVersion="firestore/documentSnapshot/1.0",Sn._jsonSchema={type:He("string",Sn._jsonSchemaVersion),bundleSource:He("string","DocumentSnapshot"),bundleName:He("string"),bundle:He("string")};var Fr=class extends Sn{data(e={}){return super.data(e)}},rr=class n{constructor(e,t,r,i){this._firestore=e,this._userDataWriter=t,this._snapshot=i,this.metadata=new En(i.hasPendingWrites,i.fromCache),this.query=r}get docs(){let e=[];return this.forEach((t=>e.push(t))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach((r=>{e.call(t,new Fr(this._firestore,this._userDataWriter,r.key,r,new En(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new Q(B.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(i,s){if(i._snapshot.oldDocs.isEmpty()){let a=0;return i._snapshot.docChanges.map((c=>{let u=new Fr(i._firestore,i._userDataWriter,c.doc.key,c.doc,new En(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter);return c.doc,{type:"added",doc:u,oldIndex:-1,newIndex:a++}}))}{let a=i._snapshot.oldDocs;return i._snapshot.docChanges.filter((c=>s||c.type!==3)).map((c=>{let u=new Fr(i._firestore,i._userDataWriter,c.doc.key,c.doc,new En(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter),h=-1,g=-1;return c.type!==0&&(h=a.indexOf(c.doc.key),a=a.delete(c.doc.key)),c.type!==1&&(a=a.add(c.doc),g=a.indexOf(c.doc.key)),{type:sT(c.type),doc:u,oldIndex:h,newIndex:g}}))}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new Q(B.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=n._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=as.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let t=[],r=[],i=[];return this.docs.forEach((s=>{s._document!==null&&(t.push(s._document),r.push(this._userDataWriter.convertObjectMap(s._document.data.value.mapValue.fields,"previous")),i.push(s.ref.path))})),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function sT(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return ie(61501,{type:n})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */rr._jsonSchemaVersion="firestore/querySnapshot/1.0",rr._jsonSchema={type:He("string",rr._jsonSchemaVersion),bundleSource:He("string","QuerySnapshot"),bundleName:He("string"),bundle:He("string")};var fr=class extends ga{constructor(e){super(),this.firestore=e}convertBytes(e){return new Xt(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new Je(this.firestore,null,t)}};function je(n){n=_t(n,Je);let e=_t(n.firestore,xt);return KE(oi(e),n._key,{source:"server"}).then((t=>$g(e,n,t)))}function Gt(n){n=_t(n,hr);let e=_t(n.firestore,xt),t=oi(e),r=new fr(e);return WE(t,n._query,{source:"server"}).then((i=>new rr(e,r,n,i)))}function zg(n,e,t){n=_t(n,Je);let r=_t(n.firestore,xt),i=jg(n.converter,e,t);return Gg(r,[Lg(Ch(r),"setDoc",n._key,i,n.converter!==null,t).toMutation(n._key,pt.none())])}function Oh(n){return Gg(_t(n.firestore,xt),[new Jr(n._key,pt.none())])}function Ot(n,...e){n=Ge(n);let t={includeMetadataChanges:!1,source:"default"},r=0;typeof e[r]!="object"||dm(e[r])||(t=e[r++]);let i={includeMetadataChanges:t.includeMetadataChanges,source:t.source};if(dm(e[r])){let u=e[r];e[r]=u.next?.bind(u),e[r+1]=u.error?.bind(u),e[r+2]=u.complete?.bind(u)}let s,a,c;if(n instanceof Je)a=_t(n.firestore,xt),c=wa(n._key.path),s={next:u=>{e[r]&&e[r]($g(a,n,u))},error:e[r+1],complete:e[r+2]};else{let u=_t(n,hr);a=_t(u.firestore,xt),c=u._query;let h=new fr(a);s={next:g=>{e[r]&&e[r](new rr(a,h,u,g))},error:e[r+1],complete:e[r+2]},rT(n._query)}return(function(h,g,_,T){let A=new ws(T),S=new _s(g,A,_);return h.asyncQueue.enqueueAndForget((async()=>bh(await ua(h),S))),()=>{A.Nu(),h.asyncQueue.enqueueAndForget((async()=>Ah(await ua(h),S)))}})(oi(a),c,i,s)}function Gg(n,e){return(function(r,i){let s=new mt;return r.asyncQueue.enqueueAndForget((async()=>ME(await $E(r),i,s))),s.promise})(oi(n),e)}function $g(n,e,t){let r=t.docs.get(e._key),i=new fr(n);return new Sn(n,i,e._key,r,new En(t.hasPendingWrites,t.fromCache),e.converter)}function Kg(n){return oT(n,{count:iT()})}function oT(n,e){let t=_t(n.firestore,xt),r=oi(t),i=Ev(e,((s,a)=>new Wu(a,s.aggregateType,s._internalFieldPath)));return HE(r,n._query,i).then((s=>(function(c,u,h){let g=new fr(c);return new Jl(u,g,h)})(t,n,s)))}/**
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
 */var aT={maxAttempts:5};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ts(n,e){if((n=Ge(n)).firestore!==e)throw new Q(B.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var oh=class{constructor(e,t){this._firestore=e,this._transaction=t,this._dataReader=Ch(e)}get(e){let t=ts(e,this._firestore),r=new sh(this._firestore);return this._transaction.lookup([t._key]).then((i=>{if(!i||i.length!==1)return ie(24041);let s=i[0];if(s.isFoundDocument())return new ti(this._firestore,r,s.key,s,t.converter);if(s.isNoDocument())return new ti(this._firestore,r,t._key,null,t.converter);throw ie(18433,{doc:s})}))}set(e,t,r){let i=ts(e,this._firestore),s=jg(i.converter,t,r),a=Lg(this._dataReader,"Transaction.set",i._key,s,i.converter!==null,r);return this._transaction.set(i._key,a),this}update(e,t,r,...i){let s=ts(e,this._firestore),a;return a=typeof(t=Ge(t))=="string"||t instanceof ei?eT(this._dataReader,"Transaction.update",s._key,t,r,i):ZE(this._dataReader,"Transaction.update",s._key,t),this._transaction.update(s._key,a),this}delete(e){let t=ts(e,this._firestore);return this._transaction.delete(t._key),this}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ah=class extends oh{constructor(e,t){super(e,t),this._firestore=e}get(e){let t=ts(e,this._firestore),r=new fr(this._firestore);return super.get(e).then((i=>new Sn(this._firestore,r,t._key,i._document,new En(!1,!1),t.converter)))}};function Te(n,e,t){n=_t(n,xt);let r={...aT,...t};return(function(s){if(s.maxAttempts<1)throw new Q(B.INVALID_ARGUMENT,"Max attempts must be at least 1")})(r),(function(s,a,c){let u=new mt;return s.asyncQueue.enqueueAndForget((async()=>{let h=await Ng(s);new Wl(s.asyncQueue,h,c,a,u).ju()})),u.promise})(oi(n),(i=>e(new ah(n,i))),r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Aa(){return new Is("deleteField")}function kt(){return new Zl("serverTimestamp")}function Wg(...n){return new eh("arrayRemove",n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */(function(e,t=!0){(function(i){ni=i})(Sr),yn(new At("firestore",((r,{instanceIdentifier:i,options:s})=>{let a=r.getProvider("app").getImmediate(),c=new xt(new vu(r.getProvider("auth-internal")),new bu(a,r.getProvider("app-check-internal")),(function(h,g){if(!Object.prototype.hasOwnProperty.apply(h.options,["projectId"]))throw new Q(B.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new jo(h.options.projectId,g)})(a,i),a);return s={useFetchStreams:t,...s},c._setSettings(s),c}),"PUBLIC").setMultipleInstances(!0)),Dt(bp,Ap,e),Dt(bp,Ap,"esm2020")})();var Hg=Pc({projectId:"trnasfer-2982c",authDomain:"trnasfer-2982c.firebaseapp.com",apiKey:"AIzaSyB8Yla5zv0r2i8pVqVVPB7W78feo69i99c",appId:"1:285593725279:web:a89cd45fadb20817416eea"},"transfer-academy"),de=Vg(Hg),Ss=su(Hg,{persistence:cu}),On=["\uBD80\uD3C9","\uAC15\uB0A8","\uC2E0\uCD0C","\uB178\uC6D0","\uC678\uBD80\uC0DD"],pe=(n,e,t)=>sn(de,"academy",n,e,t),Ra=n=>new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Seoul"}).format(n),Re=()=>Ra(new Date),xn=n=>new Date((n?.toMillis()??Date.now())+324e5).toISOString().slice(0,19);function G(n,e){if(!n)throw Error(e)}var Ye=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),e=>e.toString(16).padStart(2,"0")).join("");async function ot(n){let e=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(n));return Array.from(new Uint8Array(e),t=>t.toString(16).padStart(2,"0")).join("")}var vt=n=>String(n||"").normalize("NFC").replace(/\s+/g,"").toLowerCase(),Rs=n=>/^\d{4}$/.test(n||"");function Vh(n){let e=r=>Rs(r.tail)?"n:"+vt(r.name)+":"+r.tail:null,t=new Map;for(let r of n){let i=e(r);i&&t.set(i,(t.get(i)||0)+1)}return n.map(r=>{let i=e(r);return i&&t.get(i)===1?i:r.pin})}function Ps(n,e,t){let r=t?e:n;return new Map(Vh(r).map((i,s)=>[r[s].id,i]))}var Pa=n=>"kiosk|"+n,Ct=(n,e)=>ot(n.link?[n.link,n.date,n.code,e].join(":"):n.room+":"+e),_e=null,ze=new Map,gr=n=>n.since||(n.events.find(e=>e.category==="\uC218\uAC15\uBC18")?.day||n.created||"").slice(0,10),Vn=(n,e,t,r)=>n.attendance.find(i=>i.date===r&&i.lesson===t&&i.branch===e),ka=(n,e,t,r)=>n.attendance.find(i=>i.date===r&&i.branch===e&&i.lesson!==t&&["\uCD9C\uC11D","\uC9C0\uAC01","\uBCF4\uAC15"].includes(i.state)),Et=(n,e)=>[...ze.values()].filter(t=>t.branch===n&&t.status==="\uB4F1\uB85D"&&(e===void 0||t.classroom===e)),Sa=[];function Fe(n){return G(On.includes(n)&&(_e?.branch===n||_e?.branch==="\uBCF8\uBD80"),"\uB2F4\uB2F9 \uBD84\uC6D0\uC744 \uD655\uC778\uD558\uC138\uC694."),n}function $t(n){let e=ze.get(n);return G(e,"\uD559\uC0DD \uBA85\uB2E8\uC744 \uB2E4\uC2DC \uD655\uC778\uD574 \uC8FC\uC138\uC694."),Fe(e.branch),e}function ke(n,e,t){n.events.unshift({category:e,note:t,actor:_e.login,day:xn(),branch:n.branch})}function cT(){window.dispatchEvent(new Event("academy-changed"))}function mr(n){if(n.code==="permission-denied")sessionStorage.setItem("academy-issue","\uC811\uADFC \uAD8C\uD55C\uC774 \uBCC0\uACBD\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uB85C\uADF8\uC778\uD574 \uC8FC\uC138\uC694."),ks().then(()=>location.replace("./"));else{let e=document.querySelector("#notice,#feedback");e&&(e.textContent="\uB3D9\uAE30\uD654\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694. "+n.message)}}async function uT(n){await Te(de,async e=>{let t=(await e.get(n)).data();if(!t?.pending)return;let r=n.parent.parent.id,i=pe(r,"students",t.id),s=(await e.get(i)).data(),a=(await e.get(pe(r,"lessons",t.lesson))).data();G(s&&a?.room===t.room,"\uC785\uC2E4\xB7\uC81C\uCD9C \uB0B4\uC5ED\uC758 \uC218\uC5C5\uC744 \uD655\uC778\uD558\uC138\uC694: "+t.name);let c=t.date,u=Vn(s,r,t.classroom,c);if(!t.answers.length&&(!u||u.state==="\uACB0\uC11D"||!u.state)){let g={date:c,lesson:t.classroom,branch:r,state:"\uCD9C\uC11D",arrived:xn(t.arrived)},_=u?.state;u?(delete u.auto,delete u.reason,Object.assign(u,g)):s.attendance.unshift(g),ke(s,"\uCD9C\uC11D",c+" "+t.classroom+(a.link?" \xB7 \uAD50\uC2E4 \uC778\uC99D":" \xB7 \uAC1C\uC778 \uC785\uC2E4\uBC88\uD638")+(_?" \xB7 \uACB0\uC11D\uC5D0\uC11C \uBCC0\uACBD":""))}let h={pending:!1,answers:[]};if(t.answers.length){let g=a.bank&&JSON.parse(a.bank),_=Uf(t.questions,t.answers,g?{groups:g}:{key:a.key}),T=_.map(k=>k.word),A=Math.round(100*(t.questions.length-T.length)/t.questions.length);t.scores.push(A),g&&A<t.cutoff&&(h.questions=Rr(g,t.questions));let S=!!g||A>=t.cutoff;h.review=_.map(k=>({word:k.word,chosen:k.chosen,answer:S?k.answer:null}));let C=Object.fromEntries(_.filter(k=>k.answer).map(k=>[k.word,k.answer]));s.grades.unshift({kind:"\uB370\uC77C\uB9AC",subject:"\uC5B4\uD718",date:c,branch:r,lesson:t.lesson,title:t.classroom+" \uC5B4\uD718 \uB370\uC77C\uB9AC",attempt:t.scores.length,score:A,maximum:100,origin:"\uC790\uB3D9 \uCC44\uC810",submitted:xn(t.submitted),wrong:T,meanings:C}),ke(s,"\uB370\uC77C\uB9AC",c+" "+t.scores.length+"\uCC28 "+A+"\uC810")}e.set(i,s),e.update(n,{...h,scores:t.scores,canSubmit:!!t.questions.length&&(t.scores.at(-1)??-1)<t.cutoff})})}async function lT(n){return new Promise((e,t)=>{let r=!1,i=It(de,"academy",n,"students");Sa.push(Ot(i,{includeMetadataChanges:!0},a=>{if(!(a.metadata.fromCache||a.metadata.hasPendingWrites)){for(let[c,u]of ze)u.branch===n&&ze.delete(c);for(let c of a.docs)ze.set(c.id,c.data());r&&cT(),r=!0,e()}},a=>r?mr(a):t(a)));let s=Nn(It(de,"academy",n,"seats"),on("pending","==",!0));Sa.push(Ot(s,a=>{for(let c of a.docChanges())c.type!=="removed"&&uT(c.doc.ref).catch(mr)},mr))})}async function ks(){for(;Sa.length;)Sa.pop()();_e=null,ze.clear(),await au(Ss)}async function Qg({login:n,password:e}){await ks();try{await ou(Ss,n.trim().toLowerCase()+"@transfer-ops.invalid",e)}catch(t){throw Error(t.code==="auth/too-many-requests"?"\uC7A0\uC2DC \uD6C4 \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694.":"\uC544\uC774\uB514\uC640 \uC554\uD638\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.")}}async function Jg(){if(await Ss.authStateReady(),!Ss.currentUser)return{staff:null};try{_e=(await je(sn(de,"academyStaff",Ss.currentUser.uid))).data(),G(_e?.active,"\uB4F1\uB85D\uB41C \uACC4\uC815\uC744 \uD655\uC778\uD558\uC138\uC694.");let n=_e.branch==="\uBCF8\uBD80"?On:[Fe(_e.branch)];return await Promise.all(n.map(lT)),{staff:{login:_e.login,branch:_e.branch},branches:n,dailyBranches:[]}}catch{throw await ks(),Error("\uBD84\uC6D0 \uB4F1\uB85D\uACFC \uB124\uD2B8\uC6CC\uD06C \uC5F0\uACB0\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.")}}function Yg(n){return new URL("../daily/",location.href).href+"#"+_e.dailyKey+"&scope="+n}globalThis.DiaryExams=(()=>{let n=c=>c.replace(/\s/g,"").replace(/\(예정\)$/,"").replace("\uB300\uD559\uAD50","\uB300").replace("\uC5EC\uC790\uB300","\uC5EC\uB300").replace("\uD55C\uAD6D\uC678\uAD6D\uC5B4\uB300","\uD55C\uAD6D\uC678\uB300").replace("\uC11C\uC6B8\uACFC\uD559\uAE30\uC220\uB300","\uC11C\uC6B8\uACFC\uAE30\uB300").replace(/한양대(?:\(?에리카\)?|\(?ERICA\)?)/i,"\uD55C\uC591\uB300(ERICA)");function e(c,u){let h=n(c.school),g=n(u.name),_=h.split("(")[0],T=(h.match(/\((.+)\)/)?.[1]||c.campus).replace("\uCEA0\uD37C\uC2A4","").trim();if(_!==g.split("(")[0])return!1;let A=g.match(/\((.+)\)/)?.[1];return _==="\uD55C\uC591\uB300"?A===(/에리카|ERICA|안산/i.test(T)?"ERICA":"\uC11C\uC6B8"):_==="\uC0C1\uBA85\uB300"?!!T&&A===T:_==="\uD64D\uC775\uB300"&&T==="\uC138\uC885"&&u.tags.includes("\uD544\uAE30")&&u.detail.includes("\uC11C\uC6B8\uCEA0\uD37C\uC2A4")||_==="\uAC74\uAD6D\uB300"&&/글로컬|충주/.test(T)||_==="\uC5F0\uC138\uB300"&&/미래|원주/.test(T)?!1:!A||A===T||!T&&["\uC11C\uC6B8","\uC8FD\uC804"].includes(A)}let t=c=>Number(c.slice(0,2))*60+Number(c.slice(3)),r=c=>String(Math.floor(c/60)).padStart(2,"0")+":"+String(c%60).padStart(2,"0"),i=([c,u])=>r(c)+"\u2013"+r(u);function s(c,u){let h=n(c.name),g=u.department,_=c.detail,T=u.field;if(!c.tags.some(q=>["\uD544\uAE30","\uBA74\uC811","\uC2E4\uAE30"].includes(q)))return;if(!c.tags.includes("\uD544\uAE30")){if(/군위탁편입|군위탁 편입학|군위탁 면접 영상|북한이탈주민 전형만/.test(_)||/^(의학과|약학과|간호학과|체육학과|ICT디자인학부|음악학과|디자인학과|건축학부 건축학전공)( 면접|\n|$)/.test(_)&&!g.includes(_.split(/[\n ]/)[0].replace(/학[과부]$/,""))||h==="\uC138\uC885\uB300"&&_==="\uCCB4\uC721\uD559\uACFC"&&!g.includes("\uCCB4\uC721")||h==="\uC0BC\uC721\uB300"&&/^(미술|체육|음악)/.test(_)&&!g.includes(_.slice(0,2))||h==="\uD55C\uC131\uB300"&&/동양화·서양화·한국무용/.test(_)&&!/동양화|서양화|한국무용/.test(g)||h==="\uC911\uC559\uB300"&&/약학부·우선선발/.test(_)&&!g.includes("\uC57D\uD559")||h==="\uC544\uC8FC\uB300"&&/자동차특성화/.test(_)&&!/의학|간호|약학|기계/.test(g)||h==="\uC131\uADE0\uAD00\uB300"&&/학사 컴퓨터교육/.test(_)&&u.track==="\uD559\uC0AC"&&!g.includes("\uCEF4\uD4E8\uD130\uAD50\uC721")||h==="\uB355\uC131\uC5EC\uB300"&&/동·서양화/.test(_)&&!/동양화|서양화|미술/.test(g)||h==="\uACBD\uD76C\uB300"&&/의·약학/.test(_)&&!/의학|약학/.test(g)||h==="\uACBD\uD76C\uB300"&&/예술/.test(_)&&!/예술|음악|디자인|미술/.test(g))return;if(!_.startsWith("ICT\uB514\uC790\uC778\uD559\uBD80"))return null}if(h==="\uAC00\uD1A8\uB9AD\uB300"&&_.includes("\uC2E0\uD559\uACFC")&&/신학과 제외/.test(_)===g.includes("\uC2E0\uD559\uACFC")||h==="\uC138\uC885\uB300"&&_.includes("\uCC3D\uC758\uC18C\uD504\uD2B8")&&/창의소프트학부 제외/.test(_)===g.includes("\uCC3D\uC758\uC18C\uD504\uD2B8")||h==="\uB2E8\uAD6D\uB300(\uC8FD\uC804)"&&/^(인문|자연)/.test(_)&&["\uC778\uBB38","\uC790\uC5F0"].includes(T)&&!_.startsWith(T)&&!/체육교육/.test(g))return;if(/예정|미실시 가능/.test(c.name+_))return null;if(h==="\uC131\uADE0\uAD00\uB300"&&["\uC778\uBB38","\uC790\uC5F0"].includes(T)){let q=_.match(/인문\s*(\d\d:\d\d)\s*·\s*자연\s*(\d\d:\d\d)\s*·\s*각\s*(\d+)분/);if(q){let N=t(q[T==="\uC778\uBB38"?1:2]);return[N,N+Number(q[3])]}}let A=_.split(`
`).filter(q=>!/^.*(?:입실|서류|제출|출력|도착|공지)/.test(q.split(/\d\d:\d\d/)[0])&&!/도착 마감|제출 시작|수험표 출력/.test(q));if(h==="\uC11C\uAC15\uB300"&&A.some(q=>q.includes("\uD559\uC0AC")))A=A.filter(q=>q.includes(T)&&q.includes(u.track));else if(A.some(q=>q.startsWith("\uC778\uBB38"))&&A.some(q=>q.startsWith("\uC790\uC5F0"))){let q=h==="\uD55C\uC591\uB300(\uC11C\uC6B8)"&&/간호.*야/.test(g)?"\uC778\uBB38":T;A=A.filter(N=>N.startsWith(q))}let S=A.flatMap(q=>[...q.matchAll(/([01]\d:\d\d|2[0-3]:\d\d)\s*[~–-]\s*([01]\d:\d\d|2[0-3]:\d\d)/g)]);if(S.length!==1||/이내|선택|약학전공 제외/.test(_))return null;let[,C,k]=S[0];return t(C)<t(k)?[t(C),t(k)]:null}function a(c,u){let h=u.map(S=>{let[C,k,q,N,L]=S.split("|");return{school:C,campus:k,department:q,field:N,track:L}}),g=new Set,_=[],T=new Map,A=new Map;for(let S of c){let C=h.filter(L=>e(L,S));if(!C.length)continue;let k=[];for(let L of C){g.add(L);let D=s(S,L);D!==void 0&&k.push({range:D,row:L})}if(S.tags.some(L=>["\uD544\uAE30","\uC2E4\uAE30","\uBA74\uC811"].includes(L))&&!k.length&&S.tags.every(L=>["\uD544\uAE30","\uC2E4\uAE30","\uBA74\uC811"].includes(L)))continue;let N={...S,applications:C,tests:k};_.push(N),k.length&&(T.has(S.date)||T.set(S.date,[]),T.get(S.date).push(N))}for(let[S,C]of T){let k=0,q=new Set,N=new Set;for(let[L,D]of C.entries())for(let x of C.slice(L+1))if(D.name!==x.name){q.add(D.name),q.add(x.name);for(let v of D.tests)for(let p of x.tests){let d=v.range,f=p.range,y=2;if(d&&f){let w=Math.max(d[0],f[0]),b=Math.min(d[1],f[1]);y=w<b?3:1,y===3&&N.add(D.name+" \xB7 "+x.name+" "+i([w,b]))}k=Math.max(k,y);for(let w of[D,x])w.level=Math.max(w.level||0,y)}}k&&A.set(S,{level:k,names:[...q],overlaps:[...N]})}return{items:_,warnings:A,missing:h.filter(S=>!g.has(S)),rows:h}}return{plan:a,span:i}})();var ci="2027",Ca={directory:"diaryDirectory"+ci,shares:"diaryShares"+ci,views:"diaryViews"+ci},Xg=()=>new Date(ci+"-04-01T00:00:00Z");var Zg=new TextEncoder,hT=n=>Array.from(new Uint8Array(n),e=>e.toString(16).padStart(2,"0")).join(""),e_=async n=>hT(await crypto.subtle.digest("SHA-256",Zg.encode(n)));async function t_(n){let{choices:e,token:t,calendar:r}=n,{events:i,basis:s}=JSON.parse(r),{items:a,warnings:c,missing:u}=globalThis.DiaryExams.plan(i,e),h=a.map(({date:k,name:q,tags:N,detail:L,tests:D,level:x})=>({date:k,name:q,tags:N,detail:L,level:x,times:[...new Set(D.filter(v=>v.range).map(v=>globalThis.DiaryExams.span(v.range)))]})),g=Zg.encode(JSON.stringify({events:h,warnings:[...c],basis:s,missing:[...new Set(u.map(k=>k.school))]})),_=crypto.getRandomValues(new Uint8Array(12)),T=await crypto.subtle.importKey("raw",Uint8Array.from(t.match(/../g),k=>parseInt(k,16)),"AES-GCM",!1,["encrypt"]),A=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:_},T,g)),S=new Uint8Array(12+A.length);S.set(_),S.set(A,12);let C="";for(let k=0;k<S.length;k+=8192)C+=String.fromCharCode(...S.subarray(k,k+8192));return{body:btoa(C),until:Xg()}}var Da;function n_(){return G(_e,"\uBD84\uC6D0 \uB85C\uADF8\uC778 \uD6C4 \uC774\uC6A9\uD574 \uC8FC\uC138\uC694."),Da||(Da=Promise.all((_e.branch==="\uBCF8\uBD80"?["\uAC15\uB0A8","\uBD80\uD3C9","\uC2E0\uCD0C","\uB178\uC6D0","\uC678\uBD80\uC0DD","\uC2DC\uC5F0"]:[_e.branch,"\uC2DC\uC5F0"]).map(async n=>{let e=await je(sn(de,Ca.directory,n));return G(e.exists(),"\uC9C0\uC6D0 \uBA85\uB2E8\uC774 \uC544\uC9C1 \uC900\uBE44\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4."),Object.entries(e.data().members).map(([t,r])=>({id:t,...r,branch:n}))})).then(n=>n.flat().sort((e,t)=>e.name.localeCompare(t.name,"ko"))).catch(n=>{throw Da=null,n})),Da}var Mh=n=>Nn(It(de,"cycles",ci,"students",n,"applications"),on("confirmed","==",!0)),Lh=n=>[...new Set(n.docs.map(e=>{let t=e.data();return[t.school,t.campus,t.department,t.field,t.track].join("|")}))];function dT(n,e,t){return G(_e&&/^[a-f0-9]{64}$/.test(n),"\uD559\uC0DD\uC744 \uB2E4\uC2DC \uC120\uD0DD\uD574 \uC8FC\uC138\uC694."),Ot(Mh(n),{includeMetadataChanges:!0},r=>{!r.metadata.hasPendingWrites&&!r.metadata.fromCache&&e(Lh(r))},t)}async function fT(n,e){G(_e&&n.every(r=>/^[a-f0-9]{64}$/.test(r)),"\uD559\uC0DD\uC744 \uB2E4\uC2DC \uC120\uD0DD\uD574 \uC8FC\uC138\uC694.");let t={};for(let r=0;r<n.length;r+=10)await Promise.all(n.slice(r,r+10).map(async i=>{t[i]=Lh(await Gt(Mh(i)))})),e?.(Math.min(r+10,n.length),n.length);return t}async function pT(n,e,t){G((await n_()).some(s=>s.id===n),"\uB2F4\uB2F9 \uD559\uC0DD\uC744 \uD655\uC778\uD558\uC138\uC694.");let r=sn(de,Ca.shares,n),i=async s=>sn(de,Ca.views,await e_(s));return Te(de,async s=>{let a=(await s.get(r)).data();if(e==="revoke"){a&&(s.delete(await i(a.token)),s.delete(r));return}let c=Lh(await Gt(Mh(n)));G(c.length,"\uC9C0\uC6D0 \uD655\uC815 \uD6C4 \uBC1C\uAE09\uD558\uC138\uC694.");let u=a?.token||Ye(32),h={token:u,choices:c,calendar:JSON.stringify(t)};return s.set(r,h),s.set(await i(u),await t_(h)),new URL("../schedule/#"+u,location.href).href})}var Na={roster:n_,watch:dT,share:pT,choices:fT};var b_=sf(o_());var Bh=3e4,qh=12e4,Oa=new Map;function mT(n,e,t){let r=Oa.get(n);(!r||r.nonce!==e)&&Oa.set(n,{nonce:e,fresh:t,at:Date.now()})}var _r=n=>pe(n,"kiosk","config"),Mn=(n,e)=>pe(n,"kiosk",e),Fh=(n,e)=>pe(n,"kiosk","pair-"+e),li=n=>/^[0-9a-f]{32}$/.test(n||""),Uh=()=>({date:"",code:"",nonce:Ye(8),prev:"",prev2:""});function gT(n){let e;do e=String(1e5+parseInt(Ye(4),16)%9e5);while(e===n);return e}var ui=new Map;async function Ln(n,{fresh:e=!1}={}){Fe(n);let t=ui.get(n);if(!e&&t&&Date.now()-t.at<6e4)return t.value;let r;try{r=(await je(_r(n))).data()||{enabled:!1}}catch(i){if(i.code!=="permission-denied")throw i;r={enabled:!1,unavailable:!0}}return ui.set(n,{value:r,at:Date.now()}),r}async function c_(n){let e=await Ln(n);return e.unavailable?{enabled:!1,unavailable:!0}:{enabled:!!e.enabled}}async function u_(n,e){Fe(n),G(_e.branch===n,"\uC18C\uC18D \uBD84\uC6D0\uC5D0\uC11C \uC124\uC815\uD558\uC138\uC694.");let t=await Te(de,async r=>{let i=(await r.get(_r(n))).data()||{},s=li(i.tablet)?i.tablet:Ye(16);s!==i.tablet&&r.set(Mn(n,s),{...Uh(),rotated:kt()});let a={enabled:!!e,tablet:s,by:_e.login,at:Se.now()};return r.set(_r(n),a),a});return ui.set(n,{value:t,at:Date.now()}),{enabled:t.enabled}}async function l_(n){return(await Ln(n,{fresh:!0})).enabled?Te(de,async e=>{let t=(await e.get(_r(n))).data()||{};if(!t.enabled)return null;let r=!li(t.tablet),i=r?Ye(16):t.tablet,s=Mn(n,i),a=r?null:(await e.get(s)).data();if(a?.date===Re()&&a.code)return a.code;let c=gT(a?.code);return e.set(s,{date:Re(),code:c,nonce:Ye(8),prev:"",prev2:"",rotated:kt()}),r&&(e.set(_r(n),{...t,tablet:i}),ui.delete(n)),c}):null}async function h_(n,{renew:e=!1}={}){Fe(n),G(_e.branch===n,"\uC18C\uC18D \uBD84\uC6D0 \uACC4\uC815\uC73C\uB85C \uC5F0\uACB0\uD558\uC138\uC694.");let t=await Te(de,async i=>{let s=(await i.get(_r(n))).data();G(s?.enabled,"\uBA3C\uC800 \uC785\uAD6C \uD0DC\uBE14\uB9BF \uC0AC\uC6A9\uC744 \uCF1C\uC138\uC694.");let a=li(s.tablet),c=a?(await i.get(Mn(n,s.tablet))).data():null;if(a&&!e)return c||i.set(Mn(n,s.tablet),{...Uh(),rotated:kt()}),s.tablet;let u=Ye(16);return i.set(Mn(n,u),{...c||Uh(),rotated:kt()}),i.set(_r(n),{...s,tablet:u,by:_e.login,at:Se.now()}),c&&i.delete(Mn(n,s.tablet)),u});ui.delete(n);let r=Ye(16);return await zg(Fh(n,r),{tablet:t,created:kt()}),_T(n,r).catch(()=>{}),{token:r,ms:qh}}async function _T(n,e){let t=(await Gt(It(de,"academy",n,"kiosk"))).docs,r=Date.now()-6e5;await Promise.all(t.filter(i=>i.id.startsWith("pair-")&&i.id!=="pair-"+e&&(i.data().created?.toMillis?.()??0)<r).map(i=>Oh(i.ref)))}async function d_(n,e){G(On.includes(n)&&/^[0-9a-f]{32}$/.test(e||""),"\uC5F0\uACB0 QR\uC744 \uB2E4\uC2DC \uC2A4\uCE94\uD558\uC138\uC694.");let t;try{t=(await je(Fh(n,e))).data()}catch(r){throw r.code==="permission-denied"?Error("\uC5F0\uACB0 QR \uC2DC\uAC04\uC774 \uC9C0\uB0AC\uAC70\uB098 \uC774\uBBF8 \uC0AC\uC6A9\uD55C QR\uC785\uB2C8\uB2E4. \uAD50\uC9C1\uC6D0 \uD654\uBA74\uC5D0\uC11C \uC0C8 \uC5F0\uACB0 QR\uC744 \uB744\uC6CC \uB2E4\uC2DC \uC2A4\uCE94\uD558\uC138\uC694."):r}return G(li(t?.tablet),"\uC5F0\uACB0 QR\uC744 \uB2E4\uC2DC \uC2A4\uCE94\uD558\uC138\uC694."),await Oh(Fh(n,e)).catch(()=>{}),t.tablet}function f_(n,e,t=mr,r=null){r||G(_e&&(_e.branch===n||_e.branch==="\uBCF8\uBD80"),"\uB2F4\uB2F9 \uBD84\uC6D0\uC744 \uD655\uC778\uD558\uC138\uC694.");let i=null,s="",a,c="",u=!1,h=()=>{let A=Re(),S=a===null?{date:A,missing:!0}:a?.date===A&&a.code?{date:A,code:a.code,nonce:a.nonce}:{date:A},C=[S.date,S.code,S.nonce,S.missing].join("|");C!==c&&(c=C,e(S))},g=A=>{if(u||A===s)return;i?.(),s=A,a=void 0;let S=!0;i=Ot(Mn(n,A),{includeMetadataChanges:!0},C=>{C.metadata.fromCache||(a=C.data()||null,a?.nonce&&mT(n,a.nonce,!S),S=!1,h(),!a&&!r&&(ui.delete(n),_()))},C=>{i=null,s="",t(C)})},_=async()=>{if(r)return g(r);try{let A=await Ln(n);li(A.tablet)&&g(A.tablet)}catch(A){t(A)}};_();let T=setInterval(()=>{h(),r||_()},6e4);return()=>{u=!0,i?.(),clearInterval(T)}}var xa=new Map;async function p_(n,e=null){let t=n+"|"+(e||""),r=xa.get(t);if(r&&Date.now()-r.at<2e4)return;let i={at:Date.now()};xa.set(t,i);try{if(e)return void await a_(n,e);Fe(n);for(let s of[!1,!0]){let a=(await Ln(n,{fresh:s})).tablet;if(!li(a)||await a_(n,a)!=="missing")return}}finally{xa.get(t)===i&&xa.delete(t)}}async function a_(n,e){let t=Mn(n,e),r=null,i=!1;try{await Te(de,async s=>{r=null,i=!1;let a=(await s.get(t)).data();if(!a){i=!0;return}if(a.date!==Re())return;let c=Oa.get(n);c&&c.fresh&&c.nonce===a.nonce&&Date.now()-c.at<Bh-5e3||(r=Ye(8),s.update(t,{nonce:r,prev:a.nonce,prev2:a.prev||"",rotated:kt()}))})}catch(s){if(s.code!=="permission-denied")throw s;return await je(t),"raced"}return r&&Oa.set(n,{nonce:r,fresh:!0,at:Date.now()}),i?"missing":r?"rotated":"skipped"}var wT=14,jh=async(n,e,t)=>pe(n,"lessons",await ot(e+"|"+t)),hi=(n,e)=>e.kiosk?{...e,link:Pa(n)}:e,an=n=>!!(n?.bank||n?.key?.length);async function m_(n,e,t){for(let r=0;r<n.length;r+=e)await t(n.slice(r,r+e))}var Cs=null;async function zh(n){let e=pe(Fe(n),"plans","clock"),t=()=>Ra(new Date(Cs.ms+performance.now()-Cs.at));return Cs&&performance.now()-Cs.at<6e5&&t()===Re()||(await Te(de,async r=>{r.set(e,{at:kt()})}),Cs={ms:(await je(e)).data().at.toMillis(),at:performance.now()}),t()}async function Gh(n){let e=await zh(n);G(e===Re(),"\uC774 PC\uC758 \uB0A0\uC9DC("+Re()+")\uAC00 \uC2E4\uC81C \uB0A0\uC9DC("+e+")\uC640 \uB2E4\uB985\uB2C8\uB2E4. PC \uC2DC\uACC4\uB97C \uB9DE\uCD98 \uB4A4 \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694.")}var IT=["questions","scores","arrived","submitted","review"],vT=n=>Object.fromEntries(IT.filter(e=>n[e]!==void 0).map(e=>[e,n[e]]));function $h(n,e,t,{mine:r,old:i,groups:s=[],previous:a=[]}={}){let c=r?.id===n.id?r:null,u={...i?.kept||{},...c?.kept||{}};c&&c.lesson!==t&&(u[c.lesson]=vT(c));let h=c?.lesson===t?c:u[t]||i||null;delete u[t];let g=h?.scores||[],_=e.key?.length?e.questions:h?.questions?.length?h.questions:Rr(s,a);return{id:n.id,name:n.name,room:e.room,classroom:e.classroom,date:e.date,lesson:t,cutoff:e.cutoff,link:e.link||"",questions:_,scores:g,arrived:h?.arrived||null,submitted:h?.submitted||null,pending:!1,answers:[],...h?.review?{review:h.review}:{},...Object.keys(u).length?{kept:u}:{},canSubmit:!!_.length&&(g.at(-1)??-1)<e.cutoff}}var Va=(n,e)=>!!n&&n.id!==e.id&&!!n.room,Ma=n=>n+" \uD559\uC0DD\uC758 \uC785\uC2E4\xB7\uB2F5\uC548\uC744 \uCC98\uB9AC\uD558\uB294 \uC911\uC785\uB2C8\uB2E4. \uC7A0\uC2DC \uB4A4 \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694.";async function Ds(n,e){let t=new Map;for(let i of e){let s=i.branch+"|"+i.classroom;i.classroom&&!t.has(s)&&t.set(s,{ref:await jh(i.branch,i.classroom,Re())})}await Promise.all([...t.values()].map(async i=>{i.data=(await n.get(i.ref)).data()}));let r=(await Promise.all(e.map(async i=>{let s=t.get(i.branch+"|"+i.classroom);if(!s?.data)return null;let a=s.data.seatIds?s.data.seatIds[i.id]:await Ct(hi(i.branch,s.data),i.pin);if(!a)return null;let c=pe(i.branch,"seats",a),u=(await n.get(c)).data();return!u||u.id!==i.id||u.lesson!==s.ref.id?null:(G(!u.pending,Ma(i.name)),s.data.opened?{l:s,ref:c,id:i.id}:null)}))).filter(Boolean);return()=>{for(let{l:i,ref:s,id:a}of r)n.update(s,{room:"",canSubmit:!1}),i.data.seatIds&&n.update(i.ref,{["seatIds."+a]:Aa(),byName:Wg(a)})}}async function La(n,e,t=[]){Fe(n);let r=new Map([...ze].concat(t.map(a=>[a.id,a]))),i=a=>a?.branch===n&&a.status==="\uB4F1\uB85D",s=await jh(n,e,Re());return Te(de,async a=>{let c=(await a.get(s)).data();if(!c?.opened||!c.seatIds)return{added:[],changed:[]};let u=hi(n,c),h=async p=>(await a.get(pe(n,"seats",p))).data(),g=p=>{let d=[...p.values()].filter(i),f=d.filter(y=>y.classroom===e);return{students:f,creds:Ps(f,d,c.kiosk)}},_=g(r),T=(await Promise.all(_.students.map(async p=>c.seatIds[p.id]===await Ct(u,_.creds.get(p.id))?null:p.id))).filter(Boolean);if(!T.length)return{added:[],changed:[]};let A=new Map(r);for(let p of await Promise.all(T.map(d=>a.get(pe(n,"students",d)))))A.set(p.id,p.data());let{students:S,creds:C}=g(A),k=(await Promise.all(S.filter(p=>T.includes(p.id)).map(async p=>{let d=c.seatIds[p.id],f=d&&await h(d),y=f?.id===p.id&&f.lesson===s.id?f:null;if(y?.arrived||y?.pending)return{p,keep:d,old:y};let w=C.get(p.id),b=await Ct(u,w);if(d===b)return null;let E=await h(b);if(Va(E,p)&&w!==p.pin){if(w=p.pin,b=await Ct(u,w),d===b)return null;E=await h(b)}return G(!Va(E,p),p.name+" \uD559\uC0DD\uC758 \uC624\uB298 \uC790\uB9AC\uB97C \uB9CC\uB4E4\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uCD9C\uC11D\uBD80\uC5D0\uC11C \uC218\uC5C5\uC744 \uB9C8\uAC10\uD558\uACE0 \uB2E4\uC2DC \uC5EC\uC138\uC694."),G(!(E?.id===p.id&&E.pending),Ma(p.name)),{p,have:d,want:b,old:y,mine:E,byName:w.startsWith("n:")}}))).filter(Boolean),q={},N=[],L=[],D=c.bank?JSON.parse(c.bank):[],x=new Set(c.byName||[]),v=[];for(let{p,keep:d,have:f,want:y,old:w,mine:b,byName:E}of k){if(d){w.name!==p.name&&a.update(pe(n,"seats",d),{name:p.name});continue}let $=$h(p,c,s.id,{mine:b,old:w,groups:D,previous:v});v=$.questions,a.set(pe(n,"seats",y),$),w&&a.update(pe(n,"seats",f),{room:"",canSubmit:!1}),q["seatIds."+p.id]=y,(f?L:N).push(p.name),E?x.add(p.id):x.delete(p.id)}return Object.keys(q).length&&a.update(s,{...q,byName:[...x]}),{added:N,changed:L}})}async function yr(n,e,t=[]){let r={added:[],changed:[],failed:[]};for(let i of new Set(e))if(i)try{let s=await La(n,i,t);r.added.push(...s.added),r.changed.push(...s.changed)}catch(s){r.failed.push(i+" \xB7 "+s.message)}return r}async function Kh(n,e){let t=await jh(n,e,Re()),r=Nn(It(de,"academy",n,"students"),on("classroom","==",e),on("status","==","\uB4F1\uB85D"));for(let i=0;i<8;i++){await La(n,e);let[s,a]=await Promise.all([Kg(r),je(t)]),c=Object.keys(a.data()?.seatIds||{}).length;if(s.data().count<=c)return;await new Promise(u=>setTimeout(u,250))}}var ET=(n,e,t,r)=>n.classroom===e?gr(n)<t||!r&&gr(n)===t:n.was?.classroom===e&&n.was.since<t&&t<n.was.on;function g_(n,e,{classroom:t,date:r},i){let s=pe(n,"students",e);return Te(de,async a=>{let c=(await a.get(s)).data();if(c?.status!=="\uB4F1\uB85D"||!ET(c,t,r,i)||ka(c,n,t,r))return null;let u=Vn(c,n,t,r);return(i?u:u?.state)?null:(u?u.state="\uACB0\uC11D":c.attendance.unshift({date:r,lesson:t,branch:n,state:"\uACB0\uC11D",...i?{auto:!0}:{}}),ke(c,"\uACB0\uC11D",r+" "+t+(i?" \xB7 \uBBF8\uC785\uC2E4 \uC790\uB3D9 \uAE30\uB85D":" \xB7 \uCD9C\uACB0 \uC5C6\uB294 \uD559\uC0DD \uC77C\uAD04 \uAE30\uB85D")),a.set(s,c),c)}).then(a=>a?(ze.set(a.id,a),a.name):null)}async function __(n,e){let t=pe(n,"lessons",e),r=(await je(t)).data(),i=Object.keys(r?.seatIds||{}),s={absent:[],waiting:0};if(!r||r.opened)return s;if(i.length){let a=new Map((await Gt(Nn(It(de,"academy",n,"seats"),on("lesson","==",e)))).docs.map(h=>[h.id,h.data()])),c=i.filter(h=>a.get(r.seatIds[h])?.arrived),u=i.filter(h=>!c.includes(h));c.length&&u.length&&(an(r)||c.length>=3&&c.length*2>=i.length?await m_(u,5,async h=>{s.absent.push(...(await Promise.all(h.map(g=>g_(n,g,r,!0)))).filter(Boolean))}):s.waiting=u.length)}return r.tally&&await Te(de,async a=>{let c=(await a.get(t)).data();c?.room===r.room&&!c.opened&&a.update(t,{tally:!1})}),s}async function y_(n,e,t){return __(Fe(n),await ot(e+"|"+t))}async function w_(n){await Gh(Fe(n));let e=It(de,"academy",n,"lessons"),t=new Map;for(let s of["opened","tally"])for(let a of(await Gt(Nn(e,on(s,"==",!0)))).docs)a.data().date<Re()&&t.set(a.id,a);let r=Ra(new Date(Date.now()-wT*864e5)),i=[];for(let s of[...t.values()].sort((a,c)=>a.data().date.localeCompare(c.data().date))){let{date:a,classroom:c,room:u}=s.data();await Te(de,async g=>{let _=(await g.get(s.ref)).data();_?.opened&&_.room===u?g.update(s.ref,{opened:!1,tally:!!_.seatIds&&a>=r}):_?.tally&&a<r&&g.update(s.ref,{tally:!1})});let h=a>=r?await __(n,s.id):{absent:[]};h.absent.length&&i.push({date:a,classroom:c,names:h.absent})}return i}async function I_({branch:n,classroom:e,date:t}){Fe(n),G(e&&/^20\d\d-\d\d-\d\d$/.test(t)&&t<=Re(),"\uC218\uAC15\uBC18\uACFC \uB0A0\uC9DC\uB97C \uD655\uC778\uD558\uC138\uC694.");let r=[];return await m_(Et(n,e),5,async i=>{r.push(...(await Promise.all(i.map(s=>Vn(s,n,e,t)?.state?null:g_(n,s.id,{date:t,classroom:e},!1)))).filter(Boolean))}),{absent:r,waiting:0}}var cn="",v_=null,Wh=null,di=null,Ns=null,Hh=null,Qh=[];function A_(n){let e=(0,b_.default)(0,"M");return e.addData(n),e.make(),e.createDataURL(5,20)}var Yh=n=>n.book+" \xB7 "+n.unit+" "+n.start+"~"+n.end;async function E_(n,e,t,r){let i=!!r,s=i?!!r.kiosk:(await Ln(n)).enabled,a=Ps(e,t,s),c=i&&Array.isArray(r.byName)?new Set(r.byName):null;return u=>{let h=!!a.get(u.id)?.startsWith("n:"),g=Rs(u.tail);return{entry:(c?c.has(u.id):h)?"name":"pin",tail:g,dup:g&&!h}}}function TT(n){let e;do e=String(1e5+parseInt(Ye(4),16)%9e5);while(e===n);return e}function Jh(n,e){G(n?.format==="eduwill.daily.v1"&&n.groups.includes(e)&&Array.isArray(n.tests),"\uB370\uC77C\uB9AC \uCD9C\uC81C \uD30C\uC77C\uC744 \uD655\uC778\uD558\uC138\uC694.");let t=n.tests.filter(r=>r.group===e);return G(t.length&&t.every(r=>r.day>=n.first&&r.day<=n.last&&r.words.length>0&&r.words.length<=30&&r.words.every(i=>i.length===2&&i.every(s=>typeof s=="string"&&s.trim()))),"\uC2DC\uD5D8\uC9C0\uC758 \uBC18\uACFC \uBB38\uD56D\uC744 \uD655\uC778\uD558\uC138\uC694."),t}function bT(n,e){if(cn===n.path)return Wh.promise;v_?.(),Wh?.resolve(),cn=n.path,Qh=[],Ns=null,di=null,Hh=null;let t=[],r=Wh={},i=2;return r.promise=new Promise((s,a)=>{r.resolve=s;let c=(u,h)=>{let g=!1;t.push(Ot(u,{includeMetadataChanges:!0},_=>{_.metadata.fromCache||_.metadata.hasPendingWrites||cn!==n.path||(h(_.data()),g?window.dispatchEvent(new Event("academy-changed")):(g=!0,--i||s()))},_=>{g?mr(_):(cn===n.path&&(cn=""),a(_))}))};c(n,u=>di=u),c(e,u=>Ns=u?JSON.parse(u.tests):null)}),v_=()=>t.forEach(s=>s()),r.promise}var T_=new Map;function AT(n,e,t){Date.now()-(T_.get(t)||0)<1e4||(T_.set(t,Date.now()),setTimeout(()=>La(n,e).catch(()=>{}),3e3))}var Fa=async(n,e,t)=>pe(n,"lessons",await ot(e+"|"+t)),S_=async(n,e)=>(await ot("class-v2|"+n+"|"+e)).slice(0,40),R_=n=>G(Number.isInteger(n)&&n>=1&&n<=100,"\uD1B5\uACFC \uAE30\uC900\uC744 \uD655\uC778\uD558\uC138\uC694."),Ua="\uB2E4\uB978 PC\uC5D0\uC11C \uC218\uC5C5 \uC0C1\uD0DC\uAC00 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4.";async function P_({branch:n,classroom:e,date:t,sections:r,fixed:i,batch:s,cutoff:a}){await Gh(n);let c=await Fa(n,e,t),u=Ye(20),h=(await je(c)).data();G(Et(n,e).length,"\uB4F1\uB85D\uC0DD\uACFC \uC218\uC5C5\uC744 \uD655\uC778\uD558\uC138\uC694.");let g=await l_(n),_=await S_(n,e),T=an(h)?[]:await Dc(r,i?null:s,_e.dailyKey);await Te(de,async A=>{let S=(await A.get(c)).data();if(S?.room===u&&S.opened)return;G(!S?.opened,Ua);let C={opened:!0,tally:!0,until:Se.fromMillis(new Date(t+"T00:00:00+09:00").getTime()+864e5),classroom:e,date:t,room:u,cutoff:an(S)?S.cutoff:a,ranges:an(S)?S.ranges:r.map(Yh),link:_,code:g||TT(S?.code)};R_(C.cutoff),g&&(C.kiosk=!0),S?.key?.length?Object.assign(C,{questions:S.questions,key:S.key}):(S?.bank||T.length)&&(C.bank=S?.bank||JSON.stringify(T));let k=Et(n,e),q=hi(n,C),N=Ps(k,Et(n),C.kiosk),L=async f=>(await A.get(pe(n,"seats",f))).data(),D=(await Promise.all(k.map(async f=>{let y=N.get(f.id),w=await Ct(q,y),b=S&&(S.seatIds?S.seatIds[f.id]:await Ct(hi(n,S),f.pin)),E=b?await L(b):null,$=b===w?E:C.kiosk?await L(w):null;if(Va($,f)&&y!==f.pin&&(y=f.pin,w=await Ct(q,y),$=await L(w)),G(!E?.pending&&!($?.id===f.id&&$.pending),Ma(f.name)),$?.id===f.id&&$.lesson!==c.id){let K=(await A.get(pe(n,"students",f.id))).data();if(K?.status!=="\uB4F1\uB85D"||K.classroom!==e)return null}return{p:f,cred:y,want:w,mine:$,old:E?.lesson===c.id?E:null}}))).filter(Boolean);G(D.length,"\uB4F1\uB85D\uC0DD\uACFC \uC218\uC5C5\uC744 \uD655\uC778\uD558\uC138\uC694.");let x=C.bank?JSON.parse(C.bank):[],v={},p=[],d=[];for(let{p:f,cred:y,want:w,mine:b,old:E}of D){let $=$h(f,C,c.id,{mine:b,old:E,groups:x,previous:d});d=$.questions,v[f.id]=w,y.startsWith("n:")&&p.push(f.id),A.set(pe(n,"seats",w),$)}A.set(c,{...C,seatIds:v,byName:p})}),await Kh(n,e).catch(()=>{})}async function ST({branch:n,classroom:e,date:t,room:r,sections:i,fixed:s,batch:a,cutoff:c}){R_(c);let u=await Fa(n,e,t),h=await Dc(i,s?null:a,_e.dailyKey),g=JSON.stringify(h);G(h.length,"\uC2DC\uD5D8\uC9C0 \uC5F0\uACB0 \uC0C1\uD0DC\uB97C \uD655\uC778\uD558\uC138\uC694."),await Te(de,async _=>{let T=(await _.get(u)).data();if(T?.room===r&&T.opened&&T.bank===g&&T.cutoff===c)return;G(T?.opened&&T.room===r&&!an(T),Ua);let A=T.seatIds||Object.fromEntries(await Promise.all(Et(n,e).map(async k=>[k.id,await Ct(hi(n,T),k.pin)]))),S=await Promise.all(Object.entries(A).map(async([k,q])=>{let N=pe(n,"seats",q);return{id:k,at:N,seat:(await _.get(N)).data()}})),C=[];for(let{id:k,at:q,seat:N}of S){if(N?.id!==k||N.lesson!==u.id)continue;let L=Rr(h,C);C=L,_.update(q,{questions:L,cutoff:c,canSubmit:!!L.length&&(N.scores.at(-1)??-1)<c})}_.update(u,{bank:g,cutoff:c,ranges:i.map(Yh),...T.seatIds?{}:{seatIds:A,byName:[]}})}),await Kh(n,e).catch(()=>{})}async function RT({branch:n,classroom:e,date:t,room:r}){let i=await Fa(n,e,t);await Te(de,async s=>{let a=(await s.get(i)).data();a?.room===r&&!a.opened||(G(a?.opened&&a.room===r,Ua),s.update(i,{opened:!1,tally:!!a.seatIds}))})}async function k_({branch:n,classroom:e,plan:t,batch:r}){Fe(n);let i=Re(),s=await Fa(n,e,i),a=async()=>{let g=(await je(s)).data();return g?{skipped:!0,manual:!!g.opened&&!g.kiosk}:null},c=await a();if(c)return c;let u=(await je(pe(n,"plans",s.id))).data(),h=[];try{t?.branch===n&&(h=Jh(t,e).filter(g=>g.day===i))}catch{}try{await P_({branch:n,classroom:e,date:i,sections:u?JSON.parse(u.tests):h,fixed:!!u,batch:r,cutoff:80})}catch(g){let _=g.message===Ua&&await a();if(_)return _;throw g}return{opened:!0}}async function Xh(n,e){let{classroom:t,date:r}=e,i=Fe(e.branch),s=Et(i);if(n==="rooms")return[...new Set(s.map(S=>S.classroom))].sort();let a=s.filter(S=>S.classroom===t);G(t&&r,"\uC218\uAC15\uBC18\uACFC \uB0A0\uC9DC\uB97C \uC120\uD0DD\uD558\uC138\uC694.");let c=await ot(t+"|"+r),u=pe(i,"lessons",c),h=pe(i,"plans",c);if(n==="sync"){G(e.group===t&&e.plan.branch===i,"\uBD84\uC6D0\uACFC \uBC18\uC774 \uC77C\uCE58\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.");let S=Jh(e.plan,t);return cn!==u.path?{state:"current"}:(Qh=S.filter(C=>C.day===r),Hh=e.batch,{state:Ns?"manual":"linked"})}if(n==="plan"){let S=Jh(e.plan,e.group),C=[...new Set(S.map(q=>q.day))];G(C.length<=200,"\uD55C \uB2EC \uBD84\uB7C9\uC529 \uC5F0\uACB0\uD558\uC138\uC694.");let k=await Promise.all(C.map(async q=>[pe(i,"plans",await ot(t+"|"+q)),q]));return Te(de,async q=>{for(let[N,L]of k)q.set(N,{tests:JSON.stringify(S.filter(D=>D.day===L))})})}if(G(n==="board"||r===Re(),"\uC624\uB298 \uC218\uC5C5\uC5D0\uC11C \uC9C4\uD589\uD558\uC138\uC694."),n==="pin"){let S=$t(e.student);G(a.includes(S),"\uBC18\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.");let C=(await E_(i,a,s,cn===u.path&&di?.opened?di:null))(S);return{pin:S.pin,tail:S.tail||"",...C}}n==="board"&&await bT(u,h),G(cn===u.path,"\uC120\uD0DD\uD55C \uBC18\uC744 \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694.");let g=di,_=Ns||Qh,T={branch:i,classroom:t,date:r,sections:_,fixed:!!Ns,batch:Hh,cutoff:e.cutoff,room:g?.room};if(n==="board"){let S=await S_(i,t),C=!!g?.opened&&Re()===r,k=new URL("student.html",location.href),q=C&&!g.link;k.search=new URLSearchParams(q?{branch:i,room:g.room}:{branch:i,room:S,v:"2"}),C&&g.seatIds&&a.some(D=>!g.seatIds[D.id])&&AT(i,t,u.path);let N=await E_(i,a,s,C?g:null);return{people:a.map(D=>{let x=Vn(D,i,t,r),v=D.grades.filter(d=>d.date===r&&d.kind==="\uB370\uC77C\uB9AC"&&d.subject==="\uC5B4\uD718"&&(d.lesson?d.lesson===c:d.branch===i)).sort((d,f)=>d.attempt-f.attempt).map(d=>100*d.score/d.maximum),p=v.length?v.at(-1)>=(g?.cutoff??80)?"\uD1B5\uACFC":"\uC7AC\uC2DC\uD5D8":an(g)?"\uBBF8\uC751\uC2DC":"\uC2DC\uD5D8 \uC804";return{id:D.id,name:D.name,attendance:x?.state,reason:x?.reason||"",arrived:x?.arrived||"",auto:!!x?.auto,since:gr(D),elsewhere:ka(D,i,t,r)?.lesson||"",state:p,scores:v.map(d=>Math.round(d*10)/10),...N(D)}}),opened:C,today:Re(),entry:k.href,code:C?g.code:null,legacy:q,kiosk:C&&!!g.kiosk,started:!!g&&g.date===r,published:an(g),ranges:an(g)?g.ranges:_.map(Yh),cutoff:g?.cutoff}}n==="open"?await P_(T):(G(["publish","close"].includes(n),"\uC694\uCCAD\uC744 \uD655\uC778\uD558\uC138\uC694."),G(T.room,"\uBA3C\uC800 \uCD9C\uC11D\uC744 \uC5F4\uC5B4 \uC8FC\uC138\uC694."),await(n==="publish"?ST:RT)(T));let A=(await je(u)).data();cn===u.path&&(di=A)}var xs=new URLSearchParams(location.search),wr=xs.get("room"),Ba=xs.get("branch"),fi,Zh=!1;function ed(n){let e=n.scores.length+1,t=sessionStorage.getItem("attempt:"+wr)===n.room+":"+e;return{id:n.id,name:n.name,day:n.date,classLabel:Ba+" "+n.classroom,title:n.questions.length?"\uC5B4\uD718 \uB370\uC77C\uB9AC":"",room:n.link||wr,opened:!0,count:n.questions.length,arrived:xn(n.arrived),submitted:n.submitted?xn(n.submitted):null,scores:n.scores,cutoff:n.cutoff,pending:n.pending,review:n.pending?[]:n.review||[],attempt:t&&n.canSubmit&&!n.pending?{id:e,number:e,questions:n.questions}:null}}function PT(n){fi?.(),fi=Ot(n,{includeMetadataChanges:!0},e=>{if(!(e.metadata.fromCache||e.metadata.hasPendingWrites||Zh)){if(!e.data()?.arrived){fi?.(),fi=null,window.dispatchEvent(new CustomEvent("academy-closed",{detail:C_}));return}window.dispatchEvent(new CustomEvent("academy-student",{detail:ed(e.data())}))}},()=>{fi=null,window.dispatchEvent(new Event("academy-closed"))})}var C_="\uC218\uC5C5 \uBC18\uC774 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4. \uC0C8 \uBC18 \uC218\uC5C5\uC5D0 \uB4E4\uC5B4\uAC00\uB824\uBA74 \uC785\uAD6C QR\uC744 \uB2E4\uC2DC \uC2A4\uCE94\uD558\uAC70\uB098 \uC0C8 \uBC18 \uB9C1\uD06C\uB85C \uC785\uC2E4\uD558\uC138\uC694.";function kT(n,e){return(String(n?.pin||"").startsWith("n:")?"\uC774\uB984\xB7\uC804\uD654\uBC88\uD638 \uB4B7 4\uC790\uB9AC\uB85C \uC624\uB298 \uC218\uC5C5\uC744 \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uD655\uC778\uD558\uACE0, \uB9DE\uAC8C \uC785\uB825\uD588\uB2E4\uBA74 \uC120\uC0DD\uB2D8\uAED8 \uB9D0\uC500\uD574 \uC8FC\uC138\uC694(\uB4B7\uC790\uB9AC \uBBF8\uB4F1\uB85D\xB7\uBC88\uD638 \uBCC0\uACBD \uB4F1).":"\uC785\uC2E4\uBC88\uD638\uC640 \uAD50\uC2E4 \uC778\uC99D\uBC88\uD638\uB97C \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694.")+(e?" \uC624\uB298 \uBC18\uBCC4 QR\uB85C \uCD9C\uC11D\uC744 \uC5F0 \uBC18\uC774\uBA74 \uAD50\uC2E4 \uD654\uBA74\uC758 QR\uC744 \uC2A4\uCE94\uD558\uC138\uC694.":xs.get("v")==="2"?" \uC785\uAD6C \uD0DC\uBE14\uB9BF\uC744 \uC4F0\uB294 \uBD84\uC6D0\uC740 \uD0DC\uBE14\uB9BF QR\uC744 \uC2A4\uCE94\uD558\uC138\uC694.":"")}async function D_(n,e,t){let r=n==="join",i=r&&xs.get("v")==="2"&&/^[0-9a-f]{16}$/.test(e?.nonce||"");if(G(On.includes(Ba)&&(i||/^[0-9a-f]{40}$/.test(wr)),"\uC120\uC0DD\uB2D8\uC774 \uC5F0 \uC624\uB298 \uC785\uC2E4 QR\uC744 \uD655\uC778\uD558\uC138\uC694."),r){let a=xs.get("v")==="2";a&&G(/^\d{6}$/.test(e.code),"\uAD50\uC2E4\uC5D0 \uD45C\uC2DC\uB41C \uC778\uC99D\uBC88\uD638 6\uC790\uB9AC\uB97C \uC785\uB825\uD558\uC138\uC694.");let c=i?{link:Pa(Ba),date:Re(),code:e.code}:a?{link:wr,date:Re(),code:e.code}:{room:wr};t=await Ct(c,e.pin.trim().toLowerCase()),sessionStorage.removeItem("attempt:"+wr)}G(/^[a-f0-9]{64}$/.test(t),"\uB2E4\uC2DC \uC785\uC2E4\uD558\uC138\uC694.");let s=pe(Ba,"seats",t);Zh=!0;try{let a=null;(r||n==="student/submit")&&await Te(de,async u=>{let h=await u.get(s).then(g=>g.data(),g=>{if(g.code==="permission-denied")return null;throw g});if(!h)throw Error(r?kT(e,i):"\uC624\uB298 \uC785\uC2E4\xB7\uC751\uC2DC\uAC00 \uB9C8\uAC10\uB418\uC5C8\uC2B5\uB2C8\uB2E4.");if(r){h.arrived||u.update(s,{arrived:kt(),pending:!0,.../^[0-9a-f]{16}$/.test(e.nonce||"")?{nonce:e.nonce}:{}}),a=h.arrived?h:{...h,arrived:Se.now(),pending:!0};return}G(!h.pending&&h.canSubmit&&e.attemptId===h.scores.length+1,"\uC774\uBBF8 \uCC98\uB9AC\uD55C \uB2F5\uC548\uC785\uB2C8\uB2E4."),u.update(s,{answers:e.answers,pending:!0,submitted:kt()}),a={...h,answers:e.answers,pending:!0,submitted:Se.now()}});let c=a||(await je(s)).data();return G(c?.arrived,C_),n==="student/start"&&(G(!c.pending&&c.canSubmit,"\uC751\uC2DC \uC0C1\uD0DC\uB97C \uD655\uC778\uD558\uC138\uC694."),sessionStorage.setItem("attempt:"+wr,c.room+":"+(c.scores.length+1))),(!fi||r)&&PT(s),r?{token:t,state:ed(c)}:ed(c)}catch(a){throw a.code==="permission-denied"?Error(r&&e.nonce?"QR \uC720\uD6A8 \uC2DC\uAC04\uC774 \uC9C0\uB0AC\uC2B5\uB2C8\uB2E4. \uC785\uAD6C \uD0DC\uBE14\uB9BF\uC758 QR\uC744 \uD55C \uBC88 \uB354 \uC2A4\uCE94\uD558\uBA74 \uBC29\uAE08 \uC785\uB825\uD55C \uB0B4\uC6A9\uC73C\uB85C \uBC14\uB85C \uC785\uC2E4\uB429\uB2C8\uB2E4.":"\uC785\uC2E4\uBC88\uD638\uB098 \uAD50\uC2E4 \uC778\uC99D\uBC88\uD638\uAC00 \uB2E4\uB974\uAC70\uB098 \uC218\uC5C5\uC774 \uB9C8\uAC10\uB418\uC5C8\uC2B5\uB2C8\uB2E4."):a}finally{Zh=!1}}var q_=sf(N_());var CT=n=>{let e=n&&ze.get(n);return e?new TextEncoder().encode(JSON.stringify(e)).length:0};async function Os(n,e,t=r=>r){let r=[],i=0;for(let s of n){let a=CT(t(s));r.length&&(r.length===10||i+a>3e6)&&(await e(r),r=[],i=0),r.push(s),i+=a}r.length&&await e(r)}var sd=["\uD734\uC6D0","\uD1F4\uC6D0"],un=n=>String(n??"").trim().normalize("NFC");function qa(n){let e=String(n||"").replace(/\D/g,"");return G(!e||e.length>=4,"\uC804\uD654\uBC88\uD638 \uB4B7 4\uC790\uB9AC\uB97C \uD655\uC778\uD558\uC138\uC694."),e.slice(-4)}var O_=n=>n.replace(/\D/g,"").length;function ja(n){let e=un(n);return G(e&&e.length<=50,"\uC774\uB984\uC744 50\uC790 \uC774\uB0B4\uB85C \uC785\uB825\uD558\uC138\uC694."),G(O_(e)<4,"\uC774\uB984 \uCE78\uC5D0 \uC804\uD654\uBC88\uD638\uAC00 \uC11E\uC5EC \uC788\uC2B5\uB2C8\uB2E4: "+e.replace(/\d/g,"*")),e}var x_=n=>n.replace(/\s+/g,"").toLowerCase();function za(n,e,t=new Map){let r=un(e).replace(/\s+/g," "),i=x_(r);return G(r&&r.length<=60,"\uC218\uAC15\uBC18\uC744 60\uC790 \uC774\uB0B4\uB85C \uC785\uB825\uD558\uC138\uC694."),G(O_(r)<7,"\uC218\uAC15\uBC18 \uCE78\uC5D0 \uC804\uD654\uBC88\uD638\uAC00 \uC11E\uC5EC \uC788\uC2B5\uB2C8\uB2E4: "+r.replace(/\d/g,"*")),t.has(i)||t.set(i,Et(n).find(s=>x_(s.classroom)===i)?.classroom||r),t.get(i)}var od=(n,e,t,r={})=>({id:n,branch:e,name:t,created:xn(),track:"\uBBF8\uC815",target:"",intake:"",tail:"",classroom:"",status:"\uC0C1\uB2F4",pin:Ye(6),attendance:[],grades:[],reports:[],applications:[],events:[],...r});function Ga(n,e){let t=Re(),r=gr(n);n.classroom===e?n.since=n.status==="\uB4F1\uB85D"||n.leave?.date===t?r:t:(n.since=n.was?.classroom===e&&n.was.on===t?n.was.since:t,n.classroom&&(n.was={classroom:n.classroom,since:r,on:t})),Object.assign(n,{classroom:e,status:"\uB4F1\uB85D"}),delete n.leave}var V_=n=>{for(let e of n)ze.set(e.id,e);return n};async function M_(n,e,t){try{await t()}catch(r){throw e.length?(await yr(n,e.map(i=>i.classroom),e),Error("\uC55E\uC758 "+e.length+"\uBA85\uC740 \uC800\uC7A5\uD588\uACE0 \uB098\uBA38\uC9C0\uB294 \uC800\uC7A5\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. "+r.message)):r}}var rd=(n,e,t)=>ot(["\uBA85\uBD80",t||vt(n)+":"+e].join("|")),id=(n,e)=>pe(n,"plans","roster-"+e),ad=async n=>({ref:id(n.branch,"moved"),keys:await Promise.all([rd(n.name,n.tail||""),...n.placement?[rd("","",n.placement)]:[]])});async function DT(n,e,t){G(Array.isArray(e)&&e.length&&e.length<=500,"\uD55C \uBC88\uC5D0 1\uBA85\uBD80\uD130 500\uBA85\uAE4C\uC9C0 \uB4F1\uB85D\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.");let r=new Map,i=[],s=[...ze.values()].filter(_=>_.branch===n),a=async _=>{for(let[T,A]of e.entries())try{await _(A,T)}catch(S){throw Error((A.row??T+1)+"\uBC88\uC9F8 \uC904: "+S.message)}};await a((_,T)=>{let A=ja(_.name),S=qa(_.tail),C=za(n,_.classroom,r),k=_.placement||"";G(!k||/^[a-f0-9]{64}$/.test(k),"\uBC30\uCE58\uC0C1\uB2F4 \uC5F0\uACB0\uC744 \uD655\uC778\uD558\uC138\uC694."),G(!_.id||ze.get(_.id)?.branch===n,A+" \uD559\uC0DD\uC758 \uC18C\uC18D\uC744 \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694.");let q=!_.id&&!_.fresh&&(s.find(N=>k&&N.placement===k)||s.find(N=>S&&N.tail===S&&vt(N.name)===vt(A)));i[T]={id:_.id||q?.id||"",name:A,tail:S,classroom:C,placement:k}});let c=new Set(i.map(_=>_.id)),u=new Set;await a(async(_,T)=>{let A=i[T];G(A.id||_.fresh||!s.some(S=>vt(S.name)===vt(A.name)&&!c.has(S.id)&&!_.apart?.includes(S.id)),"\uC774\uB984\uC774 \uAC19\uC740 \uD559\uC0DD\uC774 \uC774\uBBF8 \uC788\uC2B5\uB2C8\uB2E4: "+A.name+". \uAC19\uC740 \uD559\uC0DD\uC778\uC9C0 \uC0C8 \uD559\uC0DD\uC778\uC9C0 \uACE8\uB77C \uC8FC\uC138\uC694."),A.slot=A.id?"":_.fresh?await ot(["\uBA85\uBD80",t,_.row??T,vt(A.name)].join("|")):await rd(A.name,A.tail,A.placement),G(!u.has(A.id||A.slot),A.name+" \uD559\uC0DD\uC774 \uBA85\uB2E8\uC5D0 \uB450 \uBC88 \uC788\uC2B5\uB2C8\uB2E4."),u.add(A.id||A.slot)});let h={added:0,moved:0,updated:0,same:0,gone:[]},g=[];return await M_(n,g,()=>Os(i,async _=>{let T=new Map,{rows:A,gone:S}=await Te(de,async C=>{let k=_.some(y=>!y.id),q=id(n,Re()),[N,L]=k?(await Promise.all([C.get(q),C.get(id(n,"moved"))])).map(y=>y.data()?.ids||{}):[{},{}],D=await Promise.all(_.map(async y=>{let w=y.id||N[y.slot];return w?(await C.get(pe(n,"students",w))).data():null})),x=_.map((y,w)=>D[w]&&(y.id||vt(D[w].name)===vt(y.name)&&(!y.tail||!D[w].tail||D[w].tail===y.tail))?D[w]:null),v=await Ds(C,x.filter((y,w)=>y?.status==="\uB4F1\uB85D"&&y.classroom!==_[w].classroom)),p=[],d=[],f={};return _.forEach((y,w)=>{if(!x[w]&&(y.id||L[y.slot])){d.push(y.name);return}let b=!x[w],E=x[w]||od("S"+Ye(6).toUpperCase(),n,y.name),$=E.status==="\uB4F1\uB85D"?E.classroom:"",K=[];b&&(ke(E,"\uC2E0\uADDC\uB4F1\uB85D","\uBA85\uB2E8\uC73C\uB85C \uB4F1\uB85D"),f[y.slot]=E.id),y.tail&&E.tail!==y.tail&&(E.tail=y.tail,K.push("\uC804\uD654\uBC88\uD638 \uB4B7\uC790\uB9AC \uB4F1\uB85D")),y.placement&&E.placement!==y.placement&&(E.placement=y.placement,K.push("\uBC30\uCE58\uC0C1\uB2F4 \uBA85\uB2E8 \uC5F0\uACB0"));let ae=$!==y.classroom;if(ae){let Ie=$||(sd.includes(E.status)?E.status:"");Ga(E,y.classroom),ke(E,"\uC218\uAC15\uBC18",(Ie?Ie+" \u2192 ":"")+y.classroom)}K.length&&!b&&ke(E,"\uC815\uBCF4 \uC218\uC815",K.join(" \xB7 "));let X=b?"added":ae?"moved":K.length?"updated":"same";X!=="same"?(C.set(pe(n,"students",E.id),E),T.set(y,X)):T.has(y)||T.set(y,X),p.push(E)}),Object.keys(f).length&&C.set(q,{ids:{...N,...f}}),v(),{rows:p,gone:d}});for(let C of T.values())h[C]++;h.gone.push(...S),g.push(...V_(A))},_=>_.id)),{...h,today:await yr(n,g.map(_=>_.classroom),g)}}async function L_(n,e,t,r){Fe(n),G(Array.isArray(e)&&e.length&&e.length<=500&&new Set(e).size===e.length,"\uD559\uC0DD\uC744 \uD55C \uBA85 \uC774\uC0C1 \uACE0\uB974\uC138\uC694.");for(let a of e)G($t(a).branch===n,"\uD55C \uBD84\uC6D0\uC758 \uD559\uC0DD\uB9CC \uD568\uAED8 \uBC14\uAFC0 \uC218 \uC788\uC2B5\uB2C8\uB2E4.");let i=[],s=new Set;return await M_(n,i,()=>Os(e,async a=>{let c=await Te(de,async u=>{let h=a.map(T=>pe(n,"students",T)),g=(await Promise.all(h.map(T=>u.get(T)))).map(T=>T.data());G(g.every(Boolean),"\uD559\uC0DD \uC18C\uC18D\uC774 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4. \uBA85\uB2E8\uC744 \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694.");let _=await Ds(u,g.filter(T=>T.status==="\uB4F1\uB85D"&&t(T)));return g.forEach((T,A)=>{r(T)!==!1&&(u.set(h[A],T),s.add(T.id))}),_(),g});i.push(...V_(c))})),{rows:i,count:s.size}}async function cd(n,e,t){let r=za(n,t),{rows:i,count:s}=await L_(n,e,a=>a.classroom!==r,a=>{if(a.status==="\uB4F1\uB85D"&&a.classroom===r)return!1;let c=a.status==="\uB4F1\uB85D"?a.classroom:sd.includes(a.status)?a.status:"";Ga(a,r),ke(a,"\uC218\uAC15\uBC18",(c?c+" \u2192 ":"")+r)});return{count:s,today:await yr(n,[r],i)}}async function NT(n,e,t,r){G(sd.includes(t),"\uD734\uC6D0 \uB610\uB294 \uD1F4\uC6D0\uC744 \uACE0\uB974\uC138\uC694.");let i=un(r).slice(0,200),{count:s}=await L_(n,e,()=>!0,a=>{if(a.status===t)return!1;a.status=t,a.leave={state:t,date:Re(),reason:i},ke(a,t,[a.classroom,i].filter(Boolean).join(" \xB7 ")||t)});return{count:s}}async function F_(n){return Fe(n),(await Na.roster()).filter(e=>e.branch===n).map(({id:e,name:t,tail:r})=>({id:e,name:t,tail:/^\d{4}$/.test(r||"")?r:""}))}async function ud(n,e){if(n==="roster-directory")return F_(e.branch);let t=Fe(e.branch);if(n==="roster-save")return DT(t,e.rows,e.request);if(n==="roster-move")return cd(t,e.ids,e.classroom);if(n==="roster-leave")return NT(t,e.ids,e.state,e.reason);throw Error("\uC694\uCCAD\uC744 \uD655\uC778\uD558\uC138\uC694.")}function U_(n,e){let t=ja(e.name),r=un(e.target).slice(0,200),i=e.track,s=[n.name,n.track,n.target||""];G(["\uBBF8\uC815","\uC77C\uBC18","\uD559\uC0AC"].includes(i),"\uC9C0\uC6D0 \uC804\uD615\uC744 \uD655\uC778\uD558\uC138\uC694.");let a=[[s[0],t,"\uC774\uB984"],[s[1],i,"\uC804\uD615"],[s[2],r,"\uD76C\uB9DD \uB300\uD559"]].filter(([c,u])=>c!==u).map(([c,u,h])=>h+" "+(c||"\uC5C6\uC74C")+" \u2192 "+(u||"\uC5C6\uC74C"));G(a.length,"\uBC14\uB010 \uB0B4\uC6A9\uC774 \uC5C6\uC2B5\uB2C8\uB2E4."),Object.assign(n,{name:t,track:i,target:r}),ke(n,"\uC815\uBCF4 \uC218\uC815",a.join(" \xB7 "))}async function B_(n,e){if(e){let t=(await F_(n.branch)).find(i=>i.id===e);G(t,"\uBC30\uCE58\uC0C1\uB2F4 \uBA85\uB2E8\uC5D0\uC11C \uD559\uC0DD\uC744 \uB2E4\uC2DC \uACE0\uB974\uC138\uC694.");let r=[...ze.values()].find(i=>i.branch===n.branch&&i.placement===e&&i.id!==n.id);G(!r,"\uC774\uBBF8 "+(r?.name||"\uB2E4\uB978 \uD559\uC0DD")+"("+(r?.id||"")+")\uC5D0\uAC8C \uC5F0\uACB0\uB41C \uBC30\uCE58\uC0C1\uB2F4 \uAE30\uB85D\uC785\uB2C8\uB2E4."),n.placement=e,ke(n,"\uC815\uBCF4 \uC218\uC815","\uBC30\uCE58\uC0C1\uB2F4 \uBA85\uB2E8 \uC5F0\uACB0"+(t.tail?" \xB7 \uB05D "+t.tail:""))}else delete n.placement,ke(n,"\uC815\uBCF4 \uC218\uC815","\uBC30\uCE58\uC0C1\uB2F4 \uC5F0\uACB0 \uD574\uC81C")}var ld=n=>pe($t(n).branch,"students",n),xT=["\uCD9C\uC11D","\uC9C0\uAC01","\uACB0\uC11D","\uBCF4\uAC15"],OT=["\uD1B5\uBCF4","\uBCD1\uACB0","\uACF5\uACB0","\uAC1C\uC778\uC0AC\uC815","\uC785\uC2DC","\uAE30\uD0C0"],VT=["kind","title","subject","date","attempt","school","year"],j_=(n,e)=>VT.every(t=>String(n[t]??"")===String(e[t]??"")),Vs=n=>n===""||n==null?null:Number(n);function z_(n){let e=Vs(n.score),t=Vs(n.maximum),r=Vs(n.percentile),i=Vs(n.population);return G(e!==null&&e>=0&&t>0&&e<=t&&(r===null||r>=0&&r<=100)&&(i===null||Number.isInteger(i)&&i>=1),"\uC810\uC218, \uB9CC\uC810, \uBC31\uBD84\uC704\uC640 \uC751\uC2DC\uC778\uC6D0\uC744 \uD655\uC778\uD558\uC138\uC694."),{score:e,maximum:t,percentile:r,population:i}}function G_(n,e){let t=Vs(e.attempt)||1,r=un(e.title);G(n.status==="\uB4F1\uB85D"&&r&&["\uB370\uC77C\uB9AC","\uC8FC\uAC04","\uC6D4\uAC04","\uAE30\uCD9C"].includes(e.kind)&&["\uC5B4\uD718","\uC601\uC5B4","\uC218\uD559"].includes(e.subject)&&/^20\d\d-\d\d-\d\d$/.test(e.date)&&Number.isInteger(t)&&t>0,"\uB4F1\uB85D \uC0C1\uD0DC\uC640 \uC751\uC2DC\uC77C, \uC2DC\uD5D8\uBA85, \uCC28\uC218\uB97C \uD655\uC778\uD558\uC138\uC694.");let{score:i,maximum:s,percentile:a,population:c}=z_(e),u=e.kind==="\uAE30\uCD9C",h=u?un(e.school):"",g=u?e.year:"";G(!u||h&&/^20\d\d$/.test(g),"\uAE30\uCD9C \uB300\uD559\uACFC \uD559\uB144\uB3C4\uB97C \uD655\uC778\uD558\uC138\uC694.");let _={kind:e.kind,title:r,subject:e.subject,date:e.date,attempt:t,school:h,year:g,score:i,maximum:s,percentile:a,population:c,origin:e.origin||"\uC9C1\uC811 \uC785\uB825",branch:n.branch},T=n.grades.find(A=>j_(A,_));return T?(G(["score","maximum","percentile","population"].every(A=>(T[A]??null)===_[A]),"\uAC19\uC740 \uC2DC\uD5D8\xB7\uCC28\uC218\uC5D0 \uB2E4\uB978 \uC810\uC218\uAC00 \uC774\uBBF8 \uC788\uC2B5\uB2C8\uB2E4. \uC798\uBABB \uC785\uB825\uD55C \uC810\uC218\uB77C\uBA74 \uC131\uC801\uD45C\uC5D0\uC11C [\uACE0\uCE58\uAE30]\uB97C \uB204\uB974\uC138\uC694."),0):(n.grades.unshift(_),ke(n,"\uC131\uC801",e.date+" "+r+" "+i+"/"+s),1)}function MT(n,e){let t=n.grades.findIndex(c=>c.origin!=="\uC790\uB3D9 \uCC44\uC810"&&j_(c,e)),r=n.grades[t],i=r&&r.score+"/"+r.maximum;G(r&&i===e.was,"\uC131\uC801 \uAE30\uB85D\uC774 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4. \uD559\uC0DD\uC744 \uB2E4\uC2DC \uC5F4\uC5B4 \uD655\uC778\uD558\uC138\uC694.");let s=r.date+" "+r.title+" "+(r.attempt||1)+"\uCC28 "+i;if(e.remove){n.grades.splice(t,1),ke(n,"\uC131\uC801 \uC0AD\uC81C",s);return}let a=z_(e);G(["score","maximum","percentile","population"].some(c=>(r[c]??null)!==a[c]),"\uBC14\uB010 \uB0B4\uC6A9\uC774 \uC5C6\uC2B5\uB2C8\uB2E4."),Object.assign(r,a),ke(n,"\uC131\uC801 \uC815\uC815",s+" \u2192 "+a.score+"/"+a.maximum)}function LT(n,e){let t=un(e.lesson),r=e.reason||"";G(n.status==="\uB4F1\uB85D"&&t&&/^20\d\d-\d\d-\d\d$/.test(e.date)&&(!e.state||xT.includes(e.state))&&(!r||e.state==="\uACB0\uC11D"&&OT.includes(r)),"\uC218\uC5C5\uACFC \uCD9C\uACB0\uC744 \uD655\uC778\uD558\uC138\uC694."),G(e.date<=Re()||!e.state||e.state==="\uACB0\uC11D","\uC55E\uB0A0\uC740 \uBBF8\uB9AC \uC5F0\uB77D\uBC1B\uC740 \uACB0\uC11D\uB9CC \uC801\uC744 \uC218 \uC788\uC2B5\uB2C8\uB2E4.");let i=Vn(n,n.branch,t,e.date);if(!e.state){if(!i?.state)return;ke(n,"\uCD9C\uACB0",e.date+" "+t+" \uAE30\uB85D \uC9C0\uC6C0("+i.state+")"),i.state="",delete i.auto,delete i.reason,delete i.arrived;return}let s=i||{date:e.date,lesson:t,branch:n.branch};s.state=e.state,delete s.auto,delete s.reason,r&&(s.reason=r),i||n.attendance.unshift(s),ke(n,"\uCD9C\uACB0",e.date+" "+t+" "+e.state+(r?"("+r+")":""))}async function FT({branch:n,classroom:e,text:t}){Fe(n);let r=Et(n,e);G(r.length,"\uBC18 \uBA85\uB2E8\uC744 \uD655\uC778\uD558\uC138\uC694.");let i=String(t||"").split(/\r?\n/).map(C=>C.trim()).filter(Boolean);G(i.length&&i.length<=200,"\uD55C \uC904\uC5D0 \uD55C \uBA85\uC529, 200\uC904 \uC774\uD558\uB85C \uBD99\uC5EC \uB123\uC73C\uC138\uC694.");let s=new Map,a=[],c=[],u=[];for(let C of i){let k=C.replace(/\D/g,""),q=vt(C.replace(/[0-9+()\-.,\t]/g," "));if(!q||k.length<4){u.push(C.slice(0,20));continue}let N=r.filter(L=>vt(L.name)===q);N.length?N.length>1?c.push(q):s.set(N[0].id,k.slice(-4)):a.push(q)}let h=[];await Os([...s.keys()],async C=>{let k=await Te(de,async q=>{let L=(await Promise.all(C.map(D=>q.get(pe(n,"students",D))))).map(D=>D.data()).filter(D=>D&&D.classroom===e);for(let D of L){let x=s.get(D.id);D.tail!==x&&(D.tail=x,ke(D,"\uC785\uC2E4 \uD655\uC778","\uC804\uD654\uBC88\uD638 \uB4B7\uC790\uB9AC \uB4F1\uB85D"),q.set(pe(n,"students",D.id),D))}return L});for(let q of k)ze.set(q.id,q),h.push(q)});let g=await yr(n,[e],h),_=Et(n),T=(await Ln(n)).enabled?_:_.filter(C=>C.classroom===e),A=Vh(T),S=T.filter((C,k)=>C.classroom===e&&Rs(C.tail)&&!A[k].startsWith("n:")).map(C=>C.name);return{saved:h.length,missing:a,ambiguous:c,invalid:u,dup:S,today:g}}async function UT(n){let e=q_.default.parse(n.replace(/^\uFEFF/,""),{skipEmptyLines:"greedy"}),[t,...r]=e.data;G(!e.errors.length&&t?.join(",")==="\uD559\uC0DD\uBC88\uD638,\uD3C9\uAC00\uAD6C\uBD84,\uC751\uC2DC\uC77C,\uC2DC\uD5D8\uBA85,\uACFC\uBAA9,\uCC28\uC218,\uD559\uAD50,\uAE30\uCD9C\uB144\uB3C4,\uC6D0\uC810\uC218,\uB9CC\uC810,\uBC31\uBD84\uC704,\uC751\uC2DC\uC778\uC6D0"&&r.length,"\uACF5\uD1B5 \uC131\uC801\uD45C CSV \uC591\uC2DD\uC744 \uD655\uC778\uD558\uC138\uC694.");let i=[...new Set(r.map(u=>u[0]))];G(i.length<=200,"200\uBA85 \uC774\uD558\uC529 \uB098\uB204\uC5B4 \uC8FC\uC138\uC694.");let s=(u,[,h,g,_,T,A,S,C,k,q,N,L])=>G_(u,{kind:h,date:g,title:_,subject:T,attempt:A,school:S,year:C,score:k,maximum:q,percentile:N,population:L,origin:"\uC131\uC801\uD45C"}),a=new Map(i.map(u=>[u,{...$t(u),grades:[...$t(u).grades],events:[]}]));for(let[u,h]of r.entries())try{s(a.get(h[0]),h)}catch(g){throw Error(u+2+"\uBC88\uC9F8 \uC904: "+g.message)}let c=0;return await Os(i,async u=>{let h=0;await Te(de,async g=>{let _=await Promise.all(u.map(S=>g.get(ld(S)))),T=new Map(_.map(S=>[S.id,S.data()])),A=0;for(let S of r)T.has(S[0])&&(A+=s(T.get(S[0]),S));if(A)for(let S of _)g.set(S.ref,T.get(S.id));h=Math.max(h,A)}),c+=h}),{saved:c,total:r.length}}async function $_(n,e){if(n==="students")return[...ze.values()].sort((i,s)=>i.name.localeCompare(s.name,"ko"));if(n==="student"&&!e.action){let i=(await je(ld(e.id))).data();return G(i,"\uD559\uC0DD \uC18C\uC18D\uC744 \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694."),ze.set(e.id,i),i}if(n==="import")return UT(e.csv);if(n==="tails")return FT(e);if(n.startsWith("roster-"))return ud(n,e);if(n==="intake"){let i=Fe(e.branch),s="S"+(await ot(e.request)).slice(0,12).toUpperCase(),a=ja(e.name),c=pe(i,"students",s),u=od(s,i,a,{track:e.track,target:e.target,intake:e.note,tail:qa(e.tail)});ke(u,"\uC2E0\uADDC\uC0C1\uB2F4",e.note||"\uC811\uC218");let h=await Te(de,async g=>{let _=await g.get(c);return _.exists()?_.data():(g.set(c,u),u)});return ze.set(s,h),{id:s}}let t=ld(e.student);if(e.action==="enroll")return cd($t(e.student).branch,[e.student],e.classroom);if(e.action==="leave")return ud("roster-leave",{branch:$t(e.student).branch,ids:[e.student],state:e.state,reason:e.reason});let r=await Te(de,async i=>{let s=(await i.get(t)).data();G(s,"\uD559\uC0DD \uC18C\uC18D\uC774 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4.");let a=s.branch,c=()=>{};if(n==="grade")G_(s,e);else if(n==="regrade")MT(s,e);else if(n==="application"){let u={...e,year:Number(e.year)},h=s.applications.find(g=>["school","campus","department","track","field","year"].every(_=>g[_]===u[_]));G((h?.revision||0)===u.revision,"\uB2E4\uB978 PC\uC5D0\uC11C \uC6D0\uC11C \uC815\uBCF4\uB97C \uBCC0\uACBD\uD588\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694."),delete u.report,delete u.from,Object.assign(u,{revision:u.revision+1,band:h?.band||(e.from==="placement"?"\uBC30\uCE58\uC0C1\uB2F4":"\uC9C1\uC811 \uB4F1\uB85D")}),h?Object.assign(h,u):s.applications.unshift(u),ke(s,"\uC9C0\uC6D0",u.school+" "+u.department+" \xB7 "+u.state)}else if(e.action==="attendance")LT(s,e);else if(e.action==="profile")U_(s,e);else if(e.action==="link")await B_(s,e.placement);else if(e.action==="tail")s.tail=qa(e.tail),ke(s,"\uC785\uC2E4 \uD655\uC778",s.tail?"\uC804\uD654\uBC88\uD638 \uB4B7\uC790\uB9AC \uB4F1\uB85D":"\uC804\uD654\uBC88\uD638 \uB4B7\uC790\uB9AC \uC0AD\uC81C");else if(e.action==="note")ke(s,"\uC0C1\uB2F4",e.note);else if(e.action==="transfer"){G(_e.branch==="\uBCF8\uBD80"&&Fe(e.branch)!==a,"\uBCF8\uBD80\uC5D0\uC11C \uB2E4\uB978 \uBD84\uC6D0\uC73C\uB85C \uC774\uAD00\uD574 \uC8FC\uC138\uC694.");let u=pe(e.branch,"students",s.id),h=un(e.classroom)?za(e.branch,e.classroom):"";G(!(await i.get(u)).exists(),"\uC774\uAD00\uD560 \uD559\uC0DD\uBC88\uD638\uB97C \uD655\uC778\uD558\uC138\uC694.");let g=s.status==="\uB4F1\uB85D"?await Ds(i,[s]):()=>{},_=await ad(s);ke(s,"\uBD84\uC6D0 \uC774\uAD00",e.branch+" \xB7 "+e.note),s.placement&&(delete s.placement,ke(s,"\uC815\uBCF4 \uC218\uC815","\uBC30\uCE58\uC0C1\uB2F4 \uC5F0\uACB0 \uD574\uC81C(\uBD84\uC6D0 \uC774\uAD00)")),s.branch=e.branch,s.pin=Ye(6),i.delete(t);let T=await ad(s);s.classroom="",delete s.was,delete s.since,h?Ga(s,h):(s.status="\uC0C1\uB2F4",delete s.leave),ke(s,"\uC218\uAC15\uBC18",h||"\uBBF8\uBC30\uC815"),c=()=>{g(),i.set(_.ref,{ids:Object.fromEntries(_.keys.map(A=>[A,e.branch]))},{merge:!0}),i.set(T.ref,{ids:Object.fromEntries(T.keys.map(A=>[A,Aa()]))},{merge:!0})}}else throw Error("\uC694\uCCAD\uC744 \uD655\uC778\uD558\uC138\uC694.");return i.set(pe(s.branch,"students",s.id),s),c(),s});if(ze.set(r.id,r),["profile","tail","transfer"].includes(e.action)&&r.status==="\uB4F1\uB85D")return{today:await yr(r.branch,[r.classroom],[r])}}var $a=new Map;async function hd(n){let e=await fetch("https://jjsjb88-alt.github.io/transfer-rates-dashboard/"+n);if(!e.ok)throw Error("\uACBD\uC7C1\uB960 \uC790\uB8CC \uC694\uCCAD \uC2E4\uD328");return e.text()}async function BT(n){if(n==="data.js"){let i=await hd("data.js?v=20261217-pools");return JSON.parse(i.slice(i.indexOf("=")+1).trim().replace(/;$/,""))}let t=[...(await hd("")).matchAll(/<script src="(data-2027[\w-]*\.js(?:\?[\w=-]+)?)"/g)].map(i=>i[1]);if(t[0]?.split("?")[0]!==n)throw Error("\uBAA8\uC9D1\uD45C \uD655\uC778 \uD544\uC694");let r={schools:{},records:[]};for(let i of await Promise.all(t.map(hd))){let s=i.indexOf('{"schools":'),{schools:a,records:c}=JSON.parse(i.slice(s,i.indexOf("};",s)+1));if(!c.length||c.some(u=>!a[u.school]))throw Error("\uBAA8\uC9D1\uB2E8\uC704 \uBD88\uC77C\uCE58");r.records=r.records.filter(u=>!a[u.school]).concat(c),Object.assign(r.schools,a)}return r}async function qT({year:n,q:e,track:t,directory:r}){let i=n==="2027"?"data-2027.js":"data.js";$a.has(i)||$a.set(i,BT(i).catch(()=>{throw $a.delete(i),Error("\uACBD\uC7C1\uB960 \uC790\uB8CC\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.")}));let s=await $a.get(i);if(n==="2027"&&!e&&r){let u=[...new Set(s.records.filter(h=>h.track===(t==="\uC77C\uBC18"?"general":"bachelor")).map(h=>h.school))];return{schools:u,totals:Object.fromEntries(u.map(h=>[h,s.schools[h]?.totals]))}}let a=e.replaceAll("\uB300\uD559\uAD50","\uB300").replaceAll("\uC2DD\uC601","\uC2DD\uD488\uC601\uC591").trim().split(/\s+/),c=[];for(let u of s.records){if(u.track!==(t==="\uC77C\uBC18"?"general":"bachelor"))continue;let h=admissionLabels.describe(u.school,u.major,n,t),g=[u.school,u.major,u.division,u.field,h.name,...h.tags].join(" ");if(!a.every(D=>g.includes(D)))continue;let _=n==="2027",T=_?s.schools[u.school]:null,A=_?[u.seats,u.apps,u.rate]:u["y"+n.slice(2)];if(!A)continue;let[S,C,k]=A,q=n==="2026"?s.notices?.[u.notice]:null,N="y"+n.slice(2),L=_?u.seatText||u.kind&&u.kind+" "+S+"\uBA85":u[N+"Text"]||(u.pool?.[N]?"\uACF5\uB3D9 \uCD94\uC815 \xB7 "+S+"\uBA85":u.check?.includes(N)?"\uC120\uBC1C \uBC29\uC2DD \uBBF8\uD655\uC778":"");c.push({school:u.school,major:u.major,seats:S,seatText:L,apps:C,rate:k,asof:T?.asOf||"",guide:T?.guide||q?.source||"",note:_?u.note||T?.note:q?.text})}return{year:n,track:t,total:c.length,rows:c.slice(0,100)}}async function jT(n){let e=["\uC785\uC2DC\uC815\uBCF4","\uAE30\uCD9C\uBD84\uC11D","\uBB38\uC81C\xB7\uD574\uC124","\uC218\uC5C5\uC790\uB8CC","\uBAA8\uC758\uACE0\uC0AC","\uBC30\uCE58\uC0C1\uB2F4","\uBD84\uC6D0\uC6B4\uC601"],t=It(de,"academyLibrary");if(n.title){G(!n.bytes&&/^https:\/\//i.test(n.url),"\uD30C\uC77C\uC740 \uC0AC\uB0B4 \uB4DC\uB77C\uC774\uBE0C\uC5D0 \uC62C\uB9AC\uACE0 https \uB9C1\uD06C\uB97C \uB4F1\uB85D\uD558\uC138\uC694.");let r=sn(t,await ot(n.url));return Te(de,async i=>(await i.get(r)).exists()?{saved:!1}:(i.set(r,{title:n.title,year:n.year,category:n.category,url:n.url,branch:_e.branch}),{saved:!0}))}return{groups:e,tools:[],rows:(await Gt(t)).docs.map(r=>r.data()).filter(r=>/^https:\/\//.test(r.url))}}async function zT(n,e,t){let[r,i]=n.replace(/^\/api\//,"").split("?"),s=e??Object.fromEntries(new URLSearchParams(i));if(r==="session")return Jg();if(r==="login")return Qg(s);if(r==="logout")return ks();if(r==="join"||r.startsWith("student/"))return D_(r,e,t);if(G(_e,"\uBA3C\uC800 \uB85C\uADF8\uC778\uD558\uC138\uC694."),r==="kiosk-config")return s.enabled===void 0?c_(s.branch):u_(s.branch,s.enabled);if(r==="kiosk-pair")return h_(s.branch,{renew:s.renew===!0});if(r==="diary"){let a=await fetch("./diary.enc",{cache:"no-cache"});if(!a.ok)throw Error("\uC77C\uC815 \uC790\uB8CC\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.");return Cc(await a.text(),_e.dailyKey)}return r==="daily-settings"?{key:_e.dailyKey}:r==="class/close"?(await Xh("close",s),y_(s.branch,s.classroom,s.date)):r==="class/absent"?I_(s):r==="class/sweep"?w_(s.branch):r==="class/auto"?k_(s):r==="class/day"?{day:await zh(s.branch)}:r.startsWith("class/")?Xh(r.slice(6),s):r==="materials"?s.tools?{tools:[]}:jT(s):r==="admissions"?qT(s):$_(r,s)}window.Academy={api:zT,qr:A_,diary:Na,kiosk:{watch:f_,rotate:p_,claim:d_,every:Bh,pairMs:qh},generator:n=>Yg(n||new URLSearchParams({branch:_e.branch==="\uBCF8\uBD80"?On[0]:_e.branch}))};window.addEventListener("pageshow",n=>{n.persisted&&location.reload()});})();
