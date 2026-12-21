(()=>{var Xg=Object.create;var sd=Object.defineProperty;var Zg=Object.getOwnPropertyDescriptor;var e_=Object.getOwnPropertyNames;var t_=Object.getPrototypeOf,n_=Object.prototype.hasOwnProperty;var od=(n,e)=>()=>(e||n((e={exports:{}}).exports,e),e.exports);var r_=(n,e,t,r)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of e_(e))!n_.call(n,i)&&i!==t&&sd(n,i,{get:()=>e[i],enumerable:!(r=Zg(e,i))||r.enumerable});return n};var ad=(n,e,t)=>(t=n!=null?Xg(t_(n)):{},r_(e||!n||!n.__esModule?sd(t,"default",{value:n,enumerable:!0}):t,n));var lg=od((cg,ug)=>{var ag=(function(){var n=function(O,U){var L=236,N=17,v=O,m=t[U],d=null,f=0,y=null,g=[],T={},E=function(V,C){f=v*4+17,d=(function(S){for(var x=new Array(S),D=0;D<S;D+=1){x[D]=new Array(S);for(var z=0;z<S;z+=1)x[D][z]=null}return x})(f),Q(0,0),Q(f-7,0),Q(0,f-7),G(),oe(),ne(V,C),v>=7&&de(V),y==null&&(y=Te(v,m,g)),ae(y,C)},Q=function(V,C){for(var S=-1;S<=7;S+=1)if(!(V+S<=-1||f<=V+S))for(var x=-1;x<=7;x+=1)C+x<=-1||f<=C+x||(0<=S&&S<=6&&(x==0||x==6)||0<=x&&x<=6&&(S==0||S==6)||2<=S&&S<=4&&2<=x&&x<=4?d[V+S][C+x]=!0:d[V+S][C+x]=!1)},K=function(){for(var V=0,C=0,S=0;S<8;S+=1){E(!0,S);var x=i.getLostPoint(T);(S==0||V>x)&&(V=x,C=S)}return C},oe=function(){for(var V=8;V<f-8;V+=1)d[V][6]==null&&(d[V][6]=V%2==0);for(var C=8;C<f-8;C+=1)d[6][C]==null&&(d[6][C]=C%2==0)},G=function(){for(var V=i.getPatternPosition(v),C=0;C<V.length;C+=1)for(var S=0;S<V.length;S+=1){var x=V[C],D=V[S];if(d[x][D]==null)for(var z=-2;z<=2;z+=1)for(var Y=-2;Y<=2;Y+=1)z==-2||z==2||Y==-2||Y==2||z==0&&Y==0?d[x+z][D+Y]=!0:d[x+z][D+Y]=!1}},de=function(V){for(var C=i.getBCHTypeNumber(v),S=0;S<18;S+=1){var x=!V&&(C>>S&1)==1;d[Math.floor(S/3)][S%3+f-8-3]=x}for(var S=0;S<18;S+=1){var x=!V&&(C>>S&1)==1;d[S%3+f-8-3][Math.floor(S/3)]=x}},ne=function(V,C){for(var S=m<<3|C,x=i.getBCHTypeInfo(S),D=0;D<15;D+=1){var z=!V&&(x>>D&1)==1;D<6?d[D][8]=z:D<8?d[D+1][8]=z:d[f-15+D][8]=z}for(var D=0;D<15;D+=1){var z=!V&&(x>>D&1)==1;D<8?d[8][f-D-1]=z:D<9?d[8][15-D-1+1]=z:d[8][15-D-1]=z}d[f-8][8]=!V},ae=function(V,C){for(var S=-1,x=f-1,D=7,z=0,Y=i.getMaskFunction(C),W=f-1;W>0;W-=2)for(W==6&&(W-=1);;){for(var re=0;re<2;re+=1)if(d[x][W-re]==null){var ee=!1;z<V.length&&(ee=(V[z]>>>D&1)==1);var Z=Y(x,W-re);Z&&(ee=!ee),d[x][W-re]=ee,D-=1,D==-1&&(z+=1,D=7)}if(x+=S,x<0||f<=x){x-=S,S=-S;break}}},J=function(V,C){for(var S=0,x=0,D=0,z=new Array(C.length),Y=new Array(C.length),W=0;W<C.length;W+=1){var re=C[W].dataCount,ee=C[W].totalCount-re;x=Math.max(x,re),D=Math.max(D,ee),z[W]=new Array(re);for(var Z=0;Z<z[W].length;Z+=1)z[W][Z]=255&V.getBuffer()[Z+S];S+=re;var he=i.getErrorCorrectPolynomial(ee),pe=a(z[W],he.getLength()-1),Re=pe.mod(he);Y[W]=new Array(he.getLength()-1);for(var Z=0;Z<Y[W].length;Z+=1){var at=Z+Re.getLength()-Y[W].length;Y[W][Z]=at>=0?Re.getAt(at):0}}for(var Ee=0,Z=0;Z<C.length;Z+=1)Ee+=C[Z].totalCount;for(var ke=new Array(Ee),Pe=0,Z=0;Z<x;Z+=1)for(var W=0;W<C.length;W+=1)Z<z[W].length&&(ke[Pe]=z[W][Z],Pe+=1);for(var Z=0;Z<D;Z+=1)for(var W=0;W<C.length;W+=1)Z<Y[W].length&&(ke[Pe]=Y[W][Z],Pe+=1);return ke},Te=function(V,C,S){for(var x=c.getRSBlocks(V,C),D=l(),z=0;z<S.length;z+=1){var Y=S[z];D.put(Y.getMode(),4),D.put(Y.getLength(),i.getLengthInBits(Y.getMode(),V)),Y.write(D)}for(var W=0,z=0;z<x.length;z+=1)W+=x[z].dataCount;if(D.getLengthInBits()>W*8)throw"code length overflow. ("+D.getLengthInBits()+">"+W*8+")";for(D.getLengthInBits()+4<=W*8&&D.put(0,4);D.getLengthInBits()%8!=0;)D.putBit(!1);for(;!(D.getLengthInBits()>=W*8||(D.put(L,8),D.getLengthInBits()>=W*8));)D.put(N,8);return J(D,x)};T.addData=function(V,C){C=C||"Byte";var S=null;switch(C){case"Numeric":S=h(V);break;case"Alphanumeric":S=_(V);break;case"Byte":S=I(V);break;case"Kanji":S=A(V);break;default:throw"mode:"+C}g.push(S),y=null},T.isDark=function(V,C){if(V<0||f<=V||C<0||f<=C)throw V+","+C;return d[V][C]},T.getModuleCount=function(){return f},T.make=function(){if(v<1){for(var V=1;V<40;V++){for(var C=c.getRSBlocks(V,m),S=l(),x=0;x<g.length;x++){var D=g[x];S.put(D.getMode(),4),S.put(D.getLength(),i.getLengthInBits(D.getMode(),V)),D.write(S)}for(var z=0,x=0;x<C.length;x++)z+=C[x].dataCount;if(S.getLengthInBits()<=z*8)break}v=V}E(!1,K())},T.createTableTag=function(V,C){V=V||2,C=typeof C>"u"?V*4:C;var S="";S+='<table style="',S+=" border-width: 0px; border-style: none;",S+=" border-collapse: collapse;",S+=" padding: 0px; margin: "+C+"px;",S+='">',S+="<tbody>";for(var x=0;x<T.getModuleCount();x+=1){S+="<tr>";for(var D=0;D<T.getModuleCount();D+=1)S+='<td style="',S+=" border-width: 0px; border-style: none;",S+=" border-collapse: collapse;",S+=" padding: 0px; margin: 0px;",S+=" width: "+V+"px;",S+=" height: "+V+"px;",S+=" background-color: ",S+=T.isDark(x,D)?"#000000":"#ffffff",S+=";",S+='"/>';S+="</tr>"}return S+="</tbody>",S+="</table>",S},T.createSvgTag=function(V,C,S,x){var D={};typeof arguments[0]=="object"&&(D=arguments[0],V=D.cellSize,C=D.margin,S=D.alt,x=D.title),V=V||2,C=typeof C>"u"?V*4:C,S=typeof S=="string"?{text:S}:S||{},S.text=S.text||null,S.id=S.text?S.id||"qrcode-description":null,x=typeof x=="string"?{text:x}:x||{},x.text=x.text||null,x.id=x.text?x.id||"qrcode-title":null;var z=T.getModuleCount()*V+C*2,Y,W,re,ee,Z="",he;for(he="l"+V+",0 0,"+V+" -"+V+",0 0,-"+V+"z ",Z+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',Z+=D.scalable?"":' width="'+z+'px" height="'+z+'px"',Z+=' viewBox="0 0 '+z+" "+z+'" ',Z+=' preserveAspectRatio="xMinYMin meet"',Z+=x.text||S.text?' role="img" aria-labelledby="'+we([x.id,S.id].join(" ").trim())+'"':"",Z+=">",Z+=x.text?'<title id="'+we(x.id)+'">'+we(x.text)+"</title>":"",Z+=S.text?'<description id="'+we(S.id)+'">'+we(S.text)+"</description>":"",Z+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',Z+='<path d="',re=0;re<T.getModuleCount();re+=1)for(ee=re*V+C,Y=0;Y<T.getModuleCount();Y+=1)T.isDark(re,Y)&&(W=Y*V+C,Z+="M"+W+","+ee+he);return Z+='" stroke="transparent" fill="black"/>',Z+="</svg>",Z},T.createDataURL=function(V,C){V=V||2,C=typeof C>"u"?V*4:C;var S=T.getModuleCount()*V+C*2,x=C,D=S-C;return q(S,S,function(z,Y){if(x<=z&&z<D&&x<=Y&&Y<D){var W=Math.floor((z-x)/V),re=Math.floor((Y-x)/V);return T.isDark(re,W)?0:1}else return 1})},T.createImgTag=function(V,C,S){V=V||2,C=typeof C>"u"?V*4:C;var x=T.getModuleCount()*V+C*2,D="";return D+="<img",D+=' src="',D+=T.createDataURL(V,C),D+='"',D+=' width="',D+=x,D+='"',D+=' height="',D+=x,D+='"',S&&(D+=' alt="',D+=we(S),D+='"'),D+="/>",D};var we=function(V){for(var C="",S=0;S<V.length;S+=1){var x=V.charAt(S);switch(x){case"<":C+="&lt;";break;case">":C+="&gt;";break;case"&":C+="&amp;";break;case'"':C+="&quot;";break;default:C+=x;break}}return C},Ne=function(V){var C=1;V=typeof V>"u"?C*2:V;var S=T.getModuleCount()*C+V*2,x=V,D=S-V,z,Y,W,re,ee,Z={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},he={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},pe="";for(z=0;z<S;z+=2){for(W=Math.floor((z-x)/C),re=Math.floor((z+1-x)/C),Y=0;Y<S;Y+=1)ee="\u2588",x<=Y&&Y<D&&x<=z&&z<D&&T.isDark(W,Math.floor((Y-x)/C))&&(ee=" "),x<=Y&&Y<D&&x<=z+1&&z+1<D&&T.isDark(re,Math.floor((Y-x)/C))?ee+=" ":ee+="\u2588",pe+=V<1&&z+1>=D?he[ee]:Z[ee];pe+=`
`}return S%2&&V>0?pe.substring(0,pe.length-S-1)+Array(S+1).join("\u2580"):pe.substring(0,pe.length-1)};return T.createASCII=function(V,C){if(V=V||1,V<2)return Ne(C);V-=1,C=typeof C>"u"?V*2:C;var S=T.getModuleCount()*V+C*2,x=C,D=S-C,z,Y,W,re,ee=Array(V+1).join("\u2588\u2588"),Z=Array(V+1).join("  "),he="",pe="";for(z=0;z<S;z+=1){for(W=Math.floor((z-x)/V),pe="",Y=0;Y<S;Y+=1)re=1,x<=Y&&Y<D&&x<=z&&z<D&&T.isDark(W,Math.floor((Y-x)/V))&&(re=0),pe+=re?ee:Z;for(W=0;W<V;W+=1)he+=pe+`
`}return he.substring(0,he.length-1)},T.renderTo2dContext=function(V,C){C=C||2;for(var S=T.getModuleCount(),x=0;x<S;x++)for(var D=0;D<S;D++)V.fillStyle=T.isDark(x,D)?"black":"white",V.fillRect(x*C,D*C,C,C)},T};n.stringToBytesFuncs={default:function(O){for(var U=[],L=0;L<O.length;L+=1){var N=O.charCodeAt(L);U.push(N&255)}return U}},n.stringToBytes=n.stringToBytesFuncs.default,n.createStringToBytes=function(O,U){var L=(function(){for(var v=B(O),m=function(){var oe=v.read();if(oe==-1)throw"eof";return oe},d=0,f={};;){var y=v.read();if(y==-1)break;var g=m(),T=m(),E=m(),Q=String.fromCharCode(y<<8|g),K=T<<8|E;f[Q]=K,d+=1}if(d!=U)throw d+" != "+U;return f})(),N=63;return function(v){for(var m=[],d=0;d<v.length;d+=1){var f=v.charCodeAt(d);if(f<128)m.push(f);else{var y=L[v.charAt(d)];typeof y=="number"?(y&255)==y?m.push(y):(m.push(y>>>8),m.push(y&255)):m.push(N)}}return m}};var e={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},t={L:1,M:0,Q:3,H:2},r={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},i=(function(){var O=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],U=1335,L=7973,N=21522,v={},m=function(d){for(var f=0;d!=0;)f+=1,d>>>=1;return f};return v.getBCHTypeInfo=function(d){for(var f=d<<10;m(f)-m(U)>=0;)f^=U<<m(f)-m(U);return(d<<10|f)^N},v.getBCHTypeNumber=function(d){for(var f=d<<12;m(f)-m(L)>=0;)f^=L<<m(f)-m(L);return d<<12|f},v.getPatternPosition=function(d){return O[d-1]},v.getMaskFunction=function(d){switch(d){case r.PATTERN000:return function(f,y){return(f+y)%2==0};case r.PATTERN001:return function(f,y){return f%2==0};case r.PATTERN010:return function(f,y){return y%3==0};case r.PATTERN011:return function(f,y){return(f+y)%3==0};case r.PATTERN100:return function(f,y){return(Math.floor(f/2)+Math.floor(y/3))%2==0};case r.PATTERN101:return function(f,y){return f*y%2+f*y%3==0};case r.PATTERN110:return function(f,y){return(f*y%2+f*y%3)%2==0};case r.PATTERN111:return function(f,y){return(f*y%3+(f+y)%2)%2==0};default:throw"bad maskPattern:"+d}},v.getErrorCorrectPolynomial=function(d){for(var f=a([1],0),y=0;y<d;y+=1)f=f.multiply(a([1,s.gexp(y)],0));return f},v.getLengthInBits=function(d,f){if(1<=f&&f<10)switch(d){case e.MODE_NUMBER:return 10;case e.MODE_ALPHA_NUM:return 9;case e.MODE_8BIT_BYTE:return 8;case e.MODE_KANJI:return 8;default:throw"mode:"+d}else if(f<27)switch(d){case e.MODE_NUMBER:return 12;case e.MODE_ALPHA_NUM:return 11;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 10;default:throw"mode:"+d}else if(f<41)switch(d){case e.MODE_NUMBER:return 14;case e.MODE_ALPHA_NUM:return 13;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 12;default:throw"mode:"+d}else throw"type:"+f},v.getLostPoint=function(d){for(var f=d.getModuleCount(),y=0,g=0;g<f;g+=1)for(var T=0;T<f;T+=1){for(var E=0,Q=d.isDark(g,T),K=-1;K<=1;K+=1)if(!(g+K<0||f<=g+K))for(var oe=-1;oe<=1;oe+=1)T+oe<0||f<=T+oe||K==0&&oe==0||Q==d.isDark(g+K,T+oe)&&(E+=1);E>5&&(y+=3+E-5)}for(var g=0;g<f-1;g+=1)for(var T=0;T<f-1;T+=1){var G=0;d.isDark(g,T)&&(G+=1),d.isDark(g+1,T)&&(G+=1),d.isDark(g,T+1)&&(G+=1),d.isDark(g+1,T+1)&&(G+=1),(G==0||G==4)&&(y+=3)}for(var g=0;g<f;g+=1)for(var T=0;T<f-6;T+=1)d.isDark(g,T)&&!d.isDark(g,T+1)&&d.isDark(g,T+2)&&d.isDark(g,T+3)&&d.isDark(g,T+4)&&!d.isDark(g,T+5)&&d.isDark(g,T+6)&&(y+=40);for(var T=0;T<f;T+=1)for(var g=0;g<f-6;g+=1)d.isDark(g,T)&&!d.isDark(g+1,T)&&d.isDark(g+2,T)&&d.isDark(g+3,T)&&d.isDark(g+4,T)&&!d.isDark(g+5,T)&&d.isDark(g+6,T)&&(y+=40);for(var de=0,T=0;T<f;T+=1)for(var g=0;g<f;g+=1)d.isDark(g,T)&&(de+=1);var ne=Math.abs(100*de/f/f-50)/5;return y+=ne*10,y},v})(),s=(function(){for(var O=new Array(256),U=new Array(256),L=0;L<8;L+=1)O[L]=1<<L;for(var L=8;L<256;L+=1)O[L]=O[L-4]^O[L-5]^O[L-6]^O[L-8];for(var L=0;L<255;L+=1)U[O[L]]=L;var N={};return N.glog=function(v){if(v<1)throw"glog("+v+")";return U[v]},N.gexp=function(v){for(;v<0;)v+=255;for(;v>=256;)v-=255;return O[v]},N})();function a(O,U){if(typeof O.length>"u")throw O.length+"/"+U;var L=(function(){for(var v=0;v<O.length&&O[v]==0;)v+=1;for(var m=new Array(O.length-v+U),d=0;d<O.length-v;d+=1)m[d]=O[d+v];return m})(),N={};return N.getAt=function(v){return L[v]},N.getLength=function(){return L.length},N.multiply=function(v){for(var m=new Array(N.getLength()+v.getLength()-1),d=0;d<N.getLength();d+=1)for(var f=0;f<v.getLength();f+=1)m[d+f]^=s.gexp(s.glog(N.getAt(d))+s.glog(v.getAt(f)));return a(m,0)},N.mod=function(v){if(N.getLength()-v.getLength()<0)return N;for(var m=s.glog(N.getAt(0))-s.glog(v.getAt(0)),d=new Array(N.getLength()),f=0;f<N.getLength();f+=1)d[f]=N.getAt(f);for(var f=0;f<v.getLength();f+=1)d[f]^=s.gexp(s.glog(v.getAt(f))+m);return a(d,0).mod(v)},N}var c=(function(){var O=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],U=function(v,m){var d={};return d.totalCount=v,d.dataCount=m,d},L={},N=function(v,m){switch(m){case t.L:return O[(v-1)*4+0];case t.M:return O[(v-1)*4+1];case t.Q:return O[(v-1)*4+2];case t.H:return O[(v-1)*4+3];default:return}};return L.getRSBlocks=function(v,m){var d=N(v,m);if(typeof d>"u")throw"bad rs block @ typeNumber:"+v+"/errorCorrectionLevel:"+m;for(var f=d.length/3,y=[],g=0;g<f;g+=1)for(var T=d[g*3+0],E=d[g*3+1],Q=d[g*3+2],K=0;K<T;K+=1)y.push(U(E,Q));return y},L})(),l=function(){var O=[],U=0,L={};return L.getBuffer=function(){return O},L.getAt=function(N){var v=Math.floor(N/8);return(O[v]>>>7-N%8&1)==1},L.put=function(N,v){for(var m=0;m<v;m+=1)L.putBit((N>>>v-m-1&1)==1)},L.getLengthInBits=function(){return U},L.putBit=function(N){var v=Math.floor(U/8);O.length<=v&&O.push(0),N&&(O[v]|=128>>>U%8),U+=1},L},h=function(O){var U=e.MODE_NUMBER,L=O,N={};N.getMode=function(){return U},N.getLength=function(d){return L.length},N.write=function(d){for(var f=L,y=0;y+2<f.length;)d.put(v(f.substring(y,y+3)),10),y+=3;y<f.length&&(f.length-y==1?d.put(v(f.substring(y,y+1)),4):f.length-y==2&&d.put(v(f.substring(y,y+2)),7))};var v=function(d){for(var f=0,y=0;y<d.length;y+=1)f=f*10+m(d.charAt(y));return f},m=function(d){if("0"<=d&&d<="9")return d.charCodeAt(0)-48;throw"illegal char :"+d};return N},_=function(O){var U=e.MODE_ALPHA_NUM,L=O,N={};N.getMode=function(){return U},N.getLength=function(m){return L.length},N.write=function(m){for(var d=L,f=0;f+1<d.length;)m.put(v(d.charAt(f))*45+v(d.charAt(f+1)),11),f+=2;f<d.length&&m.put(v(d.charAt(f)),6)};var v=function(m){if("0"<=m&&m<="9")return m.charCodeAt(0)-48;if("A"<=m&&m<="Z")return m.charCodeAt(0)-65+10;switch(m){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+m}};return N},I=function(O){var U=e.MODE_8BIT_BYTE,L=O,N=n.stringToBytes(O),v={};return v.getMode=function(){return U},v.getLength=function(m){return N.length},v.write=function(m){for(var d=0;d<N.length;d+=1)m.put(N[d],8)},v},A=function(O){var U=e.MODE_KANJI,L=O,N=n.stringToBytesFuncs.SJIS;if(!N)throw"sjis not supported.";(function(d,f){var y=N(d);if(y.length!=2||(y[0]<<8|y[1])!=f)throw"sjis not supported."})("\u53CB",38726);var v=N(O),m={};return m.getMode=function(){return U},m.getLength=function(d){return~~(v.length/2)},m.write=function(d){for(var f=v,y=0;y+1<f.length;){var g=(255&f[y])<<8|255&f[y+1];if(33088<=g&&g<=40956)g-=33088;else if(57408<=g&&g<=60351)g-=49472;else throw"illegal char at "+(y+1)+"/"+g;g=(g>>>8&255)*192+(g&255),d.put(g,13),y+=2}if(y<f.length)throw"illegal char at "+(y+1)},m},P=function(){var O=[],U={};return U.writeByte=function(L){O.push(L&255)},U.writeShort=function(L){U.writeByte(L),U.writeByte(L>>>8)},U.writeBytes=function(L,N,v){N=N||0,v=v||L.length;for(var m=0;m<v;m+=1)U.writeByte(L[m+N])},U.writeString=function(L){for(var N=0;N<L.length;N+=1)U.writeByte(L.charCodeAt(N))},U.toByteArray=function(){return O},U.toString=function(){var L="";L+="[";for(var N=0;N<O.length;N+=1)N>0&&(L+=","),L+=O[N];return L+="]",L},U},R=function(){var O=0,U=0,L=0,N="",v={},m=function(f){N+=String.fromCharCode(d(f&63))},d=function(f){if(!(f<0)){if(f<26)return 65+f;if(f<52)return 97+(f-26);if(f<62)return 48+(f-52);if(f==62)return 43;if(f==63)return 47}throw"n:"+f};return v.writeByte=function(f){for(O=O<<8|f&255,U+=8,L+=1;U>=6;)m(O>>>U-6),U-=6},v.flush=function(){if(U>0&&(m(O<<6-U),O=0,U=0),L%3!=0)for(var f=3-L%3,y=0;y<f;y+=1)N+="="},v.toString=function(){return N},v},B=function(O){var U=O,L=0,N=0,v=0,m={};m.read=function(){for(;v<8;){if(L>=U.length){if(v==0)return-1;throw"unexpected end of file./"+v}var f=U.charAt(L);if(L+=1,f=="=")return v=0,-1;if(f.match(/^\s$/))continue;N=N<<6|d(f.charCodeAt(0)),v+=6}var y=N>>>v-8&255;return v-=8,y};var d=function(f){if(65<=f&&f<=90)return f-65;if(97<=f&&f<=122)return f-97+26;if(48<=f&&f<=57)return f-48+52;if(f==43)return 62;if(f==47)return 63;throw"c:"+f};return m},M=function(O,U){var L=O,N=U,v=new Array(O*U),m={};m.setPixel=function(g,T,E){v[T*L+g]=E},m.write=function(g){g.writeString("GIF87a"),g.writeShort(L),g.writeShort(N),g.writeByte(128),g.writeByte(0),g.writeByte(0),g.writeByte(0),g.writeByte(0),g.writeByte(0),g.writeByte(255),g.writeByte(255),g.writeByte(255),g.writeString(","),g.writeShort(0),g.writeShort(0),g.writeShort(L),g.writeShort(N),g.writeByte(0);var T=2,E=f(T);g.writeByte(T);for(var Q=0;E.length-Q>255;)g.writeByte(255),g.writeBytes(E,Q,255),Q+=255;g.writeByte(E.length-Q),g.writeBytes(E,Q,E.length-Q),g.writeByte(0),g.writeString(";")};var d=function(g){var T=g,E=0,Q=0,K={};return K.write=function(oe,G){if(oe>>>G)throw"length over";for(;E+G>=8;)T.writeByte(255&(oe<<E|Q)),G-=8-E,oe>>>=8-E,Q=0,E=0;Q=oe<<E|Q,E=E+G},K.flush=function(){E>0&&T.writeByte(Q)},K},f=function(g){for(var T=1<<g,E=(1<<g)+1,Q=g+1,K=y(),oe=0;oe<T;oe+=1)K.add(String.fromCharCode(oe));K.add(String.fromCharCode(T)),K.add(String.fromCharCode(E));var G=P(),de=d(G);de.write(T,Q);var ne=0,ae=String.fromCharCode(v[ne]);for(ne+=1;ne<v.length;){var J=String.fromCharCode(v[ne]);ne+=1,K.contains(ae+J)?ae=ae+J:(de.write(K.indexOf(ae),Q),K.size()<4095&&(K.size()==1<<Q&&(Q+=1),K.add(ae+J)),ae=J)}return de.write(K.indexOf(ae),Q),de.write(E,Q),de.flush(),G.toByteArray()},y=function(){var g={},T=0,E={};return E.add=function(Q){if(E.contains(Q))throw"dup key:"+Q;g[Q]=T,T+=1},E.size=function(){return T},E.indexOf=function(Q){return g[Q]},E.contains=function(Q){return typeof g[Q]<"u"},E};return m},q=function(O,U,L){for(var N=M(O,U),v=0;v<U;v+=1)for(var m=0;m<O;m+=1)N.setPixel(m,v,L(m,v));var d=P();N.write(d);for(var f=R(),y=d.toByteArray(),g=0;g<y.length;g+=1)f.writeByte(y[g]);return f.flush(),"data:image/gif;base64,"+f};return n})();(function(){ag.stringToBytesFuncs["UTF-8"]=function(n){function e(t){for(var r=[],i=0;i<t.length;i++){var s=t.charCodeAt(i);s<128?r.push(s):s<2048?r.push(192|s>>6,128|s&63):s<55296||s>=57344?r.push(224|s>>12,128|s>>6&63,128|s&63):(i++,s=65536+((s&1023)<<10|t.charCodeAt(i)&1023),r.push(240|s>>18,128|s>>12&63,128|s>>6&63,128|s&63))}return r}return e(n)}})();(function(n){typeof define=="function"&&define.amd?define([],n):typeof cg=="object"&&(ug.exports=n())})(function(){return ag})});var bg=od((hh,dh)=>{/* @license
Papa Parse
v5.5.3
https://github.com/mholt/PapaParse
License: MIT
*/((n,e)=>{typeof define=="function"&&define.amd?define([],e):typeof dh=="object"&&typeof hh<"u"?dh.exports=e():n.Papa=e()})(hh,function n(){var e=typeof self<"u"?self:typeof window<"u"?window:e!==void 0?e:{},t,r=!e.document&&!!e.postMessage,i=e.IS_PAPA_WORKER||!1,s={},a=0,c={};function l(v){this._handle=null,this._finished=!1,this._completed=!1,this._halted=!1,this._input=null,this._baseIndex=0,this._partialLine="",this._rowCount=0,this._start=0,this._nextChunk=null,this.isFirstChunk=!0,this._completeResults={data:[],errors:[],meta:{}},function(m){var d=U(m);d.chunkSize=parseInt(d.chunkSize),m.step||m.chunk||(d.chunkSize=null),this._handle=new P(d),(this._handle.streamer=this)._config=d}.call(this,v),this.parseChunk=function(m,d){var f=parseInt(this._config.skipFirstNLines)||0;if(this.isFirstChunk&&0<f){let g=this._config.newline;g||(y=this._config.quoteChar||'"',g=this._handle.guessLineEndings(m,y)),m=[...m.split(g).slice(f)].join(g)}this.isFirstChunk&&N(this._config.beforeFirstChunk)&&(y=this._config.beforeFirstChunk(m))!==void 0&&(m=y),this.isFirstChunk=!1,this._halted=!1;var f=this._partialLine+m,y=(this._partialLine="",this._handle.parse(f,this._baseIndex,!this._finished));if(!this._handle.paused()&&!this._handle.aborted()){if(m=y.meta.cursor,f=(this._finished||(this._partialLine=f.substring(m-this._baseIndex),this._baseIndex=m),y&&y.data&&(this._rowCount+=y.data.length),this._finished||this._config.preview&&this._rowCount>=this._config.preview),i)e.postMessage({results:y,workerId:c.WORKER_ID,finished:f});else if(N(this._config.chunk)&&!d){if(this._config.chunk(y,this._handle),this._handle.paused()||this._handle.aborted())return void(this._halted=!0);this._completeResults=y=void 0}return this._config.step||this._config.chunk||(this._completeResults.data=this._completeResults.data.concat(y.data),this._completeResults.errors=this._completeResults.errors.concat(y.errors),this._completeResults.meta=y.meta),this._completed||!f||!N(this._config.complete)||y&&y.meta.aborted||(this._config.complete(this._completeResults,this._input),this._completed=!0),f||y&&y.meta.paused||this._nextChunk(),y}this._halted=!0},this._sendError=function(m){N(this._config.error)?this._config.error(m):i&&this._config.error&&e.postMessage({workerId:c.WORKER_ID,error:m,finished:!1})}}function h(v){var m;(v=v||{}).chunkSize||(v.chunkSize=c.RemoteChunkSize),l.call(this,v),this._nextChunk=r?function(){this._readChunk(),this._chunkLoaded()}:function(){this._readChunk()},this.stream=function(d){this._input=d,this._nextChunk()},this._readChunk=function(){if(this._finished)this._chunkLoaded();else{if(m=new XMLHttpRequest,this._config.withCredentials&&(m.withCredentials=this._config.withCredentials),r||(m.onload=L(this._chunkLoaded,this),m.onerror=L(this._chunkError,this)),m.open(this._config.downloadRequestBody?"POST":"GET",this._input,!r),this._config.downloadRequestHeaders){var d,f=this._config.downloadRequestHeaders;for(d in f)m.setRequestHeader(d,f[d])}var y;this._config.chunkSize&&(y=this._start+this._config.chunkSize-1,m.setRequestHeader("Range","bytes="+this._start+"-"+y));try{m.send(this._config.downloadRequestBody)}catch(g){this._chunkError(g.message)}r&&m.status===0&&this._chunkError()}},this._chunkLoaded=function(){m.readyState===4&&(m.status<200||400<=m.status?this._chunkError():(this._start+=this._config.chunkSize||m.responseText.length,this._finished=!this._config.chunkSize||this._start>=(d=>(d=d.getResponseHeader("Content-Range"))!==null?parseInt(d.substring(d.lastIndexOf("/")+1)):-1)(m),this.parseChunk(m.responseText)))},this._chunkError=function(d){d=m.statusText||d,this._sendError(new Error(d))}}function _(v){(v=v||{}).chunkSize||(v.chunkSize=c.LocalChunkSize),l.call(this,v);var m,d,f=typeof FileReader<"u";this.stream=function(y){this._input=y,d=y.slice||y.webkitSlice||y.mozSlice,f?((m=new FileReader).onload=L(this._chunkLoaded,this),m.onerror=L(this._chunkError,this)):m=new FileReaderSync,this._nextChunk()},this._nextChunk=function(){this._finished||this._config.preview&&!(this._rowCount<this._config.preview)||this._readChunk()},this._readChunk=function(){var y=this._input,g=(this._config.chunkSize&&(g=Math.min(this._start+this._config.chunkSize,this._input.size),y=d.call(y,this._start,g)),m.readAsText(y,this._config.encoding));f||this._chunkLoaded({target:{result:g}})},this._chunkLoaded=function(y){this._start+=this._config.chunkSize,this._finished=!this._config.chunkSize||this._start>=this._input.size,this.parseChunk(y.target.result)},this._chunkError=function(){this._sendError(m.error)}}function I(v){var m;l.call(this,v=v||{}),this.stream=function(d){return m=d,this._nextChunk()},this._nextChunk=function(){var d,f;if(!this._finished)return d=this._config.chunkSize,m=d?(f=m.substring(0,d),m.substring(d)):(f=m,""),this._finished=!m,this.parseChunk(f)}}function A(v){l.call(this,v=v||{});var m=[],d=!0,f=!1;this.pause=function(){l.prototype.pause.apply(this,arguments),this._input.pause()},this.resume=function(){l.prototype.resume.apply(this,arguments),this._input.resume()},this.stream=function(y){this._input=y,this._input.on("data",this._streamData),this._input.on("end",this._streamEnd),this._input.on("error",this._streamError)},this._checkIsFinished=function(){f&&m.length===1&&(this._finished=!0)},this._nextChunk=function(){this._checkIsFinished(),m.length?this.parseChunk(m.shift()):d=!0},this._streamData=L(function(y){try{m.push(typeof y=="string"?y:y.toString(this._config.encoding)),d&&(d=!1,this._checkIsFinished(),this.parseChunk(m.shift()))}catch(g){this._streamError(g)}},this),this._streamError=L(function(y){this._streamCleanUp(),this._sendError(y)},this),this._streamEnd=L(function(){this._streamCleanUp(),f=!0,this._streamData("")},this),this._streamCleanUp=L(function(){this._input.removeListener("data",this._streamData),this._input.removeListener("end",this._streamEnd),this._input.removeListener("error",this._streamError)},this)}function P(v){var m,d,f,y,g=Math.pow(2,53),T=-g,E=/^\s*-?(\d+\.?|\.\d+|\d+\.\d+)([eE][-+]?\d+)?\s*$/,Q=/^((\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d\.\d+([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z)))$/,K=this,oe=0,G=0,de=!1,ne=!1,ae=[],J={data:[],errors:[],meta:{}};function Te(C){return v.skipEmptyLines==="greedy"?C.join("").trim()==="":C.length===1&&C[0].length===0}function we(){if(J&&f&&(V("Delimiter","UndetectableDelimiter","Unable to auto-detect delimiting character; defaulted to '"+c.DefaultDelimiter+"'"),f=!1),v.skipEmptyLines&&(J.data=J.data.filter(function(z){return!Te(z)})),Ne()){let z=function(Y,W){N(v.transformHeader)&&(Y=v.transformHeader(Y,W)),ae.push(Y)};var D=z;if(J)if(Array.isArray(J.data[0])){for(var C=0;Ne()&&C<J.data.length;C++)J.data[C].forEach(z);J.data.splice(0,1)}else J.data.forEach(z)}function S(z,Y){for(var W=v.header?{}:[],re=0;re<z.length;re++){var ee=re,Z=z[re],Z=((he,pe)=>(Re=>(v.dynamicTypingFunction&&v.dynamicTyping[Re]===void 0&&(v.dynamicTyping[Re]=v.dynamicTypingFunction(Re)),(v.dynamicTyping[Re]||v.dynamicTyping)===!0))(he)?pe==="true"||pe==="TRUE"||pe!=="false"&&pe!=="FALSE"&&((Re=>{if(E.test(Re)&&(Re=parseFloat(Re),T<Re&&Re<g))return 1})(pe)?parseFloat(pe):Q.test(pe)?new Date(pe):pe===""?null:pe):pe)(ee=v.header?re>=ae.length?"__parsed_extra":ae[re]:ee,Z=v.transform?v.transform(Z,ee):Z);ee==="__parsed_extra"?(W[ee]=W[ee]||[],W[ee].push(Z)):W[ee]=Z}return v.header&&(re>ae.length?V("FieldMismatch","TooManyFields","Too many fields: expected "+ae.length+" fields but parsed "+re,G+Y):re<ae.length&&V("FieldMismatch","TooFewFields","Too few fields: expected "+ae.length+" fields but parsed "+re,G+Y)),W}var x;J&&(v.header||v.dynamicTyping||v.transform)&&(x=1,!J.data.length||Array.isArray(J.data[0])?(J.data=J.data.map(S),x=J.data.length):J.data=S(J.data,0),v.header&&J.meta&&(J.meta.fields=ae),G+=x)}function Ne(){return v.header&&ae.length===0}function V(C,S,x,D){C={type:C,code:S,message:x},D!==void 0&&(C.row=D),J.errors.push(C)}N(v.step)&&(y=v.step,v.step=function(C){J=C,Ne()?we():(we(),J.data.length!==0&&(oe+=C.data.length,v.preview&&oe>v.preview?d.abort():(J.data=J.data[0],y(J,K))))}),this.parse=function(C,S,x){var D=v.quoteChar||'"',D=(v.newline||(v.newline=this.guessLineEndings(C,D)),f=!1,v.delimiter?N(v.delimiter)&&(v.delimiter=v.delimiter(C),J.meta.delimiter=v.delimiter):((D=((z,Y,W,re,ee)=>{var Z,he,pe,Re;ee=ee||[",","	","|",";",c.RECORD_SEP,c.UNIT_SEP];for(var at=0;at<ee.length;at++){for(var Ee,ke=ee[at],Pe=0,ft=0,Fe=0,Ye=(pe=void 0,new B({comments:re,delimiter:ke,newline:Y,preview:10}).parse(z)),tt=0;tt<Ye.data.length;tt++)W&&Te(Ye.data[tt])?Fe++:(Ee=Ye.data[tt].length,ft+=Ee,pe===void 0?pe=Ee:0<Ee&&(Pe+=Math.abs(Ee-pe),pe=Ee));0<Ye.data.length&&(ft/=Ye.data.length-Fe),(he===void 0||Pe<=he)&&(Re===void 0||Re<ft)&&1.99<ft&&(he=Pe,Z=ke,Re=ft)}return{successful:!!(v.delimiter=Z),bestDelimiter:Z}})(C,v.newline,v.skipEmptyLines,v.comments,v.delimitersToGuess)).successful?v.delimiter=D.bestDelimiter:(f=!0,v.delimiter=c.DefaultDelimiter),J.meta.delimiter=v.delimiter),U(v));return v.preview&&v.header&&D.preview++,m=C,d=new B(D),J=d.parse(m,S,x),we(),de?{meta:{paused:!0}}:J||{meta:{paused:!1}}},this.paused=function(){return de},this.pause=function(){de=!0,d.abort(),m=N(v.chunk)?"":m.substring(d.getCharIndex())},this.resume=function(){K.streamer._halted?(de=!1,K.streamer.parseChunk(m,!0)):setTimeout(K.resume,3)},this.aborted=function(){return ne},this.abort=function(){ne=!0,d.abort(),J.meta.aborted=!0,N(v.complete)&&v.complete(J),m=""},this.guessLineEndings=function(z,D){z=z.substring(0,1048576);var D=new RegExp(R(D)+"([^]*?)"+R(D),"gm"),x=(z=z.replace(D,"")).split("\r"),D=z.split(`
`),z=1<D.length&&D[0].length<x[0].length;if(x.length===1||z)return`
`;for(var Y=0,W=0;W<x.length;W++)x[W][0]===`
`&&Y++;return Y>=x.length/2?`\r
`:"\r"}}function R(v){return v.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function B(v){var m=(v=v||{}).delimiter,d=v.newline,f=v.comments,y=v.step,g=v.preview,T=v.fastMode,E=null,Q=!1,K=v.quoteChar==null?'"':v.quoteChar,oe=K;if(v.escapeChar!==void 0&&(oe=v.escapeChar),(typeof m!="string"||-1<c.BAD_DELIMITERS.indexOf(m))&&(m=","),f===m)throw new Error("Comment character same as delimiter");f===!0?f="#":(typeof f!="string"||-1<c.BAD_DELIMITERS.indexOf(f))&&(f=!1),d!==`
`&&d!=="\r"&&d!==`\r
`&&(d=`
`);var G=0,de=!1;this.parse=function(ne,ae,J){if(typeof ne!="string")throw new Error("Input must be a string");var Te=ne.length,we=m.length,Ne=d.length,V=f.length,C=N(y),S=[],x=[],D=[],z=G=0;if(!ne)return Pe();if(T||T!==!1&&ne.indexOf(K)===-1){for(var Y=ne.split(d),W=0;W<Y.length;W++){if(D=Y[W],G+=D.length,W!==Y.length-1)G+=d.length;else if(J)return Pe();if(!f||D.substring(0,V)!==f){if(C){if(S=[],Re(D.split(m)),ft(),de)return Pe()}else Re(D.split(m));if(g&&g<=W)return S=S.slice(0,g),Pe(!0)}}return Pe()}for(var re=ne.indexOf(m,G),ee=ne.indexOf(d,G),Z=new RegExp(R(oe)+R(K),"g"),he=ne.indexOf(K,G);;)if(ne[G]===K)for(he=G,G++;;){if((he=ne.indexOf(K,he+1))===-1)return J||x.push({type:"Quotes",code:"MissingQuotes",message:"Quoted field unterminated",row:S.length,index:G}),Ee();if(he===Te-1)return Ee(ne.substring(G,he).replace(Z,K));if(K===oe&&ne[he+1]===oe)he++;else if(K===oe||he===0||ne[he-1]!==oe){re!==-1&&re<he+1&&(re=ne.indexOf(m,he+1));var pe=at((ee=ee!==-1&&ee<he+1?ne.indexOf(d,he+1):ee)===-1?re:Math.min(re,ee));if(ne.substr(he+1+pe,we)===m){D.push(ne.substring(G,he).replace(Z,K)),ne[G=he+1+pe+we]!==K&&(he=ne.indexOf(K,G)),re=ne.indexOf(m,G),ee=ne.indexOf(d,G);break}if(pe=at(ee),ne.substring(he+1+pe,he+1+pe+Ne)===d){if(D.push(ne.substring(G,he).replace(Z,K)),ke(he+1+pe+Ne),re=ne.indexOf(m,G),he=ne.indexOf(K,G),C&&(ft(),de))return Pe();if(g&&S.length>=g)return Pe(!0);break}x.push({type:"Quotes",code:"InvalidQuotes",message:"Trailing quote on quoted field is malformed",row:S.length,index:G}),he++}}else if(f&&D.length===0&&ne.substring(G,G+V)===f){if(ee===-1)return Pe();G=ee+Ne,ee=ne.indexOf(d,G),re=ne.indexOf(m,G)}else if(re!==-1&&(re<ee||ee===-1))D.push(ne.substring(G,re)),G=re+we,re=ne.indexOf(m,G);else{if(ee===-1)break;if(D.push(ne.substring(G,ee)),ke(ee+Ne),C&&(ft(),de))return Pe();if(g&&S.length>=g)return Pe(!0)}return Ee();function Re(Fe){S.push(Fe),z=G}function at(Fe){var Ye=0;return Ye=Fe!==-1&&(Fe=ne.substring(he+1,Fe))&&Fe.trim()===""?Fe.length:Ye}function Ee(Fe){return J||(Fe===void 0&&(Fe=ne.substring(G)),D.push(Fe),G=Te,Re(D),C&&ft()),Pe()}function ke(Fe){G=Fe,Re(D),D=[],ee=ne.indexOf(d,G)}function Pe(Fe){if(v.header&&!ae&&S.length&&!Q){var Ye=S[0],tt=Object.create(null),rr=new Set(Ye);let Qr=!1;for(let Ct=0;Ct<Ye.length;Ct++){let pt=Ye[Ct];if(tt[pt=N(v.transformHeader)?v.transformHeader(pt,Ct):pt]){let En,Jr=tt[pt];for(;En=pt+"_"+Jr,Jr++,rr.has(En););rr.add(En),Ye[Ct]=En,tt[pt]++,Qr=!0,(E=E===null?{}:E)[En]=pt}else tt[pt]=1,Ye[Ct]=pt;rr.add(pt)}Qr&&console.warn("Duplicate headers found and renamed."),Q=!0}return{data:S,errors:x,meta:{delimiter:m,linebreak:d,aborted:de,truncated:!!Fe,cursor:z+(ae||0),renamedHeaders:E}}}function ft(){y(Pe()),S=[],x=[]}},this.abort=function(){de=!0},this.getCharIndex=function(){return G}}function M(v){var m=v.data,d=s[m.workerId],f=!1;if(m.error)d.userError(m.error,m.file);else if(m.results&&m.results.data){var y={abort:function(){f=!0,q(m.workerId,{data:[],errors:[],meta:{aborted:!0}})},pause:O,resume:O};if(N(d.userStep)){for(var g=0;g<m.results.data.length&&(d.userStep({data:m.results.data[g],errors:m.results.errors,meta:m.results.meta},y),!f);g++);delete m.results}else N(d.userChunk)&&(d.userChunk(m.results,y,m.file),delete m.results)}m.finished&&!f&&q(m.workerId,m.results)}function q(v,m){var d=s[v];N(d.userComplete)&&d.userComplete(m),d.terminate(),delete s[v]}function O(){throw new Error("Not implemented.")}function U(v){if(typeof v!="object"||v===null)return v;var m,d=Array.isArray(v)?[]:{};for(m in v)d[m]=U(v[m]);return d}function L(v,m){return function(){v.apply(m,arguments)}}function N(v){return typeof v=="function"}return c.parse=function(v,m){var d=(m=m||{}).dynamicTyping||!1;if(N(d)&&(m.dynamicTypingFunction=d,d={}),m.dynamicTyping=d,m.transform=!!N(m.transform)&&m.transform,!m.worker||!c.WORKERS_SUPPORTED)return d=null,c.NODE_STREAM_INPUT,typeof v=="string"?(v=(f=>f.charCodeAt(0)!==65279?f:f.slice(1))(v),d=new(m.download?h:I)(m)):v.readable===!0&&N(v.read)&&N(v.on)?d=new A(m):(e.File&&v instanceof File||v instanceof Object)&&(d=new _(m)),d.stream(v);(d=(()=>{var f;return!!c.WORKERS_SUPPORTED&&(f=(()=>{var y=e.URL||e.webkitURL||null,g=n.toString();return c.BLOB_URL||(c.BLOB_URL=y.createObjectURL(new Blob(["var global = (function() { if (typeof self !== 'undefined') { return self; } if (typeof window !== 'undefined') { return window; } if (typeof global !== 'undefined') { return global; } return {}; })(); global.IS_PAPA_WORKER=true; ","(",g,")();"],{type:"text/javascript"})))})(),(f=new e.Worker(f)).onmessage=M,f.id=a++,s[f.id]=f)})()).userStep=m.step,d.userChunk=m.chunk,d.userComplete=m.complete,d.userError=m.error,m.step=N(m.step),m.chunk=N(m.chunk),m.complete=N(m.complete),m.error=N(m.error),delete m.worker,d.postMessage({input:v,config:m,workerId:d.id})},c.unparse=function(v,m){var d=!1,f=!0,y=",",g=`\r
`,T='"',E=T+T,Q=!1,K=null,oe=!1,G=((()=>{if(typeof m=="object"){if(typeof m.delimiter!="string"||c.BAD_DELIMITERS.filter(function(ae){return m.delimiter.indexOf(ae)!==-1}).length||(y=m.delimiter),typeof m.quotes!="boolean"&&typeof m.quotes!="function"&&!Array.isArray(m.quotes)||(d=m.quotes),typeof m.skipEmptyLines!="boolean"&&typeof m.skipEmptyLines!="string"||(Q=m.skipEmptyLines),typeof m.newline=="string"&&(g=m.newline),typeof m.quoteChar=="string"&&(T=m.quoteChar),typeof m.header=="boolean"&&(f=m.header),Array.isArray(m.columns)){if(m.columns.length===0)throw new Error("Option columns is empty");K=m.columns}m.escapeChar!==void 0&&(E=m.escapeChar+T),m.escapeFormulae instanceof RegExp?oe=m.escapeFormulae:typeof m.escapeFormulae=="boolean"&&m.escapeFormulae&&(oe=/^[=+\-@\t\r].*$/)}})(),new RegExp(R(T),"g"));if(typeof v=="string"&&(v=JSON.parse(v)),Array.isArray(v)){if(!v.length||Array.isArray(v[0]))return de(null,v,Q);if(typeof v[0]=="object")return de(K||Object.keys(v[0]),v,Q)}else if(typeof v=="object")return typeof v.data=="string"&&(v.data=JSON.parse(v.data)),Array.isArray(v.data)&&(v.fields||(v.fields=v.meta&&v.meta.fields||K),v.fields||(v.fields=Array.isArray(v.data[0])?v.fields:typeof v.data[0]=="object"?Object.keys(v.data[0]):[]),Array.isArray(v.data[0])||typeof v.data[0]=="object"||(v.data=[v.data])),de(v.fields||[],v.data||[],Q);throw new Error("Unable to serialize unrecognized input");function de(ae,J,Te){var we="",Ne=(typeof ae=="string"&&(ae=JSON.parse(ae)),typeof J=="string"&&(J=JSON.parse(J)),Array.isArray(ae)&&0<ae.length),V=!Array.isArray(J[0]);if(Ne&&f){for(var C=0;C<ae.length;C++)0<C&&(we+=y),we+=ne(ae[C],C);0<J.length&&(we+=g)}for(var S=0;S<J.length;S++){var x=(Ne?ae:J[S]).length,D=!1,z=Ne?Object.keys(J[S]).length===0:J[S].length===0;if(Te&&!Ne&&(D=Te==="greedy"?J[S].join("").trim()==="":J[S].length===1&&J[S][0].length===0),Te==="greedy"&&Ne){for(var Y=[],W=0;W<x;W++){var re=V?ae[W]:W;Y.push(J[S][re])}D=Y.join("").trim()===""}if(!D){for(var ee=0;ee<x;ee++){0<ee&&!z&&(we+=y);var Z=Ne&&V?ae[ee]:ee;we+=ne(J[S][Z],ee)}S<J.length-1&&(!Te||0<x&&!z)&&(we+=g)}}return we}function ne(ae,J){var Te,we;return ae==null?"":ae.constructor===Date?JSON.stringify(ae).slice(1,25):(we=!1,oe&&typeof ae=="string"&&oe.test(ae)&&(ae="'"+ae,we=!0),Te=ae.toString().replace(G,E),(we=we||d===!0||typeof d=="function"&&d(ae,J)||Array.isArray(d)&&d[J]||((Ne,V)=>{for(var C=0;C<V.length;C++)if(-1<Ne.indexOf(V[C]))return!0;return!1})(Te,c.BAD_DELIMITERS)||-1<Te.indexOf(y)||Te.charAt(0)===" "||Te.charAt(Te.length-1)===" ")?T+Te+T:Te)}},c.RECORD_SEP="",c.UNIT_SEP="",c.BYTE_ORDER_MARK="\uFEFF",c.BAD_DELIMITERS=["\r",`
`,'"',c.BYTE_ORDER_MARK],c.WORKERS_SUPPORTED=!r&&!!e.Worker,c.NODE_STREAM_INPUT=1,c.LocalChunkSize=10485760,c.RemoteChunkSize=5242880,c.DefaultDelimiter=",",c.Parser=B,c.ParserHandle=P,c.NetworkStreamer=h,c.FileStreamer=_,c.StringStreamer=I,c.ReadableStreamStreamer=A,e.jQuery&&((t=e.jQuery).fn.parse=function(v){var m=v.config||{},d=[];return this.each(function(g){if(!(t(this).prop("tagName").toUpperCase()==="INPUT"&&t(this).attr("type").toLowerCase()==="file"&&e.FileReader)||!this.files||this.files.length===0)return!0;for(var T=0;T<this.files.length;T++)d.push({file:this.files[T],inputElem:this,instanceConfig:t.extend({},m)})}),f(),this;function f(){if(d.length===0)N(v.complete)&&v.complete();else{var g,T,E,Q,K=d[0];if(N(v.before)){var oe=v.before(K.file,K.inputElem);if(typeof oe=="object"){if(oe.action==="abort")return g="AbortError",T=K.file,E=K.inputElem,Q=oe.reason,void(N(v.error)&&v.error({name:g},T,E,Q));if(oe.action==="skip")return void y();typeof oe.config=="object"&&(K.instanceConfig=t.extend(K.instanceConfig,oe.config))}else if(oe==="skip")return void y()}var G=K.instanceConfig.complete;K.instanceConfig.complete=function(de){N(G)&&G(de,K.file,K.inputElem),y()},c.parse(K.file,K.instanceConfig)}}function y(){d.splice(0,1),f()}}),i&&(e.onmessage=function(v){v=v.data,c.WORKER_ID===void 0&&v&&(c.WORKER_ID=v.workerId),typeof v.input=="string"?e.postMessage({workerId:c.WORKER_ID,results:c.parse(v.input,v.config),finished:!0}):(e.File&&v.input instanceof File||v.input instanceof Object)&&(v=c.parse(v.input,v.config))&&e.postMessage({workerId:c.WORKER_ID,results:v,finished:!0})}),(h.prototype=Object.create(l.prototype)).constructor=h,(_.prototype=Object.create(l.prototype)).constructor=_,(I.prototype=Object.create(I.prototype)).constructor=I,(A.prototype=Object.create(l.prototype)).constructor=A,c})});/**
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
 */var cd=()=>{};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var hd=function(n){let e=[],t=0;for(let r=0;r<n.length;r++){let i=n.charCodeAt(r);i<128?e[t++]=i:i<2048?(e[t++]=i>>6|192,e[t++]=i&63|128):(i&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(i=65536+((i&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=i>>18|240,e[t++]=i>>12&63|128,e[t++]=i>>6&63|128,e[t++]=i&63|128):(e[t++]=i>>12|224,e[t++]=i>>6&63|128,e[t++]=i&63|128)}return e},i_=function(n){let e=[],t=0,r=0;for(;t<n.length;){let i=n[t++];if(i<128)e[r++]=String.fromCharCode(i);else if(i>191&&i<224){let s=n[t++];e[r++]=String.fromCharCode((i&31)<<6|s&63)}else if(i>239&&i<365){let s=n[t++],a=n[t++],c=n[t++],l=((i&7)<<18|(s&63)<<12|(a&63)<<6|c&63)-65536;e[r++]=String.fromCharCode(55296+(l>>10)),e[r++]=String.fromCharCode(56320+(l&1023))}else{let s=n[t++],a=n[t++];e[r++]=String.fromCharCode((i&15)<<12|(s&63)<<6|a&63)}}return e.join("")},dd={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<n.length;i+=3){let s=n[i],a=i+1<n.length,c=a?n[i+1]:0,l=i+2<n.length,h=l?n[i+2]:0,_=s>>2,I=(s&3)<<4|c>>4,A=(c&15)<<2|h>>6,P=h&63;l||(P=64,a||(A=64)),r.push(t[_],t[I],t[A],t[P])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(hd(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):i_(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<n.length;){let s=t[n.charAt(i++)],c=i<n.length?t[n.charAt(i)]:0;++i;let h=i<n.length?t[n.charAt(i)]:64;++i;let I=i<n.length?t[n.charAt(i)]:64;if(++i,s==null||c==null||h==null||I==null)throw new Oa;let A=s<<2|c>>4;if(r.push(A),h!==64){let P=c<<4&240|h>>2;if(r.push(P),I!==64){let R=h<<6&192|I;r.push(R)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}},Oa=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},s_=function(n){let e=hd(n);return dd.encodeByteArray(e,!0)},fi=function(n){return s_(n).replace(/\./g,"")},Rs=function(n){try{return dd.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */function fd(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */var o_=()=>fd().__FIREBASE_DEFAULTS__,a_=()=>{if(typeof process>"u"||typeof process.env>"u")return;let n=process.env.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},c_=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=n&&Rs(n[1]);return e&&JSON.parse(e)},Ps=()=>{try{return cd()||o_()||a_()||c_()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},pd=n=>Ps()?.emulatorHosts?.[n],md=n=>{let e=pd(n);if(!e)return;let t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);let r=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),r]:[e.substring(0,t),r]},La=()=>Ps()?.config,gd=n=>Ps()?.[`_${n}`];/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ss=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,r))}}};/**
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
 */function Pn(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Ma(n){return(await fetch(n,{credentials:"include"})).ok}/**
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
 */function _d(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},r=e||"demo-project",i=n.iat||0,s=n.sub||n.user_id;if(!s)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let a={iss:`https://securetoken.google.com/${r}`,aud:r,iat:i,exp:i+3600,auth_time:i,sub:s,user_id:s,firebase:{sign_in_provider:"custom",identities:{}},...n};return[fi(JSON.stringify(t)),fi(JSON.stringify(a)),""].join(".")}var di={};function u_(){let n={prod:[],emulator:[]};for(let e of Object.keys(di))di[e]?n.emulator.push(e):n.prod.push(e);return n}function l_(n){let e=document.getElementById(n),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",n),t=!0),{created:t,element:e}}var ud=!1;function Fa(n,e){if(typeof window>"u"||typeof document>"u"||!Pn(window.location.host)||di[n]===e||di[n]||ud)return;di[n]=e;function t(A){return`__firebase__banner__${A}`}let r="__firebase__banner",s=u_().prod.length>0;function a(){let A=document.getElementById(r);A&&A.remove()}function c(A){A.style.display="flex",A.style.background="#7faaf0",A.style.position="fixed",A.style.bottom="5px",A.style.left="5px",A.style.padding=".5em",A.style.borderRadius="5px",A.style.alignItems="center"}function l(A,P){A.setAttribute("width","24"),A.setAttribute("id",P),A.setAttribute("height","24"),A.setAttribute("viewBox","0 0 24 24"),A.setAttribute("fill","none"),A.style.marginLeft="-6px"}function h(){let A=document.createElement("span");return A.style.cursor="pointer",A.style.marginLeft="16px",A.style.fontSize="24px",A.innerHTML=" &times;",A.onclick=()=>{ud=!0,a()},A}function _(A,P){A.setAttribute("id",P),A.innerText="Learn more",A.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",A.setAttribute("target","__blank"),A.style.paddingLeft="5px",A.style.textDecoration="underline"}function I(){let A=l_(r),P=t("text"),R=document.getElementById(P)||document.createElement("span"),B=t("learnmore"),M=document.getElementById(B)||document.createElement("a"),q=t("preprendIcon"),O=document.getElementById(q)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(A.created){let U=A.element;c(U),_(M,B);let L=h();l(O,q),U.append(O,R,M,L),document.body.appendChild(U)}s?(R.innerText="Preview backend disconnected.",O.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(O.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,R.innerText="Preview backend running in this workspace."),R.setAttribute("id",P)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",I):I()}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Xe(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function yd(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Xe())}function h_(){let n=Ps()?.forceEnvironment;if(n==="node")return!0;if(n==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function wd(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Id(){let n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function vd(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Ed(){let n=Xe();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function Td(){return!h_()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function Ua(){try{return typeof indexedDB=="object"}catch{return!1}}function Ad(){return new Promise((n,e)=>{try{let t=!0,r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),t||self.indexedDB.deleteDatabase(r),n(!0)},i.onupgradeneeded=()=>{t=!1},i.onerror=()=>{e(i.error?.message||"")}}catch(t){e(t)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var d_="FirebaseError",ut=class n extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=d_,Object.setPrototypeOf(this,n.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Ut.prototype.create)}},Ut=class{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){let r=t[0]||{},i=`${this.service}/${e}`,s=this.errors[e],a=s?f_(s,r):"Error",c=`${this.serviceName}: ${a} (${i}).`;return new ut(i,c,r)}};function f_(n,e){return n.replace(p_,(t,r)=>{let i=e[r];return i!=null?String(i):`<${r}?>`})}var p_=/\{\$([^}]+)}/g;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */function on(n,e){if(n===e)return!0;let t=Object.keys(n),r=Object.keys(e);for(let i of t){if(!r.includes(i))return!1;let s=n[i],a=e[i];if(ld(s)&&ld(a)){if(!on(s,a))return!1}else if(s!==a)return!1}for(let i of r)if(!t.includes(i))return!1;return!0}function ld(n){return n!==null&&typeof n=="object"}/**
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
 */function Cs(n){let e=[];for(let[t,r]of Object.entries(n))Array.isArray(r)?r.forEach(i=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function ar(n){let e={};return n.replace(/^\?/,"").split("&").forEach(r=>{if(r){let[i,s]=r.split("=");e[decodeURIComponent(i)]=decodeURIComponent(s)}}),e}function cr(n){let e=n.indexOf("?");if(!e)return"";let t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bd(n,e){let t=new Va(n,e);return t.subscribe.bind(t)}var Va=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,r){let i;if(e===void 0&&t===void 0&&r===void 0)throw new Error("Missing Observer.");m_(e,["next","error","complete"])?i=e:i={next:e,error:t,complete:r},i.next===void 0&&(i.next=xa),i.error===void 0&&(i.error=xa),i.complete===void 0&&(i.complete=xa);let s=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),s}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function m_(n,e){if(typeof n!="object"||n===null)return!1;for(let t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function xa(){}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var lE=14400*1e3;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */function Ue(n){return n&&n._delegate?n._delegate:n}var mt=class{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};/**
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
 */var Cn="[DEFAULT]";/**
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
 */var Ba=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let r=new Ss;if(this.instancesDeferred.set(t,r),this.isInitialized(t)||this.shouldAutoInitialize())try{let i=this.getOrInitializeService({instanceIdentifier:t});i&&r.resolve(i)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){let t=this.normalizeInstanceIdentifier(e?.identifier),r=e?.optional??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(i){if(r)return null;throw i}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(__(e))try{this.getOrInitializeService({instanceIdentifier:Cn})}catch{}for(let[t,r]of this.instancesDeferred.entries()){let i=this.normalizeInstanceIdentifier(t);try{let s=this.getOrInitializeService({instanceIdentifier:i});r.resolve(s)}catch{}}}}clearInstance(e=Cn){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Cn){return this.instances.has(e)}getOptions(e=Cn){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let i=this.getOrInitializeService({instanceIdentifier:r,options:t});for(let[s,a]of this.instancesDeferred.entries()){let c=this.normalizeInstanceIdentifier(s);r===c&&a.resolve(i)}return i}onInit(e,t){let r=this.normalizeInstanceIdentifier(t),i=this.onInitCallbacks.get(r)??new Set;i.add(e),this.onInitCallbacks.set(r,i);let s=this.instances.get(r);return s&&e(s,r),()=>{i.delete(e)}}invokeOnInitCallbacks(e,t){let r=this.onInitCallbacks.get(t);if(r)for(let i of r)try{i(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:g_(e),options:t}),this.instances.set(e,r),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=Cn){return this.component?this.component.multipleInstances?e:Cn:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function g_(n){return n===Cn?void 0:n}function __(n){return n.instantiationMode==="EAGER"}/**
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
 */var ks=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new Ba(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var y_=[],ge;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(ge||(ge={}));var w_={debug:ge.DEBUG,verbose:ge.VERBOSE,info:ge.INFO,warn:ge.WARN,error:ge.ERROR,silent:ge.SILENT},I_=ge.INFO,v_={[ge.DEBUG]:"log",[ge.VERBOSE]:"log",[ge.INFO]:"info",[ge.WARN]:"warn",[ge.ERROR]:"error"},E_=(n,e,...t)=>{if(e<n.logLevel)return;let r=new Date().toISOString(),i=v_[e];if(i)console[i](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},an=class{constructor(e){this.name=e,this._logLevel=I_,this._logHandler=E_,this._userLogHandler=null,y_.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in ge))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?w_[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,ge.DEBUG,...e),this._logHandler(this,ge.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,ge.VERBOSE,...e),this._logHandler(this,ge.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,ge.INFO,...e),this._logHandler(this,ge.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,ge.WARN,...e),this._logHandler(this,ge.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,ge.ERROR,...e),this._logHandler(this,ge.ERROR,...e)}};var T_=(n,e)=>e.some(t=>n instanceof t),Sd,Rd;function A_(){return Sd||(Sd=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function b_(){return Rd||(Rd=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var Pd=new WeakMap,ja=new WeakMap,Cd=new WeakMap,qa=new WeakMap,Ga=new WeakMap;function S_(n){let e=new Promise((t,r)=>{let i=()=>{n.removeEventListener("success",s),n.removeEventListener("error",a)},s=()=>{t(Nt(n.result)),i()},a=()=>{r(n.error),i()};n.addEventListener("success",s),n.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&Pd.set(t,n)}).catch(()=>{}),Ga.set(e,n),e}function R_(n){if(ja.has(n))return;let e=new Promise((t,r)=>{let i=()=>{n.removeEventListener("complete",s),n.removeEventListener("error",a),n.removeEventListener("abort",a)},s=()=>{t(),i()},a=()=>{r(n.error||new DOMException("AbortError","AbortError")),i()};n.addEventListener("complete",s),n.addEventListener("error",a),n.addEventListener("abort",a)});ja.set(n,e)}var za={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return ja.get(n);if(e==="objectStoreNames")return n.objectStoreNames||Cd.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Nt(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function kd(n){za=n(za)}function P_(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let r=n.call(Ds(this),e,...t);return Cd.set(r,e.sort?e.sort():[e]),Nt(r)}:b_().includes(n)?function(...e){return n.apply(Ds(this),e),Nt(Pd.get(this))}:function(...e){return Nt(n.apply(Ds(this),e))}}function C_(n){return typeof n=="function"?P_(n):(n instanceof IDBTransaction&&R_(n),T_(n,A_())?new Proxy(n,za):n)}function Nt(n){if(n instanceof IDBRequest)return S_(n);if(qa.has(n))return qa.get(n);let e=C_(n);return e!==n&&(qa.set(n,e),Ga.set(e,n)),e}var Ds=n=>Ga.get(n);function Nd(n,e,{blocked:t,upgrade:r,blocking:i,terminated:s}={}){let a=indexedDB.open(n,e),c=Nt(a);return r&&a.addEventListener("upgradeneeded",l=>{r(Nt(a.result),l.oldVersion,l.newVersion,Nt(a.transaction),l)}),t&&a.addEventListener("blocked",l=>t(l.oldVersion,l.newVersion,l)),c.then(l=>{s&&l.addEventListener("close",()=>s()),i&&l.addEventListener("versionchange",h=>i(h.oldVersion,h.newVersion,h))}).catch(()=>{}),c}var k_=["get","getKey","getAll","getAllKeys","count"],D_=["put","add","delete","clear"],$a=new Map;function Dd(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if($a.get(e))return $a.get(e);let t=e.replace(/FromIndex$/,""),r=e!==t,i=D_.includes(t);if(!(t in(r?IDBIndex:IDBObjectStore).prototype)||!(i||k_.includes(t)))return;let s=async function(a,...c){let l=this.transaction(a,i?"readwrite":"readonly"),h=l.store;return r&&(h=h.index(c.shift())),(await Promise.all([h[t](...c),i&&l.done]))[0]};return $a.set(e,s),s}kd(n=>({...n,get:(e,t,r)=>Dd(e,t)||n.get(e,t,r),has:(e,t)=>!!Dd(e,t)||n.has(e,t)}));/**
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
 */var Wa=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(N_(t)){let r=t.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(t=>t).join(" ")}};function N_(n){return n.getComponent()?.type==="VERSION"}var Ha="@firebase/app",xd="0.14.6";/**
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
 */var Bt=new an("@firebase/app"),x_="@firebase/app-compat",O_="@firebase/analytics-compat",V_="@firebase/analytics",L_="@firebase/app-check-compat",M_="@firebase/app-check",F_="@firebase/auth",U_="@firebase/auth-compat",B_="@firebase/database",q_="@firebase/data-connect",j_="@firebase/database-compat",z_="@firebase/functions",G_="@firebase/functions-compat",$_="@firebase/installations",K_="@firebase/installations-compat",W_="@firebase/messaging",H_="@firebase/messaging-compat",Q_="@firebase/performance",J_="@firebase/performance-compat",Y_="@firebase/remote-config",X_="@firebase/remote-config-compat",Z_="@firebase/storage",ey="@firebase/storage-compat",ty="@firebase/firestore",ny="@firebase/ai",ry="@firebase/firestore-compat",iy="firebase",sy="12.6.0";/**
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
 */var Qa="[DEFAULT]",oy={[Ha]:"fire-core",[x_]:"fire-core-compat",[V_]:"fire-analytics",[O_]:"fire-analytics-compat",[M_]:"fire-app-check",[L_]:"fire-app-check-compat",[F_]:"fire-auth",[U_]:"fire-auth-compat",[B_]:"fire-rtdb",[q_]:"fire-data-connect",[j_]:"fire-rtdb-compat",[z_]:"fire-fn",[G_]:"fire-fn-compat",[$_]:"fire-iid",[K_]:"fire-iid-compat",[W_]:"fire-fcm",[H_]:"fire-fcm-compat",[Q_]:"fire-perf",[J_]:"fire-perf-compat",[Y_]:"fire-rc",[X_]:"fire-rc-compat",[Z_]:"fire-gcs",[ey]:"fire-gcs-compat",[ty]:"fire-fst",[ry]:"fire-fst-compat",[ny]:"fire-vertex","fire-js":"fire-js",[iy]:"fire-js-all"};/**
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
 */var Ns=new Map,ay=new Map,Ja=new Map;function Od(n,e){try{n.container.addComponent(e)}catch(t){Bt.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function un(n){let e=n.name;if(Ja.has(e))return Bt.debug(`There were multiple attempts to register component ${e}.`),!1;Ja.set(e,n);for(let t of Ns.values())Od(t,n);for(let t of ay.values())Od(t,n);return!0}function xs(n,e){let t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function gt(n){return n==null?!1:n.settings!==void 0}/**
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
 */var cy={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},cn=new Ut("app","Firebase",cy);/**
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
 */var Ya=class{constructor(e,t,r){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new mt("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw cn.create("app-deleted",{appName:this._name})}};/**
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
 */var ur=sy;function ec(n,e={}){let t=n;typeof e!="object"&&(e={name:e});let r={name:Qa,automaticDataCollectionEnabled:!0,...e},i=r.name;if(typeof i!="string"||!i)throw cn.create("bad-app-name",{appName:String(i)});if(t||(t=La()),!t)throw cn.create("no-options");let s=Ns.get(i);if(s){if(on(t,s.options)&&on(r,s.config))return s;throw cn.create("duplicate-app",{appName:i})}let a=new ks(i);for(let l of Ja.values())a.addComponent(l);let c=new Ya(t,r,a);return Ns.set(i,c),c}function tc(n=Qa){let e=Ns.get(n);if(!e&&n===Qa&&La())return ec();if(!e)throw cn.create("no-app",{appName:n});return e}function bt(n,e,t){let r=oy[n]??n;t&&(r+=`-${t}`);let i=r.match(/\s|\//),s=e.match(/\s|\//);if(i||s){let a=[`Unable to register library "${r}" with version "${e}":`];i&&a.push(`library name "${r}" contains illegal characters (whitespace or "/")`),i&&s&&a.push("and"),s&&a.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Bt.warn(a.join(" "));return}un(new mt(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}/**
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
 */var uy="firebase-heartbeat-database",ly=1,pi="firebase-heartbeat-store",Ka=null;function Fd(){return Ka||(Ka=Nd(uy,ly,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(pi)}catch(t){console.warn(t)}}}}).catch(n=>{throw cn.create("idb-open",{originalErrorMessage:n.message})})),Ka}async function hy(n){try{let t=(await Fd()).transaction(pi),r=await t.objectStore(pi).get(Ud(n));return await t.done,r}catch(e){if(e instanceof ut)Bt.warn(e.message);else{let t=cn.create("idb-get",{originalErrorMessage:e?.message});Bt.warn(t.message)}}}async function Vd(n,e){try{let r=(await Fd()).transaction(pi,"readwrite");await r.objectStore(pi).put(e,Ud(n)),await r.done}catch(t){if(t instanceof ut)Bt.warn(t.message);else{let r=cn.create("idb-set",{originalErrorMessage:t?.message});Bt.warn(r.message)}}}function Ud(n){return`${n.name}!${n.options.appId}`}/**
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
 */var dy=1024,fy=30,Xa=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new Za(t),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){try{let t=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),r=Ld();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===r||this._heartbeatsCache.heartbeats.some(i=>i.date===r))return;if(this._heartbeatsCache.heartbeats.push({date:r,agent:t}),this._heartbeatsCache.heartbeats.length>fy){let i=my(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(i,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){Bt.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";let e=Ld(),{heartbeatsToSend:t,unsentEntries:r}=py(this._heartbeatsCache.heartbeats),i=fi(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,r.length>0?(this._heartbeatsCache.heartbeats=r,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(e){return Bt.warn(e),""}}};function Ld(){return new Date().toISOString().substring(0,10)}function py(n,e=dy){let t=[],r=n.slice();for(let i of n){let s=t.find(a=>a.agent===i.agent);if(s){if(s.dates.push(i.date),Md(t)>e){s.dates.pop();break}}else if(t.push({agent:i.agent,dates:[i.date]}),Md(t)>e){t.pop();break}r=r.slice(1)}return{heartbeatsToSend:t,unsentEntries:r}}var Za=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Ua()?Ad().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await hy(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){let r=await this.read();return Vd(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){let r=await this.read();return Vd(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}};function Md(n){return fi(JSON.stringify({version:2,heartbeats:n})).length}function my(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let r=1;r<n.length;r++)n[r].date<t&&(t=n[r].date,e=r);return e}/**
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
 */function gy(n){un(new mt("platform-logger",e=>new Wa(e),"PRIVATE")),un(new mt("heartbeat",e=>new Xa(e),"PRIVATE")),bt(Ha,xd,n),bt(Ha,xd,"esm2020"),bt("fire-js","")}gy("");var _y="firebase",yy="12.6.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */bt(_y,yy,"app");var Os;async function wy(n){if(Os)return Os;let e=await fetch(new URL("../daily/index.html",location.href),{referrerPolicy:"no-referrer"}),t=(await e.text()).match(/<script id="word-data"[^>]*>([^<]+)<\/script>/)?.[1];if(!e.ok||!t)throw Error("\uB370\uC77C\uB9AC \uAD50\uC7AC\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694.");return Os=await nc(t,n),Os}async function nc(n,e){let t=a=>Uint8Array.from(atob(a),c=>c.charCodeAt(0)),r=await crypto.subtle.importKey("raw",t(e.replace(/-/g,"+").replace(/_/g,"/")),"AES-GCM",!1,["decrypt"]),i=t(n),s=await crypto.subtle.decrypt({name:"AES-GCM",iv:i.slice(0,12)},r,i.slice(12));return JSON.parse(new TextDecoder().decode(s))}function Iy(n,e,t){let r=e?.classes[0].subjects.find(h=>h.bookName===n.book&&h.unit===(n.baseUnit||n.unit)),i=e?.editions?.find(h=>h.name===n.book&&(h.editionId||h.updatedAt||h.fileName)===r?.edition),s=t[r?.bookKey||n.book],a=i?.db||(!r||s?.source===r.edition)&&s?.db,c={words:n.words,count:n.words.length};if(!a)return c;let l=[];for(let[h,_]of n.ranges||[[n.start,n.end]]){if(!Number.isInteger(h)||!Number.isInteger(_)||h<1||_<h||_-h>1e3)return c;for(let I=h;I<=_;I++){if(!Array.isArray(a[I]))return c;l.push(...a[I])}}return n.words.every(([h,_])=>l.some(I=>I[0]===h&&I[1]===_))?{...c,words:l}:c}async function Bd(n,e,t){if(!n.length)return[];let r=await wy(t);return n.map(i=>Iy(i,e,r))}function mi(n){let e=Array.from(n);for(let t=e.length-1;t>0;t--){let r=Math.floor(Math.random()*(t+1));[e[t],e[r]]=[e[r],e[t]]}return e}var gi=n=>n.trim().toLowerCase();function qd(n){let e=new Map;for(let{words:t}of n)for(let[r,i]of t){let s=gi(r);e.has(s)||e.set(s,new Set),e.get(s).add(i)}return e}function Vs(n,e=[]){let t=qd(n),r=[];for(let{words:s,count:a}of n){let c=new Set(s.map(I=>I[1])),l=new Map(mi(s).map(I=>[gi(I[0]),I])),h=mi(l.values()),_=h.slice(0,a);if(h.length>a&&_.every(([I])=>e.some(A=>A.word===I))){let I=h.slice(a).find(([A])=>!e.some(P=>P.word===A));I&&(_[0]=I)}for(let[I,A]of _){let P=mi(c).filter(R=>!t.get(gi(I)).has(R));if(!P.length)throw Error("\uAC1D\uAD00\uC2DD \uBCF4\uAE30\uB97C \uB9CC\uB4E4 \uC218 \uC788\uB3C4\uB85D \uB2E4\uB978 \uB73B\uC774 \uC788\uB294 \uBC94\uC704\uB97C \uC120\uD0DD\uD558\uC138\uC694.");r.push({word:I,choices:mi([A,...P.slice(0,3)])})}}let i=mi(r);return i.length>1&&i.every((s,a)=>s.word===e[a]?.word)&&i.push(i.shift()),i}function jd(n,e,{groups:t,key:r}={}){let i=t&&qd(t),s=[];return n.forEach((a,c)=>{let l=Number.isInteger(e[c])?a.choices[e[c]]??null:null,h=i?a.choices.find(I=>i.get(gi(a.word))?.has(I))??null:a.choices[r?.[c]]??null;(i?l!==null&&!!i.get(gi(a.word))?.has(l):Number.isInteger(e[c])&&e[c]===r?.[c])||s.push({word:a.word,chosen:l,answer:h})}),s}/**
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
 */function rf(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var sf=rf,of=new Ut("auth","Firebase",rf());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Us=new an("@firebase/auth");function vy(n,...e){Us.logLevel<=ge.WARN&&Us.warn(`Auth (${ur}): ${n}`,...e)}function Ms(n,...e){Us.logLevel<=ge.ERROR&&Us.error(`Auth (${ur}): ${n}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qt(n,...e){throw Sc(n,...e)}function lr(n,...e){return Sc(n,...e)}function af(n,e,t){let r={...sf(),[e]:t};return new Ut("auth","Firebase",r).create(e,{appName:n.name})}function Dn(n){return af(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function Sc(n,...e){if(typeof n!="string"){let t=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=n.name),n._errorFactory.create(t,...r)}return of.create(n,...e)}function ce(n,e,...t){if(!n)throw Sc(e,...t)}function xt(n){let e="INTERNAL ASSERTION FAILED: "+n;throw Ms(e),new Error(e)}function Nn(n,e){n||xt(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ey(){return zd()==="http:"||zd()==="https:"}function zd(){return typeof self<"u"&&self.location?.protocol||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ty(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(Ey()||Id()||"connection"in navigator)?navigator.onLine:!0}function Ay(){if(typeof navigator>"u")return null;let n=navigator;return n.languages&&n.languages[0]||n.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xn=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,Nn(t>e,"Short delay should be less than long delay!"),this.isMobile=yd()||vd()}get(){return Ty()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function by(n,e){Nn(n.emulator,"Emulator should always be set here");let{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Bs=class{static initialize(e,t,r){this.fetchImpl=e,t&&(this.headersImpl=t),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;xt("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;xt("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;xt("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Sy={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ry=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],Py=new xn(3e4,6e4);function He(n,e){return n.tenantId&&!e.tenantId?{...e,tenantId:n.tenantId}:e}async function rt(n,e,t,r,i={}){return cf(n,i,async()=>{let s={},a={};r&&(e==="GET"?a=r:s={body:JSON.stringify(r)});let c=Cs({key:n.config.apiKey,...a}).slice(1),l=await n._getAdditionalHeaders();l["Content-Type"]="application/json",n.languageCode&&(l["X-Firebase-Locale"]=n.languageCode);let h={method:e,headers:l,...s};return wd()||(h.referrerPolicy="no-referrer"),n.emulatorConfig&&Pn(n.emulatorConfig.host)&&(h.credentials="include"),Bs.fetch()(await uf(n,n.config.apiHost,t,c),h)})}async function cf(n,e,t){n._canInitEmulator=!1;let r={...Sy,...e};try{let i=new cc(n),s=await Promise.race([t(),i.promise]);i.clearNetworkTimeout();let a=await s.json();if("needConfirmation"in a)throw yi(n,"account-exists-with-different-credential",a);if(s.ok&&!("errorMessage"in a))return a;{let c=s.ok?a.errorMessage:a.error.message,[l,h]=c.split(" : ");if(l==="FEDERATED_USER_ID_ALREADY_LINKED")throw yi(n,"credential-already-in-use",a);if(l==="EMAIL_EXISTS")throw yi(n,"email-already-in-use",a);if(l==="USER_DISABLED")throw yi(n,"user-disabled",a);let _=r[l]||l.toLowerCase().replace(/[_\s]+/g,"-");if(h)throw af(n,_,h);qt(n,_)}}catch(i){if(i instanceof ut)throw i;qt(n,"network-request-failed",{message:String(i)})}}async function Mn(n,e,t,r,i={}){let s=await rt(n,e,t,r,i);return"mfaPendingCredential"in s&&qt(n,"multi-factor-auth-required",{_serverResponse:s}),s}async function uf(n,e,t,r){let i=`${e}${t}?${r}`,s=n,a=s.config.emulator?by(n.config,i):`${n.config.apiScheme}://${i}`;return Ry.includes(t)&&(await s._persistenceManagerAvailable,s._getPersistenceType()==="COOKIE")?s._getPersistence()._getFinalTarget(a).toString():a}function Cy(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var cc=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,r)=>{this.timer=setTimeout(()=>r(lr(this.auth,"network-request-failed")),Py.get())})}};function yi(n,e,t){let r={appName:n.name};t.email&&(r.email=t.email),t.phoneNumber&&(r.phoneNumber=t.phoneNumber);let i=lr(n,e,r);return i.customData._tokenResponse=t,i}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Gd(n){return n!==void 0&&n.enterprise!==void 0}var qs=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return Cy(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function lf(n,e){return rt(n,"GET","/v2/recaptchaConfig",He(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ky(n,e){return rt(n,"POST","/v1/accounts:delete",e)}async function js(n,e){return rt(n,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wi(n){if(n)try{let e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function hf(n,e=!1){let t=Ue(n),r=await t.getIdToken(e),i=Rc(r);ce(i&&i.exp&&i.auth_time&&i.iat,t.auth,"internal-error");let s=typeof i.firebase=="object"?i.firebase:void 0,a=s?.sign_in_provider;return{claims:i,token:r,authTime:wi(rc(i.auth_time)),issuedAtTime:wi(rc(i.iat)),expirationTime:wi(rc(i.exp)),signInProvider:a||null,signInSecondFactor:s?.sign_in_second_factor||null}}function rc(n){return Number(n)*1e3}function Rc(n){let[e,t,r]=n.split(".");if(e===void 0||t===void 0||r===void 0)return Ms("JWT malformed, contained fewer than 3 sections"),null;try{let i=Rs(t);return i?JSON.parse(i):(Ms("Failed to decode base64 JWT payload"),null)}catch(i){return Ms("Caught error parsing JWT payload as JSON",i?.toString()),null}}function $d(n){let e=Rc(n);return ce(e,"internal-error"),ce(typeof e.exp<"u","internal-error"),ce(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ti(n,e,t=!1){if(t)return e;try{return await e}catch(r){throw r instanceof ut&&Dy(r)&&n.auth.currentUser===n&&await n.auth.signOut(),r}}function Dy({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var uc=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){if(e){let t=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),t}else{this.errorBackoff=3e4;let r=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,r)}}schedule(e=!1){if(!this.isRunning)return;let t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){e?.code==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ai=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=wi(this.lastLoginAt),this.creationTime=wi(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};/**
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
 */async function zs(n){let e=n.auth,t=await n.getIdToken(),r=await Ti(n,js(e,{idToken:t}));ce(r?.users.length,e,"internal-error");let i=r.users[0];n._notifyReloadListener(i);let s=i.providerUserInfo?.length?ff(i.providerUserInfo):[],a=Ny(n.providerData,s),c=n.isAnonymous,l=!(n.email&&i.passwordHash)&&!a?.length,h=c?l:!1,_={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:a,metadata:new Ai(i.createdAt,i.lastLoginAt),isAnonymous:h};Object.assign(n,_)}async function df(n){let e=Ue(n);await zs(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function Ny(n,e){return[...n.filter(r=>!e.some(i=>i.providerId===r.providerId)),...e]}function ff(n){return n.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function xy(n,e){let t=await cf(n,{},async()=>{let r=Cs({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:s}=n.config,a=await uf(n,i,"/v1/token",`key=${s}`),c=await n._getAdditionalHeaders();c["Content-Type"]="application/x-www-form-urlencoded";let l={method:"POST",headers:c,body:r};return n.emulatorConfig&&Pn(n.emulatorConfig.host)&&(l.credentials="include"),Bs.fetch()(a,l)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function Oy(n,e){return rt(n,"POST","/v2/accounts:revokeToken",He(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ii=class n{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){ce(e.idToken,"internal-error"),ce(typeof e.idToken<"u","internal-error"),ce(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):$d(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){ce(e.length!==0,"internal-error");let t=$d(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(ce(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:r,refreshToken:i,expiresIn:s}=await xy(e,t);this.updateTokensAndExpiration(r,i,Number(s))}updateTokensAndExpiration(e,t,r){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,t){let{refreshToken:r,accessToken:i,expirationTime:s}=t,a=new n;return r&&(ce(typeof r=="string","internal-error",{appName:e}),a.refreshToken=r),i&&(ce(typeof i=="string","internal-error",{appName:e}),a.accessToken=i),s&&(ce(typeof s=="number","internal-error",{appName:e}),a.expirationTime=s),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new n,this.toJSON())}_performRefresh(){return xt("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ln(n,e){ce(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}var hn=class n{constructor({uid:e,auth:t,stsTokenManager:r,...i}){this.providerId="firebase",this.proactiveRefresh=new uc(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new Ai(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){let t=await Ti(this,this.stsTokenManager.getToken(this.auth,e));return ce(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return hf(this,e)}reload(){return df(this)}_assign(e){this!==e&&(ce(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){let t=new n({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){ce(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),t&&await zs(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(gt(this.auth.app))return Promise.reject(Dn(this.auth));let e=await this.getIdToken();return await Ti(this,ky(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){let r=t.displayName??void 0,i=t.email??void 0,s=t.phoneNumber??void 0,a=t.photoURL??void 0,c=t.tenantId??void 0,l=t._redirectEventId??void 0,h=t.createdAt??void 0,_=t.lastLoginAt??void 0,{uid:I,emailVerified:A,isAnonymous:P,providerData:R,stsTokenManager:B}=t;ce(I&&B,e,"internal-error");let M=Ii.fromJSON(this.name,B);ce(typeof I=="string",e,"internal-error"),ln(r,e.name),ln(i,e.name),ce(typeof A=="boolean",e,"internal-error"),ce(typeof P=="boolean",e,"internal-error"),ln(s,e.name),ln(a,e.name),ln(c,e.name),ln(l,e.name),ln(h,e.name),ln(_,e.name);let q=new n({uid:I,auth:e,email:i,emailVerified:A,displayName:r,isAnonymous:P,photoURL:a,phoneNumber:s,tenantId:c,stsTokenManager:M,createdAt:h,lastLoginAt:_});return R&&Array.isArray(R)&&(q.providerData=R.map(O=>({...O}))),l&&(q._redirectEventId=l),q}static async _fromIdTokenResponse(e,t,r=!1){let i=new Ii;i.updateFromServerResponse(t);let s=new n({uid:t.localId,auth:e,stsTokenManager:i,isAnonymous:r});return await zs(s),s}static async _fromGetAccountInfoResponse(e,t,r){let i=t.users[0];ce(i.localId!==void 0,"internal-error");let s=i.providerUserInfo!==void 0?ff(i.providerUserInfo):[],a=!(i.email&&i.passwordHash)&&!s?.length,c=new Ii;c.updateFromIdToken(r);let l=new n({uid:i.localId,auth:e,stsTokenManager:c,isAnonymous:a}),h={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:s,metadata:new Ai(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!s?.length};return Object.assign(l,h),l}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Kd=new Map;function kn(n){Nn(n instanceof Function,"Expected a class definition");let e=Kd.get(n);return e?(Nn(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,Kd.set(n,e),e)}/**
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
 */var Gs=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};Gs.type="NONE";var lc=Gs;/**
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
 */function ic(n,e,t){return`firebase:${n}:${e}:${t}`}var $s=class n{constructor(e,t,r){this.persistence=e,this.auth=t,this.userKey=r;let{config:i,name:s}=this.auth;this.fullUserKey=ic(this.userKey,i.apiKey,s),this.fullPersistenceKey=ic("persistence",i.apiKey,s),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await js(this.auth,{idToken:e}).catch(()=>{});return t?hn._fromGetAccountInfoResponse(this.auth,t,e):null}return hn._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,r="authUser"){if(!t.length)return new n(kn(lc),e,r);let i=(await Promise.all(t.map(async h=>{if(await h._isAvailable())return h}))).filter(h=>h),s=i[0]||kn(lc),a=ic(r,e.config.apiKey,e.name),c=null;for(let h of t)try{let _=await h._get(a);if(_){let I;if(typeof _=="string"){let A=await js(e,{idToken:_}).catch(()=>{});if(!A)break;I=await hn._fromGetAccountInfoResponse(e,A,_)}else I=hn._fromJSON(e,_);h!==s&&(c=I),s=h;break}}catch{}let l=i.filter(h=>h._shouldAllowMigration);return!s._shouldAllowMigration||!l.length?new n(s,e,r):(s=l[0],c&&await s._set(a,c.toJSON()),await Promise.all(t.map(async h=>{if(h!==s)try{await h._remove(a)}catch{}})),new n(s,e,r))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Wd(n){let e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(pf(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Vy(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(gf(e))return"Blackberry";if(_f(e))return"Webos";if(Ly(e))return"Safari";if((e.includes("chrome/")||My(e))&&!e.includes("edge/"))return"Chrome";if(mf(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=n.match(t);if(r?.length===2)return r[1]}return"Other"}function Vy(n=Xe()){return/firefox\//i.test(n)}function Ly(n=Xe()){let e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function My(n=Xe()){return/crios\//i.test(n)}function pf(n=Xe()){return/iemobile/i.test(n)}function mf(n=Xe()){return/android/i.test(n)}function gf(n=Xe()){return/blackberry/i.test(n)}function _f(n=Xe()){return/webos/i.test(n)}function Fy(n=Xe()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function Uy(){return Ed()&&document.documentMode===10}function By(n=Xe()){return Fy(n)||mf(n)||_f(n)||gf(n)||/windows phone/i.test(n)||pf(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function yf(n,e=[]){let t;switch(n){case"Browser":t=Wd(Xe());break;case"Worker":t=`${Wd(Xe())}-${n}`;break;default:t=n}let r=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${ur}/${r}`}/**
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
 */var hc=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let r=s=>new Promise((a,c)=>{try{let l=e(s);a(l)}catch(l){c(l)}});r.onAbort=t,this.queue.push(r);let i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let r of this.queue)await r(e),r.onAbort&&t.push(r.onAbort)}catch(r){t.reverse();for(let i of t)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r?.message})}}};/**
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
 */async function qy(n,e={}){return rt(n,"GET","/v2/passwordPolicy",He(n,e))}/**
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
 */var jy=6,dc=class{constructor(e){let t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??jy,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join("")??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){let t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){let r=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;r&&(t.meetsMinPasswordLength=e.length>=r),i&&(t.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let r;for(let i=0;i<e.length;i++)r=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(t,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,t,r,i,s){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=s))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fc=class{constructor(e,t,r,i){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=r,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Ks(this),this.idTokenSubscription=new Ks(this),this.beforeStateQueue=new hc(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=of,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise(s=>this._resolvePersistenceManagerAvailable=s)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=kn(t)),this._initializationPromise=this.queue(async()=>{if(!this._deleted&&(this.persistenceManager=await $s.create(this,e),this._resolvePersistenceManagerAvailable?.(),!this._deleted)){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=this.currentUser?.uid||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{let t=await js(this,{idToken:e}),r=await hn._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(r)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if(gt(this.app)){let s=this.app.settings.authIdToken;return s?new Promise(a=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(s).then(a,a))}):this.directlySetCurrentUser(null)}let t=await this.assertedPersistence.getCurrentUser(),r=t,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let s=this.redirectUser?._redirectEventId,a=r?._redirectEventId,c=await this.tryRedirectSignIn(e);(!s||s===a)&&c?.user&&(r=c.user,i=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(r)}catch(s){r=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(s))}return r?this.reloadAndSetCurrentUserOrClear(r):this.directlySetCurrentUser(null)}return ce(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r):this.reloadAndSetCurrentUserOrClear(r)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await zs(e)}catch(t){if(t?.code!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=Ay()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(gt(this.app))return Promise.reject(Dn(this));let t=e?Ue(e):null;return t&&ce(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&ce(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return gt(this.app)?Promise.reject(Dn(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return gt(this.app)?Promise.reject(Dn(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(kn(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await qy(this),t=new dc(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new Ut("auth","Firebase",e())}onAuthStateChanged(e,t,r){return this.registerStateListener(this.authStateSubscription,e,t,r)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,r){return this.registerStateListener(this.idTokenSubscription,e,t,r)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let r=this.onAuthStateChanged(()=>{r(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(r.tenantId=this.tenantId),await Oy(this,r)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,t){let r=await this.getOrInitRedirectPersistenceManager(t);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&kn(e)||this._popupRedirectResolver;ce(t,this,"argument-error"),this.redirectPersistenceManager=await $s.create(this,[kn(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);let e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,r,i){if(this._deleted)return()=>{};let s=typeof t=="function"?t:t.next.bind(t),a=!1,c=this._isInitialized?Promise.resolve():this._initializationPromise;if(ce(c,this,"internal-error"),c.then(()=>{a||s(this.currentUser)}),typeof t=="function"){let l=e.addObserver(t,r,i);return()=>{a=!0,l()}}else{let l=e.addObserver(t);return()=>{a=!0,l()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return ce(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=yf(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){let e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);let t=await this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader();t&&(e["X-Firebase-Client"]=t);let r=await this._getAppCheckToken();return r&&(e["X-Firebase-AppCheck"]=r),e}async _getAppCheckToken(){if(gt(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let e=await this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken();return e?.error&&vy(`Error while retrieving App Check token: ${e.error}`),e?.token}};function fr(n){return Ue(n)}var Ks=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=bd(t=>this.observer=t)}get next(){return ce(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Pc={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function zy(n){Pc=n}function Gy(n){return Pc.loadJS(n)}function $y(){return Pc.recaptchaEnterpriseScript}function Ky(n){return`__${n}${Math.floor(Math.random()*1e6)}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var pc=class{constructor(){this.enterprise=new mc}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},mc=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};var Wy="recaptcha-enterprise",vi="NO_RECAPTCHA",Ws=class{constructor(e){this.type=Wy,this.auth=fr(e)}async verify(e="verify",t=!1){async function r(s){if(!t){if(s.tenantId==null&&s._agentRecaptchaConfig!=null)return s._agentRecaptchaConfig.siteKey;if(s.tenantId!=null&&s._tenantRecaptchaConfigs[s.tenantId]!==void 0)return s._tenantRecaptchaConfigs[s.tenantId].siteKey}return new Promise(async(a,c)=>{lf(s,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(l=>{if(l.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{let h=new qs(l);return s.tenantId==null?s._agentRecaptchaConfig=h:s._tenantRecaptchaConfigs[s.tenantId]=h,a(h.siteKey)}}).catch(l=>{c(l)})})}function i(s,a,c){let l=window.grecaptcha;Gd(l)?l.enterprise.ready(()=>{l.enterprise.execute(s,{action:e}).then(h=>{a(h)}).catch(()=>{a(vi)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new pc().execute("siteKey",{action:"verify"}):new Promise((s,a)=>{r(this.auth).then(c=>{if(!t&&Gd(window.grecaptcha))i(c,s,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let l=$y();l.length!==0&&(l+=c),Gy(l).then(()=>{i(c,s,a)}).catch(h=>{a(h)})}}).catch(c=>{a(c)})})}};async function _i(n,e,t,r=!1,i=!1){let s=new Ws(n),a;if(i)a=vi;else try{a=await s.verify(t)}catch{a=await s.verify(t,!0)}let c={...e};if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in c){let l=c.phoneEnrollmentInfo.phoneNumber,h=c.phoneEnrollmentInfo.recaptchaToken;Object.assign(c,{phoneEnrollmentInfo:{phoneNumber:l,recaptchaToken:h,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in c){let l=c.phoneSignInInfo.recaptchaToken;Object.assign(c,{phoneSignInInfo:{recaptchaToken:l,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return c}return r?Object.assign(c,{captchaResp:a}):Object.assign(c,{captchaResponse:a}),Object.assign(c,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(c,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),c}async function Ei(n,e,t,r,i){if(i==="EMAIL_PASSWORD_PROVIDER")if(n._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let s=await _i(n,e,t,t==="getOobCode");return r(n,s)}else return r(n,e).catch(async s=>{if(s.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let a=await _i(n,e,t,t==="getOobCode");return r(n,a)}else return Promise.reject(s)});else if(i==="PHONE_PROVIDER")if(n._getRecaptchaConfig()?.isProviderEnabled("PHONE_PROVIDER")){let s=await _i(n,e,t);return r(n,s).catch(async a=>{if(n._getRecaptchaConfig()?.getProviderEnforcementState("PHONE_PROVIDER")==="AUDIT"&&(a.code==="auth/missing-recaptcha-token"||a.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let c=await _i(n,e,t,!1,!0);return r(n,c)}return Promise.reject(a)})}else{let s=await _i(n,e,t,!1,!0);return r(n,s)}else return Promise.reject(i+" provider is not supported.")}async function Hy(n){let e=fr(n),t=await lf(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),r=new qs(t);e.tenantId==null?e._agentRecaptchaConfig=r:e._tenantRecaptchaConfigs[e.tenantId]=r,r.isAnyProviderEnabled()&&new Ws(e).verify()}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Cc(n,e){let t=xs(n,"auth");if(t.isInitialized()){let i=t.getImmediate(),s=t.getOptions();if(on(s,e??{}))return i;qt(i,"already-initialized")}return t.initialize({options:e})}function Qy(n,e){let t=e?.persistence||[],r=(Array.isArray(t)?t:[t]).map(kn);e?.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(r,e?.popupRedirectResolver)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var On=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return xt("not implemented")}_getIdTokenResponse(e){return xt("not implemented")}_linkToIdToken(e,t){return xt("not implemented")}_getReauthenticationResolver(e){return xt("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Jy(n,e){return rt(n,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Yy(n,e){return Mn(n,"POST","/v1/accounts:signInWithPassword",He(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Xy(n,e){return Mn(n,"POST","/v1/accounts:signInWithEmailLink",He(n,e))}async function Zy(n,e){return Mn(n,"POST","/v1/accounts:signInWithEmailLink",He(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bi=class n extends On{constructor(e,t,r,i=null){super("password",r),this._email=e,this._password=t,this._tenantId=i}static _fromEmailAndPassword(e,t){return new n(e,t,"password")}static _fromEmailAndCode(e,t,r=null){return new n(e,t,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Ei(e,t,"signInWithPassword",Yy,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return Xy(e,{email:this._email,oobCode:this._password});default:qt(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let r={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Ei(e,r,"signUpPassword",Jy,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return Zy(e,{idToken:t,email:this._email,oobCode:this._password});default:qt(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function hr(n,e){return Mn(n,"POST","/v1/accounts:signInWithIdp",He(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ew="http://localhost",Vn=class n extends On{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new n(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):qt("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:i,...s}=t;if(!r||!i)return null;let a=new n(r,i);return a.idToken=s.idToken||void 0,a.accessToken=s.accessToken||void 0,a.secret=s.secret,a.nonce=s.nonce,a.pendingToken=s.pendingToken||null,a}_getIdTokenResponse(e){let t=this.buildRequest();return hr(e,t)}_linkToIdToken(e,t){let r=this.buildRequest();return r.idToken=t,hr(e,r)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,hr(e,t)}buildRequest(){let e={requestUri:ew,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=Cs(t)}return e}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Hd(n,e){return rt(n,"POST","/v1/accounts:sendVerificationCode",He(n,e))}async function tw(n,e){return Mn(n,"POST","/v1/accounts:signInWithPhoneNumber",He(n,e))}async function nw(n,e){let t=await Mn(n,"POST","/v1/accounts:signInWithPhoneNumber",He(n,e));if(t.temporaryProof)throw yi(n,"account-exists-with-different-credential",t);return t}var rw={USER_NOT_FOUND:"user-not-found"};async function iw(n,e){let t={...e,operation:"REAUTH"};return Mn(n,"POST","/v1/accounts:signInWithPhoneNumber",He(n,t),rw)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Si=class n extends On{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new n({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new n({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return tw(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return nw(e,{idToken:t,...this._makeVerificationRequest()})}_getReauthenticationResolver(e){return iw(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:r,verificationCode:i}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:r,code:i}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:r,phoneNumber:i,temporaryProof:s}=e;return!r&&!t&&!i&&!s?null:new n({verificationId:t,verificationCode:r,phoneNumber:i,temporaryProof:s})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function sw(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function ow(n){let e=ar(cr(n)).link,t=e?ar(cr(e)).deep_link_id:null,r=ar(cr(n)).deep_link_id;return(r?ar(cr(r)).link:null)||r||t||e||n}var Hs=class n{constructor(e){let t=ar(cr(e)),r=t.apiKey??null,i=t.oobCode??null,s=sw(t.mode??null);ce(r&&i&&s,"argument-error"),this.apiKey=r,this.operation=s,this.code=i,this.continueUrl=t.continueUrl??null,this.languageCode=t.lang??null,this.tenantId=t.tenantId??null}static parseLink(e){let t=ow(e);try{return new n(t)}catch{return null}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jt=class n{constructor(){this.providerId=n.PROVIDER_ID}static credential(e,t){return bi._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let r=Hs.parseLink(t);return ce(r,"argument-error"),bi._fromEmailAndCode(e,r.code,r.tenantId)}};jt.PROVIDER_ID="password";jt.EMAIL_PASSWORD_SIGN_IN_METHOD="password";jt.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gc=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};/**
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
 */var dr=class extends gc{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ri=class n extends dr{constructor(){super("facebook.com")}static credential(e){return Vn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};Ri.FACEBOOK_SIGN_IN_METHOD="facebook.com";Ri.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Pi=class n extends dr{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return Vn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:r}=e;if(!t&&!r)return null;try{return n.credential(t,r)}catch{return null}}};Pi.GOOGLE_SIGN_IN_METHOD="google.com";Pi.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ci=class n extends dr{constructor(){super("github.com")}static credential(e){return Vn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};Ci.GITHUB_SIGN_IN_METHOD="github.com";Ci.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var ki=class n extends dr{constructor(){super("twitter.com")}static credential(e,t){return Vn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:r}=e;if(!t||!r)return null;try{return n.credential(t,r)}catch{return null}}};ki.TWITTER_SIGN_IN_METHOD="twitter.com";ki.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var Di=class n{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,r,i=!1){let s=await hn._fromIdTokenResponse(e,r,i),a=Qd(r);return new n({user:s,providerId:a,_tokenResponse:r,operationType:t})}static async _forOperation(e,t,r){await e._updateTokensIfNecessary(r,!0);let i=Qd(r);return new n({user:e,providerId:i,_tokenResponse:r,operationType:t})}};function Qd(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var _c=class n extends ut{constructor(e,t,r,i){super(t.code,t.message),this.operationType=r,this.user=i,Object.setPrototypeOf(this,n.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,t,r,i){return new n(e,t,r,i)}};function wf(n,e,t,r){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(s=>{throw s.code==="auth/multi-factor-auth-required"?_c._fromErrorAndOperation(n,s,e,r):s})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */async function aw(n,e,t=!1){let r=await Ti(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return Di._forOperation(n,"link",r)}/**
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
 */async function If(n,e,t=!1){let{auth:r}=n;if(gt(r.app))return Promise.reject(Dn(r));let i="reauthenticate";try{let s=await Ti(n,wf(r,i,e,n),t);ce(s.idToken,r,"internal-error");let a=Rc(s.idToken);ce(a,r,"internal-error");let{sub:c}=a;return ce(n.uid===c,r,"user-mismatch"),Di._forOperation(n,i,s)}catch(s){throw s?.code==="auth/user-not-found"&&qt(r,"user-mismatch"),s}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function vf(n,e,t=!1){if(gt(n.app))return Promise.reject(Dn(n));let r="signIn",i=await wf(n,r,e),s=await Di._fromIdTokenResponse(n,r,i);return t||await n._updateCurrentUser(s.user),s}async function Ef(n,e){return vf(fr(n),e)}async function kc(n,e){return If(Ue(n),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */async function cw(n){let e=fr(n);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}function Dc(n,e,t){return gt(n.app)?Promise.reject(Dn(n)):Ef(Ue(n),jt.credential(e,t)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&cw(n),r})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */function Nc(n){return Ue(n).signOut()}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */function Jd(n,e){return rt(n,"POST","/v2/accounts/mfaEnrollment:start",He(n,e))}function uw(n,e){return rt(n,"POST","/v2/accounts/mfaEnrollment:finalize",He(n,e))}function lw(n,e){return rt(n,"POST","/v2/accounts/mfaEnrollment:start",He(n,e))}function hw(n,e){return rt(n,"POST","/v2/accounts/mfaEnrollment:finalize",He(n,e))}var Qs="__sak";/**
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
 */var Js=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(Qs,"1"),this.storage.removeItem(Qs),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dw=1e3,fw=10,Ys=class extends Js{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=By(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let r=this.storage.getItem(t),i=this.localCache[t];r!==i&&e(t,i,r)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,c,l)=>{this.notifyListeners(a,l)});return}let r=e.key;t?this.detachListener():this.stopPolling();let i=()=>{let a=this.storage.getItem(r);!t&&this.localCache[r]===a||this.notifyListeners(r,a)},s=this.storage.getItem(r);Uy()&&s!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,fw):i()}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let i of Array.from(r))i(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:r}),!0)})},dw)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};Ys.type="LOCAL";var xc=Ys;/**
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
 */var pw=1e3;function sc(n){let e=n.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),t=RegExp(`${e}=([^;]+)`);return document.cookie.match(t)?.[1]??null}function oc(n){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${n.split(":")[3]}`}var yc=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:navigator.cookieEnabled??!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=oc(e);return window.cookieStore?(await window.cookieStore.get(t))?.value:sc(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let r=oc(e);document.cookie=`${r}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let r=oc(e);if(window.cookieStore){let c=(h=>{let _=h.changed.find(A=>A.name===r);_&&t(_.value),h.deleted.find(A=>A.name===r)&&t(null)}),l=()=>window.cookieStore.removeEventListener("change",c);return this.listenerUnsubscribes.set(t,l),window.cookieStore.addEventListener("change",c)}let i=sc(r),s=setInterval(()=>{let c=sc(r);c!==i&&(t(c),i=c)},pw),a=()=>clearInterval(s);this.listenerUnsubscribes.set(t,a)}_removeListener(e,t){let r=this.listenerUnsubscribes.get(t);r&&(r(),this.listenerUnsubscribes.delete(t))}};yc.type="COOKIE";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xs=class extends Js{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};Xs.type="SESSION";var Oc=Xs;/**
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
 */function mw(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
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
 */var Zs=class n{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(i=>i.isListeningto(e));if(t)return t;let r=new n(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:r,eventType:i,data:s}=t.data,a=this.handlersMap[i];if(!a?.size)return;t.ports[0].postMessage({status:"ack",eventId:r,eventType:i});let c=Array.from(a).map(async h=>h(t.origin,s)),l=await mw(c);t.ports[0].postMessage({status:"done",eventId:r,eventType:i,response:l})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};Zs.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Tf(n="",e=10){let t="";for(let r=0;r<e;r++)t+=Math.floor(Math.random()*10);return n+t}/**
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
 */var wc=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,r=50){let i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let s,a;return new Promise((c,l)=>{let h=Tf("",20);i.port1.start();let _=setTimeout(()=>{l(new Error("unsupported_event"))},r);a={messageChannel:i,onMessage(I){let A=I;if(A.data.eventId===h)switch(A.data.status){case"ack":clearTimeout(_),s=setTimeout(()=>{l(new Error("timeout"))},3e3);break;case"done":clearTimeout(s),c(A.data.response);break;default:clearTimeout(_),clearTimeout(s),l(new Error("invalid_response"));break}}},this.handlers.add(a),i.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:h,data:t},[i.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Yd(){return window}/**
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
 */function Af(){return typeof Yd().WorkerGlobalScope<"u"&&typeof Yd().importScripts=="function"}async function gw(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function _w(){return navigator?.serviceWorker?.controller||null}function yw(){return Af()?self:null}/**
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
 */var bf="firebaseLocalStorageDb",ww=1,eo="firebaseLocalStorage",Sf="fbase_key",Ln=class{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}};function oo(n,e){return n.transaction([eo],e?"readwrite":"readonly").objectStore(eo)}function Iw(){let n=indexedDB.deleteDatabase(bf);return new Ln(n).toPromise()}function Ic(){let n=indexedDB.open(bf,ww);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{let r=n.result;try{r.createObjectStore(eo,{keyPath:Sf})}catch(i){t(i)}}),n.addEventListener("success",async()=>{let r=n.result;r.objectStoreNames.contains(eo)?e(r):(r.close(),await Iw(),e(await Ic()))})})}async function Xd(n,e,t){let r=oo(n,!0).put({[Sf]:e,value:t});return new Ln(r).toPromise()}async function vw(n,e){let t=oo(n,!1).get(e),r=await new Ln(t).toPromise();return r===void 0?null:r.value}function Zd(n,e){let t=oo(n,!0).delete(e);return new Ln(t).toPromise()}var Ew=800,Tw=3,vc=class{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Ic(),this.db)}async _withRetries(e){let t=0;for(;;)try{let r=await this._openDb();return await e(r)}catch(r){if(t++>Tw)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return Af()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Zs._getInstance(yw()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await gw(),!this.activeServiceWorker)return;this.sender=new wc(this.activeServiceWorker);let e=await this.sender._send("ping",{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||_w()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;let e=await Ic();return await Xd(e,Qs,"1"),await Zd(e,Qs),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(r=>Xd(r,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){let t=await this._withRetries(r=>vw(r,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>Zd(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){let e=await this._withRetries(i=>{let s=oo(i,!1).getAll();return new Ln(s).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];let t=[],r=new Set;if(e.length!==0)for(let{fbase_key:i,value:s}of e)r.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(s)&&(this.notifyListeners(i,s),t.push(i));for(let i of Object.keys(this.localCache))this.localCache[i]&&!r.has(i)&&(this.notifyListeners(i,null),t.push(i));return t}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let i of Array.from(r))i(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),Ew)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}};vc.type="LOCAL";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ef(n,e){return rt(n,"POST","/v2/accounts/mfaSignIn:start",He(n,e))}function Aw(n,e){return rt(n,"POST","/v2/accounts/mfaSignIn:finalize",He(n,e))}function bw(n,e){return rt(n,"POST","/v2/accounts/mfaSignIn:finalize",He(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var FE=Ky("rcb"),UE=new xn(3e4,6e4);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fs="recaptcha";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Sw(n,e,t){if(!n._getRecaptchaConfig())try{await Hy(n)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let r;if(typeof e=="string"?r={phoneNumber:e}:r=e,"session"in r){let i=r.session;if("phoneNumber"in r){ce(i.type==="enroll",n,"internal-error");let s={idToken:i.credential,phoneEnrollmentInfo:{phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await Ei(n,s,"mfaSmsEnrollment",async(h,_)=>{if(_.phoneEnrollmentInfo.captchaResponse===vi){ce(t?.type===Fs,h,"argument-error");let I=await ac(h,_,t);return Jd(h,I)}return Jd(h,_)},"PHONE_PROVIDER").catch(h=>Promise.reject(h))).phoneSessionInfo.sessionInfo}else{ce(i.type==="signin",n,"internal-error");let s=r.multiFactorHint?.uid||r.multiFactorUid;ce(s,n,"missing-multi-factor-info");let a={mfaPendingCredential:i.credential,mfaEnrollmentId:s,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await Ei(n,a,"mfaSmsSignIn",async(_,I)=>{if(I.phoneSignInInfo.captchaResponse===vi){ce(t?.type===Fs,_,"argument-error");let A=await ac(_,I,t);return ef(_,A)}return ef(_,I)},"PHONE_PROVIDER").catch(_=>Promise.reject(_))).phoneResponseInfo.sessionInfo}}else{let i={phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await Ei(n,i,"sendVerificationCode",async(l,h)=>{if(h.captchaResponse===vi){ce(t?.type===Fs,l,"argument-error");let _=await ac(l,h,t);return Hd(l,_)}return Hd(l,h)},"PHONE_PROVIDER").catch(l=>Promise.reject(l))).sessionInfo}}finally{t?._reset()}}async function ac(n,e,t){ce(t.type===Fs,n,"argument-error");let r=await t.verify();ce(typeof r=="string",n,"argument-error");let i={...e};if("phoneEnrollmentInfo"in i){let s=i.phoneEnrollmentInfo.phoneNumber,a=i.phoneEnrollmentInfo.captchaResponse,c=i.phoneEnrollmentInfo.clientType,l=i.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(i,{phoneEnrollmentInfo:{phoneNumber:s,recaptchaToken:r,captchaResponse:a,clientType:c,recaptchaVersion:l}}),i}else if("phoneSignInInfo"in i){let s=i.phoneSignInInfo.captchaResponse,a=i.phoneSignInInfo.clientType,c=i.phoneSignInInfo.recaptchaVersion;return Object.assign(i,{phoneSignInInfo:{recaptchaToken:r,captchaResponse:s,clientType:a,recaptchaVersion:c}}),i}else return Object.assign(i,{recaptchaToken:r}),i}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ni=class n{constructor(e){this.providerId=n.PROVIDER_ID,this.auth=fr(e)}verifyPhoneNumber(e,t){return Sw(this.auth,e,Ue(t))}static credential(e,t){return Si._fromVerification(e,t)}static credentialFromResult(e){let t=e;return n.credentialFromTaggedObject(t)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:r}=e;return t&&r?Si._fromTokenResponse(t,r):null}};Ni.PROVIDER_ID="phone";Ni.PHONE_SIGN_IN_METHOD="phone";/**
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
 */var xi=class extends On{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return hr(e,this._buildIdpRequest())}_linkToIdToken(e,t){return hr(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return hr(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function Rw(n){return vf(n.auth,new xi(n),n.bypassAuthState)}function Pw(n){let{auth:e,user:t}=n;return ce(t,e,"internal-error"),If(t,new xi(n),n.bypassAuthState)}async function Cw(n){let{auth:e,user:t}=n;return ce(t,e,"internal-error"),aw(t,new xi(n),n.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ec=class{constructor(e,t,r,i,s=!1){this.auth=e,this.resolver=r,this.user=i,this.bypassAuthState=s,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){let{urlResponse:t,sessionId:r,postBody:i,tenantId:s,error:a,type:c}=e;if(a){this.reject(a);return}let l={auth:this.auth,requestUri:t,sessionId:r,tenantId:s||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(l))}catch(h){this.reject(h)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return Rw;case"linkViaPopup":case"linkViaRedirect":return Cw;case"reauthViaPopup":case"reauthViaRedirect":return Pw;default:qt(this.auth,"internal-error")}}resolve(e){Nn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){Nn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var kw=new xn(2e3,1e4);var Tc=class n extends Ec{constructor(e,t,r,i,s){super(e,t,i,s),this.provider=r,this.authWindow=null,this.pollId=null,n.currentPopupAction&&n.currentPopupAction.cancel(),n.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return ce(e,this.auth,"internal-error"),e}async onExecution(){Nn(this.filter.length===1,"Popup operations only handle one event");let e=Tf();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(lr(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(lr(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,n.currentPopupAction=null}pollUserCancellation(){let e=()=>{if(this.authWindow?.window?.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(lr(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,kw.get())};e()}};Tc.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var BE=600*1e3;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var qE=new xn(3e4,6e4);/**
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
 */var jE=new xn(5e3,15e3);/**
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
 */var zE=encodeURIComponent("fac");/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var to=class{constructor(e){this.factorId=e}_process(e,t,r){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,r);case"signin":return this._finalizeSignIn(e,t.credential);default:return xt("unexpected MultiFactorSessionType")}}},Ac=class n extends to{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new n(e)}_finalizeEnroll(e,t,r){return uw(e,{idToken:t,displayName:r,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return Aw(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},no=class{constructor(){}static assertion(e){return Ac._fromCredential(e)}};no.FACTOR_ID="phone";var ro=class{static assertionForEnrollment(e,t){return io._fromSecret(e,t)}static assertionForSignIn(e,t){return io._fromEnrollmentId(e,t)}static async generateSecret(e){let t=e;ce(typeof t.user?.auth<"u","internal-error");let r=await lw(t.user.auth,{idToken:t.credential,totpEnrollmentInfo:{}});return so._fromStartTotpMfaEnrollmentResponse(r,t.user.auth)}};ro.FACTOR_ID="totp";var io=class n extends to{constructor(e,t,r){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=r}static _fromSecret(e,t){return new n(t,void 0,e)}static _fromEnrollmentId(e,t){return new n(t,e)}async _finalizeEnroll(e,t,r){return ce(typeof this.secret<"u",e,"argument-error"),hw(e,{idToken:t,displayName:r,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){ce(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let r={verificationCode:this.otp};return bw(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:r})}},so=class n{constructor(e,t,r,i,s,a,c){this.sessionInfo=a,this.auth=c,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=r,this.codeIntervalSeconds=i,this.enrollmentCompletionDeadline=s}static _fromStartTotpMfaEnrollmentResponse(e,t){return new n(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){let r=!1;return(Ls(e)||Ls(t))&&(r=!0),r&&(Ls(e)&&(e=this.auth.currentUser?.email||"unknownuser"),Ls(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function Ls(n){return typeof n>"u"||n?.length===0}var tf="@firebase/auth",nf="1.11.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bc=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(r=>{e(r?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){ce(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Dw(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function Nw(n){un(new mt("auth",(e,{options:t})=>{let r=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),s=e.getProvider("app-check-internal"),{apiKey:a,authDomain:c}=r.options;ce(a&&!a.includes(":"),"invalid-api-key",{appName:r.name});let l={apiKey:a,authDomain:c,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:yf(n)},h=new fc(r,i,s,l);return Qy(h,t),h},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider("auth-internal").initialize()})),un(new mt("auth-internal",e=>{let t=fr(e.getProvider("auth").getImmediate());return(r=>new bc(r))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),bt(tf,nf,Dw(n)),bt(tf,nf,"esm2020")}/**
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
 */var xw=300,GE=gd("authIdTokenMaxAge")||xw;function Ow(){return document.getElementsByTagName("head")?.[0]??document}zy({loadJS(n){return new Promise((e,t)=>{let r=document.createElement("script");r.setAttribute("src",n),r.onload=e,r.onerror=i=>{let s=lr("internal-error");s.customData=i,t(s)},r.type="text/javascript",r.charset="UTF-8",Ow().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});Nw("Browser");var Rf=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},Pf={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var zt,Vc;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(m,d){function f(){}f.prototype=d.prototype,m.F=d.prototype,m.prototype=new f,m.prototype.constructor=m,m.D=function(y,g,T){for(var E=Array(arguments.length-2),Q=2;Q<arguments.length;Q++)E[Q-2]=arguments[Q];return d.prototype[g].apply(y,E)}}function t(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(r,t),r.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(m,d,f){f||(f=0);let y=Array(16);if(typeof d=="string")for(var g=0;g<16;++g)y[g]=d.charCodeAt(f++)|d.charCodeAt(f++)<<8|d.charCodeAt(f++)<<16|d.charCodeAt(f++)<<24;else for(g=0;g<16;++g)y[g]=d[f++]|d[f++]<<8|d[f++]<<16|d[f++]<<24;d=m.g[0],f=m.g[1],g=m.g[2];let T=m.g[3],E;E=d+(T^f&(g^T))+y[0]+3614090360&4294967295,d=f+(E<<7&4294967295|E>>>25),E=T+(g^d&(f^g))+y[1]+3905402710&4294967295,T=d+(E<<12&4294967295|E>>>20),E=g+(f^T&(d^f))+y[2]+606105819&4294967295,g=T+(E<<17&4294967295|E>>>15),E=f+(d^g&(T^d))+y[3]+3250441966&4294967295,f=g+(E<<22&4294967295|E>>>10),E=d+(T^f&(g^T))+y[4]+4118548399&4294967295,d=f+(E<<7&4294967295|E>>>25),E=T+(g^d&(f^g))+y[5]+1200080426&4294967295,T=d+(E<<12&4294967295|E>>>20),E=g+(f^T&(d^f))+y[6]+2821735955&4294967295,g=T+(E<<17&4294967295|E>>>15),E=f+(d^g&(T^d))+y[7]+4249261313&4294967295,f=g+(E<<22&4294967295|E>>>10),E=d+(T^f&(g^T))+y[8]+1770035416&4294967295,d=f+(E<<7&4294967295|E>>>25),E=T+(g^d&(f^g))+y[9]+2336552879&4294967295,T=d+(E<<12&4294967295|E>>>20),E=g+(f^T&(d^f))+y[10]+4294925233&4294967295,g=T+(E<<17&4294967295|E>>>15),E=f+(d^g&(T^d))+y[11]+2304563134&4294967295,f=g+(E<<22&4294967295|E>>>10),E=d+(T^f&(g^T))+y[12]+1804603682&4294967295,d=f+(E<<7&4294967295|E>>>25),E=T+(g^d&(f^g))+y[13]+4254626195&4294967295,T=d+(E<<12&4294967295|E>>>20),E=g+(f^T&(d^f))+y[14]+2792965006&4294967295,g=T+(E<<17&4294967295|E>>>15),E=f+(d^g&(T^d))+y[15]+1236535329&4294967295,f=g+(E<<22&4294967295|E>>>10),E=d+(g^T&(f^g))+y[1]+4129170786&4294967295,d=f+(E<<5&4294967295|E>>>27),E=T+(f^g&(d^f))+y[6]+3225465664&4294967295,T=d+(E<<9&4294967295|E>>>23),E=g+(d^f&(T^d))+y[11]+643717713&4294967295,g=T+(E<<14&4294967295|E>>>18),E=f+(T^d&(g^T))+y[0]+3921069994&4294967295,f=g+(E<<20&4294967295|E>>>12),E=d+(g^T&(f^g))+y[5]+3593408605&4294967295,d=f+(E<<5&4294967295|E>>>27),E=T+(f^g&(d^f))+y[10]+38016083&4294967295,T=d+(E<<9&4294967295|E>>>23),E=g+(d^f&(T^d))+y[15]+3634488961&4294967295,g=T+(E<<14&4294967295|E>>>18),E=f+(T^d&(g^T))+y[4]+3889429448&4294967295,f=g+(E<<20&4294967295|E>>>12),E=d+(g^T&(f^g))+y[9]+568446438&4294967295,d=f+(E<<5&4294967295|E>>>27),E=T+(f^g&(d^f))+y[14]+3275163606&4294967295,T=d+(E<<9&4294967295|E>>>23),E=g+(d^f&(T^d))+y[3]+4107603335&4294967295,g=T+(E<<14&4294967295|E>>>18),E=f+(T^d&(g^T))+y[8]+1163531501&4294967295,f=g+(E<<20&4294967295|E>>>12),E=d+(g^T&(f^g))+y[13]+2850285829&4294967295,d=f+(E<<5&4294967295|E>>>27),E=T+(f^g&(d^f))+y[2]+4243563512&4294967295,T=d+(E<<9&4294967295|E>>>23),E=g+(d^f&(T^d))+y[7]+1735328473&4294967295,g=T+(E<<14&4294967295|E>>>18),E=f+(T^d&(g^T))+y[12]+2368359562&4294967295,f=g+(E<<20&4294967295|E>>>12),E=d+(f^g^T)+y[5]+4294588738&4294967295,d=f+(E<<4&4294967295|E>>>28),E=T+(d^f^g)+y[8]+2272392833&4294967295,T=d+(E<<11&4294967295|E>>>21),E=g+(T^d^f)+y[11]+1839030562&4294967295,g=T+(E<<16&4294967295|E>>>16),E=f+(g^T^d)+y[14]+4259657740&4294967295,f=g+(E<<23&4294967295|E>>>9),E=d+(f^g^T)+y[1]+2763975236&4294967295,d=f+(E<<4&4294967295|E>>>28),E=T+(d^f^g)+y[4]+1272893353&4294967295,T=d+(E<<11&4294967295|E>>>21),E=g+(T^d^f)+y[7]+4139469664&4294967295,g=T+(E<<16&4294967295|E>>>16),E=f+(g^T^d)+y[10]+3200236656&4294967295,f=g+(E<<23&4294967295|E>>>9),E=d+(f^g^T)+y[13]+681279174&4294967295,d=f+(E<<4&4294967295|E>>>28),E=T+(d^f^g)+y[0]+3936430074&4294967295,T=d+(E<<11&4294967295|E>>>21),E=g+(T^d^f)+y[3]+3572445317&4294967295,g=T+(E<<16&4294967295|E>>>16),E=f+(g^T^d)+y[6]+76029189&4294967295,f=g+(E<<23&4294967295|E>>>9),E=d+(f^g^T)+y[9]+3654602809&4294967295,d=f+(E<<4&4294967295|E>>>28),E=T+(d^f^g)+y[12]+3873151461&4294967295,T=d+(E<<11&4294967295|E>>>21),E=g+(T^d^f)+y[15]+530742520&4294967295,g=T+(E<<16&4294967295|E>>>16),E=f+(g^T^d)+y[2]+3299628645&4294967295,f=g+(E<<23&4294967295|E>>>9),E=d+(g^(f|~T))+y[0]+4096336452&4294967295,d=f+(E<<6&4294967295|E>>>26),E=T+(f^(d|~g))+y[7]+1126891415&4294967295,T=d+(E<<10&4294967295|E>>>22),E=g+(d^(T|~f))+y[14]+2878612391&4294967295,g=T+(E<<15&4294967295|E>>>17),E=f+(T^(g|~d))+y[5]+4237533241&4294967295,f=g+(E<<21&4294967295|E>>>11),E=d+(g^(f|~T))+y[12]+1700485571&4294967295,d=f+(E<<6&4294967295|E>>>26),E=T+(f^(d|~g))+y[3]+2399980690&4294967295,T=d+(E<<10&4294967295|E>>>22),E=g+(d^(T|~f))+y[10]+4293915773&4294967295,g=T+(E<<15&4294967295|E>>>17),E=f+(T^(g|~d))+y[1]+2240044497&4294967295,f=g+(E<<21&4294967295|E>>>11),E=d+(g^(f|~T))+y[8]+1873313359&4294967295,d=f+(E<<6&4294967295|E>>>26),E=T+(f^(d|~g))+y[15]+4264355552&4294967295,T=d+(E<<10&4294967295|E>>>22),E=g+(d^(T|~f))+y[6]+2734768916&4294967295,g=T+(E<<15&4294967295|E>>>17),E=f+(T^(g|~d))+y[13]+1309151649&4294967295,f=g+(E<<21&4294967295|E>>>11),E=d+(g^(f|~T))+y[4]+4149444226&4294967295,d=f+(E<<6&4294967295|E>>>26),E=T+(f^(d|~g))+y[11]+3174756917&4294967295,T=d+(E<<10&4294967295|E>>>22),E=g+(d^(T|~f))+y[2]+718787259&4294967295,g=T+(E<<15&4294967295|E>>>17),E=f+(T^(g|~d))+y[9]+3951481745&4294967295,m.g[0]=m.g[0]+d&4294967295,m.g[1]=m.g[1]+(g+(E<<21&4294967295|E>>>11))&4294967295,m.g[2]=m.g[2]+g&4294967295,m.g[3]=m.g[3]+T&4294967295}r.prototype.v=function(m,d){d===void 0&&(d=m.length);let f=d-this.blockSize,y=this.C,g=this.h,T=0;for(;T<d;){if(g==0)for(;T<=f;)i(this,m,T),T+=this.blockSize;if(typeof m=="string"){for(;T<d;)if(y[g++]=m.charCodeAt(T++),g==this.blockSize){i(this,y),g=0;break}}else for(;T<d;)if(y[g++]=m[T++],g==this.blockSize){i(this,y),g=0;break}}this.h=g,this.o+=d},r.prototype.A=function(){var m=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);m[0]=128;for(var d=1;d<m.length-8;++d)m[d]=0;d=this.o*8;for(var f=m.length-8;f<m.length;++f)m[f]=d&255,d/=256;for(this.v(m),m=Array(16),d=0,f=0;f<4;++f)for(let y=0;y<32;y+=8)m[d++]=this.g[f]>>>y&255;return m};function s(m,d){var f=c;return Object.prototype.hasOwnProperty.call(f,m)?f[m]:f[m]=d(m)}function a(m,d){this.h=d;let f=[],y=!0;for(let g=m.length-1;g>=0;g--){let T=m[g]|0;y&&T==d||(f[g]=T,y=!1)}this.g=f}var c={};function l(m){return-128<=m&&m<128?s(m,function(d){return new a([d|0],d<0?-1:0)}):new a([m|0],m<0?-1:0)}function h(m){if(isNaN(m)||!isFinite(m))return I;if(m<0)return M(h(-m));let d=[],f=1;for(let y=0;m>=f;y++)d[y]=m/f|0,f*=4294967296;return new a(d,0)}function _(m,d){if(m.length==0)throw Error("number format error: empty string");if(d=d||10,d<2||36<d)throw Error("radix out of range: "+d);if(m.charAt(0)=="-")return M(_(m.substring(1),d));if(m.indexOf("-")>=0)throw Error('number format error: interior "-" character');let f=h(Math.pow(d,8)),y=I;for(let T=0;T<m.length;T+=8){var g=Math.min(8,m.length-T);let E=parseInt(m.substring(T,T+g),d);g<8?(g=h(Math.pow(d,g)),y=y.j(g).add(h(E))):(y=y.j(f),y=y.add(h(E)))}return y}var I=l(0),A=l(1),P=l(16777216);n=a.prototype,n.m=function(){if(B(this))return-M(this).m();let m=0,d=1;for(let f=0;f<this.g.length;f++){let y=this.i(f);m+=(y>=0?y:4294967296+y)*d,d*=4294967296}return m},n.toString=function(m){if(m=m||10,m<2||36<m)throw Error("radix out of range: "+m);if(R(this))return"0";if(B(this))return"-"+M(this).toString(m);let d=h(Math.pow(m,6));var f=this;let y="";for(;;){let g=L(f,d).g;f=q(f,g.j(d));let T=((f.g.length>0?f.g[0]:f.h)>>>0).toString(m);if(f=g,R(f))return T+y;for(;T.length<6;)T="0"+T;y=T+y}},n.i=function(m){return m<0?0:m<this.g.length?this.g[m]:this.h};function R(m){if(m.h!=0)return!1;for(let d=0;d<m.g.length;d++)if(m.g[d]!=0)return!1;return!0}function B(m){return m.h==-1}n.l=function(m){return m=q(this,m),B(m)?-1:R(m)?0:1};function M(m){let d=m.g.length,f=[];for(let y=0;y<d;y++)f[y]=~m.g[y];return new a(f,~m.h).add(A)}n.abs=function(){return B(this)?M(this):this},n.add=function(m){let d=Math.max(this.g.length,m.g.length),f=[],y=0;for(let g=0;g<=d;g++){let T=y+(this.i(g)&65535)+(m.i(g)&65535),E=(T>>>16)+(this.i(g)>>>16)+(m.i(g)>>>16);y=E>>>16,T&=65535,E&=65535,f[g]=E<<16|T}return new a(f,f[f.length-1]&-2147483648?-1:0)};function q(m,d){return m.add(M(d))}n.j=function(m){if(R(this)||R(m))return I;if(B(this))return B(m)?M(this).j(M(m)):M(M(this).j(m));if(B(m))return M(this.j(M(m)));if(this.l(P)<0&&m.l(P)<0)return h(this.m()*m.m());let d=this.g.length+m.g.length,f=[];for(var y=0;y<2*d;y++)f[y]=0;for(y=0;y<this.g.length;y++)for(let g=0;g<m.g.length;g++){let T=this.i(y)>>>16,E=this.i(y)&65535,Q=m.i(g)>>>16,K=m.i(g)&65535;f[2*y+2*g]+=E*K,O(f,2*y+2*g),f[2*y+2*g+1]+=T*K,O(f,2*y+2*g+1),f[2*y+2*g+1]+=E*Q,O(f,2*y+2*g+1),f[2*y+2*g+2]+=T*Q,O(f,2*y+2*g+2)}for(m=0;m<d;m++)f[m]=f[2*m+1]<<16|f[2*m];for(m=d;m<2*d;m++)f[m]=0;return new a(f,0)};function O(m,d){for(;(m[d]&65535)!=m[d];)m[d+1]+=m[d]>>>16,m[d]&=65535,d++}function U(m,d){this.g=m,this.h=d}function L(m,d){if(R(d))throw Error("division by zero");if(R(m))return new U(I,I);if(B(m))return d=L(M(m),d),new U(M(d.g),M(d.h));if(B(d))return d=L(m,M(d)),new U(M(d.g),d.h);if(m.g.length>30){if(B(m)||B(d))throw Error("slowDivide_ only works with positive integers.");for(var f=A,y=d;y.l(m)<=0;)f=N(f),y=N(y);var g=v(f,1),T=v(y,1);for(y=v(y,2),f=v(f,2);!R(y);){var E=T.add(y);E.l(m)<=0&&(g=g.add(f),T=E),y=v(y,1),f=v(f,1)}return d=q(m,g.j(d)),new U(g,d)}for(g=I;m.l(d)>=0;){for(f=Math.max(1,Math.floor(m.m()/d.m())),y=Math.ceil(Math.log(f)/Math.LN2),y=y<=48?1:Math.pow(2,y-48),T=h(f),E=T.j(d);B(E)||E.l(m)>0;)f-=y,T=h(f),E=T.j(d);R(T)&&(T=A),g=g.add(T),m=q(m,E)}return new U(g,m)}n.B=function(m){return L(this,m).h},n.and=function(m){let d=Math.max(this.g.length,m.g.length),f=[];for(let y=0;y<d;y++)f[y]=this.i(y)&m.i(y);return new a(f,this.h&m.h)},n.or=function(m){let d=Math.max(this.g.length,m.g.length),f=[];for(let y=0;y<d;y++)f[y]=this.i(y)|m.i(y);return new a(f,this.h|m.h)},n.xor=function(m){let d=Math.max(this.g.length,m.g.length),f=[];for(let y=0;y<d;y++)f[y]=this.i(y)^m.i(y);return new a(f,this.h^m.h)};function N(m){let d=m.g.length+1,f=[];for(let y=0;y<d;y++)f[y]=m.i(y)<<1|m.i(y-1)>>>31;return new a(f,m.h)}function v(m,d){let f=d>>5;d%=32;let y=m.g.length-f,g=[];for(let T=0;T<y;T++)g[T]=d>0?m.i(T+f)>>>d|m.i(T+f+1)<<32-d:m.i(T+f);return new a(g,m.h)}r.prototype.digest=r.prototype.A,r.prototype.reset=r.prototype.u,r.prototype.update=r.prototype.v,Vc=Pf.Md5=r,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.B,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=h,a.fromString=_,zt=Pf.Integer=a}).apply(typeof Rf<"u"?Rf:typeof self<"u"?self:typeof window<"u"?window:{});var ao=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},Gt={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Lc,Vw,pr,Mc,Oi,co,Fc,Uc,Bc;(function(){var n,e=Object.defineProperty;function t(o){o=[typeof globalThis=="object"&&globalThis,o,typeof window=="object"&&window,typeof self=="object"&&self,typeof ao=="object"&&ao];for(var u=0;u<o.length;++u){var p=o[u];if(p&&p.Math==Math)return p}throw Error("Cannot find global object")}var r=t(this);function i(o,u){if(u)e:{var p=r;o=o.split(".");for(var w=0;w<o.length-1;w++){var b=o[w];if(!(b in p))break e;p=p[b]}o=o[o.length-1],w=p[o],u=u(w),u!=w&&u!=null&&e(p,o,{configurable:!0,writable:!0,value:u})}}i("Symbol.dispose",function(o){return o||Symbol("Symbol.dispose")}),i("Array.prototype.values",function(o){return o||function(){return this[Symbol.iterator]()}}),i("Object.entries",function(o){return o||function(u){var p=[],w;for(w in u)Object.prototype.hasOwnProperty.call(u,w)&&p.push([w,u[w]]);return p}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var s=s||{},a=this||self;function c(o){var u=typeof o;return u=="object"&&o!=null||u=="function"}function l(o,u,p){return o.call.apply(o.bind,arguments)}function h(o,u,p){return h=l,h.apply(null,arguments)}function _(o,u){var p=Array.prototype.slice.call(arguments,1);return function(){var w=p.slice();return w.push.apply(w,arguments),o.apply(this,w)}}function I(o,u){function p(){}p.prototype=u.prototype,o.Z=u.prototype,o.prototype=new p,o.prototype.constructor=o,o.Ob=function(w,b,k){for(var $=Array(arguments.length-2),me=2;me<arguments.length;me++)$[me-2]=arguments[me];return u.prototype[b].apply(w,$)}}var A=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?o=>o&&AsyncContext.Snapshot.wrap(o):o=>o;function P(o){let u=o.length;if(u>0){let p=Array(u);for(let w=0;w<u;w++)p[w]=o[w];return p}return[]}function R(o,u){for(let w=1;w<arguments.length;w++){let b=arguments[w];var p=typeof b;if(p=p!="object"?p:b?Array.isArray(b)?"array":p:"null",p=="array"||p=="object"&&typeof b.length=="number"){p=o.length||0;let k=b.length||0;o.length=p+k;for(let $=0;$<k;$++)o[p+$]=b[$]}else o.push(b)}}class B{constructor(u,p){this.i=u,this.j=p,this.h=0,this.g=null}get(){let u;return this.h>0?(this.h--,u=this.g,this.g=u.next,u.next=null):u=this.i(),u}}function M(o){a.setTimeout(()=>{throw o},0)}function q(){var o=m;let u=null;return o.g&&(u=o.g,o.g=o.g.next,o.g||(o.h=null),u.next=null),u}class O{constructor(){this.h=this.g=null}add(u,p){let w=U.get();w.set(u,p),this.h?this.h.next=w:this.g=w,this.h=w}}var U=new B(()=>new L,o=>o.reset());class L{constructor(){this.next=this.g=this.h=null}set(u,p){this.h=u,this.g=p,this.next=null}reset(){this.next=this.g=this.h=null}}let N,v=!1,m=new O,d=()=>{let o=Promise.resolve(void 0);N=()=>{o.then(f)}};function f(){for(var o;o=q();){try{o.h.call(o.g)}catch(p){M(p)}var u=U;u.j(o),u.h<100&&(u.h++,o.next=u.g,u.g=o)}v=!1}function y(){this.u=this.u,this.C=this.C}y.prototype.u=!1,y.prototype.dispose=function(){this.u||(this.u=!0,this.N())},y.prototype[Symbol.dispose]=function(){this.dispose()},y.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function g(o,u){this.type=o,this.g=this.target=u,this.defaultPrevented=!1}g.prototype.h=function(){this.defaultPrevented=!0};var T=(function(){if(!a.addEventListener||!Object.defineProperty)return!1;var o=!1,u=Object.defineProperty({},"passive",{get:function(){o=!0}});try{let p=()=>{};a.addEventListener("test",p,u),a.removeEventListener("test",p,u)}catch{}return o})();function E(o){return/^[\s\xa0]*$/.test(o)}function Q(o,u){g.call(this,o?o.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,o&&this.init(o,u)}I(Q,g),Q.prototype.init=function(o,u){let p=this.type=o.type,w=o.changedTouches&&o.changedTouches.length?o.changedTouches[0]:null;this.target=o.target||o.srcElement,this.g=u,u=o.relatedTarget,u||(p=="mouseover"?u=o.fromElement:p=="mouseout"&&(u=o.toElement)),this.relatedTarget=u,w?(this.clientX=w.clientX!==void 0?w.clientX:w.pageX,this.clientY=w.clientY!==void 0?w.clientY:w.pageY,this.screenX=w.screenX||0,this.screenY=w.screenY||0):(this.clientX=o.clientX!==void 0?o.clientX:o.pageX,this.clientY=o.clientY!==void 0?o.clientY:o.pageY,this.screenX=o.screenX||0,this.screenY=o.screenY||0),this.button=o.button,this.key=o.key||"",this.ctrlKey=o.ctrlKey,this.altKey=o.altKey,this.shiftKey=o.shiftKey,this.metaKey=o.metaKey,this.pointerId=o.pointerId||0,this.pointerType=o.pointerType,this.state=o.state,this.i=o,o.defaultPrevented&&Q.Z.h.call(this)},Q.prototype.h=function(){Q.Z.h.call(this);let o=this.i;o.preventDefault?o.preventDefault():o.returnValue=!1};var K="closure_listenable_"+(Math.random()*1e6|0),oe=0;function G(o,u,p,w,b){this.listener=o,this.proxy=null,this.src=u,this.type=p,this.capture=!!w,this.ha=b,this.key=++oe,this.da=this.fa=!1}function de(o){o.da=!0,o.listener=null,o.proxy=null,o.src=null,o.ha=null}function ne(o,u,p){for(let w in o)u.call(p,o[w],w,o)}function ae(o,u){for(let p in o)u.call(void 0,o[p],p,o)}function J(o){let u={};for(let p in o)u[p]=o[p];return u}let Te="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function we(o,u){let p,w;for(let b=1;b<arguments.length;b++){w=arguments[b];for(p in w)o[p]=w[p];for(let k=0;k<Te.length;k++)p=Te[k],Object.prototype.hasOwnProperty.call(w,p)&&(o[p]=w[p])}}function Ne(o){this.src=o,this.g={},this.h=0}Ne.prototype.add=function(o,u,p,w,b){let k=o.toString();o=this.g[k],o||(o=this.g[k]=[],this.h++);let $=C(o,u,w,b);return $>-1?(u=o[$],p||(u.fa=!1)):(u=new G(u,this.src,k,!!w,b),u.fa=p,o.push(u)),u};function V(o,u){let p=u.type;if(p in o.g){var w=o.g[p],b=Array.prototype.indexOf.call(w,u,void 0),k;(k=b>=0)&&Array.prototype.splice.call(w,b,1),k&&(de(u),o.g[p].length==0&&(delete o.g[p],o.h--))}}function C(o,u,p,w){for(let b=0;b<o.length;++b){let k=o[b];if(!k.da&&k.listener==u&&k.capture==!!p&&k.ha==w)return b}return-1}var S="closure_lm_"+(Math.random()*1e6|0),x={};function D(o,u,p,w,b){if(w&&w.once)return W(o,u,p,w,b);if(Array.isArray(u)){for(let k=0;k<u.length;k++)D(o,u[k],p,w,b);return null}return p=at(p),o&&o[K]?o.J(u,p,c(w)?!!w.capture:!!w,b):z(o,u,p,!1,w,b)}function z(o,u,p,w,b,k){if(!u)throw Error("Invalid event type");let $=c(b)?!!b.capture:!!b,me=pe(o);if(me||(o[S]=me=new Ne(o)),p=me.add(u,p,w,$,k),p.proxy)return p;if(w=Y(),p.proxy=w,w.src=o,w.listener=p,o.addEventListener)T||(b=$),b===void 0&&(b=!1),o.addEventListener(u.toString(),w,b);else if(o.attachEvent)o.attachEvent(Z(u.toString()),w);else if(o.addListener&&o.removeListener)o.addListener(w);else throw Error("addEventListener and attachEvent are unavailable.");return p}function Y(){function o(p){return u.call(o.src,o.listener,p)}let u=he;return o}function W(o,u,p,w,b){if(Array.isArray(u)){for(let k=0;k<u.length;k++)W(o,u[k],p,w,b);return null}return p=at(p),o&&o[K]?o.K(u,p,c(w)?!!w.capture:!!w,b):z(o,u,p,!0,w,b)}function re(o,u,p,w,b){if(Array.isArray(u))for(var k=0;k<u.length;k++)re(o,u[k],p,w,b);else w=c(w)?!!w.capture:!!w,p=at(p),o&&o[K]?(o=o.i,k=String(u).toString(),k in o.g&&(u=o.g[k],p=C(u,p,w,b),p>-1&&(de(u[p]),Array.prototype.splice.call(u,p,1),u.length==0&&(delete o.g[k],o.h--)))):o&&(o=pe(o))&&(u=o.g[u.toString()],o=-1,u&&(o=C(u,p,w,b)),(p=o>-1?u[o]:null)&&ee(p))}function ee(o){if(typeof o!="number"&&o&&!o.da){var u=o.src;if(u&&u[K])V(u.i,o);else{var p=o.type,w=o.proxy;u.removeEventListener?u.removeEventListener(p,w,o.capture):u.detachEvent?u.detachEvent(Z(p),w):u.addListener&&u.removeListener&&u.removeListener(w),(p=pe(u))?(V(p,o),p.h==0&&(p.src=null,u[S]=null)):de(o)}}}function Z(o){return o in x?x[o]:x[o]="on"+o}function he(o,u){if(o.da)o=!0;else{u=new Q(u,this);let p=o.listener,w=o.ha||o.src;o.fa&&ee(o),o=p.call(w,u)}return o}function pe(o){return o=o[S],o instanceof Ne?o:null}var Re="__closure_events_fn_"+(Math.random()*1e9>>>0);function at(o){return typeof o=="function"?o:(o[Re]||(o[Re]=function(u){return o.handleEvent(u)}),o[Re])}function Ee(){y.call(this),this.i=new Ne(this),this.M=this,this.G=null}I(Ee,y),Ee.prototype[K]=!0,Ee.prototype.removeEventListener=function(o,u,p,w){re(this,o,u,p,w)};function ke(o,u){var p,w=o.G;if(w)for(p=[];w;w=w.G)p.push(w);if(o=o.M,w=u.type||u,typeof u=="string")u=new g(u,o);else if(u instanceof g)u.target=u.target||o;else{var b=u;u=new g(w,o),we(u,b)}b=!0;let k,$;if(p)for($=p.length-1;$>=0;$--)k=u.g=p[$],b=Pe(k,w,!0,u)&&b;if(k=u.g=o,b=Pe(k,w,!0,u)&&b,b=Pe(k,w,!1,u)&&b,p)for($=0;$<p.length;$++)k=u.g=p[$],b=Pe(k,w,!1,u)&&b}Ee.prototype.N=function(){if(Ee.Z.N.call(this),this.i){var o=this.i;for(let u in o.g){let p=o.g[u];for(let w=0;w<p.length;w++)de(p[w]);delete o.g[u],o.h--}}this.G=null},Ee.prototype.J=function(o,u,p,w){return this.i.add(String(o),u,!1,p,w)},Ee.prototype.K=function(o,u,p,w){return this.i.add(String(o),u,!0,p,w)};function Pe(o,u,p,w){if(u=o.i.g[String(u)],!u)return!0;u=u.concat();let b=!0;for(let k=0;k<u.length;++k){let $=u[k];if($&&!$.da&&$.capture==p){let me=$.listener,Ge=$.ha||$.src;$.fa&&V(o.i,$),b=me.call(Ge,w)!==!1&&b}}return b&&!w.defaultPrevented}function ft(o,u){if(typeof o!="function")if(o&&typeof o.handleEvent=="function")o=h(o.handleEvent,o);else throw Error("Invalid listener argument");return Number(u)>2147483647?-1:a.setTimeout(o,u||0)}function Fe(o){o.g=ft(()=>{o.g=null,o.i&&(o.i=!1,Fe(o))},o.l);let u=o.h;o.h=null,o.m.apply(null,u)}class Ye extends y{constructor(u,p){super(),this.m=u,this.l=p,this.h=null,this.i=!1,this.g=null}j(u){this.h=arguments,this.g?this.i=!0:Fe(this)}N(){super.N(),this.g&&(a.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function tt(o){y.call(this),this.h=o,this.g={}}I(tt,y);var rr=[];function Qr(o){ne(o.g,function(u,p){this.g.hasOwnProperty(p)&&ee(u)},o),o.g={}}tt.prototype.N=function(){tt.Z.N.call(this),Qr(this)},tt.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var Ct=a.JSON.stringify,pt=a.JSON.parse,En=class{stringify(o){return a.JSON.stringify(o,void 0)}parse(o){return a.JSON.parse(o,void 0)}};function Jr(){}function mh(){}var Yr={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function ya(){g.call(this,"d")}I(ya,g);function wa(){g.call(this,"c")}I(wa,g);var Tn={},gh=null;function ps(){return gh=gh||new Ee}Tn.Ia="serverreachability";function _h(o){g.call(this,Tn.Ia,o)}I(_h,g);function Xr(o){let u=ps();ke(u,new _h(u))}Tn.STAT_EVENT="statevent";function yh(o,u){g.call(this,Tn.STAT_EVENT,o),this.stat=u}I(yh,g);function nt(o){let u=ps();ke(u,new yh(u,o))}Tn.Ja="timingevent";function wh(o,u){g.call(this,Tn.Ja,o),this.size=u}I(wh,g);function Zr(o,u){if(typeof o!="function")throw Error("Fn must not be null and must be a function");return a.setTimeout(function(){o()},u)}function ei(){this.g=!0}ei.prototype.ua=function(){this.g=!1};function kg(o,u,p,w,b,k){o.info(function(){if(o.g)if(k){var $="",me=k.split("&");for(let Ae=0;Ae<me.length;Ae++){var Ge=me[Ae].split("=");if(Ge.length>1){let We=Ge[0];Ge=Ge[1];let Dt=We.split("_");$=Dt.length>=2&&Dt[1]=="type"?$+(We+"="+Ge+"&"):$+(We+"=redacted&")}}}else $=null;else $=k;return"XMLHTTP REQ ("+w+") [attempt "+b+"]: "+u+`
`+p+`
`+$})}function Dg(o,u,p,w,b,k,$){o.info(function(){return"XMLHTTP RESP ("+w+") [ attempt "+b+"]: "+u+`
`+p+`
`+k+" "+$})}function ir(o,u,p,w){o.info(function(){return"XMLHTTP TEXT ("+u+"): "+xg(o,p)+(w?" "+w:"")})}function Ng(o,u){o.info(function(){return"TIMEOUT: "+u})}ei.prototype.info=function(){};function xg(o,u){if(!o.g)return u;if(!u)return null;try{let k=JSON.parse(u);if(k){for(o=0;o<k.length;o++)if(Array.isArray(k[o])){var p=k[o];if(!(p.length<2)){var w=p[1];if(Array.isArray(w)&&!(w.length<1)){var b=w[0];if(b!="noop"&&b!="stop"&&b!="close")for(let $=1;$<w.length;$++)w[$]=""}}}}return Ct(k)}catch{return u}}var ms={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},Ih={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},vh;function Ia(){}I(Ia,Jr),Ia.prototype.g=function(){return new XMLHttpRequest},vh=new Ia;function ti(o){return encodeURIComponent(String(o))}function Og(o){var u=1;o=o.split(":");let p=[];for(;u>0&&o.length;)p.push(o.shift()),u--;return o.length&&p.push(o.join(":")),p}function Zt(o,u,p,w){this.j=o,this.i=u,this.l=p,this.S=w||1,this.V=new tt(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new Eh}function Eh(){this.i=null,this.g="",this.h=!1}var Th={},va={};function Ea(o,u,p){o.M=1,o.A=_s(kt(u)),o.u=p,o.R=!0,Ah(o,null)}function Ah(o,u){o.F=Date.now(),gs(o),o.B=kt(o.A);var p=o.B,w=o.S;Array.isArray(w)||(w=[String(w)]),Mh(p.i,"t",w),o.C=0,p=o.j.L,o.h=new Eh,o.g=td(o.j,p?u:null,!o.u),o.P>0&&(o.O=new Ye(h(o.Y,o,o.g),o.P)),u=o.V,p=o.g,w=o.ba;var b="readystatechange";Array.isArray(b)||(b&&(rr[0]=b.toString()),b=rr);for(let k=0;k<b.length;k++){let $=D(p,b[k],w||u.handleEvent,!1,u.h||u);if(!$)break;u.g[$.key]=$}u=o.J?J(o.J):{},o.u?(o.v||(o.v="POST"),u["Content-Type"]="application/x-www-form-urlencoded",o.g.ea(o.B,o.v,o.u,u)):(o.v="GET",o.g.ea(o.B,o.v,null,u)),Xr(),kg(o.i,o.v,o.B,o.l,o.S,o.u)}Zt.prototype.ba=function(o){o=o.target;let u=this.O;u&&nn(o)==3?u.j():this.Y(o)},Zt.prototype.Y=function(o){try{if(o==this.g)e:{let me=nn(this.g),Ge=this.g.ya(),Ae=this.g.ca();if(!(me<3)&&(me!=3||this.g&&(this.h.h||this.g.la()||Gh(this.g)))){this.K||me!=4||Ge==7||(Ge==8||Ae<=0?Xr(3):Xr(2)),Ta(this);var u=this.g.ca();this.X=u;var p=Vg(this);if(this.o=u==200,Dg(this.i,this.v,this.B,this.l,this.S,me,u),this.o){if(this.U&&!this.L){t:{if(this.g){var w,b=this.g;if((w=b.g?b.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!E(w)){var k=w;break t}}k=null}if(o=k)ir(this.i,this.l,o,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,Aa(this,o);else{this.o=!1,this.m=3,nt(12),An(this),ni(this);break e}}if(this.R){o=!0;let We;for(;!this.K&&this.C<p.length;)if(We=Lg(this,p),We==va){me==4&&(this.m=4,nt(14),o=!1),ir(this.i,this.l,null,"[Incomplete Response]");break}else if(We==Th){this.m=4,nt(15),ir(this.i,this.l,p,"[Invalid Chunk]"),o=!1;break}else ir(this.i,this.l,We,null),Aa(this,We);if(bh(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),me!=4||p.length!=0||this.h.h||(this.m=1,nt(16),o=!1),this.o=this.o&&o,!o)ir(this.i,this.l,p,"[Invalid Chunked Response]"),An(this),ni(this);else if(p.length>0&&!this.W){this.W=!0;var $=this.j;$.g==this&&$.aa&&!$.P&&($.j.info("Great, no buffering proxy detected. Bytes received: "+p.length),Da($),$.P=!0,nt(11))}}else ir(this.i,this.l,p,null),Aa(this,p);me==4&&An(this),this.o&&!this.K&&(me==4?Yh(this.j,this):(this.o=!1,gs(this)))}else Jg(this.g),u==400&&p.indexOf("Unknown SID")>0?(this.m=3,nt(12)):(this.m=0,nt(13)),An(this),ni(this)}}}catch{}finally{}};function Vg(o){if(!bh(o))return o.g.la();let u=Gh(o.g);if(u==="")return"";let p="",w=u.length,b=nn(o.g)==4;if(!o.h.i){if(typeof TextDecoder>"u")return An(o),ni(o),"";o.h.i=new a.TextDecoder}for(let k=0;k<w;k++)o.h.h=!0,p+=o.h.i.decode(u[k],{stream:!(b&&k==w-1)});return u.length=0,o.h.g+=p,o.C=0,o.h.g}function bh(o){return o.g?o.v=="GET"&&o.M!=2&&o.j.Aa:!1}function Lg(o,u){var p=o.C,w=u.indexOf(`
`,p);return w==-1?va:(p=Number(u.substring(p,w)),isNaN(p)?Th:(w+=1,w+p>u.length?va:(u=u.slice(w,w+p),o.C=w+p,u)))}Zt.prototype.cancel=function(){this.K=!0,An(this)};function gs(o){o.T=Date.now()+o.H,Sh(o,o.H)}function Sh(o,u){if(o.D!=null)throw Error("WatchDog timer not null");o.D=Zr(h(o.aa,o),u)}function Ta(o){o.D&&(a.clearTimeout(o.D),o.D=null)}Zt.prototype.aa=function(){this.D=null;let o=Date.now();o-this.T>=0?(Ng(this.i,this.B),this.M!=2&&(Xr(),nt(17)),An(this),this.m=2,ni(this)):Sh(this,this.T-o)};function ni(o){o.j.I==0||o.K||Yh(o.j,o)}function An(o){Ta(o);var u=o.O;u&&typeof u.dispose=="function"&&u.dispose(),o.O=null,Qr(o.V),o.g&&(u=o.g,o.g=null,u.abort(),u.dispose())}function Aa(o,u){try{var p=o.j;if(p.I!=0&&(p.g==o||ba(p.h,o))){if(!o.L&&ba(p.h,o)&&p.I==3){try{var w=p.Ba.g.parse(u)}catch{w=null}if(Array.isArray(w)&&w.length==3){var b=w;if(b[0]==0){e:if(!p.v){if(p.g)if(p.g.F+3e3<o.F)Ts(p),vs(p);else break e;ka(p),nt(18)}}else p.xa=b[1],0<p.xa-p.K&&b[2]<37500&&p.F&&p.A==0&&!p.C&&(p.C=Zr(h(p.Va,p),6e3));Ch(p.h)<=1&&p.ta&&(p.ta=void 0)}else Sn(p,11)}else if((o.L||p.g==o)&&Ts(p),!E(u))for(b=p.Ba.g.parse(u),u=0;u<b.length;u++){let Ae=b[u],We=Ae[0];if(!(We<=p.K))if(p.K=We,Ae=Ae[1],p.I==2)if(Ae[0]=="c"){p.M=Ae[1],p.ba=Ae[2];let Dt=Ae[3];Dt!=null&&(p.ka=Dt,p.j.info("VER="+p.ka));let Rn=Ae[4];Rn!=null&&(p.za=Rn,p.j.info("SVER="+p.za));let rn=Ae[5];rn!=null&&typeof rn=="number"&&rn>0&&(w=1.5*rn,p.O=w,p.j.info("backChannelRequestTimeoutMs_="+w)),w=p;let sn=o.g;if(sn){let bs=sn.g?sn.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(bs){var k=w.h;k.g||bs.indexOf("spdy")==-1&&bs.indexOf("quic")==-1&&bs.indexOf("h2")==-1||(k.j=k.l,k.g=new Set,k.h&&(Sa(k,k.h),k.h=null))}if(w.G){let Na=sn.g?sn.g.getResponseHeader("X-HTTP-Session-Id"):null;Na&&(w.wa=Na,De(w.J,w.G,Na))}}p.I=3,p.l&&p.l.ra(),p.aa&&(p.T=Date.now()-o.F,p.j.info("Handshake RTT: "+p.T+"ms")),w=p;var $=o;if(w.na=ed(w,w.L?w.ba:null,w.W),$.L){kh(w.h,$);var me=$,Ge=w.O;Ge&&(me.H=Ge),me.D&&(Ta(me),gs(me)),w.g=$}else Qh(w);p.i.length>0&&Es(p)}else Ae[0]!="stop"&&Ae[0]!="close"||Sn(p,7);else p.I==3&&(Ae[0]=="stop"||Ae[0]=="close"?Ae[0]=="stop"?Sn(p,7):Ca(p):Ae[0]!="noop"&&p.l&&p.l.qa(Ae),p.A=0)}}Xr(4)}catch{}}var Mg=class{constructor(o,u){this.g=o,this.map=u}};function Rh(o){this.l=o||10,a.PerformanceNavigationTiming?(o=a.performance.getEntriesByType("navigation"),o=o.length>0&&(o[0].nextHopProtocol=="hq"||o[0].nextHopProtocol=="h2")):o=!!(a.chrome&&a.chrome.loadTimes&&a.chrome.loadTimes()&&a.chrome.loadTimes().wasFetchedViaSpdy),this.j=o?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function Ph(o){return o.h?!0:o.g?o.g.size>=o.j:!1}function Ch(o){return o.h?1:o.g?o.g.size:0}function ba(o,u){return o.h?o.h==u:o.g?o.g.has(u):!1}function Sa(o,u){o.g?o.g.add(u):o.h=u}function kh(o,u){o.h&&o.h==u?o.h=null:o.g&&o.g.has(u)&&o.g.delete(u)}Rh.prototype.cancel=function(){if(this.i=Dh(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let o of this.g.values())o.cancel();this.g.clear()}};function Dh(o){if(o.h!=null)return o.i.concat(o.h.G);if(o.g!=null&&o.g.size!==0){let u=o.i;for(let p of o.g.values())u=u.concat(p.G);return u}return P(o.i)}var Nh=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Fg(o,u){if(o){o=o.split("&");for(let p=0;p<o.length;p++){let w=o[p].indexOf("="),b,k=null;w>=0?(b=o[p].substring(0,w),k=o[p].substring(w+1)):b=o[p],u(b,k?decodeURIComponent(k.replace(/\+/g," ")):"")}}}function en(o){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let u;o instanceof en?(this.l=o.l,ri(this,o.j),this.o=o.o,this.g=o.g,ii(this,o.u),this.h=o.h,Ra(this,Fh(o.i)),this.m=o.m):o&&(u=String(o).match(Nh))?(this.l=!1,ri(this,u[1]||"",!0),this.o=si(u[2]||""),this.g=si(u[3]||"",!0),ii(this,u[4]),this.h=si(u[5]||"",!0),Ra(this,u[6]||"",!0),this.m=si(u[7]||"")):(this.l=!1,this.i=new ai(null,this.l))}en.prototype.toString=function(){let o=[];var u=this.j;u&&o.push(oi(u,xh,!0),":");var p=this.g;return(p||u=="file")&&(o.push("//"),(u=this.o)&&o.push(oi(u,xh,!0),"@"),o.push(ti(p).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),p=this.u,p!=null&&o.push(":",String(p))),(p=this.h)&&(this.g&&p.charAt(0)!="/"&&o.push("/"),o.push(oi(p,p.charAt(0)=="/"?qg:Bg,!0))),(p=this.i.toString())&&o.push("?",p),(p=this.m)&&o.push("#",oi(p,zg)),o.join("")},en.prototype.resolve=function(o){let u=kt(this),p=!!o.j;p?ri(u,o.j):p=!!o.o,p?u.o=o.o:p=!!o.g,p?u.g=o.g:p=o.u!=null;var w=o.h;if(p)ii(u,o.u);else if(p=!!o.h){if(w.charAt(0)!="/")if(this.g&&!this.h)w="/"+w;else{var b=u.h.lastIndexOf("/");b!=-1&&(w=u.h.slice(0,b+1)+w)}if(b=w,b==".."||b==".")w="";else if(b.indexOf("./")!=-1||b.indexOf("/.")!=-1){w=b.lastIndexOf("/",0)==0,b=b.split("/");let k=[];for(let $=0;$<b.length;){let me=b[$++];me=="."?w&&$==b.length&&k.push(""):me==".."?((k.length>1||k.length==1&&k[0]!="")&&k.pop(),w&&$==b.length&&k.push("")):(k.push(me),w=!0)}w=k.join("/")}else w=b}return p?u.h=w:p=o.i.toString()!=="",p?Ra(u,Fh(o.i)):p=!!o.m,p&&(u.m=o.m),u};function kt(o){return new en(o)}function ri(o,u,p){o.j=p?si(u,!0):u,o.j&&(o.j=o.j.replace(/:$/,""))}function ii(o,u){if(u){if(u=Number(u),isNaN(u)||u<0)throw Error("Bad port number "+u);o.u=u}else o.u=null}function Ra(o,u,p){u instanceof ai?(o.i=u,Gg(o.i,o.l)):(p||(u=oi(u,jg)),o.i=new ai(u,o.l))}function De(o,u,p){o.i.set(u,p)}function _s(o){return De(o,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),o}function si(o,u){return o?u?decodeURI(o.replace(/%25/g,"%2525")):decodeURIComponent(o):""}function oi(o,u,p){return typeof o=="string"?(o=encodeURI(o).replace(u,Ug),p&&(o=o.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),o):null}function Ug(o){return o=o.charCodeAt(0),"%"+(o>>4&15).toString(16)+(o&15).toString(16)}var xh=/[#\/\?@]/g,Bg=/[#\?:]/g,qg=/[#\?]/g,jg=/[#\?@]/g,zg=/#/g;function ai(o,u){this.h=this.g=null,this.i=o||null,this.j=!!u}function bn(o){o.g||(o.g=new Map,o.h=0,o.i&&Fg(o.i,function(u,p){o.add(decodeURIComponent(u.replace(/\+/g," ")),p)}))}n=ai.prototype,n.add=function(o,u){bn(this),this.i=null,o=sr(this,o);let p=this.g.get(o);return p||this.g.set(o,p=[]),p.push(u),this.h+=1,this};function Oh(o,u){bn(o),u=sr(o,u),o.g.has(u)&&(o.i=null,o.h-=o.g.get(u).length,o.g.delete(u))}function Vh(o,u){return bn(o),u=sr(o,u),o.g.has(u)}n.forEach=function(o,u){bn(this),this.g.forEach(function(p,w){p.forEach(function(b){o.call(u,b,w,this)},this)},this)};function Lh(o,u){bn(o);let p=[];if(typeof u=="string")Vh(o,u)&&(p=p.concat(o.g.get(sr(o,u))));else for(o=Array.from(o.g.values()),u=0;u<o.length;u++)p=p.concat(o[u]);return p}n.set=function(o,u){return bn(this),this.i=null,o=sr(this,o),Vh(this,o)&&(this.h-=this.g.get(o).length),this.g.set(o,[u]),this.h+=1,this},n.get=function(o,u){return o?(o=Lh(this,o),o.length>0?String(o[0]):u):u};function Mh(o,u,p){Oh(o,u),p.length>0&&(o.i=null,o.g.set(sr(o,u),P(p)),o.h+=p.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";let o=[],u=Array.from(this.g.keys());for(let w=0;w<u.length;w++){var p=u[w];let b=ti(p);p=Lh(this,p);for(let k=0;k<p.length;k++){let $=b;p[k]!==""&&($+="="+ti(p[k])),o.push($)}}return this.i=o.join("&")};function Fh(o){let u=new ai;return u.i=o.i,o.g&&(u.g=new Map(o.g),u.h=o.h),u}function sr(o,u){return u=String(u),o.j&&(u=u.toLowerCase()),u}function Gg(o,u){u&&!o.j&&(bn(o),o.i=null,o.g.forEach(function(p,w){let b=w.toLowerCase();w!=b&&(Oh(this,w),Mh(this,b,p))},o)),o.j=u}function $g(o,u){let p=new ei;if(a.Image){let w=new Image;w.onload=_(tn,p,"TestLoadImage: loaded",!0,u,w),w.onerror=_(tn,p,"TestLoadImage: error",!1,u,w),w.onabort=_(tn,p,"TestLoadImage: abort",!1,u,w),w.ontimeout=_(tn,p,"TestLoadImage: timeout",!1,u,w),a.setTimeout(function(){w.ontimeout&&w.ontimeout()},1e4),w.src=o}else u(!1)}function Kg(o,u){let p=new ei,w=new AbortController,b=setTimeout(()=>{w.abort(),tn(p,"TestPingServer: timeout",!1,u)},1e4);fetch(o,{signal:w.signal}).then(k=>{clearTimeout(b),k.ok?tn(p,"TestPingServer: ok",!0,u):tn(p,"TestPingServer: server error",!1,u)}).catch(()=>{clearTimeout(b),tn(p,"TestPingServer: error",!1,u)})}function tn(o,u,p,w,b){try{b&&(b.onload=null,b.onerror=null,b.onabort=null,b.ontimeout=null),w(p)}catch{}}function Wg(){this.g=new En}function ys(o){this.i=o.Sb||null,this.h=o.ab||!1}I(ys,Jr),ys.prototype.g=function(){return new ws(this.i,this.h)};function ws(o,u){Ee.call(this),this.H=o,this.o=u,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}I(ws,Ee),n=ws.prototype,n.open=function(o,u){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=o,this.D=u,this.readyState=1,ui(this)},n.send=function(o){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;let u={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};o&&(u.body=o),(this.H||a).fetch(new Request(this.D,u)).then(this.Pa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,ci(this)),this.readyState=0},n.Pa=function(o){if(this.g&&(this.l=o,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=o.headers,this.readyState=2,ui(this)),this.g&&(this.readyState=3,ui(this),this.g)))if(this.responseType==="arraybuffer")o.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof a.ReadableStream<"u"&&"body"in o){if(this.j=o.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;Uh(this)}else o.text().then(this.Oa.bind(this),this.ga.bind(this))};function Uh(o){o.j.read().then(o.Ma.bind(o)).catch(o.ga.bind(o))}n.Ma=function(o){if(this.g){if(this.o&&o.value)this.response.push(o.value);else if(!this.o){var u=o.value?o.value:new Uint8Array(0);(u=this.B.decode(u,{stream:!o.done}))&&(this.response=this.responseText+=u)}o.done?ci(this):ui(this),this.readyState==3&&Uh(this)}},n.Oa=function(o){this.g&&(this.response=this.responseText=o,ci(this))},n.Na=function(o){this.g&&(this.response=o,ci(this))},n.ga=function(){this.g&&ci(this)};function ci(o){o.readyState=4,o.l=null,o.j=null,o.B=null,ui(o)}n.setRequestHeader=function(o,u){this.A.append(o,u)},n.getResponseHeader=function(o){return this.h&&this.h.get(o.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";let o=[],u=this.h.entries();for(var p=u.next();!p.done;)p=p.value,o.push(p[0]+": "+p[1]),p=u.next();return o.join(`\r
`)};function ui(o){o.onreadystatechange&&o.onreadystatechange.call(o)}Object.defineProperty(ws.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(o){this.m=o?"include":"same-origin"}});function Bh(o){let u="";return ne(o,function(p,w){u+=w,u+=":",u+=p,u+=`\r
`}),u}function Pa(o,u,p){e:{for(w in p){var w=!1;break e}w=!0}w||(p=Bh(p),typeof o=="string"?p!=null&&ti(p):De(o,u,p))}function Ve(o){Ee.call(this),this.headers=new Map,this.L=o||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}I(Ve,Ee);var Hg=/^https?$/i,Qg=["POST","PUT"];n=Ve.prototype,n.Fa=function(o){this.H=o},n.ea=function(o,u,p,w){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+o);u=u?u.toUpperCase():"GET",this.D=o,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():vh.g(),this.g.onreadystatechange=A(h(this.Ca,this));try{this.B=!0,this.g.open(u,String(o),!0),this.B=!1}catch(k){qh(this,k);return}if(o=p||"",p=new Map(this.headers),w)if(Object.getPrototypeOf(w)===Object.prototype)for(var b in w)p.set(b,w[b]);else if(typeof w.keys=="function"&&typeof w.get=="function")for(let k of w.keys())p.set(k,w.get(k));else throw Error("Unknown input type for opt_headers: "+String(w));w=Array.from(p.keys()).find(k=>k.toLowerCase()=="content-type"),b=a.FormData&&o instanceof a.FormData,!(Array.prototype.indexOf.call(Qg,u,void 0)>=0)||w||b||p.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[k,$]of p)this.g.setRequestHeader(k,$);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(o),this.v=!1}catch(k){qh(this,k)}};function qh(o,u){o.h=!1,o.g&&(o.j=!0,o.g.abort(),o.j=!1),o.l=u,o.o=5,jh(o),Is(o)}function jh(o){o.A||(o.A=!0,ke(o,"complete"),ke(o,"error"))}n.abort=function(o){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=o||7,ke(this,"complete"),ke(this,"abort"),Is(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Is(this,!0)),Ve.Z.N.call(this)},n.Ca=function(){this.u||(this.B||this.v||this.j?zh(this):this.Xa())},n.Xa=function(){zh(this)};function zh(o){if(o.h&&typeof s<"u"){if(o.v&&nn(o)==4)setTimeout(o.Ca.bind(o),0);else if(ke(o,"readystatechange"),nn(o)==4){o.h=!1;try{let k=o.ca();e:switch(k){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var u=!0;break e;default:u=!1}var p;if(!(p=u)){var w;if(w=k===0){let $=String(o.D).match(Nh)[1]||null;!$&&a.self&&a.self.location&&($=a.self.location.protocol.slice(0,-1)),w=!Hg.test($?$.toLowerCase():"")}p=w}if(p)ke(o,"complete"),ke(o,"success");else{o.o=6;try{var b=nn(o)>2?o.g.statusText:""}catch{b=""}o.l=b+" ["+o.ca()+"]",jh(o)}}finally{Is(o)}}}}function Is(o,u){if(o.g){o.m&&(clearTimeout(o.m),o.m=null);let p=o.g;o.g=null,u||ke(o,"ready");try{p.onreadystatechange=null}catch{}}}n.isActive=function(){return!!this.g};function nn(o){return o.g?o.g.readyState:0}n.ca=function(){try{return nn(this)>2?this.g.status:-1}catch{return-1}},n.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.La=function(o){if(this.g){var u=this.g.responseText;return o&&u.indexOf(o)==0&&(u=u.substring(o.length)),pt(u)}};function Gh(o){try{if(!o.g)return null;if("response"in o.g)return o.g.response;switch(o.F){case"":case"text":return o.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in o.g)return o.g.mozResponseArrayBuffer}return null}catch{return null}}function Jg(o){let u={};o=(o.g&&nn(o)>=2&&o.g.getAllResponseHeaders()||"").split(`\r
`);for(let w=0;w<o.length;w++){if(E(o[w]))continue;var p=Og(o[w]);let b=p[0];if(p=p[1],typeof p!="string")continue;p=p.trim();let k=u[b]||[];u[b]=k,k.push(p)}ae(u,function(w){return w.join(", ")})}n.ya=function(){return this.o},n.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function li(o,u,p){return p&&p.internalChannelParams&&p.internalChannelParams[o]||u}function $h(o){this.za=0,this.i=[],this.j=new ei,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=li("failFast",!1,o),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=li("baseRetryDelayMs",5e3,o),this.Za=li("retryDelaySeedMs",1e4,o),this.Ta=li("forwardChannelMaxRetries",2,o),this.va=li("forwardChannelRequestTimeoutMs",2e4,o),this.ma=o&&o.xmlHttpFactory||void 0,this.Ua=o&&o.Rb||void 0,this.Aa=o&&o.useFetchStreams||!1,this.O=void 0,this.L=o&&o.supportsCrossDomainXhr||!1,this.M="",this.h=new Rh(o&&o.concurrentRequestLimit),this.Ba=new Wg,this.S=o&&o.fastHandshake||!1,this.R=o&&o.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=o&&o.Pb||!1,o&&o.ua&&this.j.ua(),o&&o.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&o&&o.detectBufferingProxy||!1,this.ia=void 0,o&&o.longPollingTimeout&&o.longPollingTimeout>0&&(this.ia=o.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}n=$h.prototype,n.ka=8,n.I=1,n.connect=function(o,u,p,w){nt(0),this.W=o,this.H=u||{},p&&w!==void 0&&(this.H.OSID=p,this.H.OAID=w),this.F=this.X,this.J=ed(this,null,this.W),Es(this)};function Ca(o){if(Kh(o),o.I==3){var u=o.V++,p=kt(o.J);if(De(p,"SID",o.M),De(p,"RID",u),De(p,"TYPE","terminate"),hi(o,p),u=new Zt(o,o.j,u),u.M=2,u.A=_s(kt(p)),p=!1,a.navigator&&a.navigator.sendBeacon)try{p=a.navigator.sendBeacon(u.A.toString(),"")}catch{}!p&&a.Image&&(new Image().src=u.A,p=!0),p||(u.g=td(u.j,null),u.g.ea(u.A)),u.F=Date.now(),gs(u)}Zh(o)}function vs(o){o.g&&(Da(o),o.g.cancel(),o.g=null)}function Kh(o){vs(o),o.v&&(a.clearTimeout(o.v),o.v=null),Ts(o),o.h.cancel(),o.m&&(typeof o.m=="number"&&a.clearTimeout(o.m),o.m=null)}function Es(o){if(!Ph(o.h)&&!o.m){o.m=!0;var u=o.Ea;N||d(),v||(N(),v=!0),m.add(u,o),o.D=0}}function Yg(o,u){return Ch(o.h)>=o.h.j-(o.m?1:0)?!1:o.m?(o.i=u.G.concat(o.i),!0):o.I==1||o.I==2||o.D>=(o.Sa?0:o.Ta)?!1:(o.m=Zr(h(o.Ea,o,u),Xh(o,o.D)),o.D++,!0)}n.Ea=function(o){if(this.m)if(this.m=null,this.I==1){if(!o){this.V=Math.floor(Math.random()*1e5),o=this.V++;let b=new Zt(this,this.j,o),k=this.o;if(this.U&&(k?(k=J(k),we(k,this.U)):k=this.U),this.u!==null||this.R||(b.J=k,k=null),this.S)e:{for(var u=0,p=0;p<this.i.length;p++){t:{var w=this.i[p];if("__data__"in w.map&&(w=w.map.__data__,typeof w=="string")){w=w.length;break t}w=void 0}if(w===void 0)break;if(u+=w,u>4096){u=p;break e}if(u===4096||p===this.i.length-1){u=p+1;break e}}u=1e3}else u=1e3;u=Hh(this,b,u),p=kt(this.J),De(p,"RID",o),De(p,"CVER",22),this.G&&De(p,"X-HTTP-Session-Id",this.G),hi(this,p),k&&(this.R?u="headers="+ti(Bh(k))+"&"+u:this.u&&Pa(p,this.u,k)),Sa(this.h,b),this.Ra&&De(p,"TYPE","init"),this.S?(De(p,"$req",u),De(p,"SID","null"),b.U=!0,Ea(b,p,null)):Ea(b,p,u),this.I=2}}else this.I==3&&(o?Wh(this,o):this.i.length==0||Ph(this.h)||Wh(this))};function Wh(o,u){var p;u?p=u.l:p=o.V++;let w=kt(o.J);De(w,"SID",o.M),De(w,"RID",p),De(w,"AID",o.K),hi(o,w),o.u&&o.o&&Pa(w,o.u,o.o),p=new Zt(o,o.j,p,o.D+1),o.u===null&&(p.J=o.o),u&&(o.i=u.G.concat(o.i)),u=Hh(o,p,1e3),p.H=Math.round(o.va*.5)+Math.round(o.va*.5*Math.random()),Sa(o.h,p),Ea(p,w,u)}function hi(o,u){o.H&&ne(o.H,function(p,w){De(u,w,p)}),o.l&&ne({},function(p,w){De(u,w,p)})}function Hh(o,u,p){p=Math.min(o.i.length,p);let w=o.l?h(o.l.Ka,o.l,o):null;e:{var b=o.i;let me=-1;for(;;){let Ge=["count="+p];me==-1?p>0?(me=b[0].g,Ge.push("ofs="+me)):me=0:Ge.push("ofs="+me);let Ae=!0;for(let We=0;We<p;We++){var k=b[We].g;let Dt=b[We].map;if(k-=me,k<0)me=Math.max(0,b[We].g-100),Ae=!1;else try{k="req"+k+"_"||"";try{var $=Dt instanceof Map?Dt:Object.entries(Dt);for(let[Rn,rn]of $){let sn=rn;c(rn)&&(sn=Ct(rn)),Ge.push(k+Rn+"="+encodeURIComponent(sn))}}catch(Rn){throw Ge.push(k+"type="+encodeURIComponent("_badmap")),Rn}}catch{w&&w(Dt)}}if(Ae){$=Ge.join("&");break e}}$=void 0}return o=o.i.splice(0,p),u.G=o,$}function Qh(o){if(!o.g&&!o.v){o.Y=1;var u=o.Da;N||d(),v||(N(),v=!0),m.add(u,o),o.A=0}}function ka(o){return o.g||o.v||o.A>=3?!1:(o.Y++,o.v=Zr(h(o.Da,o),Xh(o,o.A)),o.A++,!0)}n.Da=function(){if(this.v=null,Jh(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var o=4*this.T;this.j.info("BP detection timer enabled: "+o),this.B=Zr(h(this.Wa,this),o)}},n.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,nt(10),vs(this),Jh(this))};function Da(o){o.B!=null&&(a.clearTimeout(o.B),o.B=null)}function Jh(o){o.g=new Zt(o,o.j,"rpc",o.Y),o.u===null&&(o.g.J=o.o),o.g.P=0;var u=kt(o.na);De(u,"RID","rpc"),De(u,"SID",o.M),De(u,"AID",o.K),De(u,"CI",o.F?"0":"1"),!o.F&&o.ia&&De(u,"TO",o.ia),De(u,"TYPE","xmlhttp"),hi(o,u),o.u&&o.o&&Pa(u,o.u,o.o),o.O&&(o.g.H=o.O);var p=o.g;o=o.ba,p.M=1,p.A=_s(kt(u)),p.u=null,p.R=!0,Ah(p,o)}n.Va=function(){this.C!=null&&(this.C=null,vs(this),ka(this),nt(19))};function Ts(o){o.C!=null&&(a.clearTimeout(o.C),o.C=null)}function Yh(o,u){var p=null;if(o.g==u){Ts(o),Da(o),o.g=null;var w=2}else if(ba(o.h,u))p=u.G,kh(o.h,u),w=1;else return;if(o.I!=0){if(u.o)if(w==1){p=u.u?u.u.length:0,u=Date.now()-u.F;var b=o.D;w=ps(),ke(w,new wh(w,p)),Es(o)}else Qh(o);else if(b=u.m,b==3||b==0&&u.X>0||!(w==1&&Yg(o,u)||w==2&&ka(o)))switch(p&&p.length>0&&(u=o.h,u.i=u.i.concat(p)),b){case 1:Sn(o,5);break;case 4:Sn(o,10);break;case 3:Sn(o,6);break;default:Sn(o,2)}}}function Xh(o,u){let p=o.Qa+Math.floor(Math.random()*o.Za);return o.isActive()||(p*=2),p*u}function Sn(o,u){if(o.j.info("Error code "+u),u==2){var p=h(o.bb,o),w=o.Ua;let b=!w;w=new en(w||"//www.google.com/images/cleardot.gif"),a.location&&a.location.protocol=="http"||ri(w,"https"),_s(w),b?$g(w.toString(),p):Kg(w.toString(),p)}else nt(2);o.I=0,o.l&&o.l.pa(u),Zh(o),Kh(o)}n.bb=function(o){o?(this.j.info("Successfully pinged google.com"),nt(2)):(this.j.info("Failed to ping google.com"),nt(1))};function Zh(o){if(o.I=0,o.ja=[],o.l){let u=Dh(o.h);(u.length!=0||o.i.length!=0)&&(R(o.ja,u),R(o.ja,o.i),o.h.i.length=0,P(o.i),o.i.length=0),o.l.oa()}}function ed(o,u,p){var w=p instanceof en?kt(p):new en(p);if(w.g!="")u&&(w.g=u+"."+w.g),ii(w,w.u);else{var b=a.location;w=b.protocol,u=u?u+"."+b.hostname:b.hostname,b=+b.port;let k=new en(null);w&&ri(k,w),u&&(k.g=u),b&&ii(k,b),p&&(k.h=p),w=k}return p=o.G,u=o.wa,p&&u&&De(w,p,u),De(w,"VER",o.ka),hi(o,w),w}function td(o,u,p){if(u&&!o.L)throw Error("Can't create secondary domain capable XhrIo object.");return u=o.Aa&&!o.ma?new Ve(new ys({ab:p})):new Ve(o.ma),u.Fa(o.L),u}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function nd(){}n=nd.prototype,n.ra=function(){},n.qa=function(){},n.pa=function(){},n.oa=function(){},n.isActive=function(){return!0},n.Ka=function(){};function As(){}As.prototype.g=function(o,u){return new ct(o,u)};function ct(o,u){Ee.call(this),this.g=new $h(u),this.l=o,this.h=u&&u.messageUrlParams||null,o=u&&u.messageHeaders||null,u&&u.clientProtocolHeaderRequired&&(o?o["X-Client-Protocol"]="webchannel":o={"X-Client-Protocol":"webchannel"}),this.g.o=o,o=u&&u.initMessageHeaders||null,u&&u.messageContentType&&(o?o["X-WebChannel-Content-Type"]=u.messageContentType:o={"X-WebChannel-Content-Type":u.messageContentType}),u&&u.sa&&(o?o["X-WebChannel-Client-Profile"]=u.sa:o={"X-WebChannel-Client-Profile":u.sa}),this.g.U=o,(o=u&&u.Qb)&&!E(o)&&(this.g.u=o),this.A=u&&u.supportsCrossDomainXhr||!1,this.v=u&&u.sendRawJson||!1,(u=u&&u.httpSessionIdParam)&&!E(u)&&(this.g.G=u,o=this.h,o!==null&&u in o&&(o=this.h,u in o&&delete o[u])),this.j=new or(this)}I(ct,Ee),ct.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},ct.prototype.close=function(){Ca(this.g)},ct.prototype.o=function(o){var u=this.g;if(typeof o=="string"){var p={};p.__data__=o,o=p}else this.v&&(p={},p.__data__=Ct(o),o=p);u.i.push(new Mg(u.Ya++,o)),u.I==3&&Es(u)},ct.prototype.N=function(){this.g.l=null,delete this.j,Ca(this.g),delete this.g,ct.Z.N.call(this)};function rd(o){ya.call(this),o.__headers__&&(this.headers=o.__headers__,this.statusCode=o.__status__,delete o.__headers__,delete o.__status__);var u=o.__sm__;if(u){e:{for(let p in u){o=p;break e}o=void 0}(this.i=o)&&(o=this.i,u=u!==null&&o in u?u[o]:void 0),this.data=u}else this.data=o}I(rd,ya);function id(){wa.call(this),this.status=1}I(id,wa);function or(o){this.g=o}I(or,nd),or.prototype.ra=function(){ke(this.g,"a")},or.prototype.qa=function(o){ke(this.g,new rd(o))},or.prototype.pa=function(o){ke(this.g,new id)},or.prototype.oa=function(){ke(this.g,"b")},As.prototype.createWebChannel=As.prototype.g,ct.prototype.send=ct.prototype.o,ct.prototype.open=ct.prototype.m,ct.prototype.close=ct.prototype.close,Bc=Gt.createWebChannelTransport=function(){return new As},Uc=Gt.getStatEventTarget=function(){return ps()},Fc=Gt.Event=Tn,co=Gt.Stat={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},ms.NO_ERROR=0,ms.TIMEOUT=8,ms.HTTP_ERROR=6,Oi=Gt.ErrorCode=ms,Ih.COMPLETE="complete",Mc=Gt.EventType=Ih,mh.EventType=Yr,Yr.OPEN="a",Yr.CLOSE="b",Yr.ERROR="c",Yr.MESSAGE="d",Ee.prototype.listen=Ee.prototype.J,pr=Gt.WebChannel=mh,Vw=Gt.FetchXmlHttpFactory=ys,Ve.prototype.listenOnce=Ve.prototype.K,Ve.prototype.getLastError=Ve.prototype.Ha,Ve.prototype.getLastErrorCode=Ve.prototype.ya,Ve.prototype.getStatus=Ve.prototype.ca,Ve.prototype.getResponseJson=Ve.prototype.La,Ve.prototype.getResponseText=Ve.prototype.la,Ve.prototype.send=Ve.prototype.ea,Ve.prototype.setWithCredentials=Ve.prototype.Fa,Lc=Gt.XhrIo=Ve}).apply(typeof ao<"u"?ao:typeof self<"u"?self:typeof window<"u"?window:{});var Cf="@firebase/firestore",kf="4.9.2";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qe=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};Qe.UNAUTHENTICATED=new Qe(null),Qe.GOOGLE_CREDENTIALS=new Qe("google-credentials-uid"),Qe.FIRST_PARTY=new Qe("first-party-uid"),Qe.MOCK_USER=new Qe("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Br="12.3.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qn=new an("@firebase/firestore");function mr(){return qn.logLevel}function X(n,...e){if(qn.logLevel<=ge.DEBUG){let t=e.map(Nl);qn.debug(`Firestore (${Br}): ${n}`,...t)}}function Kt(n,...e){if(qn.logLevel<=ge.ERROR){let t=e.map(Nl);qn.error(`Firestore (${Br}): ${n}`,...t)}}function Er(n,...e){if(qn.logLevel<=ge.WARN){let t=e.map(Nl);qn.warn(`Firestore (${Br}): ${n}`,...t)}}function Nl(n){if(typeof n=="string")return n;try{/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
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
 */function ie(n,e,t){let r="Unexpected state";typeof e=="string"?r=e:t=e,Ip(n,r,t)}function Ip(n,e,t){let r=`FIRESTORE (${Br}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{r+=" CONTEXT: "+JSON.stringify(t)}catch{r+=" CONTEXT: "+t}throw Kt(r),new Error(r)}function ve(n,e,t,r){let i="Unexpected state";typeof t=="string"?i=t:r=t,n||Ip(e,i,r)}function le(n,e){return n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var F={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},H=class extends ut{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var It=class{constructor(){this.promise=new Promise(((e,t)=>{this.resolve=e,this.reject=t}))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var go=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},$c=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(Qe.UNAUTHENTICATED)))}shutdown(){}},Kc=class{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable((()=>t(this.token.user)))}shutdown(){this.changeListener=null}},Wc=class{constructor(e){this.t=e,this.currentUser=Qe.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){ve(this.o===void 0,42304);let r=this.i,i=l=>this.i!==r?(r=this.i,t(l)):Promise.resolve(),s=new It;this.o=()=>{this.i++,this.currentUser=this.u(),s.resolve(),s=new It,e.enqueueRetryable((()=>i(this.currentUser)))};let a=()=>{let l=s;e.enqueueRetryable((async()=>{await l.promise,await i(this.currentUser)}))},c=l=>{X("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=l,this.o&&(this.auth.addAuthTokenListener(this.o),a())};this.t.onInit((l=>c(l))),setTimeout((()=>{if(!this.auth){let l=this.t.getImmediate({optional:!0});l?c(l):(X("FirebaseAuthCredentialsProvider","Auth not yet detected"),s.resolve(),s=new It)}}),0),a()}getToken(){let e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then((r=>this.i!==e?(X("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(ve(typeof r.accessToken=="string",31837,{l:r}),new go(r.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){let e=this.auth&&this.auth.getUid();return ve(e===null||typeof e=="string",2055,{h:e}),new Qe(e)}},Hc=class{constructor(e,t,r){this.P=e,this.T=t,this.I=r,this.type="FirstParty",this.user=Qe.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);let e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}},Qc=class{constructor(e,t,r){this.P=e,this.T=t,this.I=r}getToken(){return Promise.resolve(new Hc(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable((()=>t(Qe.FIRST_PARTY)))}shutdown(){}invalidateToken(){}},_o=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},Jc=class{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,gt(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){ve(this.o===void 0,3512);let r=s=>{s.error!=null&&X("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${s.error.message}`);let a=s.token!==this.m;return this.m=s.token,X("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(s.token):Promise.resolve()};this.o=s=>{e.enqueueRetryable((()=>r(s)))};let i=s=>{X("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=s,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit((s=>i(s))),setTimeout((()=>{if(!this.appCheck){let s=this.V.getImmediate({optional:!0});s?i(s):X("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.p)return Promise.resolve(new _o(this.p));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((t=>t?(ve(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new _o(t.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Lw(n){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let r=0;r<n;r++)t[r]=Math.floor(256*Math.random());return t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ji=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),r="";for(;r.length<20;){let i=Lw(40);for(let s=0;s<i.length;++s)r.length<20&&i[s]<t&&(r+=e.charAt(i[s]%62))}return r}};function _e(n,e){return n<e?-1:n>e?1:0}function Yc(n,e){let t=Math.min(n.length,e.length);for(let r=0;r<t;r++){let i=n.charAt(r),s=e.charAt(r);if(i!==s)return qc(i)===qc(s)?_e(i,s):qc(i)?1:-1}return _e(n.length,e.length)}var Mw=55296,Fw=57343;function qc(n){let e=n.charCodeAt(0);return e>=Mw&&e<=Fw}function Tr(n,e,t){return n.length===e.length&&n.every(((r,i)=>t(r,e[i])))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Df="__name__",yo=class n{constructor(e,t,r){t===void 0?t=0:t>e.length&&ie(637,{offset:t,range:e.length}),r===void 0?r=e.length-t:r>e.length-t&&ie(1746,{length:r,range:e.length-t}),this.segments=e,this.offset=t,this.len=r}get length(){return this.len}isEqual(e){return n.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof n?e.forEach((r=>{t.push(r)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,r=this.limit();t<r;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let r=Math.min(e.length,t.length);for(let i=0;i<r;i++){let s=n.compareSegments(e.get(i),t.get(i));if(s!==0)return s}return _e(e.length,t.length)}static compareSegments(e,t){let r=n.isNumericId(e),i=n.isNumericId(t);return r&&!i?-1:!r&&i?1:r&&i?n.extractNumericId(e).compare(n.extractNumericId(t)):Yc(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return zt.fromString(e.substring(4,e.length-2))}},Ce=class n extends yo{construct(e,t,r){return new n(e,t,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let r of e){if(r.indexOf("//")>=0)throw new H(F.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);t.push(...r.split("/").filter((i=>i.length>0)))}return new n(t)}static emptyPath(){return new n([])}},Uw=/^[_a-zA-Z][_a-zA-Z0-9]*$/,lt=class n extends yo{construct(e,t,r){return new n(e,t,r)}static isValidIdentifier(e){return Uw.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),n.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Df}static keyField(){return new n([Df])}static fromServerFormat(e){let t=[],r="",i=0,s=()=>{if(r.length===0)throw new H(F.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(r),r=""},a=!1;for(;i<e.length;){let c=e[i];if(c==="\\"){if(i+1===e.length)throw new H(F.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let l=e[i+1];if(l!=="\\"&&l!=="."&&l!=="`")throw new H(F.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=l,i+=2}else c==="`"?(a=!a,i++):c!=="."||a?(r+=c,i++):(s(),i++)}if(s(),a)throw new H(F.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new n(t)}static emptyPath(){return new n([])}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var se=class n{constructor(e){this.path=e}static fromPath(e){return new n(Ce.fromString(e))}static fromName(e){return new n(Ce.fromString(e).popFirst(5))}static empty(){return new n(Ce.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&Ce.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return Ce.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new n(new Ce(e.slice()))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function vp(n,e,t){if(!t)throw new H(F.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function Bw(n,e,t,r){if(e===!0&&r===!0)throw new H(F.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function Nf(n){if(!se.isDocumentKey(n))throw new H(F.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function xf(n){if(se.isDocumentKey(n))throw new H(F.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function Ep(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function Jo(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{let e=(function(r){return r.constructor?r.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":ie(12329,{type:typeof n})}function St(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new H(F.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=Jo(n);throw new H(F.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}/**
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
 */function ze(n,e){let t={typeString:n};return e&&(t.value=e),t}function rs(n,e){if(!Ep(n))throw new H(F.INVALID_ARGUMENT,"JSON must be an object");let t;for(let r in e)if(e[r]){let i=e[r].typeString,s="value"in e[r]?{value:e[r].value}:void 0;if(!(r in n)){t=`JSON missing required field: '${r}'`;break}let a=n[r];if(i&&typeof a!==i){t=`JSON field '${r}' must be a ${i}.`;break}if(s!==void 0&&a!==s.value){t=`Expected '${r}' field to equal '${s.value}'`;break}}if(t)throw new H(F.INVALID_ARGUMENT,t);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Of=-62135596800,Vf=1e6,be=class n{static now(){return n.fromMillis(Date.now())}static fromDate(e){return n.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),r=Math.floor((e-1e3*t)*Vf);return new n(t,r)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new H(F.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new H(F.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<Of)throw new H(F.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new H(F.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Vf}_compareTo(e){return this.seconds===e.seconds?_e(this.nanoseconds,e.nanoseconds):_e(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:n._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(rs(e,n._jsonSchema))return new n(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-Of;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};be._jsonSchemaVersion="firestore/timestamp/1.0",be._jsonSchema={type:ze("string",be._jsonSchemaVersion),seconds:ze("number"),nanoseconds:ze("number")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ue=class n{static fromTimestamp(e){return new n(e)}static min(){return new n(new be(0,0))}static max(){return new n(new be(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};/**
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
 */var zi=-1,Xc=class{constructor(e,t,r,i){this.indexId=e,this.collectionGroup=t,this.fields=r,this.indexState=i}};Xc.UNKNOWN_ID=-1;function qw(n,e){let t=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,i=ue.fromTimestamp(r===1e9?new be(t+1,0):new be(t,r));return new jn(i,se.empty(),e)}function jw(n){return new jn(n.readTime,n.key,zi)}var jn=class n{constructor(e,t,r){this.readTime=e,this.documentKey=t,this.largestBatchId=r}static min(){return new n(ue.min(),se.empty(),zi)}static max(){return new n(ue.max(),se.empty(),zi)}};function zw(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=se.comparator(n.documentKey,e.documentKey),t!==0?t:_e(n.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Gw="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",Zc=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function qr(n){if(n.code!==F.FAILED_PRECONDITION||n.message!==Gw)throw n;X("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var j=class n{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)}),(t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)}))}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&ie(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new n(((r,i)=>{this.nextCallback=s=>{this.wrapSuccess(e,s).next(r,i)},this.catchCallback=s=>{this.wrapFailure(t,s).next(r,i)}}))}toPromise(){return new Promise(((e,t)=>{this.next(e,t)}))}wrapUserFunction(e){try{let t=e();return t instanceof n?t:n.resolve(t)}catch(t){return n.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction((()=>e(t))):n.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction((()=>e(t))):n.reject(t)}static resolve(e){return new n(((t,r)=>{t(e)}))}static reject(e){return new n(((t,r)=>{r(e)}))}static waitFor(e){return new n(((t,r)=>{let i=0,s=0,a=!1;e.forEach((c=>{++i,c.next((()=>{++s,a&&s===i&&t()}),(l=>r(l)))})),a=!0,s===i&&t()}))}static or(e){let t=n.resolve(!1);for(let r of e)t=t.next((i=>i?n.resolve(i):r()));return t}static forEach(e,t){let r=[];return e.forEach(((i,s)=>{r.push(t.call(this,i,s))})),this.waitFor(r)}static mapArray(e,t){return new n(((r,i)=>{let s=e.length,a=new Array(s),c=0;for(let l=0;l<s;l++){let h=l;t(e[h]).next((_=>{a[h]=_,++c,c===s&&r(a)}),(_=>i(_)))}}))}static doWhile(e,t){return new n(((r,i)=>{let s=()=>{e()===!0?t().next((()=>{s()}),i):r()};s()}))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function $w(n){let e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function jr(n){return n.name==="IndexedDbTransactionError"}/**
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
 */var Ar=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=r=>this.ae(r),this.ue=r=>t.writeSequenceNumber(r))}ae(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.ue&&this.ue(e),e}};Ar.ce=-1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xl=-1;function is(n){return n==null}function Gi(n){return n===0&&1/n==-1/0}function Kw(n){return typeof n=="number"&&Number.isInteger(n)&&!Gi(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Tp="";function Ww(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=Lf(e)),e=Hw(n.get(t),e);return Lf(e)}function Hw(n,e){let t=e,r=n.length;for(let i=0;i<r;i++){let s=n.charAt(i);switch(s){case"\0":t+="";break;case Tp:t+="";break;default:t+=s}}return t}function Lf(n){return n+Tp+""}/**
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
 */var Qw="remoteDocuments",Ap="owner";var bp="mutationQueues";var Sp="mutations";/**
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
 */var Rp="documentMutations",Jw="remoteDocumentsV14";var Pp="remoteDocumentGlobal";var Cp="targets";var kp="targetDocuments";var Dp="targetGlobal",Np="collectionParents";var xp="clientMetadata";var Op="bundles";var Vp="namedQueries";var Yw="indexConfiguration";var Xw="indexState";var Zw="indexEntries";var Lp="documentOverlays";var eI="globals";var tI=[bp,Sp,Rp,Qw,Cp,Ap,Dp,kp,xp,Pp,Np,Op,Vp],y0=[...tI,Lp],nI=[bp,Sp,Rp,Jw,Cp,Ap,Dp,kp,xp,Pp,Np,Op,Vp,Lp],rI=nI,iI=[...rI,Yw,Xw,Zw];var w0=[...iI,eI];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */function Mf(n){let e=0;for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function In(n,e){for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function Mp(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Le=class n{constructor(e,t){this.comparator=e,this.root=t||Ot.EMPTY}insert(e,t){return new n(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,Ot.BLACK,null,null))}remove(e){return new n(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Ot.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let r=this.comparator(e,t.key);if(r===0)return t.value;r<0?t=t.left:r>0&&(t=t.right)}return null}indexOf(e){let t=0,r=this.root;for(;!r.isEmpty();){let i=this.comparator(e,r.key);if(i===0)return t+r.left.size;i<0?r=r.left:(t+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((t,r)=>(e(t,r),!1)))}toString(){let e=[];return this.inorderTraversal(((t,r)=>(e.push(`${t}:${r}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new wr(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new wr(this.root,e,this.comparator,!1)}getReverseIterator(){return new wr(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new wr(this.root,e,this.comparator,!0)}},wr=class{constructor(e,t,r,i){this.isReverse=i,this.nodeStack=[];let s=1;for(;!e.isEmpty();)if(s=t?r(e.key,t):1,t&&i&&(s*=-1),s<0)e=this.isReverse?e.left:e.right;else{if(s===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},Ot=class n{constructor(e,t,r,i,s){this.key=e,this.value=t,this.color=r??n.RED,this.left=i??n.EMPTY,this.right=s??n.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,r,i,s){return new n(e??this.key,t??this.value,r??this.color,i??this.left,s??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,r){let i=this,s=r(e,i.key);return i=s<0?i.copy(null,null,null,i.left.insert(e,t,r),null):s===0?i.copy(null,t,null,null,null):i.copy(null,null,null,null,i.right.insert(e,t,r)),i.fixUp()}removeMin(){if(this.left.isEmpty())return n.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let r,i=this;if(t(e,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(e,t),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),t(e,i.key)===0){if(i.right.isEmpty())return n.EMPTY;r=i.right.min(),i=i.copy(r.key,r.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(e,t))}return i.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,n.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,n.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw ie(43730,{key:this.key,value:this.value});if(this.right.isRed())throw ie(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw ie(27949);return e+(this.isRed()?0:1)}};Ot.EMPTY=null,Ot.RED=!0,Ot.BLACK=!1;Ot.EMPTY=new class{constructor(){this.size=0}get key(){throw ie(57766)}get value(){throw ie(16141)}get color(){throw ie(16727)}get left(){throw ie(29726)}get right(){throw ie(36894)}copy(e,t,r,i,s){return this}insert(e,t,r){return new Ot(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Je=class n{constructor(e){this.comparator=e,this.data=new Le(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((t,r)=>(e(t),!1)))}forEachInRange(e,t){let r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){let i=r.getNext();if(this.comparator(i.key,e[1])>=0)return;t(i.key)}}forEachWhile(e,t){let r;for(r=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new wo(this.data.getIterator())}getIteratorFrom(e){return new wo(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach((r=>{t=t.add(r)})),t}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.data.getIterator(),r=e.data.getIterator();for(;t.hasNext();){let i=t.getNext().key,s=r.getNext().key;if(this.comparator(i,s)!==0)return!1}return!0}toArray(){let e=[];return this.forEach((t=>{e.push(t)})),e}toString(){let e=[];return this.forEach((t=>e.push(t))),"SortedSet("+e.toString()+")"}copy(e){let t=new n(this.comparator);return t.data=e,t}},wo=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wt=class n{constructor(e){this.fields=e,e.sort(lt.comparator)}static empty(){return new n([])}unionWith(e){let t=new Je(lt.comparator);for(let r of this.fields)t=t.add(r);for(let r of e)t=t.add(r);return new n(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Tr(this.fields,e.fields,((t,r)=>t.isEqual(r)))}};/**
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
 */var Io=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var et=class n{constructor(e){this.binaryString=e}static fromBase64String(e){let t=(function(i){try{return atob(i)}catch(s){throw typeof DOMException<"u"&&s instanceof DOMException?new Io("Invalid base64 string: "+s):s}})(e);return new n(t)}static fromUint8Array(e){let t=(function(i){let s="";for(let a=0;a<i.length;++a)s+=String.fromCharCode(i[a]);return s})(e);return new n(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){let r=new Uint8Array(t.length);for(let i=0;i<t.length;i++)r[i]=t.charCodeAt(i);return r})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return _e(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};et.EMPTY_BYTE_STRING=new et("");var sI=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Wt(n){if(ve(!!n,39018),typeof n=="string"){let e=0,t=sI.exec(n);if(ve(!!t,46558,{timestamp:n}),t[1]){let i=t[1];i=(i+"000000000").substr(0,9),e=Number(i)}let r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:xe(n.seconds),nanos:xe(n.nanos)}}function xe(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function Ht(n){return typeof n=="string"?et.fromBase64String(n):et.fromUint8Array(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fp="server_timestamp",Up="__type__",Bp="__previous_value__",qp="__local_write_time__";function Ol(n){return(n?.mapValue?.fields||{})[Up]?.stringValue===Fp}function Yo(n){let e=n.mapValue.fields[Bp];return Ol(e)?Yo(e):e}function $i(n){let e=Wt(n.mapValue.fields[qp].timestampValue);return new be(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var eu=class{constructor(e,t,r,i,s,a,c,l,h,_){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=i,this.ssl=s,this.forceLongPolling=a,this.autoDetectLongPolling=c,this.longPollingOptions=l,this.useFetchStreams=h,this.isUsingEmulator=_}},vo="(default)",Eo=class n{constructor(e,t){this.projectId=e,this.database=t||vo}static empty(){return new n("","")}get isDefaultDatabase(){return this.database===vo}isEqual(e){return e instanceof n&&e.projectId===this.projectId&&e.database===this.database}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vl="__type__",jp="__max__",uo={mapValue:{fields:{__type__:{stringValue:jp}}}},Ll="__vector__",br="value";function _n(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?Ol(n)?4:Gp(n)?9007199254740991:zp(n)?10:11:ie(28295,{value:n})}function Lt(n,e){if(n===e)return!0;let t=_n(n);if(t!==_n(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return $i(n).isEqual($i(e));case 3:return(function(i,s){if(typeof i.timestampValue=="string"&&typeof s.timestampValue=="string"&&i.timestampValue.length===s.timestampValue.length)return i.timestampValue===s.timestampValue;let a=Wt(i.timestampValue),c=Wt(s.timestampValue);return a.seconds===c.seconds&&a.nanos===c.nanos})(n,e);case 5:return n.stringValue===e.stringValue;case 6:return(function(i,s){return Ht(i.bytesValue).isEqual(Ht(s.bytesValue))})(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return(function(i,s){return xe(i.geoPointValue.latitude)===xe(s.geoPointValue.latitude)&&xe(i.geoPointValue.longitude)===xe(s.geoPointValue.longitude)})(n,e);case 2:return(function(i,s){if("integerValue"in i&&"integerValue"in s)return xe(i.integerValue)===xe(s.integerValue);if("doubleValue"in i&&"doubleValue"in s){let a=xe(i.doubleValue),c=xe(s.doubleValue);return a===c?Gi(a)===Gi(c):isNaN(a)&&isNaN(c)}return!1})(n,e);case 9:return Tr(n.arrayValue.values||[],e.arrayValue.values||[],Lt);case 10:case 11:return(function(i,s){let a=i.mapValue.fields||{},c=s.mapValue.fields||{};if(Mf(a)!==Mf(c))return!1;for(let l in a)if(a.hasOwnProperty(l)&&(c[l]===void 0||!Lt(a[l],c[l])))return!1;return!0})(n,e);default:return ie(52216,{left:n})}}function Ki(n,e){return(n.values||[]).find((t=>Lt(t,e)))!==void 0}function Sr(n,e){if(n===e)return 0;let t=_n(n),r=_n(e);if(t!==r)return _e(t,r);switch(t){case 0:case 9007199254740991:return 0;case 1:return _e(n.booleanValue,e.booleanValue);case 2:return(function(s,a){let c=xe(s.integerValue||s.doubleValue),l=xe(a.integerValue||a.doubleValue);return c<l?-1:c>l?1:c===l?0:isNaN(c)?isNaN(l)?0:-1:1})(n,e);case 3:return Ff(n.timestampValue,e.timestampValue);case 4:return Ff($i(n),$i(e));case 5:return Yc(n.stringValue,e.stringValue);case 6:return(function(s,a){let c=Ht(s),l=Ht(a);return c.compareTo(l)})(n.bytesValue,e.bytesValue);case 7:return(function(s,a){let c=s.split("/"),l=a.split("/");for(let h=0;h<c.length&&h<l.length;h++){let _=_e(c[h],l[h]);if(_!==0)return _}return _e(c.length,l.length)})(n.referenceValue,e.referenceValue);case 8:return(function(s,a){let c=_e(xe(s.latitude),xe(a.latitude));return c!==0?c:_e(xe(s.longitude),xe(a.longitude))})(n.geoPointValue,e.geoPointValue);case 9:return Uf(n.arrayValue,e.arrayValue);case 10:return(function(s,a){let c=s.fields||{},l=a.fields||{},h=c[br]?.arrayValue,_=l[br]?.arrayValue,I=_e(h?.values?.length||0,_?.values?.length||0);return I!==0?I:Uf(h,_)})(n.mapValue,e.mapValue);case 11:return(function(s,a){if(s===uo.mapValue&&a===uo.mapValue)return 0;if(s===uo.mapValue)return 1;if(a===uo.mapValue)return-1;let c=s.fields||{},l=Object.keys(c),h=a.fields||{},_=Object.keys(h);l.sort(),_.sort();for(let I=0;I<l.length&&I<_.length;++I){let A=Yc(l[I],_[I]);if(A!==0)return A;let P=Sr(c[l[I]],h[_[I]]);if(P!==0)return P}return _e(l.length,_.length)})(n.mapValue,e.mapValue);default:throw ie(23264,{he:t})}}function Ff(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return _e(n,e);let t=Wt(n),r=Wt(e),i=_e(t.seconds,r.seconds);return i!==0?i:_e(t.nanos,r.nanos)}function Uf(n,e){let t=n.values||[],r=e.values||[];for(let i=0;i<t.length&&i<r.length;++i){let s=Sr(t[i],r[i]);if(s)return s}return _e(t.length,r.length)}function Rr(n){return tu(n)}function tu(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(t){let r=Wt(t);return`time(${r.seconds},${r.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(t){return Ht(t).toBase64()})(n.bytesValue):"referenceValue"in n?(function(t){return se.fromName(t).toString()})(n.referenceValue):"geoPointValue"in n?(function(t){return`geo(${t.latitude},${t.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(t){let r="[",i=!0;for(let s of t.values||[])i?i=!1:r+=",",r+=tu(s);return r+"]"})(n.arrayValue):"mapValue"in n?(function(t){let r=Object.keys(t.fields||{}).sort(),i="{",s=!0;for(let a of r)s?s=!1:i+=",",i+=`${a}:${tu(t.fields[a])}`;return i+"}"})(n.mapValue):ie(61005,{value:n})}function fo(n){switch(_n(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:let e=Yo(n);return e?16+fo(e):16;case 5:return 2*n.stringValue.length;case 6:return Ht(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return(function(r){return(r.values||[]).reduce(((i,s)=>i+fo(s)),0)})(n.arrayValue);case 10:case 11:return(function(r){let i=0;return In(r.fields,((s,a)=>{i+=s.length+fo(a)})),i})(n.mapValue);default:throw ie(13486,{value:n})}}function Bf(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function nu(n){return!!n&&"integerValue"in n}function Ml(n){return!!n&&"arrayValue"in n}function qf(n){return!!n&&"nullValue"in n}function jf(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function po(n){return!!n&&"mapValue"in n}function zp(n){return(n?.mapValue?.fields||{})[Vl]?.stringValue===Ll}function Mi(n){if(n.geoPointValue)return{geoPointValue:{...n.geoPointValue}};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:{...n.timestampValue}};if(n.mapValue){let e={mapValue:{fields:{}}};return In(n.mapValue.fields,((t,r)=>e.mapValue.fields[t]=Mi(r))),e}if(n.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=Mi(n.arrayValue.values[t]);return e}return{...n}}function Gp(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===jp}var v0={mapValue:{fields:{[Vl]:{stringValue:Ll},[br]:{arrayValue:{}}}}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ot=class n{constructor(e){this.value=e}static empty(){return new n({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let r=0;r<e.length-1;++r)if(t=(t.mapValue.fields||{})[e.get(r)],!po(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=Mi(t)}setAll(e){let t=lt.emptyPath(),r={},i=[];e.forEach(((a,c)=>{if(!t.isImmediateParentOf(c)){let l=this.getFieldsMap(t);this.applyChanges(l,r,i),r={},i=[],t=c.popLast()}a?r[c.lastSegment()]=Mi(a):i.push(c.lastSegment())}));let s=this.getFieldsMap(t);this.applyChanges(s,r,i)}delete(e){let t=this.field(e.popLast());po(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return Lt(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let r=0;r<e.length;++r){let i=t.mapValue.fields[e.get(r)];po(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},t.mapValue.fields[e.get(r)]=i),t=i}return t.mapValue.fields}applyChanges(e,t,r){In(t,((i,s)=>e[i]=s));for(let i of r)delete e[i]}clone(){return new n(Mi(this.value))}};function $p(n){let e=[];return In(n.fields,((t,r)=>{let i=new lt([t]);if(po(r)){let s=$p(r.mapValue).fields;if(s.length===0)e.push(i);else for(let a of s)e.push(i.child(a))}else e.push(i)})),new wt(e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dt=class n{constructor(e,t,r,i,s,a,c){this.key=e,this.documentType=t,this.version=r,this.readTime=i,this.createTime=s,this.data=a,this.documentState=c}static newInvalidDocument(e){return new n(e,0,ue.min(),ue.min(),ue.min(),ot.empty(),0)}static newFoundDocument(e,t,r,i){return new n(e,1,t,ue.min(),r,i,0)}static newNoDocument(e,t){return new n(e,2,t,ue.min(),ue.min(),ot.empty(),0)}static newUnknownDocument(e,t){return new n(e,3,t,ue.min(),ue.min(),ot.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(ue.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=ot.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=ot.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=ue.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof n&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new n(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};/**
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
 */var Pr=class{constructor(e,t){this.position=e,this.inclusive=t}};function zf(n,e,t){let r=0;for(let i=0;i<n.position.length;i++){let s=e[i],a=n.position[i];if(s.field.isKeyField()?r=se.comparator(se.fromName(a.referenceValue),t.key):r=Sr(a,t.data.field(s.field)),s.dir==="desc"&&(r*=-1),r!==0)break}return r}function Gf(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!Lt(n.position[t],e.position[t]))return!1;return!0}/**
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
 */var Cr=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function oI(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}/**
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
 */var To=class{},je=class n extends To{constructor(e,t,r){super(),this.field=e,this.op=t,this.value=r}static create(e,t,r){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,r):new iu(e,t,r):t==="array-contains"?new au(e,r):t==="in"?new cu(e,r):t==="not-in"?new uu(e,r):t==="array-contains-any"?new lu(e,r):new n(e,t,r)}static createKeyFieldInFilter(e,t,r){return t==="in"?new su(e,r):new ou(e,r)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(Sr(t,this.value)):t!==null&&_n(this.value)===_n(t)&&this.matchesComparison(Sr(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return ie(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},Rt=class n extends To{constructor(e,t){super(),this.filters=e,this.op=t,this.Pe=null}static create(e,t){return new n(e,t)}matches(e){return Kp(this)?this.filters.find((t=>!t.matches(e)))===void 0:this.filters.find((t=>t.matches(e)))!==void 0}getFlattenedFilters(){return this.Pe!==null||(this.Pe=this.filters.reduce(((e,t)=>e.concat(t.getFlattenedFilters())),[])),this.Pe}getFilters(){return Object.assign([],this.filters)}};function Kp(n){return n.op==="and"}function Wp(n){return aI(n)&&Kp(n)}function aI(n){for(let e of n.filters)if(e instanceof Rt)return!1;return!0}function ru(n){if(n instanceof je)return n.field.canonicalString()+n.op.toString()+Rr(n.value);if(Wp(n))return n.filters.map((e=>ru(e))).join(",");{let e=n.filters.map((t=>ru(t))).join(",");return`${n.op}(${e})`}}function Hp(n,e){return n instanceof je?(function(r,i){return i instanceof je&&r.op===i.op&&r.field.isEqual(i.field)&&Lt(r.value,i.value)})(n,e):n instanceof Rt?(function(r,i){return i instanceof Rt&&r.op===i.op&&r.filters.length===i.filters.length?r.filters.reduce(((s,a,c)=>s&&Hp(a,i.filters[c])),!0):!1})(n,e):void ie(19439)}function Qp(n){return n instanceof je?(function(t){return`${t.field.canonicalString()} ${t.op} ${Rr(t.value)}`})(n):n instanceof Rt?(function(t){return t.op.toString()+" {"+t.getFilters().map(Qp).join(" ,")+"}"})(n):"Filter"}var iu=class extends je{constructor(e,t,r){super(e,t,r),this.key=se.fromName(r.referenceValue)}matches(e){let t=se.comparator(e.key,this.key);return this.matchesComparison(t)}},su=class extends je{constructor(e,t){super(e,"in",t),this.keys=Jp("in",t)}matches(e){return this.keys.some((t=>t.isEqual(e.key)))}},ou=class extends je{constructor(e,t){super(e,"not-in",t),this.keys=Jp("not-in",t)}matches(e){return!this.keys.some((t=>t.isEqual(e.key)))}};function Jp(n,e){return(e.arrayValue?.values||[]).map((t=>se.fromName(t.referenceValue)))}var au=class extends je{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return Ml(t)&&Ki(t.arrayValue,this.value)}},cu=class extends je{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&Ki(this.value.arrayValue,t)}},uu=class extends je{constructor(e,t){super(e,"not-in",t)}matches(e){if(Ki(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!Ki(this.value.arrayValue,t)}},lu=class extends je{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!Ml(t)||!t.arrayValue.values)&&t.arrayValue.values.some((r=>Ki(this.value.arrayValue,r)))}};/**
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
 */var hu=class{constructor(e,t=null,r=[],i=[],s=null,a=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=i,this.limit=s,this.startAt=a,this.endAt=c,this.Te=null}};function $f(n,e=null,t=[],r=[],i=null,s=null,a=null){return new hu(n,e,t,r,i,s,a)}function Fl(n){let e=le(n);if(e.Te===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map((r=>ru(r))).join(","),t+="|ob:",t+=e.orderBy.map((r=>(function(s){return s.field.canonicalString()+s.dir})(r))).join(","),is(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map((r=>Rr(r))).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map((r=>Rr(r))).join(",")),e.Te=t}return e.Te}function Ul(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!oI(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!Hp(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!Gf(n.startAt,e.startAt)&&Gf(n.endAt,e.endAt)}function du(n){return se.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zn=class{constructor(e,t=null,r=[],i=[],s=null,a="F",c=null,l=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=i,this.limit=s,this.limitType=a,this.startAt=c,this.endAt=l,this.Ie=null,this.Ee=null,this.de=null,this.startAt,this.endAt}};function cI(n,e,t,r,i,s,a,c){return new zn(n,e,t,r,i,s,a,c)}function Xo(n){return new zn(n)}function Kf(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function Yp(n){return n.collectionGroup!==null}function Fi(n){let e=le(n);if(e.Ie===null){e.Ie=[];let t=new Set;for(let s of e.explicitOrderBy)e.Ie.push(s),t.add(s.field.canonicalString());let r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let c=new Je(lt.comparator);return a.filters.forEach((l=>{l.getFlattenedFilters().forEach((h=>{h.isInequality()&&(c=c.add(h.field))}))})),c})(e).forEach((s=>{t.has(s.canonicalString())||s.isKeyField()||e.Ie.push(new Cr(s,r))})),t.has(lt.keyField().canonicalString())||e.Ie.push(new Cr(lt.keyField(),r))}return e.Ie}function Vt(n){let e=le(n);return e.Ee||(e.Ee=uI(e,Fi(n))),e.Ee}function uI(n,e){if(n.limitType==="F")return $f(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map((i=>{let s=i.dir==="desc"?"asc":"desc";return new Cr(i.field,s)}));let t=n.endAt?new Pr(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new Pr(n.startAt.position,n.startAt.inclusive):null;return $f(n.path,n.collectionGroup,e,n.filters,n.limit,t,r)}}function fu(n,e){let t=n.filters.concat([e]);return new zn(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function pu(n,e,t){return new zn(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function Zo(n,e){return Ul(Vt(n),Vt(e))&&n.limitType===e.limitType}function Xp(n){return`${Fl(Vt(n))}|lt:${n.limitType}`}function gr(n){return`Query(target=${(function(t){let r=t.path.canonicalString();return t.collectionGroup!==null&&(r+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(r+=`, filters: [${t.filters.map((i=>Qp(i))).join(", ")}]`),is(t.limit)||(r+=", limit: "+t.limit),t.orderBy.length>0&&(r+=`, orderBy: [${t.orderBy.map((i=>(function(a){return`${a.field.canonicalString()} (${a.dir})`})(i))).join(", ")}]`),t.startAt&&(r+=", startAt: ",r+=t.startAt.inclusive?"b:":"a:",r+=t.startAt.position.map((i=>Rr(i))).join(",")),t.endAt&&(r+=", endAt: ",r+=t.endAt.inclusive?"a:":"b:",r+=t.endAt.position.map((i=>Rr(i))).join(",")),`Target(${r})`})(Vt(n))}; limitType=${n.limitType})`}function ea(n,e){return e.isFoundDocument()&&(function(r,i){let s=i.key.path;return r.collectionGroup!==null?i.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(s):se.isDocumentKey(r.path)?r.path.isEqual(s):r.path.isImmediateParentOf(s)})(n,e)&&(function(r,i){for(let s of Fi(r))if(!s.field.isKeyField()&&i.data.field(s.field)===null)return!1;return!0})(n,e)&&(function(r,i){for(let s of r.filters)if(!s.matches(i))return!1;return!0})(n,e)&&(function(r,i){return!(r.startAt&&!(function(a,c,l){let h=zf(a,c,l);return a.inclusive?h<=0:h<0})(r.startAt,Fi(r),i)||r.endAt&&!(function(a,c,l){let h=zf(a,c,l);return a.inclusive?h>=0:h>0})(r.endAt,Fi(r),i))})(n,e)}function lI(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function Zp(n){return(e,t)=>{let r=!1;for(let i of Fi(n)){let s=hI(i,e,t);if(s!==0)return s;r=r||i.field.isKeyField()}return 0}}function hI(n,e,t){let r=n.field.isKeyField()?se.comparator(e.key,t.key):(function(s,a,c){let l=a.data.field(s),h=c.data.field(s);return l!==null&&h!==null?Sr(l,h):ie(42886)})(n.field,e,t);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return ie(19790,{direction:n.dir})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qt=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r!==void 0){for(let[i,s]of r)if(this.equalsFn(i,e))return s}}has(e){return this.get(e)!==void 0}set(e,t){let r=this.mapKeyFn(e),i=this.inner[r];if(i===void 0)return this.inner[r]=[[e,t]],void this.innerSize++;for(let s=0;s<i.length;s++)if(this.equalsFn(i[s][0],e))return void(i[s]=[e,t]);i.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r===void 0)return!1;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return r.length===1?delete this.inner[t]:r.splice(i,1),this.innerSize--,!0;return!1}forEach(e){In(this.inner,((t,r)=>{for(let[i,s]of r)e(i,s)}))}isEmpty(){return Mp(this.inner)}size(){return this.innerSize}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dI=new Le(se.comparator);function Jt(){return dI}var em=new Le(se.comparator);function Vi(...n){let e=em;for(let t of n)e=e.insert(t.key,t);return e}function tm(n){let e=em;return n.forEach(((t,r)=>e=e.insert(t,r.overlayedDocument))),e}function Fn(){return Ui()}function nm(){return Ui()}function Ui(){return new Qt((n=>n.toString()),((n,e)=>n.isEqual(e)))}var fI=new Le(se.comparator),pI=new Je(se.comparator);function ye(...n){let e=pI;for(let t of n)e=e.add(t);return e}var mI=new Je(_e);function gI(){return mI}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Bl(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Gi(e)?"-0":e}}function rm(n){return{integerValue:""+n}}function _I(n,e){return Kw(e)?rm(e):Bl(n,e)}/**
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
 */var kr=class{constructor(){this._=void 0}};function yI(n,e,t){return n instanceof Gn?(function(i,s){let a={fields:{[Up]:{stringValue:Fp},[qp]:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return s&&Ol(s)&&(s=Yo(s)),s&&(a.fields[Bp]=s),{mapValue:a}})(t,e):n instanceof $n?sm(n,e):n instanceof Kn?om(n,e):(function(i,s){let a=im(i,s),c=Wf(a)+Wf(i.Ae);return nu(a)&&nu(i.Ae)?rm(c):Bl(i.serializer,c)})(n,e)}function wI(n,e,t){return n instanceof $n?sm(n,e):n instanceof Kn?om(n,e):t}function im(n,e){return n instanceof Dr?(function(r){return nu(r)||(function(s){return!!s&&"doubleValue"in s})(r)})(e)?e:{integerValue:0}:null}var Gn=class extends kr{},$n=class extends kr{constructor(e){super(),this.elements=e}};function sm(n,e){let t=am(e);for(let r of n.elements)t.some((i=>Lt(i,r)))||t.push(r);return{arrayValue:{values:t}}}var Kn=class extends kr{constructor(e){super(),this.elements=e}};function om(n,e){let t=am(e);for(let r of n.elements)t=t.filter((i=>!Lt(i,r)));return{arrayValue:{values:t}}}var Dr=class extends kr{constructor(e,t){super(),this.serializer=e,this.Ae=t}};function Wf(n){return xe(n.integerValue||n.doubleValue)}function am(n){return Ml(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mu=class{constructor(e,t){this.field=e,this.transform=t}};function II(n,e){return n.field.isEqual(e.field)&&(function(r,i){return r instanceof $n&&i instanceof $n||r instanceof Kn&&i instanceof Kn?Tr(r.elements,i.elements,Lt):r instanceof Dr&&i instanceof Dr?Lt(r.Ae,i.Ae):r instanceof Gn&&i instanceof Gn})(n.transform,e.transform)}var gu=class{constructor(e,t){this.version=e,this.transformResults=t}},yt=class n{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new n}static exists(e){return new n(void 0,e)}static updateTime(e){return new n(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function mo(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}var Nr=class{};function cm(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new Wi(n.key,yt.none()):new Wn(n.key,n.data,yt.none());{let t=n.data,r=ot.empty(),i=new Je(lt.comparator);for(let s of e.fields)if(!i.has(s)){let a=t.field(s);a===null&&s.length>1&&(s=s.popLast(),a=t.field(s)),a===null?r.delete(s):r.set(s,a),i=i.add(s)}return new Mt(n.key,r,new wt(i.toArray()),yt.none())}}function vI(n,e,t){n instanceof Wn?(function(i,s,a){let c=i.value.clone(),l=Qf(i.fieldTransforms,s,a.transformResults);c.setAll(l),s.convertToFoundDocument(a.version,c).setHasCommittedMutations()})(n,e,t):n instanceof Mt?(function(i,s,a){if(!mo(i.precondition,s))return void s.convertToUnknownDocument(a.version);let c=Qf(i.fieldTransforms,s,a.transformResults),l=s.data;l.setAll(um(i)),l.setAll(c),s.convertToFoundDocument(a.version,l).setHasCommittedMutations()})(n,e,t):(function(i,s,a){s.convertToNoDocument(a.version).setHasCommittedMutations()})(0,e,t)}function Bi(n,e,t,r){return n instanceof Wn?(function(s,a,c,l){if(!mo(s.precondition,a))return c;let h=s.value.clone(),_=Jf(s.fieldTransforms,l,a);return h.setAll(_),a.convertToFoundDocument(a.version,h).setHasLocalMutations(),null})(n,e,t,r):n instanceof Mt?(function(s,a,c,l){if(!mo(s.precondition,a))return c;let h=Jf(s.fieldTransforms,l,a),_=a.data;return _.setAll(um(s)),_.setAll(h),a.convertToFoundDocument(a.version,_).setHasLocalMutations(),c===null?null:c.unionWith(s.fieldMask.fields).unionWith(s.fieldTransforms.map((I=>I.field)))})(n,e,t,r):(function(s,a,c){return mo(s.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):c})(n,e,t)}function EI(n,e){let t=null;for(let r of n.fieldTransforms){let i=e.data.field(r.field),s=im(r.transform,i||null);s!=null&&(t===null&&(t=ot.empty()),t.set(r.field,s))}return t||null}function Hf(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!(function(r,i){return r===void 0&&i===void 0||!(!r||!i)&&Tr(r,i,((s,a)=>II(s,a)))})(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}var Wn=class extends Nr{constructor(e,t,r,i=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}},Mt=class extends Nr{constructor(e,t,r,i,s=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=i,this.fieldTransforms=s,this.type=1}getFieldMask(){return this.fieldMask}};function um(n){let e=new Map;return n.fieldMask.fields.forEach((t=>{if(!t.isEmpty()){let r=n.data.field(t);e.set(t,r)}})),e}function Qf(n,e,t){let r=new Map;ve(n.length===t.length,32656,{Re:t.length,Ve:n.length});for(let i=0;i<t.length;i++){let s=n[i],a=s.transform,c=e.data.field(s.field);r.set(s.field,wI(a,c,t[i]))}return r}function Jf(n,e,t){let r=new Map;for(let i of n){let s=i.transform,a=t.data.field(i.field);r.set(i.field,yI(s,a,e))}return r}var Wi=class extends Nr{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},Ao=class extends Nr{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _u=class{constructor(e,t,r,i){this.batchId=e,this.localWriteTime=t,this.baseMutations=r,this.mutations=i}applyToRemoteDocument(e,t){let r=t.mutationResults;for(let i=0;i<this.mutations.length;i++){let s=this.mutations[i];s.key.isEqual(e.key)&&vI(s,e,r[i])}}applyToLocalView(e,t){for(let r of this.baseMutations)r.key.isEqual(e.key)&&(t=Bi(r,e,t,this.localWriteTime));for(let r of this.mutations)r.key.isEqual(e.key)&&(t=Bi(r,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let r=nm();return this.mutations.forEach((i=>{let s=e.get(i.key),a=s.overlayedDocument,c=this.applyToLocalView(a,s.mutatedFields);c=t.has(i.key)?null:c;let l=cm(a,c);l!==null&&r.set(i.key,l),a.isValidDocument()||a.convertToNoDocument(ue.min())})),r}keys(){return this.mutations.reduce(((e,t)=>e.add(t.key)),ye())}isEqual(e){return this.batchId===e.batchId&&Tr(this.mutations,e.mutations,((t,r)=>Hf(t,r)))&&Tr(this.baseMutations,e.baseMutations,((t,r)=>Hf(t,r)))}},yu=class n{constructor(e,t,r,i){this.batch=e,this.commitVersion=t,this.mutationResults=r,this.docVersions=i}static from(e,t,r){ve(e.mutations.length===r.length,58842,{me:e.mutations.length,fe:r.length});let i=(function(){return fI})(),s=e.mutations;for(let a=0;a<s.length;a++)i=i.insert(s[a].key,r[a].version);return new n(e,t,r,i)}};/**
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
 */var wu=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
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
 */var Iu=class{constructor(e,t){this.count=e,this.unchangedNames=t}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Be,Ie;function lm(n){switch(n){case F.OK:return ie(64938);case F.CANCELLED:case F.UNKNOWN:case F.DEADLINE_EXCEEDED:case F.RESOURCE_EXHAUSTED:case F.INTERNAL:case F.UNAVAILABLE:case F.UNAUTHENTICATED:return!1;case F.INVALID_ARGUMENT:case F.NOT_FOUND:case F.ALREADY_EXISTS:case F.PERMISSION_DENIED:case F.FAILED_PRECONDITION:case F.ABORTED:case F.OUT_OF_RANGE:case F.UNIMPLEMENTED:case F.DATA_LOSS:return!0;default:return ie(15467,{code:n})}}function hm(n){if(n===void 0)return Kt("GRPC error has no .code"),F.UNKNOWN;switch(n){case Be.OK:return F.OK;case Be.CANCELLED:return F.CANCELLED;case Be.UNKNOWN:return F.UNKNOWN;case Be.DEADLINE_EXCEEDED:return F.DEADLINE_EXCEEDED;case Be.RESOURCE_EXHAUSTED:return F.RESOURCE_EXHAUSTED;case Be.INTERNAL:return F.INTERNAL;case Be.UNAVAILABLE:return F.UNAVAILABLE;case Be.UNAUTHENTICATED:return F.UNAUTHENTICATED;case Be.INVALID_ARGUMENT:return F.INVALID_ARGUMENT;case Be.NOT_FOUND:return F.NOT_FOUND;case Be.ALREADY_EXISTS:return F.ALREADY_EXISTS;case Be.PERMISSION_DENIED:return F.PERMISSION_DENIED;case Be.FAILED_PRECONDITION:return F.FAILED_PRECONDITION;case Be.ABORTED:return F.ABORTED;case Be.OUT_OF_RANGE:return F.OUT_OF_RANGE;case Be.UNIMPLEMENTED:return F.UNIMPLEMENTED;case Be.DATA_LOSS:return F.DATA_LOSS;default:return ie(39323,{code:n})}}(Ie=Be||(Be={}))[Ie.OK=0]="OK",Ie[Ie.CANCELLED=1]="CANCELLED",Ie[Ie.UNKNOWN=2]="UNKNOWN",Ie[Ie.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",Ie[Ie.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",Ie[Ie.NOT_FOUND=5]="NOT_FOUND",Ie[Ie.ALREADY_EXISTS=6]="ALREADY_EXISTS",Ie[Ie.PERMISSION_DENIED=7]="PERMISSION_DENIED",Ie[Ie.UNAUTHENTICATED=16]="UNAUTHENTICATED",Ie[Ie.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",Ie[Ie.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",Ie[Ie.ABORTED=10]="ABORTED",Ie[Ie.OUT_OF_RANGE=11]="OUT_OF_RANGE",Ie[Ie.UNIMPLEMENTED=12]="UNIMPLEMENTED",Ie[Ie.INTERNAL=13]="INTERNAL",Ie[Ie.UNAVAILABLE=14]="UNAVAILABLE",Ie[Ie.DATA_LOSS=15]="DATA_LOSS";/**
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
 */var TI=null;/**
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
 */function AI(){return new TextEncoder}/**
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
 */var bI=new zt([4294967295,4294967295],0);function Yf(n){let e=AI().encode(n),t=new Vc;return t.update(e),new Uint8Array(t.digest())}function Xf(n){let e=new DataView(n.buffer),t=e.getUint32(0,!0),r=e.getUint32(4,!0),i=e.getUint32(8,!0),s=e.getUint32(12,!0);return[new zt([t,r],0),new zt([i,s],0)]}var vu=class n{constructor(e,t,r){if(this.bitmap=e,this.padding=t,this.hashCount=r,t<0||t>=8)throw new Un(`Invalid padding: ${t}`);if(r<0)throw new Un(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new Un(`Invalid hash count: ${r}`);if(e.length===0&&t!==0)throw new Un(`Invalid padding when bitmap length is 0: ${t}`);this.ge=8*e.length-t,this.pe=zt.fromNumber(this.ge)}ye(e,t,r){let i=e.add(t.multiply(zt.fromNumber(r)));return i.compare(bI)===1&&(i=new zt([i.getBits(0),i.getBits(1)],0)),i.modulo(this.pe).toNumber()}we(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.ge===0)return!1;let t=Yf(e),[r,i]=Xf(t);for(let s=0;s<this.hashCount;s++){let a=this.ye(r,i,s);if(!this.we(a))return!1}return!0}static create(e,t,r){let i=e%8==0?0:8-e%8,s=new Uint8Array(Math.ceil(e/8)),a=new n(s,i,t);return r.forEach((c=>a.insert(c))),a}insert(e){if(this.ge===0)return;let t=Yf(e),[r,i]=Xf(t);for(let s=0;s<this.hashCount;s++){let a=this.ye(r,i,s);this.Se(a)}}Se(e){let t=Math.floor(e/8),r=e%8;this.bitmap[t]|=1<<r}},Un=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bo=class n{constructor(e,t,r,i,s){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=r,this.documentUpdates=i,this.resolvedLimboDocuments=s}static createSynthesizedRemoteEventForCurrentChange(e,t,r){let i=new Map;return i.set(e,Hi.createSynthesizedTargetChangeForCurrentChange(e,t,r)),new n(ue.min(),i,new Le(_e),Jt(),ye())}},Hi=class n{constructor(e,t,r,i,s){this.resumeToken=e,this.current=t,this.addedDocuments=r,this.modifiedDocuments=i,this.removedDocuments=s}static createSynthesizedTargetChangeForCurrentChange(e,t,r){return new n(r,t,ye(),ye(),ye())}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ir=class{constructor(e,t,r,i){this.be=e,this.removedTargetIds=t,this.key=r,this.De=i}},So=class{constructor(e,t){this.targetId=e,this.Ce=t}},Ro=class{constructor(e,t,r=et.EMPTY_BYTE_STRING,i=null){this.state=e,this.targetIds=t,this.resumeToken=r,this.cause=i}},Po=class{constructor(){this.ve=0,this.Fe=Zf(),this.Me=et.EMPTY_BYTE_STRING,this.xe=!1,this.Oe=!0}get current(){return this.xe}get resumeToken(){return this.Me}get Ne(){return this.ve!==0}get Be(){return this.Oe}Le(e){e.approximateByteSize()>0&&(this.Oe=!0,this.Me=e)}ke(){let e=ye(),t=ye(),r=ye();return this.Fe.forEach(((i,s)=>{switch(s){case 0:e=e.add(i);break;case 2:t=t.add(i);break;case 1:r=r.add(i);break;default:ie(38017,{changeType:s})}})),new Hi(this.Me,this.xe,e,t,r)}qe(){this.Oe=!1,this.Fe=Zf()}Qe(e,t){this.Oe=!0,this.Fe=this.Fe.insert(e,t)}$e(e){this.Oe=!0,this.Fe=this.Fe.remove(e)}Ue(){this.ve+=1}Ke(){this.ve-=1,ve(this.ve>=0,3241,{ve:this.ve})}We(){this.Oe=!0,this.xe=!0}},Eu=class{constructor(e){this.Ge=e,this.ze=new Map,this.je=Jt(),this.Je=lo(),this.He=lo(),this.Ye=new Le(_e)}Ze(e){for(let t of e.be)e.De&&e.De.isFoundDocument()?this.Xe(t,e.De):this.et(t,e.key,e.De);for(let t of e.removedTargetIds)this.et(t,e.key,e.De)}tt(e){this.forEachTarget(e,(t=>{let r=this.nt(t);switch(e.state){case 0:this.rt(t)&&r.Le(e.resumeToken);break;case 1:r.Ke(),r.Ne||r.qe(),r.Le(e.resumeToken);break;case 2:r.Ke(),r.Ne||this.removeTarget(t);break;case 3:this.rt(t)&&(r.We(),r.Le(e.resumeToken));break;case 4:this.rt(t)&&(this.it(t),r.Le(e.resumeToken));break;default:ie(56790,{state:e.state})}}))}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.ze.forEach(((r,i)=>{this.rt(i)&&t(i)}))}st(e){let t=e.targetId,r=e.Ce.count,i=this.ot(t);if(i){let s=i.target;if(du(s))if(r===0){let a=new se(s.path);this.et(t,a,dt.newNoDocument(a,ue.min()))}else ve(r===1,20013,{expectedCount:r});else{let a=this._t(t);if(a!==r){let c=this.ut(e),l=c?this.ct(c,e,a):1;if(l!==0){this.it(t);let h=l===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Ye=this.Ye.insert(t,h)}TI?.lt((function(_,I,A,P,R){let B={localCacheCount:_,existenceFilterCount:I.count,databaseId:A.database,projectId:A.projectId},M=I.unchangedNames;return M&&(B.bloomFilter={applied:R===0,hashCount:M?.hashCount??0,bitmapLength:M?.bits?.bitmap?.length??0,padding:M?.bits?.padding??0,mightContain:q=>P?.mightContain(q)??!1}),B})(a,e.Ce,this.Ge.ht(),c,l))}}}}ut(e){let t=e.Ce.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:r="",padding:i=0},hashCount:s=0}=t,a,c;try{a=Ht(r).toUint8Array()}catch(l){if(l instanceof Io)return Er("Decoding the base64 bloom filter in existence filter failed ("+l.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw l}try{c=new vu(a,i,s)}catch(l){return Er(l instanceof Un?"BloomFilter error: ":"Applying bloom filter failed: ",l),null}return c.ge===0?null:c}ct(e,t,r){return t.Ce.count===r-this.Pt(e,t.targetId)?0:2}Pt(e,t){let r=this.Ge.getRemoteKeysForTarget(t),i=0;return r.forEach((s=>{let a=this.Ge.ht(),c=`projects/${a.projectId}/databases/${a.database}/documents/${s.path.canonicalString()}`;e.mightContain(c)||(this.et(t,s,null),i++)})),i}Tt(e){let t=new Map;this.ze.forEach(((s,a)=>{let c=this.ot(a);if(c){if(s.current&&du(c.target)){let l=new se(c.target.path);this.It(l).has(a)||this.Et(a,l)||this.et(a,l,dt.newNoDocument(l,e))}s.Be&&(t.set(a,s.ke()),s.qe())}}));let r=ye();this.He.forEach(((s,a)=>{let c=!0;a.forEachWhile((l=>{let h=this.ot(l);return!h||h.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)})),c&&(r=r.add(s))})),this.je.forEach(((s,a)=>a.setReadTime(e)));let i=new bo(e,t,this.Ye,this.je,r);return this.je=Jt(),this.Je=lo(),this.He=lo(),this.Ye=new Le(_e),i}Xe(e,t){if(!this.rt(e))return;let r=this.Et(e,t.key)?2:0;this.nt(e).Qe(t.key,r),this.je=this.je.insert(t.key,t),this.Je=this.Je.insert(t.key,this.It(t.key).add(e)),this.He=this.He.insert(t.key,this.dt(t.key).add(e))}et(e,t,r){if(!this.rt(e))return;let i=this.nt(e);this.Et(e,t)?i.Qe(t,1):i.$e(t),this.He=this.He.insert(t,this.dt(t).delete(e)),this.He=this.He.insert(t,this.dt(t).add(e)),r&&(this.je=this.je.insert(t,r))}removeTarget(e){this.ze.delete(e)}_t(e){let t=this.nt(e).ke();return this.Ge.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}Ue(e){this.nt(e).Ue()}nt(e){let t=this.ze.get(e);return t||(t=new Po,this.ze.set(e,t)),t}dt(e){let t=this.He.get(e);return t||(t=new Je(_e),this.He=this.He.insert(e,t)),t}It(e){let t=this.Je.get(e);return t||(t=new Je(_e),this.Je=this.Je.insert(e,t)),t}rt(e){let t=this.ot(e)!==null;return t||X("WatchChangeAggregator","Detected inactive target",e),t}ot(e){let t=this.ze.get(e);return t&&t.Ne?null:this.Ge.At(e)}it(e){this.ze.set(e,new Po),this.Ge.getRemoteKeysForTarget(e).forEach((t=>{this.et(e,t,null)}))}Et(e,t){return this.Ge.getRemoteKeysForTarget(e).has(t)}};function lo(){return new Le(se.comparator)}function Zf(){return new Le(se.comparator)}var SI={asc:"ASCENDING",desc:"DESCENDING"},RI={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},PI={and:"AND",or:"OR"},Tu=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function Au(n,e){return n.useProto3Json||is(e)?e:{value:e}}function Co(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function dm(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function CI(n,e){return Co(n,e.toTimestamp())}function ht(n){return ve(!!n,49232),ue.fromTimestamp((function(t){let r=Wt(t);return new be(r.seconds,r.nanos)})(n))}function ql(n,e){return bu(n,e).canonicalString()}function bu(n,e){let t=(function(i){return new Ce(["projects",i.projectId,"databases",i.database])})(n).child("documents");return e===void 0?t:t.child(e)}function fm(n){let e=Ce.fromString(n);return ve(wm(e),10190,{key:e.toString()}),e}function ko(n,e){return ql(n.databaseId,e.path)}function qi(n,e){let t=fm(e);if(t.get(1)!==n.databaseId.projectId)throw new H(F.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new H(F.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new se(mm(t))}function pm(n,e){return ql(n.databaseId,e)}function kI(n){let e=fm(n);return e.length===4?Ce.emptyPath():mm(e)}function Su(n){return new Ce(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function mm(n){return ve(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function ep(n,e,t){return{name:ko(n,e),fields:t.value.mapValue.fields}}function DI(n,e){return"found"in e?(function(r,i){ve(!!i.found,43571),i.found.name,i.found.updateTime;let s=qi(r,i.found.name),a=ht(i.found.updateTime),c=i.found.createTime?ht(i.found.createTime):ue.min(),l=new ot({mapValue:{fields:i.found.fields}});return dt.newFoundDocument(s,a,c,l)})(n,e):"missing"in e?(function(r,i){ve(!!i.missing,3894),ve(!!i.readTime,22933);let s=qi(r,i.missing),a=ht(i.readTime);return dt.newNoDocument(s,a)})(n,e):ie(7234,{result:e})}function NI(n,e){let t;if("targetChange"in e){e.targetChange;let r=(function(h){return h==="NO_CHANGE"?0:h==="ADD"?1:h==="REMOVE"?2:h==="CURRENT"?3:h==="RESET"?4:ie(39313,{state:h})})(e.targetChange.targetChangeType||"NO_CHANGE"),i=e.targetChange.targetIds||[],s=(function(h,_){return h.useProto3Json?(ve(_===void 0||typeof _=="string",58123),et.fromBase64String(_||"")):(ve(_===void 0||_ instanceof Buffer||_ instanceof Uint8Array,16193),et.fromUint8Array(_||new Uint8Array))})(n,e.targetChange.resumeToken),a=e.targetChange.cause,c=a&&(function(h){let _=h.code===void 0?F.UNKNOWN:hm(h.code);return new H(_,h.message||"")})(a);t=new Ro(r,i,s,c||null)}else if("documentChange"in e){e.documentChange;let r=e.documentChange;r.document,r.document.name,r.document.updateTime;let i=qi(n,r.document.name),s=ht(r.document.updateTime),a=r.document.createTime?ht(r.document.createTime):ue.min(),c=new ot({mapValue:{fields:r.document.fields}}),l=dt.newFoundDocument(i,s,a,c),h=r.targetIds||[],_=r.removedTargetIds||[];t=new Ir(h,_,l.key,l)}else if("documentDelete"in e){e.documentDelete;let r=e.documentDelete;r.document;let i=qi(n,r.document),s=r.readTime?ht(r.readTime):ue.min(),a=dt.newNoDocument(i,s),c=r.removedTargetIds||[];t=new Ir([],c,a.key,a)}else if("documentRemove"in e){e.documentRemove;let r=e.documentRemove;r.document;let i=qi(n,r.document),s=r.removedTargetIds||[];t=new Ir([],s,i,null)}else{if(!("filter"in e))return ie(11601,{Rt:e});{e.filter;let r=e.filter;r.targetId;let{count:i=0,unchangedNames:s}=r,a=new Iu(i,s),c=r.targetId;t=new So(c,a)}}return t}function gm(n,e){let t;if(e instanceof Wn)t={update:ep(n,e.key,e.value)};else if(e instanceof Wi)t={delete:ko(n,e.key)};else if(e instanceof Mt)t={update:ep(n,e.key,e.data),updateMask:qI(e.fieldMask)};else{if(!(e instanceof Ao))return ie(16599,{Vt:e.type});t={verify:ko(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map((r=>(function(s,a){let c=a.transform;if(c instanceof Gn)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof $n)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof Kn)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof Dr)return{fieldPath:a.field.canonicalString(),increment:c.Ae};throw ie(20930,{transform:a.transform})})(0,r)))),e.precondition.isNone||(t.currentDocument=(function(i,s){return s.updateTime!==void 0?{updateTime:CI(i,s.updateTime)}:s.exists!==void 0?{exists:s.exists}:ie(27497)})(n,e.precondition)),t}function xI(n,e){return n&&n.length>0?(ve(e!==void 0,14353),n.map((t=>(function(i,s){let a=i.updateTime?ht(i.updateTime):ht(s);return a.isEqual(ue.min())&&(a=ht(s)),new gu(a,i.transformResults||[])})(t,e)))):[]}function OI(n,e){return{documents:[pm(n,e.path)]}}function VI(n,e){let t={structuredQuery:{}},r=e.path,i;e.collectionGroup!==null?(i=r,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(i=r.popLast(),t.structuredQuery.from=[{collectionId:r.lastSegment()}]),t.parent=pm(n,i);let s=(function(h){if(h.length!==0)return ym(Rt.create(h,"and"))})(e.filters);s&&(t.structuredQuery.where=s);let a=(function(h){if(h.length!==0)return h.map((_=>(function(A){return{field:_r(A.field),direction:FI(A.dir)}})(_)))})(e.orderBy);a&&(t.structuredQuery.orderBy=a);let c=Au(n,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=(function(h){return{before:h.inclusive,values:h.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(h){return{before:!h.inclusive,values:h.position}})(e.endAt)),{ft:t,parent:i}}function LI(n){let e=kI(n.parent),t=n.structuredQuery,r=t.from?t.from.length:0,i=null;if(r>0){ve(r===1,65062);let _=t.from[0];_.allDescendants?i=_.collectionId:e=e.child(_.collectionId)}let s=[];t.where&&(s=(function(I){let A=_m(I);return A instanceof Rt&&Wp(A)?A.getFilters():[A]})(t.where));let a=[];t.orderBy&&(a=(function(I){return I.map((A=>(function(R){return new Cr(yr(R.field),(function(M){switch(M){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(R.direction))})(A)))})(t.orderBy));let c=null;t.limit&&(c=(function(I){let A;return A=typeof I=="object"?I.value:I,is(A)?null:A})(t.limit));let l=null;t.startAt&&(l=(function(I){let A=!!I.before,P=I.values||[];return new Pr(P,A)})(t.startAt));let h=null;return t.endAt&&(h=(function(I){let A=!I.before,P=I.values||[];return new Pr(P,A)})(t.endAt)),cI(e,i,a,s,c,"F",l,h)}function MI(n,e){let t=(function(i){switch(i){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return ie(28987,{purpose:i})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function _m(n){return n.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":let r=yr(t.unaryFilter.field);return je.create(r,"==",{doubleValue:NaN});case"IS_NULL":let i=yr(t.unaryFilter.field);return je.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let s=yr(t.unaryFilter.field);return je.create(s,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let a=yr(t.unaryFilter.field);return je.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return ie(61313);default:return ie(60726)}})(n):n.fieldFilter!==void 0?(function(t){return je.create(yr(t.fieldFilter.field),(function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return ie(58110);default:return ie(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(t){return Rt.create(t.compositeFilter.filters.map((r=>_m(r))),(function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return ie(1026)}})(t.compositeFilter.op))})(n):ie(30097,{filter:n})}function FI(n){return SI[n]}function UI(n){return RI[n]}function BI(n){return PI[n]}function _r(n){return{fieldPath:n.canonicalString()}}function yr(n){return lt.fromServerFormat(n.fieldPath)}function ym(n){return n instanceof je?(function(t){if(t.op==="=="){if(jf(t.value))return{unaryFilter:{field:_r(t.field),op:"IS_NAN"}};if(qf(t.value))return{unaryFilter:{field:_r(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(jf(t.value))return{unaryFilter:{field:_r(t.field),op:"IS_NOT_NAN"}};if(qf(t.value))return{unaryFilter:{field:_r(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:_r(t.field),op:UI(t.op),value:t.value}}})(n):n instanceof Rt?(function(t){let r=t.getFilters().map((i=>ym(i)));return r.length===1?r[0]:{compositeFilter:{op:BI(t.op),filters:r}}})(n):ie(54877,{filter:n})}function qI(n){let e=[];return n.fields.forEach((t=>e.push(t.canonicalString()))),{fieldPaths:e}}function wm(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qi=class n{constructor(e,t,r,i,s=ue.min(),a=ue.min(),c=et.EMPTY_BYTE_STRING,l=null){this.target=e,this.targetId=t,this.purpose=r,this.sequenceNumber=i,this.snapshotVersion=s,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=c,this.expectedCount=l}withSequenceNumber(e){return new n(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ru=class{constructor(e){this.yt=e}};function jI(n){let e=LI({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?pu(e,e.limit,"L"):e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var Do=class{constructor(){}Dt(e,t){this.Ct(e,t),t.vt()}Ct(e,t){if("nullValue"in e)this.Ft(t,5);else if("booleanValue"in e)this.Ft(t,10),t.Mt(e.booleanValue?1:0);else if("integerValue"in e)this.Ft(t,15),t.Mt(xe(e.integerValue));else if("doubleValue"in e){let r=xe(e.doubleValue);isNaN(r)?this.Ft(t,13):(this.Ft(t,15),Gi(r)?t.Mt(0):t.Mt(r))}else if("timestampValue"in e){let r=e.timestampValue;this.Ft(t,20),typeof r=="string"&&(r=Wt(r)),t.xt(`${r.seconds||""}`),t.Mt(r.nanos||0)}else if("stringValue"in e)this.Ot(e.stringValue,t),this.Nt(t);else if("bytesValue"in e)this.Ft(t,30),t.Bt(Ht(e.bytesValue)),this.Nt(t);else if("referenceValue"in e)this.Lt(e.referenceValue,t);else if("geoPointValue"in e){let r=e.geoPointValue;this.Ft(t,45),t.Mt(r.latitude||0),t.Mt(r.longitude||0)}else"mapValue"in e?Gp(e)?this.Ft(t,Number.MAX_SAFE_INTEGER):zp(e)?this.kt(e.mapValue,t):(this.qt(e.mapValue,t),this.Nt(t)):"arrayValue"in e?(this.Qt(e.arrayValue,t),this.Nt(t)):ie(19022,{$t:e})}Ot(e,t){this.Ft(t,25),this.Ut(e,t)}Ut(e,t){t.xt(e)}qt(e,t){let r=e.fields||{};this.Ft(t,55);for(let i of Object.keys(r))this.Ot(i,t),this.Ct(r[i],t)}kt(e,t){let r=e.fields||{};this.Ft(t,53);let i=br,s=r[i].arrayValue?.values?.length||0;this.Ft(t,15),t.Mt(xe(s)),this.Ot(i,t),this.Ct(r[i],t)}Qt(e,t){let r=e.values||[];this.Ft(t,50);for(let i of r)this.Ct(i,t)}Lt(e,t){this.Ft(t,37),se.fromName(e).path.forEach((r=>{this.Ft(t,60),this.Ut(r,t)}))}Ft(e,t){e.Mt(t)}Nt(e){e.Mt(2)}};Do.Kt=new Do;/**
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
 */var Pu=class{constructor(){this.Cn=new Cu}addToCollectionParentIndex(e,t){return this.Cn.add(t),j.resolve()}getCollectionParents(e,t){return j.resolve(this.Cn.getEntries(t))}addFieldIndex(e,t){return j.resolve()}deleteFieldIndex(e,t){return j.resolve()}deleteAllFieldIndexes(e){return j.resolve()}createTargetIndexes(e,t){return j.resolve()}getDocumentsMatchingTarget(e,t){return j.resolve(null)}getIndexType(e,t){return j.resolve(0)}getFieldIndexes(e,t){return j.resolve([])}getNextCollectionGroupToUpdate(e){return j.resolve(null)}getMinOffset(e,t){return j.resolve(jn.min())}getMinOffsetFromCollectionGroup(e,t){return j.resolve(jn.min())}updateCollectionGroup(e,t,r){return j.resolve()}updateIndexEntries(e,t){return j.resolve()}},Cu=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),r=e.popLast(),i=this.index[t]||new Je(Ce.comparator),s=!i.has(r);return this.index[t]=i.add(r),s}has(e){let t=e.lastSegment(),r=e.popLast(),i=this.index[t];return i&&i.has(r)}getEntries(e){return(this.index[e]||new Je(Ce.comparator)).toArray()}};/**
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
 */var E0=new Uint8Array(0);/**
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
 */var tp={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},Im=41943040,_t=class n{static withCacheSize(e){return new n(e,n.DEFAULT_COLLECTION_PERCENTILE,n.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=r}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */_t.DEFAULT_COLLECTION_PERCENTILE=10,_t.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,_t.DEFAULT=new _t(Im,_t.DEFAULT_COLLECTION_PERCENTILE,_t.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),_t.DISABLED=new _t(-1,0,0);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ji=class n{constructor(e){this.ar=e}next(){return this.ar+=2,this.ar}static ur(){return new n(0)}static cr(){return new n(-1)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var np="LruGarbageCollector",zI=1048576;function rp([n,e],[t,r]){let i=_e(n,t);return i===0?_e(e,r):i}var ku=class{constructor(e){this.Ir=e,this.buffer=new Je(rp),this.Er=0}dr(){return++this.Er}Ar(e){let t=[e,this.dr()];if(this.buffer.size<this.Ir)this.buffer=this.buffer.add(t);else{let r=this.buffer.last();rp(t,r)<0&&(this.buffer=this.buffer.delete(r).add(t))}}get maxValue(){return this.buffer.last()[0]}},Du=class{constructor(e,t,r){this.garbageCollector=e,this.asyncQueue=t,this.localStore=r,this.Rr=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Vr(6e4)}stop(){this.Rr&&(this.Rr.cancel(),this.Rr=null)}get started(){return this.Rr!==null}Vr(e){X(np,`Garbage collection scheduled in ${e}ms`),this.Rr=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.Rr=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){jr(t)?X(np,"Ignoring IndexedDB error during garbage collection: ",t):await qr(t)}await this.Vr(3e5)}))}},Nu=class{constructor(e,t){this.mr=e,this.params=t}calculateTargetCount(e,t){return this.mr.gr(e).next((r=>Math.floor(t/100*r)))}nthSequenceNumber(e,t){if(t===0)return j.resolve(Ar.ce);let r=new ku(t);return this.mr.forEachTarget(e,(i=>r.Ar(i.sequenceNumber))).next((()=>this.mr.pr(e,(i=>r.Ar(i))))).next((()=>r.maxValue))}removeTargets(e,t,r){return this.mr.removeTargets(e,t,r)}removeOrphanedDocuments(e,t){return this.mr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(X("LruGarbageCollector","Garbage collection skipped; disabled"),j.resolve(tp)):this.getCacheSize(e).next((r=>r<this.params.cacheSizeCollectionThreshold?(X("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),tp):this.yr(e,t)))}getCacheSize(e){return this.mr.getCacheSize(e)}yr(e,t){let r,i,s,a,c,l,h,_=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((I=>(I>this.params.maximumSequenceNumbersToCollect?(X("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${I}`),i=this.params.maximumSequenceNumbersToCollect):i=I,a=Date.now(),this.nthSequenceNumber(e,i)))).next((I=>(r=I,c=Date.now(),this.removeTargets(e,r,t)))).next((I=>(s=I,l=Date.now(),this.removeOrphanedDocuments(e,r)))).next((I=>(h=Date.now(),mr()<=ge.DEBUG&&X("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-_}ms
	Determined least recently used ${i} in `+(c-a)+`ms
	Removed ${s} targets in `+(l-c)+`ms
	Removed ${I} documents in `+(h-l)+`ms
Total Duration: ${h-_}ms`),j.resolve({didRun:!0,sequenceNumbersCollected:i,targetsRemoved:s,documentsRemoved:I}))))}};function GI(n,e){return new Nu(n,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var xu=class{constructor(){this.changes=new Qt((e=>e.toString()),((e,t)=>e.isEqual(t))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,dt.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let r=this.changes.get(t);return r!==void 0?j.resolve(r):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var Ou=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vu=class{constructor(e,t,r,i){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=r,this.indexManager=i}getDocument(e,t){let r=null;return this.documentOverlayCache.getOverlay(e,t).next((i=>(r=i,this.remoteDocumentCache.getEntry(e,t)))).next((i=>(r!==null&&Bi(r.mutation,i,wt.empty(),be.now()),i)))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.getLocalViewOfDocuments(e,r,ye()).next((()=>r))))}getLocalViewOfDocuments(e,t,r=ye()){let i=Fn();return this.populateOverlays(e,i,t).next((()=>this.computeViews(e,t,i,r).next((s=>{let a=Vi();return s.forEach(((c,l)=>{a=a.insert(c,l.overlayedDocument)})),a}))))}getOverlayedDocuments(e,t){let r=Fn();return this.populateOverlays(e,r,t).next((()=>this.computeViews(e,t,r,ye())))}populateOverlays(e,t,r){let i=[];return r.forEach((s=>{t.has(s)||i.push(s)})),this.documentOverlayCache.getOverlays(e,i).next((s=>{s.forEach(((a,c)=>{t.set(a,c)}))}))}computeViews(e,t,r,i){let s=Jt(),a=Ui(),c=(function(){return Ui()})();return t.forEach(((l,h)=>{let _=r.get(h.key);i.has(h.key)&&(_===void 0||_.mutation instanceof Mt)?s=s.insert(h.key,h):_!==void 0?(a.set(h.key,_.mutation.getFieldMask()),Bi(_.mutation,h,_.mutation.getFieldMask(),be.now())):a.set(h.key,wt.empty())})),this.recalculateAndSaveOverlays(e,s).next((l=>(l.forEach(((h,_)=>a.set(h,_))),t.forEach(((h,_)=>c.set(h,new Ou(_,a.get(h)??null)))),c)))}recalculateAndSaveOverlays(e,t){let r=Ui(),i=new Le(((a,c)=>a-c)),s=ye();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next((a=>{for(let c of a)c.keys().forEach((l=>{let h=t.get(l);if(h===null)return;let _=r.get(l)||wt.empty();_=c.applyToLocalView(h,_),r.set(l,_);let I=(i.get(c.batchId)||ye()).add(l);i=i.insert(c.batchId,I)}))})).next((()=>{let a=[],c=i.getReverseIterator();for(;c.hasNext();){let l=c.getNext(),h=l.key,_=l.value,I=nm();_.forEach((A=>{if(!s.has(A)){let P=cm(t.get(A),r.get(A));P!==null&&I.set(A,P),s=s.add(A)}})),a.push(this.documentOverlayCache.saveOverlays(e,h,I))}return j.waitFor(a)})).next((()=>r))}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.recalculateAndSaveOverlays(e,r)))}getDocumentsMatchingQuery(e,t,r,i){return(function(a){return se.isDocumentKey(a.path)&&a.collectionGroup===null&&a.filters.length===0})(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):Yp(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,r,i):this.getDocumentsMatchingCollectionQuery(e,t,r,i)}getNextDocuments(e,t,r,i){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,r,i).next((s=>{let a=i-s.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,r.largestBatchId,i-s.size):j.resolve(Fn()),c=zi,l=s;return a.next((h=>j.forEach(h,((_,I)=>(c<I.largestBatchId&&(c=I.largestBatchId),s.get(_)?j.resolve():this.remoteDocumentCache.getEntry(e,_).next((A=>{l=l.insert(_,A)}))))).next((()=>this.populateOverlays(e,h,s))).next((()=>this.computeViews(e,l,h,ye()))).next((_=>({batchId:c,changes:tm(_)})))))}))}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new se(t)).next((r=>{let i=Vi();return r.isFoundDocument()&&(i=i.insert(r.key,r)),i}))}getDocumentsMatchingCollectionGroupQuery(e,t,r,i){let s=t.collectionGroup,a=Vi();return this.indexManager.getCollectionParents(e,s).next((c=>j.forEach(c,(l=>{let h=(function(I,A){return new zn(A,null,I.explicitOrderBy.slice(),I.filters.slice(),I.limit,I.limitType,I.startAt,I.endAt)})(t,l.child(s));return this.getDocumentsMatchingCollectionQuery(e,h,r,i).next((_=>{_.forEach(((I,A)=>{a=a.insert(I,A)}))}))})).next((()=>a))))}getDocumentsMatchingCollectionQuery(e,t,r,i){let s;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,r.largestBatchId).next((a=>(s=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,s,i)))).next((a=>{s.forEach(((l,h)=>{let _=h.getKey();a.get(_)===null&&(a=a.insert(_,dt.newInvalidDocument(_)))}));let c=Vi();return a.forEach(((l,h)=>{let _=s.get(l);_!==void 0&&Bi(_.mutation,h,wt.empty(),be.now()),ea(t,h)&&(c=c.insert(l,h))})),c}))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Lu=class{constructor(e){this.serializer=e,this.Lr=new Map,this.kr=new Map}getBundleMetadata(e,t){return j.resolve(this.Lr.get(t))}saveBundleMetadata(e,t){return this.Lr.set(t.id,(function(i){return{id:i.id,version:i.version,createTime:ht(i.createTime)}})(t)),j.resolve()}getNamedQuery(e,t){return j.resolve(this.kr.get(t))}saveNamedQuery(e,t){return this.kr.set(t.name,(function(i){return{name:i.name,query:jI(i.bundledQuery),readTime:ht(i.readTime)}})(t)),j.resolve()}};/**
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
 */var Mu=class{constructor(){this.overlays=new Le(se.comparator),this.qr=new Map}getOverlay(e,t){return j.resolve(this.overlays.get(t))}getOverlays(e,t){let r=Fn();return j.forEach(t,(i=>this.getOverlay(e,i).next((s=>{s!==null&&r.set(i,s)})))).next((()=>r))}saveOverlays(e,t,r){return r.forEach(((i,s)=>{this.St(e,t,s)})),j.resolve()}removeOverlaysForBatchId(e,t,r){let i=this.qr.get(r);return i!==void 0&&(i.forEach((s=>this.overlays=this.overlays.remove(s))),this.qr.delete(r)),j.resolve()}getOverlaysForCollection(e,t,r){let i=Fn(),s=t.length+1,a=new se(t.child("")),c=this.overlays.getIteratorFrom(a);for(;c.hasNext();){let l=c.getNext().value,h=l.getKey();if(!t.isPrefixOf(h.path))break;h.path.length===s&&l.largestBatchId>r&&i.set(l.getKey(),l)}return j.resolve(i)}getOverlaysForCollectionGroup(e,t,r,i){let s=new Le(((h,_)=>h-_)),a=this.overlays.getIterator();for(;a.hasNext();){let h=a.getNext().value;if(h.getKey().getCollectionGroup()===t&&h.largestBatchId>r){let _=s.get(h.largestBatchId);_===null&&(_=Fn(),s=s.insert(h.largestBatchId,_)),_.set(h.getKey(),h)}}let c=Fn(),l=s.getIterator();for(;l.hasNext()&&(l.getNext().value.forEach(((h,_)=>c.set(h,_))),!(c.size()>=i)););return j.resolve(c)}St(e,t,r){let i=this.overlays.get(r.key);if(i!==null){let a=this.qr.get(i.largestBatchId).delete(r.key);this.qr.set(i.largestBatchId,a)}this.overlays=this.overlays.insert(r.key,new wu(t,r));let s=this.qr.get(t);s===void 0&&(s=ye(),this.qr.set(t,s)),this.qr.set(t,s.add(r.key))}};/**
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
 */var Fu=class{constructor(){this.sessionToken=et.EMPTY_BYTE_STRING}getSessionToken(e){return j.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,j.resolve()}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yi=class{constructor(){this.Qr=new Je(qe.$r),this.Ur=new Je(qe.Kr)}isEmpty(){return this.Qr.isEmpty()}addReference(e,t){let r=new qe(e,t);this.Qr=this.Qr.add(r),this.Ur=this.Ur.add(r)}Wr(e,t){e.forEach((r=>this.addReference(r,t)))}removeReference(e,t){this.Gr(new qe(e,t))}zr(e,t){e.forEach((r=>this.removeReference(r,t)))}jr(e){let t=new se(new Ce([])),r=new qe(t,e),i=new qe(t,e+1),s=[];return this.Ur.forEachInRange([r,i],(a=>{this.Gr(a),s.push(a.key)})),s}Jr(){this.Qr.forEach((e=>this.Gr(e)))}Gr(e){this.Qr=this.Qr.delete(e),this.Ur=this.Ur.delete(e)}Hr(e){let t=new se(new Ce([])),r=new qe(t,e),i=new qe(t,e+1),s=ye();return this.Ur.forEachInRange([r,i],(a=>{s=s.add(a.key)})),s}containsKey(e){let t=new qe(e,0),r=this.Qr.firstAfterOrEqual(t);return r!==null&&e.isEqual(r.key)}},qe=class{constructor(e,t){this.key=e,this.Yr=t}static $r(e,t){return se.comparator(e.key,t.key)||_e(e.Yr,t.Yr)}static Kr(e,t){return _e(e.Yr,t.Yr)||se.comparator(e.key,t.key)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Uu=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.tr=1,this.Zr=new Je(qe.$r)}checkEmpty(e){return j.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,r,i){let s=this.tr;this.tr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let a=new _u(s,t,r,i);this.mutationQueue.push(a);for(let c of i)this.Zr=this.Zr.add(new qe(c.key,s)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return j.resolve(a)}lookupMutationBatch(e,t){return j.resolve(this.Xr(t))}getNextMutationBatchAfterBatchId(e,t){let r=t+1,i=this.ei(r),s=i<0?0:i;return j.resolve(this.mutationQueue.length>s?this.mutationQueue[s]:null)}getHighestUnacknowledgedBatchId(){return j.resolve(this.mutationQueue.length===0?xl:this.tr-1)}getAllMutationBatches(e){return j.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let r=new qe(t,0),i=new qe(t,Number.POSITIVE_INFINITY),s=[];return this.Zr.forEachInRange([r,i],(a=>{let c=this.Xr(a.Yr);s.push(c)})),j.resolve(s)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new Je(_e);return t.forEach((i=>{let s=new qe(i,0),a=new qe(i,Number.POSITIVE_INFINITY);this.Zr.forEachInRange([s,a],(c=>{r=r.add(c.Yr)}))})),j.resolve(this.ti(r))}getAllMutationBatchesAffectingQuery(e,t){let r=t.path,i=r.length+1,s=r;se.isDocumentKey(s)||(s=s.child(""));let a=new qe(new se(s),0),c=new Je(_e);return this.Zr.forEachWhile((l=>{let h=l.key.path;return!!r.isPrefixOf(h)&&(h.length===i&&(c=c.add(l.Yr)),!0)}),a),j.resolve(this.ti(c))}ti(e){let t=[];return e.forEach((r=>{let i=this.Xr(r);i!==null&&t.push(i)})),t}removeMutationBatch(e,t){ve(this.ni(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.Zr;return j.forEach(t.mutations,(i=>{let s=new qe(i.key,t.batchId);return r=r.delete(s),this.referenceDelegate.markPotentiallyOrphaned(e,i.key)})).next((()=>{this.Zr=r}))}ir(e){}containsKey(e,t){let r=new qe(t,0),i=this.Zr.firstAfterOrEqual(r);return j.resolve(t.isEqual(i&&i.key))}performConsistencyCheck(e){return this.mutationQueue.length,j.resolve()}ni(e,t){return this.ei(e)}ei(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Xr(e){let t=this.ei(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Bu=class{constructor(e){this.ri=e,this.docs=(function(){return new Le(se.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let r=t.key,i=this.docs.get(r),s=i?i.size:0,a=this.ri(t);return this.docs=this.docs.insert(r,{document:t.mutableCopy(),size:a}),this.size+=a-s,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let r=this.docs.get(t);return j.resolve(r?r.document.mutableCopy():dt.newInvalidDocument(t))}getEntries(e,t){let r=Jt();return t.forEach((i=>{let s=this.docs.get(i);r=r.insert(i,s?s.document.mutableCopy():dt.newInvalidDocument(i))})),j.resolve(r)}getDocumentsMatchingQuery(e,t,r,i){let s=Jt(),a=t.path,c=new se(a.child("__id-9223372036854775808__")),l=this.docs.getIteratorFrom(c);for(;l.hasNext();){let{key:h,value:{document:_}}=l.getNext();if(!a.isPrefixOf(h.path))break;h.path.length>a.length+1||zw(jw(_),r)<=0||(i.has(_.key)||ea(t,_))&&(s=s.insert(_.key,_.mutableCopy()))}return j.resolve(s)}getAllFromCollectionGroup(e,t,r,i){ie(9500)}ii(e,t){return j.forEach(this.docs,(r=>t(r)))}newChangeBuffer(e){return new qu(this)}getSize(e){return j.resolve(this.size)}},qu=class extends xu{constructor(e){super(),this.Nr=e}applyChanges(e){let t=[];return this.changes.forEach(((r,i)=>{i.isValidDocument()?t.push(this.Nr.addEntry(e,i)):this.Nr.removeEntry(r)})),j.waitFor(t)}getFromCache(e,t){return this.Nr.getEntry(e,t)}getAllFromCache(e,t){return this.Nr.getEntries(e,t)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ju=class{constructor(e){this.persistence=e,this.si=new Qt((t=>Fl(t)),Ul),this.lastRemoteSnapshotVersion=ue.min(),this.highestTargetId=0,this.oi=0,this._i=new Yi,this.targetCount=0,this.ai=Ji.ur()}forEachTarget(e,t){return this.si.forEach(((r,i)=>t(i))),j.resolve()}getLastRemoteSnapshotVersion(e){return j.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return j.resolve(this.oi)}allocateTargetId(e){return this.highestTargetId=this.ai.next(),j.resolve(this.highestTargetId)}setTargetsMetadata(e,t,r){return r&&(this.lastRemoteSnapshotVersion=r),t>this.oi&&(this.oi=t),j.resolve()}Pr(e){this.si.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this.ai=new Ji(t),this.highestTargetId=t),e.sequenceNumber>this.oi&&(this.oi=e.sequenceNumber)}addTargetData(e,t){return this.Pr(t),this.targetCount+=1,j.resolve()}updateTargetData(e,t){return this.Pr(t),j.resolve()}removeTargetData(e,t){return this.si.delete(t.target),this._i.jr(t.targetId),this.targetCount-=1,j.resolve()}removeTargets(e,t,r){let i=0,s=[];return this.si.forEach(((a,c)=>{c.sequenceNumber<=t&&r.get(c.targetId)===null&&(this.si.delete(a),s.push(this.removeMatchingKeysForTargetId(e,c.targetId)),i++)})),j.waitFor(s).next((()=>i))}getTargetCount(e){return j.resolve(this.targetCount)}getTargetData(e,t){let r=this.si.get(t)||null;return j.resolve(r)}addMatchingKeys(e,t,r){return this._i.Wr(t,r),j.resolve()}removeMatchingKeys(e,t,r){this._i.zr(t,r);let i=this.persistence.referenceDelegate,s=[];return i&&t.forEach((a=>{s.push(i.markPotentiallyOrphaned(e,a))})),j.waitFor(s)}removeMatchingKeysForTargetId(e,t){return this._i.jr(t),j.resolve()}getMatchingKeysForTargetId(e,t){let r=this._i.Hr(t);return j.resolve(r)}containsKey(e,t){return j.resolve(this._i.containsKey(t))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var No=class{constructor(e,t){this.ui={},this.overlays={},this.ci=new Ar(0),this.li=!1,this.li=!0,this.hi=new Fu,this.referenceDelegate=e(this),this.Pi=new ju(this),this.indexManager=new Pu,this.remoteDocumentCache=(function(i){return new Bu(i)})((r=>this.referenceDelegate.Ti(r))),this.serializer=new Ru(t),this.Ii=new Lu(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.li=!1,Promise.resolve()}get started(){return this.li}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new Mu,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let r=this.ui[e.toKey()];return r||(r=new Uu(t,this.referenceDelegate),this.ui[e.toKey()]=r),r}getGlobalsCache(){return this.hi}getTargetCache(){return this.Pi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ii}runTransaction(e,t,r){X("MemoryPersistence","Starting transaction:",e);let i=new zu(this.ci.next());return this.referenceDelegate.Ei(),r(i).next((s=>this.referenceDelegate.di(i).next((()=>s)))).toPromise().then((s=>(i.raiseOnCommittedEvent(),s)))}Ai(e,t){return j.or(Object.values(this.ui).map((r=>()=>r.containsKey(e,t))))}},zu=class extends Zc{constructor(e){super(),this.currentSequenceNumber=e}},Gu=class n{constructor(e){this.persistence=e,this.Ri=new Yi,this.Vi=null}static mi(e){return new n(e)}get fi(){if(this.Vi)return this.Vi;throw ie(60996)}addReference(e,t,r){return this.Ri.addReference(r,t),this.fi.delete(r.toString()),j.resolve()}removeReference(e,t,r){return this.Ri.removeReference(r,t),this.fi.add(r.toString()),j.resolve()}markPotentiallyOrphaned(e,t){return this.fi.add(t.toString()),j.resolve()}removeTarget(e,t){this.Ri.jr(t.targetId).forEach((i=>this.fi.add(i.toString())));let r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,t.targetId).next((i=>{i.forEach((s=>this.fi.add(s.toString())))})).next((()=>r.removeTargetData(e,t)))}Ei(){this.Vi=new Set}di(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return j.forEach(this.fi,(r=>{let i=se.fromPath(r);return this.gi(e,i).next((s=>{s||t.removeEntry(i,ue.min())}))})).next((()=>(this.Vi=null,t.apply(e))))}updateLimboDocument(e,t){return this.gi(e,t).next((r=>{r?this.fi.delete(t.toString()):this.fi.add(t.toString())}))}Ti(e){return 0}gi(e,t){return j.or([()=>j.resolve(this.Ri.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ai(e,t)])}},xo=class n{constructor(e,t){this.persistence=e,this.pi=new Qt((r=>Ww(r.path)),((r,i)=>r.isEqual(i))),this.garbageCollector=GI(this,t)}static mi(e,t){return new n(e,t)}Ei(){}di(e){return j.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}gr(e){let t=this.wr(e);return this.persistence.getTargetCache().getTargetCount(e).next((r=>t.next((i=>r+i))))}wr(e){let t=0;return this.pr(e,(r=>{t++})).next((()=>t))}pr(e,t){return j.forEach(this.pi,((r,i)=>this.br(e,r,i).next((s=>s?j.resolve():t(i)))))}removeTargets(e,t,r){return this.persistence.getTargetCache().removeTargets(e,t,r)}removeOrphanedDocuments(e,t){let r=0,i=this.persistence.getRemoteDocumentCache(),s=i.newChangeBuffer();return i.ii(e,(a=>this.br(e,a,t).next((c=>{c||(r++,s.removeEntry(a,ue.min()))})))).next((()=>s.apply(e))).next((()=>r))}markPotentiallyOrphaned(e,t){return this.pi.set(t,e.currentSequenceNumber),j.resolve()}removeTarget(e,t){let r=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,t,r){return this.pi.set(r,e.currentSequenceNumber),j.resolve()}removeReference(e,t,r){return this.pi.set(r,e.currentSequenceNumber),j.resolve()}updateLimboDocument(e,t){return this.pi.set(t,e.currentSequenceNumber),j.resolve()}Ti(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=fo(e.data.value)),t}br(e,t,r){return j.or([()=>this.persistence.Ai(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{let i=this.pi.get(t);return j.resolve(i!==void 0&&i>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var $u=class n{constructor(e,t,r,i){this.targetId=e,this.fromCache=t,this.Es=r,this.ds=i}static As(e,t){let r=ye(),i=ye();for(let s of t.docChanges)switch(s.type){case 0:r=r.add(s.doc.key);break;case 1:i=i.add(s.doc.key)}return new n(e,t.fromCache,r,i)}};/**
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
 */var Ku=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};/**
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
 */var Wu=class{constructor(){this.Rs=!1,this.Vs=!1,this.fs=100,this.gs=(function(){return Td()?8:$w(Xe())>0?6:4})()}initialize(e,t){this.ps=e,this.indexManager=t,this.Rs=!0}getDocumentsMatchingQuery(e,t,r,i){let s={result:null};return this.ys(e,t).next((a=>{s.result=a})).next((()=>{if(!s.result)return this.ws(e,t,i,r).next((a=>{s.result=a}))})).next((()=>{if(s.result)return;let a=new Ku;return this.Ss(e,t,a).next((c=>{if(s.result=c,this.Vs)return this.bs(e,t,a,c.size)}))})).next((()=>s.result))}bs(e,t,r,i){return r.documentReadCount<this.fs?(mr()<=ge.DEBUG&&X("QueryEngine","SDK will not create cache indexes for query:",gr(t),"since it only creates cache indexes for collection contains","more than or equal to",this.fs,"documents"),j.resolve()):(mr()<=ge.DEBUG&&X("QueryEngine","Query:",gr(t),"scans",r.documentReadCount,"local documents and returns",i,"documents as results."),r.documentReadCount>this.gs*i?(mr()<=ge.DEBUG&&X("QueryEngine","The SDK decides to create cache indexes for query:",gr(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Vt(t))):j.resolve())}ys(e,t){if(Kf(t))return j.resolve(null);let r=Vt(t);return this.indexManager.getIndexType(e,r).next((i=>i===0?null:(t.limit!==null&&i===1&&(t=pu(t,null,"F"),r=Vt(t)),this.indexManager.getDocumentsMatchingTarget(e,r).next((s=>{let a=ye(...s);return this.ps.getDocuments(e,a).next((c=>this.indexManager.getMinOffset(e,r).next((l=>{let h=this.Ds(t,c);return this.Cs(t,h,a,l.readTime)?this.ys(e,pu(t,null,"F")):this.vs(e,h,t,l)}))))})))))}ws(e,t,r,i){return Kf(t)||i.isEqual(ue.min())?j.resolve(null):this.ps.getDocuments(e,r).next((s=>{let a=this.Ds(t,s);return this.Cs(t,a,r,i)?j.resolve(null):(mr()<=ge.DEBUG&&X("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),gr(t)),this.vs(e,a,t,qw(i,zi)).next((c=>c)))}))}Ds(e,t){let r=new Je(Zp(e));return t.forEach(((i,s)=>{ea(e,s)&&(r=r.add(s))})),r}Cs(e,t,r,i){if(e.limit===null)return!1;if(r.size!==t.size)return!0;let s=e.limitType==="F"?t.last():t.first();return!!s&&(s.hasPendingWrites||s.version.compareTo(i)>0)}Ss(e,t,r){return mr()<=ge.DEBUG&&X("QueryEngine","Using full collection scan to execute query:",gr(t)),this.ps.getDocumentsMatchingQuery(e,t,jn.min(),r)}vs(e,t,r,i){return this.ps.getDocumentsMatchingQuery(e,r,i).next((s=>(t.forEach((a=>{s=s.insert(a.key,a)})),s)))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jl="LocalStore",$I=3e8,Hu=class{constructor(e,t,r,i){this.persistence=e,this.Fs=t,this.serializer=i,this.Ms=new Le(_e),this.xs=new Qt((s=>Fl(s)),Ul),this.Os=new Map,this.Ns=e.getRemoteDocumentCache(),this.Pi=e.getTargetCache(),this.Ii=e.getBundleCache(),this.Bs(r)}Bs(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new Vu(this.Ns,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Ns.setIndexManager(this.indexManager),this.Fs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(t=>e.collect(t,this.Ms)))}};function KI(n,e,t,r){return new Hu(n,e,t,r)}async function vm(n,e){let t=le(n);return await t.persistence.runTransaction("Handle user change","readonly",(r=>{let i;return t.mutationQueue.getAllMutationBatches(r).next((s=>(i=s,t.Bs(e),t.mutationQueue.getAllMutationBatches(r)))).next((s=>{let a=[],c=[],l=ye();for(let h of i){a.push(h.batchId);for(let _ of h.mutations)l=l.add(_.key)}for(let h of s){c.push(h.batchId);for(let _ of h.mutations)l=l.add(_.key)}return t.localDocuments.getDocuments(r,l).next((h=>({Ls:h,removedBatchIds:a,addedBatchIds:c})))}))}))}function WI(n,e){let t=le(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",(r=>{let i=e.batch.keys(),s=t.Ns.newChangeBuffer({trackRemovals:!0});return(function(c,l,h,_){let I=h.batch,A=I.keys(),P=j.resolve();return A.forEach((R=>{P=P.next((()=>_.getEntry(l,R))).next((B=>{let M=h.docVersions.get(R);ve(M!==null,48541),B.version.compareTo(M)<0&&(I.applyToRemoteDocument(B,h),B.isValidDocument()&&(B.setReadTime(h.commitVersion),_.addEntry(B)))}))})),P.next((()=>c.mutationQueue.removeMutationBatch(l,I)))})(t,r,e,s).next((()=>s.apply(r))).next((()=>t.mutationQueue.performConsistencyCheck(r))).next((()=>t.documentOverlayCache.removeOverlaysForBatchId(r,i,e.batch.batchId))).next((()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,(function(c){let l=ye();for(let h=0;h<c.mutationResults.length;++h)c.mutationResults[h].transformResults.length>0&&(l=l.add(c.batch.mutations[h].key));return l})(e)))).next((()=>t.localDocuments.getDocuments(r,i)))}))}function Em(n){let e=le(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(t=>e.Pi.getLastRemoteSnapshotVersion(t)))}function HI(n,e){let t=le(n),r=e.snapshotVersion,i=t.Ms;return t.persistence.runTransaction("Apply remote event","readwrite-primary",(s=>{let a=t.Ns.newChangeBuffer({trackRemovals:!0});i=t.Ms;let c=[];e.targetChanges.forEach(((_,I)=>{let A=i.get(I);if(!A)return;c.push(t.Pi.removeMatchingKeys(s,_.removedDocuments,I).next((()=>t.Pi.addMatchingKeys(s,_.addedDocuments,I))));let P=A.withSequenceNumber(s.currentSequenceNumber);e.targetMismatches.get(I)!==null?P=P.withResumeToken(et.EMPTY_BYTE_STRING,ue.min()).withLastLimboFreeSnapshotVersion(ue.min()):_.resumeToken.approximateByteSize()>0&&(P=P.withResumeToken(_.resumeToken,r)),i=i.insert(I,P),(function(B,M,q){return B.resumeToken.approximateByteSize()===0||M.snapshotVersion.toMicroseconds()-B.snapshotVersion.toMicroseconds()>=$I?!0:q.addedDocuments.size+q.modifiedDocuments.size+q.removedDocuments.size>0})(A,P,_)&&c.push(t.Pi.updateTargetData(s,P))}));let l=Jt(),h=ye();if(e.documentUpdates.forEach((_=>{e.resolvedLimboDocuments.has(_)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(s,_))})),c.push(QI(s,a,e.documentUpdates).next((_=>{l=_.ks,h=_.qs}))),!r.isEqual(ue.min())){let _=t.Pi.getLastRemoteSnapshotVersion(s).next((I=>t.Pi.setTargetsMetadata(s,s.currentSequenceNumber,r)));c.push(_)}return j.waitFor(c).next((()=>a.apply(s))).next((()=>t.localDocuments.getLocalViewOfDocuments(s,l,h))).next((()=>l))})).then((s=>(t.Ms=i,s)))}function QI(n,e,t){let r=ye(),i=ye();return t.forEach((s=>r=r.add(s))),e.getEntries(n,r).next((s=>{let a=Jt();return t.forEach(((c,l)=>{let h=s.get(c);l.isFoundDocument()!==h.isFoundDocument()&&(i=i.add(c)),l.isNoDocument()&&l.version.isEqual(ue.min())?(e.removeEntry(c,l.readTime),a=a.insert(c,l)):!h.isValidDocument()||l.version.compareTo(h.version)>0||l.version.compareTo(h.version)===0&&h.hasPendingWrites?(e.addEntry(l),a=a.insert(c,l)):X(jl,"Ignoring outdated watch update for ",c,". Current version:",h.version," Watch version:",l.version)})),{ks:a,qs:i}}))}function JI(n,e){let t=le(n);return t.persistence.runTransaction("Get next mutation batch","readonly",(r=>(e===void 0&&(e=xl),t.mutationQueue.getNextMutationBatchAfterBatchId(r,e))))}function YI(n,e){let t=le(n);return t.persistence.runTransaction("Allocate target","readwrite",(r=>{let i;return t.Pi.getTargetData(r,e).next((s=>s?(i=s,j.resolve(i)):t.Pi.allocateTargetId(r).next((a=>(i=new Qi(e,a,"TargetPurposeListen",r.currentSequenceNumber),t.Pi.addTargetData(r,i).next((()=>i)))))))})).then((r=>{let i=t.Ms.get(r.targetId);return(i===null||r.snapshotVersion.compareTo(i.snapshotVersion)>0)&&(t.Ms=t.Ms.insert(r.targetId,r),t.xs.set(e,r.targetId)),r}))}async function Qu(n,e,t){let r=le(n),i=r.Ms.get(e),s=t?"readwrite":"readwrite-primary";try{t||await r.persistence.runTransaction("Release target",s,(a=>r.persistence.referenceDelegate.removeTarget(a,i)))}catch(a){if(!jr(a))throw a;X(jl,`Failed to update sequence numbers for target ${e}: ${a}`)}r.Ms=r.Ms.remove(e),r.xs.delete(i.target)}function ip(n,e,t){let r=le(n),i=ue.min(),s=ye();return r.persistence.runTransaction("Execute query","readwrite",(a=>(function(l,h,_){let I=le(l),A=I.xs.get(_);return A!==void 0?j.resolve(I.Ms.get(A)):I.Pi.getTargetData(h,_)})(r,a,Vt(e)).next((c=>{if(c)return i=c.lastLimboFreeSnapshotVersion,r.Pi.getMatchingKeysForTargetId(a,c.targetId).next((l=>{s=l}))})).next((()=>r.Fs.getDocumentsMatchingQuery(a,e,t?i:ue.min(),t?s:ye()))).next((c=>(XI(r,lI(e),c),{documents:c,Qs:s})))))}function XI(n,e,t){let r=n.Os.get(e)||ue.min();t.forEach(((i,s)=>{s.readTime.compareTo(r)>0&&(r=s.readTime)})),n.Os.set(e,r)}/**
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
 */var Oo=class{constructor(){this.activeTargetIds=gI()}zs(e){this.activeTargetIds=this.activeTargetIds.add(e)}js(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Gs(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}};var Ju=class{constructor(){this.Mo=new Oo,this.xo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,r){}addLocalQueryTarget(e,t=!0){return t&&this.Mo.zs(e),this.xo[e]||"not-current"}updateQueryState(e,t,r){this.xo[e]=t}removeLocalQueryTarget(e){this.Mo.js(e)}isLocalQueryTarget(e){return this.Mo.activeTargetIds.has(e)}clearQueryState(e){delete this.xo[e]}getAllActiveQueryTargets(){return this.Mo.activeTargetIds}isActiveQueryTarget(e){return this.Mo.activeTargetIds.has(e)}start(){return this.Mo=new Oo,Promise.resolve()}handleUserChange(e,t,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};/**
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
 */var Yu=class{Oo(e){}shutdown(){}};/**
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
 */var sp="ConnectivityMonitor",Vo=class{constructor(){this.No=()=>this.Bo(),this.Lo=()=>this.ko(),this.qo=[],this.Qo()}Oo(e){this.qo.push(e)}shutdown(){window.removeEventListener("online",this.No),window.removeEventListener("offline",this.Lo)}Qo(){window.addEventListener("online",this.No),window.addEventListener("offline",this.Lo)}Bo(){X(sp,"Network connectivity changed: AVAILABLE");for(let e of this.qo)e(0)}ko(){X(sp,"Network connectivity changed: UNAVAILABLE");for(let e of this.qo)e(1)}static v(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};/**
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
 */var ho=null;function Xu(){return ho===null?ho=(function(){return 268435456+Math.round(2147483648*Math.random())})():ho++,"0x"+ho.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jc="RestConnection",ZI={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"},Zu=class{get $o(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.Uo=t+"://"+e.host,this.Ko=`projects/${r}/databases/${i}`,this.Wo=this.databaseId.database===vo?`project_id=${r}`:`project_id=${r}&database_id=${i}`}Go(e,t,r,i,s){let a=Xu(),c=this.zo(e,t.toUriEncodedString());X(jc,`Sending RPC '${e}' ${a}:`,c,r);let l={"google-cloud-resource-prefix":this.Ko,"x-goog-request-params":this.Wo};this.jo(l,i,s);let{host:h}=new URL(c),_=Pn(h);return this.Jo(e,c,l,r,_).then((I=>(X(jc,`Received RPC '${e}' ${a}: `,I),I)),(I=>{throw Er(jc,`RPC '${e}' ${a} failed with error: `,I,"url: ",c,"request:",r),I}))}Ho(e,t,r,i,s,a){return this.Go(e,t,r,i,s)}jo(e,t,r){e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+Br})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach(((i,s)=>e[s]=i)),r&&r.headers.forEach(((i,s)=>e[s]=i))}zo(e,t){let r=ZI[e];return`${this.Uo}/v1/${t}:${r}`}terminate(){}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var el=class{constructor(e){this.Yo=e.Yo,this.Zo=e.Zo}Xo(e){this.e_=e}t_(e){this.n_=e}r_(e){this.i_=e}onMessage(e){this.s_=e}close(){this.Zo()}send(e){this.Yo(e)}o_(){this.e_()}__(){this.n_()}a_(e){this.i_(e)}u_(e){this.s_(e)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ze="WebChannelConnection",tl=class extends Zu{constructor(e){super(e),this.c_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}Jo(e,t,r,i,s){let a=Xu();return new Promise(((c,l)=>{let h=new Lc;h.setWithCredentials(!0),h.listenOnce(Mc.COMPLETE,(()=>{try{switch(h.getLastErrorCode()){case Oi.NO_ERROR:let I=h.getResponseJson();X(Ze,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(I)),c(I);break;case Oi.TIMEOUT:X(Ze,`RPC '${e}' ${a} timed out`),l(new H(F.DEADLINE_EXCEEDED,"Request time out"));break;case Oi.HTTP_ERROR:let A=h.getStatus();if(X(Ze,`RPC '${e}' ${a} failed with status:`,A,"response text:",h.getResponseText()),A>0){let P=h.getResponseJson();Array.isArray(P)&&(P=P[0]);let R=P?.error;if(R&&R.status&&R.message){let B=(function(q){let O=q.toLowerCase().replace(/_/g,"-");return Object.values(F).indexOf(O)>=0?O:F.UNKNOWN})(R.status);l(new H(B,R.message))}else l(new H(F.UNKNOWN,"Server responded with status "+h.getStatus()))}else l(new H(F.UNAVAILABLE,"Connection failed."));break;default:ie(9055,{l_:e,streamId:a,h_:h.getLastErrorCode(),P_:h.getLastError()})}}finally{X(Ze,`RPC '${e}' ${a} completed.`)}}));let _=JSON.stringify(i);X(Ze,`RPC '${e}' ${a} sending request:`,i),h.send(t,"POST",_,r,15)}))}T_(e,t,r){let i=Xu(),s=[this.Uo,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=Bc(),c=Uc(),l={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},h=this.longPollingOptions.timeoutSeconds;h!==void 0&&(l.longPollingTimeout=Math.round(1e3*h)),this.useFetchStreams&&(l.useFetchStreams=!0),this.jo(l.initMessageHeaders,t,r),l.encodeInitMessageHeaders=!0;let _=s.join("");X(Ze,`Creating RPC '${e}' stream ${i}: ${_}`,l);let I=a.createWebChannel(_,l);this.I_(I);let A=!1,P=!1,R=new el({Yo:M=>{P?X(Ze,`Not sending because RPC '${e}' stream ${i} is closed:`,M):(A||(X(Ze,`Opening RPC '${e}' stream ${i} transport.`),I.open(),A=!0),X(Ze,`RPC '${e}' stream ${i} sending:`,M),I.send(M))},Zo:()=>I.close()}),B=(M,q,O)=>{M.listen(q,(U=>{try{O(U)}catch(L){setTimeout((()=>{throw L}),0)}}))};return B(I,pr.EventType.OPEN,(()=>{P||(X(Ze,`RPC '${e}' stream ${i} transport opened.`),R.o_())})),B(I,pr.EventType.CLOSE,(()=>{P||(P=!0,X(Ze,`RPC '${e}' stream ${i} transport closed`),R.a_(),this.E_(I))})),B(I,pr.EventType.ERROR,(M=>{P||(P=!0,Er(Ze,`RPC '${e}' stream ${i} transport errored. Name:`,M.name,"Message:",M.message),R.a_(new H(F.UNAVAILABLE,"The operation could not be completed")))})),B(I,pr.EventType.MESSAGE,(M=>{if(!P){let q=M.data[0];ve(!!q,16349);let O=q,U=O?.error||O[0]?.error;if(U){X(Ze,`RPC '${e}' stream ${i} received error:`,U);let L=U.status,N=(function(d){let f=Be[d];if(f!==void 0)return hm(f)})(L),v=U.message;N===void 0&&(N=F.INTERNAL,v="Unknown error status: "+L+" with message "+U.message),P=!0,R.a_(new H(N,v)),I.close()}else X(Ze,`RPC '${e}' stream ${i} received:`,q),R.u_(q)}})),B(c,Fc.STAT_EVENT,(M=>{M.stat===co.PROXY?X(Ze,`RPC '${e}' stream ${i} detected buffering proxy`):M.stat===co.NOPROXY&&X(Ze,`RPC '${e}' stream ${i} detected no buffering proxy`)})),setTimeout((()=>{R.__()}),0),R}terminate(){this.c_.forEach((e=>e.close())),this.c_=[]}I_(e){this.c_.push(e)}E_(e){this.c_=this.c_.filter((t=>t===e))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */function zc(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ta(n){return new Tu(n,!0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xi=class{constructor(e,t,r=1e3,i=1.5,s=6e4){this.Mi=e,this.timerId=t,this.d_=r,this.A_=i,this.R_=s,this.V_=0,this.m_=null,this.f_=Date.now(),this.reset()}reset(){this.V_=0}g_(){this.V_=this.R_}p_(e){this.cancel();let t=Math.floor(this.V_+this.y_()),r=Math.max(0,Date.now()-this.f_),i=Math.max(0,t-r);i>0&&X("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.V_} ms, delay with jitter: ${t} ms, last attempt: ${r} ms ago)`),this.m_=this.Mi.enqueueAfterDelay(this.timerId,i,(()=>(this.f_=Date.now(),e()))),this.V_*=this.A_,this.V_<this.d_&&(this.V_=this.d_),this.V_>this.R_&&(this.V_=this.R_)}w_(){this.m_!==null&&(this.m_.skipDelay(),this.m_=null)}cancel(){this.m_!==null&&(this.m_.cancel(),this.m_=null)}y_(){return(Math.random()-.5)*this.V_}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var op="PersistentStream",Lo=class{constructor(e,t,r,i,s,a,c,l){this.Mi=e,this.S_=r,this.b_=i,this.connection=s,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=c,this.listener=l,this.state=0,this.D_=0,this.C_=null,this.v_=null,this.stream=null,this.F_=0,this.M_=new Xi(e,t)}x_(){return this.state===1||this.state===5||this.O_()}O_(){return this.state===2||this.state===3}start(){this.F_=0,this.state!==4?this.auth():this.N_()}async stop(){this.x_()&&await this.close(0)}B_(){this.state=0,this.M_.reset()}L_(){this.O_()&&this.C_===null&&(this.C_=this.Mi.enqueueAfterDelay(this.S_,6e4,(()=>this.k_())))}q_(e){this.Q_(),this.stream.send(e)}async k_(){if(this.O_())return this.close(0)}Q_(){this.C_&&(this.C_.cancel(),this.C_=null)}U_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.Q_(),this.U_(),this.M_.cancel(),this.D_++,e!==4?this.M_.reset():t&&t.code===F.RESOURCE_EXHAUSTED?(Kt(t.toString()),Kt("Using maximum backoff delay to prevent overloading the backend."),this.M_.g_()):t&&t.code===F.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.K_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.r_(t)}K_(){}auth(){this.state=1;let e=this.W_(this.D_),t=this.D_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([r,i])=>{this.D_===t&&this.G_(r,i)}),(r=>{e((()=>{let i=new H(F.UNKNOWN,"Fetching auth token failed: "+r.message);return this.z_(i)}))}))}G_(e,t){let r=this.W_(this.D_);this.stream=this.j_(e,t),this.stream.Xo((()=>{r((()=>this.listener.Xo()))})),this.stream.t_((()=>{r((()=>(this.state=2,this.v_=this.Mi.enqueueAfterDelay(this.b_,1e4,(()=>(this.O_()&&(this.state=3),Promise.resolve()))),this.listener.t_())))})),this.stream.r_((i=>{r((()=>this.z_(i)))})),this.stream.onMessage((i=>{r((()=>++this.F_==1?this.J_(i):this.onNext(i)))}))}N_(){this.state=5,this.M_.p_((async()=>{this.state=0,this.start()}))}z_(e){return X(op,`close with error: ${e}`),this.stream=null,this.close(4,e)}W_(e){return t=>{this.Mi.enqueueAndForget((()=>this.D_===e?t():(X(op,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}},nl=class extends Lo{constructor(e,t,r,i,s,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,r,i,a),this.serializer=s}j_(e,t){return this.connection.T_("Listen",e,t)}J_(e){return this.onNext(e)}onNext(e){this.M_.reset();let t=NI(this.serializer,e),r=(function(s){if(!("targetChange"in s))return ue.min();let a=s.targetChange;return a.targetIds&&a.targetIds.length?ue.min():a.readTime?ht(a.readTime):ue.min()})(e);return this.listener.H_(t,r)}Y_(e){let t={};t.database=Su(this.serializer),t.addTarget=(function(s,a){let c,l=a.target;if(c=du(l)?{documents:OI(s,l)}:{query:VI(s,l).ft},c.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){c.resumeToken=dm(s,a.resumeToken);let h=Au(s,a.expectedCount);h!==null&&(c.expectedCount=h)}else if(a.snapshotVersion.compareTo(ue.min())>0){c.readTime=Co(s,a.snapshotVersion.toTimestamp());let h=Au(s,a.expectedCount);h!==null&&(c.expectedCount=h)}return c})(this.serializer,e);let r=MI(this.serializer,e);r&&(t.labels=r),this.q_(t)}Z_(e){let t={};t.database=Su(this.serializer),t.removeTarget=e,this.q_(t)}},rl=class extends Lo{constructor(e,t,r,i,s,a){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,r,i,a),this.serializer=s}get X_(){return this.F_>0}start(){this.lastStreamToken=void 0,super.start()}K_(){this.X_&&this.ea([])}j_(e,t){return this.connection.T_("Write",e,t)}J_(e){return ve(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,ve(!e.writeResults||e.writeResults.length===0,55816),this.listener.ta()}onNext(e){ve(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.M_.reset();let t=xI(e.writeResults,e.commitTime),r=ht(e.commitTime);return this.listener.na(r,t)}ra(){let e={};e.database=Su(this.serializer),this.q_(e)}ea(e){let t={streamToken:this.lastStreamToken,writes:e.map((r=>gm(this.serializer,r)))};this.q_(t)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var il=class{},sl=class extends il{constructor(e,t,r,i){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=i,this.ia=!1}sa(){if(this.ia)throw new H(F.FAILED_PRECONDITION,"The client has already been terminated.")}Go(e,t,r,i){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([s,a])=>this.connection.Go(e,bu(t,r),i,s,a))).catch((s=>{throw s.name==="FirebaseError"?(s.code===F.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),s):new H(F.UNKNOWN,s.toString())}))}Ho(e,t,r,i,s){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([a,c])=>this.connection.Ho(e,bu(t,r),i,a,c,s))).catch((a=>{throw a.name==="FirebaseError"?(a.code===F.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new H(F.UNKNOWN,a.toString())}))}terminate(){this.ia=!0,this.connection.terminate()}},ol=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.oa=0,this._a=null,this.aa=!0}ua(){this.oa===0&&(this.ca("Unknown"),this._a=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this._a=null,this.la("Backend didn't respond within 10 seconds."),this.ca("Offline"),Promise.resolve()))))}ha(e){this.state==="Online"?this.ca("Unknown"):(this.oa++,this.oa>=1&&(this.Pa(),this.la(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ca("Offline")))}set(e){this.Pa(),this.oa=0,e==="Online"&&(this.aa=!1),this.ca(e)}ca(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}la(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.aa?(Kt(t),this.aa=!1):X("OnlineStateTracker",t)}Pa(){this._a!==null&&(this._a.cancel(),this._a=null)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Hn="RemoteStore",al=class{constructor(e,t,r,i,s){this.localStore=e,this.datastore=t,this.asyncQueue=r,this.remoteSyncer={},this.Ta=[],this.Ia=new Map,this.Ea=new Set,this.da=[],this.Aa=s,this.Aa.Oo((a=>{r.enqueueAndForget((async()=>{Jn(this)&&(X(Hn,"Restarting streams for network reachability change."),await(async function(l){let h=le(l);h.Ea.add(4),await ss(h),h.Ra.set("Unknown"),h.Ea.delete(4),await na(h)})(this))}))})),this.Ra=new ol(r,i)}};async function na(n){if(Jn(n))for(let e of n.da)await e(!0)}async function ss(n){for(let e of n.da)await e(!1)}function Tm(n,e){let t=le(n);t.Ia.has(e.targetId)||(t.Ia.set(e.targetId,e),Kl(t)?$l(t):zr(t).O_()&&Gl(t,e))}function zl(n,e){let t=le(n),r=zr(t);t.Ia.delete(e),r.O_()&&Am(t,e),t.Ia.size===0&&(r.O_()?r.L_():Jn(t)&&t.Ra.set("Unknown"))}function Gl(n,e){if(n.Va.Ue(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(ue.min())>0){let t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}zr(n).Y_(e)}function Am(n,e){n.Va.Ue(e),zr(n).Z_(e)}function $l(n){n.Va=new Eu({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),At:e=>n.Ia.get(e)||null,ht:()=>n.datastore.serializer.databaseId}),zr(n).start(),n.Ra.ua()}function Kl(n){return Jn(n)&&!zr(n).x_()&&n.Ia.size>0}function Jn(n){return le(n).Ea.size===0}function bm(n){n.Va=void 0}async function ev(n){n.Ra.set("Online")}async function tv(n){n.Ia.forEach(((e,t)=>{Gl(n,e)}))}async function nv(n,e){bm(n),Kl(n)?(n.Ra.ha(e),$l(n)):n.Ra.set("Unknown")}async function rv(n,e,t){if(n.Ra.set("Online"),e instanceof Ro&&e.state===2&&e.cause)try{await(async function(i,s){let a=s.cause;for(let c of s.targetIds)i.Ia.has(c)&&(await i.remoteSyncer.rejectListen(c,a),i.Ia.delete(c),i.Va.removeTarget(c))})(n,e)}catch(r){X(Hn,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await Mo(n,r)}else if(e instanceof Ir?n.Va.Ze(e):e instanceof So?n.Va.st(e):n.Va.tt(e),!t.isEqual(ue.min()))try{let r=await Em(n.localStore);t.compareTo(r)>=0&&await(function(s,a){let c=s.Va.Tt(a);return c.targetChanges.forEach(((l,h)=>{if(l.resumeToken.approximateByteSize()>0){let _=s.Ia.get(h);_&&s.Ia.set(h,_.withResumeToken(l.resumeToken,a))}})),c.targetMismatches.forEach(((l,h)=>{let _=s.Ia.get(l);if(!_)return;s.Ia.set(l,_.withResumeToken(et.EMPTY_BYTE_STRING,_.snapshotVersion)),Am(s,l);let I=new Qi(_.target,l,h,_.sequenceNumber);Gl(s,I)})),s.remoteSyncer.applyRemoteEvent(c)})(n,t)}catch(r){X(Hn,"Failed to raise snapshot:",r),await Mo(n,r)}}async function Mo(n,e,t){if(!jr(e))throw e;n.Ea.add(1),await ss(n),n.Ra.set("Offline"),t||(t=()=>Em(n.localStore)),n.asyncQueue.enqueueRetryable((async()=>{X(Hn,"Retrying IndexedDB access"),await t(),n.Ea.delete(1),await na(n)}))}function Sm(n,e){return e().catch((t=>Mo(n,t,e)))}async function ra(n){let e=le(n),t=yn(e),r=e.Ta.length>0?e.Ta[e.Ta.length-1].batchId:xl;for(;iv(e);)try{let i=await JI(e.localStore,r);if(i===null){e.Ta.length===0&&t.L_();break}r=i.batchId,sv(e,i)}catch(i){await Mo(e,i)}Rm(e)&&Pm(e)}function iv(n){return Jn(n)&&n.Ta.length<10}function sv(n,e){n.Ta.push(e);let t=yn(n);t.O_()&&t.X_&&t.ea(e.mutations)}function Rm(n){return Jn(n)&&!yn(n).x_()&&n.Ta.length>0}function Pm(n){yn(n).start()}async function ov(n){yn(n).ra()}async function av(n){let e=yn(n);for(let t of n.Ta)e.ea(t.mutations)}async function cv(n,e,t){let r=n.Ta.shift(),i=yu.from(r,e,t);await Sm(n,(()=>n.remoteSyncer.applySuccessfulWrite(i))),await ra(n)}async function uv(n,e){e&&yn(n).X_&&await(async function(r,i){if((function(a){return lm(a)&&a!==F.ABORTED})(i.code)){let s=r.Ta.shift();yn(r).B_(),await Sm(r,(()=>r.remoteSyncer.rejectFailedWrite(s.batchId,i))),await ra(r)}})(n,e),Rm(n)&&Pm(n)}async function ap(n,e){let t=le(n);t.asyncQueue.verifyOperationInProgress(),X(Hn,"RemoteStore received new credentials");let r=Jn(t);t.Ea.add(3),await ss(t),r&&t.Ra.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ea.delete(3),await na(t)}async function lv(n,e){let t=le(n);e?(t.Ea.delete(2),await na(t)):e||(t.Ea.add(2),await ss(t),t.Ra.set("Unknown"))}function zr(n){return n.ma||(n.ma=(function(t,r,i){let s=le(t);return s.sa(),new nl(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)})(n.datastore,n.asyncQueue,{Xo:ev.bind(null,n),t_:tv.bind(null,n),r_:nv.bind(null,n),H_:rv.bind(null,n)}),n.da.push((async e=>{e?(n.ma.B_(),Kl(n)?$l(n):n.Ra.set("Unknown")):(await n.ma.stop(),bm(n))}))),n.ma}function yn(n){return n.fa||(n.fa=(function(t,r,i){let s=le(t);return s.sa(),new rl(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)})(n.datastore,n.asyncQueue,{Xo:()=>Promise.resolve(),t_:ov.bind(null,n),r_:uv.bind(null,n),ta:av.bind(null,n),na:cv.bind(null,n)}),n.da.push((async e=>{e?(n.fa.B_(),await ra(n)):(await n.fa.stop(),n.Ta.length>0&&(X(Hn,`Stopping write stream with ${n.Ta.length} pending writes`),n.Ta=[]))}))),n.fa}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var cl=class n{constructor(e,t,r,i,s){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=r,this.op=i,this.removalCallback=s,this.deferred=new It,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((a=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,t,r,i,s){let a=Date.now()+r,c=new n(e,t,a,i,s);return c.start(r),c}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new H(F.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function Wl(n,e){if(Kt("AsyncQueue",`${e}: ${n}`),jr(n))return new H(F.UNAVAILABLE,`${e}: ${n}`);throw n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fo=class n{static emptySet(e){return new n(e.comparator)}constructor(e){this.comparator=e?(t,r)=>e(t,r)||se.comparator(t.key,r.key):(t,r)=>se.comparator(t.key,r.key),this.keyedMap=Vi(),this.sortedSet=new Le(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((t,r)=>(e(t),!1)))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;t.hasNext();){let i=t.getNext().key,s=r.getNext().key;if(!i.isEqual(s))return!1}return!0}toString(){let e=[];return this.forEach((t=>{e.push(t.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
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
 */var Uo=class{constructor(){this.ga=new Le(se.comparator)}track(e){let t=e.doc.key,r=this.ga.get(t);r?e.type!==0&&r.type===3?this.ga=this.ga.insert(t,e):e.type===3&&r.type!==1?this.ga=this.ga.insert(t,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.ga=this.ga.insert(t,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.ga=this.ga.insert(t,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.ga=this.ga.remove(t):e.type===1&&r.type===2?this.ga=this.ga.insert(t,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.ga=this.ga.insert(t,{type:2,doc:e.doc}):ie(63341,{Rt:e,pa:r}):this.ga=this.ga.insert(t,e)}ya(){let e=[];return this.ga.inorderTraversal(((t,r)=>{e.push(r)})),e}},xr=class n{constructor(e,t,r,i,s,a,c,l,h){this.query=e,this.docs=t,this.oldDocs=r,this.docChanges=i,this.mutatedKeys=s,this.fromCache=a,this.syncStateChanged=c,this.excludesMetadataChanges=l,this.hasCachedResults=h}static fromInitialDocuments(e,t,r,i,s){let a=[];return t.forEach((c=>{a.push({type:0,doc:c})})),new n(e,t,Fo.emptySet(t),a,r,i,!0,!1,s)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Zo(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,r=e.docChanges;if(t.length!==r.length)return!1;for(let i=0;i<t.length;i++)if(t[i].type!==r[i].type||!t[i].doc.isEqual(r[i].doc))return!1;return!0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ul=class{constructor(){this.wa=void 0,this.Sa=[]}ba(){return this.Sa.some((e=>e.Da()))}},ll=class{constructor(){this.queries=cp(),this.onlineState="Unknown",this.Ca=new Set}terminate(){(function(t,r){let i=le(t),s=i.queries;i.queries=cp(),s.forEach(((a,c)=>{for(let l of c.Sa)l.onError(r)}))})(this,new H(F.ABORTED,"Firestore shutting down"))}};function cp(){return new Qt((n=>Xp(n)),Zo)}async function Hl(n,e){let t=le(n),r=3,i=e.query,s=t.queries.get(i);s?!s.ba()&&e.Da()&&(r=2):(s=new ul,r=e.Da()?0:1);try{switch(r){case 0:s.wa=await t.onListen(i,!0);break;case 1:s.wa=await t.onListen(i,!1);break;case 2:await t.onFirstRemoteStoreListen(i)}}catch(a){let c=Wl(a,`Initialization of query '${gr(e.query)}' failed`);return void e.onError(c)}t.queries.set(i,s),s.Sa.push(e),e.va(t.onlineState),s.wa&&e.Fa(s.wa)&&Jl(t)}async function Ql(n,e){let t=le(n),r=e.query,i=3,s=t.queries.get(r);if(s){let a=s.Sa.indexOf(e);a>=0&&(s.Sa.splice(a,1),s.Sa.length===0?i=e.Da()?0:1:!s.ba()&&e.Da()&&(i=2))}switch(i){case 0:return t.queries.delete(r),t.onUnlisten(r,!0);case 1:return t.queries.delete(r),t.onUnlisten(r,!1);case 2:return t.onLastRemoteStoreUnlisten(r);default:return}}function hv(n,e){let t=le(n),r=!1;for(let i of e){let s=i.query,a=t.queries.get(s);if(a){for(let c of a.Sa)c.Fa(i)&&(r=!0);a.wa=i}}r&&Jl(t)}function dv(n,e,t){let r=le(n),i=r.queries.get(e);if(i)for(let s of i.Sa)s.onError(t);r.queries.delete(e)}function Jl(n){n.Ca.forEach((e=>{e.next()}))}var hl,up;(up=hl||(hl={})).Ma="default",up.Cache="cache";var Zi=class{constructor(e,t,r){this.query=e,this.xa=t,this.Oa=!1,this.Na=null,this.onlineState="Unknown",this.options=r||{}}Fa(e){if(!this.options.includeMetadataChanges){let r=[];for(let i of e.docChanges)i.type!==3&&r.push(i);e=new xr(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.Oa?this.Ba(e)&&(this.xa.next(e),t=!0):this.La(e,this.onlineState)&&(this.ka(e),t=!0),this.Na=e,t}onError(e){this.xa.error(e)}va(e){this.onlineState=e;let t=!1;return this.Na&&!this.Oa&&this.La(this.Na,e)&&(this.ka(this.Na),t=!0),t}La(e,t){if(!e.fromCache||!this.Da())return!0;let r=t!=="Offline";return(!this.options.qa||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Ba(e){if(e.docChanges.length>0)return!0;let t=this.Na&&this.Na.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}ka(e){e=xr.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.Oa=!0,this.xa.next(e)}Da(){return this.options.source!==hl.Cache}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var Bo=class{constructor(e){this.key=e}},qo=class{constructor(e){this.key=e}},dl=class{constructor(e,t){this.query=e,this.Ya=t,this.Za=null,this.hasCachedResults=!1,this.current=!1,this.Xa=ye(),this.mutatedKeys=ye(),this.eu=Zp(e),this.tu=new Fo(this.eu)}get nu(){return this.Ya}ru(e,t){let r=t?t.iu:new Uo,i=t?t.tu:this.tu,s=t?t.mutatedKeys:this.mutatedKeys,a=i,c=!1,l=this.query.limitType==="F"&&i.size===this.query.limit?i.last():null,h=this.query.limitType==="L"&&i.size===this.query.limit?i.first():null;if(e.inorderTraversal(((_,I)=>{let A=i.get(_),P=ea(this.query,I)?I:null,R=!!A&&this.mutatedKeys.has(A.key),B=!!P&&(P.hasLocalMutations||this.mutatedKeys.has(P.key)&&P.hasCommittedMutations),M=!1;A&&P?A.data.isEqual(P.data)?R!==B&&(r.track({type:3,doc:P}),M=!0):this.su(A,P)||(r.track({type:2,doc:P}),M=!0,(l&&this.eu(P,l)>0||h&&this.eu(P,h)<0)&&(c=!0)):!A&&P?(r.track({type:0,doc:P}),M=!0):A&&!P&&(r.track({type:1,doc:A}),M=!0,(l||h)&&(c=!0)),M&&(P?(a=a.add(P),s=B?s.add(_):s.delete(_)):(a=a.delete(_),s=s.delete(_)))})),this.query.limit!==null)for(;a.size>this.query.limit;){let _=this.query.limitType==="F"?a.last():a.first();a=a.delete(_.key),s=s.delete(_.key),r.track({type:1,doc:_})}return{tu:a,iu:r,Cs:c,mutatedKeys:s}}su(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,r,i){let s=this.tu;this.tu=e.tu,this.mutatedKeys=e.mutatedKeys;let a=e.iu.ya();a.sort(((_,I)=>(function(P,R){let B=M=>{switch(M){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return ie(20277,{Rt:M})}};return B(P)-B(R)})(_.type,I.type)||this.eu(_.doc,I.doc))),this.ou(r),i=i??!1;let c=t&&!i?this._u():[],l=this.Xa.size===0&&this.current&&!i?1:0,h=l!==this.Za;return this.Za=l,a.length!==0||h?{snapshot:new xr(this.query,e.tu,s,a,e.mutatedKeys,l===0,h,!1,!!r&&r.resumeToken.approximateByteSize()>0),au:c}:{au:c}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({tu:this.tu,iu:new Uo,mutatedKeys:this.mutatedKeys,Cs:!1},!1)):{au:[]}}uu(e){return!this.Ya.has(e)&&!!this.tu.has(e)&&!this.tu.get(e).hasLocalMutations}ou(e){e&&(e.addedDocuments.forEach((t=>this.Ya=this.Ya.add(t))),e.modifiedDocuments.forEach((t=>{})),e.removedDocuments.forEach((t=>this.Ya=this.Ya.delete(t))),this.current=e.current)}_u(){if(!this.current)return[];let e=this.Xa;this.Xa=ye(),this.tu.forEach((r=>{this.uu(r.key)&&(this.Xa=this.Xa.add(r.key))}));let t=[];return e.forEach((r=>{this.Xa.has(r)||t.push(new qo(r))})),this.Xa.forEach((r=>{e.has(r)||t.push(new Bo(r))})),t}cu(e){this.Ya=e.Qs,this.Xa=ye();let t=this.ru(e.documents);return this.applyChanges(t,!0)}lu(){return xr.fromInitialDocuments(this.query,this.tu,this.mutatedKeys,this.Za===0,this.hasCachedResults)}},Yl="SyncEngine",fl=class{constructor(e,t,r){this.query=e,this.targetId=t,this.view=r}},pl=class{constructor(e){this.key=e,this.hu=!1}},ml=class{constructor(e,t,r,i,s,a){this.localStore=e,this.remoteStore=t,this.eventManager=r,this.sharedClientState=i,this.currentUser=s,this.maxConcurrentLimboResolutions=a,this.Pu={},this.Tu=new Qt((c=>Xp(c)),Zo),this.Iu=new Map,this.Eu=new Set,this.du=new Le(se.comparator),this.Au=new Map,this.Ru=new Yi,this.Vu={},this.mu=new Map,this.fu=Ji.cr(),this.onlineState="Unknown",this.gu=void 0}get isPrimaryClient(){return this.gu===!0}};async function fv(n,e,t=!0){let r=Om(n),i,s=r.Tu.get(e);return s?(r.sharedClientState.addLocalQueryTarget(s.targetId),i=s.view.lu()):i=await Cm(r,e,t,!0),i}async function pv(n,e){let t=Om(n);await Cm(t,e,!0,!1)}async function Cm(n,e,t,r){let i=await YI(n.localStore,Vt(e)),s=i.targetId,a=n.sharedClientState.addLocalQueryTarget(s,t),c;return r&&(c=await mv(n,e,s,a==="current",i.resumeToken)),n.isPrimaryClient&&t&&Tm(n.remoteStore,i),c}async function mv(n,e,t,r,i){n.pu=(I,A,P)=>(async function(B,M,q,O){let U=M.view.ru(q);U.Cs&&(U=await ip(B.localStore,M.query,!1).then((({documents:m})=>M.view.ru(m,U))));let L=O&&O.targetChanges.get(M.targetId),N=O&&O.targetMismatches.get(M.targetId)!=null,v=M.view.applyChanges(U,B.isPrimaryClient,L,N);return hp(B,M.targetId,v.au),v.snapshot})(n,I,A,P);let s=await ip(n.localStore,e,!0),a=new dl(e,s.Qs),c=a.ru(s.documents),l=Hi.createSynthesizedTargetChangeForCurrentChange(t,r&&n.onlineState!=="Offline",i),h=a.applyChanges(c,n.isPrimaryClient,l);hp(n,t,h.au);let _=new fl(e,t,a);return n.Tu.set(e,_),n.Iu.has(t)?n.Iu.get(t).push(e):n.Iu.set(t,[e]),h.snapshot}async function gv(n,e,t){let r=le(n),i=r.Tu.get(e),s=r.Iu.get(i.targetId);if(s.length>1)return r.Iu.set(i.targetId,s.filter((a=>!Zo(a,e)))),void r.Tu.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(i.targetId),r.sharedClientState.isActiveQueryTarget(i.targetId)||await Qu(r.localStore,i.targetId,!1).then((()=>{r.sharedClientState.clearQueryState(i.targetId),t&&zl(r.remoteStore,i.targetId),gl(r,i.targetId)})).catch(qr)):(gl(r,i.targetId),await Qu(r.localStore,i.targetId,!0))}async function _v(n,e){let t=le(n),r=t.Tu.get(e),i=t.Iu.get(r.targetId);t.isPrimaryClient&&i.length===1&&(t.sharedClientState.removeLocalQueryTarget(r.targetId),zl(t.remoteStore,r.targetId))}async function yv(n,e,t){let r=bv(n);try{let i=await(function(a,c){let l=le(a),h=be.now(),_=c.reduce(((P,R)=>P.add(R.key)),ye()),I,A;return l.persistence.runTransaction("Locally write mutations","readwrite",(P=>{let R=Jt(),B=ye();return l.Ns.getEntries(P,_).next((M=>{R=M,R.forEach(((q,O)=>{O.isValidDocument()||(B=B.add(q))}))})).next((()=>l.localDocuments.getOverlayedDocuments(P,R))).next((M=>{I=M;let q=[];for(let O of c){let U=EI(O,I.get(O.key).overlayedDocument);U!=null&&q.push(new Mt(O.key,U,$p(U.value.mapValue),yt.exists(!0)))}return l.mutationQueue.addMutationBatch(P,h,q,c)})).next((M=>{A=M;let q=M.applyToLocalDocumentSet(I,B);return l.documentOverlayCache.saveOverlays(P,M.batchId,q)}))})).then((()=>({batchId:A.batchId,changes:tm(I)})))})(r.localStore,e);r.sharedClientState.addPendingMutation(i.batchId),(function(a,c,l){let h=a.Vu[a.currentUser.toKey()];h||(h=new Le(_e)),h=h.insert(c,l),a.Vu[a.currentUser.toKey()]=h})(r,i.batchId,t),await os(r,i.changes),await ra(r.remoteStore)}catch(i){let s=Wl(i,"Failed to persist write");t.reject(s)}}async function km(n,e){let t=le(n);try{let r=await HI(t.localStore,e);e.targetChanges.forEach(((i,s)=>{let a=t.Au.get(s);a&&(ve(i.addedDocuments.size+i.modifiedDocuments.size+i.removedDocuments.size<=1,22616),i.addedDocuments.size>0?a.hu=!0:i.modifiedDocuments.size>0?ve(a.hu,14607):i.removedDocuments.size>0&&(ve(a.hu,42227),a.hu=!1))})),await os(t,r,e)}catch(r){await qr(r)}}function lp(n,e,t){let r=le(n);if(r.isPrimaryClient&&t===0||!r.isPrimaryClient&&t===1){let i=[];r.Tu.forEach(((s,a)=>{let c=a.view.va(e);c.snapshot&&i.push(c.snapshot)})),(function(a,c){let l=le(a);l.onlineState=c;let h=!1;l.queries.forEach(((_,I)=>{for(let A of I.Sa)A.va(c)&&(h=!0)})),h&&Jl(l)})(r.eventManager,e),i.length&&r.Pu.H_(i),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function wv(n,e,t){let r=le(n);r.sharedClientState.updateQueryState(e,"rejected",t);let i=r.Au.get(e),s=i&&i.key;if(s){let a=new Le(se.comparator);a=a.insert(s,dt.newNoDocument(s,ue.min()));let c=ye().add(s),l=new bo(ue.min(),new Map,new Le(_e),a,c);await km(r,l),r.du=r.du.remove(s),r.Au.delete(e),Xl(r)}else await Qu(r.localStore,e,!1).then((()=>gl(r,e,t))).catch(qr)}async function Iv(n,e){let t=le(n),r=e.batch.batchId;try{let i=await WI(t.localStore,e);Nm(t,r,null),Dm(t,r),t.sharedClientState.updateMutationState(r,"acknowledged"),await os(t,i)}catch(i){await qr(i)}}async function vv(n,e,t){let r=le(n);try{let i=await(function(a,c){let l=le(a);return l.persistence.runTransaction("Reject batch","readwrite-primary",(h=>{let _;return l.mutationQueue.lookupMutationBatch(h,c).next((I=>(ve(I!==null,37113),_=I.keys(),l.mutationQueue.removeMutationBatch(h,I)))).next((()=>l.mutationQueue.performConsistencyCheck(h))).next((()=>l.documentOverlayCache.removeOverlaysForBatchId(h,_,c))).next((()=>l.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(h,_))).next((()=>l.localDocuments.getDocuments(h,_)))}))})(r.localStore,e);Nm(r,e,t),Dm(r,e),r.sharedClientState.updateMutationState(e,"rejected",t),await os(r,i)}catch(i){await qr(i)}}function Dm(n,e){(n.mu.get(e)||[]).forEach((t=>{t.resolve()})),n.mu.delete(e)}function Nm(n,e,t){let r=le(n),i=r.Vu[r.currentUser.toKey()];if(i){let s=i.get(e);s&&(t?s.reject(t):s.resolve(),i=i.remove(e)),r.Vu[r.currentUser.toKey()]=i}}function gl(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(let r of n.Iu.get(e))n.Tu.delete(r),t&&n.Pu.yu(r,t);n.Iu.delete(e),n.isPrimaryClient&&n.Ru.jr(e).forEach((r=>{n.Ru.containsKey(r)||xm(n,r)}))}function xm(n,e){n.Eu.delete(e.path.canonicalString());let t=n.du.get(e);t!==null&&(zl(n.remoteStore,t),n.du=n.du.remove(e),n.Au.delete(t),Xl(n))}function hp(n,e,t){for(let r of t)r instanceof Bo?(n.Ru.addReference(r.key,e),Ev(n,r)):r instanceof qo?(X(Yl,"Document no longer in limbo: "+r.key),n.Ru.removeReference(r.key,e),n.Ru.containsKey(r.key)||xm(n,r.key)):ie(19791,{wu:r})}function Ev(n,e){let t=e.key,r=t.path.canonicalString();n.du.get(t)||n.Eu.has(r)||(X(Yl,"New document in limbo: "+t),n.Eu.add(r),Xl(n))}function Xl(n){for(;n.Eu.size>0&&n.du.size<n.maxConcurrentLimboResolutions;){let e=n.Eu.values().next().value;n.Eu.delete(e);let t=new se(Ce.fromString(e)),r=n.fu.next();n.Au.set(r,new pl(t)),n.du=n.du.insert(t,r),Tm(n.remoteStore,new Qi(Vt(Xo(t.path)),r,"TargetPurposeLimboResolution",Ar.ce))}}async function os(n,e,t){let r=le(n),i=[],s=[],a=[];r.Tu.isEmpty()||(r.Tu.forEach(((c,l)=>{a.push(r.pu(l,e,t).then((h=>{if((h||t)&&r.isPrimaryClient){let _=h?!h.fromCache:t?.targetChanges.get(l.targetId)?.current;r.sharedClientState.updateQueryState(l.targetId,_?"current":"not-current")}if(h){i.push(h);let _=$u.As(l.targetId,h);s.push(_)}})))})),await Promise.all(a),r.Pu.H_(i),await(async function(l,h){let _=le(l);try{await _.persistence.runTransaction("notifyLocalViewChanges","readwrite",(I=>j.forEach(h,(A=>j.forEach(A.Es,(P=>_.persistence.referenceDelegate.addReference(I,A.targetId,P))).next((()=>j.forEach(A.ds,(P=>_.persistence.referenceDelegate.removeReference(I,A.targetId,P)))))))))}catch(I){if(!jr(I))throw I;X(jl,"Failed to update sequence numbers: "+I)}for(let I of h){let A=I.targetId;if(!I.fromCache){let P=_.Ms.get(A),R=P.snapshotVersion,B=P.withLastLimboFreeSnapshotVersion(R);_.Ms=_.Ms.insert(A,B)}}})(r.localStore,s))}async function Tv(n,e){let t=le(n);if(!t.currentUser.isEqual(e)){X(Yl,"User change. New user:",e.toKey());let r=await vm(t.localStore,e);t.currentUser=e,(function(s,a){s.mu.forEach((c=>{c.forEach((l=>{l.reject(new H(F.CANCELLED,a))}))})),s.mu.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await os(t,r.Ls)}}function Av(n,e){let t=le(n),r=t.Au.get(e);if(r&&r.hu)return ye().add(r.key);{let i=ye(),s=t.Iu.get(e);if(!s)return i;for(let a of s){let c=t.Tu.get(a);i=i.unionWith(c.view.nu)}return i}}function Om(n){let e=le(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=km.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=Av.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=wv.bind(null,e),e.Pu.H_=hv.bind(null,e.eventManager),e.Pu.yu=dv.bind(null,e.eventManager),e}function bv(n){let e=le(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=Iv.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=vv.bind(null,e),e}var Or=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=ta(e.databaseInfo.databaseId),this.sharedClientState=this.Du(e),this.persistence=this.Cu(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Fu(e,this.localStore),this.indexBackfillerScheduler=this.Mu(e,this.localStore)}Fu(e,t){return null}Mu(e,t){return null}vu(e){return KI(this.persistence,new Wu,e.initialUser,this.serializer)}Cu(e){return new No(Gu.mi,this.serializer)}Du(e){return new Ju}async terminate(){this.gcScheduler?.stop(),this.indexBackfillerScheduler?.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};Or.provider={build:()=>new Or};var _l=class extends Or{constructor(e){super(),this.cacheSizeBytes=e}Fu(e,t){ve(this.persistence.referenceDelegate instanceof xo,46915);let r=this.persistence.referenceDelegate.garbageCollector;return new Du(r,e.asyncQueue,t)}Cu(e){let t=this.cacheSizeBytes!==void 0?_t.withCacheSize(this.cacheSizeBytes):_t.DEFAULT;return new No((r=>xo.mi(r,t)),this.serializer)}};var es=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>lp(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=Tv.bind(null,this.syncEngine),await lv(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new ll})()}createDatastore(e){let t=ta(e.databaseInfo.databaseId),r=(function(s){return new tl(s)})(e.databaseInfo);return(function(s,a,c,l){return new sl(s,a,c,l)})(e.authCredentials,e.appCheckCredentials,r,t)}createRemoteStore(e){return(function(r,i,s,a,c){return new al(r,i,s,a,c)})(this.localStore,this.datastore,e.asyncQueue,(t=>lp(this.syncEngine,t,0)),(function(){return Vo.v()?new Vo:new Yu})())}createSyncEngine(e,t){return(function(i,s,a,c,l,h,_){let I=new ml(i,s,a,c,l,h);return _&&(I.gu=!0),I})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){await(async function(t){let r=le(t);X(Hn,"RemoteStore shutting down."),r.Ea.add(5),await ss(r),r.Aa.shutdown(),r.Ra.set("Unknown")})(this.remoteStore),this.datastore?.terminate(),this.eventManager?.terminate()}};es.provider={build:()=>new es};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var ts=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Ou(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Ou(this.observer.error,e):Kt("Uncaught Error in snapshot listener:",e.toString()))}Nu(){this.muted=!0}Ou(e,t){setTimeout((()=>{this.muted||e(t)}),0)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var yl=class{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new H(F.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;let t=await(async function(i,s){let a=le(i),c={documents:s.map((I=>ko(a.serializer,I)))},l=await a.Ho("BatchGetDocuments",a.serializer.databaseId,Ce.emptyPath(),c,s.length),h=new Map;l.forEach((I=>{let A=DI(a.serializer,I);h.set(A.key.toString(),A)}));let _=[];return s.forEach((I=>{let A=h.get(I.toString());ve(!!A,55234,{key:I}),_.push(A)})),_})(this.datastore,e);return t.forEach((r=>this.recordVersion(r))),t}set(e,t){this.write(t.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,t){try{this.write(t.toMutation(e,this.preconditionForUpdate(e)))}catch(r){this.lastTransactionError=r}this.writtenDocs.add(e.toString())}delete(e){this.write(new Wi(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;let e=this.readVersions;this.mutations.forEach((t=>{e.delete(t.key.toString())})),e.forEach(((t,r)=>{let i=se.fromPath(r);this.mutations.push(new Ao(i,this.precondition(i)))})),await(async function(r,i){let s=le(r),a={writes:i.map((c=>gm(s.serializer,c)))};await s.Go("Commit",s.serializer.databaseId,Ce.emptyPath(),a)})(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let t;if(e.isFoundDocument())t=e.version;else{if(!e.isNoDocument())throw ie(50498,{Gu:e.constructor.name});t=ue.min()}let r=this.readVersions.get(e.key.toString());if(r){if(!t.isEqual(r))throw new H(F.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),t)}precondition(e){let t=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&t?t.isEqual(ue.min())?yt.exists(!1):yt.updateTime(t):yt.none()}preconditionForUpdate(e){let t=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&t){if(t.isEqual(ue.min()))throw new H(F.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return yt.updateTime(t)}return yt.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}};/**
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
 */var wl=class{constructor(e,t,r,i,s){this.asyncQueue=e,this.datastore=t,this.options=r,this.updateFunction=i,this.deferred=s,this.zu=r.maxAttempts,this.M_=new Xi(this.asyncQueue,"transaction_retry")}ju(){this.zu-=1,this.Ju()}Ju(){this.M_.p_((async()=>{let e=new yl(this.datastore),t=this.Hu(e);t&&t.then((r=>{this.asyncQueue.enqueueAndForget((()=>e.commit().then((()=>{this.deferred.resolve(r)})).catch((i=>{this.Yu(i)}))))})).catch((r=>{this.Yu(r)}))}))}Hu(e){try{let t=this.updateFunction(e);return!is(t)&&t.catch&&t.then?t:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(t){return this.deferred.reject(t),null}}Yu(e){this.zu>0&&this.Zu(e)?(this.zu-=1,this.asyncQueue.enqueueAndForget((()=>(this.Ju(),Promise.resolve())))):this.deferred.reject(e)}Zu(e){if(e?.name==="FirebaseError"){let t=e.code;return t==="aborted"||t==="failed-precondition"||t==="already-exists"||!lm(t)}return!1}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wn="FirestoreClient",Il=class{constructor(e,t,r,i,s){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=r,this.databaseInfo=i,this.user=Qe.UNAUTHENTICATED,this.clientId=ji.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=s,this.authCredentials.start(r,(async a=>{X(wn,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a})),this.appCheckCredentials.start(r,(a=>(X(wn,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new It;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let r=Wl(t,"Failed to shutdown persistence");e.reject(r)}})),e.promise}};async function Gc(n,e){n.asyncQueue.verifyOperationInProgress(),X(wn,"Initializing OfflineComponentProvider");let t=n.configuration;await e.initialize(t);let r=t.initialUser;n.setCredentialChangeListener((async i=>{r.isEqual(i)||(await vm(e.localStore,i),r=i)})),e.persistence.setDatabaseDeletedListener((()=>n.terminate())),n._offlineComponents=e}async function dp(n,e){n.asyncQueue.verifyOperationInProgress();let t=await Sv(n);X(wn,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener((r=>ap(e.remoteStore,r))),n.setAppCheckTokenChangeListener(((r,i)=>ap(e.remoteStore,i))),n._onlineComponents=e}async function Sv(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){X(wn,"Using user provided OfflineComponentProvider");try{await Gc(n,n._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!(function(i){return i.name==="FirebaseError"?i.code===F.FAILED_PRECONDITION||i.code===F.UNIMPLEMENTED:!(typeof DOMException<"u"&&i instanceof DOMException)||i.code===22||i.code===20||i.code===11})(t))throw t;Er("Error using user provided cache. Falling back to memory cache: "+t),await Gc(n,new Or)}}else X(wn,"Using default OfflineComponentProvider"),await Gc(n,new _l(void 0));return n._offlineComponents}async function Zl(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(X(wn,"Using user provided OnlineComponentProvider"),await dp(n,n._uninitializedComponentsProvider._online)):(X(wn,"Using default OnlineComponentProvider"),await dp(n,new es))),n._onlineComponents}function Rv(n){return Zl(n).then((e=>e.syncEngine))}function Pv(n){return Zl(n).then((e=>e.datastore))}async function jo(n){let e=await Zl(n),t=e.eventManager;return t.onListen=fv.bind(null,e.syncEngine),t.onUnlisten=gv.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=pv.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=_v.bind(null,e.syncEngine),t}function Cv(n,e,t={}){let r=new It;return n.asyncQueue.enqueueAndForget((async()=>(function(s,a,c,l,h){let _=new ts({next:A=>{_.Nu(),a.enqueueAndForget((()=>Ql(s,I)));let P=A.docs.has(c);!P&&A.fromCache?h.reject(new H(F.UNAVAILABLE,"Failed to get document because the client is offline.")):P&&A.fromCache&&l&&l.source==="server"?h.reject(new H(F.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):h.resolve(A)},error:A=>h.reject(A)}),I=new Zi(Xo(c.path),_,{includeMetadataChanges:!0,qa:!0});return Hl(s,I)})(await jo(n),n.asyncQueue,e,t,r))),r.promise}function kv(n,e,t={}){let r=new It;return n.asyncQueue.enqueueAndForget((async()=>(function(s,a,c,l,h){let _=new ts({next:A=>{_.Nu(),a.enqueueAndForget((()=>Ql(s,I))),A.fromCache&&l.source==="server"?h.reject(new H(F.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):h.resolve(A)},error:A=>h.reject(A)}),I=new Zi(c,_,{includeMetadataChanges:!0,qa:!0});return Hl(s,I)})(await jo(n),n.asyncQueue,e,t,r))),r.promise}/**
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
 */function Vm(n){let e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fp=new Map;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Lm="firestore.googleapis.com",pp=!0,zo=class{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new H(F.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=Lm,this.ssl=pp}else this.host=e.host,this.ssl=e.ssl??pp;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=Im;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<zI)throw new H(F.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}Bw("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Vm(e.experimentalLongPollingOptions??{}),(function(r){if(r.timeoutSeconds!==void 0){if(isNaN(r.timeoutSeconds))throw new H(F.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (must not be NaN)`);if(r.timeoutSeconds<5)throw new H(F.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (minimum allowed value is 5)`);if(r.timeoutSeconds>30)throw new H(F.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(r,i){return r.timeoutSeconds===i.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}},Vr=class{constructor(e,t,r,i){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new zo({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new H(F.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new H(F.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new zo(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(r){if(!r)return new $c;switch(r.type){case"firstParty":return new Qc(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new H(F.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){let r=fp.get(t);r&&(X("ComponentProvider","Removing Datastore"),fp.delete(t),r.terminate())})(this),Promise.resolve()}};function Dv(n,e,t,r={}){n=St(n,Vr);let i=Pn(e),s=n._getSettings(),a={...s,emulatorOptions:n._getEmulatorOptions()},c=`${e}:${t}`;i&&(Ma(`https://${c}`),Fa("Firestore",!0)),s.host!==Lm&&s.host!==c&&Er("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");let l={...s,host:c,ssl:i,emulatorOptions:r};if(!on(l,a)&&(n._setSettings(l),r.mockUserToken)){let h,_;if(typeof r.mockUserToken=="string")h=r.mockUserToken,_=Qe.MOCK_USER;else{h=_d(r.mockUserToken,n._app?.options.projectId);let I=r.mockUserToken.sub||r.mockUserToken.user_id;if(!I)throw new H(F.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");_=new Qe(I)}n._authCredentials=new Kc(new go(h,_))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qn=class n{constructor(e,t,r){this.converter=t,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new n(this.firestore,e,this._query)}},$e=class n{constructor(e,t,r){this.converter=t,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new fn(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new n(this.firestore,e,this._key)}toJSON(){return{type:n._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,r){if(rs(t,n._jsonSchema))return new n(e,r||null,new se(Ce.fromString(t.referencePath)))}};$e._jsonSchemaVersion="firestore/documentReference/1.0",$e._jsonSchema={type:ze("string",$e._jsonSchemaVersion),referencePath:ze("string")};var fn=class n extends Qn{constructor(e,t,r){super(e,t,Xo(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new $e(this.firestore,null,new se(e))}withConverter(e){return new n(this.firestore,e,this._path)}};function Yn(n,e,...t){if(n=Ue(n),vp("collection","path",e),n instanceof Vr){let r=Ce.fromString(e,...t);return xf(r),new fn(n,null,r)}{if(!(n instanceof $e||n instanceof fn))throw new H(F.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(Ce.fromString(e,...t));return xf(r),new fn(n.firestore,null,r)}}function Xt(n,e,...t){if(n=Ue(n),arguments.length===1&&(e=ji.newId()),vp("doc","path",e),n instanceof Vr){let r=Ce.fromString(e,...t);return Nf(r),new $e(n,null,new se(r))}{if(!(n instanceof $e||n instanceof fn))throw new H(F.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(Ce.fromString(e,...t));return Nf(r),new $e(n.firestore,n instanceof fn?n.converter:null,new se(r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mp="AsyncQueue",Go=class{constructor(e=Promise.resolve()){this.Xu=[],this.ec=!1,this.tc=[],this.nc=null,this.rc=!1,this.sc=!1,this.oc=[],this.M_=new Xi(this,"async_queue_retry"),this._c=()=>{let r=zc();r&&X(mp,"Visibility state changed to "+r.visibilityState),this.M_.w_()},this.ac=e;let t=zc();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this._c)}get isShuttingDown(){return this.ec}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.uc(),this.cc(e)}enterRestrictedMode(e){if(!this.ec){this.ec=!0,this.sc=e||!1;let t=zc();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this._c)}}enqueue(e){if(this.uc(),this.ec)return new Promise((()=>{}));let t=new It;return this.cc((()=>this.ec&&this.sc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise))).then((()=>t.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Xu.push(e),this.lc())))}async lc(){if(this.Xu.length!==0){try{await this.Xu[0](),this.Xu.shift(),this.M_.reset()}catch(e){if(!jr(e))throw e;X(mp,"Operation failed with retryable error: "+e)}this.Xu.length>0&&this.M_.p_((()=>this.lc()))}}cc(e){let t=this.ac.then((()=>(this.rc=!0,e().catch((r=>{throw this.nc=r,this.rc=!1,Kt("INTERNAL UNHANDLED ERROR: ",gp(r)),r})).then((r=>(this.rc=!1,r))))));return this.ac=t,t}enqueueAfterDelay(e,t,r){this.uc(),this.oc.indexOf(e)>-1&&(t=0);let i=cl.createAndSchedule(this,e,t,r,(s=>this.hc(s)));return this.tc.push(i),i}uc(){this.nc&&ie(47125,{Pc:gp(this.nc)})}verifyOperationInProgress(){}async Tc(){let e;do e=this.ac,await e;while(e!==this.ac)}Ic(e){for(let t of this.tc)if(t.timerId===e)return!0;return!1}Ec(e){return this.Tc().then((()=>{this.tc.sort(((t,r)=>t.targetTimeMs-r.targetTimeMs));for(let t of this.tc)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Tc()}))}dc(e){this.oc.push(e)}hc(e){let t=this.tc.indexOf(e);this.tc.splice(t,1)}};function gp(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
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
 */function _p(n){return(function(t,r){if(typeof t!="object"||t===null)return!1;let i=t;for(let s of r)if(s in i&&typeof i[s]=="function")return!0;return!1})(n,["next","error","complete"])}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yt=class extends Vr{constructor(e,t,r,i){super(e,t,r,i),this.type="firestore",this._queue=new Go,this._persistenceKey=i?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new Go(e),this._firestoreClient=void 0,await e}}};function Mm(n,e){let t=typeof n=="object"?n:tc(),r=typeof n=="string"?n:e||vo,i=xs(t,"firestore").getImmediate({identifier:r});if(!i._initialized){let s=md("firestore");s&&Dv(i,...s)}return i}function as(n){if(n._terminated)throw new H(F.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||Nv(n),n._firestoreClient}function Nv(n){let e=n._freezeSettings(),t=(function(i,s,a,c){return new eu(i,s,a,c.host,c.ssl,c.experimentalForceLongPolling,c.experimentalAutoDetectLongPolling,Vm(c.experimentalLongPollingOptions),c.useFetchStreams,c.isUsingEmulator)})(n._databaseId,n._app?.options.appId||"",n._persistenceKey,e);n._componentsProvider||e.localCache?._offlineComponentProvider&&e.localCache?._onlineComponentProvider&&(n._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),n._firestoreClient=new Il(n._authCredentials,n._appCheckCredentials,n._queue,t,n._componentsProvider&&(function(i){let s=i?._online.build();return{_offline:i?._offline.build(s),_online:s}})(n._componentsProvider))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var $t=class n{constructor(e){this._byteString=e}static fromBase64String(e){try{return new n(et.fromBase64String(e))}catch(t){throw new H(F.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new n(et.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:n._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(rs(e,n._jsonSchema))return n.fromBase64String(e.bytes)}};$t._jsonSchemaVersion="firestore/bytes/1.0",$t._jsonSchema={type:ze("string",$t._jsonSchemaVersion),bytes:ze("string")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Lr=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new H(F.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new lt(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Mr=class{constructor(e){this._methodName=e}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var pn=class n{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new H(F.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new H(F.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return _e(this._lat,e._lat)||_e(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:n._jsonSchemaVersion}}static fromJSON(e){if(rs(e,n._jsonSchema))return new n(e.latitude,e.longitude)}};pn._jsonSchemaVersion="firestore/geoPoint/1.0",pn._jsonSchema={type:ze("string",pn._jsonSchemaVersion),latitude:ze("number"),longitude:ze("number")};/**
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
 */var mn=class n{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(r,i){if(r.length!==i.length)return!1;for(let s=0;s<r.length;++s)if(r[s]!==i[s])return!1;return!0})(this._values,e._values)}toJSON(){return{type:n._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(rs(e,n._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((t=>typeof t=="number")))return new n(e.vectorValues);throw new H(F.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};mn._jsonSchemaVersion="firestore/vectorValue/1.0",mn._jsonSchema={type:ze("string",mn._jsonSchemaVersion),vectorValues:ze("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xv=/^__.*__$/,vl=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return this.fieldMask!==null?new Mt(e,this.data,this.fieldMask,t,this.fieldTransforms):new Wn(e,this.data,t,this.fieldTransforms)}},$o=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return new Mt(e,this.data,this.fieldMask,t,this.fieldTransforms)}};function Fm(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw ie(40011,{Ac:n})}}var El=class n{constructor(e,t,r,i,s,a){this.settings=e,this.databaseId=t,this.serializer=r,this.ignoreUndefinedProperties=i,s===void 0&&this.Rc(),this.fieldTransforms=s||[],this.fieldMask=a||[]}get path(){return this.settings.path}get Ac(){return this.settings.Ac}Vc(e){return new n({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}mc(e){let t=this.path?.child(e),r=this.Vc({path:t,fc:!1});return r.gc(e),r}yc(e){let t=this.path?.child(e),r=this.Vc({path:t,fc:!1});return r.Rc(),r}wc(e){return this.Vc({path:void 0,fc:!0})}Sc(e){return Wo(e,this.settings.methodName,this.settings.bc||!1,this.path,this.settings.Dc)}contains(e){return this.fieldMask.find((t=>e.isPrefixOf(t)))!==void 0||this.fieldTransforms.find((t=>e.isPrefixOf(t.field)))!==void 0}Rc(){if(this.path)for(let e=0;e<this.path.length;e++)this.gc(this.path.get(e))}gc(e){if(e.length===0)throw this.Sc("Document fields must not be empty");if(Fm(this.Ac)&&xv.test(e))throw this.Sc('Document fields cannot begin and end with "__"')}},Tl=class{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||ta(e)}Cc(e,t,r,i=!1){return new El({Ac:e,methodName:t,Dc:r,path:lt.emptyPath(),fc:!1,bc:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function eh(n){let e=n._freezeSettings(),t=ta(n._databaseId);return new Tl(n._databaseId,!!e.ignoreUndefinedProperties,t)}function Um(n,e,t,r,i,s={}){let a=n.Cc(s.merge||s.mergeFields?2:0,e,t,i);th("Data must be an object, but it was:",a,r);let c=Bm(r,a),l,h;if(s.merge)l=new wt(a.fieldMask),h=a.fieldTransforms;else if(s.mergeFields){let _=[];for(let I of s.mergeFields){let A=bl(e,I,t);if(!a.contains(A))throw new H(F.INVALID_ARGUMENT,`Field '${A}' is specified in your field mask but missing from your input data.`);jm(_,A)||_.push(A)}l=new wt(_),h=a.fieldTransforms.filter((I=>l.covers(I.field)))}else l=null,h=a.fieldTransforms;return new vl(new ot(c),l,h)}var Ko=class n extends Mr{_toFieldTransform(e){if(e.Ac!==2)throw e.Ac===1?e.Sc(`${this._methodName}() can only appear at the top level of your update data`):e.Sc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof n}};var Al=class n extends Mr{_toFieldTransform(e){return new mu(e.path,new Gn)}isEqual(e){return e instanceof n}};function Ov(n,e,t,r){let i=n.Cc(1,e,t);th("Data must be an object, but it was:",i,r);let s=[],a=ot.empty();In(r,((l,h)=>{let _=nh(e,l,t);h=Ue(h);let I=i.yc(_);if(h instanceof Ko)s.push(_);else{let A=cs(h,I);A!=null&&(s.push(_),a.set(_,A))}}));let c=new wt(s);return new $o(a,c,i.fieldTransforms)}function Vv(n,e,t,r,i,s){let a=n.Cc(1,e,t),c=[bl(e,r,t)],l=[i];if(s.length%2!=0)throw new H(F.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let A=0;A<s.length;A+=2)c.push(bl(e,s[A])),l.push(s[A+1]);let h=[],_=ot.empty();for(let A=c.length-1;A>=0;--A)if(!jm(h,c[A])){let P=c[A],R=l[A];R=Ue(R);let B=a.yc(P);if(R instanceof Ko)h.push(P);else{let M=cs(R,B);M!=null&&(h.push(P),_.set(P,M))}}let I=new wt(h);return new $o(_,I,a.fieldTransforms)}function Lv(n,e,t,r=!1){return cs(t,n.Cc(r?4:3,e))}function cs(n,e){if(qm(n=Ue(n)))return th("Unsupported field value:",e,n),Bm(n,e);if(n instanceof Mr)return(function(r,i){if(!Fm(i.Ac))throw i.Sc(`${r._methodName}() can only be used with update() and set()`);if(!i.path)throw i.Sc(`${r._methodName}() is not currently supported inside arrays`);let s=r._toFieldTransform(i);s&&i.fieldTransforms.push(s)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.fc&&e.Ac!==4)throw e.Sc("Nested arrays are not supported");return(function(r,i){let s=[],a=0;for(let c of r){let l=cs(c,i.wc(a));l==null&&(l={nullValue:"NULL_VALUE"}),s.push(l),a++}return{arrayValue:{values:s}}})(n,e)}return(function(r,i){if((r=Ue(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return _I(i.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){let s=be.fromDate(r);return{timestampValue:Co(i.serializer,s)}}if(r instanceof be){let s=new be(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:Co(i.serializer,s)}}if(r instanceof pn)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof $t)return{bytesValue:dm(i.serializer,r._byteString)};if(r instanceof $e){let s=i.databaseId,a=r.firestore._databaseId;if(!a.isEqual(s))throw i.Sc(`Document reference is for database ${a.projectId}/${a.database} but should be for database ${s.projectId}/${s.database}`);return{referenceValue:ql(r.firestore._databaseId||i.databaseId,r._key.path)}}if(r instanceof mn)return(function(a,c){return{mapValue:{fields:{[Vl]:{stringValue:Ll},[br]:{arrayValue:{values:a.toArray().map((h=>{if(typeof h!="number")throw c.Sc("VectorValues must only contain numeric values.");return Bl(c.serializer,h)}))}}}}}})(r,i);throw i.Sc(`Unsupported field value: ${Jo(r)}`)})(n,e)}function Bm(n,e){let t={};return Mp(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):In(n,((r,i)=>{let s=cs(i,e.mc(r));s!=null&&(t[r]=s)})),{mapValue:{fields:t}}}function qm(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof be||n instanceof pn||n instanceof $t||n instanceof $e||n instanceof Mr||n instanceof mn)}function th(n,e,t){if(!qm(t)||!Ep(t)){let r=Jo(t);throw r==="an object"?e.Sc(n+" a custom object"):e.Sc(n+" "+r)}}function bl(n,e,t){if((e=Ue(e))instanceof Lr)return e._internalPath;if(typeof e=="string")return nh(n,e);throw Wo("Field path arguments must be of type string or ",n,!1,void 0,t)}var Mv=new RegExp("[~\\*/\\[\\]]");function nh(n,e,t){if(e.search(Mv)>=0)throw Wo(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new Lr(...e.split("."))._internalPath}catch{throw Wo(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function Wo(n,e,t,r,i){let s=r&&!r.isEmpty(),a=i!==void 0,c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let l="";return(s||a)&&(l+=" (found",s&&(l+=` in field ${r}`),a&&(l+=` in document ${i}`),l+=")"),new H(F.INVALID_ARGUMENT,c+n+l)}function jm(n,e){return n.some((t=>t.isEqual(e)))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fr=class{constructor(e,t,r,i,s){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=i,this._converter=s}get id(){return this._key.path.lastSegment()}get ref(){return new $e(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new Sl(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){let t=this._document.data.field(rh("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},Sl=class extends Fr{data(){return super.data()}};function rh(n,e){return typeof e=="string"?nh(n,e):e instanceof Lr?e._internalPath:e._delegate._internalPath}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Fv(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new H(F.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var ns=class{},Rl=class extends ns{};function ia(n,e,...t){let r=[];e instanceof ns&&r.push(e),r=r.concat(t),(function(s){let a=s.filter((l=>l instanceof Pl)).length,c=s.filter((l=>l instanceof Ho)).length;if(a>1||a>0&&c>0)throw new H(F.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(r);for(let i of r)n=i._apply(n);return n}var Ho=class n extends Rl{constructor(e,t,r){super(),this._field=e,this._op=t,this._value=r,this.type="where"}static _create(e,t,r){return new n(e,t,r)}_apply(e){let t=this._parse(e);return zm(e._query,t),new Qn(e.firestore,e.converter,fu(e._query,t))}_parse(e){let t=eh(e.firestore);return(function(s,a,c,l,h,_,I){let A;if(h.isKeyField()){if(_==="array-contains"||_==="array-contains-any")throw new H(F.INVALID_ARGUMENT,`Invalid Query. You can't perform '${_}' queries on documentId().`);if(_==="in"||_==="not-in"){wp(I,_);let R=[];for(let B of I)R.push(yp(l,s,B));A={arrayValue:{values:R}}}else A=yp(l,s,I)}else _!=="in"&&_!=="not-in"&&_!=="array-contains-any"||wp(I,_),A=Lv(c,a,I,_==="in"||_==="not-in");return je.create(h,_,A)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}};function sa(n,e,t){let r=e,i=rh("where",n);return Ho._create(i,r,t)}var Pl=class n extends ns{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new n(e,t)}_parse(e){let t=this._queryConstraints.map((r=>r._parse(e))).filter((r=>r.getFilters().length>0));return t.length===1?t[0]:Rt.create(t,this._getOperator())}_apply(e){let t=this._parse(e);return t.getFilters().length===0?e:((function(i,s){let a=i,c=s.getFlattenedFilters();for(let l of c)zm(a,l),a=fu(a,l)})(e._query,t),new Qn(e.firestore,e.converter,fu(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}};function yp(n,e,t){if(typeof(t=Ue(t))=="string"){if(t==="")throw new H(F.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!Yp(e)&&t.indexOf("/")!==-1)throw new H(F.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);let r=e.path.child(Ce.fromString(t));if(!se.isDocumentKey(r))throw new H(F.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return Bf(n,new se(r))}if(t instanceof $e)return Bf(n,t._key);throw new H(F.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Jo(t)}.`)}function wp(n,e){if(!Array.isArray(n)||n.length===0)throw new H(F.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function zm(n,e){let t=(function(i,s){for(let a of i)for(let c of a.getFlattenedFilters())if(s.indexOf(c.op)>=0)return c.op;return null})(n.filters,(function(i){switch(i){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new H(F.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new H(F.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}var Qo=class{convertValue(e,t="none"){switch(_n(e)){case 0:return null;case 1:return e.booleanValue;case 2:return xe(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(Ht(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw ie(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let r={};return In(e,((i,s)=>{r[i]=this.convertValue(s,t)})),r}convertVectorValue(e){let t=e.fields?.[br].arrayValue?.values?.map((r=>xe(r.doubleValue)));return new mn(t)}convertGeoPoint(e){return new pn(xe(e.latitude),xe(e.longitude))}convertArray(e,t){return(e.values||[]).map((r=>this.convertValue(r,t)))}convertServerTimestamp(e,t){switch(t){case"previous":let r=Yo(e);return r==null?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp($i(e));default:return null}}convertTimestamp(e){let t=Wt(e);return new be(t.seconds,t.nanos)}convertDocumentKey(e,t){let r=Ce.fromString(e);ve(wm(r),9688,{name:e});let i=new Eo(r.get(1),r.get(3)),s=new se(r.popFirst(5));return i.isEqual(t)||Kt(`Document ${s} contains a document reference within a different database (${i.projectId}/${i.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),s}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Gm(n,e,t){let r;return r=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,r}var Cl=class extends Qo{constructor(e){super(),this.firestore=e}convertBytes(e){return new $t(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new $e(this.firestore,null,t)}};/**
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
 */var dn=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},gn=class n extends Fr{constructor(e,t,r,i,s,a){super(e,t,r,i,a),this._firestore=e,this._firestoreImpl=e,this.metadata=s}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new vr(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let r=this._document.data.field(rh("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new H(F.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,t={};return t.type=n._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};gn._jsonSchemaVersion="firestore/documentSnapshot/1.0",gn._jsonSchema={type:ze("string",gn._jsonSchemaVersion),bundleSource:ze("string","DocumentSnapshot"),bundleName:ze("string"),bundle:ze("string")};var vr=class extends gn{data(e={}){return super.data(e)}},Bn=class n{constructor(e,t,r,i){this._firestore=e,this._userDataWriter=t,this._snapshot=i,this.metadata=new dn(i.hasPendingWrites,i.fromCache),this.query=r}get docs(){let e=[];return this.forEach((t=>e.push(t))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach((r=>{e.call(t,new vr(this._firestore,this._userDataWriter,r.key,r,new dn(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new H(F.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(i,s){if(i._snapshot.oldDocs.isEmpty()){let a=0;return i._snapshot.docChanges.map((c=>{let l=new vr(i._firestore,i._userDataWriter,c.doc.key,c.doc,new dn(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter);return c.doc,{type:"added",doc:l,oldIndex:-1,newIndex:a++}}))}{let a=i._snapshot.oldDocs;return i._snapshot.docChanges.filter((c=>s||c.type!==3)).map((c=>{let l=new vr(i._firestore,i._userDataWriter,c.doc.key,c.doc,new dn(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter),h=-1,_=-1;return c.type!==0&&(h=a.indexOf(c.doc.key),a=a.delete(c.doc.key)),c.type!==1&&(a=a.add(c.doc),_=a.indexOf(c.doc.key)),{type:Uv(c.type),doc:l,oldIndex:h,newIndex:_}}))}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new H(F.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=n._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=ji.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let t=[],r=[],i=[];return this.docs.forEach((s=>{s._document!==null&&(t.push(s._document),r.push(this._userDataWriter.convertObjectMap(s._document.data.value.mapValue.fields,"previous")),i.push(s.ref.path))})),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function Uv(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return ie(61501,{type:n})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Bn._jsonSchemaVersion="firestore/querySnapshot/1.0",Bn._jsonSchema={type:ze("string",Bn._jsonSchemaVersion),bundleSource:ze("string","QuerySnapshot"),bundleName:ze("string"),bundle:ze("string")};var Ur=class extends Qo{constructor(e){super(),this.firestore=e}convertBytes(e){return new $t(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new $e(this.firestore,null,t)}};function vt(n){n=St(n,$e);let e=St(n.firestore,Yt);return Cv(as(e),n._key,{source:"server"}).then((t=>Km(e,n,t)))}function oa(n){n=St(n,Qn);let e=St(n.firestore,Yt),t=as(e),r=new Ur(e);return kv(t,n._query,{source:"server"}).then((i=>new Bn(e,r,n,i)))}function $m(n,e,t){n=St(n,$e);let r=St(n.firestore,Yt),i=Gm(n.converter,e,t);return Bv(r,[Um(eh(r),"setDoc",n._key,i,n.converter!==null,t).toMutation(n._key,yt.none())])}function Pt(n,...e){n=Ue(n);let t={includeMetadataChanges:!1,source:"default"},r=0;typeof e[r]!="object"||_p(e[r])||(t=e[r++]);let i={includeMetadataChanges:t.includeMetadataChanges,source:t.source};if(_p(e[r])){let l=e[r];e[r]=l.next?.bind(l),e[r+1]=l.error?.bind(l),e[r+2]=l.complete?.bind(l)}let s,a,c;if(n instanceof $e)a=St(n.firestore,Yt),c=Xo(n._key.path),s={next:l=>{e[r]&&e[r](Km(a,n,l))},error:e[r+1],complete:e[r+2]};else{let l=St(n,Qn);a=St(l.firestore,Yt),c=l._query;let h=new Ur(a);s={next:_=>{e[r]&&e[r](new Bn(a,h,l,_))},error:e[r+1],complete:e[r+2]},Fv(n._query)}return(function(h,_,I,A){let P=new ts(A),R=new Zi(_,P,I);return h.asyncQueue.enqueueAndForget((async()=>Hl(await jo(h),R))),()=>{P.Nu(),h.asyncQueue.enqueueAndForget((async()=>Ql(await jo(h),R)))}})(as(a),c,i,s)}function Bv(n,e){return(function(r,i){let s=new It;return r.asyncQueue.enqueueAndForget((async()=>yv(await Rv(r),i,s))),s.promise})(as(n),e)}function Km(n,e,t){let r=t.docs.get(e._key),i=new Ur(n);return new gn(n,i,e._key,r,new dn(t.hasPendingWrites,t.fromCache),e.converter)}/**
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
 */var qv={maxAttempts:5};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Li(n,e){if((n=Ue(n)).firestore!==e)throw new H(F.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var kl=class{constructor(e,t){this._firestore=e,this._transaction=t,this._dataReader=eh(e)}get(e){let t=Li(e,this._firestore),r=new Cl(this._firestore);return this._transaction.lookup([t._key]).then((i=>{if(!i||i.length!==1)return ie(24041);let s=i[0];if(s.isFoundDocument())return new Fr(this._firestore,r,s.key,s,t.converter);if(s.isNoDocument())return new Fr(this._firestore,r,t._key,null,t.converter);throw ie(18433,{doc:s})}))}set(e,t,r){let i=Li(e,this._firestore),s=Gm(i.converter,t,r),a=Um(this._dataReader,"Transaction.set",i._key,s,i.converter!==null,r);return this._transaction.set(i._key,a),this}update(e,t,r,...i){let s=Li(e,this._firestore),a;return a=typeof(t=Ue(t))=="string"||t instanceof Lr?Vv(this._dataReader,"Transaction.update",s._key,t,r,i):Ov(this._dataReader,"Transaction.update",s._key,t),this._transaction.update(s._key,a),this}delete(e){let t=Li(e,this._firestore);return this._transaction.delete(t._key),this}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Dl=class extends kl{constructor(e,t){super(e,t),this._firestore=e}get(e){let t=Li(e,this._firestore),r=new Ur(this._firestore);return super.get(e).then((i=>new gn(this._firestore,r,t._key,i._document,new dn(!1,!1),t.converter)))}};function Ke(n,e,t){n=St(n,Yt);let r={...qv,...t};return(function(s){if(s.maxAttempts<1)throw new H(F.INVALID_ARGUMENT,"Max attempts must be at least 1")})(r),(function(s,a,c){let l=new It;return s.asyncQueue.enqueueAndForget((async()=>{let h=await Pv(s);new wl(s.asyncQueue,h,c,a,l).ju()})),l.promise})(as(n),(i=>e(new Dl(n,i))),r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Gr(){return new Al("serverTimestamp")}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */(function(e,t=!0){(function(i){Br=i})(ur),un(new mt("firestore",((r,{instanceIdentifier:i,options:s})=>{let a=r.getProvider("app").getImmediate(),c=new Yt(new Wc(r.getProvider("auth-internal")),new Jc(a,r.getProvider("app-check-internal")),(function(h,_){if(!Object.prototype.hasOwnProperty.apply(h.options,["projectId"]))throw new H(F.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Eo(h.options.projectId,_)})(a,i),a);return s={useFetchStreams:t,...s},c._setSettings(s),c}),"PUBLIC").setMultipleInstances(!0)),bt(Cf,kf,e),bt(Cf,kf,"esm2020")})();var Wm=ec({projectId:"trnasfer-2982c",authDomain:"trnasfer-2982c.firebaseapp.com",apiKey:"AIzaSyB8Yla5zv0r2i8pVqVVPB7W78feo69i99c",appId:"1:285593725279:web:a89cd45fadb20817416eea"},"transfer-academy"),Se=Mm(Wm),Hm=/\/kiosk(\.html)?$/.test(location.pathname),$r=Cc(Wm,{persistence:Hm?xc:Oc}),Zn=["\uBD80\uD3C9","\uAC15\uB0A8","\uC2E0\uCD0C","\uB178\uC6D0","\uC678\uBD80\uC0DD"],Me=(n,e,t)=>Xt(Se,"academy",n,e,t),st=()=>new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Seoul"}).format(new Date),vn=n=>new Date((n?.toMillis()??Date.now())+324e5).toISOString().slice(0,19);function te(n,e){if(!n)throw Error(e)}var Tt=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),e=>e.toString(16).padStart(2,"0")).join("");async function Ft(n){let e=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(n));return Array.from(new Uint8Array(e),t=>t.toString(16).padStart(2,"0")).join("")}var ca=n=>String(n||"").normalize("NFC").replace(/\s+/g,"").toLowerCase(),us=n=>/^\d{4}$/.test(n||"");function ua(n){let e=r=>us(r.tail)?"n:"+ca(r.name)+":"+r.tail:null,t=new Map;for(let r of n){let i=e(r);i&&t.set(i,(t.get(i)||0)+1)}return n.map(r=>{let i=e(r);return i&&t.get(i)===1?i:r.pin})}var la=n=>"kiosk|"+n,ls=(n,e)=>Ft(n.link?[n.link,n.date,n.code,e].join(":"):n.room+":"+e),fe=null,it=new Map,aa=[];function At(n){return te(Zn.includes(n)&&(fe?.branch===n||fe?.branch==="\uBCF8\uBD80"),"\uB2F4\uB2F9 \uBD84\uC6D0\uC744 \uD655\uC778\uD558\uC138\uC694."),n}function ha(n){let e=it.get(n);return te(e,"\uD559\uC0DD \uBA85\uB2E8\uC744 \uB2E4\uC2DC \uD655\uC778\uD574 \uC8FC\uC138\uC694."),At(e.branch),e}function Et(n,e,t){n.events.unshift({category:e,note:t,actor:fe.login,day:vn(),branch:n.branch})}function jv(){window.dispatchEvent(new Event("academy-changed"))}function Xn(n){if(n.code==="permission-denied")sessionStorage.setItem("academy-issue","\uC811\uADFC \uAD8C\uD55C\uC774 \uBCC0\uACBD\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uB85C\uADF8\uC778\uD574 \uC8FC\uC138\uC694."),Kr().then(()=>location.replace("./"));else{let e=document.querySelector("#notice,#feedback");e&&(e.textContent="\uB3D9\uAE30\uD654\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694. "+n.message)}}async function zv(n){await Ke(Se,async e=>{let t=(await e.get(n)).data();if(!t?.pending)return;let r=n.parent.parent.id,i=Me(r,"students",t.id),s=(await e.get(i)).data(),a=(await e.get(Me(r,"lessons",t.lesson))).data();te(s&&s.classroom===t.classroom&&a.room===t.room,"\uBC18 \uBCC0\uACBD \uC804 \uC81C\uCD9C \uB0B4\uC5ED\uC744 \uD655\uC778\uD558\uC138\uC694.");let c=t.date;s.attendance.some(h=>h.date===c&&h.lesson===t.classroom&&h.branch===r)||(s.attendance.unshift({date:c,lesson:t.classroom,branch:r,state:"\uCD9C\uC11D",arrived:vn(t.arrived)}),Et(s,"\uCD9C\uC11D",c+" "+t.classroom+(a.link?" \xB7 \uAD50\uC2E4 \uC778\uC99D":" \xB7 \uAC1C\uC778 \uC785\uC2E4\uBC88\uD638")));let l={pending:!1,answers:[]};if(t.answers.length){let h=a.bank&&JSON.parse(a.bank),_=jd(t.questions,t.answers,h?{groups:h}:{key:a.key}),I=_.map(B=>B.word),A=Math.round(100*(t.questions.length-I.length)/t.questions.length);t.scores.push(A),h&&A<t.cutoff&&(l.questions=Vs(h,t.questions));let P=!!h||A>=t.cutoff;l.review=_.map(B=>({word:B.word,chosen:B.chosen,answer:P?B.answer:null}));let R=Object.fromEntries(_.filter(B=>B.answer).map(B=>[B.word,B.answer]));s.grades.unshift({kind:"\uB370\uC77C\uB9AC",subject:"\uC5B4\uD718",date:c,branch:r,lesson:t.lesson,title:t.classroom+" \uC5B4\uD718 \uB370\uC77C\uB9AC",attempt:t.scores.length,score:A,maximum:100,origin:"\uC790\uB3D9 \uCC44\uC810",submitted:vn(t.submitted),wrong:I,meanings:R}),Et(s,"\uB370\uC77C\uB9AC",c+" "+t.scores.length+"\uCC28 "+A+"\uC810")}e.set(i,s),e.update(n,{...l,scores:t.scores,canSubmit:!!t.questions.length&&(t.scores.at(-1)??-1)<t.cutoff})})}async function Gv(n){return new Promise((e,t)=>{let r=!1,i=Yn(Se,"academy",n,"students");aa.push(Pt(i,{includeMetadataChanges:!0},a=>{if(!(a.metadata.fromCache||a.metadata.hasPendingWrites)){for(let[c,l]of it)l.branch===n&&it.delete(c);for(let c of a.docs)it.set(c.id,c.data());r&&jv(),r=!0,e()}},a=>r?Xn(a):t(a)));let s=ia(Yn(Se,"academy",n,"seats"),sa("pending","==",!0));aa.push(Pt(s,a=>{for(let c of a.docChanges())c.type!=="removed"&&zv(c.doc.ref).catch(Xn)},Xn))})}async function Kr(){for(;aa.length;)aa.pop()();fe=null,it.clear(),await Nc($r)}async function Qm({login:n,password:e}){await Kr();try{await Dc($r,n.trim().toLowerCase()+"@transfer-ops.invalid",e)}catch(t){throw Error(t.code==="auth/too-many-requests"?"\uC7A0\uC2DC \uD6C4 \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694.":"\uC544\uC774\uB514\uC640 \uC554\uD638\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.")}}async function Jm(n){let e=$r.currentUser;te(e,"\uC774\uBBF8 \uB85C\uADF8\uC544\uC6C3\uB418\uC5C8\uC2B5\uB2C8\uB2E4.");try{await kc(e,jt.credential(e.email,String(n||"")))}catch(t){throw Error(t.code==="auth/too-many-requests"?"\uC7A0\uC2DC \uD6C4 \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694.":"\uC554\uD638\uAC00 \uB2E4\uB985\uB2C8\uB2E4.")}}async function Ym(){if(await $r.authStateReady(),!$r.currentUser)return{staff:null};try{if(fe=(await vt(Xt(Se,"academyStaff",$r.currentUser.uid))).data(),te(fe?.active,"\uB4F1\uB85D\uB41C \uACC4\uC815\uC744 \uD655\uC778\uD558\uC138\uC694."),fe.kiosk)return te(Zn.includes(fe.branch),"\uD0DC\uBE14\uB9BF \uBD84\uC6D0\uC744 \uD655\uC778\uD558\uC138\uC694."),{staff:null,kiosk:{login:fe.login,branch:fe.branch}};te(!Hm,"\uC785\uAD6C \uD0DC\uBE14\uB9BF \uC804\uC6A9 \uACC4\uC815\uC73C\uB85C \uB85C\uADF8\uC778\uD558\uC138\uC694.");let n=fe.branch==="\uBCF8\uBD80"?Zn:[At(fe.branch)];return await Promise.all(n.map(Gv)),{staff:{login:fe.login,branch:fe.branch},branches:n,dailyBranches:[]}}catch(n){throw await Kr(),Error(/태블릿/.test(n.message)?n.message:"\uBD84\uC6D0 \uB4F1\uB85D\uACFC \uB124\uD2B8\uC6CC\uD06C \uC5F0\uACB0\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.")}}function Xm(n){return new URL("../daily/",location.href).href+"#"+fe.dailyKey+"&scope="+n}globalThis.DiaryExams=(()=>{let n=c=>c.replace(/\s/g,"").replace(/\(예정\)$/,"").replace("\uB300\uD559\uAD50","\uB300").replace("\uC5EC\uC790\uB300","\uC5EC\uB300").replace("\uD55C\uAD6D\uC678\uAD6D\uC5B4\uB300","\uD55C\uAD6D\uC678\uB300").replace("\uC11C\uC6B8\uACFC\uD559\uAE30\uC220\uB300","\uC11C\uC6B8\uACFC\uAE30\uB300").replace(/한양대(?:\(?에리카\)?|\(?ERICA\)?)/i,"\uD55C\uC591\uB300(ERICA)");function e(c,l){let h=n(c.school),_=n(l.name),I=h.split("(")[0],A=(h.match(/\((.+)\)/)?.[1]||c.campus).replace("\uCEA0\uD37C\uC2A4","").trim();if(I!==_.split("(")[0])return!1;let P=_.match(/\((.+)\)/)?.[1];return I==="\uD55C\uC591\uB300"?P===(/에리카|ERICA|안산/i.test(A)?"ERICA":"\uC11C\uC6B8"):I==="\uC0C1\uBA85\uB300"?!!A&&P===A:I==="\uD64D\uC775\uB300"&&A==="\uC138\uC885"&&l.tags.includes("\uD544\uAE30")&&l.detail.includes("\uC11C\uC6B8\uCEA0\uD37C\uC2A4")||I==="\uAC74\uAD6D\uB300"&&/글로컬|충주/.test(A)||I==="\uC5F0\uC138\uB300"&&/미래|원주/.test(A)?!1:!P||P===A||!A&&["\uC11C\uC6B8","\uC8FD\uC804"].includes(P)}let t=c=>Number(c.slice(0,2))*60+Number(c.slice(3)),r=c=>String(Math.floor(c/60)).padStart(2,"0")+":"+String(c%60).padStart(2,"0"),i=([c,l])=>r(c)+"\u2013"+r(l);function s(c,l){let h=n(c.name),_=l.department,I=c.detail,A=l.field;if(!c.tags.some(q=>["\uD544\uAE30","\uBA74\uC811","\uC2E4\uAE30"].includes(q)))return;if(!c.tags.includes("\uD544\uAE30")){if(/군위탁편입|군위탁 편입학|군위탁 면접 영상|북한이탈주민 전형만/.test(I)||/^(의학과|약학과|간호학과|체육학과|ICT디자인학부|음악학과|디자인학과|건축학부 건축학전공)( 면접|\n|$)/.test(I)&&!_.includes(I.split(/[\n ]/)[0].replace(/학[과부]$/,""))||h==="\uC138\uC885\uB300"&&I==="\uCCB4\uC721\uD559\uACFC"&&!_.includes("\uCCB4\uC721")||h==="\uC0BC\uC721\uB300"&&/^(미술|체육|음악)/.test(I)&&!_.includes(I.slice(0,2))||h==="\uD55C\uC131\uB300"&&/동양화·서양화·한국무용/.test(I)&&!/동양화|서양화|한국무용/.test(_)||h==="\uC911\uC559\uB300"&&/약학부·우선선발/.test(I)&&!_.includes("\uC57D\uD559")||h==="\uC544\uC8FC\uB300"&&/자동차특성화/.test(I)&&!/의학|간호|약학|기계/.test(_)||h==="\uC131\uADE0\uAD00\uB300"&&/학사 컴퓨터교육/.test(I)&&l.track==="\uD559\uC0AC"&&!_.includes("\uCEF4\uD4E8\uD130\uAD50\uC721")||h==="\uB355\uC131\uC5EC\uB300"&&/동·서양화/.test(I)&&!/동양화|서양화|미술/.test(_)||h==="\uACBD\uD76C\uB300"&&/의·약학/.test(I)&&!/의학|약학/.test(_)||h==="\uACBD\uD76C\uB300"&&/예술/.test(I)&&!/예술|음악|디자인|미술/.test(_))return;if(!I.startsWith("ICT\uB514\uC790\uC778\uD559\uBD80"))return null}if(h==="\uAC00\uD1A8\uB9AD\uB300"&&I.includes("\uC2E0\uD559\uACFC")&&/신학과 제외/.test(I)===_.includes("\uC2E0\uD559\uACFC")||h==="\uC138\uC885\uB300"&&I.includes("\uCC3D\uC758\uC18C\uD504\uD2B8")&&/창의소프트학부 제외/.test(I)===_.includes("\uCC3D\uC758\uC18C\uD504\uD2B8")||h==="\uB2E8\uAD6D\uB300(\uC8FD\uC804)"&&/^(인문|자연)/.test(I)&&["\uC778\uBB38","\uC790\uC5F0"].includes(A)&&!I.startsWith(A)&&!/체육교육/.test(_))return;if(/예정|미실시 가능/.test(c.name+I))return null;if(h==="\uC131\uADE0\uAD00\uB300"&&["\uC778\uBB38","\uC790\uC5F0"].includes(A)){let q=I.match(/인문\s*(\d\d:\d\d)\s*·\s*자연\s*(\d\d:\d\d)\s*·\s*각\s*(\d+)분/);if(q){let O=t(q[A==="\uC778\uBB38"?1:2]);return[O,O+Number(q[3])]}}let P=I.split(`
`).filter(q=>!/^.*(?:입실|서류|제출|출력|도착|공지)/.test(q.split(/\d\d:\d\d/)[0])&&!/도착 마감|제출 시작|수험표 출력/.test(q));if(h==="\uC11C\uAC15\uB300"&&P.some(q=>q.includes("\uD559\uC0AC")))P=P.filter(q=>q.includes(A)&&q.includes(l.track));else if(P.some(q=>q.startsWith("\uC778\uBB38"))&&P.some(q=>q.startsWith("\uC790\uC5F0"))){let q=h==="\uD55C\uC591\uB300(\uC11C\uC6B8)"&&/간호.*야/.test(_)?"\uC778\uBB38":A;P=P.filter(O=>O.startsWith(q))}let R=P.flatMap(q=>[...q.matchAll(/([01]\d:\d\d|2[0-3]:\d\d)\s*[~–-]\s*([01]\d:\d\d|2[0-3]:\d\d)/g)]);if(R.length!==1||/이내|선택|약학전공 제외/.test(I))return null;let[,B,M]=R[0];return t(B)<t(M)?[t(B),t(M)]:null}function a(c,l){let h=l.map(R=>{let[B,M,q,O,U]=R.split("|");return{school:B,campus:M,department:q,field:O,track:U}}),_=new Set,I=[],A=new Map,P=new Map;for(let R of c){let B=h.filter(U=>e(U,R));if(!B.length)continue;let M=[];for(let U of B){_.add(U);let L=s(R,U);L!==void 0&&M.push({range:L,row:U})}if(R.tags.some(U=>["\uD544\uAE30","\uC2E4\uAE30","\uBA74\uC811"].includes(U))&&!M.length&&R.tags.every(U=>["\uD544\uAE30","\uC2E4\uAE30","\uBA74\uC811"].includes(U)))continue;let O={...R,applications:B,tests:M};I.push(O),M.length&&(A.has(R.date)||A.set(R.date,[]),A.get(R.date).push(O))}for(let[R,B]of A){let M=0,q=new Set,O=new Set;for(let[U,L]of B.entries())for(let N of B.slice(U+1))if(L.name!==N.name){q.add(L.name),q.add(N.name);for(let v of L.tests)for(let m of N.tests){let d=v.range,f=m.range,y=2;if(d&&f){let g=Math.max(d[0],f[0]),T=Math.min(d[1],f[1]);y=g<T?3:1,y===3&&O.add(L.name+" \xB7 "+N.name+" "+i([g,T]))}M=Math.max(M,y);for(let g of[L,N])g.level=Math.max(g.level||0,y)}}M&&P.set(R,{level:M,names:[...q],overlaps:[...O]})}return{items:I,warnings:P,missing:h.filter(R=>!_.has(R)),rows:h}}return{plan:a,span:i}})();var Wr="2027",da={directory:"diaryDirectory"+Wr,shares:"diaryShares"+Wr,views:"diaryViews"+Wr},Zm=()=>new Date(Wr+"-04-01T00:00:00Z");var eg=new TextEncoder,$v=n=>Array.from(new Uint8Array(n),e=>e.toString(16).padStart(2,"0")).join(""),tg=async n=>$v(await crypto.subtle.digest("SHA-256",eg.encode(n)));async function ng(n){let{choices:e,token:t,calendar:r}=n,{events:i,basis:s}=JSON.parse(r),{items:a,warnings:c,missing:l}=globalThis.DiaryExams.plan(i,e),h=a.map(({date:M,name:q,tags:O,detail:U,tests:L,level:N})=>({date:M,name:q,tags:O,detail:U,level:N,times:[...new Set(L.filter(v=>v.range).map(v=>globalThis.DiaryExams.span(v.range)))]})),_=eg.encode(JSON.stringify({events:h,warnings:[...c],basis:s,missing:[...new Set(l.map(M=>M.school))]})),I=crypto.getRandomValues(new Uint8Array(12)),A=await crypto.subtle.importKey("raw",Uint8Array.from(t.match(/../g),M=>parseInt(M,16)),"AES-GCM",!1,["encrypt"]),P=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:I},A,_)),R=new Uint8Array(12+P.length);R.set(I),R.set(P,12);let B="";for(let M=0;M<R.length;M+=8192)B+=String.fromCharCode(...R.subarray(M,M+8192));return{body:btoa(B),until:Zm()}}var fa;function rg(){return te(fe,"\uBD84\uC6D0 \uB85C\uADF8\uC778 \uD6C4 \uC774\uC6A9\uD574 \uC8FC\uC138\uC694."),fa||(fa=Promise.all((fe.branch==="\uBCF8\uBD80"?["\uAC15\uB0A8","\uBD80\uD3C9","\uC2E0\uCD0C","\uB178\uC6D0","\uC678\uBD80\uC0DD","\uC2DC\uC5F0"]:[fe.branch,"\uC2DC\uC5F0"]).map(async n=>{let e=await vt(Xt(Se,da.directory,n));return te(e.exists(),"\uC9C0\uC6D0 \uBA85\uB2E8\uC774 \uC544\uC9C1 \uC900\uBE44\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4."),Object.entries(e.data().members).map(([t,r])=>({id:t,...r,branch:n}))})).then(n=>n.flat().sort((e,t)=>e.name.localeCompare(t.name,"ko"))).catch(n=>{throw fa=null,n})),fa}var ig=n=>ia(Yn(Se,"cycles",Wr,"students",n,"applications"),sa("confirmed","==",!0)),sg=n=>[...new Set(n.docs.map(e=>{let t=e.data();return[t.school,t.campus,t.department,t.field,t.track].join("|")}))];function Kv(n,e,t){return te(fe&&/^[a-f0-9]{64}$/.test(n),"\uD559\uC0DD\uC744 \uB2E4\uC2DC \uC120\uD0DD\uD574 \uC8FC\uC138\uC694."),Pt(ig(n),{includeMetadataChanges:!0},r=>{!r.metadata.hasPendingWrites&&!r.metadata.fromCache&&e(sg(r))},t)}async function Wv(n,e,t){te((await rg()).some(s=>s.id===n),"\uB2F4\uB2F9 \uD559\uC0DD\uC744 \uD655\uC778\uD558\uC138\uC694.");let r=Xt(Se,da.shares,n),i=async s=>Xt(Se,da.views,await tg(s));return Ke(Se,async s=>{let a=(await s.get(r)).data();if(e==="revoke"){a&&(s.delete(await i(a.token)),s.delete(r));return}let c=sg(await oa(ig(n)));te(c.length,"\uC9C0\uC6D0 \uD655\uC815 \uD6C4 \uBC1C\uAE09\uD558\uC138\uC694.");let l=a?.token||Tt(32),h={token:l,choices:c,calendar:JSON.stringify(t)};return s.set(r,h),s.set(await i(l),await ng(h)),new URL("../schedule/#"+l,location.href).href})}var og={roster:rg,watch:Kv,share:Wv};var Ig=ad(lg());var sh=3e4,pa=new Map;function Hv(n,e,t){let r=pa.get(n);(!r||r.nonce!==e)&&pa.set(n,{nonce:e,fresh:t,at:Date.now()})}var hg=n=>Me(n,"kiosk","config"),oh=(n,e=st())=>Me(n,"kiosk",e);function Qv(n){let e;do e=String(1e5+parseInt(Tt(4),16)%9e5);while(e===n);return e}var ih=new Map;async function er(n,{fresh:e=!1}={}){At(n);let t=ih.get(n);if(!e&&t&&Date.now()-t.at<6e4)return t.value;let r;try{r=(await vt(hg(n))).data()||{enabled:!1}}catch(i){if(i.code!=="permission-denied")throw i;r={enabled:!1,unavailable:!0}}return ih.set(n,{value:r,at:Date.now()}),r}async function dg(n,e){return At(n),te(fe.branch===n,"\uC18C\uC18D \uBD84\uC6D0\uC5D0\uC11C \uC124\uC815\uD558\uC138\uC694."),await $m(hg(n),{enabled:!!e,by:fe.login,at:be.now()}),ih.set(n,{value:{enabled:!!e},at:Date.now()}),{enabled:!!e}}async function fg(n){if(!(await er(n,{fresh:!0})).enabled)return null;let e=oh(n);return Ke(Se,async t=>{let r=(await t.get(e)).data();if(r)return r.code;let i=Qv();return t.set(e,{date:st(),code:i,nonce:Tt(8),prev:"",prev2:"",rotated:Gr()}),i})}function pg(n,e,t=Xn){te(fe&&(fe.branch===n||fe.branch==="\uBCF8\uBD80"),"\uB2F4\uB2F9 \uBD84\uC6D0\uC744 \uD655\uC778\uD558\uC138\uC694.");let r=st(),i=null,s=()=>{i?.();let c=!0;i=Pt(oh(n,r),l=>{let h=l.data();h?.nonce&&Hv(n,h.nonce,!c),c=!1,e(h?{date:r,code:h.code,nonce:h.nonce}:{date:r})},t)};s();let a=setInterval(()=>{st()!==r&&(r=st(),s())},6e4);return()=>{i?.(),clearInterval(a)}}async function mg(n){te(fe&&(fe.kiosk?fe.branch===n:At(n)),"\uB2F4\uB2F9 \uBD84\uC6D0\uC744 \uD655\uC778\uD558\uC138\uC694.");let e=oh(n),t=null;await Ke(Se,async r=>{t=null;let i=(await r.get(e)).data();if(!i)return;let s=pa.get(n);s&&s.fresh&&s.nonce===i.nonce&&Date.now()-s.at<sh-5e3||(t=Tt(8),r.update(e,{nonce:t,prev:i.nonce,prev2:i.prev||"",rotated:Gr()}))}),t&&pa.set(n,{nonce:t,fresh:!0,at:Date.now()})}var Hr="",gg,Oe,hs,ah,ch=[];function vg(n){let e=(0,Ig.default)(0,"M");return e.addData(n),e.make(),e.createDataURL(5,20)}var _g=n=>n.book+" \xB7 "+n.unit+" "+n.start+"~"+n.end;function Eg(n,e,t){let r=t?e:n;return new Map(ua(r).map((i,s)=>[r[s].id,i]))}async function yg(n,e,t,r){let i=r?!!Oe.kiosk:(await er(n)).enabled,s=Eg(e,t,i),a=r&&Array.isArray(Oe.byName)?new Set(Oe.byName):null;return c=>{let l=!!s.get(c.id)?.startsWith("n:"),h=us(c.tail);return{entry:(a?a.has(c.id):l)?"name":"pin",tail:h,dup:h&&!l}}}var tr=n=>!!(n?.bank||n?.key?.length);function Yv(n){let e;do e=String(1e5+parseInt(Tt(4),16)%9e5);while(e===n);return e}function wg(n,e){te(n?.format==="eduwill.daily.v1"&&n.groups.includes(e)&&Array.isArray(n.tests),"\uB370\uC77C\uB9AC \uCD9C\uC81C \uD30C\uC77C\uC744 \uD655\uC778\uD558\uC138\uC694.");let t=n.tests.filter(r=>r.group===e);return te(t.length&&t.every(r=>r.day>=n.first&&r.day<=n.last&&r.words.length>0&&r.words.length<=30&&r.words.every(i=>i.length===2&&i.every(s=>typeof s=="string"&&s.trim()))),"\uC2DC\uD5D8\uC9C0\uC758 \uBC18\uACFC \uBB38\uD56D\uC744 \uD655\uC778\uD558\uC138\uC694."),t}async function Xv(n,e){if(Hr===n.path)return;gg?.(),Hr=n.path,ch=[],hs=null,Oe=null,ah=null;let t=()=>window.dispatchEvent(new Event("academy-changed")),r=(s,a)=>new Promise((c,l)=>{let h=!1,_=Pt(s,{includeMetadataChanges:!0},I=>{I.metadata.fromCache||I.metadata.hasPendingWrites||(Hr===n.path&&a(I.data()),h&&t(),h=!0,c())},I=>h?Xn(I):l(I));i.push(_)}),i=[];gg=()=>i.forEach(s=>s()),await Promise.all([r(n,s=>Oe=s),r(e,s=>hs=s&&JSON.parse(s.tests))])}async function Tg(n,e){let{classroom:t,date:r}=e,i=At(e.branch),s=[...it.values()].filter(d=>d.branch===i&&d.status==="\uB4F1\uB85D");if(n==="rooms")return[...new Set(s.map(d=>d.classroom))].sort();let a=s.filter(d=>d.classroom===t);te(t&&r,"\uC218\uAC15\uBC18\uACFC \uB0A0\uC9DC\uB97C \uC120\uD0DD\uD558\uC138\uC694.");let c=await Ft(t+"|"+r),l=Me(i,"lessons",c),h=Me(i,"plans",c);if(n==="sync"){te(e.group===t&&e.plan.branch===i,"\uBD84\uC6D0\uACFC \uBC18\uC774 \uC77C\uCE58\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.");let d=wg(e.plan,t);return Hr!==l.path?{state:"current"}:(ch=d.filter(f=>f.day===r),ah=e.batch,{state:hs?"manual":"linked"})}if(n==="plan"){let d=wg(e.plan,e.group),f=[...new Set(d.map(g=>g.day))];te(f.length<=200,"\uD55C \uB2EC \uBD84\uB7C9\uC529 \uC5F0\uACB0\uD558\uC138\uC694.");let y=await Promise.all(f.map(async g=>[Me(i,"plans",await Ft(t+"|"+g)),g]));return Ke(Se,async g=>{for(let[T,E]of y)g.set(T,{tests:JSON.stringify(d.filter(Q=>Q.day===E))})})}if(te(n==="board"||r===st(),"\uC624\uB298 \uC218\uC5C5\uC5D0\uC11C \uC9C4\uD589\uD558\uC138\uC694."),n==="pin"){let d=ha(e.student);te(a.includes(d),"\uBC18\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.");let f=(await yg(i,a,s,Hr===l.path&&!!Oe?.opened))(d);return{pin:d.pin,tail:d.tail||"",...f}}n==="board"&&await Xv(l,h),te(Hr===l.path,"\uC120\uD0DD\uD55C \uBC18\uC744 \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694.");let _=hs||ch,I=(await Ft("class-v2|"+i+"|"+t)).slice(0,40);if(n==="board"){let d=!!Oe?.opened&&st()===r,f=new URL("student.html",location.href),y=d&&!Oe.link;f.search=new URLSearchParams(y?{branch:i,room:Oe.room}:{branch:i,room:I,v:"2"});let g=await yg(i,a,s,d);return{people:a.map(E=>{let Q=E.attendance.find(G=>G.lesson===t&&G.date===r&&G.branch===i)?.state,K=E.grades.filter(G=>G.date===r&&G.kind==="\uB370\uC77C\uB9AC"&&G.subject==="\uC5B4\uD718"&&(G.lesson?G.lesson===c:G.branch===i)).sort((G,de)=>G.attempt-de.attempt).map(G=>100*G.score/G.maximum),oe=K.length?K.at(-1)>=(Oe?.cutoff??80)?"\uD1B5\uACFC":"\uC7AC\uC2DC\uD5D8":tr(Oe)?"\uBBF8\uC751\uC2DC":"\uC2DC\uD5D8 \uC804";return{id:E.id,name:E.name,attendance:Q,state:oe,scores:K.map(G=>Math.round(G*10)/10),...g(E)}}),opened:d,today:st(),entry:f.href,code:d?Oe.code:null,legacy:y,kiosk:d&&!!Oe.kiosk,started:!!Oe&&Oe.date===r,published:tr(Oe),ranges:tr(Oe)?Oe.ranges:_.map(_g),cutoff:Oe?.cutoff}}te(["open","publish","close"].includes(n)&&a.length,"\uB4F1\uB85D\uC0DD\uACFC \uC218\uC5C5\uC744 \uD655\uC778\uD558\uC138\uC694.");let A=n==="open"?Tt(20):Oe?.room;te(A,"\uBA3C\uC800 \uCD9C\uC11D\uC744 \uC5F4\uC5B4 \uC8FC\uC138\uC694.");let P=n==="open"?await fg(i):null,R=n==="open"?{link:I,room:A,date:r,code:P||Yv(Oe?.code),kiosk:!!P}:Oe,B=Eg(a,s,R.kiosk),M=R.kiosk?{...R,link:la(i)}:R,q=n!=="open"&&R.seatIds?R.seatIds:{},O=n!=="open"&&!R.seatIds,U=d=>O?d.pin:B.get(d.id),L=await Promise.all(a.map(d=>q[d.id]||ls(M,U(d)))),N=a.filter(d=>q[d.id]?(R.byName||[]).includes(d.id):U(d).startsWith("n:")).map(d=>d.id),v=L.map(d=>Me(i,"seats",d)),m=n!=="close"&&!tr(Oe)?await Bd(_,hs?null:ah,fe.dailyKey):[];await Ke(Se,async d=>{let f=(await d.get(l)).data();if(te(n==="open"?!f?.opened:f?.opened&&f.room===A,"\uB2E4\uB978 PC\uC5D0\uC11C \uC218\uC5C5 \uC0C1\uD0DC\uAC00 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4."),n==="close"){d.update(l,{opened:!1});return}let y=tr(f)?f.cutoff:e.cutoff;te(Number.isInteger(y)&&y>=1&&y<=100,"\uD1B5\uACFC \uAE30\uC900\uC744 \uD655\uC778\uD558\uC138\uC694."),te(n!=="publish"||!tr(f)&&m.length,"\uC2DC\uD5D8\uC9C0 \uC5F0\uACB0 \uC0C1\uD0DC\uB97C \uD655\uC778\uD558\uC138\uC694.");let g=f?.bank?JSON.parse(f.bank):m,T=!!f?.key?.length,E=new Date(r+"T00:00:00+09:00").getTime()+864e5,Q=await Promise.all(a.map(de=>d.get(Me(i,"students",de.id)))),K=f?await Promise.all(a.map(async de=>d.get(Me(i,"seats",f.seatIds?.[de.id]||await ls(f,de.pin))))):[],oe={opened:!0,until:be.fromMillis(E),classroom:t,date:r,room:A,cutoff:y,ranges:tr(f)?f.ranges:_.map(_g),seatIds:Object.fromEntries(a.map((de,ne)=>[de.id,L[ne]])),byName:N};R.link&&Object.assign(oe,{link:I,code:R.code}),R.kiosk&&(oe.kiosk=!0),T?Object.assign(oe,{questions:f.questions,key:f.key}):g.length&&(oe.bank=JSON.stringify(g)),d.set(l,oe);let G=[];Q.forEach((de,ne)=>{let ae=de.data(),J=K[ne]?.data();te(ae?.classroom===t&&!J?.pending,"\uBA85\uB2E8 \uBCC0\uACBD \uB610\uB294 \uCC44\uC810 \uC911\uC785\uB2C8\uB2E4. \uC7A0\uC2DC \uD6C4 \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694.");let Te=J?.scores||[],we=T?f.questions:J?.questions.length?J.questions:Vs(g,G);G=we,d.set(v[ne],{id:ae.id,name:ae.name,room:A,classroom:t,date:r,lesson:c,cutoff:y,link:I,questions:we,scores:Te,arrived:J?.arrived||null,submitted:J?.submitted||null,pending:!1,answers:[],canSubmit:!!we.length&&(Te.at(-1)??-1)<y})})}),Oe=(await vt(l)).data()}var ds=new URLSearchParams(location.search),nr=ds.get("room"),ma=ds.get("branch"),ga,uh=!1;function lh(n){let e=n.scores.length+1,t=sessionStorage.getItem("attempt:"+nr)===n.room+":"+e;return{id:n.id,name:n.name,day:n.date,classLabel:ma+" "+n.classroom,title:n.questions.length?"\uC5B4\uD718 \uB370\uC77C\uB9AC":"",room:n.link||nr,opened:!0,count:n.questions.length,arrived:vn(n.arrived),submitted:n.submitted?vn(n.submitted):null,scores:n.scores,cutoff:n.cutoff,pending:n.pending,review:n.pending?[]:n.review||[],attempt:t&&n.canSubmit&&!n.pending?{id:e,number:e,questions:n.questions}:null}}function Zv(n){ga?.(),ga=Pt(n,{includeMetadataChanges:!0},e=>{e.metadata.fromCache||e.metadata.hasPendingWrites||uh||window.dispatchEvent(new CustomEvent("academy-student",{detail:lh(e.data())}))},()=>{ga=null,window.dispatchEvent(new Event("academy-closed"))})}function eE(n,e){return(String(n?.pin||"").startsWith("n:")?"\uC774\uB984\xB7\uC804\uD654\uBC88\uD638 \uB4B7 4\uC790\uB9AC\uB85C \uC624\uB298 \uC218\uC5C5\uC744 \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uD655\uC778\uD558\uACE0, \uB9DE\uAC8C \uC785\uB825\uD588\uB2E4\uBA74 \uC120\uC0DD\uB2D8\uAED8 \uB9D0\uC500\uD574 \uC8FC\uC138\uC694(\uB4B7\uC790\uB9AC \uBBF8\uB4F1\uB85D\xB7\uBC88\uD638 \uBCC0\uACBD \uB4F1).":"\uC785\uC2E4\uBC88\uD638\uC640 \uAD50\uC2E4 \uC778\uC99D\uBC88\uD638\uB97C \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694.")+(e?" \uC624\uB298 \uBC18\uBCC4 QR\uB85C \uCD9C\uC11D\uC744 \uC5F0 \uBC18\uC774\uBA74 \uAD50\uC2E4 \uD654\uBA74\uC758 QR\uC744 \uC2A4\uCE94\uD558\uC138\uC694.":ds.get("v")==="2"?" \uC785\uAD6C \uD0DC\uBE14\uB9BF\uC744 \uC4F0\uB294 \uBD84\uC6D0\uC740 \uD0DC\uBE14\uB9BF QR\uC744 \uC2A4\uCE94\uD558\uC138\uC694.":"")}async function Ag(n,e,t){let r=n==="join",i=r&&ds.get("v")==="2"&&/^[0-9a-f]{16}$/.test(e?.nonce||"");if(te(Zn.includes(ma)&&(i||/^[0-9a-f]{40}$/.test(nr)),"\uC120\uC0DD\uB2D8\uC774 \uC5F0 \uC624\uB298 \uC785\uC2E4 QR\uC744 \uD655\uC778\uD558\uC138\uC694."),r){let a=ds.get("v")==="2";a&&te(/^\d{6}$/.test(e.code),"\uAD50\uC2E4\uC5D0 \uD45C\uC2DC\uB41C \uC778\uC99D\uBC88\uD638 6\uC790\uB9AC\uB97C \uC785\uB825\uD558\uC138\uC694.");let c=i?{link:la(ma),date:st(),code:e.code}:a?{link:nr,date:st(),code:e.code}:{room:nr};t=await ls(c,e.pin.trim().toLowerCase()),sessionStorage.removeItem("attempt:"+nr)}te(/^[a-f0-9]{64}$/.test(t),"\uB2E4\uC2DC \uC785\uC2E4\uD558\uC138\uC694.");let s=Me(ma,"seats",t);uh=!0;try{let a=null;(r||n==="student/submit")&&await Ke(Se,async l=>{let h=await l.get(s).then(_=>_.data(),_=>{if(_.code==="permission-denied")return null;throw _});if(!h)throw Error(r?eE(e,i):"\uC624\uB298 \uC785\uC2E4\xB7\uC751\uC2DC\uAC00 \uB9C8\uAC10\uB418\uC5C8\uC2B5\uB2C8\uB2E4.");if(r){h.arrived||l.update(s,{arrived:Gr(),pending:!0,.../^[0-9a-f]{16}$/.test(e.nonce||"")?{nonce:e.nonce}:{}}),a=h.arrived?h:{...h,arrived:be.now(),pending:!0};return}te(!h.pending&&h.canSubmit&&e.attemptId===h.scores.length+1,"\uC774\uBBF8 \uCC98\uB9AC\uD55C \uB2F5\uC548\uC785\uB2C8\uB2E4."),l.update(s,{answers:e.answers,pending:!0,submitted:Gr()}),a={...h,answers:e.answers,pending:!0,submitted:be.now()}});let c=a||(await vt(s)).data();return n==="student/start"&&(te(!c.pending&&c.canSubmit,"\uC751\uC2DC \uC0C1\uD0DC\uB97C \uD655\uC778\uD558\uC138\uC694."),sessionStorage.setItem("attempt:"+nr,c.room+":"+(c.scores.length+1))),(!ga||r)&&Zv(s),r?{token:t,state:lh(c)}:lh(c)}catch(a){throw a.code==="permission-denied"?Error(r&&e.nonce?"QR \uC720\uD6A8 \uC2DC\uAC04\uC774 \uC9C0\uB0AC\uC2B5\uB2C8\uB2E4. \uC785\uAD6C \uD0DC\uBE14\uB9BF\uC758 QR\uC744 \uD55C \uBC88 \uB354 \uC2A4\uCE94\uD558\uBA74 \uBC29\uAE08 \uC785\uB825\uD55C \uB0B4\uC6A9\uC73C\uB85C \uBC14\uB85C \uC785\uC2E4\uB429\uB2C8\uB2E4.":"\uC785\uC2E4\uBC88\uD638\uB098 \uAD50\uC2E4 \uC778\uC99D\uBC88\uD638\uAC00 \uB2E4\uB974\uAC70\uB098 \uC218\uC5C5\uC774 \uB9C8\uAC10\uB418\uC5C8\uC2B5\uB2C8\uB2E4."):a}finally{uh=!1}}var Rg=ad(bg());var fh=n=>Me(ha(n).branch,"students",n),fs=n=>n.trim().normalize("NFC");function Pg(n,e){let t=R=>R===""||R==null?null:Number(R),r=t(e.score),i=t(e.maximum),s=t(e.attempt)||1,a=t(e.percentile),c=t(e.population),l=fs(e.title);te(n.status==="\uB4F1\uB85D"&&l&&["\uB370\uC77C\uB9AC","\uC8FC\uAC04","\uC6D4\uAC04","\uAE30\uCD9C"].includes(e.kind)&&["\uC5B4\uD718","\uC601\uC5B4","\uC218\uD559"].includes(e.subject)&&/^20\d\d-\d\d-\d\d$/.test(e.date)&&Number.isInteger(s)&&s>0&&r!==null&&r>=0&&i>0&&r<=i&&(a===null||a>=0&&a<=100)&&(c===null||Number.isInteger(c)&&c>=1),"\uB4F1\uB85D \uC0C1\uD0DC\uC640 \uC751\uC2DC\uC77C, \uC810\uC218, \uB9CC\uC810\uC744 \uD655\uC778\uD558\uC138\uC694.");let h=e.kind==="\uAE30\uCD9C",_=h?fs(e.school):"",I=h?e.year:"";te(!h||_&&/^20\d\d$/.test(I),"\uAE30\uCD9C \uB300\uD559\uACFC \uD559\uB144\uB3C4\uB97C \uD655\uC778\uD558\uC138\uC694.");let A={kind:e.kind,title:l,subject:e.subject,date:e.date,attempt:s,school:_,year:I,score:r,maximum:i,percentile:a,population:c,origin:e.origin||"\uC9C1\uC811 \uC785\uB825",branch:n.branch},P=n.grades.find(R=>["kind","title","subject","date","attempt","school","year"].every(B=>(R[B]??"")===A[B]));return P?(te(["score","maximum","percentile","population"].every(R=>(P[R]??null)===A[R]),"\uAE30\uC874 \uC810\uC218\uC640 \uB2E4\uB985\uB2C8\uB2E4. \uC2DC\uD5D8\uBA85\xB7\uCC28\uC218\uC640 \uC6D0\uBCF8\uC744 \uD655\uC778\uD558\uC138\uC694."),0):(n.grades.unshift(A),Et(n,"\uC131\uC801",e.date+" "+l+" "+r+"/"+i),1)}function Sg(n){let e=String(n||"").replace(/\D/g,"");return te(!e||e.length>=4,"\uC804\uD654\uBC88\uD638 \uB4B7 4\uC790\uB9AC\uB97C \uD655\uC778\uD558\uC138\uC694."),e.slice(-4)}async function tE({branch:n,classroom:e,text:t}){At(n);let r=[...it.values()].filter(R=>R.branch===n&&R.classroom===e&&R.status==="\uB4F1\uB85D");te(r.length,"\uBC18 \uBA85\uB2E8\uC744 \uD655\uC778\uD558\uC138\uC694.");let i=String(t||"").split(/\r?\n/).map(R=>R.trim()).filter(Boolean);te(i.length&&i.length<=200,"\uD55C \uC904\uC5D0 \uD55C \uBA85\uC529, 200\uC904 \uC774\uD558\uB85C \uBD99\uC5EC \uB123\uC73C\uC138\uC694.");let s=new Map,a=[],c=[],l=[];for(let R of i){let B=R.replace(/\D/g,""),M=ca(R.replace(/[0-9+()\-.,\t]/g," "));if(!M||B.length<4){l.push(R.slice(0,20));continue}let q=r.filter(O=>ca(O.name)===M);q.length?q.length>1?c.push(M):s.set(q[0].id,B.slice(-4)):a.push(M)}let h=await Ke(Se,async R=>{let M=(await Promise.all([...s.keys()].map(q=>R.get(Me(n,"students",q))))).map(q=>q.data()).filter(q=>q&&q.classroom===e);for(let q of M){let O=s.get(q.id);q.tail!==O&&(q.tail=O,Et(q,"\uC785\uC2E4 \uD655\uC778","\uC804\uD654\uBC88\uD638 \uB4B7\uC790\uB9AC \uB4F1\uB85D"),R.set(Me(n,"students",q.id),q))}return M});for(let R of h)it.set(R.id,R);let _=[...it.values()].filter(R=>R.branch===n&&R.status==="\uB4F1\uB85D"),I=(await er(n)).enabled?_:_.filter(R=>R.classroom===e),A=ua(I),P=I.filter((R,B)=>R.classroom===e&&us(R.tail)&&!A[B].startsWith("n:")).map(R=>R.name);return{saved:h.length,missing:a,ambiguous:c,invalid:l,dup:P}}async function nE(n){let e=Rg.default.parse(n.replace(/^\uFEFF/,""),{skipEmptyLines:"greedy"}),[t,...r]=e.data;te(!e.errors.length&&t?.join(",")==="\uD559\uC0DD\uBC88\uD638,\uD3C9\uAC00\uAD6C\uBD84,\uC751\uC2DC\uC77C,\uC2DC\uD5D8\uBA85,\uACFC\uBAA9,\uCC28\uC218,\uD559\uAD50,\uAE30\uCD9C\uB144\uB3C4,\uC6D0\uC810\uC218,\uB9CC\uC810,\uBC31\uBD84\uC704,\uC751\uC2DC\uC778\uC6D0"&&r.length,"\uACF5\uD1B5 \uC131\uC801\uD45C CSV \uC591\uC2DD\uC744 \uD655\uC778\uD558\uC138\uC694.");let i=[...new Set(r.map(s=>s[0]))];return te(i.length<=200,"200\uBA85 \uC774\uD558\uC529 \uB098\uB204\uC5B4 \uC8FC\uC138\uC694."),Ke(Se,async s=>{let a=await Promise.all(i.map(h=>s.get(fh(h)))),c=new Map(a.map(h=>[h.id,h.data()])),l=0;for(let[h,_,I,A,P,R,B,M,q,O,U,L]of r)l+=Pg(c.get(h),{kind:_,date:I,title:A,subject:P,attempt:R,school:B,year:M,score:q,maximum:O,percentile:U,population:L,origin:"\uC131\uC801\uD45C"});for(let h of a)s.set(h.ref,c.get(h.id));return{saved:l,total:r.length}})}async function Cg(n,e){if(n==="students")return[...it.values()].sort((i,s)=>i.name.localeCompare(s.name,"ko"));if(n==="student"&&!e.action){let i=(await vt(fh(e.id))).data();return te(i,"\uD559\uC0DD \uC18C\uC18D\uC744 \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694."),it.set(e.id,i),i}if(n==="import")return nE(e.csv);if(n==="tails")return tE(e);if(n==="intake"){let i=At(e.branch),s="S"+(await Ft(e.request)).slice(0,12).toUpperCase(),a=fs(e.name);te(a&&a.length<=50,"\uC774\uB984\uC744 \uD655\uC778\uD558\uC138\uC694.");let c=Me(i,"students",s),l={id:s,branch:i,name:a,created:vn(),track:e.track,target:e.target,intake:e.note,tail:Sg(e.tail),classroom:"",status:"\uC0C1\uB2F4",pin:Tt(6),attendance:[],grades:[],reports:[],applications:[],events:[]};Et(l,"\uC2E0\uADDC\uC0C1\uB2F4",e.note||"\uC811\uC218");let h=await Ke(Se,async _=>{let I=await _.get(c);return I.exists()?I.data():(_.set(c,l),l)});return it.set(s,h),{id:s}}let t=fh(e.student),r=await Ke(Se,async i=>{let s=(await i.get(t)).data();te(s,"\uD559\uC0DD \uC18C\uC18D\uC774 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4.");let a=s.branch;if(n==="grade")Pg(s,e);else if(n==="application"){let c={...e,year:Number(e.year)},l=s.applications.find(h=>["school","campus","department","track","field","year"].every(_=>h[_]===c[_]));te((l?.revision||0)===c.revision,"\uB2E4\uB978 PC\uC5D0\uC11C \uC6D0\uC11C \uC815\uBCF4\uB97C \uBCC0\uACBD\uD588\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694."),delete c.report,Object.assign(c,{revision:c.revision+1,band:l?.band||"\uC9C1\uC811 \uB4F1\uB85D"}),l?Object.assign(l,c):s.applications.unshift(c),Et(s,"\uC9C0\uC6D0",c.school+" "+c.department+" \xB7 "+c.state)}else if(e.action==="attendance"){let c=fs(e.lesson);te(s.status==="\uB4F1\uB85D"&&c&&e.date&&["\uCD9C\uC11D","\uC9C0\uAC01","\uACB0\uC11D","\uBCF4\uAC15"].includes(e.state),"\uC218\uC5C5\uACFC \uCD9C\uACB0\uC744 \uD655\uC778\uD558\uC138\uC694.");let l=s.attendance.find(h=>h.date===e.date&&h.lesson===c&&h.branch===a);l?l.state=e.state:s.attendance.unshift({date:e.date,lesson:c,branch:a,state:e.state}),Et(s,"\uCD9C\uACB0",e.date+" "+c+" "+e.state)}else if(e.action==="tail")s.tail=Sg(e.tail),Et(s,"\uC785\uC2E4 \uD655\uC778",s.tail?"\uC804\uD654\uBC88\uD638 \uB4B7\uC790\uB9AC \uB4F1\uB85D":"\uC804\uD654\uBC88\uD638 \uB4B7\uC790\uB9AC \uC0AD\uC81C");else if(e.action==="note")Et(s,"\uC0C1\uB2F4",e.note);else if(e.action==="enroll"||e.action==="transfer"){let c=e.action==="transfer",l=fs(e.classroom);if(te(c||l&&l.length<=60,"\uC218\uAC15\uBC18\uC744 60\uC790 \uC774\uB0B4\uB85C \uC785\uB825\uD558\uC138\uC694."),s.classroom&&(s.classroom!==l||c)){let h=await i.get(Me(a,"lessons",await Ft(s.classroom+"|"+st())));te(!h.data()?.opened,"\uC9C4\uD589 \uC911\uC778 \uC218\uC5C5\uC744 \uB9C8\uAC10\uD55C \uB4A4 \uBC18\uC744 \uBCC0\uACBD\uD558\uC138\uC694.")}if(c){te(fe.branch==="\uBCF8\uBD80"&&At(e.branch)!==a,"\uBCF8\uBD80\uC5D0\uC11C \uB2E4\uB978 \uBD84\uC6D0\uC73C\uB85C \uC774\uAD00\uD574 \uC8FC\uC138\uC694.");let h=Me(e.branch,"students",s.id);te(!(await i.get(h)).exists(),"\uC774\uAD00\uD560 \uD559\uC0DD\uBC88\uD638\uB97C \uD655\uC778\uD558\uC138\uC694."),Et(s,"\uBD84\uC6D0 \uC774\uAD00",e.branch+" \xB7 "+e.note),s.branch=e.branch,s.pin=Tt(6),i.delete(t)}s.classroom=l,s.status=l?"\uB4F1\uB85D":"\uC0C1\uB2F4",Et(s,"\uC218\uAC15\uBC18",l||"\uBBF8\uBC30\uC815")}else throw Error("\uC694\uCCAD\uC744 \uD655\uC778\uD558\uC138\uC694.");return i.set(Me(s.branch,"students",s.id),s),s});it.set(r.id,r)}var _a=new Map;async function ph(n){let e=await fetch("https://jjsjb88-alt.github.io/transfer-rates-dashboard/"+n);if(!e.ok)throw Error("\uACBD\uC7C1\uB960 \uC790\uB8CC \uC694\uCCAD \uC2E4\uD328");return e.text()}async function rE(n){if(n==="data.js"){let i=await ph("data.js?v=20261217-pools");return JSON.parse(i.slice(i.indexOf("=")+1).trim().replace(/;$/,""))}let t=[...(await ph("")).matchAll(/<script src="(data-2027[\w-]*\.js(?:\?[\w=-]+)?)"/g)].map(i=>i[1]);if(t[0]?.split("?")[0]!==n)throw Error("\uBAA8\uC9D1\uD45C \uD655\uC778 \uD544\uC694");let r={schools:{},records:[]};for(let i of await Promise.all(t.map(ph))){let s=i.indexOf('{"schools":'),{schools:a,records:c}=JSON.parse(i.slice(s,i.indexOf("};",s)+1));if(!c.length||c.some(l=>!a[l.school]))throw Error("\uBAA8\uC9D1\uB2E8\uC704 \uBD88\uC77C\uCE58");r.records=r.records.filter(l=>!a[l.school]).concat(c),Object.assign(r.schools,a)}return r}async function iE({year:n,q:e,track:t,directory:r}){let i=n==="2027"?"data-2027.js":"data.js";_a.has(i)||_a.set(i,rE(i).catch(()=>{throw _a.delete(i),Error("\uACBD\uC7C1\uB960 \uC790\uB8CC\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.")}));let s=await _a.get(i);if(n==="2027"&&!e&&r){let l=[...new Set(s.records.filter(h=>h.track===(t==="\uC77C\uBC18"?"general":"bachelor")).map(h=>h.school))];return{schools:l,totals:Object.fromEntries(l.map(h=>[h,s.schools[h]?.totals]))}}let a=e.replaceAll("\uB300\uD559\uAD50","\uB300").replaceAll("\uC2DD\uC601","\uC2DD\uD488\uC601\uC591").trim().split(/\s+/),c=[];for(let l of s.records){if(l.track!==(t==="\uC77C\uBC18"?"general":"bachelor"))continue;let h=admissionLabels.describe(l.school,l.major,n,t),_=[l.school,l.major,l.division,l.field,h.name,...h.tags].join(" ");if(!a.every(L=>_.includes(L)))continue;let I=n==="2027",A=I?s.schools[l.school]:null,P=I?[l.seats,l.apps,l.rate]:l["y"+n.slice(2)];if(!P)continue;let[R,B,M]=P,q=n==="2026"?s.notices?.[l.notice]:null,O="y"+n.slice(2),U=I?l.seatText||l.kind&&l.kind+" "+R+"\uBA85":l[O+"Text"]||(l.pool?.[O]?"\uACF5\uB3D9 \uCD94\uC815 \xB7 "+R+"\uBA85":l.check?.includes(O)?"\uC120\uBC1C \uBC29\uC2DD \uBBF8\uD655\uC778":"");c.push({school:l.school,major:l.major,seats:R,seatText:U,apps:B,rate:M,asof:A?.asOf||"",guide:A?.guide||q?.source||"",note:I?l.note||A?.note:q?.text})}return{year:n,track:t,total:c.length,rows:c.slice(0,100)}}async function sE(n){let e=["\uC785\uC2DC\uC815\uBCF4","\uAE30\uCD9C\uBD84\uC11D","\uBB38\uC81C\xB7\uD574\uC124","\uC218\uC5C5\uC790\uB8CC","\uBAA8\uC758\uACE0\uC0AC","\uBC30\uCE58\uC0C1\uB2F4","\uBD84\uC6D0\uC6B4\uC601"],t=Yn(Se,"academyLibrary");if(n.title){te(!n.bytes&&/^https:\/\//i.test(n.url),"\uD30C\uC77C\uC740 \uC0AC\uB0B4 \uB4DC\uB77C\uC774\uBE0C\uC5D0 \uC62C\uB9AC\uACE0 https \uB9C1\uD06C\uB97C \uB4F1\uB85D\uD558\uC138\uC694.");let r=Xt(t,await Ft(n.url));return Ke(Se,async i=>(await i.get(r)).exists()?{saved:!1}:(i.set(r,{title:n.title,year:n.year,category:n.category,url:n.url,branch:fe.branch}),{saved:!0}))}return{groups:e,tools:[],rows:(await oa(t)).docs.map(r=>r.data()).filter(r=>/^https:\/\//.test(r.url))}}async function oE(n,e,t){let[r,i]=n.replace(/^\/api\//,"").split("?"),s=e??Object.fromEntries(new URLSearchParams(i));if(r==="session")return Ym();if(r==="login")return Qm(s);if(r==="logout")return Kr();if(r==="kiosk-logout")return te(fe?.kiosk,"\uC785\uAD6C \uD0DC\uBE14\uB9BF \uACC4\uC815\uC774 \uC544\uB2D9\uB2C8\uB2E4."),await Jm(s.password),Kr();if(r==="join"||r.startsWith("student/"))return Ag(r,e,t);if(te(fe,"\uBA3C\uC800 \uB85C\uADF8\uC778\uD558\uC138\uC694."),te(!fe.kiosk,"\uC785\uAD6C \uD0DC\uBE14\uB9BF \uACC4\uC815\uC740 \uCD9C\uC11D QR\uB9CC \uD45C\uC2DC\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4."),r==="kiosk-config")return s.enabled===void 0?er(s.branch):dg(s.branch,s.enabled);if(r==="diary"){let a=await fetch("./diary.enc",{cache:"no-cache"});if(!a.ok)throw Error("\uC77C\uC815 \uC790\uB8CC\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.");return nc(await a.text(),fe.dailyKey)}return r==="daily-settings"?{key:fe.dailyKey}:r.startsWith("class/")?Tg(r.slice(6),s):r==="materials"?s.tools?{tools:[]}:sE(s):r==="admissions"?iE(s):Cg(r,s)}window.Academy={api:oE,qr:vg,diary:og,kiosk:{watch:pg,rotate:mg,every:sh},generator:n=>Xm(n||new URLSearchParams({branch:fe.branch==="\uBCF8\uBD80"?Zn[0]:fe.branch}))};window.addEventListener("pageshow",n=>{n.persisted&&location.reload()});})();
