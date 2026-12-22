(()=>{var U_=Object.create;var Dd=Object.defineProperty;var B_=Object.getOwnPropertyDescriptor;var q_=Object.getOwnPropertyNames;var j_=Object.getPrototypeOf,z_=Object.prototype.hasOwnProperty;var Nd=(n,e)=>()=>(e||n((e={exports:{}}).exports,e),e.exports);var G_=(n,e,t,r)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of q_(e))!z_.call(n,i)&&i!==t&&Dd(n,i,{get:()=>e[i],enumerable:!(r=B_(e,i))||r.enumerable});return n};var xd=(n,e,t)=>(t=n!=null?U_(j_(n)):{},G_(e||!n||!n.__esModule?Dd(t,"default",{value:n,enumerable:!0}):t,n));var xg=Nd((Dg,Ng)=>{var Cg=(function(){var n=function(S,L){var V=236,N=17,v=S,m=t[L],d=null,f=0,y=null,_=[],T={},E=function(U,D){f=v*4+17,d=(function(P){for(var F=new Array(P),O=0;O<P;O+=1){F[O]=new Array(P);for(var z=0;z<P;z+=1)F[O][z]=null}return F})(f),J(0,0),J(f-7,0),J(0,f-7),$(),ie(),ne(U,D),v>=7&&de(U),y==null&&(y=Re(v,m,_)),ae(y,D)},J=function(U,D){for(var P=-1;P<=7;P+=1)if(!(U+P<=-1||f<=U+P))for(var F=-1;F<=7;F+=1)D+F<=-1||f<=D+F||(0<=P&&P<=6&&(F==0||F==6)||0<=F&&F<=6&&(P==0||P==6)||2<=P&&P<=4&&2<=F&&F<=4?d[U+P][D+F]=!0:d[U+P][D+F]=!1)},W=function(){for(var U=0,D=0,P=0;P<8;P+=1){E(!0,P);var F=i.getLostPoint(T);(P==0||U>F)&&(U=F,D=P)}return D},ie=function(){for(var U=8;U<f-8;U+=1)d[U][6]==null&&(d[U][6]=U%2==0);for(var D=8;D<f-8;D+=1)d[6][D]==null&&(d[6][D]=D%2==0)},$=function(){for(var U=i.getPatternPosition(v),D=0;D<U.length;D+=1)for(var P=0;P<U.length;P+=1){var F=U[D],O=U[P];if(d[F][O]==null)for(var z=-2;z<=2;z+=1)for(var X=-2;X<=2;X+=1)z==-2||z==2||X==-2||X==2||z==0&&X==0?d[F+z][O+X]=!0:d[F+z][O+X]=!1}},de=function(U){for(var D=i.getBCHTypeNumber(v),P=0;P<18;P+=1){var F=!U&&(D>>P&1)==1;d[Math.floor(P/3)][P%3+f-8-3]=F}for(var P=0;P<18;P+=1){var F=!U&&(D>>P&1)==1;d[P%3+f-8-3][Math.floor(P/3)]=F}},ne=function(U,D){for(var P=m<<3|D,F=i.getBCHTypeInfo(P),O=0;O<15;O+=1){var z=!U&&(F>>O&1)==1;O<6?d[O][8]=z:O<8?d[O+1][8]=z:d[f-15+O][8]=z}for(var O=0;O<15;O+=1){var z=!U&&(F>>O&1)==1;O<8?d[8][f-O-1]=z:O<9?d[8][15-O-1+1]=z:d[8][15-O-1]=z}d[f-8][8]=!U},ae=function(U,D){for(var P=-1,F=f-1,O=7,z=0,X=i.getMaskFunction(D),H=f-1;H>0;H-=2)for(H==6&&(H-=1);;){for(var re=0;re<2;re+=1)if(d[F][H-re]==null){var te=!1;z<U.length&&(te=(U[z]>>>O&1)==1);var ee=X(F,H-re);ee&&(te=!te),d[F][H-re]=te,O-=1,O==-1&&(z+=1,O=7)}if(F+=P,F<0||f<=F){F-=P,P=-P;break}}},Y=function(U,D){for(var P=0,F=0,O=0,z=new Array(D.length),X=new Array(D.length),H=0;H<D.length;H+=1){var re=D[H].dataCount,te=D[H].totalCount-re;F=Math.max(F,re),O=Math.max(O,te),z[H]=new Array(re);for(var ee=0;ee<z[H].length;ee+=1)z[H][ee]=255&U.getBuffer()[ee+P];P+=re;var he=i.getErrorCorrectPolynomial(te),fe=a(z[H],he.getLength()-1),Ce=fe.mod(he);X[H]=new Array(he.getLength()-1);for(var ee=0;ee<X[H].length;ee+=1){var dt=ee+Ce.getLength()-X[H].length;X[H][ee]=dt>=0?Ce.getAt(dt):0}}for(var be=0,ee=0;ee<D.length;ee+=1)be+=D[ee].totalCount;for(var xe=new Array(be),De=0,ee=0;ee<F;ee+=1)for(var H=0;H<D.length;H+=1)ee<z[H].length&&(xe[De]=z[H][ee],De+=1);for(var ee=0;ee<O;ee+=1)for(var H=0;H<D.length;H+=1)ee<X[H].length&&(xe[De]=X[H][ee],De+=1);return xe},Re=function(U,D,P){for(var F=c.getRSBlocks(U,D),O=u(),z=0;z<P.length;z+=1){var X=P[z];O.put(X.getMode(),4),O.put(X.getLength(),i.getLengthInBits(X.getMode(),U)),X.write(O)}for(var H=0,z=0;z<F.length;z+=1)H+=F[z].dataCount;if(O.getLengthInBits()>H*8)throw"code length overflow. ("+O.getLengthInBits()+">"+H*8+")";for(O.getLengthInBits()+4<=H*8&&O.put(0,4);O.getLengthInBits()%8!=0;)O.putBit(!1);for(;!(O.getLengthInBits()>=H*8||(O.put(V,8),O.getLengthInBits()>=H*8));)O.put(N,8);return Y(O,F)};T.addData=function(U,D){D=D||"Byte";var P=null;switch(D){case"Numeric":P=h(U);break;case"Alphanumeric":P=g(U);break;case"Byte":P=w(U);break;case"Kanji":P=b(U);break;default:throw"mode:"+D}_.push(P),y=null},T.isDark=function(U,D){if(U<0||f<=U||D<0||f<=D)throw U+","+D;return d[U][D]},T.getModuleCount=function(){return f},T.make=function(){if(v<1){for(var U=1;U<40;U++){for(var D=c.getRSBlocks(U,m),P=u(),F=0;F<_.length;F++){var O=_[F];P.put(O.getMode(),4),P.put(O.getLength(),i.getLengthInBits(O.getMode(),U)),O.write(P)}for(var z=0,F=0;F<D.length;F++)z+=D[F].dataCount;if(P.getLengthInBits()<=z*8)break}v=U}E(!1,W())},T.createTableTag=function(U,D){U=U||2,D=typeof D>"u"?U*4:D;var P="";P+='<table style="',P+=" border-width: 0px; border-style: none;",P+=" border-collapse: collapse;",P+=" padding: 0px; margin: "+D+"px;",P+='">',P+="<tbody>";for(var F=0;F<T.getModuleCount();F+=1){P+="<tr>";for(var O=0;O<T.getModuleCount();O+=1)P+='<td style="',P+=" border-width: 0px; border-style: none;",P+=" border-collapse: collapse;",P+=" padding: 0px; margin: 0px;",P+=" width: "+U+"px;",P+=" height: "+U+"px;",P+=" background-color: ",P+=T.isDark(F,O)?"#000000":"#ffffff",P+=";",P+='"/>';P+="</tr>"}return P+="</tbody>",P+="</table>",P},T.createSvgTag=function(U,D,P,F){var O={};typeof arguments[0]=="object"&&(O=arguments[0],U=O.cellSize,D=O.margin,P=O.alt,F=O.title),U=U||2,D=typeof D>"u"?U*4:D,P=typeof P=="string"?{text:P}:P||{},P.text=P.text||null,P.id=P.text?P.id||"qrcode-description":null,F=typeof F=="string"?{text:F}:F||{},F.text=F.text||null,F.id=F.text?F.id||"qrcode-title":null;var z=T.getModuleCount()*U+D*2,X,H,re,te,ee="",he;for(he="l"+U+",0 0,"+U+" -"+U+",0 0,-"+U+"z ",ee+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',ee+=O.scalable?"":' width="'+z+'px" height="'+z+'px"',ee+=' viewBox="0 0 '+z+" "+z+'" ',ee+=' preserveAspectRatio="xMinYMin meet"',ee+=F.text||P.text?' role="img" aria-labelledby="'+Ie([F.id,P.id].join(" ").trim())+'"':"",ee+=">",ee+=F.text?'<title id="'+Ie(F.id)+'">'+Ie(F.text)+"</title>":"",ee+=P.text?'<description id="'+Ie(P.id)+'">'+Ie(P.text)+"</description>":"",ee+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',ee+='<path d="',re=0;re<T.getModuleCount();re+=1)for(te=re*U+D,X=0;X<T.getModuleCount();X+=1)T.isDark(re,X)&&(H=X*U+D,ee+="M"+H+","+te+he);return ee+='" stroke="transparent" fill="black"/>',ee+="</svg>",ee},T.createDataURL=function(U,D){U=U||2,D=typeof D>"u"?U*4:D;var P=T.getModuleCount()*U+D*2,F=D,O=P-D;return q(P,P,function(z,X){if(F<=z&&z<O&&F<=X&&X<O){var H=Math.floor((z-F)/U),re=Math.floor((X-F)/U);return T.isDark(re,H)?0:1}else return 1})},T.createImgTag=function(U,D,P){U=U||2,D=typeof D>"u"?U*4:D;var F=T.getModuleCount()*U+D*2,O="";return O+="<img",O+=' src="',O+=T.createDataURL(U,D),O+='"',O+=' width="',O+=F,O+='"',O+=' height="',O+=F,O+='"',P&&(O+=' alt="',O+=Ie(P),O+='"'),O+="/>",O};var Ie=function(U){for(var D="",P=0;P<U.length;P+=1){var F=U.charAt(P);switch(F){case"<":D+="&lt;";break;case">":D+="&gt;";break;case"&":D+="&amp;";break;case'"':D+="&quot;";break;default:D+=F;break}}return D},Ve=function(U){var D=1;U=typeof U>"u"?D*2:U;var P=T.getModuleCount()*D+U*2,F=U,O=P-U,z,X,H,re,te,ee={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},he={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},fe="";for(z=0;z<P;z+=2){for(H=Math.floor((z-F)/D),re=Math.floor((z+1-F)/D),X=0;X<P;X+=1)te="\u2588",F<=X&&X<O&&F<=z&&z<O&&T.isDark(H,Math.floor((X-F)/D))&&(te=" "),F<=X&&X<O&&F<=z+1&&z+1<O&&T.isDark(re,Math.floor((X-F)/D))?te+=" ":te+="\u2588",fe+=U<1&&z+1>=O?he[te]:ee[te];fe+=`
`}return P%2&&U>0?fe.substring(0,fe.length-P-1)+Array(P+1).join("\u2580"):fe.substring(0,fe.length-1)};return T.createASCII=function(U,D){if(U=U||1,U<2)return Ve(D);U-=1,D=typeof D>"u"?U*2:D;var P=T.getModuleCount()*U+D*2,F=D,O=P-D,z,X,H,re,te=Array(U+1).join("\u2588\u2588"),ee=Array(U+1).join("  "),he="",fe="";for(z=0;z<P;z+=1){for(H=Math.floor((z-F)/U),fe="",X=0;X<P;X+=1)re=1,F<=X&&X<O&&F<=z&&z<O&&T.isDark(H,Math.floor((X-F)/U))&&(re=0),fe+=re?te:ee;for(H=0;H<U;H+=1)he+=fe+`
`}return he.substring(0,he.length-1)},T.renderTo2dContext=function(U,D){D=D||2;for(var P=T.getModuleCount(),F=0;F<P;F++)for(var O=0;O<P;O++)U.fillStyle=T.isDark(F,O)?"black":"white",U.fillRect(F*D,O*D,D,D)},T};n.stringToBytesFuncs={default:function(S){for(var L=[],V=0;V<S.length;V+=1){var N=S.charCodeAt(V);L.push(N&255)}return L}},n.stringToBytes=n.stringToBytesFuncs.default,n.createStringToBytes=function(S,L){var V=(function(){for(var v=M(S),m=function(){var ie=v.read();if(ie==-1)throw"eof";return ie},d=0,f={};;){var y=v.read();if(y==-1)break;var _=m(),T=m(),E=m(),J=String.fromCharCode(y<<8|_),W=T<<8|E;f[J]=W,d+=1}if(d!=L)throw d+" != "+L;return f})(),N=63;return function(v){for(var m=[],d=0;d<v.length;d+=1){var f=v.charCodeAt(d);if(f<128)m.push(f);else{var y=V[v.charAt(d)];typeof y=="number"?(y&255)==y?m.push(y):(m.push(y>>>8),m.push(y&255)):m.push(N)}}return m}};var e={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},t={L:1,M:0,Q:3,H:2},r={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},i=(function(){var S=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],L=1335,V=7973,N=21522,v={},m=function(d){for(var f=0;d!=0;)f+=1,d>>>=1;return f};return v.getBCHTypeInfo=function(d){for(var f=d<<10;m(f)-m(L)>=0;)f^=L<<m(f)-m(L);return(d<<10|f)^N},v.getBCHTypeNumber=function(d){for(var f=d<<12;m(f)-m(V)>=0;)f^=V<<m(f)-m(V);return d<<12|f},v.getPatternPosition=function(d){return S[d-1]},v.getMaskFunction=function(d){switch(d){case r.PATTERN000:return function(f,y){return(f+y)%2==0};case r.PATTERN001:return function(f,y){return f%2==0};case r.PATTERN010:return function(f,y){return y%3==0};case r.PATTERN011:return function(f,y){return(f+y)%3==0};case r.PATTERN100:return function(f,y){return(Math.floor(f/2)+Math.floor(y/3))%2==0};case r.PATTERN101:return function(f,y){return f*y%2+f*y%3==0};case r.PATTERN110:return function(f,y){return(f*y%2+f*y%3)%2==0};case r.PATTERN111:return function(f,y){return(f*y%3+(f+y)%2)%2==0};default:throw"bad maskPattern:"+d}},v.getErrorCorrectPolynomial=function(d){for(var f=a([1],0),y=0;y<d;y+=1)f=f.multiply(a([1,s.gexp(y)],0));return f},v.getLengthInBits=function(d,f){if(1<=f&&f<10)switch(d){case e.MODE_NUMBER:return 10;case e.MODE_ALPHA_NUM:return 9;case e.MODE_8BIT_BYTE:return 8;case e.MODE_KANJI:return 8;default:throw"mode:"+d}else if(f<27)switch(d){case e.MODE_NUMBER:return 12;case e.MODE_ALPHA_NUM:return 11;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 10;default:throw"mode:"+d}else if(f<41)switch(d){case e.MODE_NUMBER:return 14;case e.MODE_ALPHA_NUM:return 13;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 12;default:throw"mode:"+d}else throw"type:"+f},v.getLostPoint=function(d){for(var f=d.getModuleCount(),y=0,_=0;_<f;_+=1)for(var T=0;T<f;T+=1){for(var E=0,J=d.isDark(_,T),W=-1;W<=1;W+=1)if(!(_+W<0||f<=_+W))for(var ie=-1;ie<=1;ie+=1)T+ie<0||f<=T+ie||W==0&&ie==0||J==d.isDark(_+W,T+ie)&&(E+=1);E>5&&(y+=3+E-5)}for(var _=0;_<f-1;_+=1)for(var T=0;T<f-1;T+=1){var $=0;d.isDark(_,T)&&($+=1),d.isDark(_+1,T)&&($+=1),d.isDark(_,T+1)&&($+=1),d.isDark(_+1,T+1)&&($+=1),($==0||$==4)&&(y+=3)}for(var _=0;_<f;_+=1)for(var T=0;T<f-6;T+=1)d.isDark(_,T)&&!d.isDark(_,T+1)&&d.isDark(_,T+2)&&d.isDark(_,T+3)&&d.isDark(_,T+4)&&!d.isDark(_,T+5)&&d.isDark(_,T+6)&&(y+=40);for(var T=0;T<f;T+=1)for(var _=0;_<f-6;_+=1)d.isDark(_,T)&&!d.isDark(_+1,T)&&d.isDark(_+2,T)&&d.isDark(_+3,T)&&d.isDark(_+4,T)&&!d.isDark(_+5,T)&&d.isDark(_+6,T)&&(y+=40);for(var de=0,T=0;T<f;T+=1)for(var _=0;_<f;_+=1)d.isDark(_,T)&&(de+=1);var ne=Math.abs(100*de/f/f-50)/5;return y+=ne*10,y},v})(),s=(function(){for(var S=new Array(256),L=new Array(256),V=0;V<8;V+=1)S[V]=1<<V;for(var V=8;V<256;V+=1)S[V]=S[V-4]^S[V-5]^S[V-6]^S[V-8];for(var V=0;V<255;V+=1)L[S[V]]=V;var N={};return N.glog=function(v){if(v<1)throw"glog("+v+")";return L[v]},N.gexp=function(v){for(;v<0;)v+=255;for(;v>=256;)v-=255;return S[v]},N})();function a(S,L){if(typeof S.length>"u")throw S.length+"/"+L;var V=(function(){for(var v=0;v<S.length&&S[v]==0;)v+=1;for(var m=new Array(S.length-v+L),d=0;d<S.length-v;d+=1)m[d]=S[d+v];return m})(),N={};return N.getAt=function(v){return V[v]},N.getLength=function(){return V.length},N.multiply=function(v){for(var m=new Array(N.getLength()+v.getLength()-1),d=0;d<N.getLength();d+=1)for(var f=0;f<v.getLength();f+=1)m[d+f]^=s.gexp(s.glog(N.getAt(d))+s.glog(v.getAt(f)));return a(m,0)},N.mod=function(v){if(N.getLength()-v.getLength()<0)return N;for(var m=s.glog(N.getAt(0))-s.glog(v.getAt(0)),d=new Array(N.getLength()),f=0;f<N.getLength();f+=1)d[f]=N.getAt(f);for(var f=0;f<v.getLength();f+=1)d[f]^=s.gexp(s.glog(v.getAt(f))+m);return a(d,0).mod(v)},N}var c=(function(){var S=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],L=function(v,m){var d={};return d.totalCount=v,d.dataCount=m,d},V={},N=function(v,m){switch(m){case t.L:return S[(v-1)*4+0];case t.M:return S[(v-1)*4+1];case t.Q:return S[(v-1)*4+2];case t.H:return S[(v-1)*4+3];default:return}};return V.getRSBlocks=function(v,m){var d=N(v,m);if(typeof d>"u")throw"bad rs block @ typeNumber:"+v+"/errorCorrectionLevel:"+m;for(var f=d.length/3,y=[],_=0;_<f;_+=1)for(var T=d[_*3+0],E=d[_*3+1],J=d[_*3+2],W=0;W<T;W+=1)y.push(L(E,J));return y},V})(),u=function(){var S=[],L=0,V={};return V.getBuffer=function(){return S},V.getAt=function(N){var v=Math.floor(N/8);return(S[v]>>>7-N%8&1)==1},V.put=function(N,v){for(var m=0;m<v;m+=1)V.putBit((N>>>v-m-1&1)==1)},V.getLengthInBits=function(){return L},V.putBit=function(N){var v=Math.floor(L/8);S.length<=v&&S.push(0),N&&(S[v]|=128>>>L%8),L+=1},V},h=function(S){var L=e.MODE_NUMBER,V=S,N={};N.getMode=function(){return L},N.getLength=function(d){return V.length},N.write=function(d){for(var f=V,y=0;y+2<f.length;)d.put(v(f.substring(y,y+3)),10),y+=3;y<f.length&&(f.length-y==1?d.put(v(f.substring(y,y+1)),4):f.length-y==2&&d.put(v(f.substring(y,y+2)),7))};var v=function(d){for(var f=0,y=0;y<d.length;y+=1)f=f*10+m(d.charAt(y));return f},m=function(d){if("0"<=d&&d<="9")return d.charCodeAt(0)-48;throw"illegal char :"+d};return N},g=function(S){var L=e.MODE_ALPHA_NUM,V=S,N={};N.getMode=function(){return L},N.getLength=function(m){return V.length},N.write=function(m){for(var d=V,f=0;f+1<d.length;)m.put(v(d.charAt(f))*45+v(d.charAt(f+1)),11),f+=2;f<d.length&&m.put(v(d.charAt(f)),6)};var v=function(m){if("0"<=m&&m<="9")return m.charCodeAt(0)-48;if("A"<=m&&m<="Z")return m.charCodeAt(0)-65+10;switch(m){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+m}};return N},w=function(S){var L=e.MODE_8BIT_BYTE,V=S,N=n.stringToBytes(S),v={};return v.getMode=function(){return L},v.getLength=function(m){return N.length},v.write=function(m){for(var d=0;d<N.length;d+=1)m.put(N[d],8)},v},b=function(S){var L=e.MODE_KANJI,V=S,N=n.stringToBytesFuncs.SJIS;if(!N)throw"sjis not supported.";(function(d,f){var y=N(d);if(y.length!=2||(y[0]<<8|y[1])!=f)throw"sjis not supported."})("\u53CB",38726);var v=N(S),m={};return m.getMode=function(){return L},m.getLength=function(d){return~~(v.length/2)},m.write=function(d){for(var f=v,y=0;y+1<f.length;){var _=(255&f[y])<<8|255&f[y+1];if(33088<=_&&_<=40956)_-=33088;else if(57408<=_&&_<=60351)_-=49472;else throw"illegal char at "+(y+1)+"/"+_;_=(_>>>8&255)*192+(_&255),d.put(_,13),y+=2}if(y<f.length)throw"illegal char at "+(y+1)},m},A=function(){var S=[],L={};return L.writeByte=function(V){S.push(V&255)},L.writeShort=function(V){L.writeByte(V),L.writeByte(V>>>8)},L.writeBytes=function(V,N,v){N=N||0,v=v||V.length;for(var m=0;m<v;m+=1)L.writeByte(V[m+N])},L.writeString=function(V){for(var N=0;N<V.length;N+=1)L.writeByte(V.charCodeAt(N))},L.toByteArray=function(){return S},L.toString=function(){var V="";V+="[";for(var N=0;N<S.length;N+=1)N>0&&(V+=","),V+=S[N];return V+="]",V},L},C=function(){var S=0,L=0,V=0,N="",v={},m=function(f){N+=String.fromCharCode(d(f&63))},d=function(f){if(!(f<0)){if(f<26)return 65+f;if(f<52)return 97+(f-26);if(f<62)return 48+(f-52);if(f==62)return 43;if(f==63)return 47}throw"n:"+f};return v.writeByte=function(f){for(S=S<<8|f&255,L+=8,V+=1;L>=6;)m(S>>>L-6),L-=6},v.flush=function(){if(L>0&&(m(S<<6-L),S=0,L=0),V%3!=0)for(var f=3-V%3,y=0;y<f;y+=1)N+="="},v.toString=function(){return N},v},M=function(S){var L=S,V=0,N=0,v=0,m={};m.read=function(){for(;v<8;){if(V>=L.length){if(v==0)return-1;throw"unexpected end of file./"+v}var f=L.charAt(V);if(V+=1,f=="=")return v=0,-1;if(f.match(/^\s$/))continue;N=N<<6|d(f.charCodeAt(0)),v+=6}var y=N>>>v-8&255;return v-=8,y};var d=function(f){if(65<=f&&f<=90)return f-65;if(97<=f&&f<=122)return f-97+26;if(48<=f&&f<=57)return f-48+52;if(f==43)return 62;if(f==47)return 63;throw"c:"+f};return m},k=function(S,L){var V=S,N=L,v=new Array(S*L),m={};m.setPixel=function(_,T,E){v[T*V+_]=E},m.write=function(_){_.writeString("GIF87a"),_.writeShort(V),_.writeShort(N),_.writeByte(128),_.writeByte(0),_.writeByte(0),_.writeByte(0),_.writeByte(0),_.writeByte(0),_.writeByte(255),_.writeByte(255),_.writeByte(255),_.writeString(","),_.writeShort(0),_.writeShort(0),_.writeShort(V),_.writeShort(N),_.writeByte(0);var T=2,E=f(T);_.writeByte(T);for(var J=0;E.length-J>255;)_.writeByte(255),_.writeBytes(E,J,255),J+=255;_.writeByte(E.length-J),_.writeBytes(E,J,E.length-J),_.writeByte(0),_.writeString(";")};var d=function(_){var T=_,E=0,J=0,W={};return W.write=function(ie,$){if(ie>>>$)throw"length over";for(;E+$>=8;)T.writeByte(255&(ie<<E|J)),$-=8-E,ie>>>=8-E,J=0,E=0;J=ie<<E|J,E=E+$},W.flush=function(){E>0&&T.writeByte(J)},W},f=function(_){for(var T=1<<_,E=(1<<_)+1,J=_+1,W=y(),ie=0;ie<T;ie+=1)W.add(String.fromCharCode(ie));W.add(String.fromCharCode(T)),W.add(String.fromCharCode(E));var $=A(),de=d($);de.write(T,J);var ne=0,ae=String.fromCharCode(v[ne]);for(ne+=1;ne<v.length;){var Y=String.fromCharCode(v[ne]);ne+=1,W.contains(ae+Y)?ae=ae+Y:(de.write(W.indexOf(ae),J),W.size()<4095&&(W.size()==1<<J&&(J+=1),W.add(ae+Y)),ae=Y)}return de.write(W.indexOf(ae),J),de.write(E,J),de.flush(),$.toByteArray()},y=function(){var _={},T=0,E={};return E.add=function(J){if(E.contains(J))throw"dup key:"+J;_[J]=T,T+=1},E.size=function(){return T},E.indexOf=function(J){return _[J]},E.contains=function(J){return typeof _[J]<"u"},E};return m},q=function(S,L,V){for(var N=k(S,L),v=0;v<L;v+=1)for(var m=0;m<S;m+=1)N.setPixel(m,v,V(m,v));var d=A();N.write(d);for(var f=C(),y=d.toByteArray(),_=0;_<y.length;_+=1)f.writeByte(y[_]);return f.flush(),"data:image/gif;base64,"+f};return n})();(function(){Cg.stringToBytesFuncs["UTF-8"]=function(n){function e(t){for(var r=[],i=0;i<t.length;i++){var s=t.charCodeAt(i);s<128?r.push(s):s<2048?r.push(192|s>>6,128|s&63):s<55296||s>=57344?r.push(224|s>>12,128|s>>6&63,128|s&63):(i++,s=65536+((s&1023)<<10|t.charCodeAt(i)&1023),r.push(240|s>>18,128|s>>12&63,128|s>>6&63,128|s&63))}return r}return e(n)}})();(function(n){typeof define=="function"&&define.amd?define([],n):typeof Dg=="object"&&(Ng.exports=n())})(function(){return Cg})});var Qg=Nd((xh,Oh)=>{/* @license
Papa Parse
v5.5.3
https://github.com/mholt/PapaParse
License: MIT
*/((n,e)=>{typeof define=="function"&&define.amd?define([],e):typeof Oh=="object"&&typeof xh<"u"?Oh.exports=e():n.Papa=e()})(xh,function n(){var e=typeof self<"u"?self:typeof window<"u"?window:e!==void 0?e:{},t,r=!e.document&&!!e.postMessage,i=e.IS_PAPA_WORKER||!1,s={},a=0,c={};function u(v){this._handle=null,this._finished=!1,this._completed=!1,this._halted=!1,this._input=null,this._baseIndex=0,this._partialLine="",this._rowCount=0,this._start=0,this._nextChunk=null,this.isFirstChunk=!0,this._completeResults={data:[],errors:[],meta:{}},function(m){var d=L(m);d.chunkSize=parseInt(d.chunkSize),m.step||m.chunk||(d.chunkSize=null),this._handle=new A(d),(this._handle.streamer=this)._config=d}.call(this,v),this.parseChunk=function(m,d){var f=parseInt(this._config.skipFirstNLines)||0;if(this.isFirstChunk&&0<f){let _=this._config.newline;_||(y=this._config.quoteChar||'"',_=this._handle.guessLineEndings(m,y)),m=[...m.split(_).slice(f)].join(_)}this.isFirstChunk&&N(this._config.beforeFirstChunk)&&(y=this._config.beforeFirstChunk(m))!==void 0&&(m=y),this.isFirstChunk=!1,this._halted=!1;var f=this._partialLine+m,y=(this._partialLine="",this._handle.parse(f,this._baseIndex,!this._finished));if(!this._handle.paused()&&!this._handle.aborted()){if(m=y.meta.cursor,f=(this._finished||(this._partialLine=f.substring(m-this._baseIndex),this._baseIndex=m),y&&y.data&&(this._rowCount+=y.data.length),this._finished||this._config.preview&&this._rowCount>=this._config.preview),i)e.postMessage({results:y,workerId:c.WORKER_ID,finished:f});else if(N(this._config.chunk)&&!d){if(this._config.chunk(y,this._handle),this._handle.paused()||this._handle.aborted())return void(this._halted=!0);this._completeResults=y=void 0}return this._config.step||this._config.chunk||(this._completeResults.data=this._completeResults.data.concat(y.data),this._completeResults.errors=this._completeResults.errors.concat(y.errors),this._completeResults.meta=y.meta),this._completed||!f||!N(this._config.complete)||y&&y.meta.aborted||(this._config.complete(this._completeResults,this._input),this._completed=!0),f||y&&y.meta.paused||this._nextChunk(),y}this._halted=!0},this._sendError=function(m){N(this._config.error)?this._config.error(m):i&&this._config.error&&e.postMessage({workerId:c.WORKER_ID,error:m,finished:!1})}}function h(v){var m;(v=v||{}).chunkSize||(v.chunkSize=c.RemoteChunkSize),u.call(this,v),this._nextChunk=r?function(){this._readChunk(),this._chunkLoaded()}:function(){this._readChunk()},this.stream=function(d){this._input=d,this._nextChunk()},this._readChunk=function(){if(this._finished)this._chunkLoaded();else{if(m=new XMLHttpRequest,this._config.withCredentials&&(m.withCredentials=this._config.withCredentials),r||(m.onload=V(this._chunkLoaded,this),m.onerror=V(this._chunkError,this)),m.open(this._config.downloadRequestBody?"POST":"GET",this._input,!r),this._config.downloadRequestHeaders){var d,f=this._config.downloadRequestHeaders;for(d in f)m.setRequestHeader(d,f[d])}var y;this._config.chunkSize&&(y=this._start+this._config.chunkSize-1,m.setRequestHeader("Range","bytes="+this._start+"-"+y));try{m.send(this._config.downloadRequestBody)}catch(_){this._chunkError(_.message)}r&&m.status===0&&this._chunkError()}},this._chunkLoaded=function(){m.readyState===4&&(m.status<200||400<=m.status?this._chunkError():(this._start+=this._config.chunkSize||m.responseText.length,this._finished=!this._config.chunkSize||this._start>=(d=>(d=d.getResponseHeader("Content-Range"))!==null?parseInt(d.substring(d.lastIndexOf("/")+1)):-1)(m),this.parseChunk(m.responseText)))},this._chunkError=function(d){d=m.statusText||d,this._sendError(new Error(d))}}function g(v){(v=v||{}).chunkSize||(v.chunkSize=c.LocalChunkSize),u.call(this,v);var m,d,f=typeof FileReader<"u";this.stream=function(y){this._input=y,d=y.slice||y.webkitSlice||y.mozSlice,f?((m=new FileReader).onload=V(this._chunkLoaded,this),m.onerror=V(this._chunkError,this)):m=new FileReaderSync,this._nextChunk()},this._nextChunk=function(){this._finished||this._config.preview&&!(this._rowCount<this._config.preview)||this._readChunk()},this._readChunk=function(){var y=this._input,_=(this._config.chunkSize&&(_=Math.min(this._start+this._config.chunkSize,this._input.size),y=d.call(y,this._start,_)),m.readAsText(y,this._config.encoding));f||this._chunkLoaded({target:{result:_}})},this._chunkLoaded=function(y){this._start+=this._config.chunkSize,this._finished=!this._config.chunkSize||this._start>=this._input.size,this.parseChunk(y.target.result)},this._chunkError=function(){this._sendError(m.error)}}function w(v){var m;u.call(this,v=v||{}),this.stream=function(d){return m=d,this._nextChunk()},this._nextChunk=function(){var d,f;if(!this._finished)return d=this._config.chunkSize,m=d?(f=m.substring(0,d),m.substring(d)):(f=m,""),this._finished=!m,this.parseChunk(f)}}function b(v){u.call(this,v=v||{});var m=[],d=!0,f=!1;this.pause=function(){u.prototype.pause.apply(this,arguments),this._input.pause()},this.resume=function(){u.prototype.resume.apply(this,arguments),this._input.resume()},this.stream=function(y){this._input=y,this._input.on("data",this._streamData),this._input.on("end",this._streamEnd),this._input.on("error",this._streamError)},this._checkIsFinished=function(){f&&m.length===1&&(this._finished=!0)},this._nextChunk=function(){this._checkIsFinished(),m.length?this.parseChunk(m.shift()):d=!0},this._streamData=V(function(y){try{m.push(typeof y=="string"?y:y.toString(this._config.encoding)),d&&(d=!1,this._checkIsFinished(),this.parseChunk(m.shift()))}catch(_){this._streamError(_)}},this),this._streamError=V(function(y){this._streamCleanUp(),this._sendError(y)},this),this._streamEnd=V(function(){this._streamCleanUp(),f=!0,this._streamData("")},this),this._streamCleanUp=V(function(){this._input.removeListener("data",this._streamData),this._input.removeListener("end",this._streamEnd),this._input.removeListener("error",this._streamError)},this)}function A(v){var m,d,f,y,_=Math.pow(2,53),T=-_,E=/^\s*-?(\d+\.?|\.\d+|\d+\.\d+)([eE][-+]?\d+)?\s*$/,J=/^((\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d\.\d+([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z)))$/,W=this,ie=0,$=0,de=!1,ne=!1,ae=[],Y={data:[],errors:[],meta:{}};function Re(D){return v.skipEmptyLines==="greedy"?D.join("").trim()==="":D.length===1&&D[0].length===0}function Ie(){if(Y&&f&&(U("Delimiter","UndetectableDelimiter","Unable to auto-detect delimiting character; defaulted to '"+c.DefaultDelimiter+"'"),f=!1),v.skipEmptyLines&&(Y.data=Y.data.filter(function(z){return!Re(z)})),Ve()){let z=function(X,H){N(v.transformHeader)&&(X=v.transformHeader(X,H)),ae.push(X)};var O=z;if(Y)if(Array.isArray(Y.data[0])){for(var D=0;Ve()&&D<Y.data.length;D++)Y.data[D].forEach(z);Y.data.splice(0,1)}else Y.data.forEach(z)}function P(z,X){for(var H=v.header?{}:[],re=0;re<z.length;re++){var te=re,ee=z[re],ee=((he,fe)=>(Ce=>(v.dynamicTypingFunction&&v.dynamicTyping[Ce]===void 0&&(v.dynamicTyping[Ce]=v.dynamicTypingFunction(Ce)),(v.dynamicTyping[Ce]||v.dynamicTyping)===!0))(he)?fe==="true"||fe==="TRUE"||fe!=="false"&&fe!=="FALSE"&&((Ce=>{if(E.test(Ce)&&(Ce=parseFloat(Ce),T<Ce&&Ce<_))return 1})(fe)?parseFloat(fe):J.test(fe)?new Date(fe):fe===""?null:fe):fe)(te=v.header?re>=ae.length?"__parsed_extra":ae[re]:te,ee=v.transform?v.transform(ee,te):ee);te==="__parsed_extra"?(H[te]=H[te]||[],H[te].push(ee)):H[te]=ee}return v.header&&(re>ae.length?U("FieldMismatch","TooManyFields","Too many fields: expected "+ae.length+" fields but parsed "+re,$+X):re<ae.length&&U("FieldMismatch","TooFewFields","Too few fields: expected "+ae.length+" fields but parsed "+re,$+X)),H}var F;Y&&(v.header||v.dynamicTyping||v.transform)&&(F=1,!Y.data.length||Array.isArray(Y.data[0])?(Y.data=Y.data.map(P),F=Y.data.length):Y.data=P(Y.data,0),v.header&&Y.meta&&(Y.meta.fields=ae),$+=F)}function Ve(){return v.header&&ae.length===0}function U(D,P,F,O){D={type:D,code:P,message:F},O!==void 0&&(D.row=O),Y.errors.push(D)}N(v.step)&&(y=v.step,v.step=function(D){Y=D,Ve()?Ie():(Ie(),Y.data.length!==0&&(ie+=D.data.length,v.preview&&ie>v.preview?d.abort():(Y.data=Y.data[0],y(Y,W))))}),this.parse=function(D,P,F){var O=v.quoteChar||'"',O=(v.newline||(v.newline=this.guessLineEndings(D,O)),f=!1,v.delimiter?N(v.delimiter)&&(v.delimiter=v.delimiter(D),Y.meta.delimiter=v.delimiter):((O=((z,X,H,re,te)=>{var ee,he,fe,Ce;te=te||[",","	","|",";",c.RECORD_SEP,c.UNIT_SEP];for(var dt=0;dt<te.length;dt++){for(var be,xe=te[dt],De=0,wt=0,je=0,nt=(fe=void 0,new M({comments:re,delimiter:xe,newline:X,preview:10}).parse(z)),at=0;at<nt.data.length;at++)H&&Re(nt.data[at])?je++:(be=nt.data[at].length,wt+=be,fe===void 0?fe=be:0<be&&(De+=Math.abs(be-fe),fe=be));0<nt.data.length&&(wt/=nt.data.length-je),(he===void 0||De<=he)&&(Ce===void 0||Ce<wt)&&1.99<wt&&(he=De,ee=xe,Ce=wt)}return{successful:!!(v.delimiter=ee),bestDelimiter:ee}})(D,v.newline,v.skipEmptyLines,v.comments,v.delimitersToGuess)).successful?v.delimiter=O.bestDelimiter:(f=!0,v.delimiter=c.DefaultDelimiter),Y.meta.delimiter=v.delimiter),L(v));return v.preview&&v.header&&O.preview++,m=D,d=new M(O),Y=d.parse(m,P,F),Ie(),de?{meta:{paused:!0}}:Y||{meta:{paused:!1}}},this.paused=function(){return de},this.pause=function(){de=!0,d.abort(),m=N(v.chunk)?"":m.substring(d.getCharIndex())},this.resume=function(){W.streamer._halted?(de=!1,W.streamer.parseChunk(m,!0)):setTimeout(W.resume,3)},this.aborted=function(){return ne},this.abort=function(){ne=!0,d.abort(),Y.meta.aborted=!0,N(v.complete)&&v.complete(Y),m=""},this.guessLineEndings=function(z,O){z=z.substring(0,1048576);var O=new RegExp(C(O)+"([^]*?)"+C(O),"gm"),F=(z=z.replace(O,"")).split("\r"),O=z.split(`
`),z=1<O.length&&O[0].length<F[0].length;if(F.length===1||z)return`
`;for(var X=0,H=0;H<F.length;H++)F[H][0]===`
`&&X++;return X>=F.length/2?`\r
`:"\r"}}function C(v){return v.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function M(v){var m=(v=v||{}).delimiter,d=v.newline,f=v.comments,y=v.step,_=v.preview,T=v.fastMode,E=null,J=!1,W=v.quoteChar==null?'"':v.quoteChar,ie=W;if(v.escapeChar!==void 0&&(ie=v.escapeChar),(typeof m!="string"||-1<c.BAD_DELIMITERS.indexOf(m))&&(m=","),f===m)throw new Error("Comment character same as delimiter");f===!0?f="#":(typeof f!="string"||-1<c.BAD_DELIMITERS.indexOf(f))&&(f=!1),d!==`
`&&d!=="\r"&&d!==`\r
`&&(d=`
`);var $=0,de=!1;this.parse=function(ne,ae,Y){if(typeof ne!="string")throw new Error("Input must be a string");var Re=ne.length,Ie=m.length,Ve=d.length,U=f.length,D=N(y),P=[],F=[],O=[],z=$=0;if(!ne)return De();if(T||T!==!1&&ne.indexOf(W)===-1){for(var X=ne.split(d),H=0;H<X.length;H++){if(O=X[H],$+=O.length,H!==X.length-1)$+=d.length;else if(Y)return De();if(!f||O.substring(0,U)!==f){if(D){if(P=[],Ce(O.split(m)),wt(),de)return De()}else Ce(O.split(m));if(_&&_<=H)return P=P.slice(0,_),De(!0)}}return De()}for(var re=ne.indexOf(m,$),te=ne.indexOf(d,$),ee=new RegExp(C(ie)+C(W),"g"),he=ne.indexOf(W,$);;)if(ne[$]===W)for(he=$,$++;;){if((he=ne.indexOf(W,he+1))===-1)return Y||F.push({type:"Quotes",code:"MissingQuotes",message:"Quoted field unterminated",row:P.length,index:$}),be();if(he===Re-1)return be(ne.substring($,he).replace(ee,W));if(W===ie&&ne[he+1]===ie)he++;else if(W===ie||he===0||ne[he-1]!==ie){re!==-1&&re<he+1&&(re=ne.indexOf(m,he+1));var fe=dt((te=te!==-1&&te<he+1?ne.indexOf(d,he+1):te)===-1?re:Math.min(re,te));if(ne.substr(he+1+fe,Ie)===m){O.push(ne.substring($,he).replace(ee,W)),ne[$=he+1+fe+Ie]!==W&&(he=ne.indexOf(W,$)),re=ne.indexOf(m,$),te=ne.indexOf(d,$);break}if(fe=dt(te),ne.substring(he+1+fe,he+1+fe+Ve)===d){if(O.push(ne.substring($,he).replace(ee,W)),xe(he+1+fe+Ve),re=ne.indexOf(m,$),he=ne.indexOf(W,$),D&&(wt(),de))return De();if(_&&P.length>=_)return De(!0);break}F.push({type:"Quotes",code:"InvalidQuotes",message:"Trailing quote on quoted field is malformed",row:P.length,index:$}),he++}}else if(f&&O.length===0&&ne.substring($,$+U)===f){if(te===-1)return De();$=te+Ve,te=ne.indexOf(d,$),re=ne.indexOf(m,$)}else if(re!==-1&&(re<te||te===-1))O.push(ne.substring($,re)),$=re+Ie,re=ne.indexOf(m,$);else{if(te===-1)break;if(O.push(ne.substring($,te)),xe(te+Ve),D&&(wt(),de))return De();if(_&&P.length>=_)return De(!0)}return be();function Ce(je){P.push(je),z=$}function dt(je){var nt=0;return nt=je!==-1&&(je=ne.substring(he+1,je))&&je.trim()===""?je.length:nt}function be(je){return Y||(je===void 0&&(je=ne.substring($)),O.push(je),$=Re,Ce(O),D&&wt()),De()}function xe(je){$=je,Ce(O),O=[],te=ne.indexOf(d,$)}function De(je){if(v.header&&!ae&&P.length&&!J){var nt=P[0],at=Object.create(null),gr=new Set(nt);let li=!1;for(let Nt=0;Nt<nt.length;Nt++){let It=nt[Nt];if(at[It=N(v.transformHeader)?v.transformHeader(It,Nt):It]){let Vn,hi=at[It];for(;Vn=It+"_"+hi,hi++,gr.has(Vn););gr.add(Vn),nt[Nt]=Vn,at[It]++,li=!0,(E=E===null?{}:E)[Vn]=It}else at[It]=1,nt[Nt]=It;gr.add(It)}li&&console.warn("Duplicate headers found and renamed."),J=!0}return{data:P,errors:F,meta:{delimiter:m,linebreak:d,aborted:de,truncated:!!je,cursor:z+(ae||0),renamedHeaders:E}}}function wt(){y(De()),P=[],F=[]}},this.abort=function(){de=!0},this.getCharIndex=function(){return $}}function k(v){var m=v.data,d=s[m.workerId],f=!1;if(m.error)d.userError(m.error,m.file);else if(m.results&&m.results.data){var y={abort:function(){f=!0,q(m.workerId,{data:[],errors:[],meta:{aborted:!0}})},pause:S,resume:S};if(N(d.userStep)){for(var _=0;_<m.results.data.length&&(d.userStep({data:m.results.data[_],errors:m.results.errors,meta:m.results.meta},y),!f);_++);delete m.results}else N(d.userChunk)&&(d.userChunk(m.results,y,m.file),delete m.results)}m.finished&&!f&&q(m.workerId,m.results)}function q(v,m){var d=s[v];N(d.userComplete)&&d.userComplete(m),d.terminate(),delete s[v]}function S(){throw new Error("Not implemented.")}function L(v){if(typeof v!="object"||v===null)return v;var m,d=Array.isArray(v)?[]:{};for(m in v)d[m]=L(v[m]);return d}function V(v,m){return function(){v.apply(m,arguments)}}function N(v){return typeof v=="function"}return c.parse=function(v,m){var d=(m=m||{}).dynamicTyping||!1;if(N(d)&&(m.dynamicTypingFunction=d,d={}),m.dynamicTyping=d,m.transform=!!N(m.transform)&&m.transform,!m.worker||!c.WORKERS_SUPPORTED)return d=null,c.NODE_STREAM_INPUT,typeof v=="string"?(v=(f=>f.charCodeAt(0)!==65279?f:f.slice(1))(v),d=new(m.download?h:w)(m)):v.readable===!0&&N(v.read)&&N(v.on)?d=new b(m):(e.File&&v instanceof File||v instanceof Object)&&(d=new g(m)),d.stream(v);(d=(()=>{var f;return!!c.WORKERS_SUPPORTED&&(f=(()=>{var y=e.URL||e.webkitURL||null,_=n.toString();return c.BLOB_URL||(c.BLOB_URL=y.createObjectURL(new Blob(["var global = (function() { if (typeof self !== 'undefined') { return self; } if (typeof window !== 'undefined') { return window; } if (typeof global !== 'undefined') { return global; } return {}; })(); global.IS_PAPA_WORKER=true; ","(",_,")();"],{type:"text/javascript"})))})(),(f=new e.Worker(f)).onmessage=k,f.id=a++,s[f.id]=f)})()).userStep=m.step,d.userChunk=m.chunk,d.userComplete=m.complete,d.userError=m.error,m.step=N(m.step),m.chunk=N(m.chunk),m.complete=N(m.complete),m.error=N(m.error),delete m.worker,d.postMessage({input:v,config:m,workerId:d.id})},c.unparse=function(v,m){var d=!1,f=!0,y=",",_=`\r
`,T='"',E=T+T,J=!1,W=null,ie=!1,$=((()=>{if(typeof m=="object"){if(typeof m.delimiter!="string"||c.BAD_DELIMITERS.filter(function(ae){return m.delimiter.indexOf(ae)!==-1}).length||(y=m.delimiter),typeof m.quotes!="boolean"&&typeof m.quotes!="function"&&!Array.isArray(m.quotes)||(d=m.quotes),typeof m.skipEmptyLines!="boolean"&&typeof m.skipEmptyLines!="string"||(J=m.skipEmptyLines),typeof m.newline=="string"&&(_=m.newline),typeof m.quoteChar=="string"&&(T=m.quoteChar),typeof m.header=="boolean"&&(f=m.header),Array.isArray(m.columns)){if(m.columns.length===0)throw new Error("Option columns is empty");W=m.columns}m.escapeChar!==void 0&&(E=m.escapeChar+T),m.escapeFormulae instanceof RegExp?ie=m.escapeFormulae:typeof m.escapeFormulae=="boolean"&&m.escapeFormulae&&(ie=/^[=+\-@\t\r].*$/)}})(),new RegExp(C(T),"g"));if(typeof v=="string"&&(v=JSON.parse(v)),Array.isArray(v)){if(!v.length||Array.isArray(v[0]))return de(null,v,J);if(typeof v[0]=="object")return de(W||Object.keys(v[0]),v,J)}else if(typeof v=="object")return typeof v.data=="string"&&(v.data=JSON.parse(v.data)),Array.isArray(v.data)&&(v.fields||(v.fields=v.meta&&v.meta.fields||W),v.fields||(v.fields=Array.isArray(v.data[0])?v.fields:typeof v.data[0]=="object"?Object.keys(v.data[0]):[]),Array.isArray(v.data[0])||typeof v.data[0]=="object"||(v.data=[v.data])),de(v.fields||[],v.data||[],J);throw new Error("Unable to serialize unrecognized input");function de(ae,Y,Re){var Ie="",Ve=(typeof ae=="string"&&(ae=JSON.parse(ae)),typeof Y=="string"&&(Y=JSON.parse(Y)),Array.isArray(ae)&&0<ae.length),U=!Array.isArray(Y[0]);if(Ve&&f){for(var D=0;D<ae.length;D++)0<D&&(Ie+=y),Ie+=ne(ae[D],D);0<Y.length&&(Ie+=_)}for(var P=0;P<Y.length;P++){var F=(Ve?ae:Y[P]).length,O=!1,z=Ve?Object.keys(Y[P]).length===0:Y[P].length===0;if(Re&&!Ve&&(O=Re==="greedy"?Y[P].join("").trim()==="":Y[P].length===1&&Y[P][0].length===0),Re==="greedy"&&Ve){for(var X=[],H=0;H<F;H++){var re=U?ae[H]:H;X.push(Y[P][re])}O=X.join("").trim()===""}if(!O){for(var te=0;te<F;te++){0<te&&!z&&(Ie+=y);var ee=Ve&&U?ae[te]:te;Ie+=ne(Y[P][ee],te)}P<Y.length-1&&(!Re||0<F&&!z)&&(Ie+=_)}}return Ie}function ne(ae,Y){var Re,Ie;return ae==null?"":ae.constructor===Date?JSON.stringify(ae).slice(1,25):(Ie=!1,ie&&typeof ae=="string"&&ie.test(ae)&&(ae="'"+ae,Ie=!0),Re=ae.toString().replace($,E),(Ie=Ie||d===!0||typeof d=="function"&&d(ae,Y)||Array.isArray(d)&&d[Y]||((Ve,U)=>{for(var D=0;D<U.length;D++)if(-1<Ve.indexOf(U[D]))return!0;return!1})(Re,c.BAD_DELIMITERS)||-1<Re.indexOf(y)||Re.charAt(0)===" "||Re.charAt(Re.length-1)===" ")?T+Re+T:Re)}},c.RECORD_SEP="",c.UNIT_SEP="",c.BYTE_ORDER_MARK="\uFEFF",c.BAD_DELIMITERS=["\r",`
`,'"',c.BYTE_ORDER_MARK],c.WORKERS_SUPPORTED=!r&&!!e.Worker,c.NODE_STREAM_INPUT=1,c.LocalChunkSize=10485760,c.RemoteChunkSize=5242880,c.DefaultDelimiter=",",c.Parser=M,c.ParserHandle=A,c.NetworkStreamer=h,c.FileStreamer=g,c.StringStreamer=w,c.ReadableStreamStreamer=b,e.jQuery&&((t=e.jQuery).fn.parse=function(v){var m=v.config||{},d=[];return this.each(function(_){if(!(t(this).prop("tagName").toUpperCase()==="INPUT"&&t(this).attr("type").toLowerCase()==="file"&&e.FileReader)||!this.files||this.files.length===0)return!0;for(var T=0;T<this.files.length;T++)d.push({file:this.files[T],inputElem:this,instanceConfig:t.extend({},m)})}),f(),this;function f(){if(d.length===0)N(v.complete)&&v.complete();else{var _,T,E,J,W=d[0];if(N(v.before)){var ie=v.before(W.file,W.inputElem);if(typeof ie=="object"){if(ie.action==="abort")return _="AbortError",T=W.file,E=W.inputElem,J=ie.reason,void(N(v.error)&&v.error({name:_},T,E,J));if(ie.action==="skip")return void y();typeof ie.config=="object"&&(W.instanceConfig=t.extend(W.instanceConfig,ie.config))}else if(ie==="skip")return void y()}var $=W.instanceConfig.complete;W.instanceConfig.complete=function(de){N($)&&$(de,W.file,W.inputElem),y()},c.parse(W.file,W.instanceConfig)}}function y(){d.splice(0,1),f()}}),i&&(e.onmessage=function(v){v=v.data,c.WORKER_ID===void 0&&v&&(c.WORKER_ID=v.workerId),typeof v.input=="string"?e.postMessage({workerId:c.WORKER_ID,results:c.parse(v.input,v.config),finished:!0}):(e.File&&v.input instanceof File||v.input instanceof Object)&&(v=c.parse(v.input,v.config))&&e.postMessage({workerId:c.WORKER_ID,results:v,finished:!0})}),(h.prototype=Object.create(u.prototype)).constructor=h,(g.prototype=Object.create(u.prototype)).constructor=g,(w.prototype=Object.create(w.prototype)).constructor=w,(b.prototype=Object.create(u.prototype)).constructor=b,c})});/**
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
 */var Od=()=>{};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var Md=function(n){let e=[],t=0;for(let r=0;r<n.length;r++){let i=n.charCodeAt(r);i<128?e[t++]=i:i<2048?(e[t++]=i>>6|192,e[t++]=i&63|128):(i&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(i=65536+((i&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=i>>18|240,e[t++]=i>>12&63|128,e[t++]=i>>6&63|128,e[t++]=i&63|128):(e[t++]=i>>12|224,e[t++]=i>>6&63|128,e[t++]=i&63|128)}return e},$_=function(n){let e=[],t=0,r=0;for(;t<n.length;){let i=n[t++];if(i<128)e[r++]=String.fromCharCode(i);else if(i>191&&i<224){let s=n[t++];e[r++]=String.fromCharCode((i&31)<<6|s&63)}else if(i>239&&i<365){let s=n[t++],a=n[t++],c=n[t++],u=((i&7)<<18|(s&63)<<12|(a&63)<<6|c&63)-65536;e[r++]=String.fromCharCode(55296+(u>>10)),e[r++]=String.fromCharCode(56320+(u&1023))}else{let s=n[t++],a=n[t++];e[r++]=String.fromCharCode((i&15)<<12|(s&63)<<6|a&63)}}return e.join("")},Fd={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<n.length;i+=3){let s=n[i],a=i+1<n.length,c=a?n[i+1]:0,u=i+2<n.length,h=u?n[i+2]:0,g=s>>2,w=(s&3)<<4|c>>4,b=(c&15)<<2|h>>6,A=h&63;u||(A=64,a||(b=64)),r.push(t[g],t[w],t[b],t[A])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(Md(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):$_(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<n.length;){let s=t[n.charAt(i++)],c=i<n.length?t[n.charAt(i)]:0;++i;let h=i<n.length?t[n.charAt(i)]:64;++i;let w=i<n.length?t[n.charAt(i)]:64;if(++i,s==null||c==null||h==null||w==null)throw new Ja;let b=s<<2|c>>4;if(r.push(b),h!==64){let A=c<<4&240|h>>2;if(r.push(A),w!==64){let C=h<<6&192|w;r.push(C)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}},Ja=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},K_=function(n){let e=Md(n);return Fd.encodeByteArray(e,!0)},Pi=function(n){return K_(n).replace(/\./g,"")},Ks=function(n){try{return Fd.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */function Ud(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */var W_=()=>Ud().__FIREBASE_DEFAULTS__,H_=()=>{if(typeof process>"u"||typeof process.env>"u")return;let n=process.env.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},Q_=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=n&&Ks(n[1]);return e&&JSON.parse(e)},Ws=()=>{try{return Od()||W_()||H_()||Q_()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},Bd=n=>Ws()?.emulatorHosts?.[n],qd=n=>{let e=Bd(n);if(!e)return;let t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);let r=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),r]:[e.substring(0,t),r]},Xa=()=>Ws()?.config,jd=n=>Ws()?.[`_${n}`];/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $s=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,r))}}};/**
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
 */function qn(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Za(n){return(await fetch(n,{credentials:"include"})).ok}/**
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
 */function zd(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},r=e||"demo-project",i=n.iat||0,s=n.sub||n.user_id;if(!s)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let a={iss:`https://securetoken.google.com/${r}`,aud:r,iat:i,exp:i+3600,auth_time:i,sub:s,user_id:s,firebase:{sign_in_provider:"custom",identities:{}},...n};return[Pi(JSON.stringify(t)),Pi(JSON.stringify(a)),""].join(".")}var Ri={};function J_(){let n={prod:[],emulator:[]};for(let e of Object.keys(Ri))Ri[e]?n.emulator.push(e):n.prod.push(e);return n}function Y_(n){let e=document.getElementById(n),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",n),t=!0),{created:t,element:e}}var Vd=!1;function ec(n,e){if(typeof window>"u"||typeof document>"u"||!qn(window.location.host)||Ri[n]===e||Ri[n]||Vd)return;Ri[n]=e;function t(b){return`__firebase__banner__${b}`}let r="__firebase__banner",s=J_().prod.length>0;function a(){let b=document.getElementById(r);b&&b.remove()}function c(b){b.style.display="flex",b.style.background="#7faaf0",b.style.position="fixed",b.style.bottom="5px",b.style.left="5px",b.style.padding=".5em",b.style.borderRadius="5px",b.style.alignItems="center"}function u(b,A){b.setAttribute("width","24"),b.setAttribute("id",A),b.setAttribute("height","24"),b.setAttribute("viewBox","0 0 24 24"),b.setAttribute("fill","none"),b.style.marginLeft="-6px"}function h(){let b=document.createElement("span");return b.style.cursor="pointer",b.style.marginLeft="16px",b.style.fontSize="24px",b.innerHTML=" &times;",b.onclick=()=>{Vd=!0,a()},b}function g(b,A){b.setAttribute("id",A),b.innerText="Learn more",b.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",b.setAttribute("target","__blank"),b.style.paddingLeft="5px",b.style.textDecoration="underline"}function w(){let b=Y_(r),A=t("text"),C=document.getElementById(A)||document.createElement("span"),M=t("learnmore"),k=document.getElementById(M)||document.createElement("a"),q=t("preprendIcon"),S=document.getElementById(q)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(b.created){let L=b.element;c(L),g(k,M);let V=h();u(S,q),L.append(S,C,k,V),document.body.appendChild(L)}s?(C.innerText="Preview backend disconnected.",S.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(S.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,C.innerText="Preview backend running in this workspace."),C.setAttribute("id",A)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",w):w()}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function rt(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Gd(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(rt())}function X_(){let n=Ws()?.forceEnvironment;if(n==="node")return!0;if(n==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function $d(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Kd(){let n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function Wd(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Hd(){let n=rt();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function Qd(){return!X_()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function tc(){try{return typeof indexedDB=="object"}catch{return!1}}function Jd(){return new Promise((n,e)=>{try{let t=!0,r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),t||self.indexedDB.deleteDatabase(r),n(!0)},i.onupgradeneeded=()=>{t=!1},i.onerror=()=>{e(i.error?.message||"")}}catch(t){e(t)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Z_="FirebaseError",pt=class n extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=Z_,Object.setPrototypeOf(this,n.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Kt.prototype.create)}},Kt=class{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){let r=t[0]||{},i=`${this.service}/${e}`,s=this.errors[e],a=s?ey(s,r):"Error",c=`${this.serviceName}: ${a} (${i}).`;return new pt(i,c,r)}};function ey(n,e){return n.replace(ty,(t,r)=>{let i=e[r];return i!=null?String(i):`<${r}?>`})}var ty=/\{\$([^}]+)}/g;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */function Vt(n,e){if(n===e)return!0;let t=Object.keys(n),r=Object.keys(e);for(let i of t){if(!r.includes(i))return!1;let s=n[i],a=e[i];if(Ld(s)&&Ld(a)){if(!Vt(s,a))return!1}else if(s!==a)return!1}for(let i of r)if(!t.includes(i))return!1;return!0}function Ld(n){return n!==null&&typeof n=="object"}/**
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
 */function Hs(n){let e=[];for(let[t,r]of Object.entries(n))Array.isArray(r)?r.forEach(i=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function Ir(n){let e={};return n.replace(/^\?/,"").split("&").forEach(r=>{if(r){let[i,s]=r.split("=");e[decodeURIComponent(i)]=decodeURIComponent(s)}}),e}function vr(n){let e=n.indexOf("?");if(!e)return"";let t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Yd(n,e){let t=new Ya(n,e);return t.subscribe.bind(t)}var Ya=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,r){let i;if(e===void 0&&t===void 0&&r===void 0)throw new Error("Missing Observer.");ny(e,["next","error","complete"])?i=e:i={next:e,error:t,complete:r},i.next===void 0&&(i.next=Qa),i.error===void 0&&(i.error=Qa),i.complete===void 0&&(i.complete=Qa);let s=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),s}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function ny(n,e){if(typeof n!="object"||n===null)return!1;for(let t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function Qa(){}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var uT=14400*1e3;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */function Ge(n){return n&&n._delegate?n._delegate:n}var vt=class{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};/**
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
 */var jn="[DEFAULT]";/**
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
 */var nc=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let r=new $s;if(this.instancesDeferred.set(t,r),this.isInitialized(t)||this.shouldAutoInitialize())try{let i=this.getOrInitializeService({instanceIdentifier:t});i&&r.resolve(i)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){let t=this.normalizeInstanceIdentifier(e?.identifier),r=e?.optional??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(i){if(r)return null;throw i}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(iy(e))try{this.getOrInitializeService({instanceIdentifier:jn})}catch{}for(let[t,r]of this.instancesDeferred.entries()){let i=this.normalizeInstanceIdentifier(t);try{let s=this.getOrInitializeService({instanceIdentifier:i});r.resolve(s)}catch{}}}}clearInstance(e=jn){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=jn){return this.instances.has(e)}getOptions(e=jn){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let i=this.getOrInitializeService({instanceIdentifier:r,options:t});for(let[s,a]of this.instancesDeferred.entries()){let c=this.normalizeInstanceIdentifier(s);r===c&&a.resolve(i)}return i}onInit(e,t){let r=this.normalizeInstanceIdentifier(t),i=this.onInitCallbacks.get(r)??new Set;i.add(e),this.onInitCallbacks.set(r,i);let s=this.instances.get(r);return s&&e(s,r),()=>{i.delete(e)}}invokeOnInitCallbacks(e,t){let r=this.onInitCallbacks.get(t);if(r)for(let i of r)try{i(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:ry(e),options:t}),this.instances.set(e,r),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=jn){return this.component?this.component.multipleInstances?e:jn:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function ry(n){return n===jn?void 0:n}function iy(n){return n.instantiationMode==="EAGER"}/**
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
 */var Qs=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new nc(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var sy=[],ge;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(ge||(ge={}));var oy={debug:ge.DEBUG,verbose:ge.VERBOSE,info:ge.INFO,warn:ge.WARN,error:ge.ERROR,silent:ge.SILENT},ay=ge.INFO,cy={[ge.DEBUG]:"log",[ge.VERBOSE]:"log",[ge.INFO]:"info",[ge.WARN]:"warn",[ge.ERROR]:"error"},uy=(n,e,...t)=>{if(e<n.logLevel)return;let r=new Date().toISOString(),i=cy[e];if(i)console[i](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},fn=class{constructor(e){this.name=e,this._logLevel=ay,this._logHandler=uy,this._userLogHandler=null,sy.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in ge))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?oy[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,ge.DEBUG,...e),this._logHandler(this,ge.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,ge.VERBOSE,...e),this._logHandler(this,ge.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,ge.INFO,...e),this._logHandler(this,ge.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,ge.WARN,...e),this._logHandler(this,ge.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,ge.ERROR,...e),this._logHandler(this,ge.ERROR,...e)}};var ly=(n,e)=>e.some(t=>n instanceof t),Xd,Zd;function hy(){return Xd||(Xd=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function dy(){return Zd||(Zd=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var ef=new WeakMap,ic=new WeakMap,tf=new WeakMap,rc=new WeakMap,oc=new WeakMap;function fy(n){let e=new Promise((t,r)=>{let i=()=>{n.removeEventListener("success",s),n.removeEventListener("error",a)},s=()=>{t(Lt(n.result)),i()},a=()=>{r(n.error),i()};n.addEventListener("success",s),n.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&ef.set(t,n)}).catch(()=>{}),oc.set(e,n),e}function py(n){if(ic.has(n))return;let e=new Promise((t,r)=>{let i=()=>{n.removeEventListener("complete",s),n.removeEventListener("error",a),n.removeEventListener("abort",a)},s=()=>{t(),i()},a=()=>{r(n.error||new DOMException("AbortError","AbortError")),i()};n.addEventListener("complete",s),n.addEventListener("error",a),n.addEventListener("abort",a)});ic.set(n,e)}var sc={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return ic.get(n);if(e==="objectStoreNames")return n.objectStoreNames||tf.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Lt(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function nf(n){sc=n(sc)}function my(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let r=n.call(Js(this),e,...t);return tf.set(r,e.sort?e.sort():[e]),Lt(r)}:dy().includes(n)?function(...e){return n.apply(Js(this),e),Lt(ef.get(this))}:function(...e){return Lt(n.apply(Js(this),e))}}function gy(n){return typeof n=="function"?my(n):(n instanceof IDBTransaction&&py(n),ly(n,hy())?new Proxy(n,sc):n)}function Lt(n){if(n instanceof IDBRequest)return fy(n);if(rc.has(n))return rc.get(n);let e=gy(n);return e!==n&&(rc.set(n,e),oc.set(e,n)),e}var Js=n=>oc.get(n);function sf(n,e,{blocked:t,upgrade:r,blocking:i,terminated:s}={}){let a=indexedDB.open(n,e),c=Lt(a);return r&&a.addEventListener("upgradeneeded",u=>{r(Lt(a.result),u.oldVersion,u.newVersion,Lt(a.transaction),u)}),t&&a.addEventListener("blocked",u=>t(u.oldVersion,u.newVersion,u)),c.then(u=>{s&&u.addEventListener("close",()=>s()),i&&u.addEventListener("versionchange",h=>i(h.oldVersion,h.newVersion,h))}).catch(()=>{}),c}var _y=["get","getKey","getAll","getAllKeys","count"],yy=["put","add","delete","clear"],ac=new Map;function rf(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(ac.get(e))return ac.get(e);let t=e.replace(/FromIndex$/,""),r=e!==t,i=yy.includes(t);if(!(t in(r?IDBIndex:IDBObjectStore).prototype)||!(i||_y.includes(t)))return;let s=async function(a,...c){let u=this.transaction(a,i?"readwrite":"readonly"),h=u.store;return r&&(h=h.index(c.shift())),(await Promise.all([h[t](...c),i&&u.done]))[0]};return ac.set(e,s),s}nf(n=>({...n,get:(e,t,r)=>rf(e,t)||n.get(e,t,r),has:(e,t)=>!!rf(e,t)||n.has(e,t)}));/**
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
 */var uc=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(wy(t)){let r=t.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(t=>t).join(" ")}};function wy(n){return n.getComponent()?.type==="VERSION"}var lc="@firebase/app",of="0.14.6";/**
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
 */var Wt=new fn("@firebase/app"),Iy="@firebase/app-compat",vy="@firebase/analytics-compat",Ey="@firebase/analytics",Ty="@firebase/app-check-compat",by="@firebase/app-check",Ay="@firebase/auth",Sy="@firebase/auth-compat",Ry="@firebase/database",Py="@firebase/data-connect",ky="@firebase/database-compat",Cy="@firebase/functions",Dy="@firebase/functions-compat",Ny="@firebase/installations",xy="@firebase/installations-compat",Oy="@firebase/messaging",Vy="@firebase/messaging-compat",Ly="@firebase/performance",My="@firebase/performance-compat",Fy="@firebase/remote-config",Uy="@firebase/remote-config-compat",By="@firebase/storage",qy="@firebase/storage-compat",jy="@firebase/firestore",zy="@firebase/ai",Gy="@firebase/firestore-compat",$y="firebase",Ky="12.6.0";/**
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
 */var hc="[DEFAULT]",Wy={[lc]:"fire-core",[Iy]:"fire-core-compat",[Ey]:"fire-analytics",[vy]:"fire-analytics-compat",[by]:"fire-app-check",[Ty]:"fire-app-check-compat",[Ay]:"fire-auth",[Sy]:"fire-auth-compat",[Ry]:"fire-rtdb",[Py]:"fire-data-connect",[ky]:"fire-rtdb-compat",[Cy]:"fire-fn",[Dy]:"fire-fn-compat",[Ny]:"fire-iid",[xy]:"fire-iid-compat",[Oy]:"fire-fcm",[Vy]:"fire-fcm-compat",[Ly]:"fire-perf",[My]:"fire-perf-compat",[Fy]:"fire-rc",[Uy]:"fire-rc-compat",[By]:"fire-gcs",[qy]:"fire-gcs-compat",[jy]:"fire-fst",[Gy]:"fire-fst-compat",[zy]:"fire-vertex","fire-js":"fire-js",[$y]:"fire-js-all"};/**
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
 */var Ys=new Map,Hy=new Map,dc=new Map;function af(n,e){try{n.container.addComponent(e)}catch(t){Wt.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function mn(n){let e=n.name;if(dc.has(e))return Wt.debug(`There were multiple attempts to register component ${e}.`),!1;dc.set(e,n);for(let t of Ys.values())af(t,n);for(let t of Hy.values())af(t,n);return!0}function Xs(n,e){let t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function Et(n){return n==null?!1:n.settings!==void 0}/**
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
 */var Qy={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},pn=new Kt("app","Firebase",Qy);/**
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
 */var fc=class{constructor(e,t,r){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new vt("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw pn.create("app-deleted",{appName:this._name})}};/**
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
 */var Er=Ky;function gc(n,e={}){let t=n;typeof e!="object"&&(e={name:e});let r={name:hc,automaticDataCollectionEnabled:!0,...e},i=r.name;if(typeof i!="string"||!i)throw pn.create("bad-app-name",{appName:String(i)});if(t||(t=Xa()),!t)throw pn.create("no-options");let s=Ys.get(i);if(s){if(Vt(t,s.options)&&Vt(r,s.config))return s;throw pn.create("duplicate-app",{appName:i})}let a=new Qs(i);for(let u of dc.values())a.addComponent(u);let c=new fc(t,r,a);return Ys.set(i,c),c}function _c(n=hc){let e=Ys.get(n);if(!e&&n===hc&&Xa())return gc();if(!e)throw pn.create("no-app",{appName:n});return e}function Pt(n,e,t){let r=Wy[n]??n;t&&(r+=`-${t}`);let i=r.match(/\s|\//),s=e.match(/\s|\//);if(i||s){let a=[`Unable to register library "${r}" with version "${e}":`];i&&a.push(`library name "${r}" contains illegal characters (whitespace or "/")`),i&&s&&a.push("and"),s&&a.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Wt.warn(a.join(" "));return}mn(new vt(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}/**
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
 */var Jy="firebase-heartbeat-database",Yy=1,ki="firebase-heartbeat-store",cc=null;function hf(){return cc||(cc=sf(Jy,Yy,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(ki)}catch(t){console.warn(t)}}}}).catch(n=>{throw pn.create("idb-open",{originalErrorMessage:n.message})})),cc}async function Xy(n){try{let t=(await hf()).transaction(ki),r=await t.objectStore(ki).get(df(n));return await t.done,r}catch(e){if(e instanceof pt)Wt.warn(e.message);else{let t=pn.create("idb-get",{originalErrorMessage:e?.message});Wt.warn(t.message)}}}async function cf(n,e){try{let r=(await hf()).transaction(ki,"readwrite");await r.objectStore(ki).put(e,df(n)),await r.done}catch(t){if(t instanceof pt)Wt.warn(t.message);else{let r=pn.create("idb-set",{originalErrorMessage:t?.message});Wt.warn(r.message)}}}function df(n){return`${n.name}!${n.options.appId}`}/**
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
 */var Zy=1024,ew=30,pc=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new mc(t),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){try{let t=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),r=uf();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===r||this._heartbeatsCache.heartbeats.some(i=>i.date===r))return;if(this._heartbeatsCache.heartbeats.push({date:r,agent:t}),this._heartbeatsCache.heartbeats.length>ew){let i=nw(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(i,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){Wt.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";let e=uf(),{heartbeatsToSend:t,unsentEntries:r}=tw(this._heartbeatsCache.heartbeats),i=Pi(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,r.length>0?(this._heartbeatsCache.heartbeats=r,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(e){return Wt.warn(e),""}}};function uf(){return new Date().toISOString().substring(0,10)}function tw(n,e=Zy){let t=[],r=n.slice();for(let i of n){let s=t.find(a=>a.agent===i.agent);if(s){if(s.dates.push(i.date),lf(t)>e){s.dates.pop();break}}else if(t.push({agent:i.agent,dates:[i.date]}),lf(t)>e){t.pop();break}r=r.slice(1)}return{heartbeatsToSend:t,unsentEntries:r}}var mc=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return tc()?Jd().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await Xy(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){let r=await this.read();return cf(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){let r=await this.read();return cf(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}};function lf(n){return Pi(JSON.stringify({version:2,heartbeats:n})).length}function nw(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let r=1;r<n.length;r++)n[r].date<t&&(t=n[r].date,e=r);return e}/**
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
 */function rw(n){mn(new vt("platform-logger",e=>new uc(e),"PRIVATE")),mn(new vt("heartbeat",e=>new pc(e),"PRIVATE")),Pt(lc,of,n),Pt(lc,of,"esm2020"),Pt("fire-js","")}rw("");var iw="firebase",sw="12.6.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Pt(iw,sw,"app");var Zs;async function ow(n){if(Zs)return Zs;let e=await fetch(new URL("../daily/index.html",location.href),{referrerPolicy:"no-referrer"}),t=(await e.text()).match(/<script id="word-data"[^>]*>([^<]+)<\/script>/)?.[1];if(!e.ok||!t)throw Error("\uB370\uC77C\uB9AC \uAD50\uC7AC\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694.");return Zs=await yc(t,n),Zs}async function yc(n,e){let t=a=>Uint8Array.from(atob(a),c=>c.charCodeAt(0)),r=await crypto.subtle.importKey("raw",t(e.replace(/-/g,"+").replace(/_/g,"/")),"AES-GCM",!1,["decrypt"]),i=t(n),s=await crypto.subtle.decrypt({name:"AES-GCM",iv:i.slice(0,12)},r,i.slice(12));return JSON.parse(new TextDecoder().decode(s))}function aw(n,e,t){let r=e?.classes[0].subjects.find(h=>h.bookName===n.book&&h.unit===(n.baseUnit||n.unit)),i=e?.editions?.find(h=>h.name===n.book&&(h.editionId||h.updatedAt||h.fileName)===r?.edition),s=t[r?.bookKey||n.book],a=i?.db||(!r||s?.source===r.edition)&&s?.db,c={words:n.words,count:n.words.length};if(!a)return c;let u=[];for(let[h,g]of n.ranges||[[n.start,n.end]]){if(!Number.isInteger(h)||!Number.isInteger(g)||h<1||g<h||g-h>1e3)return c;for(let w=h;w<=g;w++){if(!Array.isArray(a[w]))return c;u.push(...a[w])}}return n.words.every(([h,g])=>u.some(w=>w[0]===h&&w[1]===g))?{...c,words:u}:c}async function ff(n,e,t){if(!n.length)return[];let r=await ow(t);return n.map(i=>aw(i,e,r))}function Ci(n){let e=Array.from(n);for(let t=e.length-1;t>0;t--){let r=Math.floor(Math.random()*(t+1));[e[t],e[r]]=[e[r],e[t]]}return e}var Di=n=>n.trim().toLowerCase();function pf(n){let e=new Map;for(let{words:t}of n)for(let[r,i]of t){let s=Di(r);e.has(s)||e.set(s,new Set),e.get(s).add(i)}return e}function Tr(n,e=[]){let t=pf(n),r=[];for(let{words:s,count:a}of n){let c=new Set(s.map(w=>w[1])),u=new Map(Ci(s).map(w=>[Di(w[0]),w])),h=Ci(u.values()),g=h.slice(0,a);if(h.length>a&&g.every(([w])=>e.some(b=>b.word===w))){let w=h.slice(a).find(([b])=>!e.some(A=>A.word===b));w&&(g[0]=w)}for(let[w,b]of g){let A=Ci(c).filter(C=>!t.get(Di(w)).has(C));if(!A.length)throw Error("\uAC1D\uAD00\uC2DD \uBCF4\uAE30\uB97C \uB9CC\uB4E4 \uC218 \uC788\uB3C4\uB85D \uB2E4\uB978 \uB73B\uC774 \uC788\uB294 \uBC94\uC704\uB97C \uC120\uD0DD\uD558\uC138\uC694.");r.push({word:w,choices:Ci([b,...A.slice(0,3)])})}}let i=Ci(r);return i.length>1&&i.every((s,a)=>s.word===e[a]?.word)&&i.push(i.shift()),i}function mf(n,e,{groups:t,key:r}={}){let i=t&&pf(t),s=[];return n.forEach((a,c)=>{let u=Number.isInteger(e[c])?a.choices[e[c]]??null:null,h=i?a.choices.find(w=>i.get(Di(a.word))?.has(w))??null:a.choices[r?.[c]]??null;(i?u!==null&&!!i.get(Di(a.word))?.has(u):Number.isInteger(e[c])&&e[c]===r?.[c])||s.push({word:a.word,chosen:u,answer:h})}),s}/**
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
 */function Cf(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var Df=Cf,Nf=new Kt("auth","Firebase",Cf());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ro=new fn("@firebase/auth");function cw(n,...e){ro.logLevel<=ge.WARN&&ro.warn(`Auth (${Er}): ${n}`,...e)}function to(n,...e){ro.logLevel<=ge.ERROR&&ro.error(`Auth (${Er}): ${n}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ht(n,...e){throw zc(n,...e)}function br(n,...e){return zc(n,...e)}function xf(n,e,t){let r={...Df(),[e]:t};return new Kt("auth","Firebase",r).create(e,{appName:n.name})}function Gn(n){return xf(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function zc(n,...e){if(typeof n!="string"){let t=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=n.name),n._errorFactory.create(t,...r)}return Nf.create(n,...e)}function ce(n,e,...t){if(!n)throw zc(e,...t)}function Mt(n){let e="INTERNAL ASSERTION FAILED: "+n;throw to(e),new Error(e)}function $n(n,e){n||Mt(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function uw(){return gf()==="http:"||gf()==="https:"}function gf(){return typeof self<"u"&&self.location?.protocol||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function lw(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(uw()||Kd()||"connection"in navigator)?navigator.onLine:!0}function hw(){if(typeof navigator>"u")return null;let n=navigator;return n.languages&&n.languages[0]||n.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Kn=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,$n(t>e,"Short delay should be less than long delay!"),this.isMobile=Gd()||Wd()}get(){return lw()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function dw(n,e){$n(n.emulator,"Emulator should always be set here");let{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var io=class{static initialize(e,t,r){this.fetchImpl=e,t&&(this.headersImpl=t),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Mt("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Mt("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Mt("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fw={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var pw=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],mw=new Kn(3e4,6e4);function Xe(n,e){return n.tenantId&&!e.tenantId?{...e,tenantId:n.tenantId}:e}async function ut(n,e,t,r,i={}){return Of(n,i,async()=>{let s={},a={};r&&(e==="GET"?a=r:s={body:JSON.stringify(r)});let c=Hs({key:n.config.apiKey,...a}).slice(1),u=await n._getAdditionalHeaders();u["Content-Type"]="application/json",n.languageCode&&(u["X-Firebase-Locale"]=n.languageCode);let h={method:e,headers:u,...s};return $d()||(h.referrerPolicy="no-referrer"),n.emulatorConfig&&qn(n.emulatorConfig.host)&&(h.credentials="include"),io.fetch()(await Vf(n,n.config.apiHost,t,c),h)})}async function Of(n,e,t){n._canInitEmulator=!1;let r={...fw,...e};try{let i=new bc(n),s=await Promise.race([t(),i.promise]);i.clearNetworkTimeout();let a=await s.json();if("needConfirmation"in a)throw xi(n,"account-exists-with-different-credential",a);if(s.ok&&!("errorMessage"in a))return a;{let c=s.ok?a.errorMessage:a.error.message,[u,h]=c.split(" : ");if(u==="FEDERATED_USER_ID_ALREADY_LINKED")throw xi(n,"credential-already-in-use",a);if(u==="EMAIL_EXISTS")throw xi(n,"email-already-in-use",a);if(u==="USER_DISABLED")throw xi(n,"user-disabled",a);let g=r[u]||u.toLowerCase().replace(/[_\s]+/g,"-");if(h)throw xf(n,g,h);Ht(n,g)}}catch(i){if(i instanceof pt)throw i;Ht(n,"network-request-failed",{message:String(i)})}}async function Yn(n,e,t,r,i={}){let s=await ut(n,e,t,r,i);return"mfaPendingCredential"in s&&Ht(n,"multi-factor-auth-required",{_serverResponse:s}),s}async function Vf(n,e,t,r){let i=`${e}${t}?${r}`,s=n,a=s.config.emulator?dw(n.config,i):`${n.config.apiScheme}://${i}`;return pw.includes(t)&&(await s._persistenceManagerAvailable,s._getPersistenceType()==="COOKIE")?s._getPersistence()._getFinalTarget(a).toString():a}function gw(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var bc=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,r)=>{this.timer=setTimeout(()=>r(br(this.auth,"network-request-failed")),mw.get())})}};function xi(n,e,t){let r={appName:n.name};t.email&&(r.email=t.email),t.phoneNumber&&(r.phoneNumber=t.phoneNumber);let i=br(n,e,r);return i.customData._tokenResponse=t,i}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _f(n){return n!==void 0&&n.enterprise!==void 0}var so=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return gw(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Lf(n,e){return ut(n,"GET","/v2/recaptchaConfig",Xe(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function _w(n,e){return ut(n,"POST","/v1/accounts:delete",e)}async function oo(n,e){return ut(n,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Oi(n){if(n)try{let e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Mf(n,e=!1){let t=Ge(n),r=await t.getIdToken(e),i=Gc(r);ce(i&&i.exp&&i.auth_time&&i.iat,t.auth,"internal-error");let s=typeof i.firebase=="object"?i.firebase:void 0,a=s?.sign_in_provider;return{claims:i,token:r,authTime:Oi(wc(i.auth_time)),issuedAtTime:Oi(wc(i.iat)),expirationTime:Oi(wc(i.exp)),signInProvider:a||null,signInSecondFactor:s?.sign_in_second_factor||null}}function wc(n){return Number(n)*1e3}function Gc(n){let[e,t,r]=n.split(".");if(e===void 0||t===void 0||r===void 0)return to("JWT malformed, contained fewer than 3 sections"),null;try{let i=Ks(t);return i?JSON.parse(i):(to("Failed to decode base64 JWT payload"),null)}catch(i){return to("Caught error parsing JWT payload as JSON",i?.toString()),null}}function yf(n){let e=Gc(n);return ce(e,"internal-error"),ce(typeof e.exp<"u","internal-error"),ce(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Fi(n,e,t=!1){if(t)return e;try{return await e}catch(r){throw r instanceof pt&&yw(r)&&n.auth.currentUser===n&&await n.auth.signOut(),r}}function yw({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ac=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){if(e){let t=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),t}else{this.errorBackoff=3e4;let r=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,r)}}schedule(e=!1){if(!this.isRunning)return;let t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){e?.code==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ui=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=Oi(this.lastLoginAt),this.creationTime=Oi(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};/**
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
 */async function ao(n){let e=n.auth,t=await n.getIdToken(),r=await Fi(n,oo(e,{idToken:t}));ce(r?.users.length,e,"internal-error");let i=r.users[0];n._notifyReloadListener(i);let s=i.providerUserInfo?.length?Uf(i.providerUserInfo):[],a=ww(n.providerData,s),c=n.isAnonymous,u=!(n.email&&i.passwordHash)&&!a?.length,h=c?u:!1,g={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:a,metadata:new Ui(i.createdAt,i.lastLoginAt),isAnonymous:h};Object.assign(n,g)}async function Ff(n){let e=Ge(n);await ao(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function ww(n,e){return[...n.filter(r=>!e.some(i=>i.providerId===r.providerId)),...e]}function Uf(n){return n.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Iw(n,e){let t=await Of(n,{},async()=>{let r=Hs({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:s}=n.config,a=await Vf(n,i,"/v1/token",`key=${s}`),c=await n._getAdditionalHeaders();c["Content-Type"]="application/x-www-form-urlencoded";let u={method:"POST",headers:c,body:r};return n.emulatorConfig&&qn(n.emulatorConfig.host)&&(u.credentials="include"),io.fetch()(a,u)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function vw(n,e){return ut(n,"POST","/v2/accounts:revokeToken",Xe(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vi=class n{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){ce(e.idToken,"internal-error"),ce(typeof e.idToken<"u","internal-error"),ce(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):yf(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){ce(e.length!==0,"internal-error");let t=yf(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(ce(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:r,refreshToken:i,expiresIn:s}=await Iw(e,t);this.updateTokensAndExpiration(r,i,Number(s))}updateTokensAndExpiration(e,t,r){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,t){let{refreshToken:r,accessToken:i,expirationTime:s}=t,a=new n;return r&&(ce(typeof r=="string","internal-error",{appName:e}),a.refreshToken=r),i&&(ce(typeof i=="string","internal-error",{appName:e}),a.accessToken=i),s&&(ce(typeof s=="number","internal-error",{appName:e}),a.expirationTime=s),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new n,this.toJSON())}_performRefresh(){return Mt("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gn(n,e){ce(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}var _n=class n{constructor({uid:e,auth:t,stsTokenManager:r,...i}){this.providerId="firebase",this.proactiveRefresh=new Ac(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new Ui(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){let t=await Fi(this,this.stsTokenManager.getToken(this.auth,e));return ce(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return Mf(this,e)}reload(){return Ff(this)}_assign(e){this!==e&&(ce(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){let t=new n({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){ce(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),t&&await ao(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Et(this.auth.app))return Promise.reject(Gn(this.auth));let e=await this.getIdToken();return await Fi(this,_w(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){let r=t.displayName??void 0,i=t.email??void 0,s=t.phoneNumber??void 0,a=t.photoURL??void 0,c=t.tenantId??void 0,u=t._redirectEventId??void 0,h=t.createdAt??void 0,g=t.lastLoginAt??void 0,{uid:w,emailVerified:b,isAnonymous:A,providerData:C,stsTokenManager:M}=t;ce(w&&M,e,"internal-error");let k=Vi.fromJSON(this.name,M);ce(typeof w=="string",e,"internal-error"),gn(r,e.name),gn(i,e.name),ce(typeof b=="boolean",e,"internal-error"),ce(typeof A=="boolean",e,"internal-error"),gn(s,e.name),gn(a,e.name),gn(c,e.name),gn(u,e.name),gn(h,e.name),gn(g,e.name);let q=new n({uid:w,auth:e,email:i,emailVerified:b,displayName:r,isAnonymous:A,photoURL:a,phoneNumber:s,tenantId:c,stsTokenManager:k,createdAt:h,lastLoginAt:g});return C&&Array.isArray(C)&&(q.providerData=C.map(S=>({...S}))),u&&(q._redirectEventId=u),q}static async _fromIdTokenResponse(e,t,r=!1){let i=new Vi;i.updateFromServerResponse(t);let s=new n({uid:t.localId,auth:e,stsTokenManager:i,isAnonymous:r});return await ao(s),s}static async _fromGetAccountInfoResponse(e,t,r){let i=t.users[0];ce(i.localId!==void 0,"internal-error");let s=i.providerUserInfo!==void 0?Uf(i.providerUserInfo):[],a=!(i.email&&i.passwordHash)&&!s?.length,c=new Vi;c.updateFromIdToken(r);let u=new n({uid:i.localId,auth:e,stsTokenManager:c,isAnonymous:a}),h={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:s,metadata:new Ui(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!s?.length};return Object.assign(u,h),u}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wf=new Map;function zn(n){$n(n instanceof Function,"Expected a class definition");let e=wf.get(n);return e?($n(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,wf.set(n,e),e)}/**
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
 */var co=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};co.type="NONE";var Sc=co;/**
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
 */function Ic(n,e,t){return`firebase:${n}:${e}:${t}`}var uo=class n{constructor(e,t,r){this.persistence=e,this.auth=t,this.userKey=r;let{config:i,name:s}=this.auth;this.fullUserKey=Ic(this.userKey,i.apiKey,s),this.fullPersistenceKey=Ic("persistence",i.apiKey,s),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await oo(this.auth,{idToken:e}).catch(()=>{});return t?_n._fromGetAccountInfoResponse(this.auth,t,e):null}return _n._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,r="authUser"){if(!t.length)return new n(zn(Sc),e,r);let i=(await Promise.all(t.map(async h=>{if(await h._isAvailable())return h}))).filter(h=>h),s=i[0]||zn(Sc),a=Ic(r,e.config.apiKey,e.name),c=null;for(let h of t)try{let g=await h._get(a);if(g){let w;if(typeof g=="string"){let b=await oo(e,{idToken:g}).catch(()=>{});if(!b)break;w=await _n._fromGetAccountInfoResponse(e,b,g)}else w=_n._fromJSON(e,g);h!==s&&(c=w),s=h;break}}catch{}let u=i.filter(h=>h._shouldAllowMigration);return!s._shouldAllowMigration||!u.length?new n(s,e,r):(s=u[0],c&&await s._set(a,c.toJSON()),await Promise.all(t.map(async h=>{if(h!==s)try{await h._remove(a)}catch{}})),new n(s,e,r))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function If(n){let e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(Bf(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Ew(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(jf(e))return"Blackberry";if(zf(e))return"Webos";if(Tw(e))return"Safari";if((e.includes("chrome/")||bw(e))&&!e.includes("edge/"))return"Chrome";if(qf(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=n.match(t);if(r?.length===2)return r[1]}return"Other"}function Ew(n=rt()){return/firefox\//i.test(n)}function Tw(n=rt()){let e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function bw(n=rt()){return/crios\//i.test(n)}function Bf(n=rt()){return/iemobile/i.test(n)}function qf(n=rt()){return/android/i.test(n)}function jf(n=rt()){return/blackberry/i.test(n)}function zf(n=rt()){return/webos/i.test(n)}function Aw(n=rt()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function Sw(){return Hd()&&document.documentMode===10}function Rw(n=rt()){return Aw(n)||qf(n)||zf(n)||jf(n)||/windows phone/i.test(n)||Bf(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Gf(n,e=[]){let t;switch(n){case"Browser":t=If(rt());break;case"Worker":t=`${If(rt())}-${n}`;break;default:t=n}let r=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Er}/${r}`}/**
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
 */var Rc=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let r=s=>new Promise((a,c)=>{try{let u=e(s);a(u)}catch(u){c(u)}});r.onAbort=t,this.queue.push(r);let i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let r of this.queue)await r(e),r.onAbort&&t.push(r.onAbort)}catch(r){t.reverse();for(let i of t)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r?.message})}}};/**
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
 */async function Pw(n,e={}){return ut(n,"GET","/v2/passwordPolicy",Xe(n,e))}/**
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
 */var kw=6,Pc=class{constructor(e){let t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??kw,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join("")??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){let t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){let r=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;r&&(t.meetsMinPasswordLength=e.length>=r),i&&(t.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let r;for(let i=0;i<e.length;i++)r=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(t,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,t,r,i,s){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=s))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var kc=class{constructor(e,t,r,i){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=r,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new lo(this),this.idTokenSubscription=new lo(this),this.beforeStateQueue=new Rc(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Nf,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise(s=>this._resolvePersistenceManagerAvailable=s)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=zn(t)),this._initializationPromise=this.queue(async()=>{if(!this._deleted&&(this.persistenceManager=await uo.create(this,e),this._resolvePersistenceManagerAvailable?.(),!this._deleted)){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=this.currentUser?.uid||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{let t=await oo(this,{idToken:e}),r=await _n._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(r)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if(Et(this.app)){let s=this.app.settings.authIdToken;return s?new Promise(a=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(s).then(a,a))}):this.directlySetCurrentUser(null)}let t=await this.assertedPersistence.getCurrentUser(),r=t,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let s=this.redirectUser?._redirectEventId,a=r?._redirectEventId,c=await this.tryRedirectSignIn(e);(!s||s===a)&&c?.user&&(r=c.user,i=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(r)}catch(s){r=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(s))}return r?this.reloadAndSetCurrentUserOrClear(r):this.directlySetCurrentUser(null)}return ce(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r):this.reloadAndSetCurrentUserOrClear(r)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await ao(e)}catch(t){if(t?.code!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=hw()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Et(this.app))return Promise.reject(Gn(this));let t=e?Ge(e):null;return t&&ce(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&ce(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Et(this.app)?Promise.reject(Gn(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Et(this.app)?Promise.reject(Gn(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(zn(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await Pw(this),t=new Pc(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new Kt("auth","Firebase",e())}onAuthStateChanged(e,t,r){return this.registerStateListener(this.authStateSubscription,e,t,r)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,r){return this.registerStateListener(this.idTokenSubscription,e,t,r)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let r=this.onAuthStateChanged(()=>{r(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(r.tenantId=this.tenantId),await vw(this,r)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,t){let r=await this.getOrInitRedirectPersistenceManager(t);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&zn(e)||this._popupRedirectResolver;ce(t,this,"argument-error"),this.redirectPersistenceManager=await uo.create(this,[zn(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);let e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,r,i){if(this._deleted)return()=>{};let s=typeof t=="function"?t:t.next.bind(t),a=!1,c=this._isInitialized?Promise.resolve():this._initializationPromise;if(ce(c,this,"internal-error"),c.then(()=>{a||s(this.currentUser)}),typeof t=="function"){let u=e.addObserver(t,r,i);return()=>{a=!0,u()}}else{let u=e.addObserver(t);return()=>{a=!0,u()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return ce(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=Gf(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){let e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);let t=await this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader();t&&(e["X-Firebase-Client"]=t);let r=await this._getAppCheckToken();return r&&(e["X-Firebase-AppCheck"]=r),e}async _getAppCheckToken(){if(Et(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let e=await this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken();return e?.error&&cw(`Error while retrieving App Check token: ${e.error}`),e?.token}};function Rr(n){return Ge(n)}var lo=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=Yd(t=>this.observer=t)}get next(){return ce(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $c={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function Cw(n){$c=n}function Dw(n){return $c.loadJS(n)}function Nw(){return $c.recaptchaEnterpriseScript}function xw(n){return`__${n}${Math.floor(Math.random()*1e6)}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Cc=class{constructor(){this.enterprise=new Dc}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},Dc=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};var Ow="recaptcha-enterprise",Li="NO_RECAPTCHA",ho=class{constructor(e){this.type=Ow,this.auth=Rr(e)}async verify(e="verify",t=!1){async function r(s){if(!t){if(s.tenantId==null&&s._agentRecaptchaConfig!=null)return s._agentRecaptchaConfig.siteKey;if(s.tenantId!=null&&s._tenantRecaptchaConfigs[s.tenantId]!==void 0)return s._tenantRecaptchaConfigs[s.tenantId].siteKey}return new Promise(async(a,c)=>{Lf(s,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(u=>{if(u.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{let h=new so(u);return s.tenantId==null?s._agentRecaptchaConfig=h:s._tenantRecaptchaConfigs[s.tenantId]=h,a(h.siteKey)}}).catch(u=>{c(u)})})}function i(s,a,c){let u=window.grecaptcha;_f(u)?u.enterprise.ready(()=>{u.enterprise.execute(s,{action:e}).then(h=>{a(h)}).catch(()=>{a(Li)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new Cc().execute("siteKey",{action:"verify"}):new Promise((s,a)=>{r(this.auth).then(c=>{if(!t&&_f(window.grecaptcha))i(c,s,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let u=Nw();u.length!==0&&(u+=c),Dw(u).then(()=>{i(c,s,a)}).catch(h=>{a(h)})}}).catch(c=>{a(c)})})}};async function Ni(n,e,t,r=!1,i=!1){let s=new ho(n),a;if(i)a=Li;else try{a=await s.verify(t)}catch{a=await s.verify(t,!0)}let c={...e};if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in c){let u=c.phoneEnrollmentInfo.phoneNumber,h=c.phoneEnrollmentInfo.recaptchaToken;Object.assign(c,{phoneEnrollmentInfo:{phoneNumber:u,recaptchaToken:h,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in c){let u=c.phoneSignInInfo.recaptchaToken;Object.assign(c,{phoneSignInInfo:{recaptchaToken:u,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return c}return r?Object.assign(c,{captchaResp:a}):Object.assign(c,{captchaResponse:a}),Object.assign(c,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(c,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),c}async function Mi(n,e,t,r,i){if(i==="EMAIL_PASSWORD_PROVIDER")if(n._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let s=await Ni(n,e,t,t==="getOobCode");return r(n,s)}else return r(n,e).catch(async s=>{if(s.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let a=await Ni(n,e,t,t==="getOobCode");return r(n,a)}else return Promise.reject(s)});else if(i==="PHONE_PROVIDER")if(n._getRecaptchaConfig()?.isProviderEnabled("PHONE_PROVIDER")){let s=await Ni(n,e,t);return r(n,s).catch(async a=>{if(n._getRecaptchaConfig()?.getProviderEnforcementState("PHONE_PROVIDER")==="AUDIT"&&(a.code==="auth/missing-recaptcha-token"||a.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let c=await Ni(n,e,t,!1,!0);return r(n,c)}return Promise.reject(a)})}else{let s=await Ni(n,e,t,!1,!0);return r(n,s)}else return Promise.reject(i+" provider is not supported.")}async function Vw(n){let e=Rr(n),t=await Lf(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),r=new so(t);e.tenantId==null?e._agentRecaptchaConfig=r:e._tenantRecaptchaConfigs[e.tenantId]=r,r.isAnyProviderEnabled()&&new ho(e).verify()}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Kc(n,e){let t=Xs(n,"auth");if(t.isInitialized()){let i=t.getImmediate(),s=t.getOptions();if(Vt(s,e??{}))return i;Ht(i,"already-initialized")}return t.initialize({options:e})}function Lw(n,e){let t=e?.persistence||[],r=(Array.isArray(t)?t:[t]).map(zn);e?.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(r,e?.popupRedirectResolver)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Wn=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return Mt("not implemented")}_getIdTokenResponse(e){return Mt("not implemented")}_linkToIdToken(e,t){return Mt("not implemented")}_getReauthenticationResolver(e){return Mt("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Mw(n,e){return ut(n,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Fw(n,e){return Yn(n,"POST","/v1/accounts:signInWithPassword",Xe(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Uw(n,e){return Yn(n,"POST","/v1/accounts:signInWithEmailLink",Xe(n,e))}async function Bw(n,e){return Yn(n,"POST","/v1/accounts:signInWithEmailLink",Xe(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Bi=class n extends Wn{constructor(e,t,r,i=null){super("password",r),this._email=e,this._password=t,this._tenantId=i}static _fromEmailAndPassword(e,t){return new n(e,t,"password")}static _fromEmailAndCode(e,t,r=null){return new n(e,t,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Mi(e,t,"signInWithPassword",Fw,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return Uw(e,{email:this._email,oobCode:this._password});default:Ht(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let r={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Mi(e,r,"signUpPassword",Mw,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return Bw(e,{idToken:t,email:this._email,oobCode:this._password});default:Ht(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ar(n,e){return Yn(n,"POST","/v1/accounts:signInWithIdp",Xe(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qw="http://localhost",Hn=class n extends Wn{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new n(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):Ht("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:i,...s}=t;if(!r||!i)return null;let a=new n(r,i);return a.idToken=s.idToken||void 0,a.accessToken=s.accessToken||void 0,a.secret=s.secret,a.nonce=s.nonce,a.pendingToken=s.pendingToken||null,a}_getIdTokenResponse(e){let t=this.buildRequest();return Ar(e,t)}_linkToIdToken(e,t){let r=this.buildRequest();return r.idToken=t,Ar(e,r)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,Ar(e,t)}buildRequest(){let e={requestUri:qw,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=Hs(t)}return e}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function vf(n,e){return ut(n,"POST","/v1/accounts:sendVerificationCode",Xe(n,e))}async function jw(n,e){return Yn(n,"POST","/v1/accounts:signInWithPhoneNumber",Xe(n,e))}async function zw(n,e){let t=await Yn(n,"POST","/v1/accounts:signInWithPhoneNumber",Xe(n,e));if(t.temporaryProof)throw xi(n,"account-exists-with-different-credential",t);return t}var Gw={USER_NOT_FOUND:"user-not-found"};async function $w(n,e){let t={...e,operation:"REAUTH"};return Yn(n,"POST","/v1/accounts:signInWithPhoneNumber",Xe(n,t),Gw)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qi=class n extends Wn{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new n({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new n({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return jw(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return zw(e,{idToken:t,...this._makeVerificationRequest()})}_getReauthenticationResolver(e){return $w(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:r,verificationCode:i}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:r,code:i}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:r,phoneNumber:i,temporaryProof:s}=e;return!r&&!t&&!i&&!s?null:new n({verificationId:t,verificationCode:r,phoneNumber:i,temporaryProof:s})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Kw(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function Ww(n){let e=Ir(vr(n)).link,t=e?Ir(vr(e)).deep_link_id:null,r=Ir(vr(n)).deep_link_id;return(r?Ir(vr(r)).link:null)||r||t||e||n}var fo=class n{constructor(e){let t=Ir(vr(e)),r=t.apiKey??null,i=t.oobCode??null,s=Kw(t.mode??null);ce(r&&i&&s,"argument-error"),this.apiKey=r,this.operation=s,this.code=i,this.continueUrl=t.continueUrl??null,this.languageCode=t.lang??null,this.tenantId=t.tenantId??null}static parseLink(e){let t=Ww(e);try{return new n(t)}catch{return null}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qn=class n{constructor(){this.providerId=n.PROVIDER_ID}static credential(e,t){return Bi._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let r=fo.parseLink(t);return ce(r,"argument-error"),Bi._fromEmailAndCode(e,r.code,r.tenantId)}};Qn.PROVIDER_ID="password";Qn.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Qn.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Nc=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};/**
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
 */var Sr=class extends Nc{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ji=class n extends Sr{constructor(){super("facebook.com")}static credential(e){return Hn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};ji.FACEBOOK_SIGN_IN_METHOD="facebook.com";ji.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zi=class n extends Sr{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return Hn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:r}=e;if(!t&&!r)return null;try{return n.credential(t,r)}catch{return null}}};zi.GOOGLE_SIGN_IN_METHOD="google.com";zi.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Gi=class n extends Sr{constructor(){super("github.com")}static credential(e){return Hn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};Gi.GITHUB_SIGN_IN_METHOD="github.com";Gi.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var $i=class n extends Sr{constructor(){super("twitter.com")}static credential(e,t){return Hn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:r}=e;if(!t||!r)return null;try{return n.credential(t,r)}catch{return null}}};$i.TWITTER_SIGN_IN_METHOD="twitter.com";$i.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var Ki=class n{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,r,i=!1){let s=await _n._fromIdTokenResponse(e,r,i),a=Ef(r);return new n({user:s,providerId:a,_tokenResponse:r,operationType:t})}static async _forOperation(e,t,r){await e._updateTokensIfNecessary(r,!0);let i=Ef(r);return new n({user:e,providerId:i,_tokenResponse:r,operationType:t})}};function Ef(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var xc=class n extends pt{constructor(e,t,r,i){super(t.code,t.message),this.operationType=r,this.user=i,Object.setPrototypeOf(this,n.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,t,r,i){return new n(e,t,r,i)}};function $f(n,e,t,r){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(s=>{throw s.code==="auth/multi-factor-auth-required"?xc._fromErrorAndOperation(n,s,e,r):s})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */async function Hw(n,e,t=!1){let r=await Fi(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return Ki._forOperation(n,"link",r)}/**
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
 */async function Qw(n,e,t=!1){let{auth:r}=n;if(Et(r.app))return Promise.reject(Gn(r));let i="reauthenticate";try{let s=await Fi(n,$f(r,i,e,n),t);ce(s.idToken,r,"internal-error");let a=Gc(s.idToken);ce(a,r,"internal-error");let{sub:c}=a;return ce(n.uid===c,r,"user-mismatch"),Ki._forOperation(n,i,s)}catch(s){throw s?.code==="auth/user-not-found"&&Ht(r,"user-mismatch"),s}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Kf(n,e,t=!1){if(Et(n.app))return Promise.reject(Gn(n));let r="signIn",i=await $f(n,r,e),s=await Ki._fromIdTokenResponse(n,r,i);return t||await n._updateCurrentUser(s.user),s}async function Wf(n,e){return Kf(Rr(n),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */async function Jw(n){let e=Rr(n);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}function Wc(n,e,t){return Et(n.app)?Promise.reject(Gn(n)):Wf(Ge(n),Qn.credential(e,t)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&Jw(n),r})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */function Hc(n){return Ge(n).signOut()}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */function Tf(n,e){return ut(n,"POST","/v2/accounts/mfaEnrollment:start",Xe(n,e))}function Yw(n,e){return ut(n,"POST","/v2/accounts/mfaEnrollment:finalize",Xe(n,e))}function Xw(n,e){return ut(n,"POST","/v2/accounts/mfaEnrollment:start",Xe(n,e))}function Zw(n,e){return ut(n,"POST","/v2/accounts/mfaEnrollment:finalize",Xe(n,e))}var po="__sak";/**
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
 */var mo=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(po,"1"),this.storage.removeItem(po),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var eI=1e3,tI=10,Oc=class extends mo{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=Rw(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let r=this.storage.getItem(t),i=this.localCache[t];r!==i&&e(t,i,r)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,c,u)=>{this.notifyListeners(a,u)});return}let r=e.key;t?this.detachListener():this.stopPolling();let i=()=>{let a=this.storage.getItem(r);!t&&this.localCache[r]===a||this.notifyListeners(r,a)},s=this.storage.getItem(r);Sw()&&s!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,tI):i()}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let i of Array.from(r))i(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:r}),!0)})},eI)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};Oc.type="LOCAL";/**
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
 */var nI=1e3;function vc(n){let e=n.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),t=RegExp(`${e}=([^;]+)`);return document.cookie.match(t)?.[1]??null}function Ec(n){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${n.split(":")[3]}`}var Vc=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:navigator.cookieEnabled??!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=Ec(e);return window.cookieStore?(await window.cookieStore.get(t))?.value:vc(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let r=Ec(e);document.cookie=`${r}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let r=Ec(e);if(window.cookieStore){let c=(h=>{let g=h.changed.find(b=>b.name===r);g&&t(g.value),h.deleted.find(b=>b.name===r)&&t(null)}),u=()=>window.cookieStore.removeEventListener("change",c);return this.listenerUnsubscribes.set(t,u),window.cookieStore.addEventListener("change",c)}let i=vc(r),s=setInterval(()=>{let c=vc(r);c!==i&&(t(c),i=c)},nI),a=()=>clearInterval(s);this.listenerUnsubscribes.set(t,a)}_removeListener(e,t){let r=this.listenerUnsubscribes.get(t);r&&(r(),this.listenerUnsubscribes.delete(t))}};Vc.type="COOKIE";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var go=class extends mo{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};go.type="SESSION";var Qc=go;/**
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
 */function rI(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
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
 */var _o=class n{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(i=>i.isListeningto(e));if(t)return t;let r=new n(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:r,eventType:i,data:s}=t.data,a=this.handlersMap[i];if(!a?.size)return;t.ports[0].postMessage({status:"ack",eventId:r,eventType:i});let c=Array.from(a).map(async h=>h(t.origin,s)),u=await rI(c);t.ports[0].postMessage({status:"done",eventId:r,eventType:i,response:u})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};_o.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Hf(n="",e=10){let t="";for(let r=0;r<e;r++)t+=Math.floor(Math.random()*10);return n+t}/**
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
 */var Lc=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,r=50){let i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let s,a;return new Promise((c,u)=>{let h=Hf("",20);i.port1.start();let g=setTimeout(()=>{u(new Error("unsupported_event"))},r);a={messageChannel:i,onMessage(w){let b=w;if(b.data.eventId===h)switch(b.data.status){case"ack":clearTimeout(g),s=setTimeout(()=>{u(new Error("timeout"))},3e3);break;case"done":clearTimeout(s),c(b.data.response);break;default:clearTimeout(g),clearTimeout(s),u(new Error("invalid_response"));break}}},this.handlers.add(a),i.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:h,data:t},[i.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bf(){return window}/**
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
 */function Qf(){return typeof bf().WorkerGlobalScope<"u"&&typeof bf().importScripts=="function"}async function iI(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function sI(){return navigator?.serviceWorker?.controller||null}function oI(){return Qf()?self:null}/**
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
 */var Jf="firebaseLocalStorageDb",aI=1,yo="firebaseLocalStorage",Yf="fbase_key",Jn=class{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}};function bo(n,e){return n.transaction([yo],e?"readwrite":"readonly").objectStore(yo)}function cI(){let n=indexedDB.deleteDatabase(Jf);return new Jn(n).toPromise()}function Mc(){let n=indexedDB.open(Jf,aI);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{let r=n.result;try{r.createObjectStore(yo,{keyPath:Yf})}catch(i){t(i)}}),n.addEventListener("success",async()=>{let r=n.result;r.objectStoreNames.contains(yo)?e(r):(r.close(),await cI(),e(await Mc()))})})}async function Af(n,e,t){let r=bo(n,!0).put({[Yf]:e,value:t});return new Jn(r).toPromise()}async function uI(n,e){let t=bo(n,!1).get(e),r=await new Jn(t).toPromise();return r===void 0?null:r.value}function Sf(n,e){let t=bo(n,!0).delete(e);return new Jn(t).toPromise()}var lI=800,hI=3,Fc=class{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Mc(),this.db)}async _withRetries(e){let t=0;for(;;)try{let r=await this._openDb();return await e(r)}catch(r){if(t++>hI)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return Qf()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=_o._getInstance(oI()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await iI(),!this.activeServiceWorker)return;this.sender=new Lc(this.activeServiceWorker);let e=await this.sender._send("ping",{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||sI()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;let e=await Mc();return await Af(e,po,"1"),await Sf(e,po),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(r=>Af(r,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){let t=await this._withRetries(r=>uI(r,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>Sf(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){let e=await this._withRetries(i=>{let s=bo(i,!1).getAll();return new Jn(s).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];let t=[],r=new Set;if(e.length!==0)for(let{fbase_key:i,value:s}of e)r.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(s)&&(this.notifyListeners(i,s),t.push(i));for(let i of Object.keys(this.localCache))this.localCache[i]&&!r.has(i)&&(this.notifyListeners(i,null),t.push(i));return t}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let i of Array.from(r))i(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),lI)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}};Fc.type="LOCAL";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Rf(n,e){return ut(n,"POST","/v2/accounts/mfaSignIn:start",Xe(n,e))}function dI(n,e){return ut(n,"POST","/v2/accounts/mfaSignIn:finalize",Xe(n,e))}function fI(n,e){return ut(n,"POST","/v2/accounts/mfaSignIn:finalize",Xe(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var MT=xw("rcb"),FT=new Kn(3e4,6e4);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var no="recaptcha";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function pI(n,e,t){if(!n._getRecaptchaConfig())try{await Vw(n)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let r;if(typeof e=="string"?r={phoneNumber:e}:r=e,"session"in r){let i=r.session;if("phoneNumber"in r){ce(i.type==="enroll",n,"internal-error");let s={idToken:i.credential,phoneEnrollmentInfo:{phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await Mi(n,s,"mfaSmsEnrollment",async(h,g)=>{if(g.phoneEnrollmentInfo.captchaResponse===Li){ce(t?.type===no,h,"argument-error");let w=await Tc(h,g,t);return Tf(h,w)}return Tf(h,g)},"PHONE_PROVIDER").catch(h=>Promise.reject(h))).phoneSessionInfo.sessionInfo}else{ce(i.type==="signin",n,"internal-error");let s=r.multiFactorHint?.uid||r.multiFactorUid;ce(s,n,"missing-multi-factor-info");let a={mfaPendingCredential:i.credential,mfaEnrollmentId:s,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await Mi(n,a,"mfaSmsSignIn",async(g,w)=>{if(w.phoneSignInInfo.captchaResponse===Li){ce(t?.type===no,g,"argument-error");let b=await Tc(g,w,t);return Rf(g,b)}return Rf(g,w)},"PHONE_PROVIDER").catch(g=>Promise.reject(g))).phoneResponseInfo.sessionInfo}}else{let i={phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await Mi(n,i,"sendVerificationCode",async(u,h)=>{if(h.captchaResponse===Li){ce(t?.type===no,u,"argument-error");let g=await Tc(u,h,t);return vf(u,g)}return vf(u,h)},"PHONE_PROVIDER").catch(u=>Promise.reject(u))).sessionInfo}}finally{t?._reset()}}async function Tc(n,e,t){ce(t.type===no,n,"argument-error");let r=await t.verify();ce(typeof r=="string",n,"argument-error");let i={...e};if("phoneEnrollmentInfo"in i){let s=i.phoneEnrollmentInfo.phoneNumber,a=i.phoneEnrollmentInfo.captchaResponse,c=i.phoneEnrollmentInfo.clientType,u=i.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(i,{phoneEnrollmentInfo:{phoneNumber:s,recaptchaToken:r,captchaResponse:a,clientType:c,recaptchaVersion:u}}),i}else if("phoneSignInInfo"in i){let s=i.phoneSignInInfo.captchaResponse,a=i.phoneSignInInfo.clientType,c=i.phoneSignInInfo.recaptchaVersion;return Object.assign(i,{phoneSignInInfo:{recaptchaToken:r,captchaResponse:s,clientType:a,recaptchaVersion:c}}),i}else return Object.assign(i,{recaptchaToken:r}),i}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Wi=class n{constructor(e){this.providerId=n.PROVIDER_ID,this.auth=Rr(e)}verifyPhoneNumber(e,t){return pI(this.auth,e,Ge(t))}static credential(e,t){return qi._fromVerification(e,t)}static credentialFromResult(e){let t=e;return n.credentialFromTaggedObject(t)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:r}=e;return t&&r?qi._fromTokenResponse(t,r):null}};Wi.PROVIDER_ID="phone";Wi.PHONE_SIGN_IN_METHOD="phone";/**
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
 */var Hi=class extends Wn{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Ar(e,this._buildIdpRequest())}_linkToIdToken(e,t){return Ar(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return Ar(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function mI(n){return Kf(n.auth,new Hi(n),n.bypassAuthState)}function gI(n){let{auth:e,user:t}=n;return ce(t,e,"internal-error"),Qw(t,new Hi(n),n.bypassAuthState)}async function _I(n){let{auth:e,user:t}=n;return ce(t,e,"internal-error"),Hw(t,new Hi(n),n.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Uc=class{constructor(e,t,r,i,s=!1){this.auth=e,this.resolver=r,this.user=i,this.bypassAuthState=s,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){let{urlResponse:t,sessionId:r,postBody:i,tenantId:s,error:a,type:c}=e;if(a){this.reject(a);return}let u={auth:this.auth,requestUri:t,sessionId:r,tenantId:s||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(u))}catch(h){this.reject(h)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return mI;case"linkViaPopup":case"linkViaRedirect":return _I;case"reauthViaPopup":case"reauthViaRedirect":return gI;default:Ht(this.auth,"internal-error")}}resolve(e){$n(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){$n(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var yI=new Kn(2e3,1e4);var Bc=class n extends Uc{constructor(e,t,r,i,s){super(e,t,i,s),this.provider=r,this.authWindow=null,this.pollId=null,n.currentPopupAction&&n.currentPopupAction.cancel(),n.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return ce(e,this.auth,"internal-error"),e}async onExecution(){$n(this.filter.length===1,"Popup operations only handle one event");let e=Hf();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(br(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(br(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,n.currentPopupAction=null}pollUserCancellation(){let e=()=>{if(this.authWindow?.window?.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(br(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,yI.get())};e()}};Bc.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var UT=600*1e3;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var BT=new Kn(3e4,6e4);/**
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
 */var qT=new Kn(5e3,15e3);/**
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
 */var jT=encodeURIComponent("fac");/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wo=class{constructor(e){this.factorId=e}_process(e,t,r){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,r);case"signin":return this._finalizeSignIn(e,t.credential);default:return Mt("unexpected MultiFactorSessionType")}}},qc=class n extends wo{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new n(e)}_finalizeEnroll(e,t,r){return Yw(e,{idToken:t,displayName:r,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return dI(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},Io=class{constructor(){}static assertion(e){return qc._fromCredential(e)}};Io.FACTOR_ID="phone";var vo=class{static assertionForEnrollment(e,t){return Eo._fromSecret(e,t)}static assertionForSignIn(e,t){return Eo._fromEnrollmentId(e,t)}static async generateSecret(e){let t=e;ce(typeof t.user?.auth<"u","internal-error");let r=await Xw(t.user.auth,{idToken:t.credential,totpEnrollmentInfo:{}});return To._fromStartTotpMfaEnrollmentResponse(r,t.user.auth)}};vo.FACTOR_ID="totp";var Eo=class n extends wo{constructor(e,t,r){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=r}static _fromSecret(e,t){return new n(t,void 0,e)}static _fromEnrollmentId(e,t){return new n(t,e)}async _finalizeEnroll(e,t,r){return ce(typeof this.secret<"u",e,"argument-error"),Zw(e,{idToken:t,displayName:r,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){ce(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let r={verificationCode:this.otp};return fI(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:r})}},To=class n{constructor(e,t,r,i,s,a,c){this.sessionInfo=a,this.auth=c,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=r,this.codeIntervalSeconds=i,this.enrollmentCompletionDeadline=s}static _fromStartTotpMfaEnrollmentResponse(e,t){return new n(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){let r=!1;return(eo(e)||eo(t))&&(r=!0),r&&(eo(e)&&(e=this.auth.currentUser?.email||"unknownuser"),eo(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function eo(n){return typeof n>"u"||n?.length===0}var Pf="@firebase/auth",kf="1.11.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jc=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(r=>{e(r?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){ce(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wI(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function II(n){mn(new vt("auth",(e,{options:t})=>{let r=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),s=e.getProvider("app-check-internal"),{apiKey:a,authDomain:c}=r.options;ce(a&&!a.includes(":"),"invalid-api-key",{appName:r.name});let u={apiKey:a,authDomain:c,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Gf(n)},h=new kc(r,i,s,u);return Lw(h,t),h},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider("auth-internal").initialize()})),mn(new vt("auth-internal",e=>{let t=Rr(e.getProvider("auth").getImmediate());return(r=>new jc(r))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),Pt(Pf,kf,wI(n)),Pt(Pf,kf,"esm2020")}/**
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
 */var vI=300,zT=jd("authIdTokenMaxAge")||vI;function EI(){return document.getElementsByTagName("head")?.[0]??document}Cw({loadJS(n){return new Promise((e,t)=>{let r=document.createElement("script");r.setAttribute("src",n),r.onload=e,r.onerror=i=>{let s=br("internal-error");s.customData=i,t(s)},r.type="text/javascript",r.charset="UTF-8",EI().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});II("Browser");var Xf=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},Zf={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Qt,Jc;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(m,d){function f(){}f.prototype=d.prototype,m.F=d.prototype,m.prototype=new f,m.prototype.constructor=m,m.D=function(y,_,T){for(var E=Array(arguments.length-2),J=2;J<arguments.length;J++)E[J-2]=arguments[J];return d.prototype[_].apply(y,E)}}function t(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(r,t),r.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(m,d,f){f||(f=0);let y=Array(16);if(typeof d=="string")for(var _=0;_<16;++_)y[_]=d.charCodeAt(f++)|d.charCodeAt(f++)<<8|d.charCodeAt(f++)<<16|d.charCodeAt(f++)<<24;else for(_=0;_<16;++_)y[_]=d[f++]|d[f++]<<8|d[f++]<<16|d[f++]<<24;d=m.g[0],f=m.g[1],_=m.g[2];let T=m.g[3],E;E=d+(T^f&(_^T))+y[0]+3614090360&4294967295,d=f+(E<<7&4294967295|E>>>25),E=T+(_^d&(f^_))+y[1]+3905402710&4294967295,T=d+(E<<12&4294967295|E>>>20),E=_+(f^T&(d^f))+y[2]+606105819&4294967295,_=T+(E<<17&4294967295|E>>>15),E=f+(d^_&(T^d))+y[3]+3250441966&4294967295,f=_+(E<<22&4294967295|E>>>10),E=d+(T^f&(_^T))+y[4]+4118548399&4294967295,d=f+(E<<7&4294967295|E>>>25),E=T+(_^d&(f^_))+y[5]+1200080426&4294967295,T=d+(E<<12&4294967295|E>>>20),E=_+(f^T&(d^f))+y[6]+2821735955&4294967295,_=T+(E<<17&4294967295|E>>>15),E=f+(d^_&(T^d))+y[7]+4249261313&4294967295,f=_+(E<<22&4294967295|E>>>10),E=d+(T^f&(_^T))+y[8]+1770035416&4294967295,d=f+(E<<7&4294967295|E>>>25),E=T+(_^d&(f^_))+y[9]+2336552879&4294967295,T=d+(E<<12&4294967295|E>>>20),E=_+(f^T&(d^f))+y[10]+4294925233&4294967295,_=T+(E<<17&4294967295|E>>>15),E=f+(d^_&(T^d))+y[11]+2304563134&4294967295,f=_+(E<<22&4294967295|E>>>10),E=d+(T^f&(_^T))+y[12]+1804603682&4294967295,d=f+(E<<7&4294967295|E>>>25),E=T+(_^d&(f^_))+y[13]+4254626195&4294967295,T=d+(E<<12&4294967295|E>>>20),E=_+(f^T&(d^f))+y[14]+2792965006&4294967295,_=T+(E<<17&4294967295|E>>>15),E=f+(d^_&(T^d))+y[15]+1236535329&4294967295,f=_+(E<<22&4294967295|E>>>10),E=d+(_^T&(f^_))+y[1]+4129170786&4294967295,d=f+(E<<5&4294967295|E>>>27),E=T+(f^_&(d^f))+y[6]+3225465664&4294967295,T=d+(E<<9&4294967295|E>>>23),E=_+(d^f&(T^d))+y[11]+643717713&4294967295,_=T+(E<<14&4294967295|E>>>18),E=f+(T^d&(_^T))+y[0]+3921069994&4294967295,f=_+(E<<20&4294967295|E>>>12),E=d+(_^T&(f^_))+y[5]+3593408605&4294967295,d=f+(E<<5&4294967295|E>>>27),E=T+(f^_&(d^f))+y[10]+38016083&4294967295,T=d+(E<<9&4294967295|E>>>23),E=_+(d^f&(T^d))+y[15]+3634488961&4294967295,_=T+(E<<14&4294967295|E>>>18),E=f+(T^d&(_^T))+y[4]+3889429448&4294967295,f=_+(E<<20&4294967295|E>>>12),E=d+(_^T&(f^_))+y[9]+568446438&4294967295,d=f+(E<<5&4294967295|E>>>27),E=T+(f^_&(d^f))+y[14]+3275163606&4294967295,T=d+(E<<9&4294967295|E>>>23),E=_+(d^f&(T^d))+y[3]+4107603335&4294967295,_=T+(E<<14&4294967295|E>>>18),E=f+(T^d&(_^T))+y[8]+1163531501&4294967295,f=_+(E<<20&4294967295|E>>>12),E=d+(_^T&(f^_))+y[13]+2850285829&4294967295,d=f+(E<<5&4294967295|E>>>27),E=T+(f^_&(d^f))+y[2]+4243563512&4294967295,T=d+(E<<9&4294967295|E>>>23),E=_+(d^f&(T^d))+y[7]+1735328473&4294967295,_=T+(E<<14&4294967295|E>>>18),E=f+(T^d&(_^T))+y[12]+2368359562&4294967295,f=_+(E<<20&4294967295|E>>>12),E=d+(f^_^T)+y[5]+4294588738&4294967295,d=f+(E<<4&4294967295|E>>>28),E=T+(d^f^_)+y[8]+2272392833&4294967295,T=d+(E<<11&4294967295|E>>>21),E=_+(T^d^f)+y[11]+1839030562&4294967295,_=T+(E<<16&4294967295|E>>>16),E=f+(_^T^d)+y[14]+4259657740&4294967295,f=_+(E<<23&4294967295|E>>>9),E=d+(f^_^T)+y[1]+2763975236&4294967295,d=f+(E<<4&4294967295|E>>>28),E=T+(d^f^_)+y[4]+1272893353&4294967295,T=d+(E<<11&4294967295|E>>>21),E=_+(T^d^f)+y[7]+4139469664&4294967295,_=T+(E<<16&4294967295|E>>>16),E=f+(_^T^d)+y[10]+3200236656&4294967295,f=_+(E<<23&4294967295|E>>>9),E=d+(f^_^T)+y[13]+681279174&4294967295,d=f+(E<<4&4294967295|E>>>28),E=T+(d^f^_)+y[0]+3936430074&4294967295,T=d+(E<<11&4294967295|E>>>21),E=_+(T^d^f)+y[3]+3572445317&4294967295,_=T+(E<<16&4294967295|E>>>16),E=f+(_^T^d)+y[6]+76029189&4294967295,f=_+(E<<23&4294967295|E>>>9),E=d+(f^_^T)+y[9]+3654602809&4294967295,d=f+(E<<4&4294967295|E>>>28),E=T+(d^f^_)+y[12]+3873151461&4294967295,T=d+(E<<11&4294967295|E>>>21),E=_+(T^d^f)+y[15]+530742520&4294967295,_=T+(E<<16&4294967295|E>>>16),E=f+(_^T^d)+y[2]+3299628645&4294967295,f=_+(E<<23&4294967295|E>>>9),E=d+(_^(f|~T))+y[0]+4096336452&4294967295,d=f+(E<<6&4294967295|E>>>26),E=T+(f^(d|~_))+y[7]+1126891415&4294967295,T=d+(E<<10&4294967295|E>>>22),E=_+(d^(T|~f))+y[14]+2878612391&4294967295,_=T+(E<<15&4294967295|E>>>17),E=f+(T^(_|~d))+y[5]+4237533241&4294967295,f=_+(E<<21&4294967295|E>>>11),E=d+(_^(f|~T))+y[12]+1700485571&4294967295,d=f+(E<<6&4294967295|E>>>26),E=T+(f^(d|~_))+y[3]+2399980690&4294967295,T=d+(E<<10&4294967295|E>>>22),E=_+(d^(T|~f))+y[10]+4293915773&4294967295,_=T+(E<<15&4294967295|E>>>17),E=f+(T^(_|~d))+y[1]+2240044497&4294967295,f=_+(E<<21&4294967295|E>>>11),E=d+(_^(f|~T))+y[8]+1873313359&4294967295,d=f+(E<<6&4294967295|E>>>26),E=T+(f^(d|~_))+y[15]+4264355552&4294967295,T=d+(E<<10&4294967295|E>>>22),E=_+(d^(T|~f))+y[6]+2734768916&4294967295,_=T+(E<<15&4294967295|E>>>17),E=f+(T^(_|~d))+y[13]+1309151649&4294967295,f=_+(E<<21&4294967295|E>>>11),E=d+(_^(f|~T))+y[4]+4149444226&4294967295,d=f+(E<<6&4294967295|E>>>26),E=T+(f^(d|~_))+y[11]+3174756917&4294967295,T=d+(E<<10&4294967295|E>>>22),E=_+(d^(T|~f))+y[2]+718787259&4294967295,_=T+(E<<15&4294967295|E>>>17),E=f+(T^(_|~d))+y[9]+3951481745&4294967295,m.g[0]=m.g[0]+d&4294967295,m.g[1]=m.g[1]+(_+(E<<21&4294967295|E>>>11))&4294967295,m.g[2]=m.g[2]+_&4294967295,m.g[3]=m.g[3]+T&4294967295}r.prototype.v=function(m,d){d===void 0&&(d=m.length);let f=d-this.blockSize,y=this.C,_=this.h,T=0;for(;T<d;){if(_==0)for(;T<=f;)i(this,m,T),T+=this.blockSize;if(typeof m=="string"){for(;T<d;)if(y[_++]=m.charCodeAt(T++),_==this.blockSize){i(this,y),_=0;break}}else for(;T<d;)if(y[_++]=m[T++],_==this.blockSize){i(this,y),_=0;break}}this.h=_,this.o+=d},r.prototype.A=function(){var m=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);m[0]=128;for(var d=1;d<m.length-8;++d)m[d]=0;d=this.o*8;for(var f=m.length-8;f<m.length;++f)m[f]=d&255,d/=256;for(this.v(m),m=Array(16),d=0,f=0;f<4;++f)for(let y=0;y<32;y+=8)m[d++]=this.g[f]>>>y&255;return m};function s(m,d){var f=c;return Object.prototype.hasOwnProperty.call(f,m)?f[m]:f[m]=d(m)}function a(m,d){this.h=d;let f=[],y=!0;for(let _=m.length-1;_>=0;_--){let T=m[_]|0;y&&T==d||(f[_]=T,y=!1)}this.g=f}var c={};function u(m){return-128<=m&&m<128?s(m,function(d){return new a([d|0],d<0?-1:0)}):new a([m|0],m<0?-1:0)}function h(m){if(isNaN(m)||!isFinite(m))return w;if(m<0)return k(h(-m));let d=[],f=1;for(let y=0;m>=f;y++)d[y]=m/f|0,f*=4294967296;return new a(d,0)}function g(m,d){if(m.length==0)throw Error("number format error: empty string");if(d=d||10,d<2||36<d)throw Error("radix out of range: "+d);if(m.charAt(0)=="-")return k(g(m.substring(1),d));if(m.indexOf("-")>=0)throw Error('number format error: interior "-" character');let f=h(Math.pow(d,8)),y=w;for(let T=0;T<m.length;T+=8){var _=Math.min(8,m.length-T);let E=parseInt(m.substring(T,T+_),d);_<8?(_=h(Math.pow(d,_)),y=y.j(_).add(h(E))):(y=y.j(f),y=y.add(h(E)))}return y}var w=u(0),b=u(1),A=u(16777216);n=a.prototype,n.m=function(){if(M(this))return-k(this).m();let m=0,d=1;for(let f=0;f<this.g.length;f++){let y=this.i(f);m+=(y>=0?y:4294967296+y)*d,d*=4294967296}return m},n.toString=function(m){if(m=m||10,m<2||36<m)throw Error("radix out of range: "+m);if(C(this))return"0";if(M(this))return"-"+k(this).toString(m);let d=h(Math.pow(m,6));var f=this;let y="";for(;;){let _=V(f,d).g;f=q(f,_.j(d));let T=((f.g.length>0?f.g[0]:f.h)>>>0).toString(m);if(f=_,C(f))return T+y;for(;T.length<6;)T="0"+T;y=T+y}},n.i=function(m){return m<0?0:m<this.g.length?this.g[m]:this.h};function C(m){if(m.h!=0)return!1;for(let d=0;d<m.g.length;d++)if(m.g[d]!=0)return!1;return!0}function M(m){return m.h==-1}n.l=function(m){return m=q(this,m),M(m)?-1:C(m)?0:1};function k(m){let d=m.g.length,f=[];for(let y=0;y<d;y++)f[y]=~m.g[y];return new a(f,~m.h).add(b)}n.abs=function(){return M(this)?k(this):this},n.add=function(m){let d=Math.max(this.g.length,m.g.length),f=[],y=0;for(let _=0;_<=d;_++){let T=y+(this.i(_)&65535)+(m.i(_)&65535),E=(T>>>16)+(this.i(_)>>>16)+(m.i(_)>>>16);y=E>>>16,T&=65535,E&=65535,f[_]=E<<16|T}return new a(f,f[f.length-1]&-2147483648?-1:0)};function q(m,d){return m.add(k(d))}n.j=function(m){if(C(this)||C(m))return w;if(M(this))return M(m)?k(this).j(k(m)):k(k(this).j(m));if(M(m))return k(this.j(k(m)));if(this.l(A)<0&&m.l(A)<0)return h(this.m()*m.m());let d=this.g.length+m.g.length,f=[];for(var y=0;y<2*d;y++)f[y]=0;for(y=0;y<this.g.length;y++)for(let _=0;_<m.g.length;_++){let T=this.i(y)>>>16,E=this.i(y)&65535,J=m.i(_)>>>16,W=m.i(_)&65535;f[2*y+2*_]+=E*W,S(f,2*y+2*_),f[2*y+2*_+1]+=T*W,S(f,2*y+2*_+1),f[2*y+2*_+1]+=E*J,S(f,2*y+2*_+1),f[2*y+2*_+2]+=T*J,S(f,2*y+2*_+2)}for(m=0;m<d;m++)f[m]=f[2*m+1]<<16|f[2*m];for(m=d;m<2*d;m++)f[m]=0;return new a(f,0)};function S(m,d){for(;(m[d]&65535)!=m[d];)m[d+1]+=m[d]>>>16,m[d]&=65535,d++}function L(m,d){this.g=m,this.h=d}function V(m,d){if(C(d))throw Error("division by zero");if(C(m))return new L(w,w);if(M(m))return d=V(k(m),d),new L(k(d.g),k(d.h));if(M(d))return d=V(m,k(d)),new L(k(d.g),d.h);if(m.g.length>30){if(M(m)||M(d))throw Error("slowDivide_ only works with positive integers.");for(var f=b,y=d;y.l(m)<=0;)f=N(f),y=N(y);var _=v(f,1),T=v(y,1);for(y=v(y,2),f=v(f,2);!C(y);){var E=T.add(y);E.l(m)<=0&&(_=_.add(f),T=E),y=v(y,1),f=v(f,1)}return d=q(m,_.j(d)),new L(_,d)}for(_=w;m.l(d)>=0;){for(f=Math.max(1,Math.floor(m.m()/d.m())),y=Math.ceil(Math.log(f)/Math.LN2),y=y<=48?1:Math.pow(2,y-48),T=h(f),E=T.j(d);M(E)||E.l(m)>0;)f-=y,T=h(f),E=T.j(d);C(T)&&(T=b),_=_.add(T),m=q(m,E)}return new L(_,m)}n.B=function(m){return V(this,m).h},n.and=function(m){let d=Math.max(this.g.length,m.g.length),f=[];for(let y=0;y<d;y++)f[y]=this.i(y)&m.i(y);return new a(f,this.h&m.h)},n.or=function(m){let d=Math.max(this.g.length,m.g.length),f=[];for(let y=0;y<d;y++)f[y]=this.i(y)|m.i(y);return new a(f,this.h|m.h)},n.xor=function(m){let d=Math.max(this.g.length,m.g.length),f=[];for(let y=0;y<d;y++)f[y]=this.i(y)^m.i(y);return new a(f,this.h^m.h)};function N(m){let d=m.g.length+1,f=[];for(let y=0;y<d;y++)f[y]=m.i(y)<<1|m.i(y-1)>>>31;return new a(f,m.h)}function v(m,d){let f=d>>5;d%=32;let y=m.g.length-f,_=[];for(let T=0;T<y;T++)_[T]=d>0?m.i(T+f)>>>d|m.i(T+f+1)<<32-d:m.i(T+f);return new a(_,m.h)}r.prototype.digest=r.prototype.A,r.prototype.reset=r.prototype.u,r.prototype.update=r.prototype.v,Jc=Zf.Md5=r,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.B,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=h,a.fromString=g,Qt=Zf.Integer=a}).apply(typeof Xf<"u"?Xf:typeof self<"u"?self:typeof window<"u"?window:{});var Ao=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},Jt={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Yc,TI,Pr,Xc,Qi,So,Zc,eu,tu;(function(){var n,e=Object.defineProperty;function t(o){o=[typeof globalThis=="object"&&globalThis,o,typeof window=="object"&&window,typeof self=="object"&&self,typeof Ao=="object"&&Ao];for(var l=0;l<o.length;++l){var p=o[l];if(p&&p.Math==Math)return p}throw Error("Cannot find global object")}var r=t(this);function i(o,l){if(l)e:{var p=r;o=o.split(".");for(var I=0;I<o.length-1;I++){var R=o[I];if(!(R in p))break e;p=p[R]}o=o[o.length-1],I=p[o],l=l(I),l!=I&&l!=null&&e(p,o,{configurable:!0,writable:!0,value:l})}}i("Symbol.dispose",function(o){return o||Symbol("Symbol.dispose")}),i("Array.prototype.values",function(o){return o||function(){return this[Symbol.iterator]()}}),i("Object.entries",function(o){return o||function(l){var p=[],I;for(I in l)Object.prototype.hasOwnProperty.call(l,I)&&p.push([I,l[I]]);return p}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var s=s||{},a=this||self;function c(o){var l=typeof o;return l=="object"&&o!=null||l=="function"}function u(o,l,p){return o.call.apply(o.bind,arguments)}function h(o,l,p){return h=u,h.apply(null,arguments)}function g(o,l){var p=Array.prototype.slice.call(arguments,1);return function(){var I=p.slice();return I.push.apply(I,arguments),o.apply(this,I)}}function w(o,l){function p(){}p.prototype=l.prototype,o.Z=l.prototype,o.prototype=new p,o.prototype.constructor=o,o.Ob=function(I,R,x){for(var K=Array(arguments.length-2),pe=2;pe<arguments.length;pe++)K[pe-2]=arguments[pe];return l.prototype[R].apply(I,K)}}var b=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?o=>o&&AsyncContext.Snapshot.wrap(o):o=>o;function A(o){let l=o.length;if(l>0){let p=Array(l);for(let I=0;I<l;I++)p[I]=o[I];return p}return[]}function C(o,l){for(let I=1;I<arguments.length;I++){let R=arguments[I];var p=typeof R;if(p=p!="object"?p:R?Array.isArray(R)?"array":p:"null",p=="array"||p=="object"&&typeof R.length=="number"){p=o.length||0;let x=R.length||0;o.length=p+x;for(let K=0;K<x;K++)o[p+K]=R[K]}else o.push(R)}}class M{constructor(l,p){this.i=l,this.j=p,this.h=0,this.g=null}get(){let l;return this.h>0?(this.h--,l=this.g,this.g=l.next,l.next=null):l=this.i(),l}}function k(o){a.setTimeout(()=>{throw o},0)}function q(){var o=m;let l=null;return o.g&&(l=o.g,o.g=o.g.next,o.g||(o.h=null),l.next=null),l}class S{constructor(){this.h=this.g=null}add(l,p){let I=L.get();I.set(l,p),this.h?this.h.next=I:this.g=I,this.h=I}}var L=new M(()=>new V,o=>o.reset());class V{constructor(){this.next=this.g=this.h=null}set(l,p){this.h=l,this.g=p,this.next=null}reset(){this.next=this.g=this.h=null}}let N,v=!1,m=new S,d=()=>{let o=Promise.resolve(void 0);N=()=>{o.then(f)}};function f(){for(var o;o=q();){try{o.h.call(o.g)}catch(p){k(p)}var l=L;l.j(o),l.h<100&&(l.h++,o.next=l.g,l.g=o)}v=!1}function y(){this.u=this.u,this.C=this.C}y.prototype.u=!1,y.prototype.dispose=function(){this.u||(this.u=!0,this.N())},y.prototype[Symbol.dispose]=function(){this.dispose()},y.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function _(o,l){this.type=o,this.g=this.target=l,this.defaultPrevented=!1}_.prototype.h=function(){this.defaultPrevented=!0};var T=(function(){if(!a.addEventListener||!Object.defineProperty)return!1;var o=!1,l=Object.defineProperty({},"passive",{get:function(){o=!0}});try{let p=()=>{};a.addEventListener("test",p,l),a.removeEventListener("test",p,l)}catch{}return o})();function E(o){return/^[\s\xa0]*$/.test(o)}function J(o,l){_.call(this,o?o.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,o&&this.init(o,l)}w(J,_),J.prototype.init=function(o,l){let p=this.type=o.type,I=o.changedTouches&&o.changedTouches.length?o.changedTouches[0]:null;this.target=o.target||o.srcElement,this.g=l,l=o.relatedTarget,l||(p=="mouseover"?l=o.fromElement:p=="mouseout"&&(l=o.toElement)),this.relatedTarget=l,I?(this.clientX=I.clientX!==void 0?I.clientX:I.pageX,this.clientY=I.clientY!==void 0?I.clientY:I.pageY,this.screenX=I.screenX||0,this.screenY=I.screenY||0):(this.clientX=o.clientX!==void 0?o.clientX:o.pageX,this.clientY=o.clientY!==void 0?o.clientY:o.pageY,this.screenX=o.screenX||0,this.screenY=o.screenY||0),this.button=o.button,this.key=o.key||"",this.ctrlKey=o.ctrlKey,this.altKey=o.altKey,this.shiftKey=o.shiftKey,this.metaKey=o.metaKey,this.pointerId=o.pointerId||0,this.pointerType=o.pointerType,this.state=o.state,this.i=o,o.defaultPrevented&&J.Z.h.call(this)},J.prototype.h=function(){J.Z.h.call(this);let o=this.i;o.preventDefault?o.preventDefault():o.returnValue=!1};var W="closure_listenable_"+(Math.random()*1e6|0),ie=0;function $(o,l,p,I,R){this.listener=o,this.proxy=null,this.src=l,this.type=p,this.capture=!!I,this.ha=R,this.key=++ie,this.da=this.fa=!1}function de(o){o.da=!0,o.listener=null,o.proxy=null,o.src=null,o.ha=null}function ne(o,l,p){for(let I in o)l.call(p,o[I],I,o)}function ae(o,l){for(let p in o)l.call(void 0,o[p],p,o)}function Y(o){let l={};for(let p in o)l[p]=o[p];return l}let Re="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function Ie(o,l){let p,I;for(let R=1;R<arguments.length;R++){I=arguments[R];for(p in I)o[p]=I[p];for(let x=0;x<Re.length;x++)p=Re[x],Object.prototype.hasOwnProperty.call(I,p)&&(o[p]=I[p])}}function Ve(o){this.src=o,this.g={},this.h=0}Ve.prototype.add=function(o,l,p,I,R){let x=o.toString();o=this.g[x],o||(o=this.g[x]=[],this.h++);let K=D(o,l,I,R);return K>-1?(l=o[K],p||(l.fa=!1)):(l=new $(l,this.src,x,!!I,R),l.fa=p,o.push(l)),l};function U(o,l){let p=l.type;if(p in o.g){var I=o.g[p],R=Array.prototype.indexOf.call(I,l,void 0),x;(x=R>=0)&&Array.prototype.splice.call(I,R,1),x&&(de(l),o.g[p].length==0&&(delete o.g[p],o.h--))}}function D(o,l,p,I){for(let R=0;R<o.length;++R){let x=o[R];if(!x.da&&x.listener==l&&x.capture==!!p&&x.ha==I)return R}return-1}var P="closure_lm_"+(Math.random()*1e6|0),F={};function O(o,l,p,I,R){if(I&&I.once)return H(o,l,p,I,R);if(Array.isArray(l)){for(let x=0;x<l.length;x++)O(o,l[x],p,I,R);return null}return p=dt(p),o&&o[W]?o.J(l,p,c(I)?!!I.capture:!!I,R):z(o,l,p,!1,I,R)}function z(o,l,p,I,R,x){if(!l)throw Error("Invalid event type");let K=c(R)?!!R.capture:!!R,pe=fe(o);if(pe||(o[P]=pe=new Ve(o)),p=pe.add(l,p,I,K,x),p.proxy)return p;if(I=X(),p.proxy=I,I.src=o,I.listener=p,o.addEventListener)T||(R=K),R===void 0&&(R=!1),o.addEventListener(l.toString(),I,R);else if(o.attachEvent)o.attachEvent(ee(l.toString()),I);else if(o.addListener&&o.removeListener)o.addListener(I);else throw Error("addEventListener and attachEvent are unavailable.");return p}function X(){function o(p){return l.call(o.src,o.listener,p)}let l=he;return o}function H(o,l,p,I,R){if(Array.isArray(l)){for(let x=0;x<l.length;x++)H(o,l[x],p,I,R);return null}return p=dt(p),o&&o[W]?o.K(l,p,c(I)?!!I.capture:!!I,R):z(o,l,p,!0,I,R)}function re(o,l,p,I,R){if(Array.isArray(l))for(var x=0;x<l.length;x++)re(o,l[x],p,I,R);else I=c(I)?!!I.capture:!!I,p=dt(p),o&&o[W]?(o=o.i,x=String(l).toString(),x in o.g&&(l=o.g[x],p=D(l,p,I,R),p>-1&&(de(l[p]),Array.prototype.splice.call(l,p,1),l.length==0&&(delete o.g[x],o.h--)))):o&&(o=fe(o))&&(l=o.g[l.toString()],o=-1,l&&(o=D(l,p,I,R)),(p=o>-1?l[o]:null)&&te(p))}function te(o){if(typeof o!="number"&&o&&!o.da){var l=o.src;if(l&&l[W])U(l.i,o);else{var p=o.type,I=o.proxy;l.removeEventListener?l.removeEventListener(p,I,o.capture):l.detachEvent?l.detachEvent(ee(p),I):l.addListener&&l.removeListener&&l.removeListener(I),(p=fe(l))?(U(p,o),p.h==0&&(p.src=null,l[P]=null)):de(o)}}}function ee(o){return o in F?F[o]:F[o]="on"+o}function he(o,l){if(o.da)o=!0;else{l=new J(l,this);let p=o.listener,I=o.ha||o.src;o.fa&&te(o),o=p.call(I,l)}return o}function fe(o){return o=o[P],o instanceof Ve?o:null}var Ce="__closure_events_fn_"+(Math.random()*1e9>>>0);function dt(o){return typeof o=="function"?o:(o[Ce]||(o[Ce]=function(l){return o.handleEvent(l)}),o[Ce])}function be(){y.call(this),this.i=new Ve(this),this.M=this,this.G=null}w(be,y),be.prototype[W]=!0,be.prototype.removeEventListener=function(o,l,p,I){re(this,o,l,p,I)};function xe(o,l){var p,I=o.G;if(I)for(p=[];I;I=I.G)p.push(I);if(o=o.M,I=l.type||l,typeof l=="string")l=new _(l,o);else if(l instanceof _)l.target=l.target||o;else{var R=l;l=new _(I,o),Ie(l,R)}R=!0;let x,K;if(p)for(K=p.length-1;K>=0;K--)x=l.g=p[K],R=De(x,I,!0,l)&&R;if(x=l.g=o,R=De(x,I,!0,l)&&R,R=De(x,I,!1,l)&&R,p)for(K=0;K<p.length;K++)x=l.g=p[K],R=De(x,I,!1,l)&&R}be.prototype.N=function(){if(be.Z.N.call(this),this.i){var o=this.i;for(let l in o.g){let p=o.g[l];for(let I=0;I<p.length;I++)de(p[I]);delete o.g[l],o.h--}}this.G=null},be.prototype.J=function(o,l,p,I){return this.i.add(String(o),l,!1,p,I)},be.prototype.K=function(o,l,p,I){return this.i.add(String(o),l,!0,p,I)};function De(o,l,p,I){if(l=o.i.g[String(l)],!l)return!0;l=l.concat();let R=!0;for(let x=0;x<l.length;++x){let K=l[x];if(K&&!K.da&&K.capture==p){let pe=K.listener,Qe=K.ha||K.src;K.fa&&U(o.i,K),R=pe.call(Qe,I)!==!1&&R}}return R&&!I.defaultPrevented}function wt(o,l){if(typeof o!="function")if(o&&typeof o.handleEvent=="function")o=h(o.handleEvent,o);else throw Error("Invalid listener argument");return Number(l)>2147483647?-1:a.setTimeout(o,l||0)}function je(o){o.g=wt(()=>{o.g=null,o.i&&(o.i=!1,je(o))},o.l);let l=o.h;o.h=null,o.m.apply(null,l)}class nt extends y{constructor(l,p){super(),this.m=l,this.l=p,this.h=null,this.i=!1,this.g=null}j(l){this.h=arguments,this.g?this.i=!0:je(this)}N(){super.N(),this.g&&(a.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function at(o){y.call(this),this.h=o,this.g={}}w(at,y);var gr=[];function li(o){ne(o.g,function(l,p){this.g.hasOwnProperty(p)&&te(l)},o),o.g={}}at.prototype.N=function(){at.Z.N.call(this),li(this)},at.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var Nt=a.JSON.stringify,It=a.JSON.parse,Vn=class{stringify(o){return a.JSON.stringify(o,void 0)}parse(o){return a.JSON.parse(o,void 0)}};function hi(){}function qh(){}var di={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function Oa(){_.call(this,"d")}w(Oa,_);function Va(){_.call(this,"c")}w(Va,_);var Ln={},jh=null;function xs(){return jh=jh||new be}Ln.Ia="serverreachability";function zh(o){_.call(this,Ln.Ia,o)}w(zh,_);function fi(o){let l=xs();xe(l,new zh(l))}Ln.STAT_EVENT="statevent";function Gh(o,l){_.call(this,Ln.STAT_EVENT,o),this.stat=l}w(Gh,_);function ct(o){let l=xs();xe(l,new Gh(l,o))}Ln.Ja="timingevent";function $h(o,l){_.call(this,Ln.Ja,o),this.size=l}w($h,_);function pi(o,l){if(typeof o!="function")throw Error("Fn must not be null and must be a function");return a.setTimeout(function(){o()},l)}function mi(){this.g=!0}mi.prototype.ua=function(){this.g=!1};function __(o,l,p,I,R,x){o.info(function(){if(o.g)if(x){var K="",pe=x.split("&");for(let Pe=0;Pe<pe.length;Pe++){var Qe=pe[Pe].split("=");if(Qe.length>1){let Ye=Qe[0];Qe=Qe[1];let Ot=Ye.split("_");K=Ot.length>=2&&Ot[1]=="type"?K+(Ye+"="+Qe+"&"):K+(Ye+"=redacted&")}}}else K=null;else K=x;return"XMLHTTP REQ ("+I+") [attempt "+R+"]: "+l+`
`+p+`
`+K})}function y_(o,l,p,I,R,x,K){o.info(function(){return"XMLHTTP RESP ("+I+") [ attempt "+R+"]: "+l+`
`+p+`
`+x+" "+K})}function _r(o,l,p,I){o.info(function(){return"XMLHTTP TEXT ("+l+"): "+I_(o,p)+(I?" "+I:"")})}function w_(o,l){o.info(function(){return"TIMEOUT: "+l})}mi.prototype.info=function(){};function I_(o,l){if(!o.g)return l;if(!l)return null;try{let x=JSON.parse(l);if(x){for(o=0;o<x.length;o++)if(Array.isArray(x[o])){var p=x[o];if(!(p.length<2)){var I=p[1];if(Array.isArray(I)&&!(I.length<1)){var R=I[0];if(R!="noop"&&R!="stop"&&R!="close")for(let K=1;K<I.length;K++)I[K]=""}}}}return Nt(x)}catch{return l}}var Os={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},Kh={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},Wh;function La(){}w(La,hi),La.prototype.g=function(){return new XMLHttpRequest},Wh=new La;function gi(o){return encodeURIComponent(String(o))}function v_(o){var l=1;o=o.split(":");let p=[];for(;l>0&&o.length;)p.push(o.shift()),l--;return o.length&&p.push(o.join(":")),p}function an(o,l,p,I){this.j=o,this.i=l,this.l=p,this.S=I||1,this.V=new at(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new Hh}function Hh(){this.i=null,this.g="",this.h=!1}var Qh={},Ma={};function Fa(o,l,p){o.M=1,o.A=Ls(xt(l)),o.u=p,o.R=!0,Jh(o,null)}function Jh(o,l){o.F=Date.now(),Vs(o),o.B=xt(o.A);var p=o.B,I=o.S;Array.isArray(I)||(I=[String(I)]),ud(p.i,"t",I),o.C=0,p=o.j.L,o.h=new Hh,o.g=Rd(o.j,p?l:null,!o.u),o.P>0&&(o.O=new nt(h(o.Y,o,o.g),o.P)),l=o.V,p=o.g,I=o.ba;var R="readystatechange";Array.isArray(R)||(R&&(gr[0]=R.toString()),R=gr);for(let x=0;x<R.length;x++){let K=O(p,R[x],I||l.handleEvent,!1,l.h||l);if(!K)break;l.g[K.key]=K}l=o.J?Y(o.J):{},o.u?(o.v||(o.v="POST"),l["Content-Type"]="application/x-www-form-urlencoded",o.g.ea(o.B,o.v,o.u,l)):(o.v="GET",o.g.ea(o.B,o.v,null,l)),fi(),__(o.i,o.v,o.B,o.l,o.S,o.u)}an.prototype.ba=function(o){o=o.target;let l=this.O;l&&ln(o)==3?l.j():this.Y(o)},an.prototype.Y=function(o){try{if(o==this.g)e:{let pe=ln(this.g),Qe=this.g.ya(),Pe=this.g.ca();if(!(pe<3)&&(pe!=3||this.g&&(this.h.h||this.g.la()||gd(this.g)))){this.K||pe!=4||Qe==7||(Qe==8||Pe<=0?fi(3):fi(2)),Ua(this);var l=this.g.ca();this.X=l;var p=E_(this);if(this.o=l==200,y_(this.i,this.v,this.B,this.l,this.S,pe,l),this.o){if(this.U&&!this.L){t:{if(this.g){var I,R=this.g;if((I=R.g?R.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!E(I)){var x=I;break t}}x=null}if(o=x)_r(this.i,this.l,o,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,Ba(this,o);else{this.o=!1,this.m=3,ct(12),Mn(this),_i(this);break e}}if(this.R){o=!0;let Ye;for(;!this.K&&this.C<p.length;)if(Ye=T_(this,p),Ye==Ma){pe==4&&(this.m=4,ct(14),o=!1),_r(this.i,this.l,null,"[Incomplete Response]");break}else if(Ye==Qh){this.m=4,ct(15),_r(this.i,this.l,p,"[Invalid Chunk]"),o=!1;break}else _r(this.i,this.l,Ye,null),Ba(this,Ye);if(Yh(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),pe!=4||p.length!=0||this.h.h||(this.m=1,ct(16),o=!1),this.o=this.o&&o,!o)_r(this.i,this.l,p,"[Invalid Chunked Response]"),Mn(this),_i(this);else if(p.length>0&&!this.W){this.W=!0;var K=this.j;K.g==this&&K.aa&&!K.P&&(K.j.info("Great, no buffering proxy detected. Bytes received: "+p.length),Wa(K),K.P=!0,ct(11))}}else _r(this.i,this.l,p,null),Ba(this,p);pe==4&&Mn(this),this.o&&!this.K&&(pe==4?Td(this.j,this):(this.o=!1,Vs(this)))}else M_(this.g),l==400&&p.indexOf("Unknown SID")>0?(this.m=3,ct(12)):(this.m=0,ct(13)),Mn(this),_i(this)}}}catch{}finally{}};function E_(o){if(!Yh(o))return o.g.la();let l=gd(o.g);if(l==="")return"";let p="",I=l.length,R=ln(o.g)==4;if(!o.h.i){if(typeof TextDecoder>"u")return Mn(o),_i(o),"";o.h.i=new a.TextDecoder}for(let x=0;x<I;x++)o.h.h=!0,p+=o.h.i.decode(l[x],{stream:!(R&&x==I-1)});return l.length=0,o.h.g+=p,o.C=0,o.h.g}function Yh(o){return o.g?o.v=="GET"&&o.M!=2&&o.j.Aa:!1}function T_(o,l){var p=o.C,I=l.indexOf(`
`,p);return I==-1?Ma:(p=Number(l.substring(p,I)),isNaN(p)?Qh:(I+=1,I+p>l.length?Ma:(l=l.slice(I,I+p),o.C=I+p,l)))}an.prototype.cancel=function(){this.K=!0,Mn(this)};function Vs(o){o.T=Date.now()+o.H,Xh(o,o.H)}function Xh(o,l){if(o.D!=null)throw Error("WatchDog timer not null");o.D=pi(h(o.aa,o),l)}function Ua(o){o.D&&(a.clearTimeout(o.D),o.D=null)}an.prototype.aa=function(){this.D=null;let o=Date.now();o-this.T>=0?(w_(this.i,this.B),this.M!=2&&(fi(),ct(17)),Mn(this),this.m=2,_i(this)):Xh(this,this.T-o)};function _i(o){o.j.I==0||o.K||Td(o.j,o)}function Mn(o){Ua(o);var l=o.O;l&&typeof l.dispose=="function"&&l.dispose(),o.O=null,li(o.V),o.g&&(l=o.g,o.g=null,l.abort(),l.dispose())}function Ba(o,l){try{var p=o.j;if(p.I!=0&&(p.g==o||qa(p.h,o))){if(!o.L&&qa(p.h,o)&&p.I==3){try{var I=p.Ba.g.parse(l)}catch{I=null}if(Array.isArray(I)&&I.length==3){var R=I;if(R[0]==0){e:if(!p.v){if(p.g)if(p.g.F+3e3<o.F)js(p),Bs(p);else break e;Ka(p),ct(18)}}else p.xa=R[1],0<p.xa-p.K&&R[2]<37500&&p.F&&p.A==0&&!p.C&&(p.C=pi(h(p.Va,p),6e3));td(p.h)<=1&&p.ta&&(p.ta=void 0)}else Un(p,11)}else if((o.L||p.g==o)&&js(p),!E(l))for(R=p.Ba.g.parse(l),l=0;l<R.length;l++){let Pe=R[l],Ye=Pe[0];if(!(Ye<=p.K))if(p.K=Ye,Pe=Pe[1],p.I==2)if(Pe[0]=="c"){p.M=Pe[1],p.ba=Pe[2];let Ot=Pe[3];Ot!=null&&(p.ka=Ot,p.j.info("VER="+p.ka));let Bn=Pe[4];Bn!=null&&(p.za=Bn,p.j.info("SVER="+p.za));let hn=Pe[5];hn!=null&&typeof hn=="number"&&hn>0&&(I=1.5*hn,p.O=I,p.j.info("backChannelRequestTimeoutMs_="+I)),I=p;let dn=o.g;if(dn){let Gs=dn.g?dn.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Gs){var x=I.h;x.g||Gs.indexOf("spdy")==-1&&Gs.indexOf("quic")==-1&&Gs.indexOf("h2")==-1||(x.j=x.l,x.g=new Set,x.h&&(ja(x,x.h),x.h=null))}if(I.G){let Ha=dn.g?dn.g.getResponseHeader("X-HTTP-Session-Id"):null;Ha&&(I.wa=Ha,Oe(I.J,I.G,Ha))}}p.I=3,p.l&&p.l.ra(),p.aa&&(p.T=Date.now()-o.F,p.j.info("Handshake RTT: "+p.T+"ms")),I=p;var K=o;if(I.na=Sd(I,I.L?I.ba:null,I.W),K.L){nd(I.h,K);var pe=K,Qe=I.O;Qe&&(pe.H=Qe),pe.D&&(Ua(pe),Vs(pe)),I.g=K}else vd(I);p.i.length>0&&qs(p)}else Pe[0]!="stop"&&Pe[0]!="close"||Un(p,7);else p.I==3&&(Pe[0]=="stop"||Pe[0]=="close"?Pe[0]=="stop"?Un(p,7):$a(p):Pe[0]!="noop"&&p.l&&p.l.qa(Pe),p.A=0)}}fi(4)}catch{}}var b_=class{constructor(o,l){this.g=o,this.map=l}};function Zh(o){this.l=o||10,a.PerformanceNavigationTiming?(o=a.performance.getEntriesByType("navigation"),o=o.length>0&&(o[0].nextHopProtocol=="hq"||o[0].nextHopProtocol=="h2")):o=!!(a.chrome&&a.chrome.loadTimes&&a.chrome.loadTimes()&&a.chrome.loadTimes().wasFetchedViaSpdy),this.j=o?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function ed(o){return o.h?!0:o.g?o.g.size>=o.j:!1}function td(o){return o.h?1:o.g?o.g.size:0}function qa(o,l){return o.h?o.h==l:o.g?o.g.has(l):!1}function ja(o,l){o.g?o.g.add(l):o.h=l}function nd(o,l){o.h&&o.h==l?o.h=null:o.g&&o.g.has(l)&&o.g.delete(l)}Zh.prototype.cancel=function(){if(this.i=rd(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let o of this.g.values())o.cancel();this.g.clear()}};function rd(o){if(o.h!=null)return o.i.concat(o.h.G);if(o.g!=null&&o.g.size!==0){let l=o.i;for(let p of o.g.values())l=l.concat(p.G);return l}return A(o.i)}var id=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function A_(o,l){if(o){o=o.split("&");for(let p=0;p<o.length;p++){let I=o[p].indexOf("="),R,x=null;I>=0?(R=o[p].substring(0,I),x=o[p].substring(I+1)):R=o[p],l(R,x?decodeURIComponent(x.replace(/\+/g," ")):"")}}}function cn(o){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let l;o instanceof cn?(this.l=o.l,yi(this,o.j),this.o=o.o,this.g=o.g,wi(this,o.u),this.h=o.h,za(this,ld(o.i)),this.m=o.m):o&&(l=String(o).match(id))?(this.l=!1,yi(this,l[1]||"",!0),this.o=Ii(l[2]||""),this.g=Ii(l[3]||"",!0),wi(this,l[4]),this.h=Ii(l[5]||"",!0),za(this,l[6]||"",!0),this.m=Ii(l[7]||"")):(this.l=!1,this.i=new Ei(null,this.l))}cn.prototype.toString=function(){let o=[];var l=this.j;l&&o.push(vi(l,sd,!0),":");var p=this.g;return(p||l=="file")&&(o.push("//"),(l=this.o)&&o.push(vi(l,sd,!0),"@"),o.push(gi(p).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),p=this.u,p!=null&&o.push(":",String(p))),(p=this.h)&&(this.g&&p.charAt(0)!="/"&&o.push("/"),o.push(vi(p,p.charAt(0)=="/"?P_:R_,!0))),(p=this.i.toString())&&o.push("?",p),(p=this.m)&&o.push("#",vi(p,C_)),o.join("")},cn.prototype.resolve=function(o){let l=xt(this),p=!!o.j;p?yi(l,o.j):p=!!o.o,p?l.o=o.o:p=!!o.g,p?l.g=o.g:p=o.u!=null;var I=o.h;if(p)wi(l,o.u);else if(p=!!o.h){if(I.charAt(0)!="/")if(this.g&&!this.h)I="/"+I;else{var R=l.h.lastIndexOf("/");R!=-1&&(I=l.h.slice(0,R+1)+I)}if(R=I,R==".."||R==".")I="";else if(R.indexOf("./")!=-1||R.indexOf("/.")!=-1){I=R.lastIndexOf("/",0)==0,R=R.split("/");let x=[];for(let K=0;K<R.length;){let pe=R[K++];pe=="."?I&&K==R.length&&x.push(""):pe==".."?((x.length>1||x.length==1&&x[0]!="")&&x.pop(),I&&K==R.length&&x.push("")):(x.push(pe),I=!0)}I=x.join("/")}else I=R}return p?l.h=I:p=o.i.toString()!=="",p?za(l,ld(o.i)):p=!!o.m,p&&(l.m=o.m),l};function xt(o){return new cn(o)}function yi(o,l,p){o.j=p?Ii(l,!0):l,o.j&&(o.j=o.j.replace(/:$/,""))}function wi(o,l){if(l){if(l=Number(l),isNaN(l)||l<0)throw Error("Bad port number "+l);o.u=l}else o.u=null}function za(o,l,p){l instanceof Ei?(o.i=l,D_(o.i,o.l)):(p||(l=vi(l,k_)),o.i=new Ei(l,o.l))}function Oe(o,l,p){o.i.set(l,p)}function Ls(o){return Oe(o,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),o}function Ii(o,l){return o?l?decodeURI(o.replace(/%25/g,"%2525")):decodeURIComponent(o):""}function vi(o,l,p){return typeof o=="string"?(o=encodeURI(o).replace(l,S_),p&&(o=o.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),o):null}function S_(o){return o=o.charCodeAt(0),"%"+(o>>4&15).toString(16)+(o&15).toString(16)}var sd=/[#\/\?@]/g,R_=/[#\?:]/g,P_=/[#\?]/g,k_=/[#\?@]/g,C_=/#/g;function Ei(o,l){this.h=this.g=null,this.i=o||null,this.j=!!l}function Fn(o){o.g||(o.g=new Map,o.h=0,o.i&&A_(o.i,function(l,p){o.add(decodeURIComponent(l.replace(/\+/g," ")),p)}))}n=Ei.prototype,n.add=function(o,l){Fn(this),this.i=null,o=yr(this,o);let p=this.g.get(o);return p||this.g.set(o,p=[]),p.push(l),this.h+=1,this};function od(o,l){Fn(o),l=yr(o,l),o.g.has(l)&&(o.i=null,o.h-=o.g.get(l).length,o.g.delete(l))}function ad(o,l){return Fn(o),l=yr(o,l),o.g.has(l)}n.forEach=function(o,l){Fn(this),this.g.forEach(function(p,I){p.forEach(function(R){o.call(l,R,I,this)},this)},this)};function cd(o,l){Fn(o);let p=[];if(typeof l=="string")ad(o,l)&&(p=p.concat(o.g.get(yr(o,l))));else for(o=Array.from(o.g.values()),l=0;l<o.length;l++)p=p.concat(o[l]);return p}n.set=function(o,l){return Fn(this),this.i=null,o=yr(this,o),ad(this,o)&&(this.h-=this.g.get(o).length),this.g.set(o,[l]),this.h+=1,this},n.get=function(o,l){return o?(o=cd(this,o),o.length>0?String(o[0]):l):l};function ud(o,l,p){od(o,l),p.length>0&&(o.i=null,o.g.set(yr(o,l),A(p)),o.h+=p.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";let o=[],l=Array.from(this.g.keys());for(let I=0;I<l.length;I++){var p=l[I];let R=gi(p);p=cd(this,p);for(let x=0;x<p.length;x++){let K=R;p[x]!==""&&(K+="="+gi(p[x])),o.push(K)}}return this.i=o.join("&")};function ld(o){let l=new Ei;return l.i=o.i,o.g&&(l.g=new Map(o.g),l.h=o.h),l}function yr(o,l){return l=String(l),o.j&&(l=l.toLowerCase()),l}function D_(o,l){l&&!o.j&&(Fn(o),o.i=null,o.g.forEach(function(p,I){let R=I.toLowerCase();I!=R&&(od(this,I),ud(this,R,p))},o)),o.j=l}function N_(o,l){let p=new mi;if(a.Image){let I=new Image;I.onload=g(un,p,"TestLoadImage: loaded",!0,l,I),I.onerror=g(un,p,"TestLoadImage: error",!1,l,I),I.onabort=g(un,p,"TestLoadImage: abort",!1,l,I),I.ontimeout=g(un,p,"TestLoadImage: timeout",!1,l,I),a.setTimeout(function(){I.ontimeout&&I.ontimeout()},1e4),I.src=o}else l(!1)}function x_(o,l){let p=new mi,I=new AbortController,R=setTimeout(()=>{I.abort(),un(p,"TestPingServer: timeout",!1,l)},1e4);fetch(o,{signal:I.signal}).then(x=>{clearTimeout(R),x.ok?un(p,"TestPingServer: ok",!0,l):un(p,"TestPingServer: server error",!1,l)}).catch(()=>{clearTimeout(R),un(p,"TestPingServer: error",!1,l)})}function un(o,l,p,I,R){try{R&&(R.onload=null,R.onerror=null,R.onabort=null,R.ontimeout=null),I(p)}catch{}}function O_(){this.g=new Vn}function Ms(o){this.i=o.Sb||null,this.h=o.ab||!1}w(Ms,hi),Ms.prototype.g=function(){return new Fs(this.i,this.h)};function Fs(o,l){be.call(this),this.H=o,this.o=l,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}w(Fs,be),n=Fs.prototype,n.open=function(o,l){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=o,this.D=l,this.readyState=1,bi(this)},n.send=function(o){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;let l={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};o&&(l.body=o),(this.H||a).fetch(new Request(this.D,l)).then(this.Pa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,Ti(this)),this.readyState=0},n.Pa=function(o){if(this.g&&(this.l=o,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=o.headers,this.readyState=2,bi(this)),this.g&&(this.readyState=3,bi(this),this.g)))if(this.responseType==="arraybuffer")o.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof a.ReadableStream<"u"&&"body"in o){if(this.j=o.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;hd(this)}else o.text().then(this.Oa.bind(this),this.ga.bind(this))};function hd(o){o.j.read().then(o.Ma.bind(o)).catch(o.ga.bind(o))}n.Ma=function(o){if(this.g){if(this.o&&o.value)this.response.push(o.value);else if(!this.o){var l=o.value?o.value:new Uint8Array(0);(l=this.B.decode(l,{stream:!o.done}))&&(this.response=this.responseText+=l)}o.done?Ti(this):bi(this),this.readyState==3&&hd(this)}},n.Oa=function(o){this.g&&(this.response=this.responseText=o,Ti(this))},n.Na=function(o){this.g&&(this.response=o,Ti(this))},n.ga=function(){this.g&&Ti(this)};function Ti(o){o.readyState=4,o.l=null,o.j=null,o.B=null,bi(o)}n.setRequestHeader=function(o,l){this.A.append(o,l)},n.getResponseHeader=function(o){return this.h&&this.h.get(o.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";let o=[],l=this.h.entries();for(var p=l.next();!p.done;)p=p.value,o.push(p[0]+": "+p[1]),p=l.next();return o.join(`\r
`)};function bi(o){o.onreadystatechange&&o.onreadystatechange.call(o)}Object.defineProperty(Fs.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(o){this.m=o?"include":"same-origin"}});function dd(o){let l="";return ne(o,function(p,I){l+=I,l+=":",l+=p,l+=`\r
`}),l}function Ga(o,l,p){e:{for(I in p){var I=!1;break e}I=!0}I||(p=dd(p),typeof o=="string"?p!=null&&gi(p):Oe(o,l,p))}function Ue(o){be.call(this),this.headers=new Map,this.L=o||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}w(Ue,be);var V_=/^https?$/i,L_=["POST","PUT"];n=Ue.prototype,n.Fa=function(o){this.H=o},n.ea=function(o,l,p,I){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+o);l=l?l.toUpperCase():"GET",this.D=o,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():Wh.g(),this.g.onreadystatechange=b(h(this.Ca,this));try{this.B=!0,this.g.open(l,String(o),!0),this.B=!1}catch(x){fd(this,x);return}if(o=p||"",p=new Map(this.headers),I)if(Object.getPrototypeOf(I)===Object.prototype)for(var R in I)p.set(R,I[R]);else if(typeof I.keys=="function"&&typeof I.get=="function")for(let x of I.keys())p.set(x,I.get(x));else throw Error("Unknown input type for opt_headers: "+String(I));I=Array.from(p.keys()).find(x=>x.toLowerCase()=="content-type"),R=a.FormData&&o instanceof a.FormData,!(Array.prototype.indexOf.call(L_,l,void 0)>=0)||I||R||p.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[x,K]of p)this.g.setRequestHeader(x,K);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(o),this.v=!1}catch(x){fd(this,x)}};function fd(o,l){o.h=!1,o.g&&(o.j=!0,o.g.abort(),o.j=!1),o.l=l,o.o=5,pd(o),Us(o)}function pd(o){o.A||(o.A=!0,xe(o,"complete"),xe(o,"error"))}n.abort=function(o){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=o||7,xe(this,"complete"),xe(this,"abort"),Us(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Us(this,!0)),Ue.Z.N.call(this)},n.Ca=function(){this.u||(this.B||this.v||this.j?md(this):this.Xa())},n.Xa=function(){md(this)};function md(o){if(o.h&&typeof s<"u"){if(o.v&&ln(o)==4)setTimeout(o.Ca.bind(o),0);else if(xe(o,"readystatechange"),ln(o)==4){o.h=!1;try{let x=o.ca();e:switch(x){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var l=!0;break e;default:l=!1}var p;if(!(p=l)){var I;if(I=x===0){let K=String(o.D).match(id)[1]||null;!K&&a.self&&a.self.location&&(K=a.self.location.protocol.slice(0,-1)),I=!V_.test(K?K.toLowerCase():"")}p=I}if(p)xe(o,"complete"),xe(o,"success");else{o.o=6;try{var R=ln(o)>2?o.g.statusText:""}catch{R=""}o.l=R+" ["+o.ca()+"]",pd(o)}}finally{Us(o)}}}}function Us(o,l){if(o.g){o.m&&(clearTimeout(o.m),o.m=null);let p=o.g;o.g=null,l||xe(o,"ready");try{p.onreadystatechange=null}catch{}}}n.isActive=function(){return!!this.g};function ln(o){return o.g?o.g.readyState:0}n.ca=function(){try{return ln(this)>2?this.g.status:-1}catch{return-1}},n.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.La=function(o){if(this.g){var l=this.g.responseText;return o&&l.indexOf(o)==0&&(l=l.substring(o.length)),It(l)}};function gd(o){try{if(!o.g)return null;if("response"in o.g)return o.g.response;switch(o.F){case"":case"text":return o.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in o.g)return o.g.mozResponseArrayBuffer}return null}catch{return null}}function M_(o){let l={};o=(o.g&&ln(o)>=2&&o.g.getAllResponseHeaders()||"").split(`\r
`);for(let I=0;I<o.length;I++){if(E(o[I]))continue;var p=v_(o[I]);let R=p[0];if(p=p[1],typeof p!="string")continue;p=p.trim();let x=l[R]||[];l[R]=x,x.push(p)}ae(l,function(I){return I.join(", ")})}n.ya=function(){return this.o},n.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function Ai(o,l,p){return p&&p.internalChannelParams&&p.internalChannelParams[o]||l}function _d(o){this.za=0,this.i=[],this.j=new mi,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=Ai("failFast",!1,o),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=Ai("baseRetryDelayMs",5e3,o),this.Za=Ai("retryDelaySeedMs",1e4,o),this.Ta=Ai("forwardChannelMaxRetries",2,o),this.va=Ai("forwardChannelRequestTimeoutMs",2e4,o),this.ma=o&&o.xmlHttpFactory||void 0,this.Ua=o&&o.Rb||void 0,this.Aa=o&&o.useFetchStreams||!1,this.O=void 0,this.L=o&&o.supportsCrossDomainXhr||!1,this.M="",this.h=new Zh(o&&o.concurrentRequestLimit),this.Ba=new O_,this.S=o&&o.fastHandshake||!1,this.R=o&&o.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=o&&o.Pb||!1,o&&o.ua&&this.j.ua(),o&&o.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&o&&o.detectBufferingProxy||!1,this.ia=void 0,o&&o.longPollingTimeout&&o.longPollingTimeout>0&&(this.ia=o.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}n=_d.prototype,n.ka=8,n.I=1,n.connect=function(o,l,p,I){ct(0),this.W=o,this.H=l||{},p&&I!==void 0&&(this.H.OSID=p,this.H.OAID=I),this.F=this.X,this.J=Sd(this,null,this.W),qs(this)};function $a(o){if(yd(o),o.I==3){var l=o.V++,p=xt(o.J);if(Oe(p,"SID",o.M),Oe(p,"RID",l),Oe(p,"TYPE","terminate"),Si(o,p),l=new an(o,o.j,l),l.M=2,l.A=Ls(xt(p)),p=!1,a.navigator&&a.navigator.sendBeacon)try{p=a.navigator.sendBeacon(l.A.toString(),"")}catch{}!p&&a.Image&&(new Image().src=l.A,p=!0),p||(l.g=Rd(l.j,null),l.g.ea(l.A)),l.F=Date.now(),Vs(l)}Ad(o)}function Bs(o){o.g&&(Wa(o),o.g.cancel(),o.g=null)}function yd(o){Bs(o),o.v&&(a.clearTimeout(o.v),o.v=null),js(o),o.h.cancel(),o.m&&(typeof o.m=="number"&&a.clearTimeout(o.m),o.m=null)}function qs(o){if(!ed(o.h)&&!o.m){o.m=!0;var l=o.Ea;N||d(),v||(N(),v=!0),m.add(l,o),o.D=0}}function F_(o,l){return td(o.h)>=o.h.j-(o.m?1:0)?!1:o.m?(o.i=l.G.concat(o.i),!0):o.I==1||o.I==2||o.D>=(o.Sa?0:o.Ta)?!1:(o.m=pi(h(o.Ea,o,l),bd(o,o.D)),o.D++,!0)}n.Ea=function(o){if(this.m)if(this.m=null,this.I==1){if(!o){this.V=Math.floor(Math.random()*1e5),o=this.V++;let R=new an(this,this.j,o),x=this.o;if(this.U&&(x?(x=Y(x),Ie(x,this.U)):x=this.U),this.u!==null||this.R||(R.J=x,x=null),this.S)e:{for(var l=0,p=0;p<this.i.length;p++){t:{var I=this.i[p];if("__data__"in I.map&&(I=I.map.__data__,typeof I=="string")){I=I.length;break t}I=void 0}if(I===void 0)break;if(l+=I,l>4096){l=p;break e}if(l===4096||p===this.i.length-1){l=p+1;break e}}l=1e3}else l=1e3;l=Id(this,R,l),p=xt(this.J),Oe(p,"RID",o),Oe(p,"CVER",22),this.G&&Oe(p,"X-HTTP-Session-Id",this.G),Si(this,p),x&&(this.R?l="headers="+gi(dd(x))+"&"+l:this.u&&Ga(p,this.u,x)),ja(this.h,R),this.Ra&&Oe(p,"TYPE","init"),this.S?(Oe(p,"$req",l),Oe(p,"SID","null"),R.U=!0,Fa(R,p,null)):Fa(R,p,l),this.I=2}}else this.I==3&&(o?wd(this,o):this.i.length==0||ed(this.h)||wd(this))};function wd(o,l){var p;l?p=l.l:p=o.V++;let I=xt(o.J);Oe(I,"SID",o.M),Oe(I,"RID",p),Oe(I,"AID",o.K),Si(o,I),o.u&&o.o&&Ga(I,o.u,o.o),p=new an(o,o.j,p,o.D+1),o.u===null&&(p.J=o.o),l&&(o.i=l.G.concat(o.i)),l=Id(o,p,1e3),p.H=Math.round(o.va*.5)+Math.round(o.va*.5*Math.random()),ja(o.h,p),Fa(p,I,l)}function Si(o,l){o.H&&ne(o.H,function(p,I){Oe(l,I,p)}),o.l&&ne({},function(p,I){Oe(l,I,p)})}function Id(o,l,p){p=Math.min(o.i.length,p);let I=o.l?h(o.l.Ka,o.l,o):null;e:{var R=o.i;let pe=-1;for(;;){let Qe=["count="+p];pe==-1?p>0?(pe=R[0].g,Qe.push("ofs="+pe)):pe=0:Qe.push("ofs="+pe);let Pe=!0;for(let Ye=0;Ye<p;Ye++){var x=R[Ye].g;let Ot=R[Ye].map;if(x-=pe,x<0)pe=Math.max(0,R[Ye].g-100),Pe=!1;else try{x="req"+x+"_"||"";try{var K=Ot instanceof Map?Ot:Object.entries(Ot);for(let[Bn,hn]of K){let dn=hn;c(hn)&&(dn=Nt(hn)),Qe.push(x+Bn+"="+encodeURIComponent(dn))}}catch(Bn){throw Qe.push(x+"type="+encodeURIComponent("_badmap")),Bn}}catch{I&&I(Ot)}}if(Pe){K=Qe.join("&");break e}}K=void 0}return o=o.i.splice(0,p),l.G=o,K}function vd(o){if(!o.g&&!o.v){o.Y=1;var l=o.Da;N||d(),v||(N(),v=!0),m.add(l,o),o.A=0}}function Ka(o){return o.g||o.v||o.A>=3?!1:(o.Y++,o.v=pi(h(o.Da,o),bd(o,o.A)),o.A++,!0)}n.Da=function(){if(this.v=null,Ed(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var o=4*this.T;this.j.info("BP detection timer enabled: "+o),this.B=pi(h(this.Wa,this),o)}},n.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,ct(10),Bs(this),Ed(this))};function Wa(o){o.B!=null&&(a.clearTimeout(o.B),o.B=null)}function Ed(o){o.g=new an(o,o.j,"rpc",o.Y),o.u===null&&(o.g.J=o.o),o.g.P=0;var l=xt(o.na);Oe(l,"RID","rpc"),Oe(l,"SID",o.M),Oe(l,"AID",o.K),Oe(l,"CI",o.F?"0":"1"),!o.F&&o.ia&&Oe(l,"TO",o.ia),Oe(l,"TYPE","xmlhttp"),Si(o,l),o.u&&o.o&&Ga(l,o.u,o.o),o.O&&(o.g.H=o.O);var p=o.g;o=o.ba,p.M=1,p.A=Ls(xt(l)),p.u=null,p.R=!0,Jh(p,o)}n.Va=function(){this.C!=null&&(this.C=null,Bs(this),Ka(this),ct(19))};function js(o){o.C!=null&&(a.clearTimeout(o.C),o.C=null)}function Td(o,l){var p=null;if(o.g==l){js(o),Wa(o),o.g=null;var I=2}else if(qa(o.h,l))p=l.G,nd(o.h,l),I=1;else return;if(o.I!=0){if(l.o)if(I==1){p=l.u?l.u.length:0,l=Date.now()-l.F;var R=o.D;I=xs(),xe(I,new $h(I,p)),qs(o)}else vd(o);else if(R=l.m,R==3||R==0&&l.X>0||!(I==1&&F_(o,l)||I==2&&Ka(o)))switch(p&&p.length>0&&(l=o.h,l.i=l.i.concat(p)),R){case 1:Un(o,5);break;case 4:Un(o,10);break;case 3:Un(o,6);break;default:Un(o,2)}}}function bd(o,l){let p=o.Qa+Math.floor(Math.random()*o.Za);return o.isActive()||(p*=2),p*l}function Un(o,l){if(o.j.info("Error code "+l),l==2){var p=h(o.bb,o),I=o.Ua;let R=!I;I=new cn(I||"//www.google.com/images/cleardot.gif"),a.location&&a.location.protocol=="http"||yi(I,"https"),Ls(I),R?N_(I.toString(),p):x_(I.toString(),p)}else ct(2);o.I=0,o.l&&o.l.pa(l),Ad(o),yd(o)}n.bb=function(o){o?(this.j.info("Successfully pinged google.com"),ct(2)):(this.j.info("Failed to ping google.com"),ct(1))};function Ad(o){if(o.I=0,o.ja=[],o.l){let l=rd(o.h);(l.length!=0||o.i.length!=0)&&(C(o.ja,l),C(o.ja,o.i),o.h.i.length=0,A(o.i),o.i.length=0),o.l.oa()}}function Sd(o,l,p){var I=p instanceof cn?xt(p):new cn(p);if(I.g!="")l&&(I.g=l+"."+I.g),wi(I,I.u);else{var R=a.location;I=R.protocol,l=l?l+"."+R.hostname:R.hostname,R=+R.port;let x=new cn(null);I&&yi(x,I),l&&(x.g=l),R&&wi(x,R),p&&(x.h=p),I=x}return p=o.G,l=o.wa,p&&l&&Oe(I,p,l),Oe(I,"VER",o.ka),Si(o,I),I}function Rd(o,l,p){if(l&&!o.L)throw Error("Can't create secondary domain capable XhrIo object.");return l=o.Aa&&!o.ma?new Ue(new Ms({ab:p})):new Ue(o.ma),l.Fa(o.L),l}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function Pd(){}n=Pd.prototype,n.ra=function(){},n.qa=function(){},n.pa=function(){},n.oa=function(){},n.isActive=function(){return!0},n.Ka=function(){};function zs(){}zs.prototype.g=function(o,l){return new ft(o,l)};function ft(o,l){be.call(this),this.g=new _d(l),this.l=o,this.h=l&&l.messageUrlParams||null,o=l&&l.messageHeaders||null,l&&l.clientProtocolHeaderRequired&&(o?o["X-Client-Protocol"]="webchannel":o={"X-Client-Protocol":"webchannel"}),this.g.o=o,o=l&&l.initMessageHeaders||null,l&&l.messageContentType&&(o?o["X-WebChannel-Content-Type"]=l.messageContentType:o={"X-WebChannel-Content-Type":l.messageContentType}),l&&l.sa&&(o?o["X-WebChannel-Client-Profile"]=l.sa:o={"X-WebChannel-Client-Profile":l.sa}),this.g.U=o,(o=l&&l.Qb)&&!E(o)&&(this.g.u=o),this.A=l&&l.supportsCrossDomainXhr||!1,this.v=l&&l.sendRawJson||!1,(l=l&&l.httpSessionIdParam)&&!E(l)&&(this.g.G=l,o=this.h,o!==null&&l in o&&(o=this.h,l in o&&delete o[l])),this.j=new wr(this)}w(ft,be),ft.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},ft.prototype.close=function(){$a(this.g)},ft.prototype.o=function(o){var l=this.g;if(typeof o=="string"){var p={};p.__data__=o,o=p}else this.v&&(p={},p.__data__=Nt(o),o=p);l.i.push(new b_(l.Ya++,o)),l.I==3&&qs(l)},ft.prototype.N=function(){this.g.l=null,delete this.j,$a(this.g),delete this.g,ft.Z.N.call(this)};function kd(o){Oa.call(this),o.__headers__&&(this.headers=o.__headers__,this.statusCode=o.__status__,delete o.__headers__,delete o.__status__);var l=o.__sm__;if(l){e:{for(let p in l){o=p;break e}o=void 0}(this.i=o)&&(o=this.i,l=l!==null&&o in l?l[o]:void 0),this.data=l}else this.data=o}w(kd,Oa);function Cd(){Va.call(this),this.status=1}w(Cd,Va);function wr(o){this.g=o}w(wr,Pd),wr.prototype.ra=function(){xe(this.g,"a")},wr.prototype.qa=function(o){xe(this.g,new kd(o))},wr.prototype.pa=function(o){xe(this.g,new Cd)},wr.prototype.oa=function(){xe(this.g,"b")},zs.prototype.createWebChannel=zs.prototype.g,ft.prototype.send=ft.prototype.o,ft.prototype.open=ft.prototype.m,ft.prototype.close=ft.prototype.close,tu=Jt.createWebChannelTransport=function(){return new zs},eu=Jt.getStatEventTarget=function(){return xs()},Zc=Jt.Event=Ln,So=Jt.Stat={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},Os.NO_ERROR=0,Os.TIMEOUT=8,Os.HTTP_ERROR=6,Qi=Jt.ErrorCode=Os,Kh.COMPLETE="complete",Xc=Jt.EventType=Kh,qh.EventType=di,di.OPEN="a",di.CLOSE="b",di.ERROR="c",di.MESSAGE="d",be.prototype.listen=be.prototype.J,Pr=Jt.WebChannel=qh,TI=Jt.FetchXmlHttpFactory=Ms,Ue.prototype.listenOnce=Ue.prototype.K,Ue.prototype.getLastError=Ue.prototype.Ha,Ue.prototype.getLastErrorCode=Ue.prototype.ya,Ue.prototype.getStatus=Ue.prototype.ca,Ue.prototype.getResponseJson=Ue.prototype.La,Ue.prototype.getResponseText=Ue.prototype.la,Ue.prototype.send=Ue.prototype.ea,Ue.prototype.setWithCredentials=Ue.prototype.Fa,Yc=Jt.XhrIo=Ue}).apply(typeof Ao<"u"?Ao:typeof self<"u"?self:typeof window<"u"?window:{});var ep="@firebase/firestore",tp="4.9.2";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var ei="12.3.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var tr=new fn("@firebase/firestore");function kr(){return tr.logLevel}function Z(n,...e){if(tr.logLevel<=ge.DEBUG){let t=e.map(Wl);tr.debug(`Firestore (${ei}): ${n}`,...t)}}function Xt(n,...e){if(tr.logLevel<=ge.ERROR){let t=e.map(Wl);tr.error(`Firestore (${ei}): ${n}`,...t)}}function Lr(n,...e){if(tr.logLevel<=ge.WARN){let t=e.map(Wl);tr.warn(`Firestore (${ei}): ${n}`,...t)}}function Wl(n){if(typeof n=="string")return n;try{/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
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
 */function se(n,e,t){let r="Unexpected state";typeof e=="string"?r=e:t=e,$p(n,r,t)}function $p(n,e,t){let r=`FIRESTORE (${ei}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{r+=" CONTEXT: "+JSON.stringify(t)}catch{r+=" CONTEXT: "+t}throw Xt(r),new Error(r)}function Ee(n,e,t,r){let i="Unexpected state";typeof t=="string"?i=t:r=t,n||$p(e,i,r)}function le(n,e){return n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var B={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},Q=class extends pt{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var At=class{constructor(){this.promise=new Promise(((e,t)=>{this.resolve=e,this.reject=t}))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xo=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},ou=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(Ze.UNAUTHENTICATED)))}shutdown(){}},au=class{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable((()=>t(this.token.user)))}shutdown(){this.changeListener=null}},cu=class{constructor(e){this.t=e,this.currentUser=Ze.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){Ee(this.o===void 0,42304);let r=this.i,i=u=>this.i!==r?(r=this.i,t(u)):Promise.resolve(),s=new At;this.o=()=>{this.i++,this.currentUser=this.u(),s.resolve(),s=new At,e.enqueueRetryable((()=>i(this.currentUser)))};let a=()=>{let u=s;e.enqueueRetryable((async()=>{await u.promise,await i(this.currentUser)}))},c=u=>{Z("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.o&&(this.auth.addAuthTokenListener(this.o),a())};this.t.onInit((u=>c(u))),setTimeout((()=>{if(!this.auth){let u=this.t.getImmediate({optional:!0});u?c(u):(Z("FirebaseAuthCredentialsProvider","Auth not yet detected"),s.resolve(),s=new At)}}),0),a()}getToken(){let e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then((r=>this.i!==e?(Z("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(Ee(typeof r.accessToken=="string",31837,{l:r}),new xo(r.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){let e=this.auth&&this.auth.getUid();return Ee(e===null||typeof e=="string",2055,{h:e}),new Ze(e)}},uu=class{constructor(e,t,r){this.P=e,this.T=t,this.I=r,this.type="FirstParty",this.user=Ze.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);let e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}},lu=class{constructor(e,t,r){this.P=e,this.T=t,this.I=r}getToken(){return Promise.resolve(new uu(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable((()=>t(Ze.FIRST_PARTY)))}shutdown(){}invalidateToken(){}},Oo=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},hu=class{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,Et(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){Ee(this.o===void 0,3512);let r=s=>{s.error!=null&&Z("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${s.error.message}`);let a=s.token!==this.m;return this.m=s.token,Z("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(s.token):Promise.resolve()};this.o=s=>{e.enqueueRetryable((()=>r(s)))};let i=s=>{Z("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=s,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit((s=>i(s))),setTimeout((()=>{if(!this.appCheck){let s=this.V.getImmediate({optional:!0});s?i(s):Z("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.p)return Promise.resolve(new Oo(this.p));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((t=>t?(Ee(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new Oo(t.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bI(n){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let r=0;r<n;r++)t[r]=Math.floor(256*Math.random());return t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rs=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),r="";for(;r.length<20;){let i=bI(40);for(let s=0;s<i.length;++s)r.length<20&&i[s]<t&&(r+=e.charAt(i[s]%62))}return r}};function _e(n,e){return n<e?-1:n>e?1:0}function du(n,e){let t=Math.min(n.length,e.length);for(let r=0;r<t;r++){let i=n.charAt(r),s=e.charAt(r);if(i!==s)return nu(i)===nu(s)?_e(i,s):nu(i)?1:-1}return _e(n.length,e.length)}var AI=55296,SI=57343;function nu(n){let e=n.charCodeAt(0);return e>=AI&&e<=SI}function Mr(n,e,t){return n.length===e.length&&n.every(((r,i)=>t(r,e[i])))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var np="__name__",Vo=class n{constructor(e,t,r){t===void 0?t=0:t>e.length&&se(637,{offset:t,range:e.length}),r===void 0?r=e.length-t:r>e.length-t&&se(1746,{length:r,range:e.length-t}),this.segments=e,this.offset=t,this.len=r}get length(){return this.len}isEqual(e){return n.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof n?e.forEach((r=>{t.push(r)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,r=this.limit();t<r;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let r=Math.min(e.length,t.length);for(let i=0;i<r;i++){let s=n.compareSegments(e.get(i),t.get(i));if(s!==0)return s}return _e(e.length,t.length)}static compareSegments(e,t){let r=n.isNumericId(e),i=n.isNumericId(t);return r&&!i?-1:!r&&i?1:r&&i?n.extractNumericId(e).compare(n.extractNumericId(t)):du(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return Qt.fromString(e.substring(4,e.length-2))}},Ne=class n extends Vo{construct(e,t,r){return new n(e,t,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let r of e){if(r.indexOf("//")>=0)throw new Q(B.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);t.push(...r.split("/").filter((i=>i.length>0)))}return new n(t)}static emptyPath(){return new n([])}},RI=/^[_a-zA-Z][_a-zA-Z0-9]*$/,gt=class n extends Vo{construct(e,t,r){return new n(e,t,r)}static isValidIdentifier(e){return RI.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),n.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===np}static keyField(){return new n([np])}static fromServerFormat(e){let t=[],r="",i=0,s=()=>{if(r.length===0)throw new Q(B.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(r),r=""},a=!1;for(;i<e.length;){let c=e[i];if(c==="\\"){if(i+1===e.length)throw new Q(B.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let u=e[i+1];if(u!=="\\"&&u!=="."&&u!=="`")throw new Q(B.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=u,i+=2}else c==="`"?(a=!a,i++):c!=="."||a?(r+=c,i++):(s(),i++)}if(s(),a)throw new Q(B.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new n(t)}static emptyPath(){return new n([])}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var oe=class n{constructor(e){this.path=e}static fromPath(e){return new n(Ne.fromString(e))}static fromName(e){return new n(Ne.fromString(e).popFirst(5))}static empty(){return new n(Ne.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&Ne.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return Ne.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new n(new Ne(e.slice()))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Kp(n,e,t){if(!t)throw new Q(B.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function PI(n,e,t,r){if(e===!0&&r===!0)throw new Q(B.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function rp(n){if(!oe.isDocumentKey(n))throw new Q(B.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function ip(n){if(oe.isDocumentKey(n))throw new Q(B.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function Wp(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function fa(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{let e=(function(r){return r.constructor?r.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":se(12329,{type:typeof n})}function St(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new Q(B.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=fa(n);throw new Q(B.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}/**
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
 */function He(n,e){let t={typeString:n};return e&&(t.value=e),t}function ws(n,e){if(!Wp(n))throw new Q(B.INVALID_ARGUMENT,"JSON must be an object");let t;for(let r in e)if(e[r]){let i=e[r].typeString,s="value"in e[r]?{value:e[r].value}:void 0;if(!(r in n)){t=`JSON missing required field: '${r}'`;break}let a=n[r];if(i&&typeof a!==i){t=`JSON field '${r}' must be a ${i}.`;break}if(s!==void 0&&a!==s.value){t=`Expected '${r}' field to equal '${s.value}'`;break}}if(t)throw new Q(B.INVALID_ARGUMENT,t);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var sp=-62135596800,op=1e6,Ae=class n{static now(){return n.fromMillis(Date.now())}static fromDate(e){return n.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),r=Math.floor((e-1e3*t)*op);return new n(t,r)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new Q(B.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new Q(B.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<sp)throw new Q(B.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new Q(B.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/op}_compareTo(e){return this.seconds===e.seconds?_e(this.nanoseconds,e.nanoseconds):_e(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:n._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(ws(e,n._jsonSchema))return new n(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-sp;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};Ae._jsonSchemaVersion="firestore/timestamp/1.0",Ae._jsonSchema={type:He("string",Ae._jsonSchemaVersion),seconds:He("number"),nanoseconds:He("number")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ue=class n{static fromTimestamp(e){return new n(e)}static min(){return new n(new Ae(0,0))}static max(){return new n(new Ae(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};/**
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
 */var is=-1,fu=class{constructor(e,t,r,i){this.indexId=e,this.collectionGroup=t,this.fields=r,this.indexState=i}};fu.UNKNOWN_ID=-1;function kI(n,e){let t=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,i=ue.fromTimestamp(r===1e9?new Ae(t+1,0):new Ae(t,r));return new nr(i,oe.empty(),e)}function CI(n){return new nr(n.readTime,n.key,is)}var nr=class n{constructor(e,t,r){this.readTime=e,this.documentKey=t,this.largestBatchId=r}static min(){return new n(ue.min(),oe.empty(),is)}static max(){return new n(ue.max(),oe.empty(),is)}};function DI(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=oe.comparator(n.documentKey,e.documentKey),t!==0?t:_e(n.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var NI="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",pu=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ti(n){if(n.code!==B.FAILED_PRECONDITION||n.message!==NI)throw n;Z("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var j=class n{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)}),(t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)}))}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&se(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new n(((r,i)=>{this.nextCallback=s=>{this.wrapSuccess(e,s).next(r,i)},this.catchCallback=s=>{this.wrapFailure(t,s).next(r,i)}}))}toPromise(){return new Promise(((e,t)=>{this.next(e,t)}))}wrapUserFunction(e){try{let t=e();return t instanceof n?t:n.resolve(t)}catch(t){return n.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction((()=>e(t))):n.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction((()=>e(t))):n.reject(t)}static resolve(e){return new n(((t,r)=>{t(e)}))}static reject(e){return new n(((t,r)=>{r(e)}))}static waitFor(e){return new n(((t,r)=>{let i=0,s=0,a=!1;e.forEach((c=>{++i,c.next((()=>{++s,a&&s===i&&t()}),(u=>r(u)))})),a=!0,s===i&&t()}))}static or(e){let t=n.resolve(!1);for(let r of e)t=t.next((i=>i?n.resolve(i):r()));return t}static forEach(e,t){let r=[];return e.forEach(((i,s)=>{r.push(t.call(this,i,s))})),this.waitFor(r)}static mapArray(e,t){return new n(((r,i)=>{let s=e.length,a=new Array(s),c=0;for(let u=0;u<s;u++){let h=u;t(e[h]).next((g=>{a[h]=g,++c,c===s&&r(a)}),(g=>i(g)))}}))}static doWhile(e,t){return new n(((r,i)=>{let s=()=>{e()===!0?t().next((()=>{s()}),i):r()};s()}))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xI(n){let e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function ni(n){return n.name==="IndexedDbTransactionError"}/**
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
 */var Fr=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=r=>this.ae(r),this.ue=r=>t.writeSequenceNumber(r))}ae(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.ue&&this.ue(e),e}};Fr.ce=-1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Hl=-1;function Is(n){return n==null}function ss(n){return n===0&&1/n==-1/0}function OI(n){return typeof n=="number"&&Number.isInteger(n)&&!ss(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Hp="";function VI(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=ap(e)),e=LI(n.get(t),e);return ap(e)}function LI(n,e){let t=e,r=n.length;for(let i=0;i<r;i++){let s=n.charAt(i);switch(s){case"\0":t+="";break;case Hp:t+="";break;default:t+=s}}return t}function ap(n){return n+Hp+""}/**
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
 */var MI="remoteDocuments",Qp="owner";var Jp="mutationQueues";var Yp="mutations";/**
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
 */var Xp="documentMutations",FI="remoteDocumentsV14";var Zp="remoteDocumentGlobal";var em="targets";var tm="targetDocuments";var nm="targetGlobal",rm="collectionParents";var im="clientMetadata";var sm="bundles";var om="namedQueries";var UI="indexConfiguration";var BI="indexState";var qI="indexEntries";var am="documentOverlays";var jI="globals";var zI=[Jp,Yp,Xp,MI,em,Qp,nm,tm,im,Zp,rm,sm,om],wb=[...zI,am],GI=[Jp,Yp,Xp,FI,em,Qp,nm,tm,im,Zp,rm,sm,om,am],$I=GI,KI=[...$I,UI,BI,qI];var Ib=[...KI,jI];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */function cp(n){let e=0;for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function kn(n,e){for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function cm(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Be=class n{constructor(e,t){this.comparator=e,this.root=t||Ft.EMPTY}insert(e,t){return new n(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,Ft.BLACK,null,null))}remove(e){return new n(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Ft.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let r=this.comparator(e,t.key);if(r===0)return t.value;r<0?t=t.left:r>0&&(t=t.right)}return null}indexOf(e){let t=0,r=this.root;for(;!r.isEmpty();){let i=this.comparator(e,r.key);if(i===0)return t+r.left.size;i<0?r=r.left:(t+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((t,r)=>(e(t,r),!1)))}toString(){let e=[];return this.inorderTraversal(((t,r)=>(e.push(`${t}:${r}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new xr(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new xr(this.root,e,this.comparator,!1)}getReverseIterator(){return new xr(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new xr(this.root,e,this.comparator,!0)}},xr=class{constructor(e,t,r,i){this.isReverse=i,this.nodeStack=[];let s=1;for(;!e.isEmpty();)if(s=t?r(e.key,t):1,t&&i&&(s*=-1),s<0)e=this.isReverse?e.left:e.right;else{if(s===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},Ft=class n{constructor(e,t,r,i,s){this.key=e,this.value=t,this.color=r??n.RED,this.left=i??n.EMPTY,this.right=s??n.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,r,i,s){return new n(e??this.key,t??this.value,r??this.color,i??this.left,s??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,r){let i=this,s=r(e,i.key);return i=s<0?i.copy(null,null,null,i.left.insert(e,t,r),null):s===0?i.copy(null,t,null,null,null):i.copy(null,null,null,null,i.right.insert(e,t,r)),i.fixUp()}removeMin(){if(this.left.isEmpty())return n.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let r,i=this;if(t(e,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(e,t),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),t(e,i.key)===0){if(i.right.isEmpty())return n.EMPTY;r=i.right.min(),i=i.copy(r.key,r.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(e,t))}return i.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,n.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,n.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw se(43730,{key:this.key,value:this.value});if(this.right.isRed())throw se(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw se(27949);return e+(this.isRed()?0:1)}};Ft.EMPTY=null,Ft.RED=!0,Ft.BLACK=!1;Ft.EMPTY=new class{constructor(){this.size=0}get key(){throw se(57766)}get value(){throw se(16141)}get color(){throw se(16727)}get left(){throw se(29726)}get right(){throw se(36894)}copy(e,t,r,i,s){return this}insert(e,t,r){return new Ft(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var et=class n{constructor(e){this.comparator=e,this.data=new Be(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((t,r)=>(e(t),!1)))}forEachInRange(e,t){let r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){let i=r.getNext();if(this.comparator(i.key,e[1])>=0)return;t(i.key)}}forEachWhile(e,t){let r;for(r=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new Lo(this.data.getIterator())}getIteratorFrom(e){return new Lo(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach((r=>{t=t.add(r)})),t}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.data.getIterator(),r=e.data.getIterator();for(;t.hasNext();){let i=t.getNext().key,s=r.getNext().key;if(this.comparator(i,s)!==0)return!1}return!0}toArray(){let e=[];return this.forEach((t=>{e.push(t)})),e}toString(){let e=[];return this.forEach((t=>e.push(t))),"SortedSet("+e.toString()+")"}copy(e){let t=new n(this.comparator);return t.data=e,t}},Lo=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bt=class n{constructor(e){this.fields=e,e.sort(gt.comparator)}static empty(){return new n([])}unionWith(e){let t=new et(gt.comparator);for(let r of this.fields)t=t.add(r);for(let r of e)t=t.add(r);return new n(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Mr(this.fields,e.fields,((t,r)=>t.isEqual(r)))}};/**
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
 */var Mo=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var st=class n{constructor(e){this.binaryString=e}static fromBase64String(e){let t=(function(i){try{return atob(i)}catch(s){throw typeof DOMException<"u"&&s instanceof DOMException?new Mo("Invalid base64 string: "+s):s}})(e);return new n(t)}static fromUint8Array(e){let t=(function(i){let s="";for(let a=0;a<i.length;++a)s+=String.fromCharCode(i[a]);return s})(e);return new n(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){let r=new Uint8Array(t.length);for(let i=0;i<t.length;i++)r[i]=t.charCodeAt(i);return r})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return _e(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};st.EMPTY_BYTE_STRING=new st("");var WI=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Zt(n){if(Ee(!!n,39018),typeof n=="string"){let e=0,t=WI.exec(n);if(Ee(!!t,46558,{timestamp:n}),t[1]){let i=t[1];i=(i+"000000000").substr(0,9),e=Number(i)}let r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:Le(n.seconds),nanos:Le(n.nanos)}}function Le(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function en(n){return typeof n=="string"?st.fromBase64String(n):st.fromUint8Array(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var um="server_timestamp",lm="__type__",hm="__previous_value__",dm="__local_write_time__";function Ql(n){return(n?.mapValue?.fields||{})[lm]?.stringValue===um}function pa(n){let e=n.mapValue.fields[hm];return Ql(e)?pa(e):e}function os(n){let e=Zt(n.mapValue.fields[dm].timestampValue);return new Ae(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mu=class{constructor(e,t,r,i,s,a,c,u,h,g){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=i,this.ssl=s,this.forceLongPolling=a,this.autoDetectLongPolling=c,this.longPollingOptions=u,this.useFetchStreams=h,this.isUsingEmulator=g}},Fo="(default)",Uo=class n{constructor(e,t){this.projectId=e,this.database=t||Fo}static empty(){return new n("","")}get isDefaultDatabase(){return this.database===Fo}isEqual(e){return e instanceof n&&e.projectId===this.projectId&&e.database===this.database}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Jl="__type__",fm="__max__",Ro={mapValue:{fields:{__type__:{stringValue:fm}}}},Yl="__vector__",Ur="value";function Tn(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?Ql(n)?4:mm(n)?9007199254740991:pm(n)?10:11:se(28295,{value:n})}function Bt(n,e){if(n===e)return!0;let t=Tn(n);if(t!==Tn(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return os(n).isEqual(os(e));case 3:return(function(i,s){if(typeof i.timestampValue=="string"&&typeof s.timestampValue=="string"&&i.timestampValue.length===s.timestampValue.length)return i.timestampValue===s.timestampValue;let a=Zt(i.timestampValue),c=Zt(s.timestampValue);return a.seconds===c.seconds&&a.nanos===c.nanos})(n,e);case 5:return n.stringValue===e.stringValue;case 6:return(function(i,s){return en(i.bytesValue).isEqual(en(s.bytesValue))})(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return(function(i,s){return Le(i.geoPointValue.latitude)===Le(s.geoPointValue.latitude)&&Le(i.geoPointValue.longitude)===Le(s.geoPointValue.longitude)})(n,e);case 2:return(function(i,s){if("integerValue"in i&&"integerValue"in s)return Le(i.integerValue)===Le(s.integerValue);if("doubleValue"in i&&"doubleValue"in s){let a=Le(i.doubleValue),c=Le(s.doubleValue);return a===c?ss(a)===ss(c):isNaN(a)&&isNaN(c)}return!1})(n,e);case 9:return Mr(n.arrayValue.values||[],e.arrayValue.values||[],Bt);case 10:case 11:return(function(i,s){let a=i.mapValue.fields||{},c=s.mapValue.fields||{};if(cp(a)!==cp(c))return!1;for(let u in a)if(a.hasOwnProperty(u)&&(c[u]===void 0||!Bt(a[u],c[u])))return!1;return!0})(n,e);default:return se(52216,{left:n})}}function as(n,e){return(n.values||[]).find((t=>Bt(t,e)))!==void 0}function Br(n,e){if(n===e)return 0;let t=Tn(n),r=Tn(e);if(t!==r)return _e(t,r);switch(t){case 0:case 9007199254740991:return 0;case 1:return _e(n.booleanValue,e.booleanValue);case 2:return(function(s,a){let c=Le(s.integerValue||s.doubleValue),u=Le(a.integerValue||a.doubleValue);return c<u?-1:c>u?1:c===u?0:isNaN(c)?isNaN(u)?0:-1:1})(n,e);case 3:return up(n.timestampValue,e.timestampValue);case 4:return up(os(n),os(e));case 5:return du(n.stringValue,e.stringValue);case 6:return(function(s,a){let c=en(s),u=en(a);return c.compareTo(u)})(n.bytesValue,e.bytesValue);case 7:return(function(s,a){let c=s.split("/"),u=a.split("/");for(let h=0;h<c.length&&h<u.length;h++){let g=_e(c[h],u[h]);if(g!==0)return g}return _e(c.length,u.length)})(n.referenceValue,e.referenceValue);case 8:return(function(s,a){let c=_e(Le(s.latitude),Le(a.latitude));return c!==0?c:_e(Le(s.longitude),Le(a.longitude))})(n.geoPointValue,e.geoPointValue);case 9:return lp(n.arrayValue,e.arrayValue);case 10:return(function(s,a){let c=s.fields||{},u=a.fields||{},h=c[Ur]?.arrayValue,g=u[Ur]?.arrayValue,w=_e(h?.values?.length||0,g?.values?.length||0);return w!==0?w:lp(h,g)})(n.mapValue,e.mapValue);case 11:return(function(s,a){if(s===Ro.mapValue&&a===Ro.mapValue)return 0;if(s===Ro.mapValue)return 1;if(a===Ro.mapValue)return-1;let c=s.fields||{},u=Object.keys(c),h=a.fields||{},g=Object.keys(h);u.sort(),g.sort();for(let w=0;w<u.length&&w<g.length;++w){let b=du(u[w],g[w]);if(b!==0)return b;let A=Br(c[u[w]],h[g[w]]);if(A!==0)return A}return _e(u.length,g.length)})(n.mapValue,e.mapValue);default:throw se(23264,{he:t})}}function up(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return _e(n,e);let t=Zt(n),r=Zt(e),i=_e(t.seconds,r.seconds);return i!==0?i:_e(t.nanos,r.nanos)}function lp(n,e){let t=n.values||[],r=e.values||[];for(let i=0;i<t.length&&i<r.length;++i){let s=Br(t[i],r[i]);if(s)return s}return _e(t.length,r.length)}function qr(n){return gu(n)}function gu(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(t){let r=Zt(t);return`time(${r.seconds},${r.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(t){return en(t).toBase64()})(n.bytesValue):"referenceValue"in n?(function(t){return oe.fromName(t).toString()})(n.referenceValue):"geoPointValue"in n?(function(t){return`geo(${t.latitude},${t.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(t){let r="[",i=!0;for(let s of t.values||[])i?i=!1:r+=",",r+=gu(s);return r+"]"})(n.arrayValue):"mapValue"in n?(function(t){let r=Object.keys(t.fields||{}).sort(),i="{",s=!0;for(let a of r)s?s=!1:i+=",",i+=`${a}:${gu(t.fields[a])}`;return i+"}"})(n.mapValue):se(61005,{value:n})}function Co(n){switch(Tn(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:let e=pa(n);return e?16+Co(e):16;case 5:return 2*n.stringValue.length;case 6:return en(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return(function(r){return(r.values||[]).reduce(((i,s)=>i+Co(s)),0)})(n.arrayValue);case 10:case 11:return(function(r){let i=0;return kn(r.fields,((s,a)=>{i+=s.length+Co(a)})),i})(n.mapValue);default:throw se(13486,{value:n})}}function hp(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function _u(n){return!!n&&"integerValue"in n}function Xl(n){return!!n&&"arrayValue"in n}function dp(n){return!!n&&"nullValue"in n}function fp(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function Do(n){return!!n&&"mapValue"in n}function pm(n){return(n?.mapValue?.fields||{})[Jl]?.stringValue===Yl}function Xi(n){if(n.geoPointValue)return{geoPointValue:{...n.geoPointValue}};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:{...n.timestampValue}};if(n.mapValue){let e={mapValue:{fields:{}}};return kn(n.mapValue.fields,((t,r)=>e.mapValue.fields[t]=Xi(r))),e}if(n.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=Xi(n.arrayValue.values[t]);return e}return{...n}}function mm(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===fm}var Eb={mapValue:{fields:{[Jl]:{stringValue:Yl},[Ur]:{arrayValue:{}}}}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var lt=class n{constructor(e){this.value=e}static empty(){return new n({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let r=0;r<e.length-1;++r)if(t=(t.mapValue.fields||{})[e.get(r)],!Do(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=Xi(t)}setAll(e){let t=gt.emptyPath(),r={},i=[];e.forEach(((a,c)=>{if(!t.isImmediateParentOf(c)){let u=this.getFieldsMap(t);this.applyChanges(u,r,i),r={},i=[],t=c.popLast()}a?r[c.lastSegment()]=Xi(a):i.push(c.lastSegment())}));let s=this.getFieldsMap(t);this.applyChanges(s,r,i)}delete(e){let t=this.field(e.popLast());Do(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return Bt(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let r=0;r<e.length;++r){let i=t.mapValue.fields[e.get(r)];Do(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},t.mapValue.fields[e.get(r)]=i),t=i}return t.mapValue.fields}applyChanges(e,t,r){kn(t,((i,s)=>e[i]=s));for(let i of r)delete e[i]}clone(){return new n(Xi(this.value))}};function gm(n){let e=[];return kn(n.fields,((t,r)=>{let i=new gt([t]);if(Do(r)){let s=gm(r.mapValue).fields;if(s.length===0)e.push(i);else for(let a of s)e.push(i.child(a))}else e.push(i)})),new bt(e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var yt=class n{constructor(e,t,r,i,s,a,c){this.key=e,this.documentType=t,this.version=r,this.readTime=i,this.createTime=s,this.data=a,this.documentState=c}static newInvalidDocument(e){return new n(e,0,ue.min(),ue.min(),ue.min(),lt.empty(),0)}static newFoundDocument(e,t,r,i){return new n(e,1,t,ue.min(),r,i,0)}static newNoDocument(e,t){return new n(e,2,t,ue.min(),ue.min(),lt.empty(),0)}static newUnknownDocument(e,t){return new n(e,3,t,ue.min(),ue.min(),lt.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(ue.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=lt.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=lt.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=ue.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof n&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new n(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};/**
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
 */var jr=class{constructor(e,t){this.position=e,this.inclusive=t}};function pp(n,e,t){let r=0;for(let i=0;i<n.position.length;i++){let s=e[i],a=n.position[i];if(s.field.isKeyField()?r=oe.comparator(oe.fromName(a.referenceValue),t.key):r=Br(a,t.data.field(s.field)),s.dir==="desc"&&(r*=-1),r!==0)break}return r}function mp(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!Bt(n.position[t],e.position[t]))return!1;return!0}/**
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
 */var zr=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function HI(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}/**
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
 */var Bo=class{},We=class n extends Bo{constructor(e,t,r){super(),this.field=e,this.op=t,this.value=r}static create(e,t,r){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,r):new wu(e,t,r):t==="array-contains"?new Eu(e,r):t==="in"?new Tu(e,r):t==="not-in"?new bu(e,r):t==="array-contains-any"?new Au(e,r):new n(e,t,r)}static createKeyFieldInFilter(e,t,r){return t==="in"?new Iu(e,r):new vu(e,r)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(Br(t,this.value)):t!==null&&Tn(this.value)===Tn(t)&&this.matchesComparison(Br(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return se(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},kt=class n extends Bo{constructor(e,t){super(),this.filters=e,this.op=t,this.Pe=null}static create(e,t){return new n(e,t)}matches(e){return _m(this)?this.filters.find((t=>!t.matches(e)))===void 0:this.filters.find((t=>t.matches(e)))!==void 0}getFlattenedFilters(){return this.Pe!==null||(this.Pe=this.filters.reduce(((e,t)=>e.concat(t.getFlattenedFilters())),[])),this.Pe}getFilters(){return Object.assign([],this.filters)}};function _m(n){return n.op==="and"}function ym(n){return QI(n)&&_m(n)}function QI(n){for(let e of n.filters)if(e instanceof kt)return!1;return!0}function yu(n){if(n instanceof We)return n.field.canonicalString()+n.op.toString()+qr(n.value);if(ym(n))return n.filters.map((e=>yu(e))).join(",");{let e=n.filters.map((t=>yu(t))).join(",");return`${n.op}(${e})`}}function wm(n,e){return n instanceof We?(function(r,i){return i instanceof We&&r.op===i.op&&r.field.isEqual(i.field)&&Bt(r.value,i.value)})(n,e):n instanceof kt?(function(r,i){return i instanceof kt&&r.op===i.op&&r.filters.length===i.filters.length?r.filters.reduce(((s,a,c)=>s&&wm(a,i.filters[c])),!0):!1})(n,e):void se(19439)}function Im(n){return n instanceof We?(function(t){return`${t.field.canonicalString()} ${t.op} ${qr(t.value)}`})(n):n instanceof kt?(function(t){return t.op.toString()+" {"+t.getFilters().map(Im).join(" ,")+"}"})(n):"Filter"}var wu=class extends We{constructor(e,t,r){super(e,t,r),this.key=oe.fromName(r.referenceValue)}matches(e){let t=oe.comparator(e.key,this.key);return this.matchesComparison(t)}},Iu=class extends We{constructor(e,t){super(e,"in",t),this.keys=vm("in",t)}matches(e){return this.keys.some((t=>t.isEqual(e.key)))}},vu=class extends We{constructor(e,t){super(e,"not-in",t),this.keys=vm("not-in",t)}matches(e){return!this.keys.some((t=>t.isEqual(e.key)))}};function vm(n,e){return(e.arrayValue?.values||[]).map((t=>oe.fromName(t.referenceValue)))}var Eu=class extends We{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return Xl(t)&&as(t.arrayValue,this.value)}},Tu=class extends We{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&as(this.value.arrayValue,t)}},bu=class extends We{constructor(e,t){super(e,"not-in",t)}matches(e){if(as(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!as(this.value.arrayValue,t)}},Au=class extends We{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!Xl(t)||!t.arrayValue.values)&&t.arrayValue.values.some((r=>as(this.value.arrayValue,r)))}};/**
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
 */var Su=class{constructor(e,t=null,r=[],i=[],s=null,a=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=i,this.limit=s,this.startAt=a,this.endAt=c,this.Te=null}};function gp(n,e=null,t=[],r=[],i=null,s=null,a=null){return new Su(n,e,t,r,i,s,a)}function Zl(n){let e=le(n);if(e.Te===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map((r=>yu(r))).join(","),t+="|ob:",t+=e.orderBy.map((r=>(function(s){return s.field.canonicalString()+s.dir})(r))).join(","),Is(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map((r=>qr(r))).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map((r=>qr(r))).join(",")),e.Te=t}return e.Te}function eh(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!HI(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!wm(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!mp(n.startAt,e.startAt)&&mp(n.endAt,e.endAt)}function Ru(n){return oe.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rr=class{constructor(e,t=null,r=[],i=[],s=null,a="F",c=null,u=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=i,this.limit=s,this.limitType=a,this.startAt=c,this.endAt=u,this.Ie=null,this.Ee=null,this.de=null,this.startAt,this.endAt}};function JI(n,e,t,r,i,s,a,c){return new rr(n,e,t,r,i,s,a,c)}function ma(n){return new rr(n)}function _p(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function Em(n){return n.collectionGroup!==null}function Zi(n){let e=le(n);if(e.Ie===null){e.Ie=[];let t=new Set;for(let s of e.explicitOrderBy)e.Ie.push(s),t.add(s.field.canonicalString());let r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let c=new et(gt.comparator);return a.filters.forEach((u=>{u.getFlattenedFilters().forEach((h=>{h.isInequality()&&(c=c.add(h.field))}))})),c})(e).forEach((s=>{t.has(s.canonicalString())||s.isKeyField()||e.Ie.push(new zr(s,r))})),t.has(gt.keyField().canonicalString())||e.Ie.push(new zr(gt.keyField(),r))}return e.Ie}function Ut(n){let e=le(n);return e.Ee||(e.Ee=YI(e,Zi(n))),e.Ee}function YI(n,e){if(n.limitType==="F")return gp(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map((i=>{let s=i.dir==="desc"?"asc":"desc";return new zr(i.field,s)}));let t=n.endAt?new jr(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new jr(n.startAt.position,n.startAt.inclusive):null;return gp(n.path,n.collectionGroup,e,n.filters,n.limit,t,r)}}function Pu(n,e){let t=n.filters.concat([e]);return new rr(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function ku(n,e,t){return new rr(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function ga(n,e){return eh(Ut(n),Ut(e))&&n.limitType===e.limitType}function Tm(n){return`${Zl(Ut(n))}|lt:${n.limitType}`}function Cr(n){return`Query(target=${(function(t){let r=t.path.canonicalString();return t.collectionGroup!==null&&(r+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(r+=`, filters: [${t.filters.map((i=>Im(i))).join(", ")}]`),Is(t.limit)||(r+=", limit: "+t.limit),t.orderBy.length>0&&(r+=`, orderBy: [${t.orderBy.map((i=>(function(a){return`${a.field.canonicalString()} (${a.dir})`})(i))).join(", ")}]`),t.startAt&&(r+=", startAt: ",r+=t.startAt.inclusive?"b:":"a:",r+=t.startAt.position.map((i=>qr(i))).join(",")),t.endAt&&(r+=", endAt: ",r+=t.endAt.inclusive?"a:":"b:",r+=t.endAt.position.map((i=>qr(i))).join(",")),`Target(${r})`})(Ut(n))}; limitType=${n.limitType})`}function _a(n,e){return e.isFoundDocument()&&(function(r,i){let s=i.key.path;return r.collectionGroup!==null?i.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(s):oe.isDocumentKey(r.path)?r.path.isEqual(s):r.path.isImmediateParentOf(s)})(n,e)&&(function(r,i){for(let s of Zi(r))if(!s.field.isKeyField()&&i.data.field(s.field)===null)return!1;return!0})(n,e)&&(function(r,i){for(let s of r.filters)if(!s.matches(i))return!1;return!0})(n,e)&&(function(r,i){return!(r.startAt&&!(function(a,c,u){let h=pp(a,c,u);return a.inclusive?h<=0:h<0})(r.startAt,Zi(r),i)||r.endAt&&!(function(a,c,u){let h=pp(a,c,u);return a.inclusive?h>=0:h>0})(r.endAt,Zi(r),i))})(n,e)}function XI(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function bm(n){return(e,t)=>{let r=!1;for(let i of Zi(n)){let s=ZI(i,e,t);if(s!==0)return s;r=r||i.field.isKeyField()}return 0}}function ZI(n,e,t){let r=n.field.isKeyField()?oe.comparator(e.key,t.key):(function(s,a,c){let u=a.data.field(s),h=c.data.field(s);return u!==null&&h!==null?Br(u,h):se(42886)})(n.field,e,t);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return se(19790,{direction:n.dir})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var tn=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r!==void 0){for(let[i,s]of r)if(this.equalsFn(i,e))return s}}has(e){return this.get(e)!==void 0}set(e,t){let r=this.mapKeyFn(e),i=this.inner[r];if(i===void 0)return this.inner[r]=[[e,t]],void this.innerSize++;for(let s=0;s<i.length;s++)if(this.equalsFn(i[s][0],e))return void(i[s]=[e,t]);i.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r===void 0)return!1;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return r.length===1?delete this.inner[t]:r.splice(i,1),this.innerSize--,!0;return!1}forEach(e){kn(this.inner,((t,r)=>{for(let[i,s]of r)e(i,s)}))}isEmpty(){return cm(this.inner)}size(){return this.innerSize}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ev=new Be(oe.comparator);function nn(){return ev}var Am=new Be(oe.comparator);function Ji(...n){let e=Am;for(let t of n)e=e.insert(t.key,t);return e}function Sm(n){let e=Am;return n.forEach(((t,r)=>e=e.insert(t,r.overlayedDocument))),e}function Xn(){return es()}function Rm(){return es()}function es(){return new tn((n=>n.toString()),((n,e)=>n.isEqual(e)))}var tv=new Be(oe.comparator),nv=new et(oe.comparator);function ye(...n){let e=nv;for(let t of n)e=e.add(t);return e}var rv=new et(_e);function iv(){return rv}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function th(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:ss(e)?"-0":e}}function Pm(n){return{integerValue:""+n}}function sv(n,e){return OI(e)?Pm(e):th(n,e)}/**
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
 */var Gr=class{constructor(){this._=void 0}};function ov(n,e,t){return n instanceof ir?(function(i,s){let a={fields:{[lm]:{stringValue:um},[dm]:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return s&&Ql(s)&&(s=pa(s)),s&&(a.fields[hm]=s),{mapValue:a}})(t,e):n instanceof bn?Cm(n,e):n instanceof An?Dm(n,e):(function(i,s){let a=km(i,s),c=yp(a)+yp(i.Ae);return _u(a)&&_u(i.Ae)?Pm(c):th(i.serializer,c)})(n,e)}function av(n,e,t){return n instanceof bn?Cm(n,e):n instanceof An?Dm(n,e):t}function km(n,e){return n instanceof $r?(function(r){return _u(r)||(function(s){return!!s&&"doubleValue"in s})(r)})(e)?e:{integerValue:0}:null}var ir=class extends Gr{},bn=class extends Gr{constructor(e){super(),this.elements=e}};function Cm(n,e){let t=Nm(e);for(let r of n.elements)t.some((i=>Bt(i,r)))||t.push(r);return{arrayValue:{values:t}}}var An=class extends Gr{constructor(e){super(),this.elements=e}};function Dm(n,e){let t=Nm(e);for(let r of n.elements)t=t.filter((i=>!Bt(i,r)));return{arrayValue:{values:t}}}var $r=class extends Gr{constructor(e,t){super(),this.serializer=e,this.Ae=t}};function yp(n){return Le(n.integerValue||n.doubleValue)}function Nm(n){return Xl(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var cs=class{constructor(e,t){this.field=e,this.transform=t}};function cv(n,e){return n.field.isEqual(e.field)&&(function(r,i){return r instanceof bn&&i instanceof bn||r instanceof An&&i instanceof An?Mr(r.elements,i.elements,Bt):r instanceof $r&&i instanceof $r?Bt(r.Ae,i.Ae):r instanceof ir&&i instanceof ir})(n.transform,e.transform)}var Cu=class{constructor(e,t){this.version=e,this.transformResults=t}},mt=class n{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new n}static exists(e){return new n(void 0,e)}static updateTime(e){return new n(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function No(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}var Kr=class{};function xm(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new Wr(n.key,mt.none()):new sr(n.key,n.data,mt.none());{let t=n.data,r=lt.empty(),i=new et(gt.comparator);for(let s of e.fields)if(!i.has(s)){let a=t.field(s);a===null&&s.length>1&&(s=s.popLast(),a=t.field(s)),a===null?r.delete(s):r.set(s,a),i=i.add(s)}return new qt(n.key,r,new bt(i.toArray()),mt.none())}}function uv(n,e,t){n instanceof sr?(function(i,s,a){let c=i.value.clone(),u=Ip(i.fieldTransforms,s,a.transformResults);c.setAll(u),s.convertToFoundDocument(a.version,c).setHasCommittedMutations()})(n,e,t):n instanceof qt?(function(i,s,a){if(!No(i.precondition,s))return void s.convertToUnknownDocument(a.version);let c=Ip(i.fieldTransforms,s,a.transformResults),u=s.data;u.setAll(Om(i)),u.setAll(c),s.convertToFoundDocument(a.version,u).setHasCommittedMutations()})(n,e,t):(function(i,s,a){s.convertToNoDocument(a.version).setHasCommittedMutations()})(0,e,t)}function ts(n,e,t,r){return n instanceof sr?(function(s,a,c,u){if(!No(s.precondition,a))return c;let h=s.value.clone(),g=vp(s.fieldTransforms,u,a);return h.setAll(g),a.convertToFoundDocument(a.version,h).setHasLocalMutations(),null})(n,e,t,r):n instanceof qt?(function(s,a,c,u){if(!No(s.precondition,a))return c;let h=vp(s.fieldTransforms,u,a),g=a.data;return g.setAll(Om(s)),g.setAll(h),a.convertToFoundDocument(a.version,g).setHasLocalMutations(),c===null?null:c.unionWith(s.fieldMask.fields).unionWith(s.fieldTransforms.map((w=>w.field)))})(n,e,t,r):(function(s,a,c){return No(s.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):c})(n,e,t)}function lv(n,e){let t=null;for(let r of n.fieldTransforms){let i=e.data.field(r.field),s=km(r.transform,i||null);s!=null&&(t===null&&(t=lt.empty()),t.set(r.field,s))}return t||null}function wp(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!(function(r,i){return r===void 0&&i===void 0||!(!r||!i)&&Mr(r,i,((s,a)=>cv(s,a)))})(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}var sr=class extends Kr{constructor(e,t,r,i=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}},qt=class extends Kr{constructor(e,t,r,i,s=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=i,this.fieldTransforms=s,this.type=1}getFieldMask(){return this.fieldMask}};function Om(n){let e=new Map;return n.fieldMask.fields.forEach((t=>{if(!t.isEmpty()){let r=n.data.field(t);e.set(t,r)}})),e}function Ip(n,e,t){let r=new Map;Ee(n.length===t.length,32656,{Re:t.length,Ve:n.length});for(let i=0;i<t.length;i++){let s=n[i],a=s.transform,c=e.data.field(s.field);r.set(s.field,av(a,c,t[i]))}return r}function vp(n,e,t){let r=new Map;for(let i of n){let s=i.transform,a=t.data.field(i.field);r.set(i.field,ov(s,a,e))}return r}var Wr=class extends Kr{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},qo=class extends Kr{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Du=class{constructor(e,t,r,i){this.batchId=e,this.localWriteTime=t,this.baseMutations=r,this.mutations=i}applyToRemoteDocument(e,t){let r=t.mutationResults;for(let i=0;i<this.mutations.length;i++){let s=this.mutations[i];s.key.isEqual(e.key)&&uv(s,e,r[i])}}applyToLocalView(e,t){for(let r of this.baseMutations)r.key.isEqual(e.key)&&(t=ts(r,e,t,this.localWriteTime));for(let r of this.mutations)r.key.isEqual(e.key)&&(t=ts(r,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let r=Rm();return this.mutations.forEach((i=>{let s=e.get(i.key),a=s.overlayedDocument,c=this.applyToLocalView(a,s.mutatedFields);c=t.has(i.key)?null:c;let u=xm(a,c);u!==null&&r.set(i.key,u),a.isValidDocument()||a.convertToNoDocument(ue.min())})),r}keys(){return this.mutations.reduce(((e,t)=>e.add(t.key)),ye())}isEqual(e){return this.batchId===e.batchId&&Mr(this.mutations,e.mutations,((t,r)=>wp(t,r)))&&Mr(this.baseMutations,e.baseMutations,((t,r)=>wp(t,r)))}},Nu=class n{constructor(e,t,r,i){this.batch=e,this.commitVersion=t,this.mutationResults=r,this.docVersions=i}static from(e,t,r){Ee(e.mutations.length===r.length,58842,{me:e.mutations.length,fe:r.length});let i=(function(){return tv})(),s=e.mutations;for(let a=0;a<s.length;a++)i=i.insert(s[a].key,r[a].version);return new n(e,t,r,i)}};/**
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
 */var xu=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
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
 */var Ou=class{constructor(e,t){this.count=e,this.unchangedNames=t}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $e,ve;function Vm(n){switch(n){case B.OK:return se(64938);case B.CANCELLED:case B.UNKNOWN:case B.DEADLINE_EXCEEDED:case B.RESOURCE_EXHAUSTED:case B.INTERNAL:case B.UNAVAILABLE:case B.UNAUTHENTICATED:return!1;case B.INVALID_ARGUMENT:case B.NOT_FOUND:case B.ALREADY_EXISTS:case B.PERMISSION_DENIED:case B.FAILED_PRECONDITION:case B.ABORTED:case B.OUT_OF_RANGE:case B.UNIMPLEMENTED:case B.DATA_LOSS:return!0;default:return se(15467,{code:n})}}function Lm(n){if(n===void 0)return Xt("GRPC error has no .code"),B.UNKNOWN;switch(n){case $e.OK:return B.OK;case $e.CANCELLED:return B.CANCELLED;case $e.UNKNOWN:return B.UNKNOWN;case $e.DEADLINE_EXCEEDED:return B.DEADLINE_EXCEEDED;case $e.RESOURCE_EXHAUSTED:return B.RESOURCE_EXHAUSTED;case $e.INTERNAL:return B.INTERNAL;case $e.UNAVAILABLE:return B.UNAVAILABLE;case $e.UNAUTHENTICATED:return B.UNAUTHENTICATED;case $e.INVALID_ARGUMENT:return B.INVALID_ARGUMENT;case $e.NOT_FOUND:return B.NOT_FOUND;case $e.ALREADY_EXISTS:return B.ALREADY_EXISTS;case $e.PERMISSION_DENIED:return B.PERMISSION_DENIED;case $e.FAILED_PRECONDITION:return B.FAILED_PRECONDITION;case $e.ABORTED:return B.ABORTED;case $e.OUT_OF_RANGE:return B.OUT_OF_RANGE;case $e.UNIMPLEMENTED:return B.UNIMPLEMENTED;case $e.DATA_LOSS:return B.DATA_LOSS;default:return se(39323,{code:n})}}(ve=$e||($e={}))[ve.OK=0]="OK",ve[ve.CANCELLED=1]="CANCELLED",ve[ve.UNKNOWN=2]="UNKNOWN",ve[ve.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",ve[ve.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",ve[ve.NOT_FOUND=5]="NOT_FOUND",ve[ve.ALREADY_EXISTS=6]="ALREADY_EXISTS",ve[ve.PERMISSION_DENIED=7]="PERMISSION_DENIED",ve[ve.UNAUTHENTICATED=16]="UNAUTHENTICATED",ve[ve.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",ve[ve.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",ve[ve.ABORTED=10]="ABORTED",ve[ve.OUT_OF_RANGE=11]="OUT_OF_RANGE",ve[ve.UNIMPLEMENTED=12]="UNIMPLEMENTED",ve[ve.INTERNAL=13]="INTERNAL",ve[ve.UNAVAILABLE=14]="UNAVAILABLE",ve[ve.DATA_LOSS=15]="DATA_LOSS";/**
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
 */var hv=null;/**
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
 */function dv(){return new TextEncoder}/**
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
 */var fv=new Qt([4294967295,4294967295],0);function Ep(n){let e=dv().encode(n),t=new Jc;return t.update(e),new Uint8Array(t.digest())}function Tp(n){let e=new DataView(n.buffer),t=e.getUint32(0,!0),r=e.getUint32(4,!0),i=e.getUint32(8,!0),s=e.getUint32(12,!0);return[new Qt([t,r],0),new Qt([i,s],0)]}var Vu=class n{constructor(e,t,r){if(this.bitmap=e,this.padding=t,this.hashCount=r,t<0||t>=8)throw new Zn(`Invalid padding: ${t}`);if(r<0)throw new Zn(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new Zn(`Invalid hash count: ${r}`);if(e.length===0&&t!==0)throw new Zn(`Invalid padding when bitmap length is 0: ${t}`);this.ge=8*e.length-t,this.pe=Qt.fromNumber(this.ge)}ye(e,t,r){let i=e.add(t.multiply(Qt.fromNumber(r)));return i.compare(fv)===1&&(i=new Qt([i.getBits(0),i.getBits(1)],0)),i.modulo(this.pe).toNumber()}we(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.ge===0)return!1;let t=Ep(e),[r,i]=Tp(t);for(let s=0;s<this.hashCount;s++){let a=this.ye(r,i,s);if(!this.we(a))return!1}return!0}static create(e,t,r){let i=e%8==0?0:8-e%8,s=new Uint8Array(Math.ceil(e/8)),a=new n(s,i,t);return r.forEach((c=>a.insert(c))),a}insert(e){if(this.ge===0)return;let t=Ep(e),[r,i]=Tp(t);for(let s=0;s<this.hashCount;s++){let a=this.ye(r,i,s);this.Se(a)}}Se(e){let t=Math.floor(e/8),r=e%8;this.bitmap[t]|=1<<r}},Zn=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jo=class n{constructor(e,t,r,i,s){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=r,this.documentUpdates=i,this.resolvedLimboDocuments=s}static createSynthesizedRemoteEventForCurrentChange(e,t,r){let i=new Map;return i.set(e,us.createSynthesizedTargetChangeForCurrentChange(e,t,r)),new n(ue.min(),i,new Be(_e),nn(),ye())}},us=class n{constructor(e,t,r,i,s){this.resumeToken=e,this.current=t,this.addedDocuments=r,this.modifiedDocuments=i,this.removedDocuments=s}static createSynthesizedTargetChangeForCurrentChange(e,t,r){return new n(r,t,ye(),ye(),ye())}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Or=class{constructor(e,t,r,i){this.be=e,this.removedTargetIds=t,this.key=r,this.De=i}},zo=class{constructor(e,t){this.targetId=e,this.Ce=t}},Go=class{constructor(e,t,r=st.EMPTY_BYTE_STRING,i=null){this.state=e,this.targetIds=t,this.resumeToken=r,this.cause=i}},$o=class{constructor(){this.ve=0,this.Fe=bp(),this.Me=st.EMPTY_BYTE_STRING,this.xe=!1,this.Oe=!0}get current(){return this.xe}get resumeToken(){return this.Me}get Ne(){return this.ve!==0}get Be(){return this.Oe}Le(e){e.approximateByteSize()>0&&(this.Oe=!0,this.Me=e)}ke(){let e=ye(),t=ye(),r=ye();return this.Fe.forEach(((i,s)=>{switch(s){case 0:e=e.add(i);break;case 2:t=t.add(i);break;case 1:r=r.add(i);break;default:se(38017,{changeType:s})}})),new us(this.Me,this.xe,e,t,r)}qe(){this.Oe=!1,this.Fe=bp()}Qe(e,t){this.Oe=!0,this.Fe=this.Fe.insert(e,t)}$e(e){this.Oe=!0,this.Fe=this.Fe.remove(e)}Ue(){this.ve+=1}Ke(){this.ve-=1,Ee(this.ve>=0,3241,{ve:this.ve})}We(){this.Oe=!0,this.xe=!0}},Lu=class{constructor(e){this.Ge=e,this.ze=new Map,this.je=nn(),this.Je=Po(),this.He=Po(),this.Ye=new Be(_e)}Ze(e){for(let t of e.be)e.De&&e.De.isFoundDocument()?this.Xe(t,e.De):this.et(t,e.key,e.De);for(let t of e.removedTargetIds)this.et(t,e.key,e.De)}tt(e){this.forEachTarget(e,(t=>{let r=this.nt(t);switch(e.state){case 0:this.rt(t)&&r.Le(e.resumeToken);break;case 1:r.Ke(),r.Ne||r.qe(),r.Le(e.resumeToken);break;case 2:r.Ke(),r.Ne||this.removeTarget(t);break;case 3:this.rt(t)&&(r.We(),r.Le(e.resumeToken));break;case 4:this.rt(t)&&(this.it(t),r.Le(e.resumeToken));break;default:se(56790,{state:e.state})}}))}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.ze.forEach(((r,i)=>{this.rt(i)&&t(i)}))}st(e){let t=e.targetId,r=e.Ce.count,i=this.ot(t);if(i){let s=i.target;if(Ru(s))if(r===0){let a=new oe(s.path);this.et(t,a,yt.newNoDocument(a,ue.min()))}else Ee(r===1,20013,{expectedCount:r});else{let a=this._t(t);if(a!==r){let c=this.ut(e),u=c?this.ct(c,e,a):1;if(u!==0){this.it(t);let h=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Ye=this.Ye.insert(t,h)}hv?.lt((function(g,w,b,A,C){let M={localCacheCount:g,existenceFilterCount:w.count,databaseId:b.database,projectId:b.projectId},k=w.unchangedNames;return k&&(M.bloomFilter={applied:C===0,hashCount:k?.hashCount??0,bitmapLength:k?.bits?.bitmap?.length??0,padding:k?.bits?.padding??0,mightContain:q=>A?.mightContain(q)??!1}),M})(a,e.Ce,this.Ge.ht(),c,u))}}}}ut(e){let t=e.Ce.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:r="",padding:i=0},hashCount:s=0}=t,a,c;try{a=en(r).toUint8Array()}catch(u){if(u instanceof Mo)return Lr("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{c=new Vu(a,i,s)}catch(u){return Lr(u instanceof Zn?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return c.ge===0?null:c}ct(e,t,r){return t.Ce.count===r-this.Pt(e,t.targetId)?0:2}Pt(e,t){let r=this.Ge.getRemoteKeysForTarget(t),i=0;return r.forEach((s=>{let a=this.Ge.ht(),c=`projects/${a.projectId}/databases/${a.database}/documents/${s.path.canonicalString()}`;e.mightContain(c)||(this.et(t,s,null),i++)})),i}Tt(e){let t=new Map;this.ze.forEach(((s,a)=>{let c=this.ot(a);if(c){if(s.current&&Ru(c.target)){let u=new oe(c.target.path);this.It(u).has(a)||this.Et(a,u)||this.et(a,u,yt.newNoDocument(u,e))}s.Be&&(t.set(a,s.ke()),s.qe())}}));let r=ye();this.He.forEach(((s,a)=>{let c=!0;a.forEachWhile((u=>{let h=this.ot(u);return!h||h.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)})),c&&(r=r.add(s))})),this.je.forEach(((s,a)=>a.setReadTime(e)));let i=new jo(e,t,this.Ye,this.je,r);return this.je=nn(),this.Je=Po(),this.He=Po(),this.Ye=new Be(_e),i}Xe(e,t){if(!this.rt(e))return;let r=this.Et(e,t.key)?2:0;this.nt(e).Qe(t.key,r),this.je=this.je.insert(t.key,t),this.Je=this.Je.insert(t.key,this.It(t.key).add(e)),this.He=this.He.insert(t.key,this.dt(t.key).add(e))}et(e,t,r){if(!this.rt(e))return;let i=this.nt(e);this.Et(e,t)?i.Qe(t,1):i.$e(t),this.He=this.He.insert(t,this.dt(t).delete(e)),this.He=this.He.insert(t,this.dt(t).add(e)),r&&(this.je=this.je.insert(t,r))}removeTarget(e){this.ze.delete(e)}_t(e){let t=this.nt(e).ke();return this.Ge.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}Ue(e){this.nt(e).Ue()}nt(e){let t=this.ze.get(e);return t||(t=new $o,this.ze.set(e,t)),t}dt(e){let t=this.He.get(e);return t||(t=new et(_e),this.He=this.He.insert(e,t)),t}It(e){let t=this.Je.get(e);return t||(t=new et(_e),this.Je=this.Je.insert(e,t)),t}rt(e){let t=this.ot(e)!==null;return t||Z("WatchChangeAggregator","Detected inactive target",e),t}ot(e){let t=this.ze.get(e);return t&&t.Ne?null:this.Ge.At(e)}it(e){this.ze.set(e,new $o),this.Ge.getRemoteKeysForTarget(e).forEach((t=>{this.et(e,t,null)}))}Et(e,t){return this.Ge.getRemoteKeysForTarget(e).has(t)}};function Po(){return new Be(oe.comparator)}function bp(){return new Be(oe.comparator)}var pv={asc:"ASCENDING",desc:"DESCENDING"},mv={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},gv={and:"AND",or:"OR"},Mu=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function Fu(n,e){return n.useProto3Json||Is(e)?e:{value:e}}function Ko(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Mm(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function _v(n,e){return Ko(n,e.toTimestamp())}function _t(n){return Ee(!!n,49232),ue.fromTimestamp((function(t){let r=Zt(t);return new Ae(r.seconds,r.nanos)})(n))}function nh(n,e){return Uu(n,e).canonicalString()}function Uu(n,e){let t=(function(i){return new Ne(["projects",i.projectId,"databases",i.database])})(n).child("documents");return e===void 0?t:t.child(e)}function Fm(n){let e=Ne.fromString(n);return Ee(Gm(e),10190,{key:e.toString()}),e}function Wo(n,e){return nh(n.databaseId,e.path)}function ns(n,e){let t=Fm(e);if(t.get(1)!==n.databaseId.projectId)throw new Q(B.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new Q(B.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new oe(Bm(t))}function Um(n,e){return nh(n.databaseId,e)}function yv(n){let e=Fm(n);return e.length===4?Ne.emptyPath():Bm(e)}function Bu(n){return new Ne(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function Bm(n){return Ee(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function Ap(n,e,t){return{name:Wo(n,e),fields:t.value.mapValue.fields}}function wv(n,e){return"found"in e?(function(r,i){Ee(!!i.found,43571),i.found.name,i.found.updateTime;let s=ns(r,i.found.name),a=_t(i.found.updateTime),c=i.found.createTime?_t(i.found.createTime):ue.min(),u=new lt({mapValue:{fields:i.found.fields}});return yt.newFoundDocument(s,a,c,u)})(n,e):"missing"in e?(function(r,i){Ee(!!i.missing,3894),Ee(!!i.readTime,22933);let s=ns(r,i.missing),a=_t(i.readTime);return yt.newNoDocument(s,a)})(n,e):se(7234,{result:e})}function Iv(n,e){let t;if("targetChange"in e){e.targetChange;let r=(function(h){return h==="NO_CHANGE"?0:h==="ADD"?1:h==="REMOVE"?2:h==="CURRENT"?3:h==="RESET"?4:se(39313,{state:h})})(e.targetChange.targetChangeType||"NO_CHANGE"),i=e.targetChange.targetIds||[],s=(function(h,g){return h.useProto3Json?(Ee(g===void 0||typeof g=="string",58123),st.fromBase64String(g||"")):(Ee(g===void 0||g instanceof Buffer||g instanceof Uint8Array,16193),st.fromUint8Array(g||new Uint8Array))})(n,e.targetChange.resumeToken),a=e.targetChange.cause,c=a&&(function(h){let g=h.code===void 0?B.UNKNOWN:Lm(h.code);return new Q(g,h.message||"")})(a);t=new Go(r,i,s,c||null)}else if("documentChange"in e){e.documentChange;let r=e.documentChange;r.document,r.document.name,r.document.updateTime;let i=ns(n,r.document.name),s=_t(r.document.updateTime),a=r.document.createTime?_t(r.document.createTime):ue.min(),c=new lt({mapValue:{fields:r.document.fields}}),u=yt.newFoundDocument(i,s,a,c),h=r.targetIds||[],g=r.removedTargetIds||[];t=new Or(h,g,u.key,u)}else if("documentDelete"in e){e.documentDelete;let r=e.documentDelete;r.document;let i=ns(n,r.document),s=r.readTime?_t(r.readTime):ue.min(),a=yt.newNoDocument(i,s),c=r.removedTargetIds||[];t=new Or([],c,a.key,a)}else if("documentRemove"in e){e.documentRemove;let r=e.documentRemove;r.document;let i=ns(n,r.document),s=r.removedTargetIds||[];t=new Or([],s,i,null)}else{if(!("filter"in e))return se(11601,{Rt:e});{e.filter;let r=e.filter;r.targetId;let{count:i=0,unchangedNames:s}=r,a=new Ou(i,s),c=r.targetId;t=new zo(c,a)}}return t}function qm(n,e){let t;if(e instanceof sr)t={update:Ap(n,e.key,e.value)};else if(e instanceof Wr)t={delete:Wo(n,e.key)};else if(e instanceof qt)t={update:Ap(n,e.key,e.data),updateMask:kv(e.fieldMask)};else{if(!(e instanceof qo))return se(16599,{Vt:e.type});t={verify:Wo(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map((r=>(function(s,a){let c=a.transform;if(c instanceof ir)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof bn)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof An)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof $r)return{fieldPath:a.field.canonicalString(),increment:c.Ae};throw se(20930,{transform:a.transform})})(0,r)))),e.precondition.isNone||(t.currentDocument=(function(i,s){return s.updateTime!==void 0?{updateTime:_v(i,s.updateTime)}:s.exists!==void 0?{exists:s.exists}:se(27497)})(n,e.precondition)),t}function vv(n,e){return n&&n.length>0?(Ee(e!==void 0,14353),n.map((t=>(function(i,s){let a=i.updateTime?_t(i.updateTime):_t(s);return a.isEqual(ue.min())&&(a=_t(s)),new Cu(a,i.transformResults||[])})(t,e)))):[]}function Ev(n,e){return{documents:[Um(n,e.path)]}}function Tv(n,e){let t={structuredQuery:{}},r=e.path,i;e.collectionGroup!==null?(i=r,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(i=r.popLast(),t.structuredQuery.from=[{collectionId:r.lastSegment()}]),t.parent=Um(n,i);let s=(function(h){if(h.length!==0)return zm(kt.create(h,"and"))})(e.filters);s&&(t.structuredQuery.where=s);let a=(function(h){if(h.length!==0)return h.map((g=>(function(b){return{field:Dr(b.field),direction:Sv(b.dir)}})(g)))})(e.orderBy);a&&(t.structuredQuery.orderBy=a);let c=Fu(n,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=(function(h){return{before:h.inclusive,values:h.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(h){return{before:!h.inclusive,values:h.position}})(e.endAt)),{ft:t,parent:i}}function bv(n){let e=yv(n.parent),t=n.structuredQuery,r=t.from?t.from.length:0,i=null;if(r>0){Ee(r===1,65062);let g=t.from[0];g.allDescendants?i=g.collectionId:e=e.child(g.collectionId)}let s=[];t.where&&(s=(function(w){let b=jm(w);return b instanceof kt&&ym(b)?b.getFilters():[b]})(t.where));let a=[];t.orderBy&&(a=(function(w){return w.map((b=>(function(C){return new zr(Nr(C.field),(function(k){switch(k){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(C.direction))})(b)))})(t.orderBy));let c=null;t.limit&&(c=(function(w){let b;return b=typeof w=="object"?w.value:w,Is(b)?null:b})(t.limit));let u=null;t.startAt&&(u=(function(w){let b=!!w.before,A=w.values||[];return new jr(A,b)})(t.startAt));let h=null;return t.endAt&&(h=(function(w){let b=!w.before,A=w.values||[];return new jr(A,b)})(t.endAt)),JI(e,i,a,s,c,"F",u,h)}function Av(n,e){let t=(function(i){switch(i){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return se(28987,{purpose:i})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function jm(n){return n.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":let r=Nr(t.unaryFilter.field);return We.create(r,"==",{doubleValue:NaN});case"IS_NULL":let i=Nr(t.unaryFilter.field);return We.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let s=Nr(t.unaryFilter.field);return We.create(s,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let a=Nr(t.unaryFilter.field);return We.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return se(61313);default:return se(60726)}})(n):n.fieldFilter!==void 0?(function(t){return We.create(Nr(t.fieldFilter.field),(function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return se(58110);default:return se(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(t){return kt.create(t.compositeFilter.filters.map((r=>jm(r))),(function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return se(1026)}})(t.compositeFilter.op))})(n):se(30097,{filter:n})}function Sv(n){return pv[n]}function Rv(n){return mv[n]}function Pv(n){return gv[n]}function Dr(n){return{fieldPath:n.canonicalString()}}function Nr(n){return gt.fromServerFormat(n.fieldPath)}function zm(n){return n instanceof We?(function(t){if(t.op==="=="){if(fp(t.value))return{unaryFilter:{field:Dr(t.field),op:"IS_NAN"}};if(dp(t.value))return{unaryFilter:{field:Dr(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(fp(t.value))return{unaryFilter:{field:Dr(t.field),op:"IS_NOT_NAN"}};if(dp(t.value))return{unaryFilter:{field:Dr(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Dr(t.field),op:Rv(t.op),value:t.value}}})(n):n instanceof kt?(function(t){let r=t.getFilters().map((i=>zm(i)));return r.length===1?r[0]:{compositeFilter:{op:Pv(t.op),filters:r}}})(n):se(54877,{filter:n})}function kv(n){let e=[];return n.fields.forEach((t=>e.push(t.canonicalString()))),{fieldPaths:e}}function Gm(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ls=class n{constructor(e,t,r,i,s=ue.min(),a=ue.min(),c=st.EMPTY_BYTE_STRING,u=null){this.target=e,this.targetId=t,this.purpose=r,this.sequenceNumber=i,this.snapshotVersion=s,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=c,this.expectedCount=u}withSequenceNumber(e){return new n(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qu=class{constructor(e){this.yt=e}};function Cv(n){let e=bv({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?ku(e,e.limit,"L"):e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var Ho=class{constructor(){}Dt(e,t){this.Ct(e,t),t.vt()}Ct(e,t){if("nullValue"in e)this.Ft(t,5);else if("booleanValue"in e)this.Ft(t,10),t.Mt(e.booleanValue?1:0);else if("integerValue"in e)this.Ft(t,15),t.Mt(Le(e.integerValue));else if("doubleValue"in e){let r=Le(e.doubleValue);isNaN(r)?this.Ft(t,13):(this.Ft(t,15),ss(r)?t.Mt(0):t.Mt(r))}else if("timestampValue"in e){let r=e.timestampValue;this.Ft(t,20),typeof r=="string"&&(r=Zt(r)),t.xt(`${r.seconds||""}`),t.Mt(r.nanos||0)}else if("stringValue"in e)this.Ot(e.stringValue,t),this.Nt(t);else if("bytesValue"in e)this.Ft(t,30),t.Bt(en(e.bytesValue)),this.Nt(t);else if("referenceValue"in e)this.Lt(e.referenceValue,t);else if("geoPointValue"in e){let r=e.geoPointValue;this.Ft(t,45),t.Mt(r.latitude||0),t.Mt(r.longitude||0)}else"mapValue"in e?mm(e)?this.Ft(t,Number.MAX_SAFE_INTEGER):pm(e)?this.kt(e.mapValue,t):(this.qt(e.mapValue,t),this.Nt(t)):"arrayValue"in e?(this.Qt(e.arrayValue,t),this.Nt(t)):se(19022,{$t:e})}Ot(e,t){this.Ft(t,25),this.Ut(e,t)}Ut(e,t){t.xt(e)}qt(e,t){let r=e.fields||{};this.Ft(t,55);for(let i of Object.keys(r))this.Ot(i,t),this.Ct(r[i],t)}kt(e,t){let r=e.fields||{};this.Ft(t,53);let i=Ur,s=r[i].arrayValue?.values?.length||0;this.Ft(t,15),t.Mt(Le(s)),this.Ot(i,t),this.Ct(r[i],t)}Qt(e,t){let r=e.values||[];this.Ft(t,50);for(let i of r)this.Ct(i,t)}Lt(e,t){this.Ft(t,37),oe.fromName(e).path.forEach((r=>{this.Ft(t,60),this.Ut(r,t)}))}Ft(e,t){e.Mt(t)}Nt(e){e.Mt(2)}};Ho.Kt=new Ho;/**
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
 */var ju=class{constructor(){this.Cn=new zu}addToCollectionParentIndex(e,t){return this.Cn.add(t),j.resolve()}getCollectionParents(e,t){return j.resolve(this.Cn.getEntries(t))}addFieldIndex(e,t){return j.resolve()}deleteFieldIndex(e,t){return j.resolve()}deleteAllFieldIndexes(e){return j.resolve()}createTargetIndexes(e,t){return j.resolve()}getDocumentsMatchingTarget(e,t){return j.resolve(null)}getIndexType(e,t){return j.resolve(0)}getFieldIndexes(e,t){return j.resolve([])}getNextCollectionGroupToUpdate(e){return j.resolve(null)}getMinOffset(e,t){return j.resolve(nr.min())}getMinOffsetFromCollectionGroup(e,t){return j.resolve(nr.min())}updateCollectionGroup(e,t,r){return j.resolve()}updateIndexEntries(e,t){return j.resolve()}},zu=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),r=e.popLast(),i=this.index[t]||new et(Ne.comparator),s=!i.has(r);return this.index[t]=i.add(r),s}has(e){let t=e.lastSegment(),r=e.popLast(),i=this.index[t];return i&&i.has(r)}getEntries(e){return(this.index[e]||new et(Ne.comparator)).toArray()}};/**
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
 */var Tb=new Uint8Array(0);/**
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
 */var Sp={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},$m=41943040,Tt=class n{static withCacheSize(e){return new n(e,n.DEFAULT_COLLECTION_PERCENTILE,n.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=r}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */Tt.DEFAULT_COLLECTION_PERCENTILE=10,Tt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,Tt.DEFAULT=new Tt($m,Tt.DEFAULT_COLLECTION_PERCENTILE,Tt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),Tt.DISABLED=new Tt(-1,0,0);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var hs=class n{constructor(e){this.ar=e}next(){return this.ar+=2,this.ar}static ur(){return new n(0)}static cr(){return new n(-1)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var Rp="LruGarbageCollector",Dv=1048576;function Pp([n,e],[t,r]){let i=_e(n,t);return i===0?_e(e,r):i}var Gu=class{constructor(e){this.Ir=e,this.buffer=new et(Pp),this.Er=0}dr(){return++this.Er}Ar(e){let t=[e,this.dr()];if(this.buffer.size<this.Ir)this.buffer=this.buffer.add(t);else{let r=this.buffer.last();Pp(t,r)<0&&(this.buffer=this.buffer.delete(r).add(t))}}get maxValue(){return this.buffer.last()[0]}},$u=class{constructor(e,t,r){this.garbageCollector=e,this.asyncQueue=t,this.localStore=r,this.Rr=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Vr(6e4)}stop(){this.Rr&&(this.Rr.cancel(),this.Rr=null)}get started(){return this.Rr!==null}Vr(e){Z(Rp,`Garbage collection scheduled in ${e}ms`),this.Rr=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.Rr=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){ni(t)?Z(Rp,"Ignoring IndexedDB error during garbage collection: ",t):await ti(t)}await this.Vr(3e5)}))}},Ku=class{constructor(e,t){this.mr=e,this.params=t}calculateTargetCount(e,t){return this.mr.gr(e).next((r=>Math.floor(t/100*r)))}nthSequenceNumber(e,t){if(t===0)return j.resolve(Fr.ce);let r=new Gu(t);return this.mr.forEachTarget(e,(i=>r.Ar(i.sequenceNumber))).next((()=>this.mr.pr(e,(i=>r.Ar(i))))).next((()=>r.maxValue))}removeTargets(e,t,r){return this.mr.removeTargets(e,t,r)}removeOrphanedDocuments(e,t){return this.mr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(Z("LruGarbageCollector","Garbage collection skipped; disabled"),j.resolve(Sp)):this.getCacheSize(e).next((r=>r<this.params.cacheSizeCollectionThreshold?(Z("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),Sp):this.yr(e,t)))}getCacheSize(e){return this.mr.getCacheSize(e)}yr(e,t){let r,i,s,a,c,u,h,g=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((w=>(w>this.params.maximumSequenceNumbersToCollect?(Z("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${w}`),i=this.params.maximumSequenceNumbersToCollect):i=w,a=Date.now(),this.nthSequenceNumber(e,i)))).next((w=>(r=w,c=Date.now(),this.removeTargets(e,r,t)))).next((w=>(s=w,u=Date.now(),this.removeOrphanedDocuments(e,r)))).next((w=>(h=Date.now(),kr()<=ge.DEBUG&&Z("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-g}ms
	Determined least recently used ${i} in `+(c-a)+`ms
	Removed ${s} targets in `+(u-c)+`ms
	Removed ${w} documents in `+(h-u)+`ms
Total Duration: ${h-g}ms`),j.resolve({didRun:!0,sequenceNumbersCollected:i,targetsRemoved:s,documentsRemoved:w}))))}};function Nv(n,e){return new Ku(n,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var Wu=class{constructor(){this.changes=new tn((e=>e.toString()),((e,t)=>e.isEqual(t))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,yt.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let r=this.changes.get(t);return r!==void 0?j.resolve(r):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var Hu=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qu=class{constructor(e,t,r,i){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=r,this.indexManager=i}getDocument(e,t){let r=null;return this.documentOverlayCache.getOverlay(e,t).next((i=>(r=i,this.remoteDocumentCache.getEntry(e,t)))).next((i=>(r!==null&&ts(r.mutation,i,bt.empty(),Ae.now()),i)))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.getLocalViewOfDocuments(e,r,ye()).next((()=>r))))}getLocalViewOfDocuments(e,t,r=ye()){let i=Xn();return this.populateOverlays(e,i,t).next((()=>this.computeViews(e,t,i,r).next((s=>{let a=Ji();return s.forEach(((c,u)=>{a=a.insert(c,u.overlayedDocument)})),a}))))}getOverlayedDocuments(e,t){let r=Xn();return this.populateOverlays(e,r,t).next((()=>this.computeViews(e,t,r,ye())))}populateOverlays(e,t,r){let i=[];return r.forEach((s=>{t.has(s)||i.push(s)})),this.documentOverlayCache.getOverlays(e,i).next((s=>{s.forEach(((a,c)=>{t.set(a,c)}))}))}computeViews(e,t,r,i){let s=nn(),a=es(),c=(function(){return es()})();return t.forEach(((u,h)=>{let g=r.get(h.key);i.has(h.key)&&(g===void 0||g.mutation instanceof qt)?s=s.insert(h.key,h):g!==void 0?(a.set(h.key,g.mutation.getFieldMask()),ts(g.mutation,h,g.mutation.getFieldMask(),Ae.now())):a.set(h.key,bt.empty())})),this.recalculateAndSaveOverlays(e,s).next((u=>(u.forEach(((h,g)=>a.set(h,g))),t.forEach(((h,g)=>c.set(h,new Hu(g,a.get(h)??null)))),c)))}recalculateAndSaveOverlays(e,t){let r=es(),i=new Be(((a,c)=>a-c)),s=ye();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next((a=>{for(let c of a)c.keys().forEach((u=>{let h=t.get(u);if(h===null)return;let g=r.get(u)||bt.empty();g=c.applyToLocalView(h,g),r.set(u,g);let w=(i.get(c.batchId)||ye()).add(u);i=i.insert(c.batchId,w)}))})).next((()=>{let a=[],c=i.getReverseIterator();for(;c.hasNext();){let u=c.getNext(),h=u.key,g=u.value,w=Rm();g.forEach((b=>{if(!s.has(b)){let A=xm(t.get(b),r.get(b));A!==null&&w.set(b,A),s=s.add(b)}})),a.push(this.documentOverlayCache.saveOverlays(e,h,w))}return j.waitFor(a)})).next((()=>r))}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.recalculateAndSaveOverlays(e,r)))}getDocumentsMatchingQuery(e,t,r,i){return(function(a){return oe.isDocumentKey(a.path)&&a.collectionGroup===null&&a.filters.length===0})(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):Em(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,r,i):this.getDocumentsMatchingCollectionQuery(e,t,r,i)}getNextDocuments(e,t,r,i){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,r,i).next((s=>{let a=i-s.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,r.largestBatchId,i-s.size):j.resolve(Xn()),c=is,u=s;return a.next((h=>j.forEach(h,((g,w)=>(c<w.largestBatchId&&(c=w.largestBatchId),s.get(g)?j.resolve():this.remoteDocumentCache.getEntry(e,g).next((b=>{u=u.insert(g,b)}))))).next((()=>this.populateOverlays(e,h,s))).next((()=>this.computeViews(e,u,h,ye()))).next((g=>({batchId:c,changes:Sm(g)})))))}))}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new oe(t)).next((r=>{let i=Ji();return r.isFoundDocument()&&(i=i.insert(r.key,r)),i}))}getDocumentsMatchingCollectionGroupQuery(e,t,r,i){let s=t.collectionGroup,a=Ji();return this.indexManager.getCollectionParents(e,s).next((c=>j.forEach(c,(u=>{let h=(function(w,b){return new rr(b,null,w.explicitOrderBy.slice(),w.filters.slice(),w.limit,w.limitType,w.startAt,w.endAt)})(t,u.child(s));return this.getDocumentsMatchingCollectionQuery(e,h,r,i).next((g=>{g.forEach(((w,b)=>{a=a.insert(w,b)}))}))})).next((()=>a))))}getDocumentsMatchingCollectionQuery(e,t,r,i){let s;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,r.largestBatchId).next((a=>(s=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,s,i)))).next((a=>{s.forEach(((u,h)=>{let g=h.getKey();a.get(g)===null&&(a=a.insert(g,yt.newInvalidDocument(g)))}));let c=Ji();return a.forEach(((u,h)=>{let g=s.get(u);g!==void 0&&ts(g.mutation,h,bt.empty(),Ae.now()),_a(t,h)&&(c=c.insert(u,h))})),c}))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ju=class{constructor(e){this.serializer=e,this.Lr=new Map,this.kr=new Map}getBundleMetadata(e,t){return j.resolve(this.Lr.get(t))}saveBundleMetadata(e,t){return this.Lr.set(t.id,(function(i){return{id:i.id,version:i.version,createTime:_t(i.createTime)}})(t)),j.resolve()}getNamedQuery(e,t){return j.resolve(this.kr.get(t))}saveNamedQuery(e,t){return this.kr.set(t.name,(function(i){return{name:i.name,query:Cv(i.bundledQuery),readTime:_t(i.readTime)}})(t)),j.resolve()}};/**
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
 */var Yu=class{constructor(){this.overlays=new Be(oe.comparator),this.qr=new Map}getOverlay(e,t){return j.resolve(this.overlays.get(t))}getOverlays(e,t){let r=Xn();return j.forEach(t,(i=>this.getOverlay(e,i).next((s=>{s!==null&&r.set(i,s)})))).next((()=>r))}saveOverlays(e,t,r){return r.forEach(((i,s)=>{this.St(e,t,s)})),j.resolve()}removeOverlaysForBatchId(e,t,r){let i=this.qr.get(r);return i!==void 0&&(i.forEach((s=>this.overlays=this.overlays.remove(s))),this.qr.delete(r)),j.resolve()}getOverlaysForCollection(e,t,r){let i=Xn(),s=t.length+1,a=new oe(t.child("")),c=this.overlays.getIteratorFrom(a);for(;c.hasNext();){let u=c.getNext().value,h=u.getKey();if(!t.isPrefixOf(h.path))break;h.path.length===s&&u.largestBatchId>r&&i.set(u.getKey(),u)}return j.resolve(i)}getOverlaysForCollectionGroup(e,t,r,i){let s=new Be(((h,g)=>h-g)),a=this.overlays.getIterator();for(;a.hasNext();){let h=a.getNext().value;if(h.getKey().getCollectionGroup()===t&&h.largestBatchId>r){let g=s.get(h.largestBatchId);g===null&&(g=Xn(),s=s.insert(h.largestBatchId,g)),g.set(h.getKey(),h)}}let c=Xn(),u=s.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach(((h,g)=>c.set(h,g))),!(c.size()>=i)););return j.resolve(c)}St(e,t,r){let i=this.overlays.get(r.key);if(i!==null){let a=this.qr.get(i.largestBatchId).delete(r.key);this.qr.set(i.largestBatchId,a)}this.overlays=this.overlays.insert(r.key,new xu(t,r));let s=this.qr.get(t);s===void 0&&(s=ye(),this.qr.set(t,s)),this.qr.set(t,s.add(r.key))}};/**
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
 */var Xu=class{constructor(){this.sessionToken=st.EMPTY_BYTE_STRING}getSessionToken(e){return j.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,j.resolve()}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ds=class{constructor(){this.Qr=new et(Ke.$r),this.Ur=new et(Ke.Kr)}isEmpty(){return this.Qr.isEmpty()}addReference(e,t){let r=new Ke(e,t);this.Qr=this.Qr.add(r),this.Ur=this.Ur.add(r)}Wr(e,t){e.forEach((r=>this.addReference(r,t)))}removeReference(e,t){this.Gr(new Ke(e,t))}zr(e,t){e.forEach((r=>this.removeReference(r,t)))}jr(e){let t=new oe(new Ne([])),r=new Ke(t,e),i=new Ke(t,e+1),s=[];return this.Ur.forEachInRange([r,i],(a=>{this.Gr(a),s.push(a.key)})),s}Jr(){this.Qr.forEach((e=>this.Gr(e)))}Gr(e){this.Qr=this.Qr.delete(e),this.Ur=this.Ur.delete(e)}Hr(e){let t=new oe(new Ne([])),r=new Ke(t,e),i=new Ke(t,e+1),s=ye();return this.Ur.forEachInRange([r,i],(a=>{s=s.add(a.key)})),s}containsKey(e){let t=new Ke(e,0),r=this.Qr.firstAfterOrEqual(t);return r!==null&&e.isEqual(r.key)}},Ke=class{constructor(e,t){this.key=e,this.Yr=t}static $r(e,t){return oe.comparator(e.key,t.key)||_e(e.Yr,t.Yr)}static Kr(e,t){return _e(e.Yr,t.Yr)||oe.comparator(e.key,t.key)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zu=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.tr=1,this.Zr=new et(Ke.$r)}checkEmpty(e){return j.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,r,i){let s=this.tr;this.tr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let a=new Du(s,t,r,i);this.mutationQueue.push(a);for(let c of i)this.Zr=this.Zr.add(new Ke(c.key,s)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return j.resolve(a)}lookupMutationBatch(e,t){return j.resolve(this.Xr(t))}getNextMutationBatchAfterBatchId(e,t){let r=t+1,i=this.ei(r),s=i<0?0:i;return j.resolve(this.mutationQueue.length>s?this.mutationQueue[s]:null)}getHighestUnacknowledgedBatchId(){return j.resolve(this.mutationQueue.length===0?Hl:this.tr-1)}getAllMutationBatches(e){return j.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let r=new Ke(t,0),i=new Ke(t,Number.POSITIVE_INFINITY),s=[];return this.Zr.forEachInRange([r,i],(a=>{let c=this.Xr(a.Yr);s.push(c)})),j.resolve(s)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new et(_e);return t.forEach((i=>{let s=new Ke(i,0),a=new Ke(i,Number.POSITIVE_INFINITY);this.Zr.forEachInRange([s,a],(c=>{r=r.add(c.Yr)}))})),j.resolve(this.ti(r))}getAllMutationBatchesAffectingQuery(e,t){let r=t.path,i=r.length+1,s=r;oe.isDocumentKey(s)||(s=s.child(""));let a=new Ke(new oe(s),0),c=new et(_e);return this.Zr.forEachWhile((u=>{let h=u.key.path;return!!r.isPrefixOf(h)&&(h.length===i&&(c=c.add(u.Yr)),!0)}),a),j.resolve(this.ti(c))}ti(e){let t=[];return e.forEach((r=>{let i=this.Xr(r);i!==null&&t.push(i)})),t}removeMutationBatch(e,t){Ee(this.ni(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.Zr;return j.forEach(t.mutations,(i=>{let s=new Ke(i.key,t.batchId);return r=r.delete(s),this.referenceDelegate.markPotentiallyOrphaned(e,i.key)})).next((()=>{this.Zr=r}))}ir(e){}containsKey(e,t){let r=new Ke(t,0),i=this.Zr.firstAfterOrEqual(r);return j.resolve(t.isEqual(i&&i.key))}performConsistencyCheck(e){return this.mutationQueue.length,j.resolve()}ni(e,t){return this.ei(e)}ei(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Xr(e){let t=this.ei(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var el=class{constructor(e){this.ri=e,this.docs=(function(){return new Be(oe.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let r=t.key,i=this.docs.get(r),s=i?i.size:0,a=this.ri(t);return this.docs=this.docs.insert(r,{document:t.mutableCopy(),size:a}),this.size+=a-s,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let r=this.docs.get(t);return j.resolve(r?r.document.mutableCopy():yt.newInvalidDocument(t))}getEntries(e,t){let r=nn();return t.forEach((i=>{let s=this.docs.get(i);r=r.insert(i,s?s.document.mutableCopy():yt.newInvalidDocument(i))})),j.resolve(r)}getDocumentsMatchingQuery(e,t,r,i){let s=nn(),a=t.path,c=new oe(a.child("__id-9223372036854775808__")),u=this.docs.getIteratorFrom(c);for(;u.hasNext();){let{key:h,value:{document:g}}=u.getNext();if(!a.isPrefixOf(h.path))break;h.path.length>a.length+1||DI(CI(g),r)<=0||(i.has(g.key)||_a(t,g))&&(s=s.insert(g.key,g.mutableCopy()))}return j.resolve(s)}getAllFromCollectionGroup(e,t,r,i){se(9500)}ii(e,t){return j.forEach(this.docs,(r=>t(r)))}newChangeBuffer(e){return new tl(this)}getSize(e){return j.resolve(this.size)}},tl=class extends Wu{constructor(e){super(),this.Nr=e}applyChanges(e){let t=[];return this.changes.forEach(((r,i)=>{i.isValidDocument()?t.push(this.Nr.addEntry(e,i)):this.Nr.removeEntry(r)})),j.waitFor(t)}getFromCache(e,t){return this.Nr.getEntry(e,t)}getAllFromCache(e,t){return this.Nr.getEntries(e,t)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var nl=class{constructor(e){this.persistence=e,this.si=new tn((t=>Zl(t)),eh),this.lastRemoteSnapshotVersion=ue.min(),this.highestTargetId=0,this.oi=0,this._i=new ds,this.targetCount=0,this.ai=hs.ur()}forEachTarget(e,t){return this.si.forEach(((r,i)=>t(i))),j.resolve()}getLastRemoteSnapshotVersion(e){return j.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return j.resolve(this.oi)}allocateTargetId(e){return this.highestTargetId=this.ai.next(),j.resolve(this.highestTargetId)}setTargetsMetadata(e,t,r){return r&&(this.lastRemoteSnapshotVersion=r),t>this.oi&&(this.oi=t),j.resolve()}Pr(e){this.si.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this.ai=new hs(t),this.highestTargetId=t),e.sequenceNumber>this.oi&&(this.oi=e.sequenceNumber)}addTargetData(e,t){return this.Pr(t),this.targetCount+=1,j.resolve()}updateTargetData(e,t){return this.Pr(t),j.resolve()}removeTargetData(e,t){return this.si.delete(t.target),this._i.jr(t.targetId),this.targetCount-=1,j.resolve()}removeTargets(e,t,r){let i=0,s=[];return this.si.forEach(((a,c)=>{c.sequenceNumber<=t&&r.get(c.targetId)===null&&(this.si.delete(a),s.push(this.removeMatchingKeysForTargetId(e,c.targetId)),i++)})),j.waitFor(s).next((()=>i))}getTargetCount(e){return j.resolve(this.targetCount)}getTargetData(e,t){let r=this.si.get(t)||null;return j.resolve(r)}addMatchingKeys(e,t,r){return this._i.Wr(t,r),j.resolve()}removeMatchingKeys(e,t,r){this._i.zr(t,r);let i=this.persistence.referenceDelegate,s=[];return i&&t.forEach((a=>{s.push(i.markPotentiallyOrphaned(e,a))})),j.waitFor(s)}removeMatchingKeysForTargetId(e,t){return this._i.jr(t),j.resolve()}getMatchingKeysForTargetId(e,t){let r=this._i.Hr(t);return j.resolve(r)}containsKey(e,t){return j.resolve(this._i.containsKey(t))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qo=class{constructor(e,t){this.ui={},this.overlays={},this.ci=new Fr(0),this.li=!1,this.li=!0,this.hi=new Xu,this.referenceDelegate=e(this),this.Pi=new nl(this),this.indexManager=new ju,this.remoteDocumentCache=(function(i){return new el(i)})((r=>this.referenceDelegate.Ti(r))),this.serializer=new qu(t),this.Ii=new Ju(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.li=!1,Promise.resolve()}get started(){return this.li}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new Yu,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let r=this.ui[e.toKey()];return r||(r=new Zu(t,this.referenceDelegate),this.ui[e.toKey()]=r),r}getGlobalsCache(){return this.hi}getTargetCache(){return this.Pi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ii}runTransaction(e,t,r){Z("MemoryPersistence","Starting transaction:",e);let i=new rl(this.ci.next());return this.referenceDelegate.Ei(),r(i).next((s=>this.referenceDelegate.di(i).next((()=>s)))).toPromise().then((s=>(i.raiseOnCommittedEvent(),s)))}Ai(e,t){return j.or(Object.values(this.ui).map((r=>()=>r.containsKey(e,t))))}},rl=class extends pu{constructor(e){super(),this.currentSequenceNumber=e}},il=class n{constructor(e){this.persistence=e,this.Ri=new ds,this.Vi=null}static mi(e){return new n(e)}get fi(){if(this.Vi)return this.Vi;throw se(60996)}addReference(e,t,r){return this.Ri.addReference(r,t),this.fi.delete(r.toString()),j.resolve()}removeReference(e,t,r){return this.Ri.removeReference(r,t),this.fi.add(r.toString()),j.resolve()}markPotentiallyOrphaned(e,t){return this.fi.add(t.toString()),j.resolve()}removeTarget(e,t){this.Ri.jr(t.targetId).forEach((i=>this.fi.add(i.toString())));let r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,t.targetId).next((i=>{i.forEach((s=>this.fi.add(s.toString())))})).next((()=>r.removeTargetData(e,t)))}Ei(){this.Vi=new Set}di(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return j.forEach(this.fi,(r=>{let i=oe.fromPath(r);return this.gi(e,i).next((s=>{s||t.removeEntry(i,ue.min())}))})).next((()=>(this.Vi=null,t.apply(e))))}updateLimboDocument(e,t){return this.gi(e,t).next((r=>{r?this.fi.delete(t.toString()):this.fi.add(t.toString())}))}Ti(e){return 0}gi(e,t){return j.or([()=>j.resolve(this.Ri.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ai(e,t)])}},Jo=class n{constructor(e,t){this.persistence=e,this.pi=new tn((r=>VI(r.path)),((r,i)=>r.isEqual(i))),this.garbageCollector=Nv(this,t)}static mi(e,t){return new n(e,t)}Ei(){}di(e){return j.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}gr(e){let t=this.wr(e);return this.persistence.getTargetCache().getTargetCount(e).next((r=>t.next((i=>r+i))))}wr(e){let t=0;return this.pr(e,(r=>{t++})).next((()=>t))}pr(e,t){return j.forEach(this.pi,((r,i)=>this.br(e,r,i).next((s=>s?j.resolve():t(i)))))}removeTargets(e,t,r){return this.persistence.getTargetCache().removeTargets(e,t,r)}removeOrphanedDocuments(e,t){let r=0,i=this.persistence.getRemoteDocumentCache(),s=i.newChangeBuffer();return i.ii(e,(a=>this.br(e,a,t).next((c=>{c||(r++,s.removeEntry(a,ue.min()))})))).next((()=>s.apply(e))).next((()=>r))}markPotentiallyOrphaned(e,t){return this.pi.set(t,e.currentSequenceNumber),j.resolve()}removeTarget(e,t){let r=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,t,r){return this.pi.set(r,e.currentSequenceNumber),j.resolve()}removeReference(e,t,r){return this.pi.set(r,e.currentSequenceNumber),j.resolve()}updateLimboDocument(e,t){return this.pi.set(t,e.currentSequenceNumber),j.resolve()}Ti(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=Co(e.data.value)),t}br(e,t,r){return j.or([()=>this.persistence.Ai(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{let i=this.pi.get(t);return j.resolve(i!==void 0&&i>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var sl=class n{constructor(e,t,r,i){this.targetId=e,this.fromCache=t,this.Es=r,this.ds=i}static As(e,t){let r=ye(),i=ye();for(let s of t.docChanges)switch(s.type){case 0:r=r.add(s.doc.key);break;case 1:i=i.add(s.doc.key)}return new n(e,t.fromCache,r,i)}};/**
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
 */var ol=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};/**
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
 */var al=class{constructor(){this.Rs=!1,this.Vs=!1,this.fs=100,this.gs=(function(){return Qd()?8:xI(rt())>0?6:4})()}initialize(e,t){this.ps=e,this.indexManager=t,this.Rs=!0}getDocumentsMatchingQuery(e,t,r,i){let s={result:null};return this.ys(e,t).next((a=>{s.result=a})).next((()=>{if(!s.result)return this.ws(e,t,i,r).next((a=>{s.result=a}))})).next((()=>{if(s.result)return;let a=new ol;return this.Ss(e,t,a).next((c=>{if(s.result=c,this.Vs)return this.bs(e,t,a,c.size)}))})).next((()=>s.result))}bs(e,t,r,i){return r.documentReadCount<this.fs?(kr()<=ge.DEBUG&&Z("QueryEngine","SDK will not create cache indexes for query:",Cr(t),"since it only creates cache indexes for collection contains","more than or equal to",this.fs,"documents"),j.resolve()):(kr()<=ge.DEBUG&&Z("QueryEngine","Query:",Cr(t),"scans",r.documentReadCount,"local documents and returns",i,"documents as results."),r.documentReadCount>this.gs*i?(kr()<=ge.DEBUG&&Z("QueryEngine","The SDK decides to create cache indexes for query:",Cr(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Ut(t))):j.resolve())}ys(e,t){if(_p(t))return j.resolve(null);let r=Ut(t);return this.indexManager.getIndexType(e,r).next((i=>i===0?null:(t.limit!==null&&i===1&&(t=ku(t,null,"F"),r=Ut(t)),this.indexManager.getDocumentsMatchingTarget(e,r).next((s=>{let a=ye(...s);return this.ps.getDocuments(e,a).next((c=>this.indexManager.getMinOffset(e,r).next((u=>{let h=this.Ds(t,c);return this.Cs(t,h,a,u.readTime)?this.ys(e,ku(t,null,"F")):this.vs(e,h,t,u)}))))})))))}ws(e,t,r,i){return _p(t)||i.isEqual(ue.min())?j.resolve(null):this.ps.getDocuments(e,r).next((s=>{let a=this.Ds(t,s);return this.Cs(t,a,r,i)?j.resolve(null):(kr()<=ge.DEBUG&&Z("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),Cr(t)),this.vs(e,a,t,kI(i,is)).next((c=>c)))}))}Ds(e,t){let r=new et(bm(e));return t.forEach(((i,s)=>{_a(e,s)&&(r=r.add(s))})),r}Cs(e,t,r,i){if(e.limit===null)return!1;if(r.size!==t.size)return!0;let s=e.limitType==="F"?t.last():t.first();return!!s&&(s.hasPendingWrites||s.version.compareTo(i)>0)}Ss(e,t,r){return kr()<=ge.DEBUG&&Z("QueryEngine","Using full collection scan to execute query:",Cr(t)),this.ps.getDocumentsMatchingQuery(e,t,nr.min(),r)}vs(e,t,r,i){return this.ps.getDocumentsMatchingQuery(e,r,i).next((s=>(t.forEach((a=>{s=s.insert(a.key,a)})),s)))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rh="LocalStore",xv=3e8,cl=class{constructor(e,t,r,i){this.persistence=e,this.Fs=t,this.serializer=i,this.Ms=new Be(_e),this.xs=new tn((s=>Zl(s)),eh),this.Os=new Map,this.Ns=e.getRemoteDocumentCache(),this.Pi=e.getTargetCache(),this.Ii=e.getBundleCache(),this.Bs(r)}Bs(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new Qu(this.Ns,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Ns.setIndexManager(this.indexManager),this.Fs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(t=>e.collect(t,this.Ms)))}};function Ov(n,e,t,r){return new cl(n,e,t,r)}async function Km(n,e){let t=le(n);return await t.persistence.runTransaction("Handle user change","readonly",(r=>{let i;return t.mutationQueue.getAllMutationBatches(r).next((s=>(i=s,t.Bs(e),t.mutationQueue.getAllMutationBatches(r)))).next((s=>{let a=[],c=[],u=ye();for(let h of i){a.push(h.batchId);for(let g of h.mutations)u=u.add(g.key)}for(let h of s){c.push(h.batchId);for(let g of h.mutations)u=u.add(g.key)}return t.localDocuments.getDocuments(r,u).next((h=>({Ls:h,removedBatchIds:a,addedBatchIds:c})))}))}))}function Vv(n,e){let t=le(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",(r=>{let i=e.batch.keys(),s=t.Ns.newChangeBuffer({trackRemovals:!0});return(function(c,u,h,g){let w=h.batch,b=w.keys(),A=j.resolve();return b.forEach((C=>{A=A.next((()=>g.getEntry(u,C))).next((M=>{let k=h.docVersions.get(C);Ee(k!==null,48541),M.version.compareTo(k)<0&&(w.applyToRemoteDocument(M,h),M.isValidDocument()&&(M.setReadTime(h.commitVersion),g.addEntry(M)))}))})),A.next((()=>c.mutationQueue.removeMutationBatch(u,w)))})(t,r,e,s).next((()=>s.apply(r))).next((()=>t.mutationQueue.performConsistencyCheck(r))).next((()=>t.documentOverlayCache.removeOverlaysForBatchId(r,i,e.batch.batchId))).next((()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,(function(c){let u=ye();for(let h=0;h<c.mutationResults.length;++h)c.mutationResults[h].transformResults.length>0&&(u=u.add(c.batch.mutations[h].key));return u})(e)))).next((()=>t.localDocuments.getDocuments(r,i)))}))}function Wm(n){let e=le(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(t=>e.Pi.getLastRemoteSnapshotVersion(t)))}function Lv(n,e){let t=le(n),r=e.snapshotVersion,i=t.Ms;return t.persistence.runTransaction("Apply remote event","readwrite-primary",(s=>{let a=t.Ns.newChangeBuffer({trackRemovals:!0});i=t.Ms;let c=[];e.targetChanges.forEach(((g,w)=>{let b=i.get(w);if(!b)return;c.push(t.Pi.removeMatchingKeys(s,g.removedDocuments,w).next((()=>t.Pi.addMatchingKeys(s,g.addedDocuments,w))));let A=b.withSequenceNumber(s.currentSequenceNumber);e.targetMismatches.get(w)!==null?A=A.withResumeToken(st.EMPTY_BYTE_STRING,ue.min()).withLastLimboFreeSnapshotVersion(ue.min()):g.resumeToken.approximateByteSize()>0&&(A=A.withResumeToken(g.resumeToken,r)),i=i.insert(w,A),(function(M,k,q){return M.resumeToken.approximateByteSize()===0||k.snapshotVersion.toMicroseconds()-M.snapshotVersion.toMicroseconds()>=xv?!0:q.addedDocuments.size+q.modifiedDocuments.size+q.removedDocuments.size>0})(b,A,g)&&c.push(t.Pi.updateTargetData(s,A))}));let u=nn(),h=ye();if(e.documentUpdates.forEach((g=>{e.resolvedLimboDocuments.has(g)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(s,g))})),c.push(Mv(s,a,e.documentUpdates).next((g=>{u=g.ks,h=g.qs}))),!r.isEqual(ue.min())){let g=t.Pi.getLastRemoteSnapshotVersion(s).next((w=>t.Pi.setTargetsMetadata(s,s.currentSequenceNumber,r)));c.push(g)}return j.waitFor(c).next((()=>a.apply(s))).next((()=>t.localDocuments.getLocalViewOfDocuments(s,u,h))).next((()=>u))})).then((s=>(t.Ms=i,s)))}function Mv(n,e,t){let r=ye(),i=ye();return t.forEach((s=>r=r.add(s))),e.getEntries(n,r).next((s=>{let a=nn();return t.forEach(((c,u)=>{let h=s.get(c);u.isFoundDocument()!==h.isFoundDocument()&&(i=i.add(c)),u.isNoDocument()&&u.version.isEqual(ue.min())?(e.removeEntry(c,u.readTime),a=a.insert(c,u)):!h.isValidDocument()||u.version.compareTo(h.version)>0||u.version.compareTo(h.version)===0&&h.hasPendingWrites?(e.addEntry(u),a=a.insert(c,u)):Z(rh,"Ignoring outdated watch update for ",c,". Current version:",h.version," Watch version:",u.version)})),{ks:a,qs:i}}))}function Fv(n,e){let t=le(n);return t.persistence.runTransaction("Get next mutation batch","readonly",(r=>(e===void 0&&(e=Hl),t.mutationQueue.getNextMutationBatchAfterBatchId(r,e))))}function Uv(n,e){let t=le(n);return t.persistence.runTransaction("Allocate target","readwrite",(r=>{let i;return t.Pi.getTargetData(r,e).next((s=>s?(i=s,j.resolve(i)):t.Pi.allocateTargetId(r).next((a=>(i=new ls(e,a,"TargetPurposeListen",r.currentSequenceNumber),t.Pi.addTargetData(r,i).next((()=>i)))))))})).then((r=>{let i=t.Ms.get(r.targetId);return(i===null||r.snapshotVersion.compareTo(i.snapshotVersion)>0)&&(t.Ms=t.Ms.insert(r.targetId,r),t.xs.set(e,r.targetId)),r}))}async function ul(n,e,t){let r=le(n),i=r.Ms.get(e),s=t?"readwrite":"readwrite-primary";try{t||await r.persistence.runTransaction("Release target",s,(a=>r.persistence.referenceDelegate.removeTarget(a,i)))}catch(a){if(!ni(a))throw a;Z(rh,`Failed to update sequence numbers for target ${e}: ${a}`)}r.Ms=r.Ms.remove(e),r.xs.delete(i.target)}function kp(n,e,t){let r=le(n),i=ue.min(),s=ye();return r.persistence.runTransaction("Execute query","readwrite",(a=>(function(u,h,g){let w=le(u),b=w.xs.get(g);return b!==void 0?j.resolve(w.Ms.get(b)):w.Pi.getTargetData(h,g)})(r,a,Ut(e)).next((c=>{if(c)return i=c.lastLimboFreeSnapshotVersion,r.Pi.getMatchingKeysForTargetId(a,c.targetId).next((u=>{s=u}))})).next((()=>r.Fs.getDocumentsMatchingQuery(a,e,t?i:ue.min(),t?s:ye()))).next((c=>(Bv(r,XI(e),c),{documents:c,Qs:s})))))}function Bv(n,e,t){let r=n.Os.get(e)||ue.min();t.forEach(((i,s)=>{s.readTime.compareTo(r)>0&&(r=s.readTime)})),n.Os.set(e,r)}/**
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
 */var Yo=class{constructor(){this.activeTargetIds=iv()}zs(e){this.activeTargetIds=this.activeTargetIds.add(e)}js(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Gs(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}};var ll=class{constructor(){this.Mo=new Yo,this.xo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,r){}addLocalQueryTarget(e,t=!0){return t&&this.Mo.zs(e),this.xo[e]||"not-current"}updateQueryState(e,t,r){this.xo[e]=t}removeLocalQueryTarget(e){this.Mo.js(e)}isLocalQueryTarget(e){return this.Mo.activeTargetIds.has(e)}clearQueryState(e){delete this.xo[e]}getAllActiveQueryTargets(){return this.Mo.activeTargetIds}isActiveQueryTarget(e){return this.Mo.activeTargetIds.has(e)}start(){return this.Mo=new Yo,Promise.resolve()}handleUserChange(e,t,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};/**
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
 */var hl=class{Oo(e){}shutdown(){}};/**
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
 */var Cp="ConnectivityMonitor",Xo=class{constructor(){this.No=()=>this.Bo(),this.Lo=()=>this.ko(),this.qo=[],this.Qo()}Oo(e){this.qo.push(e)}shutdown(){window.removeEventListener("online",this.No),window.removeEventListener("offline",this.Lo)}Qo(){window.addEventListener("online",this.No),window.addEventListener("offline",this.Lo)}Bo(){Z(Cp,"Network connectivity changed: AVAILABLE");for(let e of this.qo)e(0)}ko(){Z(Cp,"Network connectivity changed: UNAVAILABLE");for(let e of this.qo)e(1)}static v(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};/**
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
 */var ko=null;function dl(){return ko===null?ko=(function(){return 268435456+Math.round(2147483648*Math.random())})():ko++,"0x"+ko.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ru="RestConnection",qv={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"},fl=class{get $o(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.Uo=t+"://"+e.host,this.Ko=`projects/${r}/databases/${i}`,this.Wo=this.databaseId.database===Fo?`project_id=${r}`:`project_id=${r}&database_id=${i}`}Go(e,t,r,i,s){let a=dl(),c=this.zo(e,t.toUriEncodedString());Z(ru,`Sending RPC '${e}' ${a}:`,c,r);let u={"google-cloud-resource-prefix":this.Ko,"x-goog-request-params":this.Wo};this.jo(u,i,s);let{host:h}=new URL(c),g=qn(h);return this.Jo(e,c,u,r,g).then((w=>(Z(ru,`Received RPC '${e}' ${a}: `,w),w)),(w=>{throw Lr(ru,`RPC '${e}' ${a} failed with error: `,w,"url: ",c,"request:",r),w}))}Ho(e,t,r,i,s,a){return this.Go(e,t,r,i,s)}jo(e,t,r){e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+ei})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach(((i,s)=>e[s]=i)),r&&r.headers.forEach(((i,s)=>e[s]=i))}zo(e,t){let r=qv[e];return`${this.Uo}/v1/${t}:${r}`}terminate(){}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var pl=class{constructor(e){this.Yo=e.Yo,this.Zo=e.Zo}Xo(e){this.e_=e}t_(e){this.n_=e}r_(e){this.i_=e}onMessage(e){this.s_=e}close(){this.Zo()}send(e){this.Yo(e)}o_(){this.e_()}__(){this.n_()}a_(e){this.i_(e)}u_(e){this.s_(e)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var it="WebChannelConnection",ml=class extends fl{constructor(e){super(e),this.c_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}Jo(e,t,r,i,s){let a=dl();return new Promise(((c,u)=>{let h=new Yc;h.setWithCredentials(!0),h.listenOnce(Xc.COMPLETE,(()=>{try{switch(h.getLastErrorCode()){case Qi.NO_ERROR:let w=h.getResponseJson();Z(it,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(w)),c(w);break;case Qi.TIMEOUT:Z(it,`RPC '${e}' ${a} timed out`),u(new Q(B.DEADLINE_EXCEEDED,"Request time out"));break;case Qi.HTTP_ERROR:let b=h.getStatus();if(Z(it,`RPC '${e}' ${a} failed with status:`,b,"response text:",h.getResponseText()),b>0){let A=h.getResponseJson();Array.isArray(A)&&(A=A[0]);let C=A?.error;if(C&&C.status&&C.message){let M=(function(q){let S=q.toLowerCase().replace(/_/g,"-");return Object.values(B).indexOf(S)>=0?S:B.UNKNOWN})(C.status);u(new Q(M,C.message))}else u(new Q(B.UNKNOWN,"Server responded with status "+h.getStatus()))}else u(new Q(B.UNAVAILABLE,"Connection failed."));break;default:se(9055,{l_:e,streamId:a,h_:h.getLastErrorCode(),P_:h.getLastError()})}}finally{Z(it,`RPC '${e}' ${a} completed.`)}}));let g=JSON.stringify(i);Z(it,`RPC '${e}' ${a} sending request:`,i),h.send(t,"POST",g,r,15)}))}T_(e,t,r){let i=dl(),s=[this.Uo,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=tu(),c=eu(),u={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},h=this.longPollingOptions.timeoutSeconds;h!==void 0&&(u.longPollingTimeout=Math.round(1e3*h)),this.useFetchStreams&&(u.useFetchStreams=!0),this.jo(u.initMessageHeaders,t,r),u.encodeInitMessageHeaders=!0;let g=s.join("");Z(it,`Creating RPC '${e}' stream ${i}: ${g}`,u);let w=a.createWebChannel(g,u);this.I_(w);let b=!1,A=!1,C=new pl({Yo:k=>{A?Z(it,`Not sending because RPC '${e}' stream ${i} is closed:`,k):(b||(Z(it,`Opening RPC '${e}' stream ${i} transport.`),w.open(),b=!0),Z(it,`RPC '${e}' stream ${i} sending:`,k),w.send(k))},Zo:()=>w.close()}),M=(k,q,S)=>{k.listen(q,(L=>{try{S(L)}catch(V){setTimeout((()=>{throw V}),0)}}))};return M(w,Pr.EventType.OPEN,(()=>{A||(Z(it,`RPC '${e}' stream ${i} transport opened.`),C.o_())})),M(w,Pr.EventType.CLOSE,(()=>{A||(A=!0,Z(it,`RPC '${e}' stream ${i} transport closed`),C.a_(),this.E_(w))})),M(w,Pr.EventType.ERROR,(k=>{A||(A=!0,Lr(it,`RPC '${e}' stream ${i} transport errored. Name:`,k.name,"Message:",k.message),C.a_(new Q(B.UNAVAILABLE,"The operation could not be completed")))})),M(w,Pr.EventType.MESSAGE,(k=>{if(!A){let q=k.data[0];Ee(!!q,16349);let S=q,L=S?.error||S[0]?.error;if(L){Z(it,`RPC '${e}' stream ${i} received error:`,L);let V=L.status,N=(function(d){let f=$e[d];if(f!==void 0)return Lm(f)})(V),v=L.message;N===void 0&&(N=B.INTERNAL,v="Unknown error status: "+V+" with message "+L.message),A=!0,C.a_(new Q(N,v)),w.close()}else Z(it,`RPC '${e}' stream ${i} received:`,q),C.u_(q)}})),M(c,Zc.STAT_EVENT,(k=>{k.stat===So.PROXY?Z(it,`RPC '${e}' stream ${i} detected buffering proxy`):k.stat===So.NOPROXY&&Z(it,`RPC '${e}' stream ${i} detected no buffering proxy`)})),setTimeout((()=>{C.__()}),0),C}terminate(){this.c_.forEach((e=>e.close())),this.c_=[]}I_(e){this.c_.push(e)}E_(e){this.c_=this.c_.filter((t=>t===e))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */function iu(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ya(n){return new Mu(n,!0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fs=class{constructor(e,t,r=1e3,i=1.5,s=6e4){this.Mi=e,this.timerId=t,this.d_=r,this.A_=i,this.R_=s,this.V_=0,this.m_=null,this.f_=Date.now(),this.reset()}reset(){this.V_=0}g_(){this.V_=this.R_}p_(e){this.cancel();let t=Math.floor(this.V_+this.y_()),r=Math.max(0,Date.now()-this.f_),i=Math.max(0,t-r);i>0&&Z("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.V_} ms, delay with jitter: ${t} ms, last attempt: ${r} ms ago)`),this.m_=this.Mi.enqueueAfterDelay(this.timerId,i,(()=>(this.f_=Date.now(),e()))),this.V_*=this.A_,this.V_<this.d_&&(this.V_=this.d_),this.V_>this.R_&&(this.V_=this.R_)}w_(){this.m_!==null&&(this.m_.skipDelay(),this.m_=null)}cancel(){this.m_!==null&&(this.m_.cancel(),this.m_=null)}y_(){return(Math.random()-.5)*this.V_}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Dp="PersistentStream",Zo=class{constructor(e,t,r,i,s,a,c,u){this.Mi=e,this.S_=r,this.b_=i,this.connection=s,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=c,this.listener=u,this.state=0,this.D_=0,this.C_=null,this.v_=null,this.stream=null,this.F_=0,this.M_=new fs(e,t)}x_(){return this.state===1||this.state===5||this.O_()}O_(){return this.state===2||this.state===3}start(){this.F_=0,this.state!==4?this.auth():this.N_()}async stop(){this.x_()&&await this.close(0)}B_(){this.state=0,this.M_.reset()}L_(){this.O_()&&this.C_===null&&(this.C_=this.Mi.enqueueAfterDelay(this.S_,6e4,(()=>this.k_())))}q_(e){this.Q_(),this.stream.send(e)}async k_(){if(this.O_())return this.close(0)}Q_(){this.C_&&(this.C_.cancel(),this.C_=null)}U_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.Q_(),this.U_(),this.M_.cancel(),this.D_++,e!==4?this.M_.reset():t&&t.code===B.RESOURCE_EXHAUSTED?(Xt(t.toString()),Xt("Using maximum backoff delay to prevent overloading the backend."),this.M_.g_()):t&&t.code===B.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.K_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.r_(t)}K_(){}auth(){this.state=1;let e=this.W_(this.D_),t=this.D_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([r,i])=>{this.D_===t&&this.G_(r,i)}),(r=>{e((()=>{let i=new Q(B.UNKNOWN,"Fetching auth token failed: "+r.message);return this.z_(i)}))}))}G_(e,t){let r=this.W_(this.D_);this.stream=this.j_(e,t),this.stream.Xo((()=>{r((()=>this.listener.Xo()))})),this.stream.t_((()=>{r((()=>(this.state=2,this.v_=this.Mi.enqueueAfterDelay(this.b_,1e4,(()=>(this.O_()&&(this.state=3),Promise.resolve()))),this.listener.t_())))})),this.stream.r_((i=>{r((()=>this.z_(i)))})),this.stream.onMessage((i=>{r((()=>++this.F_==1?this.J_(i):this.onNext(i)))}))}N_(){this.state=5,this.M_.p_((async()=>{this.state=0,this.start()}))}z_(e){return Z(Dp,`close with error: ${e}`),this.stream=null,this.close(4,e)}W_(e){return t=>{this.Mi.enqueueAndForget((()=>this.D_===e?t():(Z(Dp,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}},gl=class extends Zo{constructor(e,t,r,i,s,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,r,i,a),this.serializer=s}j_(e,t){return this.connection.T_("Listen",e,t)}J_(e){return this.onNext(e)}onNext(e){this.M_.reset();let t=Iv(this.serializer,e),r=(function(s){if(!("targetChange"in s))return ue.min();let a=s.targetChange;return a.targetIds&&a.targetIds.length?ue.min():a.readTime?_t(a.readTime):ue.min()})(e);return this.listener.H_(t,r)}Y_(e){let t={};t.database=Bu(this.serializer),t.addTarget=(function(s,a){let c,u=a.target;if(c=Ru(u)?{documents:Ev(s,u)}:{query:Tv(s,u).ft},c.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){c.resumeToken=Mm(s,a.resumeToken);let h=Fu(s,a.expectedCount);h!==null&&(c.expectedCount=h)}else if(a.snapshotVersion.compareTo(ue.min())>0){c.readTime=Ko(s,a.snapshotVersion.toTimestamp());let h=Fu(s,a.expectedCount);h!==null&&(c.expectedCount=h)}return c})(this.serializer,e);let r=Av(this.serializer,e);r&&(t.labels=r),this.q_(t)}Z_(e){let t={};t.database=Bu(this.serializer),t.removeTarget=e,this.q_(t)}},_l=class extends Zo{constructor(e,t,r,i,s,a){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,r,i,a),this.serializer=s}get X_(){return this.F_>0}start(){this.lastStreamToken=void 0,super.start()}K_(){this.X_&&this.ea([])}j_(e,t){return this.connection.T_("Write",e,t)}J_(e){return Ee(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,Ee(!e.writeResults||e.writeResults.length===0,55816),this.listener.ta()}onNext(e){Ee(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.M_.reset();let t=vv(e.writeResults,e.commitTime),r=_t(e.commitTime);return this.listener.na(r,t)}ra(){let e={};e.database=Bu(this.serializer),this.q_(e)}ea(e){let t={streamToken:this.lastStreamToken,writes:e.map((r=>qm(this.serializer,r)))};this.q_(t)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var yl=class{},wl=class extends yl{constructor(e,t,r,i){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=i,this.ia=!1}sa(){if(this.ia)throw new Q(B.FAILED_PRECONDITION,"The client has already been terminated.")}Go(e,t,r,i){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([s,a])=>this.connection.Go(e,Uu(t,r),i,s,a))).catch((s=>{throw s.name==="FirebaseError"?(s.code===B.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),s):new Q(B.UNKNOWN,s.toString())}))}Ho(e,t,r,i,s){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([a,c])=>this.connection.Ho(e,Uu(t,r),i,a,c,s))).catch((a=>{throw a.name==="FirebaseError"?(a.code===B.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new Q(B.UNKNOWN,a.toString())}))}terminate(){this.ia=!0,this.connection.terminate()}},Il=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.oa=0,this._a=null,this.aa=!0}ua(){this.oa===0&&(this.ca("Unknown"),this._a=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this._a=null,this.la("Backend didn't respond within 10 seconds."),this.ca("Offline"),Promise.resolve()))))}ha(e){this.state==="Online"?this.ca("Unknown"):(this.oa++,this.oa>=1&&(this.Pa(),this.la(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ca("Offline")))}set(e){this.Pa(),this.oa=0,e==="Online"&&(this.aa=!1),this.ca(e)}ca(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}la(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.aa?(Xt(t),this.aa=!1):Z("OnlineStateTracker",t)}Pa(){this._a!==null&&(this._a.cancel(),this._a=null)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var or="RemoteStore",vl=class{constructor(e,t,r,i,s){this.localStore=e,this.datastore=t,this.asyncQueue=r,this.remoteSyncer={},this.Ta=[],this.Ia=new Map,this.Ea=new Set,this.da=[],this.Aa=s,this.Aa.Oo((a=>{r.enqueueAndForget((async()=>{cr(this)&&(Z(or,"Restarting streams for network reachability change."),await(async function(u){let h=le(u);h.Ea.add(4),await vs(h),h.Ra.set("Unknown"),h.Ea.delete(4),await wa(h)})(this))}))})),this.Ra=new Il(r,i)}};async function wa(n){if(cr(n))for(let e of n.da)await e(!0)}async function vs(n){for(let e of n.da)await e(!1)}function Hm(n,e){let t=le(n);t.Ia.has(e.targetId)||(t.Ia.set(e.targetId,e),ah(t)?oh(t):ri(t).O_()&&sh(t,e))}function ih(n,e){let t=le(n),r=ri(t);t.Ia.delete(e),r.O_()&&Qm(t,e),t.Ia.size===0&&(r.O_()?r.L_():cr(t)&&t.Ra.set("Unknown"))}function sh(n,e){if(n.Va.Ue(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(ue.min())>0){let t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}ri(n).Y_(e)}function Qm(n,e){n.Va.Ue(e),ri(n).Z_(e)}function oh(n){n.Va=new Lu({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),At:e=>n.Ia.get(e)||null,ht:()=>n.datastore.serializer.databaseId}),ri(n).start(),n.Ra.ua()}function ah(n){return cr(n)&&!ri(n).x_()&&n.Ia.size>0}function cr(n){return le(n).Ea.size===0}function Jm(n){n.Va=void 0}async function jv(n){n.Ra.set("Online")}async function zv(n){n.Ia.forEach(((e,t)=>{sh(n,e)}))}async function Gv(n,e){Jm(n),ah(n)?(n.Ra.ha(e),oh(n)):n.Ra.set("Unknown")}async function $v(n,e,t){if(n.Ra.set("Online"),e instanceof Go&&e.state===2&&e.cause)try{await(async function(i,s){let a=s.cause;for(let c of s.targetIds)i.Ia.has(c)&&(await i.remoteSyncer.rejectListen(c,a),i.Ia.delete(c),i.Va.removeTarget(c))})(n,e)}catch(r){Z(or,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await ea(n,r)}else if(e instanceof Or?n.Va.Ze(e):e instanceof zo?n.Va.st(e):n.Va.tt(e),!t.isEqual(ue.min()))try{let r=await Wm(n.localStore);t.compareTo(r)>=0&&await(function(s,a){let c=s.Va.Tt(a);return c.targetChanges.forEach(((u,h)=>{if(u.resumeToken.approximateByteSize()>0){let g=s.Ia.get(h);g&&s.Ia.set(h,g.withResumeToken(u.resumeToken,a))}})),c.targetMismatches.forEach(((u,h)=>{let g=s.Ia.get(u);if(!g)return;s.Ia.set(u,g.withResumeToken(st.EMPTY_BYTE_STRING,g.snapshotVersion)),Qm(s,u);let w=new ls(g.target,u,h,g.sequenceNumber);sh(s,w)})),s.remoteSyncer.applyRemoteEvent(c)})(n,t)}catch(r){Z(or,"Failed to raise snapshot:",r),await ea(n,r)}}async function ea(n,e,t){if(!ni(e))throw e;n.Ea.add(1),await vs(n),n.Ra.set("Offline"),t||(t=()=>Wm(n.localStore)),n.asyncQueue.enqueueRetryable((async()=>{Z(or,"Retrying IndexedDB access"),await t(),n.Ea.delete(1),await wa(n)}))}function Ym(n,e){return e().catch((t=>ea(n,t,e)))}async function Ia(n){let e=le(n),t=Sn(e),r=e.Ta.length>0?e.Ta[e.Ta.length-1].batchId:Hl;for(;Kv(e);)try{let i=await Fv(e.localStore,r);if(i===null){e.Ta.length===0&&t.L_();break}r=i.batchId,Wv(e,i)}catch(i){await ea(e,i)}Xm(e)&&Zm(e)}function Kv(n){return cr(n)&&n.Ta.length<10}function Wv(n,e){n.Ta.push(e);let t=Sn(n);t.O_()&&t.X_&&t.ea(e.mutations)}function Xm(n){return cr(n)&&!Sn(n).x_()&&n.Ta.length>0}function Zm(n){Sn(n).start()}async function Hv(n){Sn(n).ra()}async function Qv(n){let e=Sn(n);for(let t of n.Ta)e.ea(t.mutations)}async function Jv(n,e,t){let r=n.Ta.shift(),i=Nu.from(r,e,t);await Ym(n,(()=>n.remoteSyncer.applySuccessfulWrite(i))),await Ia(n)}async function Yv(n,e){e&&Sn(n).X_&&await(async function(r,i){if((function(a){return Vm(a)&&a!==B.ABORTED})(i.code)){let s=r.Ta.shift();Sn(r).B_(),await Ym(r,(()=>r.remoteSyncer.rejectFailedWrite(s.batchId,i))),await Ia(r)}})(n,e),Xm(n)&&Zm(n)}async function Np(n,e){let t=le(n);t.asyncQueue.verifyOperationInProgress(),Z(or,"RemoteStore received new credentials");let r=cr(t);t.Ea.add(3),await vs(t),r&&t.Ra.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ea.delete(3),await wa(t)}async function Xv(n,e){let t=le(n);e?(t.Ea.delete(2),await wa(t)):e||(t.Ea.add(2),await vs(t),t.Ra.set("Unknown"))}function ri(n){return n.ma||(n.ma=(function(t,r,i){let s=le(t);return s.sa(),new gl(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)})(n.datastore,n.asyncQueue,{Xo:jv.bind(null,n),t_:zv.bind(null,n),r_:Gv.bind(null,n),H_:$v.bind(null,n)}),n.da.push((async e=>{e?(n.ma.B_(),ah(n)?oh(n):n.Ra.set("Unknown")):(await n.ma.stop(),Jm(n))}))),n.ma}function Sn(n){return n.fa||(n.fa=(function(t,r,i){let s=le(t);return s.sa(),new _l(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)})(n.datastore,n.asyncQueue,{Xo:()=>Promise.resolve(),t_:Hv.bind(null,n),r_:Yv.bind(null,n),ta:Qv.bind(null,n),na:Jv.bind(null,n)}),n.da.push((async e=>{e?(n.fa.B_(),await Ia(n)):(await n.fa.stop(),n.Ta.length>0&&(Z(or,`Stopping write stream with ${n.Ta.length} pending writes`),n.Ta=[]))}))),n.fa}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var El=class n{constructor(e,t,r,i,s){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=r,this.op=i,this.removalCallback=s,this.deferred=new At,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((a=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,t,r,i,s){let a=Date.now()+r,c=new n(e,t,a,i,s);return c.start(r),c}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new Q(B.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function ch(n,e){if(Xt("AsyncQueue",`${e}: ${n}`),ni(n))return new Q(B.UNAVAILABLE,`${e}: ${n}`);throw n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ta=class n{static emptySet(e){return new n(e.comparator)}constructor(e){this.comparator=e?(t,r)=>e(t,r)||oe.comparator(t.key,r.key):(t,r)=>oe.comparator(t.key,r.key),this.keyedMap=Ji(),this.sortedSet=new Be(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((t,r)=>(e(t),!1)))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;t.hasNext();){let i=t.getNext().key,s=r.getNext().key;if(!i.isEqual(s))return!1}return!0}toString(){let e=[];return this.forEach((t=>{e.push(t.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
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
 */var na=class{constructor(){this.ga=new Be(oe.comparator)}track(e){let t=e.doc.key,r=this.ga.get(t);r?e.type!==0&&r.type===3?this.ga=this.ga.insert(t,e):e.type===3&&r.type!==1?this.ga=this.ga.insert(t,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.ga=this.ga.insert(t,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.ga=this.ga.insert(t,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.ga=this.ga.remove(t):e.type===1&&r.type===2?this.ga=this.ga.insert(t,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.ga=this.ga.insert(t,{type:2,doc:e.doc}):se(63341,{Rt:e,pa:r}):this.ga=this.ga.insert(t,e)}ya(){let e=[];return this.ga.inorderTraversal(((t,r)=>{e.push(r)})),e}},Hr=class n{constructor(e,t,r,i,s,a,c,u,h){this.query=e,this.docs=t,this.oldDocs=r,this.docChanges=i,this.mutatedKeys=s,this.fromCache=a,this.syncStateChanged=c,this.excludesMetadataChanges=u,this.hasCachedResults=h}static fromInitialDocuments(e,t,r,i,s){let a=[];return t.forEach((c=>{a.push({type:0,doc:c})})),new n(e,t,ta.emptySet(t),a,r,i,!0,!1,s)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&ga(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,r=e.docChanges;if(t.length!==r.length)return!1;for(let i=0;i<t.length;i++)if(t[i].type!==r[i].type||!t[i].doc.isEqual(r[i].doc))return!1;return!0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Tl=class{constructor(){this.wa=void 0,this.Sa=[]}ba(){return this.Sa.some((e=>e.Da()))}},bl=class{constructor(){this.queries=xp(),this.onlineState="Unknown",this.Ca=new Set}terminate(){(function(t,r){let i=le(t),s=i.queries;i.queries=xp(),s.forEach(((a,c)=>{for(let u of c.Sa)u.onError(r)}))})(this,new Q(B.ABORTED,"Firestore shutting down"))}};function xp(){return new tn((n=>Tm(n)),ga)}async function uh(n,e){let t=le(n),r=3,i=e.query,s=t.queries.get(i);s?!s.ba()&&e.Da()&&(r=2):(s=new Tl,r=e.Da()?0:1);try{switch(r){case 0:s.wa=await t.onListen(i,!0);break;case 1:s.wa=await t.onListen(i,!1);break;case 2:await t.onFirstRemoteStoreListen(i)}}catch(a){let c=ch(a,`Initialization of query '${Cr(e.query)}' failed`);return void e.onError(c)}t.queries.set(i,s),s.Sa.push(e),e.va(t.onlineState),s.wa&&e.Fa(s.wa)&&hh(t)}async function lh(n,e){let t=le(n),r=e.query,i=3,s=t.queries.get(r);if(s){let a=s.Sa.indexOf(e);a>=0&&(s.Sa.splice(a,1),s.Sa.length===0?i=e.Da()?0:1:!s.ba()&&e.Da()&&(i=2))}switch(i){case 0:return t.queries.delete(r),t.onUnlisten(r,!0);case 1:return t.queries.delete(r),t.onUnlisten(r,!1);case 2:return t.onLastRemoteStoreUnlisten(r);default:return}}function Zv(n,e){let t=le(n),r=!1;for(let i of e){let s=i.query,a=t.queries.get(s);if(a){for(let c of a.Sa)c.Fa(i)&&(r=!0);a.wa=i}}r&&hh(t)}function eE(n,e,t){let r=le(n),i=r.queries.get(e);if(i)for(let s of i.Sa)s.onError(t);r.queries.delete(e)}function hh(n){n.Ca.forEach((e=>{e.next()}))}var Al,Op;(Op=Al||(Al={})).Ma="default",Op.Cache="cache";var ps=class{constructor(e,t,r){this.query=e,this.xa=t,this.Oa=!1,this.Na=null,this.onlineState="Unknown",this.options=r||{}}Fa(e){if(!this.options.includeMetadataChanges){let r=[];for(let i of e.docChanges)i.type!==3&&r.push(i);e=new Hr(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.Oa?this.Ba(e)&&(this.xa.next(e),t=!0):this.La(e,this.onlineState)&&(this.ka(e),t=!0),this.Na=e,t}onError(e){this.xa.error(e)}va(e){this.onlineState=e;let t=!1;return this.Na&&!this.Oa&&this.La(this.Na,e)&&(this.ka(this.Na),t=!0),t}La(e,t){if(!e.fromCache||!this.Da())return!0;let r=t!=="Offline";return(!this.options.qa||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Ba(e){if(e.docChanges.length>0)return!0;let t=this.Na&&this.Na.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}ka(e){e=Hr.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.Oa=!0,this.xa.next(e)}Da(){return this.options.source!==Al.Cache}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var ra=class{constructor(e){this.key=e}},ia=class{constructor(e){this.key=e}},Sl=class{constructor(e,t){this.query=e,this.Ya=t,this.Za=null,this.hasCachedResults=!1,this.current=!1,this.Xa=ye(),this.mutatedKeys=ye(),this.eu=bm(e),this.tu=new ta(this.eu)}get nu(){return this.Ya}ru(e,t){let r=t?t.iu:new na,i=t?t.tu:this.tu,s=t?t.mutatedKeys:this.mutatedKeys,a=i,c=!1,u=this.query.limitType==="F"&&i.size===this.query.limit?i.last():null,h=this.query.limitType==="L"&&i.size===this.query.limit?i.first():null;if(e.inorderTraversal(((g,w)=>{let b=i.get(g),A=_a(this.query,w)?w:null,C=!!b&&this.mutatedKeys.has(b.key),M=!!A&&(A.hasLocalMutations||this.mutatedKeys.has(A.key)&&A.hasCommittedMutations),k=!1;b&&A?b.data.isEqual(A.data)?C!==M&&(r.track({type:3,doc:A}),k=!0):this.su(b,A)||(r.track({type:2,doc:A}),k=!0,(u&&this.eu(A,u)>0||h&&this.eu(A,h)<0)&&(c=!0)):!b&&A?(r.track({type:0,doc:A}),k=!0):b&&!A&&(r.track({type:1,doc:b}),k=!0,(u||h)&&(c=!0)),k&&(A?(a=a.add(A),s=M?s.add(g):s.delete(g)):(a=a.delete(g),s=s.delete(g)))})),this.query.limit!==null)for(;a.size>this.query.limit;){let g=this.query.limitType==="F"?a.last():a.first();a=a.delete(g.key),s=s.delete(g.key),r.track({type:1,doc:g})}return{tu:a,iu:r,Cs:c,mutatedKeys:s}}su(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,r,i){let s=this.tu;this.tu=e.tu,this.mutatedKeys=e.mutatedKeys;let a=e.iu.ya();a.sort(((g,w)=>(function(A,C){let M=k=>{switch(k){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return se(20277,{Rt:k})}};return M(A)-M(C)})(g.type,w.type)||this.eu(g.doc,w.doc))),this.ou(r),i=i??!1;let c=t&&!i?this._u():[],u=this.Xa.size===0&&this.current&&!i?1:0,h=u!==this.Za;return this.Za=u,a.length!==0||h?{snapshot:new Hr(this.query,e.tu,s,a,e.mutatedKeys,u===0,h,!1,!!r&&r.resumeToken.approximateByteSize()>0),au:c}:{au:c}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({tu:this.tu,iu:new na,mutatedKeys:this.mutatedKeys,Cs:!1},!1)):{au:[]}}uu(e){return!this.Ya.has(e)&&!!this.tu.has(e)&&!this.tu.get(e).hasLocalMutations}ou(e){e&&(e.addedDocuments.forEach((t=>this.Ya=this.Ya.add(t))),e.modifiedDocuments.forEach((t=>{})),e.removedDocuments.forEach((t=>this.Ya=this.Ya.delete(t))),this.current=e.current)}_u(){if(!this.current)return[];let e=this.Xa;this.Xa=ye(),this.tu.forEach((r=>{this.uu(r.key)&&(this.Xa=this.Xa.add(r.key))}));let t=[];return e.forEach((r=>{this.Xa.has(r)||t.push(new ia(r))})),this.Xa.forEach((r=>{e.has(r)||t.push(new ra(r))})),t}cu(e){this.Ya=e.Qs,this.Xa=ye();let t=this.ru(e.documents);return this.applyChanges(t,!0)}lu(){return Hr.fromInitialDocuments(this.query,this.tu,this.mutatedKeys,this.Za===0,this.hasCachedResults)}},dh="SyncEngine",Rl=class{constructor(e,t,r){this.query=e,this.targetId=t,this.view=r}},Pl=class{constructor(e){this.key=e,this.hu=!1}},kl=class{constructor(e,t,r,i,s,a){this.localStore=e,this.remoteStore=t,this.eventManager=r,this.sharedClientState=i,this.currentUser=s,this.maxConcurrentLimboResolutions=a,this.Pu={},this.Tu=new tn((c=>Tm(c)),ga),this.Iu=new Map,this.Eu=new Set,this.du=new Be(oe.comparator),this.Au=new Map,this.Ru=new ds,this.Vu={},this.mu=new Map,this.fu=hs.cr(),this.onlineState="Unknown",this.gu=void 0}get isPrimaryClient(){return this.gu===!0}};async function tE(n,e,t=!0){let r=sg(n),i,s=r.Tu.get(e);return s?(r.sharedClientState.addLocalQueryTarget(s.targetId),i=s.view.lu()):i=await eg(r,e,t,!0),i}async function nE(n,e){let t=sg(n);await eg(t,e,!0,!1)}async function eg(n,e,t,r){let i=await Uv(n.localStore,Ut(e)),s=i.targetId,a=n.sharedClientState.addLocalQueryTarget(s,t),c;return r&&(c=await rE(n,e,s,a==="current",i.resumeToken)),n.isPrimaryClient&&t&&Hm(n.remoteStore,i),c}async function rE(n,e,t,r,i){n.pu=(w,b,A)=>(async function(M,k,q,S){let L=k.view.ru(q);L.Cs&&(L=await kp(M.localStore,k.query,!1).then((({documents:m})=>k.view.ru(m,L))));let V=S&&S.targetChanges.get(k.targetId),N=S&&S.targetMismatches.get(k.targetId)!=null,v=k.view.applyChanges(L,M.isPrimaryClient,V,N);return Lp(M,k.targetId,v.au),v.snapshot})(n,w,b,A);let s=await kp(n.localStore,e,!0),a=new Sl(e,s.Qs),c=a.ru(s.documents),u=us.createSynthesizedTargetChangeForCurrentChange(t,r&&n.onlineState!=="Offline",i),h=a.applyChanges(c,n.isPrimaryClient,u);Lp(n,t,h.au);let g=new Rl(e,t,a);return n.Tu.set(e,g),n.Iu.has(t)?n.Iu.get(t).push(e):n.Iu.set(t,[e]),h.snapshot}async function iE(n,e,t){let r=le(n),i=r.Tu.get(e),s=r.Iu.get(i.targetId);if(s.length>1)return r.Iu.set(i.targetId,s.filter((a=>!ga(a,e)))),void r.Tu.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(i.targetId),r.sharedClientState.isActiveQueryTarget(i.targetId)||await ul(r.localStore,i.targetId,!1).then((()=>{r.sharedClientState.clearQueryState(i.targetId),t&&ih(r.remoteStore,i.targetId),Cl(r,i.targetId)})).catch(ti)):(Cl(r,i.targetId),await ul(r.localStore,i.targetId,!0))}async function sE(n,e){let t=le(n),r=t.Tu.get(e),i=t.Iu.get(r.targetId);t.isPrimaryClient&&i.length===1&&(t.sharedClientState.removeLocalQueryTarget(r.targetId),ih(t.remoteStore,r.targetId))}async function oE(n,e,t){let r=fE(n);try{let i=await(function(a,c){let u=le(a),h=Ae.now(),g=c.reduce(((A,C)=>A.add(C.key)),ye()),w,b;return u.persistence.runTransaction("Locally write mutations","readwrite",(A=>{let C=nn(),M=ye();return u.Ns.getEntries(A,g).next((k=>{C=k,C.forEach(((q,S)=>{S.isValidDocument()||(M=M.add(q))}))})).next((()=>u.localDocuments.getOverlayedDocuments(A,C))).next((k=>{w=k;let q=[];for(let S of c){let L=lv(S,w.get(S.key).overlayedDocument);L!=null&&q.push(new qt(S.key,L,gm(L.value.mapValue),mt.exists(!0)))}return u.mutationQueue.addMutationBatch(A,h,q,c)})).next((k=>{b=k;let q=k.applyToLocalDocumentSet(w,M);return u.documentOverlayCache.saveOverlays(A,k.batchId,q)}))})).then((()=>({batchId:b.batchId,changes:Sm(w)})))})(r.localStore,e);r.sharedClientState.addPendingMutation(i.batchId),(function(a,c,u){let h=a.Vu[a.currentUser.toKey()];h||(h=new Be(_e)),h=h.insert(c,u),a.Vu[a.currentUser.toKey()]=h})(r,i.batchId,t),await Es(r,i.changes),await Ia(r.remoteStore)}catch(i){let s=ch(i,"Failed to persist write");t.reject(s)}}async function tg(n,e){let t=le(n);try{let r=await Lv(t.localStore,e);e.targetChanges.forEach(((i,s)=>{let a=t.Au.get(s);a&&(Ee(i.addedDocuments.size+i.modifiedDocuments.size+i.removedDocuments.size<=1,22616),i.addedDocuments.size>0?a.hu=!0:i.modifiedDocuments.size>0?Ee(a.hu,14607):i.removedDocuments.size>0&&(Ee(a.hu,42227),a.hu=!1))})),await Es(t,r,e)}catch(r){await ti(r)}}function Vp(n,e,t){let r=le(n);if(r.isPrimaryClient&&t===0||!r.isPrimaryClient&&t===1){let i=[];r.Tu.forEach(((s,a)=>{let c=a.view.va(e);c.snapshot&&i.push(c.snapshot)})),(function(a,c){let u=le(a);u.onlineState=c;let h=!1;u.queries.forEach(((g,w)=>{for(let b of w.Sa)b.va(c)&&(h=!0)})),h&&hh(u)})(r.eventManager,e),i.length&&r.Pu.H_(i),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function aE(n,e,t){let r=le(n);r.sharedClientState.updateQueryState(e,"rejected",t);let i=r.Au.get(e),s=i&&i.key;if(s){let a=new Be(oe.comparator);a=a.insert(s,yt.newNoDocument(s,ue.min()));let c=ye().add(s),u=new jo(ue.min(),new Map,new Be(_e),a,c);await tg(r,u),r.du=r.du.remove(s),r.Au.delete(e),fh(r)}else await ul(r.localStore,e,!1).then((()=>Cl(r,e,t))).catch(ti)}async function cE(n,e){let t=le(n),r=e.batch.batchId;try{let i=await Vv(t.localStore,e);rg(t,r,null),ng(t,r),t.sharedClientState.updateMutationState(r,"acknowledged"),await Es(t,i)}catch(i){await ti(i)}}async function uE(n,e,t){let r=le(n);try{let i=await(function(a,c){let u=le(a);return u.persistence.runTransaction("Reject batch","readwrite-primary",(h=>{let g;return u.mutationQueue.lookupMutationBatch(h,c).next((w=>(Ee(w!==null,37113),g=w.keys(),u.mutationQueue.removeMutationBatch(h,w)))).next((()=>u.mutationQueue.performConsistencyCheck(h))).next((()=>u.documentOverlayCache.removeOverlaysForBatchId(h,g,c))).next((()=>u.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(h,g))).next((()=>u.localDocuments.getDocuments(h,g)))}))})(r.localStore,e);rg(r,e,t),ng(r,e),r.sharedClientState.updateMutationState(e,"rejected",t),await Es(r,i)}catch(i){await ti(i)}}function ng(n,e){(n.mu.get(e)||[]).forEach((t=>{t.resolve()})),n.mu.delete(e)}function rg(n,e,t){let r=le(n),i=r.Vu[r.currentUser.toKey()];if(i){let s=i.get(e);s&&(t?s.reject(t):s.resolve(),i=i.remove(e)),r.Vu[r.currentUser.toKey()]=i}}function Cl(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(let r of n.Iu.get(e))n.Tu.delete(r),t&&n.Pu.yu(r,t);n.Iu.delete(e),n.isPrimaryClient&&n.Ru.jr(e).forEach((r=>{n.Ru.containsKey(r)||ig(n,r)}))}function ig(n,e){n.Eu.delete(e.path.canonicalString());let t=n.du.get(e);t!==null&&(ih(n.remoteStore,t),n.du=n.du.remove(e),n.Au.delete(t),fh(n))}function Lp(n,e,t){for(let r of t)r instanceof ra?(n.Ru.addReference(r.key,e),lE(n,r)):r instanceof ia?(Z(dh,"Document no longer in limbo: "+r.key),n.Ru.removeReference(r.key,e),n.Ru.containsKey(r.key)||ig(n,r.key)):se(19791,{wu:r})}function lE(n,e){let t=e.key,r=t.path.canonicalString();n.du.get(t)||n.Eu.has(r)||(Z(dh,"New document in limbo: "+t),n.Eu.add(r),fh(n))}function fh(n){for(;n.Eu.size>0&&n.du.size<n.maxConcurrentLimboResolutions;){let e=n.Eu.values().next().value;n.Eu.delete(e);let t=new oe(Ne.fromString(e)),r=n.fu.next();n.Au.set(r,new Pl(t)),n.du=n.du.insert(t,r),Hm(n.remoteStore,new ls(Ut(ma(t.path)),r,"TargetPurposeLimboResolution",Fr.ce))}}async function Es(n,e,t){let r=le(n),i=[],s=[],a=[];r.Tu.isEmpty()||(r.Tu.forEach(((c,u)=>{a.push(r.pu(u,e,t).then((h=>{if((h||t)&&r.isPrimaryClient){let g=h?!h.fromCache:t?.targetChanges.get(u.targetId)?.current;r.sharedClientState.updateQueryState(u.targetId,g?"current":"not-current")}if(h){i.push(h);let g=sl.As(u.targetId,h);s.push(g)}})))})),await Promise.all(a),r.Pu.H_(i),await(async function(u,h){let g=le(u);try{await g.persistence.runTransaction("notifyLocalViewChanges","readwrite",(w=>j.forEach(h,(b=>j.forEach(b.Es,(A=>g.persistence.referenceDelegate.addReference(w,b.targetId,A))).next((()=>j.forEach(b.ds,(A=>g.persistence.referenceDelegate.removeReference(w,b.targetId,A)))))))))}catch(w){if(!ni(w))throw w;Z(rh,"Failed to update sequence numbers: "+w)}for(let w of h){let b=w.targetId;if(!w.fromCache){let A=g.Ms.get(b),C=A.snapshotVersion,M=A.withLastLimboFreeSnapshotVersion(C);g.Ms=g.Ms.insert(b,M)}}})(r.localStore,s))}async function hE(n,e){let t=le(n);if(!t.currentUser.isEqual(e)){Z(dh,"User change. New user:",e.toKey());let r=await Km(t.localStore,e);t.currentUser=e,(function(s,a){s.mu.forEach((c=>{c.forEach((u=>{u.reject(new Q(B.CANCELLED,a))}))})),s.mu.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await Es(t,r.Ls)}}function dE(n,e){let t=le(n),r=t.Au.get(e);if(r&&r.hu)return ye().add(r.key);{let i=ye(),s=t.Iu.get(e);if(!s)return i;for(let a of s){let c=t.Tu.get(a);i=i.unionWith(c.view.nu)}return i}}function sg(n){let e=le(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=tg.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=dE.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=aE.bind(null,e),e.Pu.H_=Zv.bind(null,e.eventManager),e.Pu.yu=eE.bind(null,e.eventManager),e}function fE(n){let e=le(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=cE.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=uE.bind(null,e),e}var Qr=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=ya(e.databaseInfo.databaseId),this.sharedClientState=this.Du(e),this.persistence=this.Cu(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Fu(e,this.localStore),this.indexBackfillerScheduler=this.Mu(e,this.localStore)}Fu(e,t){return null}Mu(e,t){return null}vu(e){return Ov(this.persistence,new al,e.initialUser,this.serializer)}Cu(e){return new Qo(il.mi,this.serializer)}Du(e){return new ll}async terminate(){this.gcScheduler?.stop(),this.indexBackfillerScheduler?.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};Qr.provider={build:()=>new Qr};var Dl=class extends Qr{constructor(e){super(),this.cacheSizeBytes=e}Fu(e,t){Ee(this.persistence.referenceDelegate instanceof Jo,46915);let r=this.persistence.referenceDelegate.garbageCollector;return new $u(r,e.asyncQueue,t)}Cu(e){let t=this.cacheSizeBytes!==void 0?Tt.withCacheSize(this.cacheSizeBytes):Tt.DEFAULT;return new Qo((r=>Jo.mi(r,t)),this.serializer)}};var ms=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>Vp(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=hE.bind(null,this.syncEngine),await Xv(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new bl})()}createDatastore(e){let t=ya(e.databaseInfo.databaseId),r=(function(s){return new ml(s)})(e.databaseInfo);return(function(s,a,c,u){return new wl(s,a,c,u)})(e.authCredentials,e.appCheckCredentials,r,t)}createRemoteStore(e){return(function(r,i,s,a,c){return new vl(r,i,s,a,c)})(this.localStore,this.datastore,e.asyncQueue,(t=>Vp(this.syncEngine,t,0)),(function(){return Xo.v()?new Xo:new hl})())}createSyncEngine(e,t){return(function(i,s,a,c,u,h,g){let w=new kl(i,s,a,c,u,h);return g&&(w.gu=!0),w})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){await(async function(t){let r=le(t);Z(or,"RemoteStore shutting down."),r.Ea.add(5),await vs(r),r.Aa.shutdown(),r.Ra.set("Unknown")})(this.remoteStore),this.datastore?.terminate(),this.eventManager?.terminate()}};ms.provider={build:()=>new ms};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var gs=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Ou(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Ou(this.observer.error,e):Xt("Uncaught Error in snapshot listener:",e.toString()))}Nu(){this.muted=!0}Ou(e,t){setTimeout((()=>{this.muted||e(t)}),0)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var Nl=class{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new Q(B.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;let t=await(async function(i,s){let a=le(i),c={documents:s.map((w=>Wo(a.serializer,w)))},u=await a.Ho("BatchGetDocuments",a.serializer.databaseId,Ne.emptyPath(),c,s.length),h=new Map;u.forEach((w=>{let b=wv(a.serializer,w);h.set(b.key.toString(),b)}));let g=[];return s.forEach((w=>{let b=h.get(w.toString());Ee(!!b,55234,{key:w}),g.push(b)})),g})(this.datastore,e);return t.forEach((r=>this.recordVersion(r))),t}set(e,t){this.write(t.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,t){try{this.write(t.toMutation(e,this.preconditionForUpdate(e)))}catch(r){this.lastTransactionError=r}this.writtenDocs.add(e.toString())}delete(e){this.write(new Wr(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;let e=this.readVersions;this.mutations.forEach((t=>{e.delete(t.key.toString())})),e.forEach(((t,r)=>{let i=oe.fromPath(r);this.mutations.push(new qo(i,this.precondition(i)))})),await(async function(r,i){let s=le(r),a={writes:i.map((c=>qm(s.serializer,c)))};await s.Go("Commit",s.serializer.databaseId,Ne.emptyPath(),a)})(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let t;if(e.isFoundDocument())t=e.version;else{if(!e.isNoDocument())throw se(50498,{Gu:e.constructor.name});t=ue.min()}let r=this.readVersions.get(e.key.toString());if(r){if(!t.isEqual(r))throw new Q(B.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),t)}precondition(e){let t=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&t?t.isEqual(ue.min())?mt.exists(!1):mt.updateTime(t):mt.none()}preconditionForUpdate(e){let t=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&t){if(t.isEqual(ue.min()))throw new Q(B.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return mt.updateTime(t)}return mt.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}};/**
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
 */var xl=class{constructor(e,t,r,i,s){this.asyncQueue=e,this.datastore=t,this.options=r,this.updateFunction=i,this.deferred=s,this.zu=r.maxAttempts,this.M_=new fs(this.asyncQueue,"transaction_retry")}ju(){this.zu-=1,this.Ju()}Ju(){this.M_.p_((async()=>{let e=new Nl(this.datastore),t=this.Hu(e);t&&t.then((r=>{this.asyncQueue.enqueueAndForget((()=>e.commit().then((()=>{this.deferred.resolve(r)})).catch((i=>{this.Yu(i)}))))})).catch((r=>{this.Yu(r)}))}))}Hu(e){try{let t=this.updateFunction(e);return!Is(t)&&t.catch&&t.then?t:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(t){return this.deferred.reject(t),null}}Yu(e){this.zu>0&&this.Zu(e)?(this.zu-=1,this.asyncQueue.enqueueAndForget((()=>(this.Ju(),Promise.resolve())))):this.deferred.reject(e)}Zu(e){if(e?.name==="FirebaseError"){let t=e.code;return t==="aborted"||t==="failed-precondition"||t==="already-exists"||!Vm(t)}return!1}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Rn="FirestoreClient",Ol=class{constructor(e,t,r,i,s){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=r,this.databaseInfo=i,this.user=Ze.UNAUTHENTICATED,this.clientId=rs.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=s,this.authCredentials.start(r,(async a=>{Z(Rn,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a})),this.appCheckCredentials.start(r,(a=>(Z(Rn,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new At;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let r=ch(t,"Failed to shutdown persistence");e.reject(r)}})),e.promise}};async function su(n,e){n.asyncQueue.verifyOperationInProgress(),Z(Rn,"Initializing OfflineComponentProvider");let t=n.configuration;await e.initialize(t);let r=t.initialUser;n.setCredentialChangeListener((async i=>{r.isEqual(i)||(await Km(e.localStore,i),r=i)})),e.persistence.setDatabaseDeletedListener((()=>n.terminate())),n._offlineComponents=e}async function Mp(n,e){n.asyncQueue.verifyOperationInProgress();let t=await pE(n);Z(Rn,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener((r=>Np(e.remoteStore,r))),n.setAppCheckTokenChangeListener(((r,i)=>Np(e.remoteStore,i))),n._onlineComponents=e}async function pE(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){Z(Rn,"Using user provided OfflineComponentProvider");try{await su(n,n._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!(function(i){return i.name==="FirebaseError"?i.code===B.FAILED_PRECONDITION||i.code===B.UNIMPLEMENTED:!(typeof DOMException<"u"&&i instanceof DOMException)||i.code===22||i.code===20||i.code===11})(t))throw t;Lr("Error using user provided cache. Falling back to memory cache: "+t),await su(n,new Qr)}}else Z(Rn,"Using default OfflineComponentProvider"),await su(n,new Dl(void 0));return n._offlineComponents}async function ph(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(Z(Rn,"Using user provided OnlineComponentProvider"),await Mp(n,n._uninitializedComponentsProvider._online)):(Z(Rn,"Using default OnlineComponentProvider"),await Mp(n,new ms))),n._onlineComponents}function mE(n){return ph(n).then((e=>e.syncEngine))}function gE(n){return ph(n).then((e=>e.datastore))}async function sa(n){let e=await ph(n),t=e.eventManager;return t.onListen=tE.bind(null,e.syncEngine),t.onUnlisten=iE.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=nE.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=sE.bind(null,e.syncEngine),t}function _E(n,e,t={}){let r=new At;return n.asyncQueue.enqueueAndForget((async()=>(function(s,a,c,u,h){let g=new gs({next:b=>{g.Nu(),a.enqueueAndForget((()=>lh(s,w)));let A=b.docs.has(c);!A&&b.fromCache?h.reject(new Q(B.UNAVAILABLE,"Failed to get document because the client is offline.")):A&&b.fromCache&&u&&u.source==="server"?h.reject(new Q(B.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):h.resolve(b)},error:b=>h.reject(b)}),w=new ps(ma(c.path),g,{includeMetadataChanges:!0,qa:!0});return uh(s,w)})(await sa(n),n.asyncQueue,e,t,r))),r.promise}function yE(n,e,t={}){let r=new At;return n.asyncQueue.enqueueAndForget((async()=>(function(s,a,c,u,h){let g=new gs({next:b=>{g.Nu(),a.enqueueAndForget((()=>lh(s,w))),b.fromCache&&u.source==="server"?h.reject(new Q(B.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):h.resolve(b)},error:b=>h.reject(b)}),w=new ps(c,g,{includeMetadataChanges:!0,qa:!0});return uh(s,w)})(await sa(n),n.asyncQueue,e,t,r))),r.promise}/**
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
 */function og(n){let e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fp=new Map;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ag="firestore.googleapis.com",Up=!0,oa=class{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new Q(B.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=ag,this.ssl=Up}else this.host=e.host,this.ssl=e.ssl??Up;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=$m;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<Dv)throw new Q(B.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}PI("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=og(e.experimentalLongPollingOptions??{}),(function(r){if(r.timeoutSeconds!==void 0){if(isNaN(r.timeoutSeconds))throw new Q(B.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (must not be NaN)`);if(r.timeoutSeconds<5)throw new Q(B.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (minimum allowed value is 5)`);if(r.timeoutSeconds>30)throw new Q(B.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(r,i){return r.timeoutSeconds===i.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}},Jr=class{constructor(e,t,r,i){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new oa({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new Q(B.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new Q(B.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new oa(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(r){if(!r)return new ou;switch(r.type){case"firstParty":return new lu(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new Q(B.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){let r=Fp.get(t);r&&(Z("ComponentProvider","Removing Datastore"),Fp.delete(t),r.terminate())})(this),Promise.resolve()}};function wE(n,e,t,r={}){n=St(n,Jr);let i=qn(e),s=n._getSettings(),a={...s,emulatorOptions:n._getEmulatorOptions()},c=`${e}:${t}`;i&&(Za(`https://${c}`),ec("Firestore",!0)),s.host!==ag&&s.host!==c&&Lr("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");let u={...s,host:c,ssl:i,emulatorOptions:r};if(!Vt(u,a)&&(n._setSettings(u),r.mockUserToken)){let h,g;if(typeof r.mockUserToken=="string")h=r.mockUserToken,g=Ze.MOCK_USER;else{h=zd(r.mockUserToken,n._app?.options.projectId);let w=r.mockUserToken.sub||r.mockUserToken.user_id;if(!w)throw new Q(B.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");g=new Ze(w)}n._authCredentials=new au(new xo(h,g))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ar=class n{constructor(e,t,r){this.converter=t,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new n(this.firestore,e,this._query)}},Je=class n{constructor(e,t,r){this.converter=t,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new wn(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new n(this.firestore,e,this._key)}toJSON(){return{type:n._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,r){if(ws(t,n._jsonSchema))return new n(e,r||null,new oe(Ne.fromString(t.referencePath)))}};Je._jsonSchemaVersion="firestore/documentReference/1.0",Je._jsonSchema={type:He("string",Je._jsonSchemaVersion),referencePath:He("string")};var wn=class n extends ar{constructor(e,t,r){super(e,t,ma(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new Je(this.firestore,null,new oe(e))}withConverter(e){return new n(this.firestore,e,this._path)}};function Rt(n,e,...t){if(n=Ge(n),Kp("collection","path",e),n instanceof Jr){let r=Ne.fromString(e,...t);return ip(r),new wn(n,null,r)}{if(!(n instanceof Je||n instanceof wn))throw new Q(B.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(Ne.fromString(e,...t));return ip(r),new wn(n.firestore,null,r)}}function rn(n,e,...t){if(n=Ge(n),arguments.length===1&&(e=rs.newId()),Kp("doc","path",e),n instanceof Jr){let r=Ne.fromString(e,...t);return rp(r),new Je(n,null,new oe(r))}{if(!(n instanceof Je||n instanceof wn))throw new Q(B.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(Ne.fromString(e,...t));return rp(r),new Je(n.firestore,n instanceof wn?n.converter:null,new oe(r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Bp="AsyncQueue",aa=class{constructor(e=Promise.resolve()){this.Xu=[],this.ec=!1,this.tc=[],this.nc=null,this.rc=!1,this.sc=!1,this.oc=[],this.M_=new fs(this,"async_queue_retry"),this._c=()=>{let r=iu();r&&Z(Bp,"Visibility state changed to "+r.visibilityState),this.M_.w_()},this.ac=e;let t=iu();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this._c)}get isShuttingDown(){return this.ec}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.uc(),this.cc(e)}enterRestrictedMode(e){if(!this.ec){this.ec=!0,this.sc=e||!1;let t=iu();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this._c)}}enqueue(e){if(this.uc(),this.ec)return new Promise((()=>{}));let t=new At;return this.cc((()=>this.ec&&this.sc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise))).then((()=>t.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Xu.push(e),this.lc())))}async lc(){if(this.Xu.length!==0){try{await this.Xu[0](),this.Xu.shift(),this.M_.reset()}catch(e){if(!ni(e))throw e;Z(Bp,"Operation failed with retryable error: "+e)}this.Xu.length>0&&this.M_.p_((()=>this.lc()))}}cc(e){let t=this.ac.then((()=>(this.rc=!0,e().catch((r=>{throw this.nc=r,this.rc=!1,Xt("INTERNAL UNHANDLED ERROR: ",qp(r)),r})).then((r=>(this.rc=!1,r))))));return this.ac=t,t}enqueueAfterDelay(e,t,r){this.uc(),this.oc.indexOf(e)>-1&&(t=0);let i=El.createAndSchedule(this,e,t,r,(s=>this.hc(s)));return this.tc.push(i),i}uc(){this.nc&&se(47125,{Pc:qp(this.nc)})}verifyOperationInProgress(){}async Tc(){let e;do e=this.ac,await e;while(e!==this.ac)}Ic(e){for(let t of this.tc)if(t.timerId===e)return!0;return!1}Ec(e){return this.Tc().then((()=>{this.tc.sort(((t,r)=>t.targetTimeMs-r.targetTimeMs));for(let t of this.tc)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Tc()}))}dc(e){this.oc.push(e)}hc(e){let t=this.tc.indexOf(e);this.tc.splice(t,1)}};function qp(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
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
 */function jp(n){return(function(t,r){if(typeof t!="object"||t===null)return!1;let i=t;for(let s of r)if(s in i&&typeof i[s]=="function")return!0;return!1})(n,["next","error","complete"])}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jt=class extends Jr{constructor(e,t,r,i){super(e,t,r,i),this.type="firestore",this._queue=new aa,this._persistenceKey=i?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new aa(e),this._firestoreClient=void 0,await e}}};function cg(n,e){let t=typeof n=="object"?n:_c(),r=typeof n=="string"?n:e||Fo,i=Xs(t,"firestore").getImmediate({identifier:r});if(!i._initialized){let s=qd("firestore");s&&wE(i,...s)}return i}function Ts(n){if(n._terminated)throw new Q(B.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||IE(n),n._firestoreClient}function IE(n){let e=n._freezeSettings(),t=(function(i,s,a,c){return new mu(i,s,a,c.host,c.ssl,c.experimentalForceLongPolling,c.experimentalAutoDetectLongPolling,og(c.experimentalLongPollingOptions),c.useFetchStreams,c.isUsingEmulator)})(n._databaseId,n._app?.options.appId||"",n._persistenceKey,e);n._componentsProvider||e.localCache?._offlineComponentProvider&&e.localCache?._onlineComponentProvider&&(n._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),n._firestoreClient=new Ol(n._authCredentials,n._appCheckCredentials,n._queue,t,n._componentsProvider&&(function(i){let s=i?._online.build();return{_offline:i?._offline.build(s),_online:s}})(n._componentsProvider))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var Yt=class n{constructor(e){this._byteString=e}static fromBase64String(e){try{return new n(st.fromBase64String(e))}catch(t){throw new Q(B.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new n(st.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:n._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(ws(e,n._jsonSchema))return n.fromBase64String(e.bytes)}};Yt._jsonSchemaVersion="firestore/bytes/1.0",Yt._jsonSchema={type:He("string",Yt._jsonSchemaVersion),bytes:He("string")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yr=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new Q(B.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new gt(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Pn=class{constructor(e){this._methodName=e}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var In=class n{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new Q(B.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new Q(B.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return _e(this._lat,e._lat)||_e(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:n._jsonSchemaVersion}}static fromJSON(e){if(ws(e,n._jsonSchema))return new n(e.latitude,e.longitude)}};In._jsonSchemaVersion="firestore/geoPoint/1.0",In._jsonSchema={type:He("string",In._jsonSchemaVersion),latitude:He("number"),longitude:He("number")};/**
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
 */var vn=class n{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(r,i){if(r.length!==i.length)return!1;for(let s=0;s<r.length;++s)if(r[s]!==i[s])return!1;return!0})(this._values,e._values)}toJSON(){return{type:n._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(ws(e,n._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((t=>typeof t=="number")))return new n(e.vectorValues);throw new Q(B.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};vn._jsonSchemaVersion="firestore/vectorValue/1.0",vn._jsonSchema={type:He("string",vn._jsonSchemaVersion),vectorValues:He("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vE=/^__.*__$/,Vl=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return this.fieldMask!==null?new qt(e,this.data,this.fieldMask,t,this.fieldTransforms):new sr(e,this.data,t,this.fieldTransforms)}},ca=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return new qt(e,this.data,this.fieldMask,t,this.fieldTransforms)}};function ug(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw se(40011,{Ac:n})}}var ua=class n{constructor(e,t,r,i,s,a){this.settings=e,this.databaseId=t,this.serializer=r,this.ignoreUndefinedProperties=i,s===void 0&&this.Rc(),this.fieldTransforms=s||[],this.fieldMask=a||[]}get path(){return this.settings.path}get Ac(){return this.settings.Ac}Vc(e){return new n({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}mc(e){let t=this.path?.child(e),r=this.Vc({path:t,fc:!1});return r.gc(e),r}yc(e){let t=this.path?.child(e),r=this.Vc({path:t,fc:!1});return r.Rc(),r}wc(e){return this.Vc({path:void 0,fc:!0})}Sc(e){return la(e,this.settings.methodName,this.settings.bc||!1,this.path,this.settings.Dc)}contains(e){return this.fieldMask.find((t=>e.isPrefixOf(t)))!==void 0||this.fieldTransforms.find((t=>e.isPrefixOf(t.field)))!==void 0}Rc(){if(this.path)for(let e=0;e<this.path.length;e++)this.gc(this.path.get(e))}gc(e){if(e.length===0)throw this.Sc("Document fields must not be empty");if(ug(this.Ac)&&vE.test(e))throw this.Sc('Document fields cannot begin and end with "__"')}},Ll=class{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||ya(e)}Cc(e,t,r,i=!1){return new ua({Ac:e,methodName:t,Dc:r,path:gt.emptyPath(),fc:!1,bc:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function mh(n){let e=n._freezeSettings(),t=ya(n._databaseId);return new Ll(n._databaseId,!!e.ignoreUndefinedProperties,t)}function lg(n,e,t,r,i,s={}){let a=n.Cc(s.merge||s.mergeFields?2:0,e,t,i);gh("Data must be an object, but it was:",a,r);let c=dg(r,a),u,h;if(s.merge)u=new bt(a.fieldMask),h=a.fieldTransforms;else if(s.mergeFields){let g=[];for(let w of s.mergeFields){let b=Bl(e,w,t);if(!a.contains(b))throw new Q(B.INVALID_ARGUMENT,`Field '${b}' is specified in your field mask but missing from your input data.`);pg(g,b)||g.push(b)}u=new bt(g),h=a.fieldTransforms.filter((w=>u.covers(w.field)))}else u=null,h=a.fieldTransforms;return new Vl(new lt(c),u,h)}var _s=class n extends Pn{_toFieldTransform(e){if(e.Ac!==2)throw e.Ac===1?e.Sc(`${this._methodName}() can only appear at the top level of your update data`):e.Sc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof n}};function hg(n,e,t){return new ua({Ac:3,Dc:e.settings.Dc,methodName:n._methodName,fc:t},e.databaseId,e.serializer,e.ignoreUndefinedProperties)}var Ml=class n extends Pn{_toFieldTransform(e){return new cs(e.path,new ir)}isEqual(e){return e instanceof n}},Fl=class n extends Pn{constructor(e,t){super(e),this.vc=t}_toFieldTransform(e){let t=hg(this,e,!0),r=this.vc.map((s=>ur(s,t))),i=new bn(r);return new cs(e.path,i)}isEqual(e){return e instanceof n&&Vt(this.vc,e.vc)}},Ul=class n extends Pn{constructor(e,t){super(e),this.vc=t}_toFieldTransform(e){let t=hg(this,e,!0),r=this.vc.map((s=>ur(s,t))),i=new An(r);return new cs(e.path,i)}isEqual(e){return e instanceof n&&Vt(this.vc,e.vc)}};function EE(n,e,t,r){let i=n.Cc(1,e,t);gh("Data must be an object, but it was:",i,r);let s=[],a=lt.empty();kn(r,((u,h)=>{let g=_h(e,u,t);h=Ge(h);let w=i.yc(g);if(h instanceof _s)s.push(g);else{let b=ur(h,w);b!=null&&(s.push(g),a.set(g,b))}}));let c=new bt(s);return new ca(a,c,i.fieldTransforms)}function TE(n,e,t,r,i,s){let a=n.Cc(1,e,t),c=[Bl(e,r,t)],u=[i];if(s.length%2!=0)throw new Q(B.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let b=0;b<s.length;b+=2)c.push(Bl(e,s[b])),u.push(s[b+1]);let h=[],g=lt.empty();for(let b=c.length-1;b>=0;--b)if(!pg(h,c[b])){let A=c[b],C=u[b];C=Ge(C);let M=a.yc(A);if(C instanceof _s)h.push(A);else{let k=ur(C,M);k!=null&&(h.push(A),g.set(A,k))}}let w=new bt(h);return new ca(g,w,a.fieldTransforms)}function bE(n,e,t,r=!1){return ur(t,n.Cc(r?4:3,e))}function ur(n,e){if(fg(n=Ge(n)))return gh("Unsupported field value:",e,n),dg(n,e);if(n instanceof Pn)return(function(r,i){if(!ug(i.Ac))throw i.Sc(`${r._methodName}() can only be used with update() and set()`);if(!i.path)throw i.Sc(`${r._methodName}() is not currently supported inside arrays`);let s=r._toFieldTransform(i);s&&i.fieldTransforms.push(s)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.fc&&e.Ac!==4)throw e.Sc("Nested arrays are not supported");return(function(r,i){let s=[],a=0;for(let c of r){let u=ur(c,i.wc(a));u==null&&(u={nullValue:"NULL_VALUE"}),s.push(u),a++}return{arrayValue:{values:s}}})(n,e)}return(function(r,i){if((r=Ge(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return sv(i.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){let s=Ae.fromDate(r);return{timestampValue:Ko(i.serializer,s)}}if(r instanceof Ae){let s=new Ae(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:Ko(i.serializer,s)}}if(r instanceof In)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof Yt)return{bytesValue:Mm(i.serializer,r._byteString)};if(r instanceof Je){let s=i.databaseId,a=r.firestore._databaseId;if(!a.isEqual(s))throw i.Sc(`Document reference is for database ${a.projectId}/${a.database} but should be for database ${s.projectId}/${s.database}`);return{referenceValue:nh(r.firestore._databaseId||i.databaseId,r._key.path)}}if(r instanceof vn)return(function(a,c){return{mapValue:{fields:{[Jl]:{stringValue:Yl},[Ur]:{arrayValue:{values:a.toArray().map((h=>{if(typeof h!="number")throw c.Sc("VectorValues must only contain numeric values.");return th(c.serializer,h)}))}}}}}})(r,i);throw i.Sc(`Unsupported field value: ${fa(r)}`)})(n,e)}function dg(n,e){let t={};return cm(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):kn(n,((r,i)=>{let s=ur(i,e.mc(r));s!=null&&(t[r]=s)})),{mapValue:{fields:t}}}function fg(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof Ae||n instanceof In||n instanceof Yt||n instanceof Je||n instanceof Pn||n instanceof vn)}function gh(n,e,t){if(!fg(t)||!Wp(t)){let r=fa(t);throw r==="an object"?e.Sc(n+" a custom object"):e.Sc(n+" "+r)}}function Bl(n,e,t){if((e=Ge(e))instanceof Yr)return e._internalPath;if(typeof e=="string")return _h(n,e);throw la("Field path arguments must be of type string or ",n,!1,void 0,t)}var AE=new RegExp("[~\\*/\\[\\]]");function _h(n,e,t){if(e.search(AE)>=0)throw la(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new Yr(...e.split("."))._internalPath}catch{throw la(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function la(n,e,t,r,i){let s=r&&!r.isEmpty(),a=i!==void 0,c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let u="";return(s||a)&&(u+=" (found",s&&(u+=` in field ${r}`),a&&(u+=` in document ${i}`),u+=")"),new Q(B.INVALID_ARGUMENT,c+n+u)}function pg(n,e){return n.some((t=>t.isEqual(e)))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xr=class{constructor(e,t,r,i,s){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=i,this._converter=s}get id(){return this._key.path.lastSegment()}get ref(){return new Je(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new ql(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){let t=this._document.data.field(yh("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},ql=class extends Xr{data(){return super.data()}};function yh(n,e){return typeof e=="string"?_h(n,e):e instanceof Yr?e._internalPath:e._delegate._internalPath}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function SE(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new Q(B.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var ys=class{},jl=class extends ys{};function lr(n,e,...t){let r=[];e instanceof ys&&r.push(e),r=r.concat(t),(function(s){let a=s.filter((u=>u instanceof zl)).length,c=s.filter((u=>u instanceof ha)).length;if(a>1||a>0&&c>0)throw new Q(B.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(r);for(let i of r)n=i._apply(n);return n}var ha=class n extends jl{constructor(e,t,r){super(),this._field=e,this._op=t,this._value=r,this.type="where"}static _create(e,t,r){return new n(e,t,r)}_apply(e){let t=this._parse(e);return mg(e._query,t),new ar(e.firestore,e.converter,Pu(e._query,t))}_parse(e){let t=mh(e.firestore);return(function(s,a,c,u,h,g,w){let b;if(h.isKeyField()){if(g==="array-contains"||g==="array-contains-any")throw new Q(B.INVALID_ARGUMENT,`Invalid Query. You can't perform '${g}' queries on documentId().`);if(g==="in"||g==="not-in"){Gp(w,g);let C=[];for(let M of w)C.push(zp(u,s,M));b={arrayValue:{values:C}}}else b=zp(u,s,w)}else g!=="in"&&g!=="not-in"&&g!=="array-contains-any"||Gp(w,g),b=bE(c,a,w,g==="in"||g==="not-in");return We.create(h,g,b)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}};function hr(n,e,t){let r=e,i=yh("where",n);return ha._create(i,r,t)}var zl=class n extends ys{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new n(e,t)}_parse(e){let t=this._queryConstraints.map((r=>r._parse(e))).filter((r=>r.getFilters().length>0));return t.length===1?t[0]:kt.create(t,this._getOperator())}_apply(e){let t=this._parse(e);return t.getFilters().length===0?e:((function(i,s){let a=i,c=s.getFlattenedFilters();for(let u of c)mg(a,u),a=Pu(a,u)})(e._query,t),new ar(e.firestore,e.converter,Pu(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}};function zp(n,e,t){if(typeof(t=Ge(t))=="string"){if(t==="")throw new Q(B.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!Em(e)&&t.indexOf("/")!==-1)throw new Q(B.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);let r=e.path.child(Ne.fromString(t));if(!oe.isDocumentKey(r))throw new Q(B.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return hp(n,new oe(r))}if(t instanceof Je)return hp(n,t._key);throw new Q(B.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${fa(t)}.`)}function Gp(n,e){if(!Array.isArray(n)||n.length===0)throw new Q(B.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function mg(n,e){let t=(function(i,s){for(let a of i)for(let c of a.getFlattenedFilters())if(s.indexOf(c.op)>=0)return c.op;return null})(n.filters,(function(i){switch(i){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new Q(B.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new Q(B.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}var da=class{convertValue(e,t="none"){switch(Tn(e)){case 0:return null;case 1:return e.booleanValue;case 2:return Le(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(en(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw se(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let r={};return kn(e,((i,s)=>{r[i]=this.convertValue(s,t)})),r}convertVectorValue(e){let t=e.fields?.[Ur].arrayValue?.values?.map((r=>Le(r.doubleValue)));return new vn(t)}convertGeoPoint(e){return new In(Le(e.latitude),Le(e.longitude))}convertArray(e,t){return(e.values||[]).map((r=>this.convertValue(r,t)))}convertServerTimestamp(e,t){switch(t){case"previous":let r=pa(e);return r==null?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp(os(e));default:return null}}convertTimestamp(e){let t=Zt(e);return new Ae(t.seconds,t.nanos)}convertDocumentKey(e,t){let r=Ne.fromString(e);Ee(Gm(r),9688,{name:e});let i=new Uo(r.get(1),r.get(3)),s=new oe(r.popFirst(5));return i.isEqual(t)||Xt(`Document ${s} contains a document reference within a different database (${i.projectId}/${i.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),s}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gg(n,e,t){let r;return r=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,r}var Gl=class extends da{constructor(e){super(),this.firestore=e}convertBytes(e){return new Yt(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new Je(this.firestore,null,t)}};/**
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
 */var yn=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},En=class n extends Xr{constructor(e,t,r,i,s,a){super(e,t,r,i,a),this._firestore=e,this._firestoreImpl=e,this.metadata=s}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new Vr(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let r=this._document.data.field(yh("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new Q(B.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,t={};return t.type=n._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};En._jsonSchemaVersion="firestore/documentSnapshot/1.0",En._jsonSchema={type:He("string",En._jsonSchemaVersion),bundleSource:He("string","DocumentSnapshot"),bundleName:He("string"),bundle:He("string")};var Vr=class extends En{data(e={}){return super.data(e)}},er=class n{constructor(e,t,r,i){this._firestore=e,this._userDataWriter=t,this._snapshot=i,this.metadata=new yn(i.hasPendingWrites,i.fromCache),this.query=r}get docs(){let e=[];return this.forEach((t=>e.push(t))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach((r=>{e.call(t,new Vr(this._firestore,this._userDataWriter,r.key,r,new yn(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new Q(B.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(i,s){if(i._snapshot.oldDocs.isEmpty()){let a=0;return i._snapshot.docChanges.map((c=>{let u=new Vr(i._firestore,i._userDataWriter,c.doc.key,c.doc,new yn(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter);return c.doc,{type:"added",doc:u,oldIndex:-1,newIndex:a++}}))}{let a=i._snapshot.oldDocs;return i._snapshot.docChanges.filter((c=>s||c.type!==3)).map((c=>{let u=new Vr(i._firestore,i._userDataWriter,c.doc.key,c.doc,new yn(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter),h=-1,g=-1;return c.type!==0&&(h=a.indexOf(c.doc.key),a=a.delete(c.doc.key)),c.type!==1&&(a=a.add(c.doc),g=a.indexOf(c.doc.key)),{type:RE(c.type),doc:u,oldIndex:h,newIndex:g}}))}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new Q(B.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=n._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=rs.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let t=[],r=[],i=[];return this.docs.forEach((s=>{s._document!==null&&(t.push(s._document),r.push(this._userDataWriter.convertObjectMap(s._document.data.value.mapValue.fields,"previous")),i.push(s.ref.path))})),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function RE(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return se(61501,{type:n})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */er._jsonSchemaVersion="firestore/querySnapshot/1.0",er._jsonSchema={type:He("string",er._jsonSchemaVersion),bundleSource:He("string","QuerySnapshot"),bundleName:He("string"),bundle:He("string")};var Zr=class extends da{constructor(e){super(),this.firestore=e}convertBytes(e){return new Yt(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new Je(this.firestore,null,t)}};function ot(n){n=St(n,Je);let e=St(n.firestore,jt);return _E(Ts(e),n._key,{source:"server"}).then((t=>wg(e,n,t)))}function zt(n){n=St(n,ar);let e=St(n.firestore,jt),t=Ts(e),r=new Zr(e);return yE(t,n._query,{source:"server"}).then((i=>new er(e,r,n,i)))}function _g(n,e,t){n=St(n,Je);let r=St(n.firestore,jt),i=gg(n.converter,e,t);return yg(r,[lg(mh(r),"setDoc",n._key,i,n.converter!==null,t).toMutation(n._key,mt.none())])}function wh(n){return yg(St(n.firestore,jt),[new Wr(n._key,mt.none())])}function Ct(n,...e){n=Ge(n);let t={includeMetadataChanges:!1,source:"default"},r=0;typeof e[r]!="object"||jp(e[r])||(t=e[r++]);let i={includeMetadataChanges:t.includeMetadataChanges,source:t.source};if(jp(e[r])){let u=e[r];e[r]=u.next?.bind(u),e[r+1]=u.error?.bind(u),e[r+2]=u.complete?.bind(u)}let s,a,c;if(n instanceof Je)a=St(n.firestore,jt),c=ma(n._key.path),s={next:u=>{e[r]&&e[r](wg(a,n,u))},error:e[r+1],complete:e[r+2]};else{let u=St(n,ar);a=St(u.firestore,jt),c=u._query;let h=new Zr(a);s={next:g=>{e[r]&&e[r](new er(a,h,u,g))},error:e[r+1],complete:e[r+2]},SE(n._query)}return(function(h,g,w,b){let A=new gs(b),C=new ps(g,A,w);return h.asyncQueue.enqueueAndForget((async()=>uh(await sa(h),C))),()=>{A.Nu(),h.asyncQueue.enqueueAndForget((async()=>lh(await sa(h),C)))}})(Ts(a),c,i,s)}function yg(n,e){return(function(r,i){let s=new At;return r.asyncQueue.enqueueAndForget((async()=>oE(await mE(r),i,s))),s.promise})(Ts(n),e)}function wg(n,e,t){let r=t.docs.get(e._key),i=new Zr(n);return new En(n,i,e._key,r,new yn(t.hasPendingWrites,t.fromCache),e.converter)}/**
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
 */var PE={maxAttempts:5};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Yi(n,e){if((n=Ge(n)).firestore!==e)throw new Q(B.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $l=class{constructor(e,t){this._firestore=e,this._transaction=t,this._dataReader=mh(e)}get(e){let t=Yi(e,this._firestore),r=new Gl(this._firestore);return this._transaction.lookup([t._key]).then((i=>{if(!i||i.length!==1)return se(24041);let s=i[0];if(s.isFoundDocument())return new Xr(this._firestore,r,s.key,s,t.converter);if(s.isNoDocument())return new Xr(this._firestore,r,t._key,null,t.converter);throw se(18433,{doc:s})}))}set(e,t,r){let i=Yi(e,this._firestore),s=gg(i.converter,t,r),a=lg(this._dataReader,"Transaction.set",i._key,s,i.converter!==null,r);return this._transaction.set(i._key,a),this}update(e,t,r,...i){let s=Yi(e,this._firestore),a;return a=typeof(t=Ge(t))=="string"||t instanceof Yr?TE(this._dataReader,"Transaction.update",s._key,t,r,i):EE(this._dataReader,"Transaction.update",s._key,t),this._transaction.update(s._key,a),this}delete(e){let t=Yi(e,this._firestore);return this._transaction.delete(t._key),this}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Kl=class extends $l{constructor(e,t){super(e,t),this._firestore=e}get(e){let t=Yi(e,this._firestore),r=new Zr(this._firestore);return super.get(e).then((i=>new En(this._firestore,r,t._key,i._document,new yn(!1,!1),t.converter)))}};function Se(n,e,t){n=St(n,jt);let r={...PE,...t};return(function(s){if(s.maxAttempts<1)throw new Q(B.INVALID_ARGUMENT,"Max attempts must be at least 1")})(r),(function(s,a,c){let u=new At;return s.asyncQueue.enqueueAndForget((async()=>{let h=await gE(s);new xl(s.asyncQueue,h,c,a,u).ju()})),u.promise})(Ts(n),(i=>e(new Kl(n,i))),r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ig(){return new _s("deleteField")}function Gt(){return new Ml("serverTimestamp")}function Ih(...n){return new Fl("arrayUnion",n)}function va(...n){return new Ul("arrayRemove",n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */(function(e,t=!0){(function(i){ei=i})(Er),mn(new vt("firestore",((r,{instanceIdentifier:i,options:s})=>{let a=r.getProvider("app").getImmediate(),c=new jt(new cu(r.getProvider("auth-internal")),new hu(a,r.getProvider("app-check-internal")),(function(h,g){if(!Object.prototype.hasOwnProperty.apply(h.options,["projectId"]))throw new Q(B.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Uo(h.options.projectId,g)})(a,i),a);return s={useFetchStreams:t,...s},c._setSettings(s),c}),"PUBLIC").setMultipleInstances(!0)),Pt(ep,tp,e),Pt(ep,tp,"esm2020")})();var vg=gc({projectId:"trnasfer-2982c",authDomain:"trnasfer-2982c.firebaseapp.com",apiKey:"AIzaSyB8Yla5zv0r2i8pVqVVPB7W78feo69i99c",appId:"1:285593725279:web:a89cd45fadb20817416eea"},"transfer-academy"),me=cg(vg),bs=Kc(vg,{persistence:Qc}),Dn=["\uBD80\uD3C9","\uAC15\uB0A8","\uC2E0\uCD0C","\uB178\uC6D0","\uC678\uBD80\uC0DD"],Te=(n,e,t)=>rn(me,"academy",n,e,t),Fe=()=>new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Seoul"}).format(new Date),Cn=n=>new Date((n?.toMillis()??Date.now())+324e5).toISOString().slice(0,19);function G(n,e){if(!n)throw Error(e)}var tt=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),e=>e.toString(16).padStart(2,"0")).join("");async function ht(n){let e=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(n));return Array.from(new Uint8Array(e),t=>t.toString(16).padStart(2,"0")).join("")}var Dt=n=>String(n||"").normalize("NFC").replace(/\s+/g,"").toLowerCase(),As=n=>/^\d{4}$/.test(n||"");function vh(n){let e=r=>As(r.tail)?"n:"+Dt(r.name)+":"+r.tail:null,t=new Map;for(let r of n){let i=e(r);i&&t.set(i,(t.get(i)||0)+1)}return n.map(r=>{let i=e(r);return i&&t.get(i)===1?i:r.pin})}function Ss(n,e,t){let r=t?e:n;return new Map(vh(r).map((i,s)=>[r[s].id,i]))}var ii=n=>"kiosk|"+n,sn=(n,e)=>ht(n.link?[n.link,n.date,n.code,e].join(":"):n.room+":"+e),we=null,qe=new Map,Ta=n=>(n.events.find(e=>e.category==="\uC218\uAC15\uBC18")?.day||n.created||"").slice(0,10),on=(n,e)=>[...qe.values()].filter(t=>t.branch===n&&t.status==="\uB4F1\uB85D"&&(e===void 0||t.classroom===e)),Ea=[];function ze(n){return G(Dn.includes(n)&&(we?.branch===n||we?.branch==="\uBCF8\uBD80"),"\uB2F4\uB2F9 \uBD84\uC6D0\uC744 \uD655\uC778\uD558\uC138\uC694."),n}function Nn(n){let e=qe.get(n);return G(e,"\uD559\uC0DD \uBA85\uB2E8\uC744 \uB2E4\uC2DC \uD655\uC778\uD574 \uC8FC\uC138\uC694."),ze(e.branch),e}function ke(n,e,t){n.events.unshift({category:e,note:t,actor:we.login,day:Cn(),branch:n.branch})}function kE(){window.dispatchEvent(new Event("academy-changed"))}function dr(n){if(n.code==="permission-denied")sessionStorage.setItem("academy-issue","\uC811\uADFC \uAD8C\uD55C\uC774 \uBCC0\uACBD\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uB85C\uADF8\uC778\uD574 \uC8FC\uC138\uC694."),Rs().then(()=>location.replace("./"));else{let e=document.querySelector("#notice,#feedback");e&&(e.textContent="\uB3D9\uAE30\uD654\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694. "+n.message)}}async function CE(n){await Se(me,async e=>{let t=(await e.get(n)).data();if(!t?.pending)return;let r=n.parent.parent.id,i=Te(r,"students",t.id),s=(await e.get(i)).data(),a=(await e.get(Te(r,"lessons",t.lesson))).data();G(s&&s.classroom===t.classroom&&a.room===t.room,"\uBC18 \uBCC0\uACBD \uC804 \uC81C\uCD9C \uB0B4\uC5ED\uC744 \uD655\uC778\uD558\uC138\uC694.");let c=t.date,u=s.attendance.find(g=>g.date===c&&g.lesson===t.classroom&&g.branch===r);if(!u||u.state==="\uACB0\uC11D"&&!t.answers.length){let g={date:c,lesson:t.classroom,branch:r,state:"\uCD9C\uC11D",arrived:Cn(t.arrived)};u?(delete u.auto,delete u.reason,Object.assign(u,g)):s.attendance.unshift(g),ke(s,"\uCD9C\uC11D",c+" "+t.classroom+(a.link?" \xB7 \uAD50\uC2E4 \uC778\uC99D":" \xB7 \uAC1C\uC778 \uC785\uC2E4\uBC88\uD638")+(u?" \xB7 \uACB0\uC11D\uC5D0\uC11C \uBCC0\uACBD":""))}let h={pending:!1,answers:[]};if(t.answers.length){let g=a.bank&&JSON.parse(a.bank),w=mf(t.questions,t.answers,g?{groups:g}:{key:a.key}),b=w.map(k=>k.word),A=Math.round(100*(t.questions.length-b.length)/t.questions.length);t.scores.push(A),g&&A<t.cutoff&&(h.questions=Tr(g,t.questions));let C=!!g||A>=t.cutoff;h.review=w.map(k=>({word:k.word,chosen:k.chosen,answer:C?k.answer:null}));let M=Object.fromEntries(w.filter(k=>k.answer).map(k=>[k.word,k.answer]));s.grades.unshift({kind:"\uB370\uC77C\uB9AC",subject:"\uC5B4\uD718",date:c,branch:r,lesson:t.lesson,title:t.classroom+" \uC5B4\uD718 \uB370\uC77C\uB9AC",attempt:t.scores.length,score:A,maximum:100,origin:"\uC790\uB3D9 \uCC44\uC810",submitted:Cn(t.submitted),wrong:b,meanings:M}),ke(s,"\uB370\uC77C\uB9AC",c+" "+t.scores.length+"\uCC28 "+A+"\uC810")}e.set(i,s),e.update(n,{...h,scores:t.scores,canSubmit:!!t.questions.length&&(t.scores.at(-1)??-1)<t.cutoff})})}async function DE(n){return new Promise((e,t)=>{let r=!1,i=Rt(me,"academy",n,"students");Ea.push(Ct(i,{includeMetadataChanges:!0},a=>{if(!(a.metadata.fromCache||a.metadata.hasPendingWrites)){for(let[c,u]of qe)u.branch===n&&qe.delete(c);for(let c of a.docs)qe.set(c.id,c.data());r&&kE(),r=!0,e()}},a=>r?dr(a):t(a)));let s=lr(Rt(me,"academy",n,"seats"),hr("pending","==",!0));Ea.push(Ct(s,a=>{for(let c of a.docChanges())c.type!=="removed"&&CE(c.doc.ref).catch(dr)},dr))})}async function Rs(){for(;Ea.length;)Ea.pop()();we=null,qe.clear(),await Hc(bs)}async function Eg({login:n,password:e}){await Rs();try{await Wc(bs,n.trim().toLowerCase()+"@transfer-ops.invalid",e)}catch(t){throw Error(t.code==="auth/too-many-requests"?"\uC7A0\uC2DC \uD6C4 \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694.":"\uC544\uC774\uB514\uC640 \uC554\uD638\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.")}}async function Tg(){if(await bs.authStateReady(),!bs.currentUser)return{staff:null};try{we=(await ot(rn(me,"academyStaff",bs.currentUser.uid))).data(),G(we?.active,"\uB4F1\uB85D\uB41C \uACC4\uC815\uC744 \uD655\uC778\uD558\uC138\uC694.");let n=we.branch==="\uBCF8\uBD80"?Dn:[ze(we.branch)];return await Promise.all(n.map(DE)),{staff:{login:we.login,branch:we.branch},branches:n,dailyBranches:[]}}catch{throw await Rs(),Error("\uBD84\uC6D0 \uB4F1\uB85D\uACFC \uB124\uD2B8\uC6CC\uD06C \uC5F0\uACB0\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.")}}function bg(n){return new URL("../daily/",location.href).href+"#"+we.dailyKey+"&scope="+n}globalThis.DiaryExams=(()=>{let n=c=>c.replace(/\s/g,"").replace(/\(예정\)$/,"").replace("\uB300\uD559\uAD50","\uB300").replace("\uC5EC\uC790\uB300","\uC5EC\uB300").replace("\uD55C\uAD6D\uC678\uAD6D\uC5B4\uB300","\uD55C\uAD6D\uC678\uB300").replace("\uC11C\uC6B8\uACFC\uD559\uAE30\uC220\uB300","\uC11C\uC6B8\uACFC\uAE30\uB300").replace(/한양대(?:\(?에리카\)?|\(?ERICA\)?)/i,"\uD55C\uC591\uB300(ERICA)");function e(c,u){let h=n(c.school),g=n(u.name),w=h.split("(")[0],b=(h.match(/\((.+)\)/)?.[1]||c.campus).replace("\uCEA0\uD37C\uC2A4","").trim();if(w!==g.split("(")[0])return!1;let A=g.match(/\((.+)\)/)?.[1];return w==="\uD55C\uC591\uB300"?A===(/에리카|ERICA|안산/i.test(b)?"ERICA":"\uC11C\uC6B8"):w==="\uC0C1\uBA85\uB300"?!!b&&A===b:w==="\uD64D\uC775\uB300"&&b==="\uC138\uC885"&&u.tags.includes("\uD544\uAE30")&&u.detail.includes("\uC11C\uC6B8\uCEA0\uD37C\uC2A4")||w==="\uAC74\uAD6D\uB300"&&/글로컬|충주/.test(b)||w==="\uC5F0\uC138\uB300"&&/미래|원주/.test(b)?!1:!A||A===b||!b&&["\uC11C\uC6B8","\uC8FD\uC804"].includes(A)}let t=c=>Number(c.slice(0,2))*60+Number(c.slice(3)),r=c=>String(Math.floor(c/60)).padStart(2,"0")+":"+String(c%60).padStart(2,"0"),i=([c,u])=>r(c)+"\u2013"+r(u);function s(c,u){let h=n(c.name),g=u.department,w=c.detail,b=u.field;if(!c.tags.some(q=>["\uD544\uAE30","\uBA74\uC811","\uC2E4\uAE30"].includes(q)))return;if(!c.tags.includes("\uD544\uAE30")){if(/군위탁편입|군위탁 편입학|군위탁 면접 영상|북한이탈주민 전형만/.test(w)||/^(의학과|약학과|간호학과|체육학과|ICT디자인학부|음악학과|디자인학과|건축학부 건축학전공)( 면접|\n|$)/.test(w)&&!g.includes(w.split(/[\n ]/)[0].replace(/학[과부]$/,""))||h==="\uC138\uC885\uB300"&&w==="\uCCB4\uC721\uD559\uACFC"&&!g.includes("\uCCB4\uC721")||h==="\uC0BC\uC721\uB300"&&/^(미술|체육|음악)/.test(w)&&!g.includes(w.slice(0,2))||h==="\uD55C\uC131\uB300"&&/동양화·서양화·한국무용/.test(w)&&!/동양화|서양화|한국무용/.test(g)||h==="\uC911\uC559\uB300"&&/약학부·우선선발/.test(w)&&!g.includes("\uC57D\uD559")||h==="\uC544\uC8FC\uB300"&&/자동차특성화/.test(w)&&!/의학|간호|약학|기계/.test(g)||h==="\uC131\uADE0\uAD00\uB300"&&/학사 컴퓨터교육/.test(w)&&u.track==="\uD559\uC0AC"&&!g.includes("\uCEF4\uD4E8\uD130\uAD50\uC721")||h==="\uB355\uC131\uC5EC\uB300"&&/동·서양화/.test(w)&&!/동양화|서양화|미술/.test(g)||h==="\uACBD\uD76C\uB300"&&/의·약학/.test(w)&&!/의학|약학/.test(g)||h==="\uACBD\uD76C\uB300"&&/예술/.test(w)&&!/예술|음악|디자인|미술/.test(g))return;if(!w.startsWith("ICT\uB514\uC790\uC778\uD559\uBD80"))return null}if(h==="\uAC00\uD1A8\uB9AD\uB300"&&w.includes("\uC2E0\uD559\uACFC")&&/신학과 제외/.test(w)===g.includes("\uC2E0\uD559\uACFC")||h==="\uC138\uC885\uB300"&&w.includes("\uCC3D\uC758\uC18C\uD504\uD2B8")&&/창의소프트학부 제외/.test(w)===g.includes("\uCC3D\uC758\uC18C\uD504\uD2B8")||h==="\uB2E8\uAD6D\uB300(\uC8FD\uC804)"&&/^(인문|자연)/.test(w)&&["\uC778\uBB38","\uC790\uC5F0"].includes(b)&&!w.startsWith(b)&&!/체육교육/.test(g))return;if(/예정|미실시 가능/.test(c.name+w))return null;if(h==="\uC131\uADE0\uAD00\uB300"&&["\uC778\uBB38","\uC790\uC5F0"].includes(b)){let q=w.match(/인문\s*(\d\d:\d\d)\s*·\s*자연\s*(\d\d:\d\d)\s*·\s*각\s*(\d+)분/);if(q){let S=t(q[b==="\uC778\uBB38"?1:2]);return[S,S+Number(q[3])]}}let A=w.split(`
`).filter(q=>!/^.*(?:입실|서류|제출|출력|도착|공지)/.test(q.split(/\d\d:\d\d/)[0])&&!/도착 마감|제출 시작|수험표 출력/.test(q));if(h==="\uC11C\uAC15\uB300"&&A.some(q=>q.includes("\uD559\uC0AC")))A=A.filter(q=>q.includes(b)&&q.includes(u.track));else if(A.some(q=>q.startsWith("\uC778\uBB38"))&&A.some(q=>q.startsWith("\uC790\uC5F0"))){let q=h==="\uD55C\uC591\uB300(\uC11C\uC6B8)"&&/간호.*야/.test(g)?"\uC778\uBB38":b;A=A.filter(S=>S.startsWith(q))}let C=A.flatMap(q=>[...q.matchAll(/([01]\d:\d\d|2[0-3]:\d\d)\s*[~–-]\s*([01]\d:\d\d|2[0-3]:\d\d)/g)]);if(C.length!==1||/이내|선택|약학전공 제외/.test(w))return null;let[,M,k]=C[0];return t(M)<t(k)?[t(M),t(k)]:null}function a(c,u){let h=u.map(C=>{let[M,k,q,S,L]=C.split("|");return{school:M,campus:k,department:q,field:S,track:L}}),g=new Set,w=[],b=new Map,A=new Map;for(let C of c){let M=h.filter(L=>e(L,C));if(!M.length)continue;let k=[];for(let L of M){g.add(L);let V=s(C,L);V!==void 0&&k.push({range:V,row:L})}if(C.tags.some(L=>["\uD544\uAE30","\uC2E4\uAE30","\uBA74\uC811"].includes(L))&&!k.length&&C.tags.every(L=>["\uD544\uAE30","\uC2E4\uAE30","\uBA74\uC811"].includes(L)))continue;let S={...C,applications:M,tests:k};w.push(S),k.length&&(b.has(C.date)||b.set(C.date,[]),b.get(C.date).push(S))}for(let[C,M]of b){let k=0,q=new Set,S=new Set;for(let[L,V]of M.entries())for(let N of M.slice(L+1))if(V.name!==N.name){q.add(V.name),q.add(N.name);for(let v of V.tests)for(let m of N.tests){let d=v.range,f=m.range,y=2;if(d&&f){let _=Math.max(d[0],f[0]),T=Math.min(d[1],f[1]);y=_<T?3:1,y===3&&S.add(V.name+" \xB7 "+N.name+" "+i([_,T]))}k=Math.max(k,y);for(let _ of[V,N])_.level=Math.max(_.level||0,y)}}k&&A.set(C,{level:k,names:[...q],overlaps:[...S]})}return{items:w,warnings:A,missing:h.filter(C=>!g.has(C)),rows:h}}return{plan:a,span:i}})();var si="2027",ba={directory:"diaryDirectory"+si,shares:"diaryShares"+si,views:"diaryViews"+si},Ag=()=>new Date(si+"-04-01T00:00:00Z");var Sg=new TextEncoder,NE=n=>Array.from(new Uint8Array(n),e=>e.toString(16).padStart(2,"0")).join(""),Rg=async n=>NE(await crypto.subtle.digest("SHA-256",Sg.encode(n)));async function Pg(n){let{choices:e,token:t,calendar:r}=n,{events:i,basis:s}=JSON.parse(r),{items:a,warnings:c,missing:u}=globalThis.DiaryExams.plan(i,e),h=a.map(({date:k,name:q,tags:S,detail:L,tests:V,level:N})=>({date:k,name:q,tags:S,detail:L,level:N,times:[...new Set(V.filter(v=>v.range).map(v=>globalThis.DiaryExams.span(v.range)))]})),g=Sg.encode(JSON.stringify({events:h,warnings:[...c],basis:s,missing:[...new Set(u.map(k=>k.school))]})),w=crypto.getRandomValues(new Uint8Array(12)),b=await crypto.subtle.importKey("raw",Uint8Array.from(t.match(/../g),k=>parseInt(k,16)),"AES-GCM",!1,["encrypt"]),A=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:w},b,g)),C=new Uint8Array(12+A.length);C.set(w),C.set(A,12);let M="";for(let k=0;k<C.length;k+=8192)M+=String.fromCharCode(...C.subarray(k,k+8192));return{body:btoa(M),until:Ag()}}var Aa;function kg(){return G(we,"\uBD84\uC6D0 \uB85C\uADF8\uC778 \uD6C4 \uC774\uC6A9\uD574 \uC8FC\uC138\uC694."),Aa||(Aa=Promise.all((we.branch==="\uBCF8\uBD80"?["\uAC15\uB0A8","\uBD80\uD3C9","\uC2E0\uCD0C","\uB178\uC6D0","\uC678\uBD80\uC0DD","\uC2DC\uC5F0"]:[we.branch,"\uC2DC\uC5F0"]).map(async n=>{let e=await ot(rn(me,ba.directory,n));return G(e.exists(),"\uC9C0\uC6D0 \uBA85\uB2E8\uC774 \uC544\uC9C1 \uC900\uBE44\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4."),Object.entries(e.data().members).map(([t,r])=>({id:t,...r,branch:n}))})).then(n=>n.flat().sort((e,t)=>e.name.localeCompare(t.name,"ko"))).catch(n=>{throw Aa=null,n})),Aa}var Eh=n=>lr(Rt(me,"cycles",si,"students",n,"applications"),hr("confirmed","==",!0)),Th=n=>[...new Set(n.docs.map(e=>{let t=e.data();return[t.school,t.campus,t.department,t.field,t.track].join("|")}))];function xE(n,e,t){return G(we&&/^[a-f0-9]{64}$/.test(n),"\uD559\uC0DD\uC744 \uB2E4\uC2DC \uC120\uD0DD\uD574 \uC8FC\uC138\uC694."),Ct(Eh(n),{includeMetadataChanges:!0},r=>{!r.metadata.hasPendingWrites&&!r.metadata.fromCache&&e(Th(r))},t)}async function OE(n,e){G(we&&n.every(r=>/^[a-f0-9]{64}$/.test(r)),"\uD559\uC0DD\uC744 \uB2E4\uC2DC \uC120\uD0DD\uD574 \uC8FC\uC138\uC694.");let t={};for(let r=0;r<n.length;r+=10)await Promise.all(n.slice(r,r+10).map(async i=>{t[i]=Th(await zt(Eh(i)))})),e?.(Math.min(r+10,n.length),n.length);return t}async function VE(n,e,t){G((await kg()).some(s=>s.id===n),"\uB2F4\uB2F9 \uD559\uC0DD\uC744 \uD655\uC778\uD558\uC138\uC694.");let r=rn(me,ba.shares,n),i=async s=>rn(me,ba.views,await Rg(s));return Se(me,async s=>{let a=(await s.get(r)).data();if(e==="revoke"){a&&(s.delete(await i(a.token)),s.delete(r));return}let c=Th(await zt(Eh(n)));G(c.length,"\uC9C0\uC6D0 \uD655\uC815 \uD6C4 \uBC1C\uAE09\uD558\uC138\uC694.");let u=a?.token||tt(32),h={token:u,choices:c,calendar:JSON.stringify(t)};return s.set(r,h),s.set(await i(u),await Pg(h)),new URL("../schedule/#"+u,location.href).href})}var Sa={roster:kg,watch:xE,share:VE,choices:OE};var Kg=xd(xg());var Sh=3e4,Rh=12e4,Pa=new Map;function LE(n,e,t){let r=Pa.get(n);(!r||r.nonce!==e)&&Pa.set(n,{nonce:e,fresh:t,at:Date.now()})}var fr=n=>Te(n,"kiosk","config"),xn=(n,e)=>Te(n,"kiosk",e),bh=(n,e)=>Te(n,"kiosk","pair-"+e),ai=n=>/^[0-9a-f]{32}$/.test(n||""),Ah=()=>({date:"",code:"",nonce:tt(8),prev:"",prev2:""});function ME(n){let e;do e=String(1e5+parseInt(tt(4),16)%9e5);while(e===n);return e}var oi=new Map;async function On(n,{fresh:e=!1}={}){ze(n);let t=oi.get(n);if(!e&&t&&Date.now()-t.at<6e4)return t.value;let r;try{r=(await ot(fr(n))).data()||{enabled:!1}}catch(i){if(i.code!=="permission-denied")throw i;r={enabled:!1,unavailable:!0}}return oi.set(n,{value:r,at:Date.now()}),r}async function Vg(n){let e=await On(n);return e.unavailable?{enabled:!1,unavailable:!0}:{enabled:!!e.enabled}}async function Lg(n,e){ze(n),G(we.branch===n,"\uC18C\uC18D \uBD84\uC6D0\uC5D0\uC11C \uC124\uC815\uD558\uC138\uC694.");let t=await Se(me,async r=>{let i=(await r.get(fr(n))).data()||{},s=ai(i.tablet)?i.tablet:tt(16);s!==i.tablet&&r.set(xn(n,s),{...Ah(),rotated:Gt()});let a={enabled:!!e,tablet:s,by:we.login,at:Ae.now()};return r.set(fr(n),a),a});return oi.set(n,{value:t,at:Date.now()}),{enabled:t.enabled}}async function Mg(n){return(await On(n,{fresh:!0})).enabled?Se(me,async e=>{let t=(await e.get(fr(n))).data()||{};if(!t.enabled)return null;let r=!ai(t.tablet),i=r?tt(16):t.tablet,s=xn(n,i),a=r?null:(await e.get(s)).data();if(a?.date===Fe()&&a.code)return a.code;let c=ME(a?.code);return e.set(s,{date:Fe(),code:c,nonce:tt(8),prev:"",prev2:"",rotated:Gt()}),r&&(e.set(fr(n),{...t,tablet:i}),oi.delete(n)),c}):null}async function Fg(n,{renew:e=!1}={}){ze(n),G(we.branch===n,"\uC18C\uC18D \uBD84\uC6D0 \uACC4\uC815\uC73C\uB85C \uC5F0\uACB0\uD558\uC138\uC694.");let t=await Se(me,async i=>{let s=(await i.get(fr(n))).data();G(s?.enabled,"\uBA3C\uC800 \uC785\uAD6C \uD0DC\uBE14\uB9BF \uC0AC\uC6A9\uC744 \uCF1C\uC138\uC694.");let a=ai(s.tablet),c=a?(await i.get(xn(n,s.tablet))).data():null;if(a&&!e)return c||i.set(xn(n,s.tablet),{...Ah(),rotated:Gt()}),s.tablet;let u=tt(16);return i.set(xn(n,u),{...c||Ah(),rotated:Gt()}),i.set(fr(n),{...s,tablet:u,by:we.login,at:Ae.now()}),c&&i.delete(xn(n,s.tablet)),u});oi.delete(n);let r=tt(16);return await _g(bh(n,r),{tablet:t,created:Gt()}),FE(n,r).catch(()=>{}),{token:r,ms:Rh}}async function FE(n,e){let t=(await zt(Rt(me,"academy",n,"kiosk"))).docs,r=Date.now()-6e5;await Promise.all(t.filter(i=>i.id.startsWith("pair-")&&i.id!=="pair-"+e&&(i.data().created?.toMillis?.()??0)<r).map(i=>wh(i.ref)))}async function Ug(n,e){G(Dn.includes(n)&&/^[0-9a-f]{32}$/.test(e||""),"\uC5F0\uACB0 QR\uC744 \uB2E4\uC2DC \uC2A4\uCE94\uD558\uC138\uC694.");let t;try{t=(await ot(bh(n,e))).data()}catch(r){throw r.code==="permission-denied"?Error("\uC5F0\uACB0 QR \uC2DC\uAC04\uC774 \uC9C0\uB0AC\uAC70\uB098 \uC774\uBBF8 \uC0AC\uC6A9\uD55C QR\uC785\uB2C8\uB2E4. \uAD50\uC9C1\uC6D0 \uD654\uBA74\uC5D0\uC11C \uC0C8 \uC5F0\uACB0 QR\uC744 \uB744\uC6CC \uB2E4\uC2DC \uC2A4\uCE94\uD558\uC138\uC694."):r}return G(ai(t?.tablet),"\uC5F0\uACB0 QR\uC744 \uB2E4\uC2DC \uC2A4\uCE94\uD558\uC138\uC694."),await wh(bh(n,e)).catch(()=>{}),t.tablet}function Bg(n,e,t=dr,r=null){r||G(we&&(we.branch===n||we.branch==="\uBCF8\uBD80"),"\uB2F4\uB2F9 \uBD84\uC6D0\uC744 \uD655\uC778\uD558\uC138\uC694.");let i=null,s="",a,c="",u=!1,h=()=>{let A=Fe(),C=a===null?{date:A,missing:!0}:a?.date===A&&a.code?{date:A,code:a.code,nonce:a.nonce}:{date:A},M=[C.date,C.code,C.nonce,C.missing].join("|");M!==c&&(c=M,e(C))},g=A=>{if(u||A===s)return;i?.(),s=A,a=void 0;let C=!0;i=Ct(xn(n,A),{includeMetadataChanges:!0},M=>{M.metadata.fromCache||(a=M.data()||null,a?.nonce&&LE(n,a.nonce,!C),C=!1,h(),!a&&!r&&(oi.delete(n),w()))},M=>{i=null,s="",t(M)})},w=async()=>{if(r)return g(r);try{let A=await On(n);ai(A.tablet)&&g(A.tablet)}catch(A){t(A)}};w();let b=setInterval(()=>{h(),r||w()},6e4);return()=>{u=!0,i?.(),clearInterval(b)}}var Ra=new Map;async function qg(n,e=null){let t=n+"|"+(e||""),r=Ra.get(t);if(r&&Date.now()-r.at<2e4)return;let i={at:Date.now()};Ra.set(t,i);try{if(e)return void await Og(n,e);ze(n);for(let s of[!1,!0]){let a=(await On(n,{fresh:s})).tablet;if(!ai(a)||await Og(n,a)!=="missing")return}}finally{Ra.get(t)===i&&Ra.delete(t)}}async function Og(n,e){let t=xn(n,e),r=null,i=!1;try{await Se(me,async s=>{r=null,i=!1;let a=(await s.get(t)).data();if(!a){i=!0;return}if(a.date!==Fe())return;let c=Pa.get(n);c&&c.fresh&&c.nonce===a.nonce&&Date.now()-c.at<Sh-5e3||(r=tt(8),s.update(t,{nonce:r,prev:a.nonce,prev2:a.prev||"",rotated:Gt()}))})}catch(s){if(s.code!=="permission-denied")throw s;return await ot(t),"raced"}return r&&Pa.set(n,{nonce:r,fresh:!0,at:Date.now()}),i?"missing":r?"rotated":"skipped"}var ci="",jg,Me,Ps,Ph,kh=[];function Wg(n){let e=(0,Kg.default)(0,"M");return e.addData(n),e.make(),e.createDataURL(5,20)}var zg=n=>n.book+" \xB7 "+n.unit+" "+n.start+"~"+n.end;async function Gg(n,e,t,r){let i=r?!!Me.kiosk:(await On(n)).enabled,s=Ss(e,t,i),a=r&&Array.isArray(Me.byName)?new Set(Me.byName):null;return c=>{let u=!!s.get(c.id)?.startsWith("n:"),h=As(c.tail);return{entry:(a?a.has(c.id):u)?"name":"pin",tail:h,dup:h&&!u}}}var pr=n=>!!(n?.bank||n?.key?.length);function BE(n){let e;do e=String(1e5+parseInt(tt(4),16)%9e5);while(e===n);return e}function $g(n,e){G(n?.format==="eduwill.daily.v1"&&n.groups.includes(e)&&Array.isArray(n.tests),"\uB370\uC77C\uB9AC \uCD9C\uC81C \uD30C\uC77C\uC744 \uD655\uC778\uD558\uC138\uC694.");let t=n.tests.filter(r=>r.group===e);return G(t.length&&t.every(r=>r.day>=n.first&&r.day<=n.last&&r.words.length>0&&r.words.length<=30&&r.words.every(i=>i.length===2&&i.every(s=>typeof s=="string"&&s.trim()))),"\uC2DC\uD5D8\uC9C0\uC758 \uBC18\uACFC \uBB38\uD56D\uC744 \uD655\uC778\uD558\uC138\uC694."),t}async function qE(n,e){if(ci===n.path)return;jg?.(),ci=n.path,kh=[],Ps=null,Me=null,Ph=null;let t=()=>window.dispatchEvent(new Event("academy-changed")),r=(s,a)=>new Promise((c,u)=>{let h=!1,g=Ct(s,{includeMetadataChanges:!0},w=>{w.metadata.fromCache||w.metadata.hasPendingWrites||(ci===n.path&&a(w.data()),h&&t(),h=!0,c())},w=>h?dr(w):u(w));i.push(g)}),i=[];jg=()=>i.forEach(s=>s()),await Promise.all([r(n,s=>Me=s),r(e,s=>Ps=s&&JSON.parse(s.tests))])}async function Ch(n,e){let{classroom:t,date:r}=e,i=ze(e.branch),s=on(i);if(n==="rooms")return[...new Set(s.map(d=>d.classroom))].sort();let a=s.filter(d=>d.classroom===t);G(t&&r,"\uC218\uAC15\uBC18\uACFC \uB0A0\uC9DC\uB97C \uC120\uD0DD\uD558\uC138\uC694.");let c=await ht(t+"|"+r),u=Te(i,"lessons",c),h=Te(i,"plans",c);if(n==="sync"){G(e.group===t&&e.plan.branch===i,"\uBD84\uC6D0\uACFC \uBC18\uC774 \uC77C\uCE58\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.");let d=$g(e.plan,t);return ci!==u.path?{state:"current"}:(kh=d.filter(f=>f.day===r),Ph=e.batch,{state:Ps?"manual":"linked"})}if(n==="plan"){let d=$g(e.plan,e.group),f=[...new Set(d.map(_=>_.day))];G(f.length<=200,"\uD55C \uB2EC \uBD84\uB7C9\uC529 \uC5F0\uACB0\uD558\uC138\uC694.");let y=await Promise.all(f.map(async _=>[Te(i,"plans",await ht(t+"|"+_)),_]));return Se(me,async _=>{for(let[T,E]of y)_.set(T,{tests:JSON.stringify(d.filter(J=>J.day===E))})})}if(G(n==="board"||r===Fe(),"\uC624\uB298 \uC218\uC5C5\uC5D0\uC11C \uC9C4\uD589\uD558\uC138\uC694."),n==="pin"){let d=Nn(e.student);G(a.includes(d),"\uBC18\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.");let f=(await Gg(i,a,s,ci===u.path&&!!Me?.opened))(d);return{pin:d.pin,tail:d.tail||"",...f}}n==="board"&&await qE(u,h),G(ci===u.path,"\uC120\uD0DD\uD55C \uBC18\uC744 \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694.");let g=Ps||kh,w=(await ht("class-v2|"+i+"|"+t)).slice(0,40);if(n==="board"){let d=!!Me?.opened&&Fe()===r,f=new URL("student.html",location.href),y=d&&!Me.link;f.search=new URLSearchParams(y?{branch:i,room:Me.room}:{branch:i,room:w,v:"2"});let _=await Gg(i,a,s,d);return{people:a.map(E=>{let J=E.attendance.find($=>$.lesson===t&&$.date===r&&$.branch===i),W=E.grades.filter($=>$.date===r&&$.kind==="\uB370\uC77C\uB9AC"&&$.subject==="\uC5B4\uD718"&&($.lesson?$.lesson===c:$.branch===i)).sort(($,de)=>$.attempt-de.attempt).map($=>100*$.score/$.maximum),ie=W.length?W.at(-1)>=(Me?.cutoff??80)?"\uD1B5\uACFC":"\uC7AC\uC2DC\uD5D8":pr(Me)?"\uBBF8\uC751\uC2DC":"\uC2DC\uD5D8 \uC804";return{id:E.id,name:E.name,attendance:J?.state,reason:J?.reason||"",arrived:J?.arrived||"",auto:!!J?.auto,since:Ta(E),state:ie,scores:W.map($=>Math.round($*10)/10),..._(E)}}),opened:d,today:Fe(),entry:f.href,code:d?Me.code:null,legacy:y,kiosk:d&&!!Me.kiosk,started:!!Me&&Me.date===r,published:pr(Me),ranges:pr(Me)?Me.ranges:g.map(zg),cutoff:Me?.cutoff}}G(["open","publish","close"].includes(n)&&a.length,"\uB4F1\uB85D\uC0DD\uACFC \uC218\uC5C5\uC744 \uD655\uC778\uD558\uC138\uC694.");let b=n==="open"?tt(20):Me?.room;G(b,"\uBA3C\uC800 \uCD9C\uC11D\uC744 \uC5F4\uC5B4 \uC8FC\uC138\uC694.");let A=n==="open"?await Mg(i):null,C=n==="open"?{link:w,room:b,date:r,code:A||BE(Me?.code),kiosk:!!A}:Me,M=Ss(a,s,C.kiosk),k=C.kiosk?{...C,link:ii(i)}:C,q=n!=="open"&&C.seatIds?C.seatIds:{},S=n!=="open"&&!C.seatIds,L=d=>S?d.pin:M.get(d.id),V=await Promise.all(a.map(d=>q[d.id]||sn(k,L(d)))),N=a.filter(d=>q[d.id]?(C.byName||[]).includes(d.id):L(d).startsWith("n:")).map(d=>d.id),v=V.map(d=>Te(i,"seats",d)),m=n!=="close"&&!pr(Me)?await ff(g,Ps?null:Ph,we.dailyKey):[];await Se(me,async d=>{let f=(await d.get(u)).data();if(f?.room===b&&(n==="open"?f.opened:n==="close"?!f.opened:f.opened&&f.bank===JSON.stringify(m)&&f.cutoff===e.cutoff))return;if(G(n==="open"?!f?.opened:f?.opened&&f.room===b,"\uB2E4\uB978 PC\uC5D0\uC11C \uC218\uC5C5 \uC0C1\uD0DC\uAC00 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4."),n==="close"){d.update(u,{opened:!1});return}let y=pr(f)?f.cutoff:e.cutoff;G(Number.isInteger(y)&&y>=1&&y<=100,"\uD1B5\uACFC \uAE30\uC900\uC744 \uD655\uC778\uD558\uC138\uC694."),G(n!=="publish"||!pr(f)&&m.length,"\uC2DC\uD5D8\uC9C0 \uC5F0\uACB0 \uC0C1\uD0DC\uB97C \uD655\uC778\uD558\uC138\uC694.");let _=f?.bank?JSON.parse(f.bank):m,T=!!f?.key?.length,E=new Date(r+"T00:00:00+09:00").getTime()+864e5,J=await Promise.all(a.map(de=>d.get(Te(i,"students",de.id)))),W=f?await Promise.all(a.map(async de=>d.get(Te(i,"seats",f.seatIds?.[de.id]||await sn(f,de.pin))))):[],ie={opened:!0,until:Ae.fromMillis(E),classroom:t,date:r,room:b,cutoff:y,ranges:pr(f)?f.ranges:g.map(zg),seatIds:Object.fromEntries(a.map((de,ne)=>[de.id,V[ne]])),byName:N};C.link&&Object.assign(ie,{link:w,code:C.code}),C.kiosk&&(ie.kiosk=!0),f?.late?.length&&(ie.late=f.late),T?Object.assign(ie,{questions:f.questions,key:f.key}):_.length&&(ie.bank=JSON.stringify(_)),d.set(u,ie);let $=[];J.forEach((de,ne)=>{let ae=de.data(),Y=W[ne]?.data();G(ae?.classroom===t&&!Y?.pending,"\uBA85\uB2E8 \uBCC0\uACBD \uB610\uB294 \uCC44\uC810 \uC911\uC785\uB2C8\uB2E4. \uC7A0\uC2DC \uD6C4 \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694.");let Re=Y?.scores||[],Ie=T?f.questions:Y?.questions.length?Y.questions:Tr(_,$);$=Ie,d.set(v[ne],{id:ae.id,name:ae.name,room:b,classroom:t,date:r,lesson:c,cutoff:y,link:w,questions:Ie,scores:Re,arrived:Y?.arrived||null,submitted:Y?.submitted||null,pending:!1,answers:[],canSubmit:!!Ie.length&&(Re.at(-1)??-1)<y})})}),Me=(await ot(u)).data()}var ks=new URLSearchParams(location.search),mr=ks.get("room"),ka=ks.get("branch"),Ca,Dh=!1;function Nh(n){let e=n.scores.length+1,t=sessionStorage.getItem("attempt:"+mr)===n.room+":"+e;return{id:n.id,name:n.name,day:n.date,classLabel:ka+" "+n.classroom,title:n.questions.length?"\uC5B4\uD718 \uB370\uC77C\uB9AC":"",room:n.link||mr,opened:!0,count:n.questions.length,arrived:Cn(n.arrived),submitted:n.submitted?Cn(n.submitted):null,scores:n.scores,cutoff:n.cutoff,pending:n.pending,review:n.pending?[]:n.review||[],attempt:t&&n.canSubmit&&!n.pending?{id:e,number:e,questions:n.questions}:null}}function jE(n){Ca?.(),Ca=Ct(n,{includeMetadataChanges:!0},e=>{e.metadata.fromCache||e.metadata.hasPendingWrites||Dh||window.dispatchEvent(new CustomEvent("academy-student",{detail:Nh(e.data())}))},()=>{Ca=null,window.dispatchEvent(new Event("academy-closed"))})}function zE(n,e){return(String(n?.pin||"").startsWith("n:")?"\uC774\uB984\xB7\uC804\uD654\uBC88\uD638 \uB4B7 4\uC790\uB9AC\uB85C \uC624\uB298 \uC218\uC5C5\uC744 \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uD655\uC778\uD558\uACE0, \uB9DE\uAC8C \uC785\uB825\uD588\uB2E4\uBA74 \uC120\uC0DD\uB2D8\uAED8 \uB9D0\uC500\uD574 \uC8FC\uC138\uC694(\uB4B7\uC790\uB9AC \uBBF8\uB4F1\uB85D\xB7\uBC88\uD638 \uBCC0\uACBD \uB4F1).":"\uC785\uC2E4\uBC88\uD638\uC640 \uAD50\uC2E4 \uC778\uC99D\uBC88\uD638\uB97C \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694.")+(e?" \uC624\uB298 \uBC18\uBCC4 QR\uB85C \uCD9C\uC11D\uC744 \uC5F0 \uBC18\uC774\uBA74 \uAD50\uC2E4 \uD654\uBA74\uC758 QR\uC744 \uC2A4\uCE94\uD558\uC138\uC694.":ks.get("v")==="2"?" \uC785\uAD6C \uD0DC\uBE14\uB9BF\uC744 \uC4F0\uB294 \uBD84\uC6D0\uC740 \uD0DC\uBE14\uB9BF QR\uC744 \uC2A4\uCE94\uD558\uC138\uC694.":"")}async function Hg(n,e,t){let r=n==="join",i=r&&ks.get("v")==="2"&&/^[0-9a-f]{16}$/.test(e?.nonce||"");if(G(Dn.includes(ka)&&(i||/^[0-9a-f]{40}$/.test(mr)),"\uC120\uC0DD\uB2D8\uC774 \uC5F0 \uC624\uB298 \uC785\uC2E4 QR\uC744 \uD655\uC778\uD558\uC138\uC694."),r){let a=ks.get("v")==="2";a&&G(/^\d{6}$/.test(e.code),"\uAD50\uC2E4\uC5D0 \uD45C\uC2DC\uB41C \uC778\uC99D\uBC88\uD638 6\uC790\uB9AC\uB97C \uC785\uB825\uD558\uC138\uC694.");let c=i?{link:ii(ka),date:Fe(),code:e.code}:a?{link:mr,date:Fe(),code:e.code}:{room:mr};t=await sn(c,e.pin.trim().toLowerCase()),sessionStorage.removeItem("attempt:"+mr)}G(/^[a-f0-9]{64}$/.test(t),"\uB2E4\uC2DC \uC785\uC2E4\uD558\uC138\uC694.");let s=Te(ka,"seats",t);Dh=!0;try{let a=null;(r||n==="student/submit")&&await Se(me,async u=>{let h=await u.get(s).then(g=>g.data(),g=>{if(g.code==="permission-denied")return null;throw g});if(!h)throw Error(r?zE(e,i):"\uC624\uB298 \uC785\uC2E4\xB7\uC751\uC2DC\uAC00 \uB9C8\uAC10\uB418\uC5C8\uC2B5\uB2C8\uB2E4.");if(r){h.arrived||u.update(s,{arrived:Gt(),pending:!0,.../^[0-9a-f]{16}$/.test(e.nonce||"")?{nonce:e.nonce}:{}}),a=h.arrived?h:{...h,arrived:Ae.now(),pending:!0};return}G(!h.pending&&h.canSubmit&&e.attemptId===h.scores.length+1,"\uC774\uBBF8 \uCC98\uB9AC\uD55C \uB2F5\uC548\uC785\uB2C8\uB2E4."),u.update(s,{answers:e.answers,pending:!0,submitted:Gt()}),a={...h,answers:e.answers,pending:!0,submitted:Ae.now()}});let c=a||(await ot(s)).data();return n==="student/start"&&(G(!c.pending&&c.canSubmit,"\uC751\uC2DC \uC0C1\uD0DC\uB97C \uD655\uC778\uD558\uC138\uC694."),sessionStorage.setItem("attempt:"+mr,c.room+":"+(c.scores.length+1))),(!Ca||r)&&jE(s),r?{token:t,state:Nh(c)}:Nh(c)}catch(a){throw a.code==="permission-denied"?Error(r&&e.nonce?"QR \uC720\uD6A8 \uC2DC\uAC04\uC774 \uC9C0\uB0AC\uC2B5\uB2C8\uB2E4. \uC785\uAD6C \uD0DC\uBE14\uB9BF\uC758 QR\uC744 \uD55C \uBC88 \uB354 \uC2A4\uCE94\uD558\uBA74 \uBC29\uAE08 \uC785\uB825\uD55C \uB0B4\uC6A9\uC73C\uB85C \uBC14\uB85C \uC785\uC2E4\uB429\uB2C8\uB2E4.":"\uC785\uC2E4\uBC88\uD638\uB098 \uAD50\uC2E4 \uC778\uC99D\uBC88\uD638\uAC00 \uB2E4\uB974\uAC70\uB098 \uC218\uC5C5\uC774 \uB9C8\uAC10\uB418\uC5C8\uC2B5\uB2C8\uB2E4."):a}finally{Dh=!1}}var d_=xd(Qg());var GE=14,Jg=async(n,e,t)=>Te(n,"lessons",await ht(e+"|"+t)),Yg=(n,e)=>e.kiosk?{...e,link:ii(n)}:e,$E=n=>!!(n.bank||n.key?.length),Xg=(n,e,t)=>n.attendance.some(r=>r.date===e.date&&r.lesson===e.classroom&&r.branch===t);async function Cs(n,e,t){for(let r=0;r<n.length;r+=e)await t(n.slice(r,r+e))}async function Ds(n,e){let t=new Map;for(let i of e){let s=i.branch+"|"+i.classroom;i.classroom&&!t.has(s)&&t.set(s,{ref:await Jg(i.branch,i.classroom,Fe())})}await Promise.all([...t.values()].map(async i=>{i.data=(await n.get(i.ref)).data()}));let r=(await Promise.all(e.map(async i=>{let s=t.get(i.branch+"|"+i.classroom);if(!s?.data?.opened)return null;let a=s.data.seatIds?s.data.seatIds[i.id]:await sn(Yg(i.branch,s.data),i.pin);if(!a)return null;let c=Te(i.branch,"seats",a),u=(await n.get(c)).data();return!u||u.id!==i.id||u.lesson!==s.ref.id?null:(G(!u.pending,i.name+" \uD559\uC0DD\uC758 \uC785\uC2E4\xB7\uB2F5\uC548\uC744 \uCC98\uB9AC\uD558\uB294 \uC911\uC785\uB2C8\uB2E4. \uC7A0\uC2DC \uB4A4 \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694."),{l:s,ref:c,id:i.id})}))).filter(Boolean);return()=>{for(let{l:i,ref:s,id:a}of r)n.update(s,{room:"",canSubmit:!1}),i.data.seatIds&&n.update(i.ref,{["seatIds."+a]:Ig(),byName:va(a),late:va(a)})}}async function KE(n,e,t=[]){ze(n);let i=[...new Map([...qe].concat(t.map(c=>[c.id,c]))).values()].filter(c=>c.branch===n&&c.status==="\uB4F1\uB85D"),s=i.filter(c=>c.classroom===e),a=await Jg(n,e,Fe());return Se(me,async c=>{let u=(await c.get(a)).data();if(!u?.opened||!u.seatIds)return{added:[],changed:[]};let h=Yg(n,u),g=Ss(s,i,u.kiosk),w=async S=>S?(await c.get(Te(n,"seats",S))).data():null,b=(await Promise.all(s.map(async S=>{let L=u.seatIds[S.id],V=g.get(S.id),N=await sn(h,V);if(L===N)return null;let v=await w(L);if(v&&(v.arrived||v.pending))return{p:S,keep:L,old:v};let m=await w(N);return m&&m.id!==S.id&&V!==S.pin&&(V=S.pin,N=await sn(h,V),m=await w(N)),L===N?null:(G(!m||m.id===S.id,S.name+" \uD559\uC0DD\uC758 \uC624\uB298 \uC790\uB9AC\uB97C \uB9CC\uB4E4\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uCD9C\uC11D\uBD80\uC5D0\uC11C \uC218\uC5C5\uC744 \uB9C8\uAC10\uD558\uACE0 \uB2E4\uC2DC \uC5EC\uC138\uC694."),{p:S,have:L,want:N,byName:V.startsWith("n:"),base:m?.lesson===a.id?m:v})}))).filter(Boolean),A=u.bank?JSON.parse(u.bank):[],C={},M=[],k=[],q=[];for(let{p:S,keep:L,old:V,have:N,want:v,byName:m,base:d}of b){if(L){V.name!==S.name&&c.update(Te(n,"seats",L),{name:S.name});continue}let f=d?.scores||[],y=u.key?.length?u.questions:d?.questions?.length?d.questions:Tr(A,q);q=y,c.set(Te(n,"seats",v),{id:S.id,name:S.name,room:u.room,classroom:e,date:u.date,lesson:a.id,cutoff:u.cutoff,link:u.link||"",questions:y,scores:f,arrived:d?.arrived||null,submitted:d?.submitted||null,pending:!1,answers:[],...d?.review?{review:d.review}:{},canSubmit:!!y.length&&(f.at(-1)??-1)<u.cutoff}),N&&c.update(Te(n,"seats",N),{room:"",canSubmit:!1}),C["seatIds."+S.id]=v,(N?k:M).push(S),c.update(a,{byName:m?Ih(S.id):va(S.id)})}return M.length&&(C.late=Ih(...M.map(S=>S.id))),Object.keys(C).length&&c.update(a,C),{added:M.map(S=>S.name),changed:k.map(S=>S.name)}})}async function ui(n,e,t=[]){let r={added:[],changed:[],failed:[]};for(let i of new Set(e))if(i)try{let s=await KE(n,i,t);r.added.push(...s.added),r.changed.push(...s.changed)}catch(s){r.failed.push(i+" \xB7 "+s.message)}return r}function Zg(n,e,t,r){let i=Te(n,"students",e);return Se(me,async s=>{let a=(await s.get(i)).data();return!a||a.status!=="\uB4F1\uB85D"||Xg(a,t,n)?null:(a.attendance.unshift({date:t.date,lesson:t.classroom,branch:n,state:"\uACB0\uC11D",...r?{auto:!0}:{}}),ke(a,"\uACB0\uC11D",t.date+" "+t.classroom+(r?" \xB7 \uBBF8\uC785\uC2E4 \uC790\uB3D9 \uAE30\uB85D":" \xB7 \uCD9C\uACB0 \uC5C6\uB294 \uD559\uC0DD \uC77C\uAD04 \uAE30\uB85D")),s.set(i,a),a)}).then(s=>s?(qe.set(s.id,s),s.name):null)}async function e_(n,e){let t=(await ot(Te(n,"lessons",e))).data(),r=Object.keys(t?.seatIds||{});if(!r.length)return{absent:[],waiting:0};let i=new Map((await zt(lr(Rt(me,"academy",n,"seats"),hr("lesson","==",e)))).docs.map(u=>[u.id,u.data()])),s=r.filter(u=>i.get(t.seatIds[u])?.arrived),a=r.filter(u=>!s.includes(u)&&!t.late?.includes(u));if(!s.length||!a.length||!($E(t)||s.length*2>=r.length))return{absent:[],waiting:s.length?a.length:0};let c=[];return await Cs(a,5,async u=>{c.push(...(await Promise.all(u.map(h=>Zg(n,h,t,!0)))).filter(Boolean))}),{absent:c,waiting:0}}async function t_(n,e,t){return e_(n,await ht(e+"|"+t))}async function n_(n){ze(n);let e=(await zt(lr(Rt(me,"academy",n,"lessons"),hr("opened","==",!0)))).docs.filter(i=>i.data().date<Fe()),t=new Date(Date.parse(Fe()+"T00:00:00Z")-GE*864e5).toISOString().slice(0,10),r=[];for(let i of e.sort((s,a)=>s.data().date.localeCompare(a.data().date))){let{date:s,classroom:a,room:c}=i.data(),u=s>=t?await e_(n,i.id):{absent:[]};await Se(me,async h=>{let g=(await h.get(i.ref)).data();g?.opened&&g.room===c&&h.update(i.ref,{opened:!1})}),u.absent.length&&r.push({date:s,classroom:a,names:u.absent})}return r}async function r_({branch:n,classroom:e,date:t}){ze(n),G(e&&/^20\d\d-\d\d-\d\d$/.test(t)&&t<=Fe(),"\uC218\uAC15\uBC18\uACFC \uB0A0\uC9DC\uB97C \uD655\uC778\uD558\uC138\uC694.");let r=on(n,e).filter(s=>Ta(s)<=t&&!Xg(s,{date:t,classroom:e},n)),i=[];return await Cs(r,5,async s=>{i.push(...(await Promise.all(s.map(a=>Zg(n,a.id,{date:t,classroom:e},!1)))).filter(Boolean))}),{absent:i}}var s_=10,Vh=["\uD734\uC6D0","\uD1F4\uC6D0"],$t=n=>String(n??"").trim().normalize("NFC");function Da(n){let e=String(n||"").replace(/\D/g,"");return G(!e||e.length>=4,"\uC804\uD654\uBC88\uD638 \uB4B7 4\uC790\uB9AC\uB97C \uD655\uC778\uD558\uC138\uC694."),e.slice(-4)}var i_=n=>n.replace(/\s+/g,"").toLowerCase();function Na(n,e,t=new Map){let r=$t(e).replace(/\s+/g," "),i=i_(r);return t.has(i)||t.set(i,on(n).find(s=>i_(s.classroom)===i)?.classroom||r),t.get(i)}var Lh=(n,e,t,r={})=>({id:n,branch:e,name:t,created:Cn(),track:"\uBBF8\uC815",target:"",intake:"",tail:"",classroom:"",status:"\uC0C1\uB2F4",pin:tt(6),attendance:[],grades:[],reports:[],applications:[],events:[],...r});function o_(n,e){n.classroom=e,n.status="\uB4F1\uB85D",delete n.leave}var a_=n=>{for(let e of n)qe.set(e.id,e);return n};async function WE(n,e,t){G(Array.isArray(e)&&e.length&&e.length<=500,"\uD55C \uBC88\uC5D0 1\uBA85\uBD80\uD130 500\uBA85\uAE4C\uC9C0 \uB4F1\uB85D\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.");let r=new Map,i=[];for(let[c,u]of e.entries()){let h=$t(u.name),g=Da(u.tail),w=Na(n,u.classroom,r),b=u.placement||"";G(h&&h.length<=50,c+1+"\uBC88\uC9F8 \uC904\uC758 \uC774\uB984\uC744 \uD655\uC778\uD558\uC138\uC694."),G(w&&w.length<=60,h+" \uD559\uC0DD\uC758 \uC218\uAC15\uBC18\uC744 60\uC790 \uC774\uB0B4\uB85C \uC785\uB825\uD558\uC138\uC694."),G(!b||/^[a-f0-9]{64}$/.test(b),h+" \uD559\uC0DD\uC758 \uBC30\uCE58\uC0C1\uB2F4 \uC5F0\uACB0\uC744 \uD655\uC778\uD558\uC138\uC694.");let A=u.id;if(A)G(qe.get(A)?.branch===n,h+" \uD559\uC0DD\uC758 \uC18C\uC18D\uC744 \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694.");else{let C=[...qe.values()].filter(M=>M.branch===n&&Dt(M.name)===Dt(h));A=[...qe.values()].find(M=>M.branch===n&&b&&M.placement===b)?.id||C.find(M=>g&&M.tail===g)?.id,A||(G(u.fresh||!C.some(M=>!g||!M.tail),"\uAC19\uC740 \uC774\uB984\uC758 \uD559\uC0DD\uC774 \uC774\uBBF8 \uC788\uC2B5\uB2C8\uB2E4: "+h+". \uC804\uD654\uBC88\uD638 \uB4B7\uC790\uB9AC\uB97C \uD568\uAED8 \uB123\uAC70\uB098 \uAE30\uC874 \uD559\uC0DD\uC744 \uACE0\uB974\uC138\uC694."),A="S"+(await ht(["\uBA85\uBD80",n,b||(g?Dt(h)+":"+g:t+":"+(u.row??c)+":"+Dt(h)),Fe()].join("|"))).slice(0,12).toUpperCase())}G(!i.some(C=>C.id===A),h+" \uD559\uC0DD\uC774 \uBA85\uB2E8\uC5D0 \uB450 \uBC88 \uC788\uC2B5\uB2C8\uB2E4."),i.push({id:A,name:h,tail:g,classroom:w,placement:b,known:!!qe.get(A)})}let s={added:0,moved:0,updated:0,same:0},a=[];return await Cs(i,s_,async c=>{let{rows:u,kinds:h}=await Se(me,async g=>{let w=c.map(k=>Te(n,"students",k.id)),b=(await Promise.all(w.map(k=>g.get(k)))).map(k=>k.data());c.forEach((k,q)=>G(!b[q]||k.known||k.placement||Dt(b[q].name)===Dt(k.name),k.name+" \uD559\uC0DD\uC744 \uC800\uC7A5\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uCC3D\uC744 \uB2EB\uACE0 \uBA85\uB2E8\uC744 \uB2E4\uC2DC \uBD88\uB7EC\uC624\uC138\uC694."));let A=await Ds(g,b.filter((k,q)=>k?.status==="\uB4F1\uB85D"&&k.classroom!==c[q].classroom)),C=[],M=[];return c.forEach((k,q)=>{let S=b[q]||Lh(k.id,n,k.name),L=S.status==="\uB4F1\uB85D"?S.classroom:"",V=[];b[q]||ke(S,"\uC2E0\uADDC\uB4F1\uB85D","\uBA85\uB2E8\uC73C\uB85C \uB4F1\uB85D"),k.tail&&S.tail!==k.tail&&(S.tail=k.tail,V.push("\uC804\uD654\uBC88\uD638 \uB4B7\uC790\uB9AC \uB4F1\uB85D")),k.placement&&S.placement!==k.placement&&(S.placement=k.placement,V.push("\uBC30\uCE58\uC0C1\uB2F4 \uBA85\uB2E8 \uC5F0\uACB0"));let N=L!==k.classroom;if(N){let m=L||(Vh.includes(S.status)?S.status:"");o_(S,k.classroom),ke(S,"\uC218\uAC15\uBC18",(m&&b[q]?m+" \u2192 ":"")+k.classroom)}V.length&&b[q]&&ke(S,"\uC815\uBCF4 \uC218\uC815",V.join(" \xB7 "));let v=b[q]?N?"moved":V.length?"updated":"same":"added";M.push(v),v!=="same"&&(g.set(w[q],S),C.push(S))}),A(),{rows:C,kinds:M}});for(let g of h)s[g]++;a.push(...a_(u))}),{...s,today:await ui(n,a.map(c=>c.classroom),a)}}async function c_(n,e,t,r){ze(n),G(Array.isArray(e)&&e.length&&e.length<=500&&new Set(e).size===e.length,"\uD559\uC0DD\uC744 \uD55C \uBA85 \uC774\uC0C1 \uACE0\uB974\uC138\uC694.");for(let s of e)G(Nn(s).branch===n,"\uD55C \uBD84\uC6D0\uC758 \uD559\uC0DD\uB9CC \uD568\uAED8 \uBC14\uAFC0 \uC218 \uC788\uC2B5\uB2C8\uB2E4.");let i=[];return await Cs(e,s_,async s=>{i.push(...a_(await Se(me,async a=>{let c=s.map(w=>Te(n,"students",w)),u=(await Promise.all(c.map(w=>a.get(w)))).map(w=>w.data());G(u.every(Boolean),"\uD559\uC0DD \uC18C\uC18D\uC774 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4. \uBA85\uB2E8\uC744 \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694.");let h=await Ds(a,u.filter(w=>w.status==="\uB4F1\uB85D"&&t(w))),g=u.filter((w,b)=>r(w)===!1?!1:(a.set(c[b],w),!0));return h(),g})))}),i}async function Mh(n,e,t){let r=Na(n,t);G(r&&r.length<=60,"\uC218\uAC15\uBC18\uC744 60\uC790 \uC774\uB0B4\uB85C \uC785\uB825\uD558\uC138\uC694.");let i=await c_(n,e,s=>s.classroom!==r,s=>{if(s.status==="\uB4F1\uB85D"&&s.classroom===r)return!1;let a=s.status==="\uB4F1\uB85D"?s.classroom:Vh.includes(s.status)?s.status:"";o_(s,r),ke(s,"\uC218\uAC15\uBC18",(a?a+" \u2192 ":"")+r)});return{count:i.length,today:await ui(n,[r],i)}}async function HE(n,e,t,r){G(Vh.includes(t),"\uD734\uC6D0 \uB610\uB294 \uD1F4\uC6D0\uC744 \uACE0\uB974\uC138\uC694.");let i=$t(r).slice(0,200);return{count:(await c_(n,e,()=>!0,a=>{if(a.status===t)return!1;a.status=t,a.leave={state:t,date:Fe(),reason:i},ke(a,t,[a.classroom,i].filter(Boolean).join(" \xB7 ")||t)})).length}}async function u_(n){return ze(n),(await Sa.roster()).filter(e=>e.branch===n).map(({id:e,name:t,tail:r})=>({id:e,name:t,tail:/^\d{4}$/.test(r||"")?r:""}))}async function Fh(n,e){if(n==="roster-directory")return u_(e.branch);let t=ze(e.branch);if(n==="roster-save")return WE(t,e.rows,e.request);if(n==="roster-move")return Mh(t,e.ids,e.classroom);if(n==="roster-leave")return HE(t,e.ids,e.state,e.reason);throw Error("\uC694\uCCAD\uC744 \uD655\uC778\uD558\uC138\uC694.")}function l_(n,e){let t=$t(e.name),r=$t(e.target).slice(0,200),i=e.track,s=[n.name,n.track,n.target||""];G(t&&t.length<=50,"\uC774\uB984\uC744 50\uC790 \uC774\uB0B4\uB85C \uC785\uB825\uD558\uC138\uC694."),G(["\uBBF8\uC815","\uC77C\uBC18","\uD559\uC0AC"].includes(i),"\uC9C0\uC6D0 \uC804\uD615\uC744 \uD655\uC778\uD558\uC138\uC694.");let a=[[s[0],t,"\uC774\uB984"],[s[1],i,"\uC804\uD615"],[s[2],r,"\uD76C\uB9DD \uB300\uD559"]].filter(([c,u])=>c!==u).map(([c,u,h])=>h+" "+(c||"\uC5C6\uC74C")+" \u2192 "+(u||"\uC5C6\uC74C"));G(a.length,"\uBC14\uB010 \uB0B4\uC6A9\uC774 \uC5C6\uC2B5\uB2C8\uB2E4."),Object.assign(n,{name:t,track:i,target:r}),ke(n,"\uC815\uBCF4 \uC218\uC815",a.join(" \xB7 "))}async function h_(n,e){if(e){let t=(await u_(n.branch)).find(i=>i.id===e);G(t,"\uBC30\uCE58\uC0C1\uB2F4 \uBA85\uB2E8\uC5D0\uC11C \uD559\uC0DD\uC744 \uB2E4\uC2DC \uACE0\uB974\uC138\uC694.");let r=[...qe.values()].find(i=>i.branch===n.branch&&i.placement===e&&i.id!==n.id);G(!r,"\uC774\uBBF8 "+(r?.name||"\uB2E4\uB978 \uD559\uC0DD")+"("+(r?.id||"")+")\uC5D0\uAC8C \uC5F0\uACB0\uB41C \uBC30\uCE58\uC0C1\uB2F4 \uAE30\uB85D\uC785\uB2C8\uB2E4."),n.placement=e,ke(n,"\uC815\uBCF4 \uC218\uC815","\uBC30\uCE58\uC0C1\uB2F4 \uBA85\uB2E8 \uC5F0\uACB0"+(t.tail?" \xB7 \uB05D "+t.tail:""))}else delete n.placement,ke(n,"\uC815\uBCF4 \uC218\uC815","\uBC30\uCE58\uC0C1\uB2F4 \uC5F0\uACB0 \uD574\uC81C")}var Uh=n=>Te(Nn(n).branch,"students",n),QE=["\uCD9C\uC11D","\uC9C0\uAC01","\uACB0\uC11D","\uBCF4\uAC15"],JE=["\uD1B5\uBCF4","\uBCD1\uACB0","\uACF5\uACB0","\uAC1C\uC778\uC0AC\uC815","\uC785\uC2DC","\uAE30\uD0C0"],YE=["kind","title","subject","date","attempt","school","year"],f_=(n,e)=>YE.every(t=>String(n[t]??"")===String(e[t]??"")),Ns=n=>n===""||n==null?null:Number(n);function p_(n){let e=Ns(n.score),t=Ns(n.maximum),r=Ns(n.percentile),i=Ns(n.population);return G(e!==null&&e>=0&&t>0&&e<=t&&(r===null||r>=0&&r<=100)&&(i===null||Number.isInteger(i)&&i>=1),"\uC810\uC218, \uB9CC\uC810, \uBC31\uBD84\uC704\uC640 \uC751\uC2DC\uC778\uC6D0\uC744 \uD655\uC778\uD558\uC138\uC694."),{score:e,maximum:t,percentile:r,population:i}}function m_(n,e){let t=Ns(e.attempt)||1,r=$t(e.title);G(n.status==="\uB4F1\uB85D"&&r&&["\uB370\uC77C\uB9AC","\uC8FC\uAC04","\uC6D4\uAC04","\uAE30\uCD9C"].includes(e.kind)&&["\uC5B4\uD718","\uC601\uC5B4","\uC218\uD559"].includes(e.subject)&&/^20\d\d-\d\d-\d\d$/.test(e.date)&&Number.isInteger(t)&&t>0,"\uB4F1\uB85D \uC0C1\uD0DC\uC640 \uC751\uC2DC\uC77C, \uC2DC\uD5D8\uBA85, \uCC28\uC218\uB97C \uD655\uC778\uD558\uC138\uC694.");let{score:i,maximum:s,percentile:a,population:c}=p_(e),u=e.kind==="\uAE30\uCD9C",h=u?$t(e.school):"",g=u?e.year:"";G(!u||h&&/^20\d\d$/.test(g),"\uAE30\uCD9C \uB300\uD559\uACFC \uD559\uB144\uB3C4\uB97C \uD655\uC778\uD558\uC138\uC694.");let w={kind:e.kind,title:r,subject:e.subject,date:e.date,attempt:t,school:h,year:g,score:i,maximum:s,percentile:a,population:c,origin:e.origin||"\uC9C1\uC811 \uC785\uB825",branch:n.branch},b=n.grades.find(A=>f_(A,w));return b?(G(["score","maximum","percentile","population"].every(A=>(b[A]??null)===w[A]),"\uAC19\uC740 \uC2DC\uD5D8\xB7\uCC28\uC218\uC5D0 \uB2E4\uB978 \uC810\uC218\uAC00 \uC774\uBBF8 \uC788\uC2B5\uB2C8\uB2E4. \uC798\uBABB \uC785\uB825\uD55C \uC810\uC218\uB77C\uBA74 \uC131\uC801\uD45C\uC5D0\uC11C [\uACE0\uCE58\uAE30]\uB97C \uB204\uB974\uC138\uC694."),0):(n.grades.unshift(w),ke(n,"\uC131\uC801",e.date+" "+r+" "+i+"/"+s),1)}function XE(n,e){let t=n.grades.findIndex(c=>c.origin!=="\uC790\uB3D9 \uCC44\uC810"&&f_(c,e)),r=n.grades[t],i=r&&r.score+"/"+r.maximum;G(r&&i===e.was,"\uC131\uC801 \uAE30\uB85D\uC774 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4. \uD559\uC0DD\uC744 \uB2E4\uC2DC \uC5F4\uC5B4 \uD655\uC778\uD558\uC138\uC694.");let s=r.date+" "+r.title+" "+(r.attempt||1)+"\uCC28 "+i;if(e.remove){n.grades.splice(t,1),ke(n,"\uC131\uC801 \uC0AD\uC81C",s);return}let a=p_(e);G(["score","maximum","percentile","population"].some(c=>(r[c]??null)!==a[c]),"\uBC14\uB010 \uB0B4\uC6A9\uC774 \uC5C6\uC2B5\uB2C8\uB2E4."),Object.assign(r,a),ke(n,"\uC131\uC801 \uC815\uC815",s+" \u2192 "+a.score+"/"+a.maximum)}function ZE(n,e){let t=$t(e.lesson),r=e.reason||"";G(n.status==="\uB4F1\uB85D"&&t&&/^20\d\d-\d\d-\d\d$/.test(e.date)&&(!e.state||QE.includes(e.state))&&(!r||e.state==="\uACB0\uC11D"&&JE.includes(r)),"\uC218\uC5C5\uACFC \uCD9C\uACB0\uC744 \uD655\uC778\uD558\uC138\uC694."),G(e.date<=Fe()||!e.state||e.state==="\uACB0\uC11D","\uC55E\uB0A0\uC740 \uBBF8\uB9AC \uC5F0\uB77D\uBC1B\uC740 \uACB0\uC11D\uB9CC \uC801\uC744 \uC218 \uC788\uC2B5\uB2C8\uB2E4.");let i=n.attendance.findIndex(c=>c.date===e.date&&c.lesson===t&&c.branch===n.branch),s=n.attendance[i];if(!e.state){if(!s)return;n.attendance.splice(i,1),ke(n,"\uCD9C\uACB0",e.date+" "+t+" \uAE30\uB85D \uC9C0\uC6C0("+s.state+")");return}let a=s||{date:e.date,lesson:t,branch:n.branch};a.state=e.state,delete a.auto,delete a.reason,r&&(a.reason=r),s||n.attendance.unshift(a),ke(n,"\uCD9C\uACB0",e.date+" "+t+" "+e.state+(r?"("+r+")":""))}async function eT({branch:n,classroom:e,text:t}){ze(n);let r=on(n,e);G(r.length,"\uBC18 \uBA85\uB2E8\uC744 \uD655\uC778\uD558\uC138\uC694.");let i=String(t||"").split(/\r?\n/).map(M=>M.trim()).filter(Boolean);G(i.length&&i.length<=200,"\uD55C \uC904\uC5D0 \uD55C \uBA85\uC529, 200\uC904 \uC774\uD558\uB85C \uBD99\uC5EC \uB123\uC73C\uC138\uC694.");let s=new Map,a=[],c=[],u=[];for(let M of i){let k=M.replace(/\D/g,""),q=Dt(M.replace(/[0-9+()\-.,\t]/g," "));if(!q||k.length<4){u.push(M.slice(0,20));continue}let S=r.filter(L=>Dt(L.name)===q);S.length?S.length>1?c.push(q):s.set(S[0].id,k.slice(-4)):a.push(q)}let h=await Se(me,async M=>{let q=(await Promise.all([...s.keys()].map(S=>M.get(Te(n,"students",S))))).map(S=>S.data()).filter(S=>S&&S.classroom===e);for(let S of q){let L=s.get(S.id);S.tail!==L&&(S.tail=L,ke(S,"\uC785\uC2E4 \uD655\uC778","\uC804\uD654\uBC88\uD638 \uB4B7\uC790\uB9AC \uB4F1\uB85D"),M.set(Te(n,"students",S.id),S))}return q});for(let M of h)qe.set(M.id,M);let g=await ui(n,[e],h),w=on(n),b=(await On(n)).enabled?w:w.filter(M=>M.classroom===e),A=vh(b),C=b.filter((M,k)=>M.classroom===e&&As(M.tail)&&!A[k].startsWith("n:")).map(M=>M.name);return{saved:h.length,missing:a,ambiguous:c,invalid:u,dup:C,today:g}}async function tT(n){let e=d_.default.parse(n.replace(/^\uFEFF/,""),{skipEmptyLines:"greedy"}),[t,...r]=e.data;G(!e.errors.length&&t?.join(",")==="\uD559\uC0DD\uBC88\uD638,\uD3C9\uAC00\uAD6C\uBD84,\uC751\uC2DC\uC77C,\uC2DC\uD5D8\uBA85,\uACFC\uBAA9,\uCC28\uC218,\uD559\uAD50,\uAE30\uCD9C\uB144\uB3C4,\uC6D0\uC810\uC218,\uB9CC\uC810,\uBC31\uBD84\uC704,\uC751\uC2DC\uC778\uC6D0"&&r.length,"\uACF5\uD1B5 \uC131\uC801\uD45C CSV \uC591\uC2DD\uC744 \uD655\uC778\uD558\uC138\uC694.");let i=[...new Set(r.map(s=>s[0]))];return G(i.length<=200,"200\uBA85 \uC774\uD558\uC529 \uB098\uB204\uC5B4 \uC8FC\uC138\uC694."),Se(me,async s=>{let a=await Promise.all(i.map(h=>s.get(Uh(h)))),c=new Map(a.map(h=>[h.id,h.data()])),u=0;for(let[h,g,w,b,A,C,M,k,q,S,L,V]of r)u+=m_(c.get(h),{kind:g,date:w,title:b,subject:A,attempt:C,school:M,year:k,score:q,maximum:S,percentile:L,population:V,origin:"\uC131\uC801\uD45C"});for(let h of a)s.set(h.ref,c.get(h.id));return{saved:u,total:r.length}})}async function g_(n,e){if(n==="students")return[...qe.values()].sort((i,s)=>i.name.localeCompare(s.name,"ko"));if(n==="student"&&!e.action){let i=(await ot(Uh(e.id))).data();return G(i,"\uD559\uC0DD \uC18C\uC18D\uC744 \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694."),qe.set(e.id,i),i}if(n==="import")return tT(e.csv);if(n==="tails")return eT(e);if(n.startsWith("roster-"))return Fh(n,e);if(n==="intake"){let i=ze(e.branch),s="S"+(await ht(e.request)).slice(0,12).toUpperCase(),a=$t(e.name);G(a&&a.length<=50,"\uC774\uB984\uC744 \uD655\uC778\uD558\uC138\uC694.");let c=Te(i,"students",s),u=Lh(s,i,a,{track:e.track,target:e.target,intake:e.note,tail:Da(e.tail)});ke(u,"\uC2E0\uADDC\uC0C1\uB2F4",e.note||"\uC811\uC218");let h=await Se(me,async g=>{let w=await g.get(c);return w.exists()?w.data():(g.set(c,u),u)});return qe.set(s,h),{id:s}}let t=Uh(e.student);if(e.action==="enroll")return Mh(Nn(e.student).branch,[e.student],e.classroom);if(e.action==="leave")return Fh("roster-leave",{branch:Nn(e.student).branch,ids:[e.student],state:e.state,reason:e.reason});let r=await Se(me,async i=>{let s=(await i.get(t)).data();G(s,"\uD559\uC0DD \uC18C\uC18D\uC774 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4.");let a=s.branch,c=()=>{};if(n==="grade")m_(s,e);else if(n==="regrade")XE(s,e);else if(n==="application"){let u={...e,year:Number(e.year)},h=s.applications.find(g=>["school","campus","department","track","field","year"].every(w=>g[w]===u[w]));G((h?.revision||0)===u.revision,"\uB2E4\uB978 PC\uC5D0\uC11C \uC6D0\uC11C \uC815\uBCF4\uB97C \uBCC0\uACBD\uD588\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694."),delete u.report,delete u.from,Object.assign(u,{revision:u.revision+1,band:h?.band||(e.from==="placement"?"\uBC30\uCE58\uC0C1\uB2F4":"\uC9C1\uC811 \uB4F1\uB85D")}),h?Object.assign(h,u):s.applications.unshift(u),ke(s,"\uC9C0\uC6D0",u.school+" "+u.department+" \xB7 "+u.state)}else if(e.action==="attendance")ZE(s,e);else if(e.action==="profile")l_(s,e);else if(e.action==="link")await h_(s,e.placement);else if(e.action==="tail")s.tail=Da(e.tail),ke(s,"\uC785\uC2E4 \uD655\uC778",s.tail?"\uC804\uD654\uBC88\uD638 \uB4B7\uC790\uB9AC \uB4F1\uB85D":"\uC804\uD654\uBC88\uD638 \uB4B7\uC790\uB9AC \uC0AD\uC81C");else if(e.action==="note")ke(s,"\uC0C1\uB2F4",e.note);else if(e.action==="transfer"){G(we.branch==="\uBCF8\uBD80"&&ze(e.branch)!==a,"\uBCF8\uBD80\uC5D0\uC11C \uB2E4\uB978 \uBD84\uC6D0\uC73C\uB85C \uC774\uAD00\uD574 \uC8FC\uC138\uC694.");let u=Te(e.branch,"students",s.id),h=Na(e.branch,e.classroom);G(!(await i.get(u)).exists(),"\uC774\uAD00\uD560 \uD559\uC0DD\uBC88\uD638\uB97C \uD655\uC778\uD558\uC138\uC694."),s.status==="\uB4F1\uB85D"&&(c=await Ds(i,[s])),ke(s,"\uBD84\uC6D0 \uC774\uAD00",e.branch+" \xB7 "+e.note),s.placement&&(delete s.placement,ke(s,"\uC815\uBCF4 \uC218\uC815","\uBC30\uCE58\uC0C1\uB2F4 \uC5F0\uACB0 \uD574\uC81C(\uBD84\uC6D0 \uC774\uAD00)")),s.branch=e.branch,s.pin=tt(6),i.delete(t),s.classroom=h,s.status=h?"\uB4F1\uB85D":"\uC0C1\uB2F4",delete s.leave,ke(s,"\uC218\uAC15\uBC18",h||"\uBBF8\uBC30\uC815")}else throw Error("\uC694\uCCAD\uC744 \uD655\uC778\uD558\uC138\uC694.");return i.set(Te(s.branch,"students",s.id),s),c(),s});if(qe.set(r.id,r),["profile","tail","transfer"].includes(e.action)&&r.status==="\uB4F1\uB85D")return{today:await ui(r.branch,[r.classroom],[r])}}var xa=new Map;async function Bh(n){let e=await fetch("https://jjsjb88-alt.github.io/transfer-rates-dashboard/"+n);if(!e.ok)throw Error("\uACBD\uC7C1\uB960 \uC790\uB8CC \uC694\uCCAD \uC2E4\uD328");return e.text()}async function nT(n){if(n==="data.js"){let i=await Bh("data.js?v=20261217-pools");return JSON.parse(i.slice(i.indexOf("=")+1).trim().replace(/;$/,""))}let t=[...(await Bh("")).matchAll(/<script src="(data-2027[\w-]*\.js(?:\?[\w=-]+)?)"/g)].map(i=>i[1]);if(t[0]?.split("?")[0]!==n)throw Error("\uBAA8\uC9D1\uD45C \uD655\uC778 \uD544\uC694");let r={schools:{},records:[]};for(let i of await Promise.all(t.map(Bh))){let s=i.indexOf('{"schools":'),{schools:a,records:c}=JSON.parse(i.slice(s,i.indexOf("};",s)+1));if(!c.length||c.some(u=>!a[u.school]))throw Error("\uBAA8\uC9D1\uB2E8\uC704 \uBD88\uC77C\uCE58");r.records=r.records.filter(u=>!a[u.school]).concat(c),Object.assign(r.schools,a)}return r}async function rT({year:n,q:e,track:t,directory:r}){let i=n==="2027"?"data-2027.js":"data.js";xa.has(i)||xa.set(i,nT(i).catch(()=>{throw xa.delete(i),Error("\uACBD\uC7C1\uB960 \uC790\uB8CC\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.")}));let s=await xa.get(i);if(n==="2027"&&!e&&r){let u=[...new Set(s.records.filter(h=>h.track===(t==="\uC77C\uBC18"?"general":"bachelor")).map(h=>h.school))];return{schools:u,totals:Object.fromEntries(u.map(h=>[h,s.schools[h]?.totals]))}}let a=e.replaceAll("\uB300\uD559\uAD50","\uB300").replaceAll("\uC2DD\uC601","\uC2DD\uD488\uC601\uC591").trim().split(/\s+/),c=[];for(let u of s.records){if(u.track!==(t==="\uC77C\uBC18"?"general":"bachelor"))continue;let h=admissionLabels.describe(u.school,u.major,n,t),g=[u.school,u.major,u.division,u.field,h.name,...h.tags].join(" ");if(!a.every(V=>g.includes(V)))continue;let w=n==="2027",b=w?s.schools[u.school]:null,A=w?[u.seats,u.apps,u.rate]:u["y"+n.slice(2)];if(!A)continue;let[C,M,k]=A,q=n==="2026"?s.notices?.[u.notice]:null,S="y"+n.slice(2),L=w?u.seatText||u.kind&&u.kind+" "+C+"\uBA85":u[S+"Text"]||(u.pool?.[S]?"\uACF5\uB3D9 \uCD94\uC815 \xB7 "+C+"\uBA85":u.check?.includes(S)?"\uC120\uBC1C \uBC29\uC2DD \uBBF8\uD655\uC778":"");c.push({school:u.school,major:u.major,seats:C,seatText:L,apps:M,rate:k,asof:b?.asOf||"",guide:b?.guide||q?.source||"",note:w?u.note||b?.note:q?.text})}return{year:n,track:t,total:c.length,rows:c.slice(0,100)}}async function iT(n){let e=["\uC785\uC2DC\uC815\uBCF4","\uAE30\uCD9C\uBD84\uC11D","\uBB38\uC81C\xB7\uD574\uC124","\uC218\uC5C5\uC790\uB8CC","\uBAA8\uC758\uACE0\uC0AC","\uBC30\uCE58\uC0C1\uB2F4","\uBD84\uC6D0\uC6B4\uC601"],t=Rt(me,"academyLibrary");if(n.title){G(!n.bytes&&/^https:\/\//i.test(n.url),"\uD30C\uC77C\uC740 \uC0AC\uB0B4 \uB4DC\uB77C\uC774\uBE0C\uC5D0 \uC62C\uB9AC\uACE0 https \uB9C1\uD06C\uB97C \uB4F1\uB85D\uD558\uC138\uC694.");let r=rn(t,await ht(n.url));return Se(me,async i=>(await i.get(r)).exists()?{saved:!1}:(i.set(r,{title:n.title,year:n.year,category:n.category,url:n.url,branch:we.branch}),{saved:!0}))}return{groups:e,tools:[],rows:(await zt(t)).docs.map(r=>r.data()).filter(r=>/^https:\/\//.test(r.url))}}async function sT(n,e,t){let[r,i]=n.replace(/^\/api\//,"").split("?"),s=e??Object.fromEntries(new URLSearchParams(i));if(r==="session")return Tg();if(r==="login")return Eg(s);if(r==="logout")return Rs();if(r==="join"||r.startsWith("student/"))return Hg(r,e,t);if(G(we,"\uBA3C\uC800 \uB85C\uADF8\uC778\uD558\uC138\uC694."),r==="kiosk-config")return s.enabled===void 0?Vg(s.branch):Lg(s.branch,s.enabled);if(r==="kiosk-pair")return Fg(s.branch,{renew:s.renew===!0});if(r==="diary"){let a=await fetch("./diary.enc",{cache:"no-cache"});if(!a.ok)throw Error("\uC77C\uC815 \uC790\uB8CC\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.");return yc(await a.text(),we.dailyKey)}return r==="daily-settings"?{key:we.dailyKey}:r==="class/close"?(await Ch("close",s),t_(s.branch,s.classroom,s.date)):r==="class/absent"?r_(s):r==="class/sweep"?n_(s.branch):r.startsWith("class/")?Ch(r.slice(6),s):r==="materials"?s.tools?{tools:[]}:iT(s):r==="admissions"?rT(s):g_(r,s)}window.Academy={api:sT,qr:Wg,diary:Sa,kiosk:{watch:Bg,rotate:qg,claim:Ug,every:Sh,pairMs:Rh},generator:n=>bg(n||new URLSearchParams({branch:we.branch==="\uBCF8\uBD80"?Dn[0]:we.branch}))};window.addEventListener("pageshow",n=>{n.persisted&&location.reload()});})();
