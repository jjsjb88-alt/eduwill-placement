(()=>{var Kg=Object.create;var nd=Object.defineProperty;var Wg=Object.getOwnPropertyDescriptor;var Hg=Object.getOwnPropertyNames;var Qg=Object.getPrototypeOf,Jg=Object.prototype.hasOwnProperty;var rd=(n,e)=>()=>(e||n((e={exports:{}}).exports,e),e.exports);var Yg=(n,e,t,r)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of Hg(e))!Jg.call(n,i)&&i!==t&&nd(n,i,{get:()=>e[i],enumerable:!(r=Wg(e,i))||r.enumerable});return n};var id=(n,e,t)=>(t=n!=null?Kg(Qg(n)):{},Yg(e||!n||!n.__esModule?nd(t,"default",{value:n,enumerable:!0}):t,n));var og=rd((ig,sg)=>{var rg=(function(){var n=function(V,F){var L=236,S=17,w=V,m=t[F],d=null,p=0,y=null,_=[],T={},E=function(O,C){p=w*4+17,d=(function(P){for(var x=new Array(P),D=0;D<P;D+=1){x[D]=new Array(P);for(var j=0;j<P;j+=1)x[D][j]=null}return x})(p),H(0,0),H(p-7,0),H(0,p-7),Y(),ae(),ne(O,C),w>=7&&me(O),y==null&&(y=De(w,m,_)),oe(y,C)},H=function(O,C){for(var P=-1;P<=7;P+=1)if(!(O+P<=-1||p<=O+P))for(var x=-1;x<=7;x+=1)C+x<=-1||p<=C+x||(0<=P&&P<=6&&(x==0||x==6)||0<=x&&x<=6&&(P==0||P==6)||2<=P&&P<=4&&2<=x&&x<=4?d[O+P][C+x]=!0:d[O+P][C+x]=!1)},z=function(){for(var O=0,C=0,P=0;P<8;P+=1){E(!0,P);var x=i.getLostPoint(T);(P==0||O>x)&&(O=x,C=P)}return C},ae=function(){for(var O=8;O<p-8;O+=1)d[O][6]==null&&(d[O][6]=O%2==0);for(var C=8;C<p-8;C+=1)d[6][C]==null&&(d[6][C]=C%2==0)},Y=function(){for(var O=i.getPatternPosition(w),C=0;C<O.length;C+=1)for(var P=0;P<O.length;P+=1){var x=O[C],D=O[P];if(d[x][D]==null)for(var j=-2;j<=2;j+=1)for(var Q=-2;Q<=2;Q+=1)j==-2||j==2||Q==-2||Q==2||j==0&&Q==0?d[x+j][D+Q]=!0:d[x+j][D+Q]=!1}},me=function(O){for(var C=i.getBCHTypeNumber(w),P=0;P<18;P+=1){var x=!O&&(C>>P&1)==1;d[Math.floor(P/3)][P%3+p-8-3]=x}for(var P=0;P<18;P+=1){var x=!O&&(C>>P&1)==1;d[P%3+p-8-3][Math.floor(P/3)]=x}},ne=function(O,C){for(var P=m<<3|C,x=i.getBCHTypeInfo(P),D=0;D<15;D+=1){var j=!O&&(x>>D&1)==1;D<6?d[D][8]=j:D<8?d[D+1][8]=j:d[p-15+D][8]=j}for(var D=0;D<15;D+=1){var j=!O&&(x>>D&1)==1;D<8?d[8][p-D-1]=j:D<9?d[8][15-D-1+1]=j:d[8][15-D-1]=j}d[p-8][8]=!O},oe=function(O,C){for(var P=-1,x=p-1,D=7,j=0,Q=i.getMaskFunction(C),K=p-1;K>0;K-=2)for(K==6&&(K-=1);;){for(var re=0;re<2;re+=1)if(d[x][K-re]==null){var ee=!1;j<O.length&&(ee=(O[j]>>>D&1)==1);var Z=Q(x,K-re);Z&&(ee=!ee),d[x][K-re]=ee,D-=1,D==-1&&(j+=1,D=7)}if(x+=P,x<0||p<=x){x-=P,P=-P;break}}},X=function(O,C){for(var P=0,x=0,D=0,j=new Array(C.length),Q=new Array(C.length),K=0;K<C.length;K+=1){var re=C[K].dataCount,ee=C[K].totalCount-re;x=Math.max(x,re),D=Math.max(D,ee),j[K]=new Array(re);for(var Z=0;Z<j[K].length;Z+=1)j[K][Z]=255&O.getBuffer()[Z+P];P+=re;var he=i.getErrorCorrectPolynomial(ee),de=a(j[K],he.getLength()-1),be=de.mod(he);Q[K]=new Array(he.getLength()-1);for(var Z=0;Z<Q[K].length;Z+=1){var at=Z+be.getLength()-Q[K].length;Q[K][Z]=at>=0?be.getAt(at):0}}for(var Ee=0,Z=0;Z<C.length;Z+=1)Ee+=C[Z].totalCount;for(var Ce=new Array(Ee),Se=0,Z=0;Z<x;Z+=1)for(var K=0;K<C.length;K+=1)Z<j[K].length&&(Ce[Se]=j[K][Z],Se+=1);for(var Z=0;Z<D;Z+=1)for(var K=0;K<C.length;K+=1)Z<Q[K].length&&(Ce[Se]=Q[K][Z],Se+=1);return Ce},De=function(O,C,P){for(var x=c.getRSBlocks(O,C),D=l(),j=0;j<P.length;j+=1){var Q=P[j];D.put(Q.getMode(),4),D.put(Q.getLength(),i.getLengthInBits(Q.getMode(),O)),Q.write(D)}for(var K=0,j=0;j<x.length;j+=1)K+=x[j].dataCount;if(D.getLengthInBits()>K*8)throw"code length overflow. ("+D.getLengthInBits()+">"+K*8+")";for(D.getLengthInBits()+4<=K*8&&D.put(0,4);D.getLengthInBits()%8!=0;)D.putBit(!1);for(;!(D.getLengthInBits()>=K*8||(D.put(L,8),D.getLengthInBits()>=K*8));)D.put(S,8);return X(D,x)};T.addData=function(O,C){C=C||"Byte";var P=null;switch(C){case"Numeric":P=h(O);break;case"Alphanumeric":P=g(O);break;case"Byte":P=v(O);break;case"Kanji":P=A(O);break;default:throw"mode:"+C}_.push(P),y=null},T.isDark=function(O,C){if(O<0||p<=O||C<0||p<=C)throw O+","+C;return d[O][C]},T.getModuleCount=function(){return p},T.make=function(){if(w<1){for(var O=1;O<40;O++){for(var C=c.getRSBlocks(O,m),P=l(),x=0;x<_.length;x++){var D=_[x];P.put(D.getMode(),4),P.put(D.getLength(),i.getLengthInBits(D.getMode(),O)),D.write(P)}for(var j=0,x=0;x<C.length;x++)j+=C[x].dataCount;if(P.getLengthInBits()<=j*8)break}w=O}E(!1,z())},T.createTableTag=function(O,C){O=O||2,C=typeof C>"u"?O*4:C;var P="";P+='<table style="',P+=" border-width: 0px; border-style: none;",P+=" border-collapse: collapse;",P+=" padding: 0px; margin: "+C+"px;",P+='">',P+="<tbody>";for(var x=0;x<T.getModuleCount();x+=1){P+="<tr>";for(var D=0;D<T.getModuleCount();D+=1)P+='<td style="',P+=" border-width: 0px; border-style: none;",P+=" border-collapse: collapse;",P+=" padding: 0px; margin: 0px;",P+=" width: "+O+"px;",P+=" height: "+O+"px;",P+=" background-color: ",P+=T.isDark(x,D)?"#000000":"#ffffff",P+=";",P+='"/>';P+="</tr>"}return P+="</tbody>",P+="</table>",P},T.createSvgTag=function(O,C,P,x){var D={};typeof arguments[0]=="object"&&(D=arguments[0],O=D.cellSize,C=D.margin,P=D.alt,x=D.title),O=O||2,C=typeof C>"u"?O*4:C,P=typeof P=="string"?{text:P}:P||{},P.text=P.text||null,P.id=P.text?P.id||"qrcode-description":null,x=typeof x=="string"?{text:x}:x||{},x.text=x.text||null,x.id=x.text?x.id||"qrcode-title":null;var j=T.getModuleCount()*O+C*2,Q,K,re,ee,Z="",he;for(he="l"+O+",0 0,"+O+" -"+O+",0 0,-"+O+"z ",Z+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',Z+=D.scalable?"":' width="'+j+'px" height="'+j+'px"',Z+=' viewBox="0 0 '+j+" "+j+'" ',Z+=' preserveAspectRatio="xMinYMin meet"',Z+=x.text||P.text?' role="img" aria-labelledby="'+ve([x.id,P.id].join(" ").trim())+'"':"",Z+=">",Z+=x.text?'<title id="'+ve(x.id)+'">'+ve(x.text)+"</title>":"",Z+=P.text?'<description id="'+ve(P.id)+'">'+ve(P.text)+"</description>":"",Z+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',Z+='<path d="',re=0;re<T.getModuleCount();re+=1)for(ee=re*O+C,Q=0;Q<T.getModuleCount();Q+=1)T.isDark(re,Q)&&(K=Q*O+C,Z+="M"+K+","+ee+he);return Z+='" stroke="transparent" fill="black"/>',Z+="</svg>",Z},T.createDataURL=function(O,C){O=O||2,C=typeof C>"u"?O*4:C;var P=T.getModuleCount()*O+C*2,x=C,D=P-C;return $(P,P,function(j,Q){if(x<=j&&j<D&&x<=Q&&Q<D){var K=Math.floor((j-x)/O),re=Math.floor((Q-x)/O);return T.isDark(re,K)?0:1}else return 1})},T.createImgTag=function(O,C,P){O=O||2,C=typeof C>"u"?O*4:C;var x=T.getModuleCount()*O+C*2,D="";return D+="<img",D+=' src="',D+=T.createDataURL(O,C),D+='"',D+=' width="',D+=x,D+='"',D+=' height="',D+=x,D+='"',P&&(D+=' alt="',D+=ve(P),D+='"'),D+="/>",D};var ve=function(O){for(var C="",P=0;P<O.length;P+=1){var x=O.charAt(P);switch(x){case"<":C+="&lt;";break;case">":C+="&gt;";break;case"&":C+="&amp;";break;case'"':C+="&quot;";break;default:C+=x;break}}return C},Ne=function(O){var C=1;O=typeof O>"u"?C*2:O;var P=T.getModuleCount()*C+O*2,x=O,D=P-O,j,Q,K,re,ee,Z={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},he={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},de="";for(j=0;j<P;j+=2){for(K=Math.floor((j-x)/C),re=Math.floor((j+1-x)/C),Q=0;Q<P;Q+=1)ee="\u2588",x<=Q&&Q<D&&x<=j&&j<D&&T.isDark(K,Math.floor((Q-x)/C))&&(ee=" "),x<=Q&&Q<D&&x<=j+1&&j+1<D&&T.isDark(re,Math.floor((Q-x)/C))?ee+=" ":ee+="\u2588",de+=O<1&&j+1>=D?he[ee]:Z[ee];de+=`
`}return P%2&&O>0?de.substring(0,de.length-P-1)+Array(P+1).join("\u2580"):de.substring(0,de.length-1)};return T.createASCII=function(O,C){if(O=O||1,O<2)return Ne(C);O-=1,C=typeof C>"u"?O*2:C;var P=T.getModuleCount()*O+C*2,x=C,D=P-C,j,Q,K,re,ee=Array(O+1).join("\u2588\u2588"),Z=Array(O+1).join("  "),he="",de="";for(j=0;j<P;j+=1){for(K=Math.floor((j-x)/O),de="",Q=0;Q<P;Q+=1)re=1,x<=Q&&Q<D&&x<=j&&j<D&&T.isDark(K,Math.floor((Q-x)/O))&&(re=0),de+=re?ee:Z;for(K=0;K<O;K+=1)he+=de+`
`}return he.substring(0,he.length-1)},T.renderTo2dContext=function(O,C){C=C||2;for(var P=T.getModuleCount(),x=0;x<P;x++)for(var D=0;D<P;D++)O.fillStyle=T.isDark(x,D)?"black":"white",O.fillRect(x*C,D*C,C,C)},T};n.stringToBytesFuncs={default:function(V){for(var F=[],L=0;L<V.length;L+=1){var S=V.charCodeAt(L);F.push(S&255)}return F}},n.stringToBytes=n.stringToBytesFuncs.default,n.createStringToBytes=function(V,F){var L=(function(){for(var w=B(V),m=function(){var ae=w.read();if(ae==-1)throw"eof";return ae},d=0,p={};;){var y=w.read();if(y==-1)break;var _=m(),T=m(),E=m(),H=String.fromCharCode(y<<8|_),z=T<<8|E;p[H]=z,d+=1}if(d!=F)throw d+" != "+F;return p})(),S=63;return function(w){for(var m=[],d=0;d<w.length;d+=1){var p=w.charCodeAt(d);if(p<128)m.push(p);else{var y=L[w.charAt(d)];typeof y=="number"?(y&255)==y?m.push(y):(m.push(y>>>8),m.push(y&255)):m.push(S)}}return m}};var e={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},t={L:1,M:0,Q:3,H:2},r={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},i=(function(){var V=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],F=1335,L=7973,S=21522,w={},m=function(d){for(var p=0;d!=0;)p+=1,d>>>=1;return p};return w.getBCHTypeInfo=function(d){for(var p=d<<10;m(p)-m(F)>=0;)p^=F<<m(p)-m(F);return(d<<10|p)^S},w.getBCHTypeNumber=function(d){for(var p=d<<12;m(p)-m(L)>=0;)p^=L<<m(p)-m(L);return d<<12|p},w.getPatternPosition=function(d){return V[d-1]},w.getMaskFunction=function(d){switch(d){case r.PATTERN000:return function(p,y){return(p+y)%2==0};case r.PATTERN001:return function(p,y){return p%2==0};case r.PATTERN010:return function(p,y){return y%3==0};case r.PATTERN011:return function(p,y){return(p+y)%3==0};case r.PATTERN100:return function(p,y){return(Math.floor(p/2)+Math.floor(y/3))%2==0};case r.PATTERN101:return function(p,y){return p*y%2+p*y%3==0};case r.PATTERN110:return function(p,y){return(p*y%2+p*y%3)%2==0};case r.PATTERN111:return function(p,y){return(p*y%3+(p+y)%2)%2==0};default:throw"bad maskPattern:"+d}},w.getErrorCorrectPolynomial=function(d){for(var p=a([1],0),y=0;y<d;y+=1)p=p.multiply(a([1,s.gexp(y)],0));return p},w.getLengthInBits=function(d,p){if(1<=p&&p<10)switch(d){case e.MODE_NUMBER:return 10;case e.MODE_ALPHA_NUM:return 9;case e.MODE_8BIT_BYTE:return 8;case e.MODE_KANJI:return 8;default:throw"mode:"+d}else if(p<27)switch(d){case e.MODE_NUMBER:return 12;case e.MODE_ALPHA_NUM:return 11;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 10;default:throw"mode:"+d}else if(p<41)switch(d){case e.MODE_NUMBER:return 14;case e.MODE_ALPHA_NUM:return 13;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 12;default:throw"mode:"+d}else throw"type:"+p},w.getLostPoint=function(d){for(var p=d.getModuleCount(),y=0,_=0;_<p;_+=1)for(var T=0;T<p;T+=1){for(var E=0,H=d.isDark(_,T),z=-1;z<=1;z+=1)if(!(_+z<0||p<=_+z))for(var ae=-1;ae<=1;ae+=1)T+ae<0||p<=T+ae||z==0&&ae==0||H==d.isDark(_+z,T+ae)&&(E+=1);E>5&&(y+=3+E-5)}for(var _=0;_<p-1;_+=1)for(var T=0;T<p-1;T+=1){var Y=0;d.isDark(_,T)&&(Y+=1),d.isDark(_+1,T)&&(Y+=1),d.isDark(_,T+1)&&(Y+=1),d.isDark(_+1,T+1)&&(Y+=1),(Y==0||Y==4)&&(y+=3)}for(var _=0;_<p;_+=1)for(var T=0;T<p-6;T+=1)d.isDark(_,T)&&!d.isDark(_,T+1)&&d.isDark(_,T+2)&&d.isDark(_,T+3)&&d.isDark(_,T+4)&&!d.isDark(_,T+5)&&d.isDark(_,T+6)&&(y+=40);for(var T=0;T<p;T+=1)for(var _=0;_<p-6;_+=1)d.isDark(_,T)&&!d.isDark(_+1,T)&&d.isDark(_+2,T)&&d.isDark(_+3,T)&&d.isDark(_+4,T)&&!d.isDark(_+5,T)&&d.isDark(_+6,T)&&(y+=40);for(var me=0,T=0;T<p;T+=1)for(var _=0;_<p;_+=1)d.isDark(_,T)&&(me+=1);var ne=Math.abs(100*me/p/p-50)/5;return y+=ne*10,y},w})(),s=(function(){for(var V=new Array(256),F=new Array(256),L=0;L<8;L+=1)V[L]=1<<L;for(var L=8;L<256;L+=1)V[L]=V[L-4]^V[L-5]^V[L-6]^V[L-8];for(var L=0;L<255;L+=1)F[V[L]]=L;var S={};return S.glog=function(w){if(w<1)throw"glog("+w+")";return F[w]},S.gexp=function(w){for(;w<0;)w+=255;for(;w>=256;)w-=255;return V[w]},S})();function a(V,F){if(typeof V.length>"u")throw V.length+"/"+F;var L=(function(){for(var w=0;w<V.length&&V[w]==0;)w+=1;for(var m=new Array(V.length-w+F),d=0;d<V.length-w;d+=1)m[d]=V[d+w];return m})(),S={};return S.getAt=function(w){return L[w]},S.getLength=function(){return L.length},S.multiply=function(w){for(var m=new Array(S.getLength()+w.getLength()-1),d=0;d<S.getLength();d+=1)for(var p=0;p<w.getLength();p+=1)m[d+p]^=s.gexp(s.glog(S.getAt(d))+s.glog(w.getAt(p)));return a(m,0)},S.mod=function(w){if(S.getLength()-w.getLength()<0)return S;for(var m=s.glog(S.getAt(0))-s.glog(w.getAt(0)),d=new Array(S.getLength()),p=0;p<S.getLength();p+=1)d[p]=S.getAt(p);for(var p=0;p<w.getLength();p+=1)d[p]^=s.gexp(s.glog(w.getAt(p))+m);return a(d,0).mod(w)},S}var c=(function(){var V=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],F=function(w,m){var d={};return d.totalCount=w,d.dataCount=m,d},L={},S=function(w,m){switch(m){case t.L:return V[(w-1)*4+0];case t.M:return V[(w-1)*4+1];case t.Q:return V[(w-1)*4+2];case t.H:return V[(w-1)*4+3];default:return}};return L.getRSBlocks=function(w,m){var d=S(w,m);if(typeof d>"u")throw"bad rs block @ typeNumber:"+w+"/errorCorrectionLevel:"+m;for(var p=d.length/3,y=[],_=0;_<p;_+=1)for(var T=d[_*3+0],E=d[_*3+1],H=d[_*3+2],z=0;z<T;z+=1)y.push(F(E,H));return y},L})(),l=function(){var V=[],F=0,L={};return L.getBuffer=function(){return V},L.getAt=function(S){var w=Math.floor(S/8);return(V[w]>>>7-S%8&1)==1},L.put=function(S,w){for(var m=0;m<w;m+=1)L.putBit((S>>>w-m-1&1)==1)},L.getLengthInBits=function(){return F},L.putBit=function(S){var w=Math.floor(F/8);V.length<=w&&V.push(0),S&&(V[w]|=128>>>F%8),F+=1},L},h=function(V){var F=e.MODE_NUMBER,L=V,S={};S.getMode=function(){return F},S.getLength=function(d){return L.length},S.write=function(d){for(var p=L,y=0;y+2<p.length;)d.put(w(p.substring(y,y+3)),10),y+=3;y<p.length&&(p.length-y==1?d.put(w(p.substring(y,y+1)),4):p.length-y==2&&d.put(w(p.substring(y,y+2)),7))};var w=function(d){for(var p=0,y=0;y<d.length;y+=1)p=p*10+m(d.charAt(y));return p},m=function(d){if("0"<=d&&d<="9")return d.charCodeAt(0)-48;throw"illegal char :"+d};return S},g=function(V){var F=e.MODE_ALPHA_NUM,L=V,S={};S.getMode=function(){return F},S.getLength=function(m){return L.length},S.write=function(m){for(var d=L,p=0;p+1<d.length;)m.put(w(d.charAt(p))*45+w(d.charAt(p+1)),11),p+=2;p<d.length&&m.put(w(d.charAt(p)),6)};var w=function(m){if("0"<=m&&m<="9")return m.charCodeAt(0)-48;if("A"<=m&&m<="Z")return m.charCodeAt(0)-65+10;switch(m){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+m}};return S},v=function(V){var F=e.MODE_8BIT_BYTE,L=V,S=n.stringToBytes(V),w={};return w.getMode=function(){return F},w.getLength=function(m){return S.length},w.write=function(m){for(var d=0;d<S.length;d+=1)m.put(S[d],8)},w},A=function(V){var F=e.MODE_KANJI,L=V,S=n.stringToBytesFuncs.SJIS;if(!S)throw"sjis not supported.";(function(d,p){var y=S(d);if(y.length!=2||(y[0]<<8|y[1])!=p)throw"sjis not supported."})("\u53CB",38726);var w=S(V),m={};return m.getMode=function(){return F},m.getLength=function(d){return~~(w.length/2)},m.write=function(d){for(var p=w,y=0;y+1<p.length;){var _=(255&p[y])<<8|255&p[y+1];if(33088<=_&&_<=40956)_-=33088;else if(57408<=_&&_<=60351)_-=49472;else throw"illegal char at "+(y+1)+"/"+_;_=(_>>>8&255)*192+(_&255),d.put(_,13),y+=2}if(y<p.length)throw"illegal char at "+(y+1)},m},b=function(){var V=[],F={};return F.writeByte=function(L){V.push(L&255)},F.writeShort=function(L){F.writeByte(L),F.writeByte(L>>>8)},F.writeBytes=function(L,S,w){S=S||0,w=w||L.length;for(var m=0;m<w;m+=1)F.writeByte(L[m+S])},F.writeString=function(L){for(var S=0;S<L.length;S+=1)F.writeByte(L.charCodeAt(S))},F.toByteArray=function(){return V},F.toString=function(){var L="";L+="[";for(var S=0;S<V.length;S+=1)S>0&&(L+=","),L+=V[S];return L+="]",L},F},N=function(){var V=0,F=0,L=0,S="",w={},m=function(p){S+=String.fromCharCode(d(p&63))},d=function(p){if(!(p<0)){if(p<26)return 65+p;if(p<52)return 97+(p-26);if(p<62)return 48+(p-52);if(p==62)return 43;if(p==63)return 47}throw"n:"+p};return w.writeByte=function(p){for(V=V<<8|p&255,F+=8,L+=1;F>=6;)m(V>>>F-6),F-=6},w.flush=function(){if(F>0&&(m(V<<6-F),V=0,F=0),L%3!=0)for(var p=3-L%3,y=0;y<p;y+=1)S+="="},w.toString=function(){return S},w},B=function(V){var F=V,L=0,S=0,w=0,m={};m.read=function(){for(;w<8;){if(L>=F.length){if(w==0)return-1;throw"unexpected end of file./"+w}var p=F.charAt(L);if(L+=1,p=="=")return w=0,-1;if(p.match(/^\s$/))continue;S=S<<6|d(p.charCodeAt(0)),w+=6}var y=S>>>w-8&255;return w-=8,y};var d=function(p){if(65<=p&&p<=90)return p-65;if(97<=p&&p<=122)return p-97+26;if(48<=p&&p<=57)return p-48+52;if(p==43)return 62;if(p==47)return 63;throw"c:"+p};return m},U=function(V,F){var L=V,S=F,w=new Array(V*F),m={};m.setPixel=function(_,T,E){w[T*L+_]=E},m.write=function(_){_.writeString("GIF87a"),_.writeShort(L),_.writeShort(S),_.writeByte(128),_.writeByte(0),_.writeByte(0),_.writeByte(0),_.writeByte(0),_.writeByte(0),_.writeByte(255),_.writeByte(255),_.writeByte(255),_.writeString(","),_.writeShort(0),_.writeShort(0),_.writeShort(L),_.writeShort(S),_.writeByte(0);var T=2,E=p(T);_.writeByte(T);for(var H=0;E.length-H>255;)_.writeByte(255),_.writeBytes(E,H,255),H+=255;_.writeByte(E.length-H),_.writeBytes(E,H,E.length-H),_.writeByte(0),_.writeString(";")};var d=function(_){var T=_,E=0,H=0,z={};return z.write=function(ae,Y){if(ae>>>Y)throw"length over";for(;E+Y>=8;)T.writeByte(255&(ae<<E|H)),Y-=8-E,ae>>>=8-E,H=0,E=0;H=ae<<E|H,E=E+Y},z.flush=function(){E>0&&T.writeByte(H)},z},p=function(_){for(var T=1<<_,E=(1<<_)+1,H=_+1,z=y(),ae=0;ae<T;ae+=1)z.add(String.fromCharCode(ae));z.add(String.fromCharCode(T)),z.add(String.fromCharCode(E));var Y=b(),me=d(Y);me.write(T,H);var ne=0,oe=String.fromCharCode(w[ne]);for(ne+=1;ne<w.length;){var X=String.fromCharCode(w[ne]);ne+=1,z.contains(oe+X)?oe=oe+X:(me.write(z.indexOf(oe),H),z.size()<4095&&(z.size()==1<<H&&(H+=1),z.add(oe+X)),oe=X)}return me.write(z.indexOf(oe),H),me.write(E,H),me.flush(),Y.toByteArray()},y=function(){var _={},T=0,E={};return E.add=function(H){if(E.contains(H))throw"dup key:"+H;_[H]=T,T+=1},E.size=function(){return T},E.indexOf=function(H){return _[H]},E.contains=function(H){return typeof _[H]<"u"},E};return m},$=function(V,F,L){for(var S=U(V,F),w=0;w<F;w+=1)for(var m=0;m<V;m+=1)S.setPixel(m,w,L(m,w));var d=b();S.write(d);for(var p=N(),y=d.toByteArray(),_=0;_<y.length;_+=1)p.writeByte(y[_]);return p.flush(),"data:image/gif;base64,"+p};return n})();(function(){rg.stringToBytesFuncs["UTF-8"]=function(n){function e(t){for(var r=[],i=0;i<t.length;i++){var s=t.charCodeAt(i);s<128?r.push(s):s<2048?r.push(192|s>>6,128|s&63):s<55296||s>=57344?r.push(224|s>>12,128|s>>6&63,128|s&63):(i++,s=65536+((s&1023)<<10|t.charCodeAt(i)&1023),r.push(240|s>>18,128|s>>12&63,128|s>>6&63,128|s&63))}return r}return e(n)}})();(function(n){typeof define=="function"&&define.amd?define([],n):typeof ig=="object"&&(sg.exports=n())})(function(){return rg})});var wg=rd((ch,uh)=>{/* @license
Papa Parse
v5.5.3
https://github.com/mholt/PapaParse
License: MIT
*/((n,e)=>{typeof define=="function"&&define.amd?define([],e):typeof uh=="object"&&typeof ch<"u"?uh.exports=e():n.Papa=e()})(ch,function n(){var e=typeof self<"u"?self:typeof window<"u"?window:e!==void 0?e:{},t,r=!e.document&&!!e.postMessage,i=e.IS_PAPA_WORKER||!1,s={},a=0,c={};function l(w){this._handle=null,this._finished=!1,this._completed=!1,this._halted=!1,this._input=null,this._baseIndex=0,this._partialLine="",this._rowCount=0,this._start=0,this._nextChunk=null,this.isFirstChunk=!0,this._completeResults={data:[],errors:[],meta:{}},function(m){var d=F(m);d.chunkSize=parseInt(d.chunkSize),m.step||m.chunk||(d.chunkSize=null),this._handle=new b(d),(this._handle.streamer=this)._config=d}.call(this,w),this.parseChunk=function(m,d){var p=parseInt(this._config.skipFirstNLines)||0;if(this.isFirstChunk&&0<p){let _=this._config.newline;_||(y=this._config.quoteChar||'"',_=this._handle.guessLineEndings(m,y)),m=[...m.split(_).slice(p)].join(_)}this.isFirstChunk&&S(this._config.beforeFirstChunk)&&(y=this._config.beforeFirstChunk(m))!==void 0&&(m=y),this.isFirstChunk=!1,this._halted=!1;var p=this._partialLine+m,y=(this._partialLine="",this._handle.parse(p,this._baseIndex,!this._finished));if(!this._handle.paused()&&!this._handle.aborted()){if(m=y.meta.cursor,p=(this._finished||(this._partialLine=p.substring(m-this._baseIndex),this._baseIndex=m),y&&y.data&&(this._rowCount+=y.data.length),this._finished||this._config.preview&&this._rowCount>=this._config.preview),i)e.postMessage({results:y,workerId:c.WORKER_ID,finished:p});else if(S(this._config.chunk)&&!d){if(this._config.chunk(y,this._handle),this._handle.paused()||this._handle.aborted())return void(this._halted=!0);this._completeResults=y=void 0}return this._config.step||this._config.chunk||(this._completeResults.data=this._completeResults.data.concat(y.data),this._completeResults.errors=this._completeResults.errors.concat(y.errors),this._completeResults.meta=y.meta),this._completed||!p||!S(this._config.complete)||y&&y.meta.aborted||(this._config.complete(this._completeResults,this._input),this._completed=!0),p||y&&y.meta.paused||this._nextChunk(),y}this._halted=!0},this._sendError=function(m){S(this._config.error)?this._config.error(m):i&&this._config.error&&e.postMessage({workerId:c.WORKER_ID,error:m,finished:!1})}}function h(w){var m;(w=w||{}).chunkSize||(w.chunkSize=c.RemoteChunkSize),l.call(this,w),this._nextChunk=r?function(){this._readChunk(),this._chunkLoaded()}:function(){this._readChunk()},this.stream=function(d){this._input=d,this._nextChunk()},this._readChunk=function(){if(this._finished)this._chunkLoaded();else{if(m=new XMLHttpRequest,this._config.withCredentials&&(m.withCredentials=this._config.withCredentials),r||(m.onload=L(this._chunkLoaded,this),m.onerror=L(this._chunkError,this)),m.open(this._config.downloadRequestBody?"POST":"GET",this._input,!r),this._config.downloadRequestHeaders){var d,p=this._config.downloadRequestHeaders;for(d in p)m.setRequestHeader(d,p[d])}var y;this._config.chunkSize&&(y=this._start+this._config.chunkSize-1,m.setRequestHeader("Range","bytes="+this._start+"-"+y));try{m.send(this._config.downloadRequestBody)}catch(_){this._chunkError(_.message)}r&&m.status===0&&this._chunkError()}},this._chunkLoaded=function(){m.readyState===4&&(m.status<200||400<=m.status?this._chunkError():(this._start+=this._config.chunkSize||m.responseText.length,this._finished=!this._config.chunkSize||this._start>=(d=>(d=d.getResponseHeader("Content-Range"))!==null?parseInt(d.substring(d.lastIndexOf("/")+1)):-1)(m),this.parseChunk(m.responseText)))},this._chunkError=function(d){d=m.statusText||d,this._sendError(new Error(d))}}function g(w){(w=w||{}).chunkSize||(w.chunkSize=c.LocalChunkSize),l.call(this,w);var m,d,p=typeof FileReader<"u";this.stream=function(y){this._input=y,d=y.slice||y.webkitSlice||y.mozSlice,p?((m=new FileReader).onload=L(this._chunkLoaded,this),m.onerror=L(this._chunkError,this)):m=new FileReaderSync,this._nextChunk()},this._nextChunk=function(){this._finished||this._config.preview&&!(this._rowCount<this._config.preview)||this._readChunk()},this._readChunk=function(){var y=this._input,_=(this._config.chunkSize&&(_=Math.min(this._start+this._config.chunkSize,this._input.size),y=d.call(y,this._start,_)),m.readAsText(y,this._config.encoding));p||this._chunkLoaded({target:{result:_}})},this._chunkLoaded=function(y){this._start+=this._config.chunkSize,this._finished=!this._config.chunkSize||this._start>=this._input.size,this.parseChunk(y.target.result)},this._chunkError=function(){this._sendError(m.error)}}function v(w){var m;l.call(this,w=w||{}),this.stream=function(d){return m=d,this._nextChunk()},this._nextChunk=function(){var d,p;if(!this._finished)return d=this._config.chunkSize,m=d?(p=m.substring(0,d),m.substring(d)):(p=m,""),this._finished=!m,this.parseChunk(p)}}function A(w){l.call(this,w=w||{});var m=[],d=!0,p=!1;this.pause=function(){l.prototype.pause.apply(this,arguments),this._input.pause()},this.resume=function(){l.prototype.resume.apply(this,arguments),this._input.resume()},this.stream=function(y){this._input=y,this._input.on("data",this._streamData),this._input.on("end",this._streamEnd),this._input.on("error",this._streamError)},this._checkIsFinished=function(){p&&m.length===1&&(this._finished=!0)},this._nextChunk=function(){this._checkIsFinished(),m.length?this.parseChunk(m.shift()):d=!0},this._streamData=L(function(y){try{m.push(typeof y=="string"?y:y.toString(this._config.encoding)),d&&(d=!1,this._checkIsFinished(),this.parseChunk(m.shift()))}catch(_){this._streamError(_)}},this),this._streamError=L(function(y){this._streamCleanUp(),this._sendError(y)},this),this._streamEnd=L(function(){this._streamCleanUp(),p=!0,this._streamData("")},this),this._streamCleanUp=L(function(){this._input.removeListener("data",this._streamData),this._input.removeListener("end",this._streamEnd),this._input.removeListener("error",this._streamError)},this)}function b(w){var m,d,p,y,_=Math.pow(2,53),T=-_,E=/^\s*-?(\d+\.?|\.\d+|\d+\.\d+)([eE][-+]?\d+)?\s*$/,H=/^((\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d\.\d+([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z)))$/,z=this,ae=0,Y=0,me=!1,ne=!1,oe=[],X={data:[],errors:[],meta:{}};function De(C){return w.skipEmptyLines==="greedy"?C.join("").trim()==="":C.length===1&&C[0].length===0}function ve(){if(X&&p&&(O("Delimiter","UndetectableDelimiter","Unable to auto-detect delimiting character; defaulted to '"+c.DefaultDelimiter+"'"),p=!1),w.skipEmptyLines&&(X.data=X.data.filter(function(j){return!De(j)})),Ne()){let j=function(Q,K){S(w.transformHeader)&&(Q=w.transformHeader(Q,K)),oe.push(Q)};var D=j;if(X)if(Array.isArray(X.data[0])){for(var C=0;Ne()&&C<X.data.length;C++)X.data[C].forEach(j);X.data.splice(0,1)}else X.data.forEach(j)}function P(j,Q){for(var K=w.header?{}:[],re=0;re<j.length;re++){var ee=re,Z=j[re],Z=((he,de)=>(be=>(w.dynamicTypingFunction&&w.dynamicTyping[be]===void 0&&(w.dynamicTyping[be]=w.dynamicTypingFunction(be)),(w.dynamicTyping[be]||w.dynamicTyping)===!0))(he)?de==="true"||de==="TRUE"||de!=="false"&&de!=="FALSE"&&((be=>{if(E.test(be)&&(be=parseFloat(be),T<be&&be<_))return 1})(de)?parseFloat(de):H.test(de)?new Date(de):de===""?null:de):de)(ee=w.header?re>=oe.length?"__parsed_extra":oe[re]:ee,Z=w.transform?w.transform(Z,ee):Z);ee==="__parsed_extra"?(K[ee]=K[ee]||[],K[ee].push(Z)):K[ee]=Z}return w.header&&(re>oe.length?O("FieldMismatch","TooManyFields","Too many fields: expected "+oe.length+" fields but parsed "+re,Y+Q):re<oe.length&&O("FieldMismatch","TooFewFields","Too few fields: expected "+oe.length+" fields but parsed "+re,Y+Q)),K}var x;X&&(w.header||w.dynamicTyping||w.transform)&&(x=1,!X.data.length||Array.isArray(X.data[0])?(X.data=X.data.map(P),x=X.data.length):X.data=P(X.data,0),w.header&&X.meta&&(X.meta.fields=oe),Y+=x)}function Ne(){return w.header&&oe.length===0}function O(C,P,x,D){C={type:C,code:P,message:x},D!==void 0&&(C.row=D),X.errors.push(C)}S(w.step)&&(y=w.step,w.step=function(C){X=C,Ne()?ve():(ve(),X.data.length!==0&&(ae+=C.data.length,w.preview&&ae>w.preview?d.abort():(X.data=X.data[0],y(X,z))))}),this.parse=function(C,P,x){var D=w.quoteChar||'"',D=(w.newline||(w.newline=this.guessLineEndings(C,D)),p=!1,w.delimiter?S(w.delimiter)&&(w.delimiter=w.delimiter(C),X.meta.delimiter=w.delimiter):((D=((j,Q,K,re,ee)=>{var Z,he,de,be;ee=ee||[",","	","|",";",c.RECORD_SEP,c.UNIT_SEP];for(var at=0;at<ee.length;at++){for(var Ee,Ce=ee[at],Se=0,ft=0,Me=0,Ye=(de=void 0,new B({comments:re,delimiter:Ce,newline:Q,preview:10}).parse(j)),tt=0;tt<Ye.data.length;tt++)K&&De(Ye.data[tt])?Me++:(Ee=Ye.data[tt].length,ft+=Ee,de===void 0?de=Ee:0<Ee&&(Se+=Math.abs(Ee-de),de=Ee));0<Ye.data.length&&(ft/=Ye.data.length-Me),(he===void 0||Se<=he)&&(be===void 0||be<ft)&&1.99<ft&&(he=Se,Z=Ce,be=ft)}return{successful:!!(w.delimiter=Z),bestDelimiter:Z}})(C,w.newline,w.skipEmptyLines,w.comments,w.delimitersToGuess)).successful?w.delimiter=D.bestDelimiter:(p=!0,w.delimiter=c.DefaultDelimiter),X.meta.delimiter=w.delimiter),F(w));return w.preview&&w.header&&D.preview++,m=C,d=new B(D),X=d.parse(m,P,x),ve(),me?{meta:{paused:!0}}:X||{meta:{paused:!1}}},this.paused=function(){return me},this.pause=function(){me=!0,d.abort(),m=S(w.chunk)?"":m.substring(d.getCharIndex())},this.resume=function(){z.streamer._halted?(me=!1,z.streamer.parseChunk(m,!0)):setTimeout(z.resume,3)},this.aborted=function(){return ne},this.abort=function(){ne=!0,d.abort(),X.meta.aborted=!0,S(w.complete)&&w.complete(X),m=""},this.guessLineEndings=function(j,D){j=j.substring(0,1048576);var D=new RegExp(N(D)+"([^]*?)"+N(D),"gm"),x=(j=j.replace(D,"")).split("\r"),D=j.split(`
`),j=1<D.length&&D[0].length<x[0].length;if(x.length===1||j)return`
`;for(var Q=0,K=0;K<x.length;K++)x[K][0]===`
`&&Q++;return Q>=x.length/2?`\r
`:"\r"}}function N(w){return w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function B(w){var m=(w=w||{}).delimiter,d=w.newline,p=w.comments,y=w.step,_=w.preview,T=w.fastMode,E=null,H=!1,z=w.quoteChar==null?'"':w.quoteChar,ae=z;if(w.escapeChar!==void 0&&(ae=w.escapeChar),(typeof m!="string"||-1<c.BAD_DELIMITERS.indexOf(m))&&(m=","),p===m)throw new Error("Comment character same as delimiter");p===!0?p="#":(typeof p!="string"||-1<c.BAD_DELIMITERS.indexOf(p))&&(p=!1),d!==`
`&&d!=="\r"&&d!==`\r
`&&(d=`
`);var Y=0,me=!1;this.parse=function(ne,oe,X){if(typeof ne!="string")throw new Error("Input must be a string");var De=ne.length,ve=m.length,Ne=d.length,O=p.length,C=S(y),P=[],x=[],D=[],j=Y=0;if(!ne)return Se();if(T||T!==!1&&ne.indexOf(z)===-1){for(var Q=ne.split(d),K=0;K<Q.length;K++){if(D=Q[K],Y+=D.length,K!==Q.length-1)Y+=d.length;else if(X)return Se();if(!p||D.substring(0,O)!==p){if(C){if(P=[],be(D.split(m)),ft(),me)return Se()}else be(D.split(m));if(_&&_<=K)return P=P.slice(0,_),Se(!0)}}return Se()}for(var re=ne.indexOf(m,Y),ee=ne.indexOf(d,Y),Z=new RegExp(N(ae)+N(z),"g"),he=ne.indexOf(z,Y);;)if(ne[Y]===z)for(he=Y,Y++;;){if((he=ne.indexOf(z,he+1))===-1)return X||x.push({type:"Quotes",code:"MissingQuotes",message:"Quoted field unterminated",row:P.length,index:Y}),Ee();if(he===De-1)return Ee(ne.substring(Y,he).replace(Z,z));if(z===ae&&ne[he+1]===ae)he++;else if(z===ae||he===0||ne[he-1]!==ae){re!==-1&&re<he+1&&(re=ne.indexOf(m,he+1));var de=at((ee=ee!==-1&&ee<he+1?ne.indexOf(d,he+1):ee)===-1?re:Math.min(re,ee));if(ne.substr(he+1+de,ve)===m){D.push(ne.substring(Y,he).replace(Z,z)),ne[Y=he+1+de+ve]!==z&&(he=ne.indexOf(z,Y)),re=ne.indexOf(m,Y),ee=ne.indexOf(d,Y);break}if(de=at(ee),ne.substring(he+1+de,he+1+de+Ne)===d){if(D.push(ne.substring(Y,he).replace(Z,z)),Ce(he+1+de+Ne),re=ne.indexOf(m,Y),he=ne.indexOf(z,Y),C&&(ft(),me))return Se();if(_&&P.length>=_)return Se(!0);break}x.push({type:"Quotes",code:"InvalidQuotes",message:"Trailing quote on quoted field is malformed",row:P.length,index:Y}),he++}}else if(p&&D.length===0&&ne.substring(Y,Y+O)===p){if(ee===-1)return Se();Y=ee+Ne,ee=ne.indexOf(d,Y),re=ne.indexOf(m,Y)}else if(re!==-1&&(re<ee||ee===-1))D.push(ne.substring(Y,re)),Y=re+ve,re=ne.indexOf(m,Y);else{if(ee===-1)break;if(D.push(ne.substring(Y,ee)),Ce(ee+Ne),C&&(ft(),me))return Se();if(_&&P.length>=_)return Se(!0)}return Ee();function be(Me){P.push(Me),j=Y}function at(Me){var Ye=0;return Ye=Me!==-1&&(Me=ne.substring(he+1,Me))&&Me.trim()===""?Me.length:Ye}function Ee(Me){return X||(Me===void 0&&(Me=ne.substring(Y)),D.push(Me),Y=De,be(D),C&&ft()),Se()}function Ce(Me){Y=Me,be(D),D=[],ee=ne.indexOf(d,Y)}function Se(Me){if(w.header&&!oe&&P.length&&!H){var Ye=P[0],tt=Object.create(null),nr=new Set(Ye);let Gr=!1;for(let Ct=0;Ct<Ye.length;Ct++){let pt=Ye[Ct];if(tt[pt=S(w.transformHeader)?w.transformHeader(pt,Ct):pt]){let vn,$r=tt[pt];for(;vn=pt+"_"+$r,$r++,nr.has(vn););nr.add(vn),Ye[Ct]=vn,tt[pt]++,Gr=!0,(E=E===null?{}:E)[vn]=pt}else tt[pt]=1,Ye[Ct]=pt;nr.add(pt)}Gr&&console.warn("Duplicate headers found and renamed."),H=!0}return{data:P,errors:x,meta:{delimiter:m,linebreak:d,aborted:me,truncated:!!Me,cursor:j+(oe||0),renamedHeaders:E}}}function ft(){y(Se()),P=[],x=[]}},this.abort=function(){me=!0},this.getCharIndex=function(){return Y}}function U(w){var m=w.data,d=s[m.workerId],p=!1;if(m.error)d.userError(m.error,m.file);else if(m.results&&m.results.data){var y={abort:function(){p=!0,$(m.workerId,{data:[],errors:[],meta:{aborted:!0}})},pause:V,resume:V};if(S(d.userStep)){for(var _=0;_<m.results.data.length&&(d.userStep({data:m.results.data[_],errors:m.results.errors,meta:m.results.meta},y),!p);_++);delete m.results}else S(d.userChunk)&&(d.userChunk(m.results,y,m.file),delete m.results)}m.finished&&!p&&$(m.workerId,m.results)}function $(w,m){var d=s[w];S(d.userComplete)&&d.userComplete(m),d.terminate(),delete s[w]}function V(){throw new Error("Not implemented.")}function F(w){if(typeof w!="object"||w===null)return w;var m,d=Array.isArray(w)?[]:{};for(m in w)d[m]=F(w[m]);return d}function L(w,m){return function(){w.apply(m,arguments)}}function S(w){return typeof w=="function"}return c.parse=function(w,m){var d=(m=m||{}).dynamicTyping||!1;if(S(d)&&(m.dynamicTypingFunction=d,d={}),m.dynamicTyping=d,m.transform=!!S(m.transform)&&m.transform,!m.worker||!c.WORKERS_SUPPORTED)return d=null,c.NODE_STREAM_INPUT,typeof w=="string"?(w=(p=>p.charCodeAt(0)!==65279?p:p.slice(1))(w),d=new(m.download?h:v)(m)):w.readable===!0&&S(w.read)&&S(w.on)?d=new A(m):(e.File&&w instanceof File||w instanceof Object)&&(d=new g(m)),d.stream(w);(d=(()=>{var p;return!!c.WORKERS_SUPPORTED&&(p=(()=>{var y=e.URL||e.webkitURL||null,_=n.toString();return c.BLOB_URL||(c.BLOB_URL=y.createObjectURL(new Blob(["var global = (function() { if (typeof self !== 'undefined') { return self; } if (typeof window !== 'undefined') { return window; } if (typeof global !== 'undefined') { return global; } return {}; })(); global.IS_PAPA_WORKER=true; ","(",_,")();"],{type:"text/javascript"})))})(),(p=new e.Worker(p)).onmessage=U,p.id=a++,s[p.id]=p)})()).userStep=m.step,d.userChunk=m.chunk,d.userComplete=m.complete,d.userError=m.error,m.step=S(m.step),m.chunk=S(m.chunk),m.complete=S(m.complete),m.error=S(m.error),delete m.worker,d.postMessage({input:w,config:m,workerId:d.id})},c.unparse=function(w,m){var d=!1,p=!0,y=",",_=`\r
`,T='"',E=T+T,H=!1,z=null,ae=!1,Y=((()=>{if(typeof m=="object"){if(typeof m.delimiter!="string"||c.BAD_DELIMITERS.filter(function(oe){return m.delimiter.indexOf(oe)!==-1}).length||(y=m.delimiter),typeof m.quotes!="boolean"&&typeof m.quotes!="function"&&!Array.isArray(m.quotes)||(d=m.quotes),typeof m.skipEmptyLines!="boolean"&&typeof m.skipEmptyLines!="string"||(H=m.skipEmptyLines),typeof m.newline=="string"&&(_=m.newline),typeof m.quoteChar=="string"&&(T=m.quoteChar),typeof m.header=="boolean"&&(p=m.header),Array.isArray(m.columns)){if(m.columns.length===0)throw new Error("Option columns is empty");z=m.columns}m.escapeChar!==void 0&&(E=m.escapeChar+T),m.escapeFormulae instanceof RegExp?ae=m.escapeFormulae:typeof m.escapeFormulae=="boolean"&&m.escapeFormulae&&(ae=/^[=+\-@\t\r].*$/)}})(),new RegExp(N(T),"g"));if(typeof w=="string"&&(w=JSON.parse(w)),Array.isArray(w)){if(!w.length||Array.isArray(w[0]))return me(null,w,H);if(typeof w[0]=="object")return me(z||Object.keys(w[0]),w,H)}else if(typeof w=="object")return typeof w.data=="string"&&(w.data=JSON.parse(w.data)),Array.isArray(w.data)&&(w.fields||(w.fields=w.meta&&w.meta.fields||z),w.fields||(w.fields=Array.isArray(w.data[0])?w.fields:typeof w.data[0]=="object"?Object.keys(w.data[0]):[]),Array.isArray(w.data[0])||typeof w.data[0]=="object"||(w.data=[w.data])),me(w.fields||[],w.data||[],H);throw new Error("Unable to serialize unrecognized input");function me(oe,X,De){var ve="",Ne=(typeof oe=="string"&&(oe=JSON.parse(oe)),typeof X=="string"&&(X=JSON.parse(X)),Array.isArray(oe)&&0<oe.length),O=!Array.isArray(X[0]);if(Ne&&p){for(var C=0;C<oe.length;C++)0<C&&(ve+=y),ve+=ne(oe[C],C);0<X.length&&(ve+=_)}for(var P=0;P<X.length;P++){var x=(Ne?oe:X[P]).length,D=!1,j=Ne?Object.keys(X[P]).length===0:X[P].length===0;if(De&&!Ne&&(D=De==="greedy"?X[P].join("").trim()==="":X[P].length===1&&X[P][0].length===0),De==="greedy"&&Ne){for(var Q=[],K=0;K<x;K++){var re=O?oe[K]:K;Q.push(X[P][re])}D=Q.join("").trim()===""}if(!D){for(var ee=0;ee<x;ee++){0<ee&&!j&&(ve+=y);var Z=Ne&&O?oe[ee]:ee;ve+=ne(X[P][Z],ee)}P<X.length-1&&(!De||0<x&&!j)&&(ve+=_)}}return ve}function ne(oe,X){var De,ve;return oe==null?"":oe.constructor===Date?JSON.stringify(oe).slice(1,25):(ve=!1,ae&&typeof oe=="string"&&ae.test(oe)&&(oe="'"+oe,ve=!0),De=oe.toString().replace(Y,E),(ve=ve||d===!0||typeof d=="function"&&d(oe,X)||Array.isArray(d)&&d[X]||((Ne,O)=>{for(var C=0;C<O.length;C++)if(-1<Ne.indexOf(O[C]))return!0;return!1})(De,c.BAD_DELIMITERS)||-1<De.indexOf(y)||De.charAt(0)===" "||De.charAt(De.length-1)===" ")?T+De+T:De)}},c.RECORD_SEP="",c.UNIT_SEP="",c.BYTE_ORDER_MARK="\uFEFF",c.BAD_DELIMITERS=["\r",`
`,'"',c.BYTE_ORDER_MARK],c.WORKERS_SUPPORTED=!r&&!!e.Worker,c.NODE_STREAM_INPUT=1,c.LocalChunkSize=10485760,c.RemoteChunkSize=5242880,c.DefaultDelimiter=",",c.Parser=B,c.ParserHandle=b,c.NetworkStreamer=h,c.FileStreamer=g,c.StringStreamer=v,c.ReadableStreamStreamer=A,e.jQuery&&((t=e.jQuery).fn.parse=function(w){var m=w.config||{},d=[];return this.each(function(_){if(!(t(this).prop("tagName").toUpperCase()==="INPUT"&&t(this).attr("type").toLowerCase()==="file"&&e.FileReader)||!this.files||this.files.length===0)return!0;for(var T=0;T<this.files.length;T++)d.push({file:this.files[T],inputElem:this,instanceConfig:t.extend({},m)})}),p(),this;function p(){if(d.length===0)S(w.complete)&&w.complete();else{var _,T,E,H,z=d[0];if(S(w.before)){var ae=w.before(z.file,z.inputElem);if(typeof ae=="object"){if(ae.action==="abort")return _="AbortError",T=z.file,E=z.inputElem,H=ae.reason,void(S(w.error)&&w.error({name:_},T,E,H));if(ae.action==="skip")return void y();typeof ae.config=="object"&&(z.instanceConfig=t.extend(z.instanceConfig,ae.config))}else if(ae==="skip")return void y()}var Y=z.instanceConfig.complete;z.instanceConfig.complete=function(me){S(Y)&&Y(me,z.file,z.inputElem),y()},c.parse(z.file,z.instanceConfig)}}function y(){d.splice(0,1),p()}}),i&&(e.onmessage=function(w){w=w.data,c.WORKER_ID===void 0&&w&&(c.WORKER_ID=w.workerId),typeof w.input=="string"?e.postMessage({workerId:c.WORKER_ID,results:c.parse(w.input,w.config),finished:!0}):(e.File&&w.input instanceof File||w.input instanceof Object)&&(w=c.parse(w.input,w.config))&&e.postMessage({workerId:c.WORKER_ID,results:w,finished:!0})}),(h.prototype=Object.create(l.prototype)).constructor=h,(g.prototype=Object.create(l.prototype)).constructor=g,(v.prototype=Object.create(v.prototype)).constructor=v,(A.prototype=Object.create(l.prototype)).constructor=A,c})});/**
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
 */var sd=()=>{};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var cd=function(n){let e=[],t=0;for(let r=0;r<n.length;r++){let i=n.charCodeAt(r);i<128?e[t++]=i:i<2048?(e[t++]=i>>6|192,e[t++]=i&63|128):(i&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(i=65536+((i&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=i>>18|240,e[t++]=i>>12&63|128,e[t++]=i>>6&63|128,e[t++]=i&63|128):(e[t++]=i>>12|224,e[t++]=i>>6&63|128,e[t++]=i&63|128)}return e},Xg=function(n){let e=[],t=0,r=0;for(;t<n.length;){let i=n[t++];if(i<128)e[r++]=String.fromCharCode(i);else if(i>191&&i<224){let s=n[t++];e[r++]=String.fromCharCode((i&31)<<6|s&63)}else if(i>239&&i<365){let s=n[t++],a=n[t++],c=n[t++],l=((i&7)<<18|(s&63)<<12|(a&63)<<6|c&63)-65536;e[r++]=String.fromCharCode(55296+(l>>10)),e[r++]=String.fromCharCode(56320+(l&1023))}else{let s=n[t++],a=n[t++];e[r++]=String.fromCharCode((i&15)<<12|(s&63)<<6|a&63)}}return e.join("")},ud={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<n.length;i+=3){let s=n[i],a=i+1<n.length,c=a?n[i+1]:0,l=i+2<n.length,h=l?n[i+2]:0,g=s>>2,v=(s&3)<<4|c>>4,A=(c&15)<<2|h>>6,b=h&63;l||(b=64,a||(A=64)),r.push(t[g],t[v],t[A],t[b])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(cd(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):Xg(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<n.length;){let s=t[n.charAt(i++)],c=i<n.length?t[n.charAt(i)]:0;++i;let h=i<n.length?t[n.charAt(i)]:64;++i;let v=i<n.length?t[n.charAt(i)]:64;if(++i,s==null||c==null||h==null||v==null)throw new Ca;let A=s<<2|c>>4;if(r.push(A),h!==64){let b=c<<4&240|h>>2;if(r.push(b),v!==64){let N=h<<6&192|v;r.push(N)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}},Ca=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},Zg=function(n){let e=cd(n);return ud.encodeByteArray(e,!0)},ci=function(n){return Zg(n).replace(/\./g,"")},Ts=function(n){try{return ud.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */function ld(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */var e_=()=>ld().__FIREBASE_DEFAULTS__,t_=()=>{if(typeof process>"u"||typeof process.env>"u")return;let n=process.env.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},n_=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=n&&Ts(n[1]);return e&&JSON.parse(e)},As=()=>{try{return sd()||e_()||t_()||n_()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},hd=n=>As()?.emulatorHosts?.[n],dd=n=>{let e=hd(n);if(!e)return;let t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);let r=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),r]:[e.substring(0,t),r]},Da=()=>As()?.config,fd=n=>As()?.[`_${n}`];/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Es=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,r))}}};/**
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
 */function Rn(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Na(n){return(await fetch(n,{credentials:"include"})).ok}/**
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
 */function pd(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},r=e||"demo-project",i=n.iat||0,s=n.sub||n.user_id;if(!s)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let a={iss:`https://securetoken.google.com/${r}`,aud:r,iat:i,exp:i+3600,auth_time:i,sub:s,user_id:s,firebase:{sign_in_provider:"custom",identities:{}},...n};return[ci(JSON.stringify(t)),ci(JSON.stringify(a)),""].join(".")}var ai={};function r_(){let n={prod:[],emulator:[]};for(let e of Object.keys(ai))ai[e]?n.emulator.push(e):n.prod.push(e);return n}function i_(n){let e=document.getElementById(n),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",n),t=!0),{created:t,element:e}}var od=!1;function xa(n,e){if(typeof window>"u"||typeof document>"u"||!Rn(window.location.host)||ai[n]===e||ai[n]||od)return;ai[n]=e;function t(A){return`__firebase__banner__${A}`}let r="__firebase__banner",s=r_().prod.length>0;function a(){let A=document.getElementById(r);A&&A.remove()}function c(A){A.style.display="flex",A.style.background="#7faaf0",A.style.position="fixed",A.style.bottom="5px",A.style.left="5px",A.style.padding=".5em",A.style.borderRadius="5px",A.style.alignItems="center"}function l(A,b){A.setAttribute("width","24"),A.setAttribute("id",b),A.setAttribute("height","24"),A.setAttribute("viewBox","0 0 24 24"),A.setAttribute("fill","none"),A.style.marginLeft="-6px"}function h(){let A=document.createElement("span");return A.style.cursor="pointer",A.style.marginLeft="16px",A.style.fontSize="24px",A.innerHTML=" &times;",A.onclick=()=>{od=!0,a()},A}function g(A,b){A.setAttribute("id",b),A.innerText="Learn more",A.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",A.setAttribute("target","__blank"),A.style.paddingLeft="5px",A.style.textDecoration="underline"}function v(){let A=i_(r),b=t("text"),N=document.getElementById(b)||document.createElement("span"),B=t("learnmore"),U=document.getElementById(B)||document.createElement("a"),$=t("preprendIcon"),V=document.getElementById($)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(A.created){let F=A.element;c(F),g(U,B);let L=h();l(V,$),F.append(V,N,U,L),document.body.appendChild(F)}s?(N.innerText="Preview backend disconnected.",V.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(V.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,N.innerText="Preview backend running in this workspace."),N.setAttribute("id",b)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",v):v()}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Xe(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function md(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Xe())}function s_(){let n=As()?.forceEnvironment;if(n==="node")return!0;if(n==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function gd(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function _d(){let n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function yd(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function wd(){let n=Xe();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function Id(){return!s_()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function Oa(){try{return typeof indexedDB=="object"}catch{return!1}}function vd(){return new Promise((n,e)=>{try{let t=!0,r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),t||self.indexedDB.deleteDatabase(r),n(!0)},i.onupgradeneeded=()=>{t=!1},i.onerror=()=>{e(i.error?.message||"")}}catch(t){e(t)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var o_="FirebaseError",ut=class n extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=o_,Object.setPrototypeOf(this,n.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Ut.prototype.create)}},Ut=class{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){let r=t[0]||{},i=`${this.service}/${e}`,s=this.errors[e],a=s?a_(s,r):"Error",c=`${this.serviceName}: ${a} (${i}).`;return new ut(i,c,r)}};function a_(n,e){return n.replace(c_,(t,r)=>{let i=e[r];return i!=null?String(i):`<${r}?>`})}var c_=/\{\$([^}]+)}/g;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */function sn(n,e){if(n===e)return!0;let t=Object.keys(n),r=Object.keys(e);for(let i of t){if(!r.includes(i))return!1;let s=n[i],a=e[i];if(ad(s)&&ad(a)){if(!sn(s,a))return!1}else if(s!==a)return!1}for(let i of r)if(!t.includes(i))return!1;return!0}function ad(n){return n!==null&&typeof n=="object"}/**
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
 */function bs(n){let e=[];for(let[t,r]of Object.entries(n))Array.isArray(r)?r.forEach(i=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function or(n){let e={};return n.replace(/^\?/,"").split("&").forEach(r=>{if(r){let[i,s]=r.split("=");e[decodeURIComponent(i)]=decodeURIComponent(s)}}),e}function ar(n){let e=n.indexOf("?");if(!e)return"";let t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ed(n,e){let t=new ka(n,e);return t.subscribe.bind(t)}var ka=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,r){let i;if(e===void 0&&t===void 0&&r===void 0)throw new Error("Missing Observer.");u_(e,["next","error","complete"])?i=e:i={next:e,error:t,complete:r},i.next===void 0&&(i.next=Pa),i.error===void 0&&(i.error=Pa),i.complete===void 0&&(i.complete=Pa);let s=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),s}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function u_(n,e){if(typeof n!="object"||n===null)return!1;for(let t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function Pa(){}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var rE=14400*1e3;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */function Fe(n){return n&&n._delegate?n._delegate:n}var mt=class{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};/**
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
 */var Pn="[DEFAULT]";/**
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
 */var Va=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let r=new Es;if(this.instancesDeferred.set(t,r),this.isInitialized(t)||this.shouldAutoInitialize())try{let i=this.getOrInitializeService({instanceIdentifier:t});i&&r.resolve(i)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){let t=this.normalizeInstanceIdentifier(e?.identifier),r=e?.optional??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(i){if(r)return null;throw i}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(h_(e))try{this.getOrInitializeService({instanceIdentifier:Pn})}catch{}for(let[t,r]of this.instancesDeferred.entries()){let i=this.normalizeInstanceIdentifier(t);try{let s=this.getOrInitializeService({instanceIdentifier:i});r.resolve(s)}catch{}}}}clearInstance(e=Pn){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Pn){return this.instances.has(e)}getOptions(e=Pn){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let i=this.getOrInitializeService({instanceIdentifier:r,options:t});for(let[s,a]of this.instancesDeferred.entries()){let c=this.normalizeInstanceIdentifier(s);r===c&&a.resolve(i)}return i}onInit(e,t){let r=this.normalizeInstanceIdentifier(t),i=this.onInitCallbacks.get(r)??new Set;i.add(e),this.onInitCallbacks.set(r,i);let s=this.instances.get(r);return s&&e(s,r),()=>{i.delete(e)}}invokeOnInitCallbacks(e,t){let r=this.onInitCallbacks.get(t);if(r)for(let i of r)try{i(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:l_(e),options:t}),this.instances.set(e,r),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=Pn){return this.component?this.component.multipleInstances?e:Pn:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function l_(n){return n===Pn?void 0:n}function h_(n){return n.instantiationMode==="EAGER"}/**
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
 */var Ss=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new Va(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var d_=[],ge;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(ge||(ge={}));var f_={debug:ge.DEBUG,verbose:ge.VERBOSE,info:ge.INFO,warn:ge.WARN,error:ge.ERROR,silent:ge.SILENT},p_=ge.INFO,m_={[ge.DEBUG]:"log",[ge.VERBOSE]:"log",[ge.INFO]:"info",[ge.WARN]:"warn",[ge.ERROR]:"error"},g_=(n,e,...t)=>{if(e<n.logLevel)return;let r=new Date().toISOString(),i=m_[e];if(i)console[i](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},on=class{constructor(e){this.name=e,this._logLevel=p_,this._logHandler=g_,this._userLogHandler=null,d_.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in ge))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?f_[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,ge.DEBUG,...e),this._logHandler(this,ge.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,ge.VERBOSE,...e),this._logHandler(this,ge.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,ge.INFO,...e),this._logHandler(this,ge.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,ge.WARN,...e),this._logHandler(this,ge.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,ge.ERROR,...e),this._logHandler(this,ge.ERROR,...e)}};var __=(n,e)=>e.some(t=>n instanceof t),Td,Ad;function y_(){return Td||(Td=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function w_(){return Ad||(Ad=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var bd=new WeakMap,Ma=new WeakMap,Sd=new WeakMap,La=new WeakMap,Ua=new WeakMap;function I_(n){let e=new Promise((t,r)=>{let i=()=>{n.removeEventListener("success",s),n.removeEventListener("error",a)},s=()=>{t(Nt(n.result)),i()},a=()=>{r(n.error),i()};n.addEventListener("success",s),n.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&bd.set(t,n)}).catch(()=>{}),Ua.set(e,n),e}function v_(n){if(Ma.has(n))return;let e=new Promise((t,r)=>{let i=()=>{n.removeEventListener("complete",s),n.removeEventListener("error",a),n.removeEventListener("abort",a)},s=()=>{t(),i()},a=()=>{r(n.error||new DOMException("AbortError","AbortError")),i()};n.addEventListener("complete",s),n.addEventListener("error",a),n.addEventListener("abort",a)});Ma.set(n,e)}var Fa={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return Ma.get(n);if(e==="objectStoreNames")return n.objectStoreNames||Sd.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Nt(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function Rd(n){Fa=n(Fa)}function E_(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let r=n.call(Rs(this),e,...t);return Sd.set(r,e.sort?e.sort():[e]),Nt(r)}:w_().includes(n)?function(...e){return n.apply(Rs(this),e),Nt(bd.get(this))}:function(...e){return Nt(n.apply(Rs(this),e))}}function T_(n){return typeof n=="function"?E_(n):(n instanceof IDBTransaction&&v_(n),__(n,y_())?new Proxy(n,Fa):n)}function Nt(n){if(n instanceof IDBRequest)return I_(n);if(La.has(n))return La.get(n);let e=T_(n);return e!==n&&(La.set(n,e),Ua.set(e,n)),e}var Rs=n=>Ua.get(n);function Cd(n,e,{blocked:t,upgrade:r,blocking:i,terminated:s}={}){let a=indexedDB.open(n,e),c=Nt(a);return r&&a.addEventListener("upgradeneeded",l=>{r(Nt(a.result),l.oldVersion,l.newVersion,Nt(a.transaction),l)}),t&&a.addEventListener("blocked",l=>t(l.oldVersion,l.newVersion,l)),c.then(l=>{s&&l.addEventListener("close",()=>s()),i&&l.addEventListener("versionchange",h=>i(h.oldVersion,h.newVersion,h))}).catch(()=>{}),c}var A_=["get","getKey","getAll","getAllKeys","count"],b_=["put","add","delete","clear"],Ba=new Map;function Pd(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(Ba.get(e))return Ba.get(e);let t=e.replace(/FromIndex$/,""),r=e!==t,i=b_.includes(t);if(!(t in(r?IDBIndex:IDBObjectStore).prototype)||!(i||A_.includes(t)))return;let s=async function(a,...c){let l=this.transaction(a,i?"readwrite":"readonly"),h=l.store;return r&&(h=h.index(c.shift())),(await Promise.all([h[t](...c),i&&l.done]))[0]};return Ba.set(e,s),s}Rd(n=>({...n,get:(e,t,r)=>Pd(e,t)||n.get(e,t,r),has:(e,t)=>!!Pd(e,t)||n.has(e,t)}));/**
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
 */var ja=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(S_(t)){let r=t.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(t=>t).join(" ")}};function S_(n){return n.getComponent()?.type==="VERSION"}var za="@firebase/app",kd="0.14.6";/**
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
 */var Bt=new on("@firebase/app"),R_="@firebase/app-compat",P_="@firebase/analytics-compat",C_="@firebase/analytics",k_="@firebase/app-check-compat",D_="@firebase/app-check",N_="@firebase/auth",x_="@firebase/auth-compat",O_="@firebase/database",V_="@firebase/data-connect",L_="@firebase/database-compat",M_="@firebase/functions",F_="@firebase/functions-compat",U_="@firebase/installations",B_="@firebase/installations-compat",q_="@firebase/messaging",j_="@firebase/messaging-compat",z_="@firebase/performance",G_="@firebase/performance-compat",$_="@firebase/remote-config",K_="@firebase/remote-config-compat",W_="@firebase/storage",H_="@firebase/storage-compat",Q_="@firebase/firestore",J_="@firebase/ai",Y_="@firebase/firestore-compat",X_="firebase",Z_="12.6.0";/**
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
 */var Ga="[DEFAULT]",ey={[za]:"fire-core",[R_]:"fire-core-compat",[C_]:"fire-analytics",[P_]:"fire-analytics-compat",[D_]:"fire-app-check",[k_]:"fire-app-check-compat",[N_]:"fire-auth",[x_]:"fire-auth-compat",[O_]:"fire-rtdb",[V_]:"fire-data-connect",[L_]:"fire-rtdb-compat",[M_]:"fire-fn",[F_]:"fire-fn-compat",[U_]:"fire-iid",[B_]:"fire-iid-compat",[q_]:"fire-fcm",[j_]:"fire-fcm-compat",[z_]:"fire-perf",[G_]:"fire-perf-compat",[$_]:"fire-rc",[K_]:"fire-rc-compat",[W_]:"fire-gcs",[H_]:"fire-gcs-compat",[Q_]:"fire-fst",[Y_]:"fire-fst-compat",[J_]:"fire-vertex","fire-js":"fire-js",[X_]:"fire-js-all"};/**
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
 */var Ps=new Map,ty=new Map,$a=new Map;function Dd(n,e){try{n.container.addComponent(e)}catch(t){Bt.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function cn(n){let e=n.name;if($a.has(e))return Bt.debug(`There were multiple attempts to register component ${e}.`),!1;$a.set(e,n);for(let t of Ps.values())Dd(t,n);for(let t of ty.values())Dd(t,n);return!0}function Cs(n,e){let t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function gt(n){return n==null?!1:n.settings!==void 0}/**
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
 */var ny={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},an=new Ut("app","Firebase",ny);/**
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
 */var Ka=class{constructor(e,t,r){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new mt("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw an.create("app-deleted",{appName:this._name})}};/**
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
 */var cr=Z_;function Qa(n,e={}){let t=n;typeof e!="object"&&(e={name:e});let r={name:Ga,automaticDataCollectionEnabled:!0,...e},i=r.name;if(typeof i!="string"||!i)throw an.create("bad-app-name",{appName:String(i)});if(t||(t=Da()),!t)throw an.create("no-options");let s=Ps.get(i);if(s){if(sn(t,s.options)&&sn(r,s.config))return s;throw an.create("duplicate-app",{appName:i})}let a=new Ss(i);for(let l of $a.values())a.addComponent(l);let c=new Ka(t,r,a);return Ps.set(i,c),c}function Ja(n=Ga){let e=Ps.get(n);if(!e&&n===Ga&&Da())return Qa();if(!e)throw an.create("no-app",{appName:n});return e}function bt(n,e,t){let r=ey[n]??n;t&&(r+=`-${t}`);let i=r.match(/\s|\//),s=e.match(/\s|\//);if(i||s){let a=[`Unable to register library "${r}" with version "${e}":`];i&&a.push(`library name "${r}" contains illegal characters (whitespace or "/")`),i&&s&&a.push("and"),s&&a.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Bt.warn(a.join(" "));return}cn(new mt(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}/**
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
 */var ry="firebase-heartbeat-database",iy=1,ui="firebase-heartbeat-store",qa=null;function Vd(){return qa||(qa=Cd(ry,iy,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(ui)}catch(t){console.warn(t)}}}}).catch(n=>{throw an.create("idb-open",{originalErrorMessage:n.message})})),qa}async function sy(n){try{let t=(await Vd()).transaction(ui),r=await t.objectStore(ui).get(Ld(n));return await t.done,r}catch(e){if(e instanceof ut)Bt.warn(e.message);else{let t=an.create("idb-get",{originalErrorMessage:e?.message});Bt.warn(t.message)}}}async function Nd(n,e){try{let r=(await Vd()).transaction(ui,"readwrite");await r.objectStore(ui).put(e,Ld(n)),await r.done}catch(t){if(t instanceof ut)Bt.warn(t.message);else{let r=an.create("idb-set",{originalErrorMessage:t?.message});Bt.warn(r.message)}}}function Ld(n){return`${n.name}!${n.options.appId}`}/**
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
 */var oy=1024,ay=30,Wa=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new Ha(t),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){try{let t=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),r=xd();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===r||this._heartbeatsCache.heartbeats.some(i=>i.date===r))return;if(this._heartbeatsCache.heartbeats.push({date:r,agent:t}),this._heartbeatsCache.heartbeats.length>ay){let i=uy(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(i,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){Bt.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";let e=xd(),{heartbeatsToSend:t,unsentEntries:r}=cy(this._heartbeatsCache.heartbeats),i=ci(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,r.length>0?(this._heartbeatsCache.heartbeats=r,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(e){return Bt.warn(e),""}}};function xd(){return new Date().toISOString().substring(0,10)}function cy(n,e=oy){let t=[],r=n.slice();for(let i of n){let s=t.find(a=>a.agent===i.agent);if(s){if(s.dates.push(i.date),Od(t)>e){s.dates.pop();break}}else if(t.push({agent:i.agent,dates:[i.date]}),Od(t)>e){t.pop();break}r=r.slice(1)}return{heartbeatsToSend:t,unsentEntries:r}}var Ha=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Oa()?vd().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await sy(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){let r=await this.read();return Nd(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){let r=await this.read();return Nd(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}};function Od(n){return ci(JSON.stringify({version:2,heartbeats:n})).length}function uy(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let r=1;r<n.length;r++)n[r].date<t&&(t=n[r].date,e=r);return e}/**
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
 */function ly(n){cn(new mt("platform-logger",e=>new ja(e),"PRIVATE")),cn(new mt("heartbeat",e=>new Wa(e),"PRIVATE")),bt(za,kd,n),bt(za,kd,"esm2020"),bt("fire-js","")}ly("");var hy="firebase",dy="12.6.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */bt(hy,dy,"app");var ks;async function fy(n){if(ks)return ks;let e=await fetch(new URL("../daily/index.html",location.href),{referrerPolicy:"no-referrer"}),t=(await e.text()).match(/<script id="word-data"[^>]*>([^<]+)<\/script>/)?.[1];if(!e.ok||!t)throw Error("\uB370\uC77C\uB9AC \uAD50\uC7AC\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694.");return ks=await Ya(t,n),ks}async function Ya(n,e){let t=a=>Uint8Array.from(atob(a),c=>c.charCodeAt(0)),r=await crypto.subtle.importKey("raw",t(e.replace(/-/g,"+").replace(/_/g,"/")),"AES-GCM",!1,["decrypt"]),i=t(n),s=await crypto.subtle.decrypt({name:"AES-GCM",iv:i.slice(0,12)},r,i.slice(12));return JSON.parse(new TextDecoder().decode(s))}function py(n,e,t){let r=e?.classes[0].subjects.find(h=>h.bookName===n.book&&h.unit===(n.baseUnit||n.unit)),i=e?.editions?.find(h=>h.name===n.book&&(h.editionId||h.updatedAt||h.fileName)===r?.edition),s=t[r?.bookKey||n.book],a=i?.db||(!r||s?.source===r.edition)&&s?.db,c={words:n.words,count:n.words.length};if(!a)return c;let l=[];for(let[h,g]of n.ranges||[[n.start,n.end]]){if(!Number.isInteger(h)||!Number.isInteger(g)||h<1||g<h||g-h>1e3)return c;for(let v=h;v<=g;v++){if(!Array.isArray(a[v]))return c;l.push(...a[v])}}return n.words.every(([h,g])=>l.some(v=>v[0]===h&&v[1]===g))?{...c,words:l}:c}async function Md(n,e,t){if(!n.length)return[];let r=await fy(t);return n.map(i=>py(i,e,r))}function li(n){let e=Array.from(n);for(let t=e.length-1;t>0;t--){let r=Math.floor(Math.random()*(t+1));[e[t],e[r]]=[e[r],e[t]]}return e}var hi=n=>n.trim().toLowerCase();function Fd(n){let e=new Map;for(let{words:t}of n)for(let[r,i]of t){let s=hi(r);e.has(s)||e.set(s,new Set),e.get(s).add(i)}return e}function Ds(n,e=[]){let t=Fd(n),r=[];for(let{words:s,count:a}of n){let c=new Set(s.map(v=>v[1])),l=new Map(li(s).map(v=>[hi(v[0]),v])),h=li(l.values()),g=h.slice(0,a);if(h.length>a&&g.every(([v])=>e.some(A=>A.word===v))){let v=h.slice(a).find(([A])=>!e.some(b=>b.word===A));v&&(g[0]=v)}for(let[v,A]of g){let b=li(c).filter(N=>!t.get(hi(v)).has(N));if(!b.length)throw Error("\uAC1D\uAD00\uC2DD \uBCF4\uAE30\uB97C \uB9CC\uB4E4 \uC218 \uC788\uB3C4\uB85D \uB2E4\uB978 \uB73B\uC774 \uC788\uB294 \uBC94\uC704\uB97C \uC120\uD0DD\uD558\uC138\uC694.");r.push({word:v,choices:li([A,...b.slice(0,3)])})}}let i=li(r);return i.length>1&&i.every((s,a)=>s.word===e[a]?.word)&&i.push(i.shift()),i}function Ud(n,e,{groups:t,key:r}={}){let i=t&&Fd(t),s=[];return n.forEach((a,c)=>{let l=Number.isInteger(e[c])?a.choices[e[c]]??null:null,h=i?a.choices.find(v=>i.get(hi(a.word))?.has(v))??null:a.choices[r?.[c]]??null;(i?l!==null&&!!i.get(hi(a.word))?.has(l):Number.isInteger(e[c])&&e[c]===r?.[c])||s.push({word:a.word,chosen:l,answer:h})}),s}/**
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
 */function ef(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var tf=ef,nf=new Ut("auth","Firebase",ef());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vs=new on("@firebase/auth");function my(n,...e){Vs.logLevel<=ge.WARN&&Vs.warn(`Auth (${cr}): ${n}`,...e)}function xs(n,...e){Vs.logLevel<=ge.ERROR&&Vs.error(`Auth (${cr}): ${n}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qt(n,...e){throw vc(n,...e)}function ur(n,...e){return vc(n,...e)}function rf(n,e,t){let r={...tf(),[e]:t};return new Ut("auth","Firebase",r).create(e,{appName:n.name})}function kn(n){return rf(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function vc(n,...e){if(typeof n!="string"){let t=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=n.name),n._errorFactory.create(t,...r)}return nf.create(n,...e)}function ce(n,e,...t){if(!n)throw vc(e,...t)}function xt(n){let e="INTERNAL ASSERTION FAILED: "+n;throw xs(e),new Error(e)}function Dn(n,e){n||xt(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gy(){return Bd()==="http:"||Bd()==="https:"}function Bd(){return typeof self<"u"&&self.location?.protocol||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _y(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(gy()||_d()||"connection"in navigator)?navigator.onLine:!0}function yy(){if(typeof navigator>"u")return null;let n=navigator;return n.languages&&n.languages[0]||n.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Nn=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,Dn(t>e,"Short delay should be less than long delay!"),this.isMobile=md()||yd()}get(){return _y()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wy(n,e){Dn(n.emulator,"Emulator should always be set here");let{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ls=class{static initialize(e,t,r){this.fetchImpl=e,t&&(this.headersImpl=t),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;xt("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;xt("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;xt("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Iy={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vy=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],Ey=new Nn(3e4,6e4);function He(n,e){return n.tenantId&&!e.tenantId?{...e,tenantId:n.tenantId}:e}async function rt(n,e,t,r,i={}){return sf(n,i,async()=>{let s={},a={};r&&(e==="GET"?a=r:s={body:JSON.stringify(r)});let c=bs({key:n.config.apiKey,...a}).slice(1),l=await n._getAdditionalHeaders();l["Content-Type"]="application/json",n.languageCode&&(l["X-Firebase-Locale"]=n.languageCode);let h={method:e,headers:l,...s};return gd()||(h.referrerPolicy="no-referrer"),n.emulatorConfig&&Rn(n.emulatorConfig.host)&&(h.credentials="include"),Ls.fetch()(await of(n,n.config.apiHost,t,c),h)})}async function sf(n,e,t){n._canInitEmulator=!1;let r={...Iy,...e};try{let i=new rc(n),s=await Promise.race([t(),i.promise]);i.clearNetworkTimeout();let a=await s.json();if("needConfirmation"in a)throw fi(n,"account-exists-with-different-credential",a);if(s.ok&&!("errorMessage"in a))return a;{let c=s.ok?a.errorMessage:a.error.message,[l,h]=c.split(" : ");if(l==="FEDERATED_USER_ID_ALREADY_LINKED")throw fi(n,"credential-already-in-use",a);if(l==="EMAIL_EXISTS")throw fi(n,"email-already-in-use",a);if(l==="USER_DISABLED")throw fi(n,"user-disabled",a);let g=r[l]||l.toLowerCase().replace(/[_\s]+/g,"-");if(h)throw rf(n,g,h);qt(n,g)}}catch(i){if(i instanceof ut)throw i;qt(n,"network-request-failed",{message:String(i)})}}async function Mn(n,e,t,r,i={}){let s=await rt(n,e,t,r,i);return"mfaPendingCredential"in s&&qt(n,"multi-factor-auth-required",{_serverResponse:s}),s}async function of(n,e,t,r){let i=`${e}${t}?${r}`,s=n,a=s.config.emulator?wy(n.config,i):`${n.config.apiScheme}://${i}`;return vy.includes(t)&&(await s._persistenceManagerAvailable,s._getPersistenceType()==="COOKIE")?s._getPersistence()._getFinalTarget(a).toString():a}function Ty(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var rc=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,r)=>{this.timer=setTimeout(()=>r(ur(this.auth,"network-request-failed")),Ey.get())})}};function fi(n,e,t){let r={appName:n.name};t.email&&(r.email=t.email),t.phoneNumber&&(r.phoneNumber=t.phoneNumber);let i=ur(n,e,r);return i.customData._tokenResponse=t,i}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qd(n){return n!==void 0&&n.enterprise!==void 0}var Ms=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return Ty(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function af(n,e){return rt(n,"GET","/v2/recaptchaConfig",He(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ay(n,e){return rt(n,"POST","/v1/accounts:delete",e)}async function Fs(n,e){return rt(n,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pi(n){if(n)try{let e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function cf(n,e=!1){let t=Fe(n),r=await t.getIdToken(e),i=Ec(r);ce(i&&i.exp&&i.auth_time&&i.iat,t.auth,"internal-error");let s=typeof i.firebase=="object"?i.firebase:void 0,a=s?.sign_in_provider;return{claims:i,token:r,authTime:pi(Xa(i.auth_time)),issuedAtTime:pi(Xa(i.iat)),expirationTime:pi(Xa(i.exp)),signInProvider:a||null,signInSecondFactor:s?.sign_in_second_factor||null}}function Xa(n){return Number(n)*1e3}function Ec(n){let[e,t,r]=n.split(".");if(e===void 0||t===void 0||r===void 0)return xs("JWT malformed, contained fewer than 3 sections"),null;try{let i=Ts(t);return i?JSON.parse(i):(xs("Failed to decode base64 JWT payload"),null)}catch(i){return xs("Caught error parsing JWT payload as JSON",i?.toString()),null}}function jd(n){let e=Ec(n);return ce(e,"internal-error"),ce(typeof e.exp<"u","internal-error"),ce(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function yi(n,e,t=!1){if(t)return e;try{return await e}catch(r){throw r instanceof ut&&by(r)&&n.auth.currentUser===n&&await n.auth.signOut(),r}}function by({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ic=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){if(e){let t=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),t}else{this.errorBackoff=3e4;let r=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,r)}}schedule(e=!1){if(!this.isRunning)return;let t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){e?.code==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wi=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=pi(this.lastLoginAt),this.creationTime=pi(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};/**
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
 */async function Us(n){let e=n.auth,t=await n.getIdToken(),r=await yi(n,Fs(e,{idToken:t}));ce(r?.users.length,e,"internal-error");let i=r.users[0];n._notifyReloadListener(i);let s=i.providerUserInfo?.length?lf(i.providerUserInfo):[],a=Sy(n.providerData,s),c=n.isAnonymous,l=!(n.email&&i.passwordHash)&&!a?.length,h=c?l:!1,g={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:a,metadata:new wi(i.createdAt,i.lastLoginAt),isAnonymous:h};Object.assign(n,g)}async function uf(n){let e=Fe(n);await Us(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function Sy(n,e){return[...n.filter(r=>!e.some(i=>i.providerId===r.providerId)),...e]}function lf(n){return n.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ry(n,e){let t=await sf(n,{},async()=>{let r=bs({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:s}=n.config,a=await of(n,i,"/v1/token",`key=${s}`),c=await n._getAdditionalHeaders();c["Content-Type"]="application/x-www-form-urlencoded";let l={method:"POST",headers:c,body:r};return n.emulatorConfig&&Rn(n.emulatorConfig.host)&&(l.credentials="include"),Ls.fetch()(a,l)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function Py(n,e){return rt(n,"POST","/v2/accounts:revokeToken",He(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mi=class n{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){ce(e.idToken,"internal-error"),ce(typeof e.idToken<"u","internal-error"),ce(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):jd(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){ce(e.length!==0,"internal-error");let t=jd(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(ce(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:r,refreshToken:i,expiresIn:s}=await Ry(e,t);this.updateTokensAndExpiration(r,i,Number(s))}updateTokensAndExpiration(e,t,r){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,t){let{refreshToken:r,accessToken:i,expirationTime:s}=t,a=new n;return r&&(ce(typeof r=="string","internal-error",{appName:e}),a.refreshToken=r),i&&(ce(typeof i=="string","internal-error",{appName:e}),a.accessToken=i),s&&(ce(typeof s=="number","internal-error",{appName:e}),a.expirationTime=s),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new n,this.toJSON())}_performRefresh(){return xt("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function un(n,e){ce(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}var ln=class n{constructor({uid:e,auth:t,stsTokenManager:r,...i}){this.providerId="firebase",this.proactiveRefresh=new ic(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new wi(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){let t=await yi(this,this.stsTokenManager.getToken(this.auth,e));return ce(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return cf(this,e)}reload(){return uf(this)}_assign(e){this!==e&&(ce(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){let t=new n({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){ce(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),t&&await Us(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(gt(this.auth.app))return Promise.reject(kn(this.auth));let e=await this.getIdToken();return await yi(this,Ay(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){let r=t.displayName??void 0,i=t.email??void 0,s=t.phoneNumber??void 0,a=t.photoURL??void 0,c=t.tenantId??void 0,l=t._redirectEventId??void 0,h=t.createdAt??void 0,g=t.lastLoginAt??void 0,{uid:v,emailVerified:A,isAnonymous:b,providerData:N,stsTokenManager:B}=t;ce(v&&B,e,"internal-error");let U=mi.fromJSON(this.name,B);ce(typeof v=="string",e,"internal-error"),un(r,e.name),un(i,e.name),ce(typeof A=="boolean",e,"internal-error"),ce(typeof b=="boolean",e,"internal-error"),un(s,e.name),un(a,e.name),un(c,e.name),un(l,e.name),un(h,e.name),un(g,e.name);let $=new n({uid:v,auth:e,email:i,emailVerified:A,displayName:r,isAnonymous:b,photoURL:a,phoneNumber:s,tenantId:c,stsTokenManager:U,createdAt:h,lastLoginAt:g});return N&&Array.isArray(N)&&($.providerData=N.map(V=>({...V}))),l&&($._redirectEventId=l),$}static async _fromIdTokenResponse(e,t,r=!1){let i=new mi;i.updateFromServerResponse(t);let s=new n({uid:t.localId,auth:e,stsTokenManager:i,isAnonymous:r});return await Us(s),s}static async _fromGetAccountInfoResponse(e,t,r){let i=t.users[0];ce(i.localId!==void 0,"internal-error");let s=i.providerUserInfo!==void 0?lf(i.providerUserInfo):[],a=!(i.email&&i.passwordHash)&&!s?.length,c=new mi;c.updateFromIdToken(r);let l=new n({uid:i.localId,auth:e,stsTokenManager:c,isAnonymous:a}),h={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:s,metadata:new wi(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!s?.length};return Object.assign(l,h),l}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zd=new Map;function Cn(n){Dn(n instanceof Function,"Expected a class definition");let e=zd.get(n);return e?(Dn(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,zd.set(n,e),e)}/**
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
 */var Bs=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};Bs.type="NONE";var sc=Bs;/**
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
 */function Za(n,e,t){return`firebase:${n}:${e}:${t}`}var qs=class n{constructor(e,t,r){this.persistence=e,this.auth=t,this.userKey=r;let{config:i,name:s}=this.auth;this.fullUserKey=Za(this.userKey,i.apiKey,s),this.fullPersistenceKey=Za("persistence",i.apiKey,s),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await Fs(this.auth,{idToken:e}).catch(()=>{});return t?ln._fromGetAccountInfoResponse(this.auth,t,e):null}return ln._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,r="authUser"){if(!t.length)return new n(Cn(sc),e,r);let i=(await Promise.all(t.map(async h=>{if(await h._isAvailable())return h}))).filter(h=>h),s=i[0]||Cn(sc),a=Za(r,e.config.apiKey,e.name),c=null;for(let h of t)try{let g=await h._get(a);if(g){let v;if(typeof g=="string"){let A=await Fs(e,{idToken:g}).catch(()=>{});if(!A)break;v=await ln._fromGetAccountInfoResponse(e,A,g)}else v=ln._fromJSON(e,g);h!==s&&(c=v),s=h;break}}catch{}let l=i.filter(h=>h._shouldAllowMigration);return!s._shouldAllowMigration||!l.length?new n(s,e,r):(s=l[0],c&&await s._set(a,c.toJSON()),await Promise.all(t.map(async h=>{if(h!==s)try{await h._remove(a)}catch{}})),new n(s,e,r))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Gd(n){let e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(hf(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Cy(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(ff(e))return"Blackberry";if(pf(e))return"Webos";if(ky(e))return"Safari";if((e.includes("chrome/")||Dy(e))&&!e.includes("edge/"))return"Chrome";if(df(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=n.match(t);if(r?.length===2)return r[1]}return"Other"}function Cy(n=Xe()){return/firefox\//i.test(n)}function ky(n=Xe()){let e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function Dy(n=Xe()){return/crios\//i.test(n)}function hf(n=Xe()){return/iemobile/i.test(n)}function df(n=Xe()){return/android/i.test(n)}function ff(n=Xe()){return/blackberry/i.test(n)}function pf(n=Xe()){return/webos/i.test(n)}function Ny(n=Xe()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function xy(){return wd()&&document.documentMode===10}function Oy(n=Xe()){return Ny(n)||df(n)||pf(n)||ff(n)||/windows phone/i.test(n)||hf(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function mf(n,e=[]){let t;switch(n){case"Browser":t=Gd(Xe());break;case"Worker":t=`${Gd(Xe())}-${n}`;break;default:t=n}let r=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${cr}/${r}`}/**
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
 */var oc=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let r=s=>new Promise((a,c)=>{try{let l=e(s);a(l)}catch(l){c(l)}});r.onAbort=t,this.queue.push(r);let i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let r of this.queue)await r(e),r.onAbort&&t.push(r.onAbort)}catch(r){t.reverse();for(let i of t)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r?.message})}}};/**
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
 */async function Vy(n,e={}){return rt(n,"GET","/v2/passwordPolicy",He(n,e))}/**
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
 */var Ly=6,ac=class{constructor(e){let t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??Ly,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join("")??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){let t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){let r=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;r&&(t.meetsMinPasswordLength=e.length>=r),i&&(t.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let r;for(let i=0;i<e.length;i++)r=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(t,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,t,r,i,s){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=s))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var cc=class{constructor(e,t,r,i){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=r,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new js(this),this.idTokenSubscription=new js(this),this.beforeStateQueue=new oc(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=nf,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise(s=>this._resolvePersistenceManagerAvailable=s)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=Cn(t)),this._initializationPromise=this.queue(async()=>{if(!this._deleted&&(this.persistenceManager=await qs.create(this,e),this._resolvePersistenceManagerAvailable?.(),!this._deleted)){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=this.currentUser?.uid||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{let t=await Fs(this,{idToken:e}),r=await ln._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(r)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if(gt(this.app)){let s=this.app.settings.authIdToken;return s?new Promise(a=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(s).then(a,a))}):this.directlySetCurrentUser(null)}let t=await this.assertedPersistence.getCurrentUser(),r=t,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let s=this.redirectUser?._redirectEventId,a=r?._redirectEventId,c=await this.tryRedirectSignIn(e);(!s||s===a)&&c?.user&&(r=c.user,i=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(r)}catch(s){r=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(s))}return r?this.reloadAndSetCurrentUserOrClear(r):this.directlySetCurrentUser(null)}return ce(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r):this.reloadAndSetCurrentUserOrClear(r)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await Us(e)}catch(t){if(t?.code!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=yy()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(gt(this.app))return Promise.reject(kn(this));let t=e?Fe(e):null;return t&&ce(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&ce(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return gt(this.app)?Promise.reject(kn(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return gt(this.app)?Promise.reject(kn(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Cn(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await Vy(this),t=new ac(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new Ut("auth","Firebase",e())}onAuthStateChanged(e,t,r){return this.registerStateListener(this.authStateSubscription,e,t,r)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,r){return this.registerStateListener(this.idTokenSubscription,e,t,r)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let r=this.onAuthStateChanged(()=>{r(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(r.tenantId=this.tenantId),await Py(this,r)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,t){let r=await this.getOrInitRedirectPersistenceManager(t);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&Cn(e)||this._popupRedirectResolver;ce(t,this,"argument-error"),this.redirectPersistenceManager=await qs.create(this,[Cn(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);let e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,r,i){if(this._deleted)return()=>{};let s=typeof t=="function"?t:t.next.bind(t),a=!1,c=this._isInitialized?Promise.resolve():this._initializationPromise;if(ce(c,this,"internal-error"),c.then(()=>{a||s(this.currentUser)}),typeof t=="function"){let l=e.addObserver(t,r,i);return()=>{a=!0,l()}}else{let l=e.addObserver(t);return()=>{a=!0,l()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return ce(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=mf(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){let e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);let t=await this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader();t&&(e["X-Firebase-Client"]=t);let r=await this._getAppCheckToken();return r&&(e["X-Firebase-AppCheck"]=r),e}async _getAppCheckToken(){if(gt(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let e=await this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken();return e?.error&&my(`Error while retrieving App Check token: ${e.error}`),e?.token}};function dr(n){return Fe(n)}var js=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=Ed(t=>this.observer=t)}get next(){return ce(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Tc={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function My(n){Tc=n}function Fy(n){return Tc.loadJS(n)}function Uy(){return Tc.recaptchaEnterpriseScript}function By(n){return`__${n}${Math.floor(Math.random()*1e6)}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var uc=class{constructor(){this.enterprise=new lc}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},lc=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};var qy="recaptcha-enterprise",gi="NO_RECAPTCHA",zs=class{constructor(e){this.type=qy,this.auth=dr(e)}async verify(e="verify",t=!1){async function r(s){if(!t){if(s.tenantId==null&&s._agentRecaptchaConfig!=null)return s._agentRecaptchaConfig.siteKey;if(s.tenantId!=null&&s._tenantRecaptchaConfigs[s.tenantId]!==void 0)return s._tenantRecaptchaConfigs[s.tenantId].siteKey}return new Promise(async(a,c)=>{af(s,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(l=>{if(l.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{let h=new Ms(l);return s.tenantId==null?s._agentRecaptchaConfig=h:s._tenantRecaptchaConfigs[s.tenantId]=h,a(h.siteKey)}}).catch(l=>{c(l)})})}function i(s,a,c){let l=window.grecaptcha;qd(l)?l.enterprise.ready(()=>{l.enterprise.execute(s,{action:e}).then(h=>{a(h)}).catch(()=>{a(gi)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new uc().execute("siteKey",{action:"verify"}):new Promise((s,a)=>{r(this.auth).then(c=>{if(!t&&qd(window.grecaptcha))i(c,s,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let l=Uy();l.length!==0&&(l+=c),Fy(l).then(()=>{i(c,s,a)}).catch(h=>{a(h)})}}).catch(c=>{a(c)})})}};async function di(n,e,t,r=!1,i=!1){let s=new zs(n),a;if(i)a=gi;else try{a=await s.verify(t)}catch{a=await s.verify(t,!0)}let c={...e};if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in c){let l=c.phoneEnrollmentInfo.phoneNumber,h=c.phoneEnrollmentInfo.recaptchaToken;Object.assign(c,{phoneEnrollmentInfo:{phoneNumber:l,recaptchaToken:h,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in c){let l=c.phoneSignInInfo.recaptchaToken;Object.assign(c,{phoneSignInInfo:{recaptchaToken:l,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return c}return r?Object.assign(c,{captchaResp:a}):Object.assign(c,{captchaResponse:a}),Object.assign(c,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(c,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),c}async function _i(n,e,t,r,i){if(i==="EMAIL_PASSWORD_PROVIDER")if(n._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let s=await di(n,e,t,t==="getOobCode");return r(n,s)}else return r(n,e).catch(async s=>{if(s.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let a=await di(n,e,t,t==="getOobCode");return r(n,a)}else return Promise.reject(s)});else if(i==="PHONE_PROVIDER")if(n._getRecaptchaConfig()?.isProviderEnabled("PHONE_PROVIDER")){let s=await di(n,e,t);return r(n,s).catch(async a=>{if(n._getRecaptchaConfig()?.getProviderEnforcementState("PHONE_PROVIDER")==="AUDIT"&&(a.code==="auth/missing-recaptcha-token"||a.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let c=await di(n,e,t,!1,!0);return r(n,c)}return Promise.reject(a)})}else{let s=await di(n,e,t,!1,!0);return r(n,s)}else return Promise.reject(i+" provider is not supported.")}async function jy(n){let e=dr(n),t=await af(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),r=new Ms(t);e.tenantId==null?e._agentRecaptchaConfig=r:e._tenantRecaptchaConfigs[e.tenantId]=r,r.isAnyProviderEnabled()&&new zs(e).verify()}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ac(n,e){let t=Cs(n,"auth");if(t.isInitialized()){let i=t.getImmediate(),s=t.getOptions();if(sn(s,e??{}))return i;qt(i,"already-initialized")}return t.initialize({options:e})}function zy(n,e){let t=e?.persistence||[],r=(Array.isArray(t)?t:[t]).map(Cn);e?.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(r,e?.popupRedirectResolver)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xn=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return xt("not implemented")}_getIdTokenResponse(e){return xt("not implemented")}_linkToIdToken(e,t){return xt("not implemented")}_getReauthenticationResolver(e){return xt("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Gy(n,e){return rt(n,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function $y(n,e){return Mn(n,"POST","/v1/accounts:signInWithPassword",He(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ky(n,e){return Mn(n,"POST","/v1/accounts:signInWithEmailLink",He(n,e))}async function Wy(n,e){return Mn(n,"POST","/v1/accounts:signInWithEmailLink",He(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ii=class n extends xn{constructor(e,t,r,i=null){super("password",r),this._email=e,this._password=t,this._tenantId=i}static _fromEmailAndPassword(e,t){return new n(e,t,"password")}static _fromEmailAndCode(e,t,r=null){return new n(e,t,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return _i(e,t,"signInWithPassword",$y,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return Ky(e,{email:this._email,oobCode:this._password});default:qt(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let r={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return _i(e,r,"signUpPassword",Gy,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return Wy(e,{idToken:t,email:this._email,oobCode:this._password});default:qt(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function lr(n,e){return Mn(n,"POST","/v1/accounts:signInWithIdp",He(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Hy="http://localhost",On=class n extends xn{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new n(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):qt("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:i,...s}=t;if(!r||!i)return null;let a=new n(r,i);return a.idToken=s.idToken||void 0,a.accessToken=s.accessToken||void 0,a.secret=s.secret,a.nonce=s.nonce,a.pendingToken=s.pendingToken||null,a}_getIdTokenResponse(e){let t=this.buildRequest();return lr(e,t)}_linkToIdToken(e,t){let r=this.buildRequest();return r.idToken=t,lr(e,r)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,lr(e,t)}buildRequest(){let e={requestUri:Hy,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=bs(t)}return e}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function $d(n,e){return rt(n,"POST","/v1/accounts:sendVerificationCode",He(n,e))}async function Qy(n,e){return Mn(n,"POST","/v1/accounts:signInWithPhoneNumber",He(n,e))}async function Jy(n,e){let t=await Mn(n,"POST","/v1/accounts:signInWithPhoneNumber",He(n,e));if(t.temporaryProof)throw fi(n,"account-exists-with-different-credential",t);return t}var Yy={USER_NOT_FOUND:"user-not-found"};async function Xy(n,e){let t={...e,operation:"REAUTH"};return Mn(n,"POST","/v1/accounts:signInWithPhoneNumber",He(n,t),Yy)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vi=class n extends xn{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new n({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new n({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return Qy(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return Jy(e,{idToken:t,...this._makeVerificationRequest()})}_getReauthenticationResolver(e){return Xy(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:r,verificationCode:i}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:r,code:i}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:r,phoneNumber:i,temporaryProof:s}=e;return!r&&!t&&!i&&!s?null:new n({verificationId:t,verificationCode:r,phoneNumber:i,temporaryProof:s})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Zy(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function ew(n){let e=or(ar(n)).link,t=e?or(ar(e)).deep_link_id:null,r=or(ar(n)).deep_link_id;return(r?or(ar(r)).link:null)||r||t||e||n}var Gs=class n{constructor(e){let t=or(ar(e)),r=t.apiKey??null,i=t.oobCode??null,s=Zy(t.mode??null);ce(r&&i&&s,"argument-error"),this.apiKey=r,this.operation=s,this.code=i,this.continueUrl=t.continueUrl??null,this.languageCode=t.lang??null,this.tenantId=t.tenantId??null}static parseLink(e){let t=ew(e);try{return new n(t)}catch{return null}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vn=class n{constructor(){this.providerId=n.PROVIDER_ID}static credential(e,t){return Ii._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let r=Gs.parseLink(t);return ce(r,"argument-error"),Ii._fromEmailAndCode(e,r.code,r.tenantId)}};Vn.PROVIDER_ID="password";Vn.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Vn.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var hc=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};/**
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
 */var hr=class extends hc{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ei=class n extends hr{constructor(){super("facebook.com")}static credential(e){return On._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};Ei.FACEBOOK_SIGN_IN_METHOD="facebook.com";Ei.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ti=class n extends hr{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return On._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:r}=e;if(!t&&!r)return null;try{return n.credential(t,r)}catch{return null}}};Ti.GOOGLE_SIGN_IN_METHOD="google.com";Ti.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ai=class n extends hr{constructor(){super("github.com")}static credential(e){return On._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};Ai.GITHUB_SIGN_IN_METHOD="github.com";Ai.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var bi=class n extends hr{constructor(){super("twitter.com")}static credential(e,t){return On._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:r}=e;if(!t||!r)return null;try{return n.credential(t,r)}catch{return null}}};bi.TWITTER_SIGN_IN_METHOD="twitter.com";bi.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var Si=class n{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,r,i=!1){let s=await ln._fromIdTokenResponse(e,r,i),a=Kd(r);return new n({user:s,providerId:a,_tokenResponse:r,operationType:t})}static async _forOperation(e,t,r){await e._updateTokensIfNecessary(r,!0);let i=Kd(r);return new n({user:e,providerId:i,_tokenResponse:r,operationType:t})}};function Kd(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var dc=class n extends ut{constructor(e,t,r,i){super(t.code,t.message),this.operationType=r,this.user=i,Object.setPrototypeOf(this,n.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,t,r,i){return new n(e,t,r,i)}};function gf(n,e,t,r){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(s=>{throw s.code==="auth/multi-factor-auth-required"?dc._fromErrorAndOperation(n,s,e,r):s})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */async function tw(n,e,t=!1){let r=await yi(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return Si._forOperation(n,"link",r)}/**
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
 */async function nw(n,e,t=!1){let{auth:r}=n;if(gt(r.app))return Promise.reject(kn(r));let i="reauthenticate";try{let s=await yi(n,gf(r,i,e,n),t);ce(s.idToken,r,"internal-error");let a=Ec(s.idToken);ce(a,r,"internal-error");let{sub:c}=a;return ce(n.uid===c,r,"user-mismatch"),Si._forOperation(n,i,s)}catch(s){throw s?.code==="auth/user-not-found"&&qt(r,"user-mismatch"),s}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function _f(n,e,t=!1){if(gt(n.app))return Promise.reject(kn(n));let r="signIn",i=await gf(n,r,e),s=await Si._fromIdTokenResponse(n,r,i);return t||await n._updateCurrentUser(s.user),s}async function yf(n,e){return _f(dr(n),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */async function rw(n){let e=dr(n);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}function bc(n,e,t){return gt(n.app)?Promise.reject(kn(n)):yf(Fe(n),Vn.credential(e,t)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&rw(n),r})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */function Sc(n){return Fe(n).signOut()}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */function Wd(n,e){return rt(n,"POST","/v2/accounts/mfaEnrollment:start",He(n,e))}function iw(n,e){return rt(n,"POST","/v2/accounts/mfaEnrollment:finalize",He(n,e))}function sw(n,e){return rt(n,"POST","/v2/accounts/mfaEnrollment:start",He(n,e))}function ow(n,e){return rt(n,"POST","/v2/accounts/mfaEnrollment:finalize",He(n,e))}var $s="__sak";/**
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
 */var Ks=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem($s,"1"),this.storage.removeItem($s),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var aw=1e3,cw=10,Ws=class extends Ks{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=Oy(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let r=this.storage.getItem(t),i=this.localCache[t];r!==i&&e(t,i,r)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,c,l)=>{this.notifyListeners(a,l)});return}let r=e.key;t?this.detachListener():this.stopPolling();let i=()=>{let a=this.storage.getItem(r);!t&&this.localCache[r]===a||this.notifyListeners(r,a)},s=this.storage.getItem(r);xy()&&s!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,cw):i()}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let i of Array.from(r))i(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:r}),!0)})},aw)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};Ws.type="LOCAL";var Rc=Ws;/**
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
 */var uw=1e3;function ec(n){let e=n.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),t=RegExp(`${e}=([^;]+)`);return document.cookie.match(t)?.[1]??null}function tc(n){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${n.split(":")[3]}`}var fc=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:navigator.cookieEnabled??!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=tc(e);return window.cookieStore?(await window.cookieStore.get(t))?.value:ec(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let r=tc(e);document.cookie=`${r}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let r=tc(e);if(window.cookieStore){let c=(h=>{let g=h.changed.find(A=>A.name===r);g&&t(g.value),h.deleted.find(A=>A.name===r)&&t(null)}),l=()=>window.cookieStore.removeEventListener("change",c);return this.listenerUnsubscribes.set(t,l),window.cookieStore.addEventListener("change",c)}let i=ec(r),s=setInterval(()=>{let c=ec(r);c!==i&&(t(c),i=c)},uw),a=()=>clearInterval(s);this.listenerUnsubscribes.set(t,a)}_removeListener(e,t){let r=this.listenerUnsubscribes.get(t);r&&(r(),this.listenerUnsubscribes.delete(t))}};fc.type="COOKIE";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Hs=class extends Ks{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};Hs.type="SESSION";var Pc=Hs;/**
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
 */function lw(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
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
 */var Qs=class n{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(i=>i.isListeningto(e));if(t)return t;let r=new n(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:r,eventType:i,data:s}=t.data,a=this.handlersMap[i];if(!a?.size)return;t.ports[0].postMessage({status:"ack",eventId:r,eventType:i});let c=Array.from(a).map(async h=>h(t.origin,s)),l=await lw(c);t.ports[0].postMessage({status:"done",eventId:r,eventType:i,response:l})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};Qs.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wf(n="",e=10){let t="";for(let r=0;r<e;r++)t+=Math.floor(Math.random()*10);return n+t}/**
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
 */var pc=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,r=50){let i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let s,a;return new Promise((c,l)=>{let h=wf("",20);i.port1.start();let g=setTimeout(()=>{l(new Error("unsupported_event"))},r);a={messageChannel:i,onMessage(v){let A=v;if(A.data.eventId===h)switch(A.data.status){case"ack":clearTimeout(g),s=setTimeout(()=>{l(new Error("timeout"))},3e3);break;case"done":clearTimeout(s),c(A.data.response);break;default:clearTimeout(g),clearTimeout(s),l(new Error("invalid_response"));break}}},this.handlers.add(a),i.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:h,data:t},[i.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Hd(){return window}/**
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
 */function If(){return typeof Hd().WorkerGlobalScope<"u"&&typeof Hd().importScripts=="function"}async function hw(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function dw(){return navigator?.serviceWorker?.controller||null}function fw(){return If()?self:null}/**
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
 */var vf="firebaseLocalStorageDb",pw=1,Js="firebaseLocalStorage",Ef="fbase_key",Ln=class{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}};function no(n,e){return n.transaction([Js],e?"readwrite":"readonly").objectStore(Js)}function mw(){let n=indexedDB.deleteDatabase(vf);return new Ln(n).toPromise()}function mc(){let n=indexedDB.open(vf,pw);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{let r=n.result;try{r.createObjectStore(Js,{keyPath:Ef})}catch(i){t(i)}}),n.addEventListener("success",async()=>{let r=n.result;r.objectStoreNames.contains(Js)?e(r):(r.close(),await mw(),e(await mc()))})})}async function Qd(n,e,t){let r=no(n,!0).put({[Ef]:e,value:t});return new Ln(r).toPromise()}async function gw(n,e){let t=no(n,!1).get(e),r=await new Ln(t).toPromise();return r===void 0?null:r.value}function Jd(n,e){let t=no(n,!0).delete(e);return new Ln(t).toPromise()}var _w=800,yw=3,gc=class{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await mc(),this.db)}async _withRetries(e){let t=0;for(;;)try{let r=await this._openDb();return await e(r)}catch(r){if(t++>yw)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return If()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Qs._getInstance(fw()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await hw(),!this.activeServiceWorker)return;this.sender=new pc(this.activeServiceWorker);let e=await this.sender._send("ping",{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||dw()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;let e=await mc();return await Qd(e,$s,"1"),await Jd(e,$s),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(r=>Qd(r,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){let t=await this._withRetries(r=>gw(r,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>Jd(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){let e=await this._withRetries(i=>{let s=no(i,!1).getAll();return new Ln(s).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];let t=[],r=new Set;if(e.length!==0)for(let{fbase_key:i,value:s}of e)r.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(s)&&(this.notifyListeners(i,s),t.push(i));for(let i of Object.keys(this.localCache))this.localCache[i]&&!r.has(i)&&(this.notifyListeners(i,null),t.push(i));return t}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let i of Array.from(r))i(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),_w)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}};gc.type="LOCAL";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Yd(n,e){return rt(n,"POST","/v2/accounts/mfaSignIn:start",He(n,e))}function ww(n,e){return rt(n,"POST","/v2/accounts/mfaSignIn:finalize",He(n,e))}function Iw(n,e){return rt(n,"POST","/v2/accounts/mfaSignIn:finalize",He(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var DE=By("rcb"),NE=new Nn(3e4,6e4);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Os="recaptcha";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function vw(n,e,t){if(!n._getRecaptchaConfig())try{await jy(n)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let r;if(typeof e=="string"?r={phoneNumber:e}:r=e,"session"in r){let i=r.session;if("phoneNumber"in r){ce(i.type==="enroll",n,"internal-error");let s={idToken:i.credential,phoneEnrollmentInfo:{phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await _i(n,s,"mfaSmsEnrollment",async(h,g)=>{if(g.phoneEnrollmentInfo.captchaResponse===gi){ce(t?.type===Os,h,"argument-error");let v=await nc(h,g,t);return Wd(h,v)}return Wd(h,g)},"PHONE_PROVIDER").catch(h=>Promise.reject(h))).phoneSessionInfo.sessionInfo}else{ce(i.type==="signin",n,"internal-error");let s=r.multiFactorHint?.uid||r.multiFactorUid;ce(s,n,"missing-multi-factor-info");let a={mfaPendingCredential:i.credential,mfaEnrollmentId:s,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await _i(n,a,"mfaSmsSignIn",async(g,v)=>{if(v.phoneSignInInfo.captchaResponse===gi){ce(t?.type===Os,g,"argument-error");let A=await nc(g,v,t);return Yd(g,A)}return Yd(g,v)},"PHONE_PROVIDER").catch(g=>Promise.reject(g))).phoneResponseInfo.sessionInfo}}else{let i={phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await _i(n,i,"sendVerificationCode",async(l,h)=>{if(h.captchaResponse===gi){ce(t?.type===Os,l,"argument-error");let g=await nc(l,h,t);return $d(l,g)}return $d(l,h)},"PHONE_PROVIDER").catch(l=>Promise.reject(l))).sessionInfo}}finally{t?._reset()}}async function nc(n,e,t){ce(t.type===Os,n,"argument-error");let r=await t.verify();ce(typeof r=="string",n,"argument-error");let i={...e};if("phoneEnrollmentInfo"in i){let s=i.phoneEnrollmentInfo.phoneNumber,a=i.phoneEnrollmentInfo.captchaResponse,c=i.phoneEnrollmentInfo.clientType,l=i.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(i,{phoneEnrollmentInfo:{phoneNumber:s,recaptchaToken:r,captchaResponse:a,clientType:c,recaptchaVersion:l}}),i}else if("phoneSignInInfo"in i){let s=i.phoneSignInInfo.captchaResponse,a=i.phoneSignInInfo.clientType,c=i.phoneSignInInfo.recaptchaVersion;return Object.assign(i,{phoneSignInInfo:{recaptchaToken:r,captchaResponse:s,clientType:a,recaptchaVersion:c}}),i}else return Object.assign(i,{recaptchaToken:r}),i}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ri=class n{constructor(e){this.providerId=n.PROVIDER_ID,this.auth=dr(e)}verifyPhoneNumber(e,t){return vw(this.auth,e,Fe(t))}static credential(e,t){return vi._fromVerification(e,t)}static credentialFromResult(e){let t=e;return n.credentialFromTaggedObject(t)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:r}=e;return t&&r?vi._fromTokenResponse(t,r):null}};Ri.PROVIDER_ID="phone";Ri.PHONE_SIGN_IN_METHOD="phone";/**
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
 */var Pi=class extends xn{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return lr(e,this._buildIdpRequest())}_linkToIdToken(e,t){return lr(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return lr(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function Ew(n){return _f(n.auth,new Pi(n),n.bypassAuthState)}function Tw(n){let{auth:e,user:t}=n;return ce(t,e,"internal-error"),nw(t,new Pi(n),n.bypassAuthState)}async function Aw(n){let{auth:e,user:t}=n;return ce(t,e,"internal-error"),tw(t,new Pi(n),n.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _c=class{constructor(e,t,r,i,s=!1){this.auth=e,this.resolver=r,this.user=i,this.bypassAuthState=s,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){let{urlResponse:t,sessionId:r,postBody:i,tenantId:s,error:a,type:c}=e;if(a){this.reject(a);return}let l={auth:this.auth,requestUri:t,sessionId:r,tenantId:s||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(l))}catch(h){this.reject(h)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return Ew;case"linkViaPopup":case"linkViaRedirect":return Aw;case"reauthViaPopup":case"reauthViaRedirect":return Tw;default:qt(this.auth,"internal-error")}}resolve(e){Dn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){Dn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bw=new Nn(2e3,1e4);var yc=class n extends _c{constructor(e,t,r,i,s){super(e,t,i,s),this.provider=r,this.authWindow=null,this.pollId=null,n.currentPopupAction&&n.currentPopupAction.cancel(),n.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return ce(e,this.auth,"internal-error"),e}async onExecution(){Dn(this.filter.length===1,"Popup operations only handle one event");let e=wf();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(ur(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(ur(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,n.currentPopupAction=null}pollUserCancellation(){let e=()=>{if(this.authWindow?.window?.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(ur(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,bw.get())};e()}};yc.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var xE=600*1e3;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var OE=new Nn(3e4,6e4);/**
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
 */var VE=new Nn(5e3,15e3);/**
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
 */var LE=encodeURIComponent("fac");/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ys=class{constructor(e){this.factorId=e}_process(e,t,r){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,r);case"signin":return this._finalizeSignIn(e,t.credential);default:return xt("unexpected MultiFactorSessionType")}}},wc=class n extends Ys{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new n(e)}_finalizeEnroll(e,t,r){return iw(e,{idToken:t,displayName:r,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return ww(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},Xs=class{constructor(){}static assertion(e){return wc._fromCredential(e)}};Xs.FACTOR_ID="phone";var Zs=class{static assertionForEnrollment(e,t){return eo._fromSecret(e,t)}static assertionForSignIn(e,t){return eo._fromEnrollmentId(e,t)}static async generateSecret(e){let t=e;ce(typeof t.user?.auth<"u","internal-error");let r=await sw(t.user.auth,{idToken:t.credential,totpEnrollmentInfo:{}});return to._fromStartTotpMfaEnrollmentResponse(r,t.user.auth)}};Zs.FACTOR_ID="totp";var eo=class n extends Ys{constructor(e,t,r){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=r}static _fromSecret(e,t){return new n(t,void 0,e)}static _fromEnrollmentId(e,t){return new n(t,e)}async _finalizeEnroll(e,t,r){return ce(typeof this.secret<"u",e,"argument-error"),ow(e,{idToken:t,displayName:r,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){ce(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let r={verificationCode:this.otp};return Iw(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:r})}},to=class n{constructor(e,t,r,i,s,a,c){this.sessionInfo=a,this.auth=c,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=r,this.codeIntervalSeconds=i,this.enrollmentCompletionDeadline=s}static _fromStartTotpMfaEnrollmentResponse(e,t){return new n(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){let r=!1;return(Ns(e)||Ns(t))&&(r=!0),r&&(Ns(e)&&(e=this.auth.currentUser?.email||"unknownuser"),Ns(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function Ns(n){return typeof n>"u"||n?.length===0}var Xd="@firebase/auth",Zd="1.11.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ic=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(r=>{e(r?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){ce(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Sw(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function Rw(n){cn(new mt("auth",(e,{options:t})=>{let r=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),s=e.getProvider("app-check-internal"),{apiKey:a,authDomain:c}=r.options;ce(a&&!a.includes(":"),"invalid-api-key",{appName:r.name});let l={apiKey:a,authDomain:c,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:mf(n)},h=new cc(r,i,s,l);return zy(h,t),h},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider("auth-internal").initialize()})),cn(new mt("auth-internal",e=>{let t=dr(e.getProvider("auth").getImmediate());return(r=>new Ic(r))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),bt(Xd,Zd,Sw(n)),bt(Xd,Zd,"esm2020")}/**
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
 */var Pw=300,ME=fd("authIdTokenMaxAge")||Pw;function Cw(){return document.getElementsByTagName("head")?.[0]??document}My({loadJS(n){return new Promise((e,t)=>{let r=document.createElement("script");r.setAttribute("src",n),r.onload=e,r.onerror=i=>{let s=ur("internal-error");s.customData=i,t(s)},r.type="text/javascript",r.charset="UTF-8",Cw().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});Rw("Browser");var Tf=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},Af={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var jt,Cc;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(m,d){function p(){}p.prototype=d.prototype,m.F=d.prototype,m.prototype=new p,m.prototype.constructor=m,m.D=function(y,_,T){for(var E=Array(arguments.length-2),H=2;H<arguments.length;H++)E[H-2]=arguments[H];return d.prototype[_].apply(y,E)}}function t(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(r,t),r.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(m,d,p){p||(p=0);let y=Array(16);if(typeof d=="string")for(var _=0;_<16;++_)y[_]=d.charCodeAt(p++)|d.charCodeAt(p++)<<8|d.charCodeAt(p++)<<16|d.charCodeAt(p++)<<24;else for(_=0;_<16;++_)y[_]=d[p++]|d[p++]<<8|d[p++]<<16|d[p++]<<24;d=m.g[0],p=m.g[1],_=m.g[2];let T=m.g[3],E;E=d+(T^p&(_^T))+y[0]+3614090360&4294967295,d=p+(E<<7&4294967295|E>>>25),E=T+(_^d&(p^_))+y[1]+3905402710&4294967295,T=d+(E<<12&4294967295|E>>>20),E=_+(p^T&(d^p))+y[2]+606105819&4294967295,_=T+(E<<17&4294967295|E>>>15),E=p+(d^_&(T^d))+y[3]+3250441966&4294967295,p=_+(E<<22&4294967295|E>>>10),E=d+(T^p&(_^T))+y[4]+4118548399&4294967295,d=p+(E<<7&4294967295|E>>>25),E=T+(_^d&(p^_))+y[5]+1200080426&4294967295,T=d+(E<<12&4294967295|E>>>20),E=_+(p^T&(d^p))+y[6]+2821735955&4294967295,_=T+(E<<17&4294967295|E>>>15),E=p+(d^_&(T^d))+y[7]+4249261313&4294967295,p=_+(E<<22&4294967295|E>>>10),E=d+(T^p&(_^T))+y[8]+1770035416&4294967295,d=p+(E<<7&4294967295|E>>>25),E=T+(_^d&(p^_))+y[9]+2336552879&4294967295,T=d+(E<<12&4294967295|E>>>20),E=_+(p^T&(d^p))+y[10]+4294925233&4294967295,_=T+(E<<17&4294967295|E>>>15),E=p+(d^_&(T^d))+y[11]+2304563134&4294967295,p=_+(E<<22&4294967295|E>>>10),E=d+(T^p&(_^T))+y[12]+1804603682&4294967295,d=p+(E<<7&4294967295|E>>>25),E=T+(_^d&(p^_))+y[13]+4254626195&4294967295,T=d+(E<<12&4294967295|E>>>20),E=_+(p^T&(d^p))+y[14]+2792965006&4294967295,_=T+(E<<17&4294967295|E>>>15),E=p+(d^_&(T^d))+y[15]+1236535329&4294967295,p=_+(E<<22&4294967295|E>>>10),E=d+(_^T&(p^_))+y[1]+4129170786&4294967295,d=p+(E<<5&4294967295|E>>>27),E=T+(p^_&(d^p))+y[6]+3225465664&4294967295,T=d+(E<<9&4294967295|E>>>23),E=_+(d^p&(T^d))+y[11]+643717713&4294967295,_=T+(E<<14&4294967295|E>>>18),E=p+(T^d&(_^T))+y[0]+3921069994&4294967295,p=_+(E<<20&4294967295|E>>>12),E=d+(_^T&(p^_))+y[5]+3593408605&4294967295,d=p+(E<<5&4294967295|E>>>27),E=T+(p^_&(d^p))+y[10]+38016083&4294967295,T=d+(E<<9&4294967295|E>>>23),E=_+(d^p&(T^d))+y[15]+3634488961&4294967295,_=T+(E<<14&4294967295|E>>>18),E=p+(T^d&(_^T))+y[4]+3889429448&4294967295,p=_+(E<<20&4294967295|E>>>12),E=d+(_^T&(p^_))+y[9]+568446438&4294967295,d=p+(E<<5&4294967295|E>>>27),E=T+(p^_&(d^p))+y[14]+3275163606&4294967295,T=d+(E<<9&4294967295|E>>>23),E=_+(d^p&(T^d))+y[3]+4107603335&4294967295,_=T+(E<<14&4294967295|E>>>18),E=p+(T^d&(_^T))+y[8]+1163531501&4294967295,p=_+(E<<20&4294967295|E>>>12),E=d+(_^T&(p^_))+y[13]+2850285829&4294967295,d=p+(E<<5&4294967295|E>>>27),E=T+(p^_&(d^p))+y[2]+4243563512&4294967295,T=d+(E<<9&4294967295|E>>>23),E=_+(d^p&(T^d))+y[7]+1735328473&4294967295,_=T+(E<<14&4294967295|E>>>18),E=p+(T^d&(_^T))+y[12]+2368359562&4294967295,p=_+(E<<20&4294967295|E>>>12),E=d+(p^_^T)+y[5]+4294588738&4294967295,d=p+(E<<4&4294967295|E>>>28),E=T+(d^p^_)+y[8]+2272392833&4294967295,T=d+(E<<11&4294967295|E>>>21),E=_+(T^d^p)+y[11]+1839030562&4294967295,_=T+(E<<16&4294967295|E>>>16),E=p+(_^T^d)+y[14]+4259657740&4294967295,p=_+(E<<23&4294967295|E>>>9),E=d+(p^_^T)+y[1]+2763975236&4294967295,d=p+(E<<4&4294967295|E>>>28),E=T+(d^p^_)+y[4]+1272893353&4294967295,T=d+(E<<11&4294967295|E>>>21),E=_+(T^d^p)+y[7]+4139469664&4294967295,_=T+(E<<16&4294967295|E>>>16),E=p+(_^T^d)+y[10]+3200236656&4294967295,p=_+(E<<23&4294967295|E>>>9),E=d+(p^_^T)+y[13]+681279174&4294967295,d=p+(E<<4&4294967295|E>>>28),E=T+(d^p^_)+y[0]+3936430074&4294967295,T=d+(E<<11&4294967295|E>>>21),E=_+(T^d^p)+y[3]+3572445317&4294967295,_=T+(E<<16&4294967295|E>>>16),E=p+(_^T^d)+y[6]+76029189&4294967295,p=_+(E<<23&4294967295|E>>>9),E=d+(p^_^T)+y[9]+3654602809&4294967295,d=p+(E<<4&4294967295|E>>>28),E=T+(d^p^_)+y[12]+3873151461&4294967295,T=d+(E<<11&4294967295|E>>>21),E=_+(T^d^p)+y[15]+530742520&4294967295,_=T+(E<<16&4294967295|E>>>16),E=p+(_^T^d)+y[2]+3299628645&4294967295,p=_+(E<<23&4294967295|E>>>9),E=d+(_^(p|~T))+y[0]+4096336452&4294967295,d=p+(E<<6&4294967295|E>>>26),E=T+(p^(d|~_))+y[7]+1126891415&4294967295,T=d+(E<<10&4294967295|E>>>22),E=_+(d^(T|~p))+y[14]+2878612391&4294967295,_=T+(E<<15&4294967295|E>>>17),E=p+(T^(_|~d))+y[5]+4237533241&4294967295,p=_+(E<<21&4294967295|E>>>11),E=d+(_^(p|~T))+y[12]+1700485571&4294967295,d=p+(E<<6&4294967295|E>>>26),E=T+(p^(d|~_))+y[3]+2399980690&4294967295,T=d+(E<<10&4294967295|E>>>22),E=_+(d^(T|~p))+y[10]+4293915773&4294967295,_=T+(E<<15&4294967295|E>>>17),E=p+(T^(_|~d))+y[1]+2240044497&4294967295,p=_+(E<<21&4294967295|E>>>11),E=d+(_^(p|~T))+y[8]+1873313359&4294967295,d=p+(E<<6&4294967295|E>>>26),E=T+(p^(d|~_))+y[15]+4264355552&4294967295,T=d+(E<<10&4294967295|E>>>22),E=_+(d^(T|~p))+y[6]+2734768916&4294967295,_=T+(E<<15&4294967295|E>>>17),E=p+(T^(_|~d))+y[13]+1309151649&4294967295,p=_+(E<<21&4294967295|E>>>11),E=d+(_^(p|~T))+y[4]+4149444226&4294967295,d=p+(E<<6&4294967295|E>>>26),E=T+(p^(d|~_))+y[11]+3174756917&4294967295,T=d+(E<<10&4294967295|E>>>22),E=_+(d^(T|~p))+y[2]+718787259&4294967295,_=T+(E<<15&4294967295|E>>>17),E=p+(T^(_|~d))+y[9]+3951481745&4294967295,m.g[0]=m.g[0]+d&4294967295,m.g[1]=m.g[1]+(_+(E<<21&4294967295|E>>>11))&4294967295,m.g[2]=m.g[2]+_&4294967295,m.g[3]=m.g[3]+T&4294967295}r.prototype.v=function(m,d){d===void 0&&(d=m.length);let p=d-this.blockSize,y=this.C,_=this.h,T=0;for(;T<d;){if(_==0)for(;T<=p;)i(this,m,T),T+=this.blockSize;if(typeof m=="string"){for(;T<d;)if(y[_++]=m.charCodeAt(T++),_==this.blockSize){i(this,y),_=0;break}}else for(;T<d;)if(y[_++]=m[T++],_==this.blockSize){i(this,y),_=0;break}}this.h=_,this.o+=d},r.prototype.A=function(){var m=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);m[0]=128;for(var d=1;d<m.length-8;++d)m[d]=0;d=this.o*8;for(var p=m.length-8;p<m.length;++p)m[p]=d&255,d/=256;for(this.v(m),m=Array(16),d=0,p=0;p<4;++p)for(let y=0;y<32;y+=8)m[d++]=this.g[p]>>>y&255;return m};function s(m,d){var p=c;return Object.prototype.hasOwnProperty.call(p,m)?p[m]:p[m]=d(m)}function a(m,d){this.h=d;let p=[],y=!0;for(let _=m.length-1;_>=0;_--){let T=m[_]|0;y&&T==d||(p[_]=T,y=!1)}this.g=p}var c={};function l(m){return-128<=m&&m<128?s(m,function(d){return new a([d|0],d<0?-1:0)}):new a([m|0],m<0?-1:0)}function h(m){if(isNaN(m)||!isFinite(m))return v;if(m<0)return U(h(-m));let d=[],p=1;for(let y=0;m>=p;y++)d[y]=m/p|0,p*=4294967296;return new a(d,0)}function g(m,d){if(m.length==0)throw Error("number format error: empty string");if(d=d||10,d<2||36<d)throw Error("radix out of range: "+d);if(m.charAt(0)=="-")return U(g(m.substring(1),d));if(m.indexOf("-")>=0)throw Error('number format error: interior "-" character');let p=h(Math.pow(d,8)),y=v;for(let T=0;T<m.length;T+=8){var _=Math.min(8,m.length-T);let E=parseInt(m.substring(T,T+_),d);_<8?(_=h(Math.pow(d,_)),y=y.j(_).add(h(E))):(y=y.j(p),y=y.add(h(E)))}return y}var v=l(0),A=l(1),b=l(16777216);n=a.prototype,n.m=function(){if(B(this))return-U(this).m();let m=0,d=1;for(let p=0;p<this.g.length;p++){let y=this.i(p);m+=(y>=0?y:4294967296+y)*d,d*=4294967296}return m},n.toString=function(m){if(m=m||10,m<2||36<m)throw Error("radix out of range: "+m);if(N(this))return"0";if(B(this))return"-"+U(this).toString(m);let d=h(Math.pow(m,6));var p=this;let y="";for(;;){let _=L(p,d).g;p=$(p,_.j(d));let T=((p.g.length>0?p.g[0]:p.h)>>>0).toString(m);if(p=_,N(p))return T+y;for(;T.length<6;)T="0"+T;y=T+y}},n.i=function(m){return m<0?0:m<this.g.length?this.g[m]:this.h};function N(m){if(m.h!=0)return!1;for(let d=0;d<m.g.length;d++)if(m.g[d]!=0)return!1;return!0}function B(m){return m.h==-1}n.l=function(m){return m=$(this,m),B(m)?-1:N(m)?0:1};function U(m){let d=m.g.length,p=[];for(let y=0;y<d;y++)p[y]=~m.g[y];return new a(p,~m.h).add(A)}n.abs=function(){return B(this)?U(this):this},n.add=function(m){let d=Math.max(this.g.length,m.g.length),p=[],y=0;for(let _=0;_<=d;_++){let T=y+(this.i(_)&65535)+(m.i(_)&65535),E=(T>>>16)+(this.i(_)>>>16)+(m.i(_)>>>16);y=E>>>16,T&=65535,E&=65535,p[_]=E<<16|T}return new a(p,p[p.length-1]&-2147483648?-1:0)};function $(m,d){return m.add(U(d))}n.j=function(m){if(N(this)||N(m))return v;if(B(this))return B(m)?U(this).j(U(m)):U(U(this).j(m));if(B(m))return U(this.j(U(m)));if(this.l(b)<0&&m.l(b)<0)return h(this.m()*m.m());let d=this.g.length+m.g.length,p=[];for(var y=0;y<2*d;y++)p[y]=0;for(y=0;y<this.g.length;y++)for(let _=0;_<m.g.length;_++){let T=this.i(y)>>>16,E=this.i(y)&65535,H=m.i(_)>>>16,z=m.i(_)&65535;p[2*y+2*_]+=E*z,V(p,2*y+2*_),p[2*y+2*_+1]+=T*z,V(p,2*y+2*_+1),p[2*y+2*_+1]+=E*H,V(p,2*y+2*_+1),p[2*y+2*_+2]+=T*H,V(p,2*y+2*_+2)}for(m=0;m<d;m++)p[m]=p[2*m+1]<<16|p[2*m];for(m=d;m<2*d;m++)p[m]=0;return new a(p,0)};function V(m,d){for(;(m[d]&65535)!=m[d];)m[d+1]+=m[d]>>>16,m[d]&=65535,d++}function F(m,d){this.g=m,this.h=d}function L(m,d){if(N(d))throw Error("division by zero");if(N(m))return new F(v,v);if(B(m))return d=L(U(m),d),new F(U(d.g),U(d.h));if(B(d))return d=L(m,U(d)),new F(U(d.g),d.h);if(m.g.length>30){if(B(m)||B(d))throw Error("slowDivide_ only works with positive integers.");for(var p=A,y=d;y.l(m)<=0;)p=S(p),y=S(y);var _=w(p,1),T=w(y,1);for(y=w(y,2),p=w(p,2);!N(y);){var E=T.add(y);E.l(m)<=0&&(_=_.add(p),T=E),y=w(y,1),p=w(p,1)}return d=$(m,_.j(d)),new F(_,d)}for(_=v;m.l(d)>=0;){for(p=Math.max(1,Math.floor(m.m()/d.m())),y=Math.ceil(Math.log(p)/Math.LN2),y=y<=48?1:Math.pow(2,y-48),T=h(p),E=T.j(d);B(E)||E.l(m)>0;)p-=y,T=h(p),E=T.j(d);N(T)&&(T=A),_=_.add(T),m=$(m,E)}return new F(_,m)}n.B=function(m){return L(this,m).h},n.and=function(m){let d=Math.max(this.g.length,m.g.length),p=[];for(let y=0;y<d;y++)p[y]=this.i(y)&m.i(y);return new a(p,this.h&m.h)},n.or=function(m){let d=Math.max(this.g.length,m.g.length),p=[];for(let y=0;y<d;y++)p[y]=this.i(y)|m.i(y);return new a(p,this.h|m.h)},n.xor=function(m){let d=Math.max(this.g.length,m.g.length),p=[];for(let y=0;y<d;y++)p[y]=this.i(y)^m.i(y);return new a(p,this.h^m.h)};function S(m){let d=m.g.length+1,p=[];for(let y=0;y<d;y++)p[y]=m.i(y)<<1|m.i(y-1)>>>31;return new a(p,m.h)}function w(m,d){let p=d>>5;d%=32;let y=m.g.length-p,_=[];for(let T=0;T<y;T++)_[T]=d>0?m.i(T+p)>>>d|m.i(T+p+1)<<32-d:m.i(T+p);return new a(_,m.h)}r.prototype.digest=r.prototype.A,r.prototype.reset=r.prototype.u,r.prototype.update=r.prototype.v,Cc=Af.Md5=r,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.B,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=h,a.fromString=g,jt=Af.Integer=a}).apply(typeof Tf<"u"?Tf:typeof self<"u"?self:typeof window<"u"?window:{});var ro=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},zt={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var kc,kw,fr,Dc,Ci,io,Nc,xc,Oc;(function(){var n,e=Object.defineProperty;function t(o){o=[typeof globalThis=="object"&&globalThis,o,typeof window=="object"&&window,typeof self=="object"&&self,typeof ro=="object"&&ro];for(var u=0;u<o.length;++u){var f=o[u];if(f&&f.Math==Math)return f}throw Error("Cannot find global object")}var r=t(this);function i(o,u){if(u)e:{var f=r;o=o.split(".");for(var I=0;I<o.length-1;I++){var R=o[I];if(!(R in f))break e;f=f[R]}o=o[o.length-1],I=f[o],u=u(I),u!=I&&u!=null&&e(f,o,{configurable:!0,writable:!0,value:u})}}i("Symbol.dispose",function(o){return o||Symbol("Symbol.dispose")}),i("Array.prototype.values",function(o){return o||function(){return this[Symbol.iterator]()}}),i("Object.entries",function(o){return o||function(u){var f=[],I;for(I in u)Object.prototype.hasOwnProperty.call(u,I)&&f.push([I,u[I]]);return f}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var s=s||{},a=this||self;function c(o){var u=typeof o;return u=="object"&&o!=null||u=="function"}function l(o,u,f){return o.call.apply(o.bind,arguments)}function h(o,u,f){return h=l,h.apply(null,arguments)}function g(o,u){var f=Array.prototype.slice.call(arguments,1);return function(){var I=f.slice();return I.push.apply(I,arguments),o.apply(this,I)}}function v(o,u){function f(){}f.prototype=u.prototype,o.Z=u.prototype,o.prototype=new f,o.prototype.constructor=o,o.Ob=function(I,R,k){for(var G=Array(arguments.length-2),pe=2;pe<arguments.length;pe++)G[pe-2]=arguments[pe];return u.prototype[R].apply(I,G)}}var A=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?o=>o&&AsyncContext.Snapshot.wrap(o):o=>o;function b(o){let u=o.length;if(u>0){let f=Array(u);for(let I=0;I<u;I++)f[I]=o[I];return f}return[]}function N(o,u){for(let I=1;I<arguments.length;I++){let R=arguments[I];var f=typeof R;if(f=f!="object"?f:R?Array.isArray(R)?"array":f:"null",f=="array"||f=="object"&&typeof R.length=="number"){f=o.length||0;let k=R.length||0;o.length=f+k;for(let G=0;G<k;G++)o[f+G]=R[G]}else o.push(R)}}class B{constructor(u,f){this.i=u,this.j=f,this.h=0,this.g=null}get(){let u;return this.h>0?(this.h--,u=this.g,this.g=u.next,u.next=null):u=this.i(),u}}function U(o){a.setTimeout(()=>{throw o},0)}function $(){var o=m;let u=null;return o.g&&(u=o.g,o.g=o.g.next,o.g||(o.h=null),u.next=null),u}class V{constructor(){this.h=this.g=null}add(u,f){let I=F.get();I.set(u,f),this.h?this.h.next=I:this.g=I,this.h=I}}var F=new B(()=>new L,o=>o.reset());class L{constructor(){this.next=this.g=this.h=null}set(u,f){this.h=u,this.g=f,this.next=null}reset(){this.next=this.g=this.h=null}}let S,w=!1,m=new V,d=()=>{let o=Promise.resolve(void 0);S=()=>{o.then(p)}};function p(){for(var o;o=$();){try{o.h.call(o.g)}catch(f){U(f)}var u=F;u.j(o),u.h<100&&(u.h++,o.next=u.g,u.g=o)}w=!1}function y(){this.u=this.u,this.C=this.C}y.prototype.u=!1,y.prototype.dispose=function(){this.u||(this.u=!0,this.N())},y.prototype[Symbol.dispose]=function(){this.dispose()},y.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function _(o,u){this.type=o,this.g=this.target=u,this.defaultPrevented=!1}_.prototype.h=function(){this.defaultPrevented=!0};var T=(function(){if(!a.addEventListener||!Object.defineProperty)return!1;var o=!1,u=Object.defineProperty({},"passive",{get:function(){o=!0}});try{let f=()=>{};a.addEventListener("test",f,u),a.removeEventListener("test",f,u)}catch{}return o})();function E(o){return/^[\s\xa0]*$/.test(o)}function H(o,u){_.call(this,o?o.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,o&&this.init(o,u)}v(H,_),H.prototype.init=function(o,u){let f=this.type=o.type,I=o.changedTouches&&o.changedTouches.length?o.changedTouches[0]:null;this.target=o.target||o.srcElement,this.g=u,u=o.relatedTarget,u||(f=="mouseover"?u=o.fromElement:f=="mouseout"&&(u=o.toElement)),this.relatedTarget=u,I?(this.clientX=I.clientX!==void 0?I.clientX:I.pageX,this.clientY=I.clientY!==void 0?I.clientY:I.pageY,this.screenX=I.screenX||0,this.screenY=I.screenY||0):(this.clientX=o.clientX!==void 0?o.clientX:o.pageX,this.clientY=o.clientY!==void 0?o.clientY:o.pageY,this.screenX=o.screenX||0,this.screenY=o.screenY||0),this.button=o.button,this.key=o.key||"",this.ctrlKey=o.ctrlKey,this.altKey=o.altKey,this.shiftKey=o.shiftKey,this.metaKey=o.metaKey,this.pointerId=o.pointerId||0,this.pointerType=o.pointerType,this.state=o.state,this.i=o,o.defaultPrevented&&H.Z.h.call(this)},H.prototype.h=function(){H.Z.h.call(this);let o=this.i;o.preventDefault?o.preventDefault():o.returnValue=!1};var z="closure_listenable_"+(Math.random()*1e6|0),ae=0;function Y(o,u,f,I,R){this.listener=o,this.proxy=null,this.src=u,this.type=f,this.capture=!!I,this.ha=R,this.key=++ae,this.da=this.fa=!1}function me(o){o.da=!0,o.listener=null,o.proxy=null,o.src=null,o.ha=null}function ne(o,u,f){for(let I in o)u.call(f,o[I],I,o)}function oe(o,u){for(let f in o)u.call(void 0,o[f],f,o)}function X(o){let u={};for(let f in o)u[f]=o[f];return u}let De="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function ve(o,u){let f,I;for(let R=1;R<arguments.length;R++){I=arguments[R];for(f in I)o[f]=I[f];for(let k=0;k<De.length;k++)f=De[k],Object.prototype.hasOwnProperty.call(I,f)&&(o[f]=I[f])}}function Ne(o){this.src=o,this.g={},this.h=0}Ne.prototype.add=function(o,u,f,I,R){let k=o.toString();o=this.g[k],o||(o=this.g[k]=[],this.h++);let G=C(o,u,I,R);return G>-1?(u=o[G],f||(u.fa=!1)):(u=new Y(u,this.src,k,!!I,R),u.fa=f,o.push(u)),u};function O(o,u){let f=u.type;if(f in o.g){var I=o.g[f],R=Array.prototype.indexOf.call(I,u,void 0),k;(k=R>=0)&&Array.prototype.splice.call(I,R,1),k&&(me(u),o.g[f].length==0&&(delete o.g[f],o.h--))}}function C(o,u,f,I){for(let R=0;R<o.length;++R){let k=o[R];if(!k.da&&k.listener==u&&k.capture==!!f&&k.ha==I)return R}return-1}var P="closure_lm_"+(Math.random()*1e6|0),x={};function D(o,u,f,I,R){if(I&&I.once)return K(o,u,f,I,R);if(Array.isArray(u)){for(let k=0;k<u.length;k++)D(o,u[k],f,I,R);return null}return f=at(f),o&&o[z]?o.J(u,f,c(I)?!!I.capture:!!I,R):j(o,u,f,!1,I,R)}function j(o,u,f,I,R,k){if(!u)throw Error("Invalid event type");let G=c(R)?!!R.capture:!!R,pe=de(o);if(pe||(o[P]=pe=new Ne(o)),f=pe.add(u,f,I,G,k),f.proxy)return f;if(I=Q(),f.proxy=I,I.src=o,I.listener=f,o.addEventListener)T||(R=G),R===void 0&&(R=!1),o.addEventListener(u.toString(),I,R);else if(o.attachEvent)o.attachEvent(Z(u.toString()),I);else if(o.addListener&&o.removeListener)o.addListener(I);else throw Error("addEventListener and attachEvent are unavailable.");return f}function Q(){function o(f){return u.call(o.src,o.listener,f)}let u=he;return o}function K(o,u,f,I,R){if(Array.isArray(u)){for(let k=0;k<u.length;k++)K(o,u[k],f,I,R);return null}return f=at(f),o&&o[z]?o.K(u,f,c(I)?!!I.capture:!!I,R):j(o,u,f,!0,I,R)}function re(o,u,f,I,R){if(Array.isArray(u))for(var k=0;k<u.length;k++)re(o,u[k],f,I,R);else I=c(I)?!!I.capture:!!I,f=at(f),o&&o[z]?(o=o.i,k=String(u).toString(),k in o.g&&(u=o.g[k],f=C(u,f,I,R),f>-1&&(me(u[f]),Array.prototype.splice.call(u,f,1),u.length==0&&(delete o.g[k],o.h--)))):o&&(o=de(o))&&(u=o.g[u.toString()],o=-1,u&&(o=C(u,f,I,R)),(f=o>-1?u[o]:null)&&ee(f))}function ee(o){if(typeof o!="number"&&o&&!o.da){var u=o.src;if(u&&u[z])O(u.i,o);else{var f=o.type,I=o.proxy;u.removeEventListener?u.removeEventListener(f,I,o.capture):u.detachEvent?u.detachEvent(Z(f),I):u.addListener&&u.removeListener&&u.removeListener(I),(f=de(u))?(O(f,o),f.h==0&&(f.src=null,u[P]=null)):me(o)}}}function Z(o){return o in x?x[o]:x[o]="on"+o}function he(o,u){if(o.da)o=!0;else{u=new H(u,this);let f=o.listener,I=o.ha||o.src;o.fa&&ee(o),o=f.call(I,u)}return o}function de(o){return o=o[P],o instanceof Ne?o:null}var be="__closure_events_fn_"+(Math.random()*1e9>>>0);function at(o){return typeof o=="function"?o:(o[be]||(o[be]=function(u){return o.handleEvent(u)}),o[be])}function Ee(){y.call(this),this.i=new Ne(this),this.M=this,this.G=null}v(Ee,y),Ee.prototype[z]=!0,Ee.prototype.removeEventListener=function(o,u,f,I){re(this,o,u,f,I)};function Ce(o,u){var f,I=o.G;if(I)for(f=[];I;I=I.G)f.push(I);if(o=o.M,I=u.type||u,typeof u=="string")u=new _(u,o);else if(u instanceof _)u.target=u.target||o;else{var R=u;u=new _(I,o),ve(u,R)}R=!0;let k,G;if(f)for(G=f.length-1;G>=0;G--)k=u.g=f[G],R=Se(k,I,!0,u)&&R;if(k=u.g=o,R=Se(k,I,!0,u)&&R,R=Se(k,I,!1,u)&&R,f)for(G=0;G<f.length;G++)k=u.g=f[G],R=Se(k,I,!1,u)&&R}Ee.prototype.N=function(){if(Ee.Z.N.call(this),this.i){var o=this.i;for(let u in o.g){let f=o.g[u];for(let I=0;I<f.length;I++)me(f[I]);delete o.g[u],o.h--}}this.G=null},Ee.prototype.J=function(o,u,f,I){return this.i.add(String(o),u,!1,f,I)},Ee.prototype.K=function(o,u,f,I){return this.i.add(String(o),u,!0,f,I)};function Se(o,u,f,I){if(u=o.i.g[String(u)],!u)return!0;u=u.concat();let R=!0;for(let k=0;k<u.length;++k){let G=u[k];if(G&&!G.da&&G.capture==f){let pe=G.listener,Ge=G.ha||G.src;G.fa&&O(o.i,G),R=pe.call(Ge,I)!==!1&&R}}return R&&!I.defaultPrevented}function ft(o,u){if(typeof o!="function")if(o&&typeof o.handleEvent=="function")o=h(o.handleEvent,o);else throw Error("Invalid listener argument");return Number(u)>2147483647?-1:a.setTimeout(o,u||0)}function Me(o){o.g=ft(()=>{o.g=null,o.i&&(o.i=!1,Me(o))},o.l);let u=o.h;o.h=null,o.m.apply(null,u)}class Ye extends y{constructor(u,f){super(),this.m=u,this.l=f,this.h=null,this.i=!1,this.g=null}j(u){this.h=arguments,this.g?this.i=!0:Me(this)}N(){super.N(),this.g&&(a.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function tt(o){y.call(this),this.h=o,this.g={}}v(tt,y);var nr=[];function Gr(o){ne(o.g,function(u,f){this.g.hasOwnProperty(f)&&ee(u)},o),o.g={}}tt.prototype.N=function(){tt.Z.N.call(this),Gr(this)},tt.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var Ct=a.JSON.stringify,pt=a.JSON.parse,vn=class{stringify(o){return a.JSON.stringify(o,void 0)}parse(o){return a.JSON.parse(o,void 0)}};function $r(){}function dh(){}var Kr={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function fa(){_.call(this,"d")}v(fa,_);function pa(){_.call(this,"c")}v(pa,_);var En={},fh=null;function ls(){return fh=fh||new Ee}En.Ia="serverreachability";function ph(o){_.call(this,En.Ia,o)}v(ph,_);function Wr(o){let u=ls();Ce(u,new ph(u))}En.STAT_EVENT="statevent";function mh(o,u){_.call(this,En.STAT_EVENT,o),this.stat=u}v(mh,_);function nt(o){let u=ls();Ce(u,new mh(u,o))}En.Ja="timingevent";function gh(o,u){_.call(this,En.Ja,o),this.size=u}v(gh,_);function Hr(o,u){if(typeof o!="function")throw Error("Fn must not be null and must be a function");return a.setTimeout(function(){o()},u)}function Qr(){this.g=!0}Qr.prototype.ua=function(){this.g=!1};function Ag(o,u,f,I,R,k){o.info(function(){if(o.g)if(k){var G="",pe=k.split("&");for(let Te=0;Te<pe.length;Te++){var Ge=pe[Te].split("=");if(Ge.length>1){let We=Ge[0];Ge=Ge[1];let Dt=We.split("_");G=Dt.length>=2&&Dt[1]=="type"?G+(We+"="+Ge+"&"):G+(We+"=redacted&")}}}else G=null;else G=k;return"XMLHTTP REQ ("+I+") [attempt "+R+"]: "+u+`
`+f+`
`+G})}function bg(o,u,f,I,R,k,G){o.info(function(){return"XMLHTTP RESP ("+I+") [ attempt "+R+"]: "+u+`
`+f+`
`+k+" "+G})}function rr(o,u,f,I){o.info(function(){return"XMLHTTP TEXT ("+u+"): "+Rg(o,f)+(I?" "+I:"")})}function Sg(o,u){o.info(function(){return"TIMEOUT: "+u})}Qr.prototype.info=function(){};function Rg(o,u){if(!o.g)return u;if(!u)return null;try{let k=JSON.parse(u);if(k){for(o=0;o<k.length;o++)if(Array.isArray(k[o])){var f=k[o];if(!(f.length<2)){var I=f[1];if(Array.isArray(I)&&!(I.length<1)){var R=I[0];if(R!="noop"&&R!="stop"&&R!="close")for(let G=1;G<I.length;G++)I[G]=""}}}}return Ct(k)}catch{return u}}var hs={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},_h={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},yh;function ma(){}v(ma,$r),ma.prototype.g=function(){return new XMLHttpRequest},yh=new ma;function Jr(o){return encodeURIComponent(String(o))}function Pg(o){var u=1;o=o.split(":");let f=[];for(;u>0&&o.length;)f.push(o.shift()),u--;return o.length&&f.push(o.join(":")),f}function Xt(o,u,f,I){this.j=o,this.i=u,this.l=f,this.S=I||1,this.V=new tt(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new wh}function wh(){this.i=null,this.g="",this.h=!1}var Ih={},ga={};function _a(o,u,f){o.M=1,o.A=fs(kt(u)),o.u=f,o.R=!0,vh(o,null)}function vh(o,u){o.F=Date.now(),ds(o),o.B=kt(o.A);var f=o.B,I=o.S;Array.isArray(I)||(I=[String(I)]),Oh(f.i,"t",I),o.C=0,f=o.j.L,o.h=new wh,o.g=Xh(o.j,f?u:null,!o.u),o.P>0&&(o.O=new Ye(h(o.Y,o,o.g),o.P)),u=o.V,f=o.g,I=o.ba;var R="readystatechange";Array.isArray(R)||(R&&(nr[0]=R.toString()),R=nr);for(let k=0;k<R.length;k++){let G=D(f,R[k],I||u.handleEvent,!1,u.h||u);if(!G)break;u.g[G.key]=G}u=o.J?X(o.J):{},o.u?(o.v||(o.v="POST"),u["Content-Type"]="application/x-www-form-urlencoded",o.g.ea(o.B,o.v,o.u,u)):(o.v="GET",o.g.ea(o.B,o.v,null,u)),Wr(),Ag(o.i,o.v,o.B,o.l,o.S,o.u)}Xt.prototype.ba=function(o){o=o.target;let u=this.O;u&&tn(o)==3?u.j():this.Y(o)},Xt.prototype.Y=function(o){try{if(o==this.g)e:{let pe=tn(this.g),Ge=this.g.ya(),Te=this.g.ca();if(!(pe<3)&&(pe!=3||this.g&&(this.h.h||this.g.la()||qh(this.g)))){this.K||pe!=4||Ge==7||(Ge==8||Te<=0?Wr(3):Wr(2)),ya(this);var u=this.g.ca();this.X=u;var f=Cg(this);if(this.o=u==200,bg(this.i,this.v,this.B,this.l,this.S,pe,u),this.o){if(this.U&&!this.L){t:{if(this.g){var I,R=this.g;if((I=R.g?R.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!E(I)){var k=I;break t}}k=null}if(o=k)rr(this.i,this.l,o,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,wa(this,o);else{this.o=!1,this.m=3,nt(12),Tn(this),Yr(this);break e}}if(this.R){o=!0;let We;for(;!this.K&&this.C<f.length;)if(We=kg(this,f),We==ga){pe==4&&(this.m=4,nt(14),o=!1),rr(this.i,this.l,null,"[Incomplete Response]");break}else if(We==Ih){this.m=4,nt(15),rr(this.i,this.l,f,"[Invalid Chunk]"),o=!1;break}else rr(this.i,this.l,We,null),wa(this,We);if(Eh(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),pe!=4||f.length!=0||this.h.h||(this.m=1,nt(16),o=!1),this.o=this.o&&o,!o)rr(this.i,this.l,f,"[Invalid Chunked Response]"),Tn(this),Yr(this);else if(f.length>0&&!this.W){this.W=!0;var G=this.j;G.g==this&&G.aa&&!G.P&&(G.j.info("Great, no buffering proxy detected. Bytes received: "+f.length),Sa(G),G.P=!0,nt(11))}}else rr(this.i,this.l,f,null),wa(this,f);pe==4&&Tn(this),this.o&&!this.K&&(pe==4?Hh(this.j,this):(this.o=!1,ds(this)))}else Gg(this.g),u==400&&f.indexOf("Unknown SID")>0?(this.m=3,nt(12)):(this.m=0,nt(13)),Tn(this),Yr(this)}}}catch{}finally{}};function Cg(o){if(!Eh(o))return o.g.la();let u=qh(o.g);if(u==="")return"";let f="",I=u.length,R=tn(o.g)==4;if(!o.h.i){if(typeof TextDecoder>"u")return Tn(o),Yr(o),"";o.h.i=new a.TextDecoder}for(let k=0;k<I;k++)o.h.h=!0,f+=o.h.i.decode(u[k],{stream:!(R&&k==I-1)});return u.length=0,o.h.g+=f,o.C=0,o.h.g}function Eh(o){return o.g?o.v=="GET"&&o.M!=2&&o.j.Aa:!1}function kg(o,u){var f=o.C,I=u.indexOf(`
`,f);return I==-1?ga:(f=Number(u.substring(f,I)),isNaN(f)?Ih:(I+=1,I+f>u.length?ga:(u=u.slice(I,I+f),o.C=I+f,u)))}Xt.prototype.cancel=function(){this.K=!0,Tn(this)};function ds(o){o.T=Date.now()+o.H,Th(o,o.H)}function Th(o,u){if(o.D!=null)throw Error("WatchDog timer not null");o.D=Hr(h(o.aa,o),u)}function ya(o){o.D&&(a.clearTimeout(o.D),o.D=null)}Xt.prototype.aa=function(){this.D=null;let o=Date.now();o-this.T>=0?(Sg(this.i,this.B),this.M!=2&&(Wr(),nt(17)),Tn(this),this.m=2,Yr(this)):Th(this,this.T-o)};function Yr(o){o.j.I==0||o.K||Hh(o.j,o)}function Tn(o){ya(o);var u=o.O;u&&typeof u.dispose=="function"&&u.dispose(),o.O=null,Gr(o.V),o.g&&(u=o.g,o.g=null,u.abort(),u.dispose())}function wa(o,u){try{var f=o.j;if(f.I!=0&&(f.g==o||Ia(f.h,o))){if(!o.L&&Ia(f.h,o)&&f.I==3){try{var I=f.Ba.g.parse(u)}catch{I=null}if(Array.isArray(I)&&I.length==3){var R=I;if(R[0]==0){e:if(!f.v){if(f.g)if(f.g.F+3e3<o.F)ws(f),_s(f);else break e;ba(f),nt(18)}}else f.xa=R[1],0<f.xa-f.K&&R[2]<37500&&f.F&&f.A==0&&!f.C&&(f.C=Hr(h(f.Va,f),6e3));Sh(f.h)<=1&&f.ta&&(f.ta=void 0)}else bn(f,11)}else if((o.L||f.g==o)&&ws(f),!E(u))for(R=f.Ba.g.parse(u),u=0;u<R.length;u++){let Te=R[u],We=Te[0];if(!(We<=f.K))if(f.K=We,Te=Te[1],f.I==2)if(Te[0]=="c"){f.M=Te[1],f.ba=Te[2];let Dt=Te[3];Dt!=null&&(f.ka=Dt,f.j.info("VER="+f.ka));let Sn=Te[4];Sn!=null&&(f.za=Sn,f.j.info("SVER="+f.za));let nn=Te[5];nn!=null&&typeof nn=="number"&&nn>0&&(I=1.5*nn,f.O=I,f.j.info("backChannelRequestTimeoutMs_="+I)),I=f;let rn=o.g;if(rn){let vs=rn.g?rn.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(vs){var k=I.h;k.g||vs.indexOf("spdy")==-1&&vs.indexOf("quic")==-1&&vs.indexOf("h2")==-1||(k.j=k.l,k.g=new Set,k.h&&(va(k,k.h),k.h=null))}if(I.G){let Ra=rn.g?rn.g.getResponseHeader("X-HTTP-Session-Id"):null;Ra&&(I.wa=Ra,ke(I.J,I.G,Ra))}}f.I=3,f.l&&f.l.ra(),f.aa&&(f.T=Date.now()-o.F,f.j.info("Handshake RTT: "+f.T+"ms")),I=f;var G=o;if(I.na=Yh(I,I.L?I.ba:null,I.W),G.L){Rh(I.h,G);var pe=G,Ge=I.O;Ge&&(pe.H=Ge),pe.D&&(ya(pe),ds(pe)),I.g=G}else Kh(I);f.i.length>0&&ys(f)}else Te[0]!="stop"&&Te[0]!="close"||bn(f,7);else f.I==3&&(Te[0]=="stop"||Te[0]=="close"?Te[0]=="stop"?bn(f,7):Aa(f):Te[0]!="noop"&&f.l&&f.l.qa(Te),f.A=0)}}Wr(4)}catch{}}var Dg=class{constructor(o,u){this.g=o,this.map=u}};function Ah(o){this.l=o||10,a.PerformanceNavigationTiming?(o=a.performance.getEntriesByType("navigation"),o=o.length>0&&(o[0].nextHopProtocol=="hq"||o[0].nextHopProtocol=="h2")):o=!!(a.chrome&&a.chrome.loadTimes&&a.chrome.loadTimes()&&a.chrome.loadTimes().wasFetchedViaSpdy),this.j=o?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function bh(o){return o.h?!0:o.g?o.g.size>=o.j:!1}function Sh(o){return o.h?1:o.g?o.g.size:0}function Ia(o,u){return o.h?o.h==u:o.g?o.g.has(u):!1}function va(o,u){o.g?o.g.add(u):o.h=u}function Rh(o,u){o.h&&o.h==u?o.h=null:o.g&&o.g.has(u)&&o.g.delete(u)}Ah.prototype.cancel=function(){if(this.i=Ph(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let o of this.g.values())o.cancel();this.g.clear()}};function Ph(o){if(o.h!=null)return o.i.concat(o.h.G);if(o.g!=null&&o.g.size!==0){let u=o.i;for(let f of o.g.values())u=u.concat(f.G);return u}return b(o.i)}var Ch=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Ng(o,u){if(o){o=o.split("&");for(let f=0;f<o.length;f++){let I=o[f].indexOf("="),R,k=null;I>=0?(R=o[f].substring(0,I),k=o[f].substring(I+1)):R=o[f],u(R,k?decodeURIComponent(k.replace(/\+/g," ")):"")}}}function Zt(o){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let u;o instanceof Zt?(this.l=o.l,Xr(this,o.j),this.o=o.o,this.g=o.g,Zr(this,o.u),this.h=o.h,Ea(this,Vh(o.i)),this.m=o.m):o&&(u=String(o).match(Ch))?(this.l=!1,Xr(this,u[1]||"",!0),this.o=ei(u[2]||""),this.g=ei(u[3]||"",!0),Zr(this,u[4]),this.h=ei(u[5]||"",!0),Ea(this,u[6]||"",!0),this.m=ei(u[7]||"")):(this.l=!1,this.i=new ni(null,this.l))}Zt.prototype.toString=function(){let o=[];var u=this.j;u&&o.push(ti(u,kh,!0),":");var f=this.g;return(f||u=="file")&&(o.push("//"),(u=this.o)&&o.push(ti(u,kh,!0),"@"),o.push(Jr(f).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),f=this.u,f!=null&&o.push(":",String(f))),(f=this.h)&&(this.g&&f.charAt(0)!="/"&&o.push("/"),o.push(ti(f,f.charAt(0)=="/"?Vg:Og,!0))),(f=this.i.toString())&&o.push("?",f),(f=this.m)&&o.push("#",ti(f,Mg)),o.join("")},Zt.prototype.resolve=function(o){let u=kt(this),f=!!o.j;f?Xr(u,o.j):f=!!o.o,f?u.o=o.o:f=!!o.g,f?u.g=o.g:f=o.u!=null;var I=o.h;if(f)Zr(u,o.u);else if(f=!!o.h){if(I.charAt(0)!="/")if(this.g&&!this.h)I="/"+I;else{var R=u.h.lastIndexOf("/");R!=-1&&(I=u.h.slice(0,R+1)+I)}if(R=I,R==".."||R==".")I="";else if(R.indexOf("./")!=-1||R.indexOf("/.")!=-1){I=R.lastIndexOf("/",0)==0,R=R.split("/");let k=[];for(let G=0;G<R.length;){let pe=R[G++];pe=="."?I&&G==R.length&&k.push(""):pe==".."?((k.length>1||k.length==1&&k[0]!="")&&k.pop(),I&&G==R.length&&k.push("")):(k.push(pe),I=!0)}I=k.join("/")}else I=R}return f?u.h=I:f=o.i.toString()!=="",f?Ea(u,Vh(o.i)):f=!!o.m,f&&(u.m=o.m),u};function kt(o){return new Zt(o)}function Xr(o,u,f){o.j=f?ei(u,!0):u,o.j&&(o.j=o.j.replace(/:$/,""))}function Zr(o,u){if(u){if(u=Number(u),isNaN(u)||u<0)throw Error("Bad port number "+u);o.u=u}else o.u=null}function Ea(o,u,f){u instanceof ni?(o.i=u,Fg(o.i,o.l)):(f||(u=ti(u,Lg)),o.i=new ni(u,o.l))}function ke(o,u,f){o.i.set(u,f)}function fs(o){return ke(o,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),o}function ei(o,u){return o?u?decodeURI(o.replace(/%25/g,"%2525")):decodeURIComponent(o):""}function ti(o,u,f){return typeof o=="string"?(o=encodeURI(o).replace(u,xg),f&&(o=o.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),o):null}function xg(o){return o=o.charCodeAt(0),"%"+(o>>4&15).toString(16)+(o&15).toString(16)}var kh=/[#\/\?@]/g,Og=/[#\?:]/g,Vg=/[#\?]/g,Lg=/[#\?@]/g,Mg=/#/g;function ni(o,u){this.h=this.g=null,this.i=o||null,this.j=!!u}function An(o){o.g||(o.g=new Map,o.h=0,o.i&&Ng(o.i,function(u,f){o.add(decodeURIComponent(u.replace(/\+/g," ")),f)}))}n=ni.prototype,n.add=function(o,u){An(this),this.i=null,o=ir(this,o);let f=this.g.get(o);return f||this.g.set(o,f=[]),f.push(u),this.h+=1,this};function Dh(o,u){An(o),u=ir(o,u),o.g.has(u)&&(o.i=null,o.h-=o.g.get(u).length,o.g.delete(u))}function Nh(o,u){return An(o),u=ir(o,u),o.g.has(u)}n.forEach=function(o,u){An(this),this.g.forEach(function(f,I){f.forEach(function(R){o.call(u,R,I,this)},this)},this)};function xh(o,u){An(o);let f=[];if(typeof u=="string")Nh(o,u)&&(f=f.concat(o.g.get(ir(o,u))));else for(o=Array.from(o.g.values()),u=0;u<o.length;u++)f=f.concat(o[u]);return f}n.set=function(o,u){return An(this),this.i=null,o=ir(this,o),Nh(this,o)&&(this.h-=this.g.get(o).length),this.g.set(o,[u]),this.h+=1,this},n.get=function(o,u){return o?(o=xh(this,o),o.length>0?String(o[0]):u):u};function Oh(o,u,f){Dh(o,u),f.length>0&&(o.i=null,o.g.set(ir(o,u),b(f)),o.h+=f.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";let o=[],u=Array.from(this.g.keys());for(let I=0;I<u.length;I++){var f=u[I];let R=Jr(f);f=xh(this,f);for(let k=0;k<f.length;k++){let G=R;f[k]!==""&&(G+="="+Jr(f[k])),o.push(G)}}return this.i=o.join("&")};function Vh(o){let u=new ni;return u.i=o.i,o.g&&(u.g=new Map(o.g),u.h=o.h),u}function ir(o,u){return u=String(u),o.j&&(u=u.toLowerCase()),u}function Fg(o,u){u&&!o.j&&(An(o),o.i=null,o.g.forEach(function(f,I){let R=I.toLowerCase();I!=R&&(Dh(this,I),Oh(this,R,f))},o)),o.j=u}function Ug(o,u){let f=new Qr;if(a.Image){let I=new Image;I.onload=g(en,f,"TestLoadImage: loaded",!0,u,I),I.onerror=g(en,f,"TestLoadImage: error",!1,u,I),I.onabort=g(en,f,"TestLoadImage: abort",!1,u,I),I.ontimeout=g(en,f,"TestLoadImage: timeout",!1,u,I),a.setTimeout(function(){I.ontimeout&&I.ontimeout()},1e4),I.src=o}else u(!1)}function Bg(o,u){let f=new Qr,I=new AbortController,R=setTimeout(()=>{I.abort(),en(f,"TestPingServer: timeout",!1,u)},1e4);fetch(o,{signal:I.signal}).then(k=>{clearTimeout(R),k.ok?en(f,"TestPingServer: ok",!0,u):en(f,"TestPingServer: server error",!1,u)}).catch(()=>{clearTimeout(R),en(f,"TestPingServer: error",!1,u)})}function en(o,u,f,I,R){try{R&&(R.onload=null,R.onerror=null,R.onabort=null,R.ontimeout=null),I(f)}catch{}}function qg(){this.g=new vn}function ps(o){this.i=o.Sb||null,this.h=o.ab||!1}v(ps,$r),ps.prototype.g=function(){return new ms(this.i,this.h)};function ms(o,u){Ee.call(this),this.H=o,this.o=u,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}v(ms,Ee),n=ms.prototype,n.open=function(o,u){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=o,this.D=u,this.readyState=1,ii(this)},n.send=function(o){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;let u={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};o&&(u.body=o),(this.H||a).fetch(new Request(this.D,u)).then(this.Pa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,ri(this)),this.readyState=0},n.Pa=function(o){if(this.g&&(this.l=o,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=o.headers,this.readyState=2,ii(this)),this.g&&(this.readyState=3,ii(this),this.g)))if(this.responseType==="arraybuffer")o.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof a.ReadableStream<"u"&&"body"in o){if(this.j=o.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;Lh(this)}else o.text().then(this.Oa.bind(this),this.ga.bind(this))};function Lh(o){o.j.read().then(o.Ma.bind(o)).catch(o.ga.bind(o))}n.Ma=function(o){if(this.g){if(this.o&&o.value)this.response.push(o.value);else if(!this.o){var u=o.value?o.value:new Uint8Array(0);(u=this.B.decode(u,{stream:!o.done}))&&(this.response=this.responseText+=u)}o.done?ri(this):ii(this),this.readyState==3&&Lh(this)}},n.Oa=function(o){this.g&&(this.response=this.responseText=o,ri(this))},n.Na=function(o){this.g&&(this.response=o,ri(this))},n.ga=function(){this.g&&ri(this)};function ri(o){o.readyState=4,o.l=null,o.j=null,o.B=null,ii(o)}n.setRequestHeader=function(o,u){this.A.append(o,u)},n.getResponseHeader=function(o){return this.h&&this.h.get(o.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";let o=[],u=this.h.entries();for(var f=u.next();!f.done;)f=f.value,o.push(f[0]+": "+f[1]),f=u.next();return o.join(`\r
`)};function ii(o){o.onreadystatechange&&o.onreadystatechange.call(o)}Object.defineProperty(ms.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(o){this.m=o?"include":"same-origin"}});function Mh(o){let u="";return ne(o,function(f,I){u+=I,u+=":",u+=f,u+=`\r
`}),u}function Ta(o,u,f){e:{for(I in f){var I=!1;break e}I=!0}I||(f=Mh(f),typeof o=="string"?f!=null&&Jr(f):ke(o,u,f))}function Oe(o){Ee.call(this),this.headers=new Map,this.L=o||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}v(Oe,Ee);var jg=/^https?$/i,zg=["POST","PUT"];n=Oe.prototype,n.Fa=function(o){this.H=o},n.ea=function(o,u,f,I){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+o);u=u?u.toUpperCase():"GET",this.D=o,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():yh.g(),this.g.onreadystatechange=A(h(this.Ca,this));try{this.B=!0,this.g.open(u,String(o),!0),this.B=!1}catch(k){Fh(this,k);return}if(o=f||"",f=new Map(this.headers),I)if(Object.getPrototypeOf(I)===Object.prototype)for(var R in I)f.set(R,I[R]);else if(typeof I.keys=="function"&&typeof I.get=="function")for(let k of I.keys())f.set(k,I.get(k));else throw Error("Unknown input type for opt_headers: "+String(I));I=Array.from(f.keys()).find(k=>k.toLowerCase()=="content-type"),R=a.FormData&&o instanceof a.FormData,!(Array.prototype.indexOf.call(zg,u,void 0)>=0)||I||R||f.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[k,G]of f)this.g.setRequestHeader(k,G);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(o),this.v=!1}catch(k){Fh(this,k)}};function Fh(o,u){o.h=!1,o.g&&(o.j=!0,o.g.abort(),o.j=!1),o.l=u,o.o=5,Uh(o),gs(o)}function Uh(o){o.A||(o.A=!0,Ce(o,"complete"),Ce(o,"error"))}n.abort=function(o){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=o||7,Ce(this,"complete"),Ce(this,"abort"),gs(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),gs(this,!0)),Oe.Z.N.call(this)},n.Ca=function(){this.u||(this.B||this.v||this.j?Bh(this):this.Xa())},n.Xa=function(){Bh(this)};function Bh(o){if(o.h&&typeof s<"u"){if(o.v&&tn(o)==4)setTimeout(o.Ca.bind(o),0);else if(Ce(o,"readystatechange"),tn(o)==4){o.h=!1;try{let k=o.ca();e:switch(k){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var u=!0;break e;default:u=!1}var f;if(!(f=u)){var I;if(I=k===0){let G=String(o.D).match(Ch)[1]||null;!G&&a.self&&a.self.location&&(G=a.self.location.protocol.slice(0,-1)),I=!jg.test(G?G.toLowerCase():"")}f=I}if(f)Ce(o,"complete"),Ce(o,"success");else{o.o=6;try{var R=tn(o)>2?o.g.statusText:""}catch{R=""}o.l=R+" ["+o.ca()+"]",Uh(o)}}finally{gs(o)}}}}function gs(o,u){if(o.g){o.m&&(clearTimeout(o.m),o.m=null);let f=o.g;o.g=null,u||Ce(o,"ready");try{f.onreadystatechange=null}catch{}}}n.isActive=function(){return!!this.g};function tn(o){return o.g?o.g.readyState:0}n.ca=function(){try{return tn(this)>2?this.g.status:-1}catch{return-1}},n.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.La=function(o){if(this.g){var u=this.g.responseText;return o&&u.indexOf(o)==0&&(u=u.substring(o.length)),pt(u)}};function qh(o){try{if(!o.g)return null;if("response"in o.g)return o.g.response;switch(o.F){case"":case"text":return o.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in o.g)return o.g.mozResponseArrayBuffer}return null}catch{return null}}function Gg(o){let u={};o=(o.g&&tn(o)>=2&&o.g.getAllResponseHeaders()||"").split(`\r
`);for(let I=0;I<o.length;I++){if(E(o[I]))continue;var f=Pg(o[I]);let R=f[0];if(f=f[1],typeof f!="string")continue;f=f.trim();let k=u[R]||[];u[R]=k,k.push(f)}oe(u,function(I){return I.join(", ")})}n.ya=function(){return this.o},n.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function si(o,u,f){return f&&f.internalChannelParams&&f.internalChannelParams[o]||u}function jh(o){this.za=0,this.i=[],this.j=new Qr,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=si("failFast",!1,o),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=si("baseRetryDelayMs",5e3,o),this.Za=si("retryDelaySeedMs",1e4,o),this.Ta=si("forwardChannelMaxRetries",2,o),this.va=si("forwardChannelRequestTimeoutMs",2e4,o),this.ma=o&&o.xmlHttpFactory||void 0,this.Ua=o&&o.Rb||void 0,this.Aa=o&&o.useFetchStreams||!1,this.O=void 0,this.L=o&&o.supportsCrossDomainXhr||!1,this.M="",this.h=new Ah(o&&o.concurrentRequestLimit),this.Ba=new qg,this.S=o&&o.fastHandshake||!1,this.R=o&&o.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=o&&o.Pb||!1,o&&o.ua&&this.j.ua(),o&&o.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&o&&o.detectBufferingProxy||!1,this.ia=void 0,o&&o.longPollingTimeout&&o.longPollingTimeout>0&&(this.ia=o.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}n=jh.prototype,n.ka=8,n.I=1,n.connect=function(o,u,f,I){nt(0),this.W=o,this.H=u||{},f&&I!==void 0&&(this.H.OSID=f,this.H.OAID=I),this.F=this.X,this.J=Yh(this,null,this.W),ys(this)};function Aa(o){if(zh(o),o.I==3){var u=o.V++,f=kt(o.J);if(ke(f,"SID",o.M),ke(f,"RID",u),ke(f,"TYPE","terminate"),oi(o,f),u=new Xt(o,o.j,u),u.M=2,u.A=fs(kt(f)),f=!1,a.navigator&&a.navigator.sendBeacon)try{f=a.navigator.sendBeacon(u.A.toString(),"")}catch{}!f&&a.Image&&(new Image().src=u.A,f=!0),f||(u.g=Xh(u.j,null),u.g.ea(u.A)),u.F=Date.now(),ds(u)}Jh(o)}function _s(o){o.g&&(Sa(o),o.g.cancel(),o.g=null)}function zh(o){_s(o),o.v&&(a.clearTimeout(o.v),o.v=null),ws(o),o.h.cancel(),o.m&&(typeof o.m=="number"&&a.clearTimeout(o.m),o.m=null)}function ys(o){if(!bh(o.h)&&!o.m){o.m=!0;var u=o.Ea;S||d(),w||(S(),w=!0),m.add(u,o),o.D=0}}function $g(o,u){return Sh(o.h)>=o.h.j-(o.m?1:0)?!1:o.m?(o.i=u.G.concat(o.i),!0):o.I==1||o.I==2||o.D>=(o.Sa?0:o.Ta)?!1:(o.m=Hr(h(o.Ea,o,u),Qh(o,o.D)),o.D++,!0)}n.Ea=function(o){if(this.m)if(this.m=null,this.I==1){if(!o){this.V=Math.floor(Math.random()*1e5),o=this.V++;let R=new Xt(this,this.j,o),k=this.o;if(this.U&&(k?(k=X(k),ve(k,this.U)):k=this.U),this.u!==null||this.R||(R.J=k,k=null),this.S)e:{for(var u=0,f=0;f<this.i.length;f++){t:{var I=this.i[f];if("__data__"in I.map&&(I=I.map.__data__,typeof I=="string")){I=I.length;break t}I=void 0}if(I===void 0)break;if(u+=I,u>4096){u=f;break e}if(u===4096||f===this.i.length-1){u=f+1;break e}}u=1e3}else u=1e3;u=$h(this,R,u),f=kt(this.J),ke(f,"RID",o),ke(f,"CVER",22),this.G&&ke(f,"X-HTTP-Session-Id",this.G),oi(this,f),k&&(this.R?u="headers="+Jr(Mh(k))+"&"+u:this.u&&Ta(f,this.u,k)),va(this.h,R),this.Ra&&ke(f,"TYPE","init"),this.S?(ke(f,"$req",u),ke(f,"SID","null"),R.U=!0,_a(R,f,null)):_a(R,f,u),this.I=2}}else this.I==3&&(o?Gh(this,o):this.i.length==0||bh(this.h)||Gh(this))};function Gh(o,u){var f;u?f=u.l:f=o.V++;let I=kt(o.J);ke(I,"SID",o.M),ke(I,"RID",f),ke(I,"AID",o.K),oi(o,I),o.u&&o.o&&Ta(I,o.u,o.o),f=new Xt(o,o.j,f,o.D+1),o.u===null&&(f.J=o.o),u&&(o.i=u.G.concat(o.i)),u=$h(o,f,1e3),f.H=Math.round(o.va*.5)+Math.round(o.va*.5*Math.random()),va(o.h,f),_a(f,I,u)}function oi(o,u){o.H&&ne(o.H,function(f,I){ke(u,I,f)}),o.l&&ne({},function(f,I){ke(u,I,f)})}function $h(o,u,f){f=Math.min(o.i.length,f);let I=o.l?h(o.l.Ka,o.l,o):null;e:{var R=o.i;let pe=-1;for(;;){let Ge=["count="+f];pe==-1?f>0?(pe=R[0].g,Ge.push("ofs="+pe)):pe=0:Ge.push("ofs="+pe);let Te=!0;for(let We=0;We<f;We++){var k=R[We].g;let Dt=R[We].map;if(k-=pe,k<0)pe=Math.max(0,R[We].g-100),Te=!1;else try{k="req"+k+"_"||"";try{var G=Dt instanceof Map?Dt:Object.entries(Dt);for(let[Sn,nn]of G){let rn=nn;c(nn)&&(rn=Ct(nn)),Ge.push(k+Sn+"="+encodeURIComponent(rn))}}catch(Sn){throw Ge.push(k+"type="+encodeURIComponent("_badmap")),Sn}}catch{I&&I(Dt)}}if(Te){G=Ge.join("&");break e}}G=void 0}return o=o.i.splice(0,f),u.G=o,G}function Kh(o){if(!o.g&&!o.v){o.Y=1;var u=o.Da;S||d(),w||(S(),w=!0),m.add(u,o),o.A=0}}function ba(o){return o.g||o.v||o.A>=3?!1:(o.Y++,o.v=Hr(h(o.Da,o),Qh(o,o.A)),o.A++,!0)}n.Da=function(){if(this.v=null,Wh(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var o=4*this.T;this.j.info("BP detection timer enabled: "+o),this.B=Hr(h(this.Wa,this),o)}},n.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,nt(10),_s(this),Wh(this))};function Sa(o){o.B!=null&&(a.clearTimeout(o.B),o.B=null)}function Wh(o){o.g=new Xt(o,o.j,"rpc",o.Y),o.u===null&&(o.g.J=o.o),o.g.P=0;var u=kt(o.na);ke(u,"RID","rpc"),ke(u,"SID",o.M),ke(u,"AID",o.K),ke(u,"CI",o.F?"0":"1"),!o.F&&o.ia&&ke(u,"TO",o.ia),ke(u,"TYPE","xmlhttp"),oi(o,u),o.u&&o.o&&Ta(u,o.u,o.o),o.O&&(o.g.H=o.O);var f=o.g;o=o.ba,f.M=1,f.A=fs(kt(u)),f.u=null,f.R=!0,vh(f,o)}n.Va=function(){this.C!=null&&(this.C=null,_s(this),ba(this),nt(19))};function ws(o){o.C!=null&&(a.clearTimeout(o.C),o.C=null)}function Hh(o,u){var f=null;if(o.g==u){ws(o),Sa(o),o.g=null;var I=2}else if(Ia(o.h,u))f=u.G,Rh(o.h,u),I=1;else return;if(o.I!=0){if(u.o)if(I==1){f=u.u?u.u.length:0,u=Date.now()-u.F;var R=o.D;I=ls(),Ce(I,new gh(I,f)),ys(o)}else Kh(o);else if(R=u.m,R==3||R==0&&u.X>0||!(I==1&&$g(o,u)||I==2&&ba(o)))switch(f&&f.length>0&&(u=o.h,u.i=u.i.concat(f)),R){case 1:bn(o,5);break;case 4:bn(o,10);break;case 3:bn(o,6);break;default:bn(o,2)}}}function Qh(o,u){let f=o.Qa+Math.floor(Math.random()*o.Za);return o.isActive()||(f*=2),f*u}function bn(o,u){if(o.j.info("Error code "+u),u==2){var f=h(o.bb,o),I=o.Ua;let R=!I;I=new Zt(I||"//www.google.com/images/cleardot.gif"),a.location&&a.location.protocol=="http"||Xr(I,"https"),fs(I),R?Ug(I.toString(),f):Bg(I.toString(),f)}else nt(2);o.I=0,o.l&&o.l.pa(u),Jh(o),zh(o)}n.bb=function(o){o?(this.j.info("Successfully pinged google.com"),nt(2)):(this.j.info("Failed to ping google.com"),nt(1))};function Jh(o){if(o.I=0,o.ja=[],o.l){let u=Ph(o.h);(u.length!=0||o.i.length!=0)&&(N(o.ja,u),N(o.ja,o.i),o.h.i.length=0,b(o.i),o.i.length=0),o.l.oa()}}function Yh(o,u,f){var I=f instanceof Zt?kt(f):new Zt(f);if(I.g!="")u&&(I.g=u+"."+I.g),Zr(I,I.u);else{var R=a.location;I=R.protocol,u=u?u+"."+R.hostname:R.hostname,R=+R.port;let k=new Zt(null);I&&Xr(k,I),u&&(k.g=u),R&&Zr(k,R),f&&(k.h=f),I=k}return f=o.G,u=o.wa,f&&u&&ke(I,f,u),ke(I,"VER",o.ka),oi(o,I),I}function Xh(o,u,f){if(u&&!o.L)throw Error("Can't create secondary domain capable XhrIo object.");return u=o.Aa&&!o.ma?new Oe(new ps({ab:f})):new Oe(o.ma),u.Fa(o.L),u}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function Zh(){}n=Zh.prototype,n.ra=function(){},n.qa=function(){},n.pa=function(){},n.oa=function(){},n.isActive=function(){return!0},n.Ka=function(){};function Is(){}Is.prototype.g=function(o,u){return new ct(o,u)};function ct(o,u){Ee.call(this),this.g=new jh(u),this.l=o,this.h=u&&u.messageUrlParams||null,o=u&&u.messageHeaders||null,u&&u.clientProtocolHeaderRequired&&(o?o["X-Client-Protocol"]="webchannel":o={"X-Client-Protocol":"webchannel"}),this.g.o=o,o=u&&u.initMessageHeaders||null,u&&u.messageContentType&&(o?o["X-WebChannel-Content-Type"]=u.messageContentType:o={"X-WebChannel-Content-Type":u.messageContentType}),u&&u.sa&&(o?o["X-WebChannel-Client-Profile"]=u.sa:o={"X-WebChannel-Client-Profile":u.sa}),this.g.U=o,(o=u&&u.Qb)&&!E(o)&&(this.g.u=o),this.A=u&&u.supportsCrossDomainXhr||!1,this.v=u&&u.sendRawJson||!1,(u=u&&u.httpSessionIdParam)&&!E(u)&&(this.g.G=u,o=this.h,o!==null&&u in o&&(o=this.h,u in o&&delete o[u])),this.j=new sr(this)}v(ct,Ee),ct.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},ct.prototype.close=function(){Aa(this.g)},ct.prototype.o=function(o){var u=this.g;if(typeof o=="string"){var f={};f.__data__=o,o=f}else this.v&&(f={},f.__data__=Ct(o),o=f);u.i.push(new Dg(u.Ya++,o)),u.I==3&&ys(u)},ct.prototype.N=function(){this.g.l=null,delete this.j,Aa(this.g),delete this.g,ct.Z.N.call(this)};function ed(o){fa.call(this),o.__headers__&&(this.headers=o.__headers__,this.statusCode=o.__status__,delete o.__headers__,delete o.__status__);var u=o.__sm__;if(u){e:{for(let f in u){o=f;break e}o=void 0}(this.i=o)&&(o=this.i,u=u!==null&&o in u?u[o]:void 0),this.data=u}else this.data=o}v(ed,fa);function td(){pa.call(this),this.status=1}v(td,pa);function sr(o){this.g=o}v(sr,Zh),sr.prototype.ra=function(){Ce(this.g,"a")},sr.prototype.qa=function(o){Ce(this.g,new ed(o))},sr.prototype.pa=function(o){Ce(this.g,new td)},sr.prototype.oa=function(){Ce(this.g,"b")},Is.prototype.createWebChannel=Is.prototype.g,ct.prototype.send=ct.prototype.o,ct.prototype.open=ct.prototype.m,ct.prototype.close=ct.prototype.close,Oc=zt.createWebChannelTransport=function(){return new Is},xc=zt.getStatEventTarget=function(){return ls()},Nc=zt.Event=En,io=zt.Stat={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},hs.NO_ERROR=0,hs.TIMEOUT=8,hs.HTTP_ERROR=6,Ci=zt.ErrorCode=hs,_h.COMPLETE="complete",Dc=zt.EventType=_h,dh.EventType=Kr,Kr.OPEN="a",Kr.CLOSE="b",Kr.ERROR="c",Kr.MESSAGE="d",Ee.prototype.listen=Ee.prototype.J,fr=zt.WebChannel=dh,kw=zt.FetchXmlHttpFactory=ps,Oe.prototype.listenOnce=Oe.prototype.K,Oe.prototype.getLastError=Oe.prototype.Ha,Oe.prototype.getLastErrorCode=Oe.prototype.ya,Oe.prototype.getStatus=Oe.prototype.ca,Oe.prototype.getResponseJson=Oe.prototype.La,Oe.prototype.getResponseText=Oe.prototype.la,Oe.prototype.send=Oe.prototype.ea,Oe.prototype.setWithCredentials=Oe.prototype.Fa,kc=zt.XhrIo=Oe}).apply(typeof ro<"u"?ro:typeof self<"u"?self:typeof window<"u"?window:{});var bf="@firebase/firestore",Sf="4.9.2";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var Ur="12.3.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qn=new on("@firebase/firestore");function pr(){return qn.logLevel}function J(n,...e){if(qn.logLevel<=ge.DEBUG){let t=e.map(Sl);qn.debug(`Firestore (${Ur}): ${n}`,...t)}}function $t(n,...e){if(qn.logLevel<=ge.ERROR){let t=e.map(Sl);qn.error(`Firestore (${Ur}): ${n}`,...t)}}function vr(n,...e){if(qn.logLevel<=ge.WARN){let t=e.map(Sl);qn.warn(`Firestore (${Ur}): ${n}`,...t)}}function Sl(n){if(typeof n=="string")return n;try{/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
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
 */function ie(n,e,t){let r="Unexpected state";typeof e=="string"?r=e:t=e,gp(n,r,t)}function gp(n,e,t){let r=`FIRESTORE (${Ur}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{r+=" CONTEXT: "+JSON.stringify(t)}catch{r+=" CONTEXT: "+t}throw $t(r),new Error(r)}function Ie(n,e,t,r){let i="Unexpected state";typeof t=="string"?i=t:r=t,n||gp(e,i,r)}function le(n,e){return n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var M={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},W=class extends ut{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var ho=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},Uc=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(Qe.UNAUTHENTICATED)))}shutdown(){}},Bc=class{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable((()=>t(this.token.user)))}shutdown(){this.changeListener=null}},qc=class{constructor(e){this.t=e,this.currentUser=Qe.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){Ie(this.o===void 0,42304);let r=this.i,i=l=>this.i!==r?(r=this.i,t(l)):Promise.resolve(),s=new It;this.o=()=>{this.i++,this.currentUser=this.u(),s.resolve(),s=new It,e.enqueueRetryable((()=>i(this.currentUser)))};let a=()=>{let l=s;e.enqueueRetryable((async()=>{await l.promise,await i(this.currentUser)}))},c=l=>{J("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=l,this.o&&(this.auth.addAuthTokenListener(this.o),a())};this.t.onInit((l=>c(l))),setTimeout((()=>{if(!this.auth){let l=this.t.getImmediate({optional:!0});l?c(l):(J("FirebaseAuthCredentialsProvider","Auth not yet detected"),s.resolve(),s=new It)}}),0),a()}getToken(){let e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then((r=>this.i!==e?(J("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(Ie(typeof r.accessToken=="string",31837,{l:r}),new ho(r.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){let e=this.auth&&this.auth.getUid();return Ie(e===null||typeof e=="string",2055,{h:e}),new Qe(e)}},jc=class{constructor(e,t,r){this.P=e,this.T=t,this.I=r,this.type="FirstParty",this.user=Qe.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);let e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}},zc=class{constructor(e,t,r){this.P=e,this.T=t,this.I=r}getToken(){return Promise.resolve(new jc(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable((()=>t(Qe.FIRST_PARTY)))}shutdown(){}invalidateToken(){}},fo=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},Gc=class{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,gt(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){Ie(this.o===void 0,3512);let r=s=>{s.error!=null&&J("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${s.error.message}`);let a=s.token!==this.m;return this.m=s.token,J("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(s.token):Promise.resolve()};this.o=s=>{e.enqueueRetryable((()=>r(s)))};let i=s=>{J("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=s,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit((s=>i(s))),setTimeout((()=>{if(!this.appCheck){let s=this.V.getImmediate({optional:!0});s?i(s):J("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.p)return Promise.resolve(new fo(this.p));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((t=>t?(Ie(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new fo(t.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Dw(n){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let r=0;r<n;r++)t[r]=Math.floor(256*Math.random());return t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Mi=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),r="";for(;r.length<20;){let i=Dw(40);for(let s=0;s<i.length;++s)r.length<20&&i[s]<t&&(r+=e.charAt(i[s]%62))}return r}};function _e(n,e){return n<e?-1:n>e?1:0}function $c(n,e){let t=Math.min(n.length,e.length);for(let r=0;r<t;r++){let i=n.charAt(r),s=e.charAt(r);if(i!==s)return Vc(i)===Vc(s)?_e(i,s):Vc(i)?1:-1}return _e(n.length,e.length)}var Nw=55296,xw=57343;function Vc(n){let e=n.charCodeAt(0);return e>=Nw&&e<=xw}function Er(n,e,t){return n.length===e.length&&n.every(((r,i)=>t(r,e[i])))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Rf="__name__",po=class n{constructor(e,t,r){t===void 0?t=0:t>e.length&&ie(637,{offset:t,range:e.length}),r===void 0?r=e.length-t:r>e.length-t&&ie(1746,{length:r,range:e.length-t}),this.segments=e,this.offset=t,this.len=r}get length(){return this.len}isEqual(e){return n.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof n?e.forEach((r=>{t.push(r)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,r=this.limit();t<r;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let r=Math.min(e.length,t.length);for(let i=0;i<r;i++){let s=n.compareSegments(e.get(i),t.get(i));if(s!==0)return s}return _e(e.length,t.length)}static compareSegments(e,t){let r=n.isNumericId(e),i=n.isNumericId(t);return r&&!i?-1:!r&&i?1:r&&i?n.extractNumericId(e).compare(n.extractNumericId(t)):$c(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return jt.fromString(e.substring(4,e.length-2))}},Re=class n extends po{construct(e,t,r){return new n(e,t,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let r of e){if(r.indexOf("//")>=0)throw new W(M.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);t.push(...r.split("/").filter((i=>i.length>0)))}return new n(t)}static emptyPath(){return new n([])}},Ow=/^[_a-zA-Z][_a-zA-Z0-9]*$/,lt=class n extends po{construct(e,t,r){return new n(e,t,r)}static isValidIdentifier(e){return Ow.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),n.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Rf}static keyField(){return new n([Rf])}static fromServerFormat(e){let t=[],r="",i=0,s=()=>{if(r.length===0)throw new W(M.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(r),r=""},a=!1;for(;i<e.length;){let c=e[i];if(c==="\\"){if(i+1===e.length)throw new W(M.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let l=e[i+1];if(l!=="\\"&&l!=="."&&l!=="`")throw new W(M.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=l,i+=2}else c==="`"?(a=!a,i++):c!=="."||a?(r+=c,i++):(s(),i++)}if(s(),a)throw new W(M.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new n(t)}static emptyPath(){return new n([])}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var se=class n{constructor(e){this.path=e}static fromPath(e){return new n(Re.fromString(e))}static fromName(e){return new n(Re.fromString(e).popFirst(5))}static empty(){return new n(Re.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&Re.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return Re.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new n(new Re(e.slice()))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _p(n,e,t){if(!t)throw new W(M.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function Vw(n,e,t,r){if(e===!0&&r===!0)throw new W(M.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function Pf(n){if(!se.isDocumentKey(n))throw new W(M.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function Cf(n){if(se.isDocumentKey(n))throw new W(M.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function yp(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function Ko(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{let e=(function(r){return r.constructor?r.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":ie(12329,{type:typeof n})}function St(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new W(M.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=Ko(n);throw new W(M.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}/**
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
 */function je(n,e){let t={typeString:n};return e&&(t.value=e),t}function Xi(n,e){if(!yp(n))throw new W(M.INVALID_ARGUMENT,"JSON must be an object");let t;for(let r in e)if(e[r]){let i=e[r].typeString,s="value"in e[r]?{value:e[r].value}:void 0;if(!(r in n)){t=`JSON missing required field: '${r}'`;break}let a=n[r];if(i&&typeof a!==i){t=`JSON field '${r}' must be a ${i}.`;break}if(s!==void 0&&a!==s.value){t=`Expected '${r}' field to equal '${s.value}'`;break}}if(t)throw new W(M.INVALID_ARGUMENT,t);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var kf=-62135596800,Df=1e6,Pe=class n{static now(){return n.fromMillis(Date.now())}static fromDate(e){return n.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),r=Math.floor((e-1e3*t)*Df);return new n(t,r)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new W(M.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new W(M.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<kf)throw new W(M.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new W(M.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Df}_compareTo(e){return this.seconds===e.seconds?_e(this.nanoseconds,e.nanoseconds):_e(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:n._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Xi(e,n._jsonSchema))return new n(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-kf;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};Pe._jsonSchemaVersion="firestore/timestamp/1.0",Pe._jsonSchema={type:je("string",Pe._jsonSchemaVersion),seconds:je("number"),nanoseconds:je("number")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ue=class n{static fromTimestamp(e){return new n(e)}static min(){return new n(new Pe(0,0))}static max(){return new n(new Pe(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};/**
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
 */var Fi=-1,Kc=class{constructor(e,t,r,i){this.indexId=e,this.collectionGroup=t,this.fields=r,this.indexState=i}};Kc.UNKNOWN_ID=-1;function Lw(n,e){let t=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,i=ue.fromTimestamp(r===1e9?new Pe(t+1,0):new Pe(t,r));return new jn(i,se.empty(),e)}function Mw(n){return new jn(n.readTime,n.key,Fi)}var jn=class n{constructor(e,t,r){this.readTime=e,this.documentKey=t,this.largestBatchId=r}static min(){return new n(ue.min(),se.empty(),Fi)}static max(){return new n(ue.max(),se.empty(),Fi)}};function Fw(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=se.comparator(n.documentKey,e.documentKey),t!==0?t:_e(n.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Uw="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",Wc=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Br(n){if(n.code!==M.FAILED_PRECONDITION||n.message!==Uw)throw n;J("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var q=class n{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)}),(t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)}))}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&ie(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new n(((r,i)=>{this.nextCallback=s=>{this.wrapSuccess(e,s).next(r,i)},this.catchCallback=s=>{this.wrapFailure(t,s).next(r,i)}}))}toPromise(){return new Promise(((e,t)=>{this.next(e,t)}))}wrapUserFunction(e){try{let t=e();return t instanceof n?t:n.resolve(t)}catch(t){return n.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction((()=>e(t))):n.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction((()=>e(t))):n.reject(t)}static resolve(e){return new n(((t,r)=>{t(e)}))}static reject(e){return new n(((t,r)=>{r(e)}))}static waitFor(e){return new n(((t,r)=>{let i=0,s=0,a=!1;e.forEach((c=>{++i,c.next((()=>{++s,a&&s===i&&t()}),(l=>r(l)))})),a=!0,s===i&&t()}))}static or(e){let t=n.resolve(!1);for(let r of e)t=t.next((i=>i?n.resolve(i):r()));return t}static forEach(e,t){let r=[];return e.forEach(((i,s)=>{r.push(t.call(this,i,s))})),this.waitFor(r)}static mapArray(e,t){return new n(((r,i)=>{let s=e.length,a=new Array(s),c=0;for(let l=0;l<s;l++){let h=l;t(e[h]).next((g=>{a[h]=g,++c,c===s&&r(a)}),(g=>i(g)))}}))}static doWhile(e,t){return new n(((r,i)=>{let s=()=>{e()===!0?t().next((()=>{s()}),i):r()};s()}))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Bw(n){let e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function qr(n){return n.name==="IndexedDbTransactionError"}/**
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
 */var Tr=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=r=>this.ae(r),this.ue=r=>t.writeSequenceNumber(r))}ae(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.ue&&this.ue(e),e}};Tr.ce=-1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Rl=-1;function Zi(n){return n==null}function Ui(n){return n===0&&1/n==-1/0}function qw(n){return typeof n=="number"&&Number.isInteger(n)&&!Ui(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wp="";function jw(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=Nf(e)),e=zw(n.get(t),e);return Nf(e)}function zw(n,e){let t=e,r=n.length;for(let i=0;i<r;i++){let s=n.charAt(i);switch(s){case"\0":t+="";break;case wp:t+="";break;default:t+=s}}return t}function Nf(n){return n+wp+""}/**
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
 */var Gw="remoteDocuments",Ip="owner";var vp="mutationQueues";var Ep="mutations";/**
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
 */var Tp="documentMutations",$w="remoteDocumentsV14";var Ap="remoteDocumentGlobal";var bp="targets";var Sp="targetDocuments";var Rp="targetGlobal",Pp="collectionParents";var Cp="clientMetadata";var kp="bundles";var Dp="namedQueries";var Kw="indexConfiguration";var Ww="indexState";var Hw="indexEntries";var Np="documentOverlays";var Qw="globals";var Jw=[vp,Ep,Tp,Gw,bp,Ip,Rp,Sp,Cp,Ap,Pp,kp,Dp],d0=[...Jw,Np],Yw=[vp,Ep,Tp,$w,bp,Ip,Rp,Sp,Cp,Ap,Pp,kp,Dp,Np],Xw=Yw,Zw=[...Xw,Kw,Ww,Hw];var f0=[...Zw,Qw];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */function xf(n){let e=0;for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function wn(n,e){for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function xp(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ve=class n{constructor(e,t){this.comparator=e,this.root=t||Ot.EMPTY}insert(e,t){return new n(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,Ot.BLACK,null,null))}remove(e){return new n(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Ot.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let r=this.comparator(e,t.key);if(r===0)return t.value;r<0?t=t.left:r>0&&(t=t.right)}return null}indexOf(e){let t=0,r=this.root;for(;!r.isEmpty();){let i=this.comparator(e,r.key);if(i===0)return t+r.left.size;i<0?r=r.left:(t+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((t,r)=>(e(t,r),!1)))}toString(){let e=[];return this.inorderTraversal(((t,r)=>(e.push(`${t}:${r}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new yr(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new yr(this.root,e,this.comparator,!1)}getReverseIterator(){return new yr(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new yr(this.root,e,this.comparator,!0)}},yr=class{constructor(e,t,r,i){this.isReverse=i,this.nodeStack=[];let s=1;for(;!e.isEmpty();)if(s=t?r(e.key,t):1,t&&i&&(s*=-1),s<0)e=this.isReverse?e.left:e.right;else{if(s===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},Ot=class n{constructor(e,t,r,i,s){this.key=e,this.value=t,this.color=r??n.RED,this.left=i??n.EMPTY,this.right=s??n.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,r,i,s){return new n(e??this.key,t??this.value,r??this.color,i??this.left,s??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,r){let i=this,s=r(e,i.key);return i=s<0?i.copy(null,null,null,i.left.insert(e,t,r),null):s===0?i.copy(null,t,null,null,null):i.copy(null,null,null,null,i.right.insert(e,t,r)),i.fixUp()}removeMin(){if(this.left.isEmpty())return n.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let r,i=this;if(t(e,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(e,t),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),t(e,i.key)===0){if(i.right.isEmpty())return n.EMPTY;r=i.right.min(),i=i.copy(r.key,r.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(e,t))}return i.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,n.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,n.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw ie(43730,{key:this.key,value:this.value});if(this.right.isRed())throw ie(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw ie(27949);return e+(this.isRed()?0:1)}};Ot.EMPTY=null,Ot.RED=!0,Ot.BLACK=!1;Ot.EMPTY=new class{constructor(){this.size=0}get key(){throw ie(57766)}get value(){throw ie(16141)}get color(){throw ie(16727)}get left(){throw ie(29726)}get right(){throw ie(36894)}copy(e,t,r,i,s){return this}insert(e,t,r){return new Ot(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Je=class n{constructor(e){this.comparator=e,this.data=new Ve(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((t,r)=>(e(t),!1)))}forEachInRange(e,t){let r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){let i=r.getNext();if(this.comparator(i.key,e[1])>=0)return;t(i.key)}}forEachWhile(e,t){let r;for(r=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new mo(this.data.getIterator())}getIteratorFrom(e){return new mo(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach((r=>{t=t.add(r)})),t}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.data.getIterator(),r=e.data.getIterator();for(;t.hasNext();){let i=t.getNext().key,s=r.getNext().key;if(this.comparator(i,s)!==0)return!1}return!0}toArray(){let e=[];return this.forEach((t=>{e.push(t)})),e}toString(){let e=[];return this.forEach((t=>e.push(t))),"SortedSet("+e.toString()+")"}copy(e){let t=new n(this.comparator);return t.data=e,t}},mo=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wt=class n{constructor(e){this.fields=e,e.sort(lt.comparator)}static empty(){return new n([])}unionWith(e){let t=new Je(lt.comparator);for(let r of this.fields)t=t.add(r);for(let r of e)t=t.add(r);return new n(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Er(this.fields,e.fields,((t,r)=>t.isEqual(r)))}};/**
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
 */var go=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var et=class n{constructor(e){this.binaryString=e}static fromBase64String(e){let t=(function(i){try{return atob(i)}catch(s){throw typeof DOMException<"u"&&s instanceof DOMException?new go("Invalid base64 string: "+s):s}})(e);return new n(t)}static fromUint8Array(e){let t=(function(i){let s="";for(let a=0;a<i.length;++a)s+=String.fromCharCode(i[a]);return s})(e);return new n(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){let r=new Uint8Array(t.length);for(let i=0;i<t.length;i++)r[i]=t.charCodeAt(i);return r})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return _e(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};et.EMPTY_BYTE_STRING=new et("");var eI=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Kt(n){if(Ie(!!n,39018),typeof n=="string"){let e=0,t=eI.exec(n);if(Ie(!!t,46558,{timestamp:n}),t[1]){let i=t[1];i=(i+"000000000").substr(0,9),e=Number(i)}let r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:xe(n.seconds),nanos:xe(n.nanos)}}function xe(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function Wt(n){return typeof n=="string"?et.fromBase64String(n):et.fromUint8Array(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Op="server_timestamp",Vp="__type__",Lp="__previous_value__",Mp="__local_write_time__";function Pl(n){return(n?.mapValue?.fields||{})[Vp]?.stringValue===Op}function Wo(n){let e=n.mapValue.fields[Lp];return Pl(e)?Wo(e):e}function Bi(n){let e=Kt(n.mapValue.fields[Mp].timestampValue);return new Pe(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Hc=class{constructor(e,t,r,i,s,a,c,l,h,g){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=i,this.ssl=s,this.forceLongPolling=a,this.autoDetectLongPolling=c,this.longPollingOptions=l,this.useFetchStreams=h,this.isUsingEmulator=g}},_o="(default)",yo=class n{constructor(e,t){this.projectId=e,this.database=t||_o}static empty(){return new n("","")}get isDefaultDatabase(){return this.database===_o}isEqual(e){return e instanceof n&&e.projectId===this.projectId&&e.database===this.database}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Cl="__type__",Fp="__max__",so={mapValue:{fields:{__type__:{stringValue:Fp}}}},kl="__vector__",Ar="value";function gn(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?Pl(n)?4:Bp(n)?9007199254740991:Up(n)?10:11:ie(28295,{value:n})}function Lt(n,e){if(n===e)return!0;let t=gn(n);if(t!==gn(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return Bi(n).isEqual(Bi(e));case 3:return(function(i,s){if(typeof i.timestampValue=="string"&&typeof s.timestampValue=="string"&&i.timestampValue.length===s.timestampValue.length)return i.timestampValue===s.timestampValue;let a=Kt(i.timestampValue),c=Kt(s.timestampValue);return a.seconds===c.seconds&&a.nanos===c.nanos})(n,e);case 5:return n.stringValue===e.stringValue;case 6:return(function(i,s){return Wt(i.bytesValue).isEqual(Wt(s.bytesValue))})(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return(function(i,s){return xe(i.geoPointValue.latitude)===xe(s.geoPointValue.latitude)&&xe(i.geoPointValue.longitude)===xe(s.geoPointValue.longitude)})(n,e);case 2:return(function(i,s){if("integerValue"in i&&"integerValue"in s)return xe(i.integerValue)===xe(s.integerValue);if("doubleValue"in i&&"doubleValue"in s){let a=xe(i.doubleValue),c=xe(s.doubleValue);return a===c?Ui(a)===Ui(c):isNaN(a)&&isNaN(c)}return!1})(n,e);case 9:return Er(n.arrayValue.values||[],e.arrayValue.values||[],Lt);case 10:case 11:return(function(i,s){let a=i.mapValue.fields||{},c=s.mapValue.fields||{};if(xf(a)!==xf(c))return!1;for(let l in a)if(a.hasOwnProperty(l)&&(c[l]===void 0||!Lt(a[l],c[l])))return!1;return!0})(n,e);default:return ie(52216,{left:n})}}function qi(n,e){return(n.values||[]).find((t=>Lt(t,e)))!==void 0}function br(n,e){if(n===e)return 0;let t=gn(n),r=gn(e);if(t!==r)return _e(t,r);switch(t){case 0:case 9007199254740991:return 0;case 1:return _e(n.booleanValue,e.booleanValue);case 2:return(function(s,a){let c=xe(s.integerValue||s.doubleValue),l=xe(a.integerValue||a.doubleValue);return c<l?-1:c>l?1:c===l?0:isNaN(c)?isNaN(l)?0:-1:1})(n,e);case 3:return Of(n.timestampValue,e.timestampValue);case 4:return Of(Bi(n),Bi(e));case 5:return $c(n.stringValue,e.stringValue);case 6:return(function(s,a){let c=Wt(s),l=Wt(a);return c.compareTo(l)})(n.bytesValue,e.bytesValue);case 7:return(function(s,a){let c=s.split("/"),l=a.split("/");for(let h=0;h<c.length&&h<l.length;h++){let g=_e(c[h],l[h]);if(g!==0)return g}return _e(c.length,l.length)})(n.referenceValue,e.referenceValue);case 8:return(function(s,a){let c=_e(xe(s.latitude),xe(a.latitude));return c!==0?c:_e(xe(s.longitude),xe(a.longitude))})(n.geoPointValue,e.geoPointValue);case 9:return Vf(n.arrayValue,e.arrayValue);case 10:return(function(s,a){let c=s.fields||{},l=a.fields||{},h=c[Ar]?.arrayValue,g=l[Ar]?.arrayValue,v=_e(h?.values?.length||0,g?.values?.length||0);return v!==0?v:Vf(h,g)})(n.mapValue,e.mapValue);case 11:return(function(s,a){if(s===so.mapValue&&a===so.mapValue)return 0;if(s===so.mapValue)return 1;if(a===so.mapValue)return-1;let c=s.fields||{},l=Object.keys(c),h=a.fields||{},g=Object.keys(h);l.sort(),g.sort();for(let v=0;v<l.length&&v<g.length;++v){let A=$c(l[v],g[v]);if(A!==0)return A;let b=br(c[l[v]],h[g[v]]);if(b!==0)return b}return _e(l.length,g.length)})(n.mapValue,e.mapValue);default:throw ie(23264,{he:t})}}function Of(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return _e(n,e);let t=Kt(n),r=Kt(e),i=_e(t.seconds,r.seconds);return i!==0?i:_e(t.nanos,r.nanos)}function Vf(n,e){let t=n.values||[],r=e.values||[];for(let i=0;i<t.length&&i<r.length;++i){let s=br(t[i],r[i]);if(s)return s}return _e(t.length,r.length)}function Sr(n){return Qc(n)}function Qc(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(t){let r=Kt(t);return`time(${r.seconds},${r.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(t){return Wt(t).toBase64()})(n.bytesValue):"referenceValue"in n?(function(t){return se.fromName(t).toString()})(n.referenceValue):"geoPointValue"in n?(function(t){return`geo(${t.latitude},${t.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(t){let r="[",i=!0;for(let s of t.values||[])i?i=!1:r+=",",r+=Qc(s);return r+"]"})(n.arrayValue):"mapValue"in n?(function(t){let r=Object.keys(t.fields||{}).sort(),i="{",s=!0;for(let a of r)s?s=!1:i+=",",i+=`${a}:${Qc(t.fields[a])}`;return i+"}"})(n.mapValue):ie(61005,{value:n})}function co(n){switch(gn(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:let e=Wo(n);return e?16+co(e):16;case 5:return 2*n.stringValue.length;case 6:return Wt(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return(function(r){return(r.values||[]).reduce(((i,s)=>i+co(s)),0)})(n.arrayValue);case 10:case 11:return(function(r){let i=0;return wn(r.fields,((s,a)=>{i+=s.length+co(a)})),i})(n.mapValue);default:throw ie(13486,{value:n})}}function Lf(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function Jc(n){return!!n&&"integerValue"in n}function Dl(n){return!!n&&"arrayValue"in n}function Mf(n){return!!n&&"nullValue"in n}function Ff(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function uo(n){return!!n&&"mapValue"in n}function Up(n){return(n?.mapValue?.fields||{})[Cl]?.stringValue===kl}function Ni(n){if(n.geoPointValue)return{geoPointValue:{...n.geoPointValue}};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:{...n.timestampValue}};if(n.mapValue){let e={mapValue:{fields:{}}};return wn(n.mapValue.fields,((t,r)=>e.mapValue.fields[t]=Ni(r))),e}if(n.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=Ni(n.arrayValue.values[t]);return e}return{...n}}function Bp(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===Fp}var m0={mapValue:{fields:{[Cl]:{stringValue:kl},[Ar]:{arrayValue:{}}}}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ot=class n{constructor(e){this.value=e}static empty(){return new n({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let r=0;r<e.length-1;++r)if(t=(t.mapValue.fields||{})[e.get(r)],!uo(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=Ni(t)}setAll(e){let t=lt.emptyPath(),r={},i=[];e.forEach(((a,c)=>{if(!t.isImmediateParentOf(c)){let l=this.getFieldsMap(t);this.applyChanges(l,r,i),r={},i=[],t=c.popLast()}a?r[c.lastSegment()]=Ni(a):i.push(c.lastSegment())}));let s=this.getFieldsMap(t);this.applyChanges(s,r,i)}delete(e){let t=this.field(e.popLast());uo(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return Lt(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let r=0;r<e.length;++r){let i=t.mapValue.fields[e.get(r)];uo(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},t.mapValue.fields[e.get(r)]=i),t=i}return t.mapValue.fields}applyChanges(e,t,r){wn(t,((i,s)=>e[i]=s));for(let i of r)delete e[i]}clone(){return new n(Ni(this.value))}};function qp(n){let e=[];return wn(n.fields,((t,r)=>{let i=new lt([t]);if(uo(r)){let s=qp(r.mapValue).fields;if(s.length===0)e.push(i);else for(let a of s)e.push(i.child(a))}else e.push(i)})),new wt(e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var Rr=class{constructor(e,t){this.position=e,this.inclusive=t}};function Uf(n,e,t){let r=0;for(let i=0;i<n.position.length;i++){let s=e[i],a=n.position[i];if(s.field.isKeyField()?r=se.comparator(se.fromName(a.referenceValue),t.key):r=br(a,t.data.field(s.field)),s.dir==="desc"&&(r*=-1),r!==0)break}return r}function Bf(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!Lt(n.position[t],e.position[t]))return!1;return!0}/**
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
 */var Pr=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function tI(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}/**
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
 */var wo=class{},qe=class n extends wo{constructor(e,t,r){super(),this.field=e,this.op=t,this.value=r}static create(e,t,r){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,r):new Xc(e,t,r):t==="array-contains"?new tu(e,r):t==="in"?new nu(e,r):t==="not-in"?new ru(e,r):t==="array-contains-any"?new iu(e,r):new n(e,t,r)}static createKeyFieldInFilter(e,t,r){return t==="in"?new Zc(e,r):new eu(e,r)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(br(t,this.value)):t!==null&&gn(this.value)===gn(t)&&this.matchesComparison(br(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return ie(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},Rt=class n extends wo{constructor(e,t){super(),this.filters=e,this.op=t,this.Pe=null}static create(e,t){return new n(e,t)}matches(e){return jp(this)?this.filters.find((t=>!t.matches(e)))===void 0:this.filters.find((t=>t.matches(e)))!==void 0}getFlattenedFilters(){return this.Pe!==null||(this.Pe=this.filters.reduce(((e,t)=>e.concat(t.getFlattenedFilters())),[])),this.Pe}getFilters(){return Object.assign([],this.filters)}};function jp(n){return n.op==="and"}function zp(n){return nI(n)&&jp(n)}function nI(n){for(let e of n.filters)if(e instanceof Rt)return!1;return!0}function Yc(n){if(n instanceof qe)return n.field.canonicalString()+n.op.toString()+Sr(n.value);if(zp(n))return n.filters.map((e=>Yc(e))).join(",");{let e=n.filters.map((t=>Yc(t))).join(",");return`${n.op}(${e})`}}function Gp(n,e){return n instanceof qe?(function(r,i){return i instanceof qe&&r.op===i.op&&r.field.isEqual(i.field)&&Lt(r.value,i.value)})(n,e):n instanceof Rt?(function(r,i){return i instanceof Rt&&r.op===i.op&&r.filters.length===i.filters.length?r.filters.reduce(((s,a,c)=>s&&Gp(a,i.filters[c])),!0):!1})(n,e):void ie(19439)}function $p(n){return n instanceof qe?(function(t){return`${t.field.canonicalString()} ${t.op} ${Sr(t.value)}`})(n):n instanceof Rt?(function(t){return t.op.toString()+" {"+t.getFilters().map($p).join(" ,")+"}"})(n):"Filter"}var Xc=class extends qe{constructor(e,t,r){super(e,t,r),this.key=se.fromName(r.referenceValue)}matches(e){let t=se.comparator(e.key,this.key);return this.matchesComparison(t)}},Zc=class extends qe{constructor(e,t){super(e,"in",t),this.keys=Kp("in",t)}matches(e){return this.keys.some((t=>t.isEqual(e.key)))}},eu=class extends qe{constructor(e,t){super(e,"not-in",t),this.keys=Kp("not-in",t)}matches(e){return!this.keys.some((t=>t.isEqual(e.key)))}};function Kp(n,e){return(e.arrayValue?.values||[]).map((t=>se.fromName(t.referenceValue)))}var tu=class extends qe{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return Dl(t)&&qi(t.arrayValue,this.value)}},nu=class extends qe{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&qi(this.value.arrayValue,t)}},ru=class extends qe{constructor(e,t){super(e,"not-in",t)}matches(e){if(qi(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!qi(this.value.arrayValue,t)}},iu=class extends qe{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!Dl(t)||!t.arrayValue.values)&&t.arrayValue.values.some((r=>qi(this.value.arrayValue,r)))}};/**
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
 */var su=class{constructor(e,t=null,r=[],i=[],s=null,a=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=i,this.limit=s,this.startAt=a,this.endAt=c,this.Te=null}};function qf(n,e=null,t=[],r=[],i=null,s=null,a=null){return new su(n,e,t,r,i,s,a)}function Nl(n){let e=le(n);if(e.Te===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map((r=>Yc(r))).join(","),t+="|ob:",t+=e.orderBy.map((r=>(function(s){return s.field.canonicalString()+s.dir})(r))).join(","),Zi(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map((r=>Sr(r))).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map((r=>Sr(r))).join(",")),e.Te=t}return e.Te}function xl(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!tI(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!Gp(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!Bf(n.startAt,e.startAt)&&Bf(n.endAt,e.endAt)}function ou(n){return se.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zn=class{constructor(e,t=null,r=[],i=[],s=null,a="F",c=null,l=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=i,this.limit=s,this.limitType=a,this.startAt=c,this.endAt=l,this.Ie=null,this.Ee=null,this.de=null,this.startAt,this.endAt}};function rI(n,e,t,r,i,s,a,c){return new zn(n,e,t,r,i,s,a,c)}function Ho(n){return new zn(n)}function jf(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function Wp(n){return n.collectionGroup!==null}function xi(n){let e=le(n);if(e.Ie===null){e.Ie=[];let t=new Set;for(let s of e.explicitOrderBy)e.Ie.push(s),t.add(s.field.canonicalString());let r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let c=new Je(lt.comparator);return a.filters.forEach((l=>{l.getFlattenedFilters().forEach((h=>{h.isInequality()&&(c=c.add(h.field))}))})),c})(e).forEach((s=>{t.has(s.canonicalString())||s.isKeyField()||e.Ie.push(new Pr(s,r))})),t.has(lt.keyField().canonicalString())||e.Ie.push(new Pr(lt.keyField(),r))}return e.Ie}function Vt(n){let e=le(n);return e.Ee||(e.Ee=iI(e,xi(n))),e.Ee}function iI(n,e){if(n.limitType==="F")return qf(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map((i=>{let s=i.dir==="desc"?"asc":"desc";return new Pr(i.field,s)}));let t=n.endAt?new Rr(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new Rr(n.startAt.position,n.startAt.inclusive):null;return qf(n.path,n.collectionGroup,e,n.filters,n.limit,t,r)}}function au(n,e){let t=n.filters.concat([e]);return new zn(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function cu(n,e,t){return new zn(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function Qo(n,e){return xl(Vt(n),Vt(e))&&n.limitType===e.limitType}function Hp(n){return`${Nl(Vt(n))}|lt:${n.limitType}`}function mr(n){return`Query(target=${(function(t){let r=t.path.canonicalString();return t.collectionGroup!==null&&(r+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(r+=`, filters: [${t.filters.map((i=>$p(i))).join(", ")}]`),Zi(t.limit)||(r+=", limit: "+t.limit),t.orderBy.length>0&&(r+=`, orderBy: [${t.orderBy.map((i=>(function(a){return`${a.field.canonicalString()} (${a.dir})`})(i))).join(", ")}]`),t.startAt&&(r+=", startAt: ",r+=t.startAt.inclusive?"b:":"a:",r+=t.startAt.position.map((i=>Sr(i))).join(",")),t.endAt&&(r+=", endAt: ",r+=t.endAt.inclusive?"a:":"b:",r+=t.endAt.position.map((i=>Sr(i))).join(",")),`Target(${r})`})(Vt(n))}; limitType=${n.limitType})`}function Jo(n,e){return e.isFoundDocument()&&(function(r,i){let s=i.key.path;return r.collectionGroup!==null?i.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(s):se.isDocumentKey(r.path)?r.path.isEqual(s):r.path.isImmediateParentOf(s)})(n,e)&&(function(r,i){for(let s of xi(r))if(!s.field.isKeyField()&&i.data.field(s.field)===null)return!1;return!0})(n,e)&&(function(r,i){for(let s of r.filters)if(!s.matches(i))return!1;return!0})(n,e)&&(function(r,i){return!(r.startAt&&!(function(a,c,l){let h=Uf(a,c,l);return a.inclusive?h<=0:h<0})(r.startAt,xi(r),i)||r.endAt&&!(function(a,c,l){let h=Uf(a,c,l);return a.inclusive?h>=0:h>0})(r.endAt,xi(r),i))})(n,e)}function sI(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function Qp(n){return(e,t)=>{let r=!1;for(let i of xi(n)){let s=oI(i,e,t);if(s!==0)return s;r=r||i.field.isKeyField()}return 0}}function oI(n,e,t){let r=n.field.isKeyField()?se.comparator(e.key,t.key):(function(s,a,c){let l=a.data.field(s),h=c.data.field(s);return l!==null&&h!==null?br(l,h):ie(42886)})(n.field,e,t);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return ie(19790,{direction:n.dir})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ht=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r!==void 0){for(let[i,s]of r)if(this.equalsFn(i,e))return s}}has(e){return this.get(e)!==void 0}set(e,t){let r=this.mapKeyFn(e),i=this.inner[r];if(i===void 0)return this.inner[r]=[[e,t]],void this.innerSize++;for(let s=0;s<i.length;s++)if(this.equalsFn(i[s][0],e))return void(i[s]=[e,t]);i.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r===void 0)return!1;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return r.length===1?delete this.inner[t]:r.splice(i,1),this.innerSize--,!0;return!1}forEach(e){wn(this.inner,((t,r)=>{for(let[i,s]of r)e(i,s)}))}isEmpty(){return xp(this.inner)}size(){return this.innerSize}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var aI=new Ve(se.comparator);function Qt(){return aI}var Jp=new Ve(se.comparator);function ki(...n){let e=Jp;for(let t of n)e=e.insert(t.key,t);return e}function Yp(n){let e=Jp;return n.forEach(((t,r)=>e=e.insert(t,r.overlayedDocument))),e}function Fn(){return Oi()}function Xp(){return Oi()}function Oi(){return new Ht((n=>n.toString()),((n,e)=>n.isEqual(e)))}var cI=new Ve(se.comparator),uI=new Je(se.comparator);function ye(...n){let e=uI;for(let t of n)e=e.add(t);return e}var lI=new Je(_e);function hI(){return lI}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ol(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Ui(e)?"-0":e}}function Zp(n){return{integerValue:""+n}}function dI(n,e){return qw(e)?Zp(e):Ol(n,e)}/**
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
 */var Cr=class{constructor(){this._=void 0}};function fI(n,e,t){return n instanceof Gn?(function(i,s){let a={fields:{[Vp]:{stringValue:Op},[Mp]:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return s&&Pl(s)&&(s=Wo(s)),s&&(a.fields[Lp]=s),{mapValue:a}})(t,e):n instanceof $n?tm(n,e):n instanceof Kn?nm(n,e):(function(i,s){let a=em(i,s),c=zf(a)+zf(i.Ae);return Jc(a)&&Jc(i.Ae)?Zp(c):Ol(i.serializer,c)})(n,e)}function pI(n,e,t){return n instanceof $n?tm(n,e):n instanceof Kn?nm(n,e):t}function em(n,e){return n instanceof kr?(function(r){return Jc(r)||(function(s){return!!s&&"doubleValue"in s})(r)})(e)?e:{integerValue:0}:null}var Gn=class extends Cr{},$n=class extends Cr{constructor(e){super(),this.elements=e}};function tm(n,e){let t=rm(e);for(let r of n.elements)t.some((i=>Lt(i,r)))||t.push(r);return{arrayValue:{values:t}}}var Kn=class extends Cr{constructor(e){super(),this.elements=e}};function nm(n,e){let t=rm(e);for(let r of n.elements)t=t.filter((i=>!Lt(i,r)));return{arrayValue:{values:t}}}var kr=class extends Cr{constructor(e,t){super(),this.serializer=e,this.Ae=t}};function zf(n){return xe(n.integerValue||n.doubleValue)}function rm(n){return Dl(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var uu=class{constructor(e,t){this.field=e,this.transform=t}};function mI(n,e){return n.field.isEqual(e.field)&&(function(r,i){return r instanceof $n&&i instanceof $n||r instanceof Kn&&i instanceof Kn?Er(r.elements,i.elements,Lt):r instanceof kr&&i instanceof kr?Lt(r.Ae,i.Ae):r instanceof Gn&&i instanceof Gn})(n.transform,e.transform)}var lu=class{constructor(e,t){this.version=e,this.transformResults=t}},yt=class n{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new n}static exists(e){return new n(void 0,e)}static updateTime(e){return new n(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function lo(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}var Dr=class{};function im(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new ji(n.key,yt.none()):new Wn(n.key,n.data,yt.none());{let t=n.data,r=ot.empty(),i=new Je(lt.comparator);for(let s of e.fields)if(!i.has(s)){let a=t.field(s);a===null&&s.length>1&&(s=s.popLast(),a=t.field(s)),a===null?r.delete(s):r.set(s,a),i=i.add(s)}return new Mt(n.key,r,new wt(i.toArray()),yt.none())}}function gI(n,e,t){n instanceof Wn?(function(i,s,a){let c=i.value.clone(),l=$f(i.fieldTransforms,s,a.transformResults);c.setAll(l),s.convertToFoundDocument(a.version,c).setHasCommittedMutations()})(n,e,t):n instanceof Mt?(function(i,s,a){if(!lo(i.precondition,s))return void s.convertToUnknownDocument(a.version);let c=$f(i.fieldTransforms,s,a.transformResults),l=s.data;l.setAll(sm(i)),l.setAll(c),s.convertToFoundDocument(a.version,l).setHasCommittedMutations()})(n,e,t):(function(i,s,a){s.convertToNoDocument(a.version).setHasCommittedMutations()})(0,e,t)}function Vi(n,e,t,r){return n instanceof Wn?(function(s,a,c,l){if(!lo(s.precondition,a))return c;let h=s.value.clone(),g=Kf(s.fieldTransforms,l,a);return h.setAll(g),a.convertToFoundDocument(a.version,h).setHasLocalMutations(),null})(n,e,t,r):n instanceof Mt?(function(s,a,c,l){if(!lo(s.precondition,a))return c;let h=Kf(s.fieldTransforms,l,a),g=a.data;return g.setAll(sm(s)),g.setAll(h),a.convertToFoundDocument(a.version,g).setHasLocalMutations(),c===null?null:c.unionWith(s.fieldMask.fields).unionWith(s.fieldTransforms.map((v=>v.field)))})(n,e,t,r):(function(s,a,c){return lo(s.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):c})(n,e,t)}function _I(n,e){let t=null;for(let r of n.fieldTransforms){let i=e.data.field(r.field),s=em(r.transform,i||null);s!=null&&(t===null&&(t=ot.empty()),t.set(r.field,s))}return t||null}function Gf(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!(function(r,i){return r===void 0&&i===void 0||!(!r||!i)&&Er(r,i,((s,a)=>mI(s,a)))})(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}var Wn=class extends Dr{constructor(e,t,r,i=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}},Mt=class extends Dr{constructor(e,t,r,i,s=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=i,this.fieldTransforms=s,this.type=1}getFieldMask(){return this.fieldMask}};function sm(n){let e=new Map;return n.fieldMask.fields.forEach((t=>{if(!t.isEmpty()){let r=n.data.field(t);e.set(t,r)}})),e}function $f(n,e,t){let r=new Map;Ie(n.length===t.length,32656,{Re:t.length,Ve:n.length});for(let i=0;i<t.length;i++){let s=n[i],a=s.transform,c=e.data.field(s.field);r.set(s.field,pI(a,c,t[i]))}return r}function Kf(n,e,t){let r=new Map;for(let i of n){let s=i.transform,a=t.data.field(i.field);r.set(i.field,fI(s,a,e))}return r}var ji=class extends Dr{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},Io=class extends Dr{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var hu=class{constructor(e,t,r,i){this.batchId=e,this.localWriteTime=t,this.baseMutations=r,this.mutations=i}applyToRemoteDocument(e,t){let r=t.mutationResults;for(let i=0;i<this.mutations.length;i++){let s=this.mutations[i];s.key.isEqual(e.key)&&gI(s,e,r[i])}}applyToLocalView(e,t){for(let r of this.baseMutations)r.key.isEqual(e.key)&&(t=Vi(r,e,t,this.localWriteTime));for(let r of this.mutations)r.key.isEqual(e.key)&&(t=Vi(r,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let r=Xp();return this.mutations.forEach((i=>{let s=e.get(i.key),a=s.overlayedDocument,c=this.applyToLocalView(a,s.mutatedFields);c=t.has(i.key)?null:c;let l=im(a,c);l!==null&&r.set(i.key,l),a.isValidDocument()||a.convertToNoDocument(ue.min())})),r}keys(){return this.mutations.reduce(((e,t)=>e.add(t.key)),ye())}isEqual(e){return this.batchId===e.batchId&&Er(this.mutations,e.mutations,((t,r)=>Gf(t,r)))&&Er(this.baseMutations,e.baseMutations,((t,r)=>Gf(t,r)))}},du=class n{constructor(e,t,r,i){this.batch=e,this.commitVersion=t,this.mutationResults=r,this.docVersions=i}static from(e,t,r){Ie(e.mutations.length===r.length,58842,{me:e.mutations.length,fe:r.length});let i=(function(){return cI})(),s=e.mutations;for(let a=0;a<s.length;a++)i=i.insert(s[a].key,r[a].version);return new n(e,t,r,i)}};/**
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
 */var fu=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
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
 */var pu=class{constructor(e,t){this.count=e,this.unchangedNames=t}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ue,we;function om(n){switch(n){case M.OK:return ie(64938);case M.CANCELLED:case M.UNKNOWN:case M.DEADLINE_EXCEEDED:case M.RESOURCE_EXHAUSTED:case M.INTERNAL:case M.UNAVAILABLE:case M.UNAUTHENTICATED:return!1;case M.INVALID_ARGUMENT:case M.NOT_FOUND:case M.ALREADY_EXISTS:case M.PERMISSION_DENIED:case M.FAILED_PRECONDITION:case M.ABORTED:case M.OUT_OF_RANGE:case M.UNIMPLEMENTED:case M.DATA_LOSS:return!0;default:return ie(15467,{code:n})}}function am(n){if(n===void 0)return $t("GRPC error has no .code"),M.UNKNOWN;switch(n){case Ue.OK:return M.OK;case Ue.CANCELLED:return M.CANCELLED;case Ue.UNKNOWN:return M.UNKNOWN;case Ue.DEADLINE_EXCEEDED:return M.DEADLINE_EXCEEDED;case Ue.RESOURCE_EXHAUSTED:return M.RESOURCE_EXHAUSTED;case Ue.INTERNAL:return M.INTERNAL;case Ue.UNAVAILABLE:return M.UNAVAILABLE;case Ue.UNAUTHENTICATED:return M.UNAUTHENTICATED;case Ue.INVALID_ARGUMENT:return M.INVALID_ARGUMENT;case Ue.NOT_FOUND:return M.NOT_FOUND;case Ue.ALREADY_EXISTS:return M.ALREADY_EXISTS;case Ue.PERMISSION_DENIED:return M.PERMISSION_DENIED;case Ue.FAILED_PRECONDITION:return M.FAILED_PRECONDITION;case Ue.ABORTED:return M.ABORTED;case Ue.OUT_OF_RANGE:return M.OUT_OF_RANGE;case Ue.UNIMPLEMENTED:return M.UNIMPLEMENTED;case Ue.DATA_LOSS:return M.DATA_LOSS;default:return ie(39323,{code:n})}}(we=Ue||(Ue={}))[we.OK=0]="OK",we[we.CANCELLED=1]="CANCELLED",we[we.UNKNOWN=2]="UNKNOWN",we[we.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",we[we.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",we[we.NOT_FOUND=5]="NOT_FOUND",we[we.ALREADY_EXISTS=6]="ALREADY_EXISTS",we[we.PERMISSION_DENIED=7]="PERMISSION_DENIED",we[we.UNAUTHENTICATED=16]="UNAUTHENTICATED",we[we.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",we[we.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",we[we.ABORTED=10]="ABORTED",we[we.OUT_OF_RANGE=11]="OUT_OF_RANGE",we[we.UNIMPLEMENTED=12]="UNIMPLEMENTED",we[we.INTERNAL=13]="INTERNAL",we[we.UNAVAILABLE=14]="UNAVAILABLE",we[we.DATA_LOSS=15]="DATA_LOSS";/**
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
 */var yI=null;/**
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
 */function wI(){return new TextEncoder}/**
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
 */var II=new jt([4294967295,4294967295],0);function Wf(n){let e=wI().encode(n),t=new Cc;return t.update(e),new Uint8Array(t.digest())}function Hf(n){let e=new DataView(n.buffer),t=e.getUint32(0,!0),r=e.getUint32(4,!0),i=e.getUint32(8,!0),s=e.getUint32(12,!0);return[new jt([t,r],0),new jt([i,s],0)]}var mu=class n{constructor(e,t,r){if(this.bitmap=e,this.padding=t,this.hashCount=r,t<0||t>=8)throw new Un(`Invalid padding: ${t}`);if(r<0)throw new Un(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new Un(`Invalid hash count: ${r}`);if(e.length===0&&t!==0)throw new Un(`Invalid padding when bitmap length is 0: ${t}`);this.ge=8*e.length-t,this.pe=jt.fromNumber(this.ge)}ye(e,t,r){let i=e.add(t.multiply(jt.fromNumber(r)));return i.compare(II)===1&&(i=new jt([i.getBits(0),i.getBits(1)],0)),i.modulo(this.pe).toNumber()}we(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.ge===0)return!1;let t=Wf(e),[r,i]=Hf(t);for(let s=0;s<this.hashCount;s++){let a=this.ye(r,i,s);if(!this.we(a))return!1}return!0}static create(e,t,r){let i=e%8==0?0:8-e%8,s=new Uint8Array(Math.ceil(e/8)),a=new n(s,i,t);return r.forEach((c=>a.insert(c))),a}insert(e){if(this.ge===0)return;let t=Wf(e),[r,i]=Hf(t);for(let s=0;s<this.hashCount;s++){let a=this.ye(r,i,s);this.Se(a)}}Se(e){let t=Math.floor(e/8),r=e%8;this.bitmap[t]|=1<<r}},Un=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vo=class n{constructor(e,t,r,i,s){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=r,this.documentUpdates=i,this.resolvedLimboDocuments=s}static createSynthesizedRemoteEventForCurrentChange(e,t,r){let i=new Map;return i.set(e,zi.createSynthesizedTargetChangeForCurrentChange(e,t,r)),new n(ue.min(),i,new Ve(_e),Qt(),ye())}},zi=class n{constructor(e,t,r,i,s){this.resumeToken=e,this.current=t,this.addedDocuments=r,this.modifiedDocuments=i,this.removedDocuments=s}static createSynthesizedTargetChangeForCurrentChange(e,t,r){return new n(r,t,ye(),ye(),ye())}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wr=class{constructor(e,t,r,i){this.be=e,this.removedTargetIds=t,this.key=r,this.De=i}},Eo=class{constructor(e,t){this.targetId=e,this.Ce=t}},To=class{constructor(e,t,r=et.EMPTY_BYTE_STRING,i=null){this.state=e,this.targetIds=t,this.resumeToken=r,this.cause=i}},Ao=class{constructor(){this.ve=0,this.Fe=Qf(),this.Me=et.EMPTY_BYTE_STRING,this.xe=!1,this.Oe=!0}get current(){return this.xe}get resumeToken(){return this.Me}get Ne(){return this.ve!==0}get Be(){return this.Oe}Le(e){e.approximateByteSize()>0&&(this.Oe=!0,this.Me=e)}ke(){let e=ye(),t=ye(),r=ye();return this.Fe.forEach(((i,s)=>{switch(s){case 0:e=e.add(i);break;case 2:t=t.add(i);break;case 1:r=r.add(i);break;default:ie(38017,{changeType:s})}})),new zi(this.Me,this.xe,e,t,r)}qe(){this.Oe=!1,this.Fe=Qf()}Qe(e,t){this.Oe=!0,this.Fe=this.Fe.insert(e,t)}$e(e){this.Oe=!0,this.Fe=this.Fe.remove(e)}Ue(){this.ve+=1}Ke(){this.ve-=1,Ie(this.ve>=0,3241,{ve:this.ve})}We(){this.Oe=!0,this.xe=!0}},gu=class{constructor(e){this.Ge=e,this.ze=new Map,this.je=Qt(),this.Je=oo(),this.He=oo(),this.Ye=new Ve(_e)}Ze(e){for(let t of e.be)e.De&&e.De.isFoundDocument()?this.Xe(t,e.De):this.et(t,e.key,e.De);for(let t of e.removedTargetIds)this.et(t,e.key,e.De)}tt(e){this.forEachTarget(e,(t=>{let r=this.nt(t);switch(e.state){case 0:this.rt(t)&&r.Le(e.resumeToken);break;case 1:r.Ke(),r.Ne||r.qe(),r.Le(e.resumeToken);break;case 2:r.Ke(),r.Ne||this.removeTarget(t);break;case 3:this.rt(t)&&(r.We(),r.Le(e.resumeToken));break;case 4:this.rt(t)&&(this.it(t),r.Le(e.resumeToken));break;default:ie(56790,{state:e.state})}}))}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.ze.forEach(((r,i)=>{this.rt(i)&&t(i)}))}st(e){let t=e.targetId,r=e.Ce.count,i=this.ot(t);if(i){let s=i.target;if(ou(s))if(r===0){let a=new se(s.path);this.et(t,a,dt.newNoDocument(a,ue.min()))}else Ie(r===1,20013,{expectedCount:r});else{let a=this._t(t);if(a!==r){let c=this.ut(e),l=c?this.ct(c,e,a):1;if(l!==0){this.it(t);let h=l===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Ye=this.Ye.insert(t,h)}yI?.lt((function(g,v,A,b,N){let B={localCacheCount:g,existenceFilterCount:v.count,databaseId:A.database,projectId:A.projectId},U=v.unchangedNames;return U&&(B.bloomFilter={applied:N===0,hashCount:U?.hashCount??0,bitmapLength:U?.bits?.bitmap?.length??0,padding:U?.bits?.padding??0,mightContain:$=>b?.mightContain($)??!1}),B})(a,e.Ce,this.Ge.ht(),c,l))}}}}ut(e){let t=e.Ce.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:r="",padding:i=0},hashCount:s=0}=t,a,c;try{a=Wt(r).toUint8Array()}catch(l){if(l instanceof go)return vr("Decoding the base64 bloom filter in existence filter failed ("+l.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw l}try{c=new mu(a,i,s)}catch(l){return vr(l instanceof Un?"BloomFilter error: ":"Applying bloom filter failed: ",l),null}return c.ge===0?null:c}ct(e,t,r){return t.Ce.count===r-this.Pt(e,t.targetId)?0:2}Pt(e,t){let r=this.Ge.getRemoteKeysForTarget(t),i=0;return r.forEach((s=>{let a=this.Ge.ht(),c=`projects/${a.projectId}/databases/${a.database}/documents/${s.path.canonicalString()}`;e.mightContain(c)||(this.et(t,s,null),i++)})),i}Tt(e){let t=new Map;this.ze.forEach(((s,a)=>{let c=this.ot(a);if(c){if(s.current&&ou(c.target)){let l=new se(c.target.path);this.It(l).has(a)||this.Et(a,l)||this.et(a,l,dt.newNoDocument(l,e))}s.Be&&(t.set(a,s.ke()),s.qe())}}));let r=ye();this.He.forEach(((s,a)=>{let c=!0;a.forEachWhile((l=>{let h=this.ot(l);return!h||h.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)})),c&&(r=r.add(s))})),this.je.forEach(((s,a)=>a.setReadTime(e)));let i=new vo(e,t,this.Ye,this.je,r);return this.je=Qt(),this.Je=oo(),this.He=oo(),this.Ye=new Ve(_e),i}Xe(e,t){if(!this.rt(e))return;let r=this.Et(e,t.key)?2:0;this.nt(e).Qe(t.key,r),this.je=this.je.insert(t.key,t),this.Je=this.Je.insert(t.key,this.It(t.key).add(e)),this.He=this.He.insert(t.key,this.dt(t.key).add(e))}et(e,t,r){if(!this.rt(e))return;let i=this.nt(e);this.Et(e,t)?i.Qe(t,1):i.$e(t),this.He=this.He.insert(t,this.dt(t).delete(e)),this.He=this.He.insert(t,this.dt(t).add(e)),r&&(this.je=this.je.insert(t,r))}removeTarget(e){this.ze.delete(e)}_t(e){let t=this.nt(e).ke();return this.Ge.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}Ue(e){this.nt(e).Ue()}nt(e){let t=this.ze.get(e);return t||(t=new Ao,this.ze.set(e,t)),t}dt(e){let t=this.He.get(e);return t||(t=new Je(_e),this.He=this.He.insert(e,t)),t}It(e){let t=this.Je.get(e);return t||(t=new Je(_e),this.Je=this.Je.insert(e,t)),t}rt(e){let t=this.ot(e)!==null;return t||J("WatchChangeAggregator","Detected inactive target",e),t}ot(e){let t=this.ze.get(e);return t&&t.Ne?null:this.Ge.At(e)}it(e){this.ze.set(e,new Ao),this.Ge.getRemoteKeysForTarget(e).forEach((t=>{this.et(e,t,null)}))}Et(e,t){return this.Ge.getRemoteKeysForTarget(e).has(t)}};function oo(){return new Ve(se.comparator)}function Qf(){return new Ve(se.comparator)}var vI={asc:"ASCENDING",desc:"DESCENDING"},EI={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},TI={and:"AND",or:"OR"},_u=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function yu(n,e){return n.useProto3Json||Zi(e)?e:{value:e}}function bo(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function cm(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function AI(n,e){return bo(n,e.toTimestamp())}function ht(n){return Ie(!!n,49232),ue.fromTimestamp((function(t){let r=Kt(t);return new Pe(r.seconds,r.nanos)})(n))}function Vl(n,e){return wu(n,e).canonicalString()}function wu(n,e){let t=(function(i){return new Re(["projects",i.projectId,"databases",i.database])})(n).child("documents");return e===void 0?t:t.child(e)}function um(n){let e=Re.fromString(n);return Ie(mm(e),10190,{key:e.toString()}),e}function So(n,e){return Vl(n.databaseId,e.path)}function Li(n,e){let t=um(e);if(t.get(1)!==n.databaseId.projectId)throw new W(M.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new W(M.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new se(hm(t))}function lm(n,e){return Vl(n.databaseId,e)}function bI(n){let e=um(n);return e.length===4?Re.emptyPath():hm(e)}function Iu(n){return new Re(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function hm(n){return Ie(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function Jf(n,e,t){return{name:So(n,e),fields:t.value.mapValue.fields}}function SI(n,e){return"found"in e?(function(r,i){Ie(!!i.found,43571),i.found.name,i.found.updateTime;let s=Li(r,i.found.name),a=ht(i.found.updateTime),c=i.found.createTime?ht(i.found.createTime):ue.min(),l=new ot({mapValue:{fields:i.found.fields}});return dt.newFoundDocument(s,a,c,l)})(n,e):"missing"in e?(function(r,i){Ie(!!i.missing,3894),Ie(!!i.readTime,22933);let s=Li(r,i.missing),a=ht(i.readTime);return dt.newNoDocument(s,a)})(n,e):ie(7234,{result:e})}function RI(n,e){let t;if("targetChange"in e){e.targetChange;let r=(function(h){return h==="NO_CHANGE"?0:h==="ADD"?1:h==="REMOVE"?2:h==="CURRENT"?3:h==="RESET"?4:ie(39313,{state:h})})(e.targetChange.targetChangeType||"NO_CHANGE"),i=e.targetChange.targetIds||[],s=(function(h,g){return h.useProto3Json?(Ie(g===void 0||typeof g=="string",58123),et.fromBase64String(g||"")):(Ie(g===void 0||g instanceof Buffer||g instanceof Uint8Array,16193),et.fromUint8Array(g||new Uint8Array))})(n,e.targetChange.resumeToken),a=e.targetChange.cause,c=a&&(function(h){let g=h.code===void 0?M.UNKNOWN:am(h.code);return new W(g,h.message||"")})(a);t=new To(r,i,s,c||null)}else if("documentChange"in e){e.documentChange;let r=e.documentChange;r.document,r.document.name,r.document.updateTime;let i=Li(n,r.document.name),s=ht(r.document.updateTime),a=r.document.createTime?ht(r.document.createTime):ue.min(),c=new ot({mapValue:{fields:r.document.fields}}),l=dt.newFoundDocument(i,s,a,c),h=r.targetIds||[],g=r.removedTargetIds||[];t=new wr(h,g,l.key,l)}else if("documentDelete"in e){e.documentDelete;let r=e.documentDelete;r.document;let i=Li(n,r.document),s=r.readTime?ht(r.readTime):ue.min(),a=dt.newNoDocument(i,s),c=r.removedTargetIds||[];t=new wr([],c,a.key,a)}else if("documentRemove"in e){e.documentRemove;let r=e.documentRemove;r.document;let i=Li(n,r.document),s=r.removedTargetIds||[];t=new wr([],s,i,null)}else{if(!("filter"in e))return ie(11601,{Rt:e});{e.filter;let r=e.filter;r.targetId;let{count:i=0,unchangedNames:s}=r,a=new pu(i,s),c=r.targetId;t=new Eo(c,a)}}return t}function dm(n,e){let t;if(e instanceof Wn)t={update:Jf(n,e.key,e.value)};else if(e instanceof ji)t={delete:So(n,e.key)};else if(e instanceof Mt)t={update:Jf(n,e.key,e.data),updateMask:LI(e.fieldMask)};else{if(!(e instanceof Io))return ie(16599,{Vt:e.type});t={verify:So(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map((r=>(function(s,a){let c=a.transform;if(c instanceof Gn)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof $n)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof Kn)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof kr)return{fieldPath:a.field.canonicalString(),increment:c.Ae};throw ie(20930,{transform:a.transform})})(0,r)))),e.precondition.isNone||(t.currentDocument=(function(i,s){return s.updateTime!==void 0?{updateTime:AI(i,s.updateTime)}:s.exists!==void 0?{exists:s.exists}:ie(27497)})(n,e.precondition)),t}function PI(n,e){return n&&n.length>0?(Ie(e!==void 0,14353),n.map((t=>(function(i,s){let a=i.updateTime?ht(i.updateTime):ht(s);return a.isEqual(ue.min())&&(a=ht(s)),new lu(a,i.transformResults||[])})(t,e)))):[]}function CI(n,e){return{documents:[lm(n,e.path)]}}function kI(n,e){let t={structuredQuery:{}},r=e.path,i;e.collectionGroup!==null?(i=r,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(i=r.popLast(),t.structuredQuery.from=[{collectionId:r.lastSegment()}]),t.parent=lm(n,i);let s=(function(h){if(h.length!==0)return pm(Rt.create(h,"and"))})(e.filters);s&&(t.structuredQuery.where=s);let a=(function(h){if(h.length!==0)return h.map((g=>(function(A){return{field:gr(A.field),direction:xI(A.dir)}})(g)))})(e.orderBy);a&&(t.structuredQuery.orderBy=a);let c=yu(n,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=(function(h){return{before:h.inclusive,values:h.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(h){return{before:!h.inclusive,values:h.position}})(e.endAt)),{ft:t,parent:i}}function DI(n){let e=bI(n.parent),t=n.structuredQuery,r=t.from?t.from.length:0,i=null;if(r>0){Ie(r===1,65062);let g=t.from[0];g.allDescendants?i=g.collectionId:e=e.child(g.collectionId)}let s=[];t.where&&(s=(function(v){let A=fm(v);return A instanceof Rt&&zp(A)?A.getFilters():[A]})(t.where));let a=[];t.orderBy&&(a=(function(v){return v.map((A=>(function(N){return new Pr(_r(N.field),(function(U){switch(U){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(N.direction))})(A)))})(t.orderBy));let c=null;t.limit&&(c=(function(v){let A;return A=typeof v=="object"?v.value:v,Zi(A)?null:A})(t.limit));let l=null;t.startAt&&(l=(function(v){let A=!!v.before,b=v.values||[];return new Rr(b,A)})(t.startAt));let h=null;return t.endAt&&(h=(function(v){let A=!v.before,b=v.values||[];return new Rr(b,A)})(t.endAt)),rI(e,i,a,s,c,"F",l,h)}function NI(n,e){let t=(function(i){switch(i){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return ie(28987,{purpose:i})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function fm(n){return n.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":let r=_r(t.unaryFilter.field);return qe.create(r,"==",{doubleValue:NaN});case"IS_NULL":let i=_r(t.unaryFilter.field);return qe.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let s=_r(t.unaryFilter.field);return qe.create(s,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let a=_r(t.unaryFilter.field);return qe.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return ie(61313);default:return ie(60726)}})(n):n.fieldFilter!==void 0?(function(t){return qe.create(_r(t.fieldFilter.field),(function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return ie(58110);default:return ie(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(t){return Rt.create(t.compositeFilter.filters.map((r=>fm(r))),(function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return ie(1026)}})(t.compositeFilter.op))})(n):ie(30097,{filter:n})}function xI(n){return vI[n]}function OI(n){return EI[n]}function VI(n){return TI[n]}function gr(n){return{fieldPath:n.canonicalString()}}function _r(n){return lt.fromServerFormat(n.fieldPath)}function pm(n){return n instanceof qe?(function(t){if(t.op==="=="){if(Ff(t.value))return{unaryFilter:{field:gr(t.field),op:"IS_NAN"}};if(Mf(t.value))return{unaryFilter:{field:gr(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(Ff(t.value))return{unaryFilter:{field:gr(t.field),op:"IS_NOT_NAN"}};if(Mf(t.value))return{unaryFilter:{field:gr(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:gr(t.field),op:OI(t.op),value:t.value}}})(n):n instanceof Rt?(function(t){let r=t.getFilters().map((i=>pm(i)));return r.length===1?r[0]:{compositeFilter:{op:VI(t.op),filters:r}}})(n):ie(54877,{filter:n})}function LI(n){let e=[];return n.fields.forEach((t=>e.push(t.canonicalString()))),{fieldPaths:e}}function mm(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Gi=class n{constructor(e,t,r,i,s=ue.min(),a=ue.min(),c=et.EMPTY_BYTE_STRING,l=null){this.target=e,this.targetId=t,this.purpose=r,this.sequenceNumber=i,this.snapshotVersion=s,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=c,this.expectedCount=l}withSequenceNumber(e){return new n(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vu=class{constructor(e){this.yt=e}};function MI(n){let e=DI({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?cu(e,e.limit,"L"):e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var Ro=class{constructor(){}Dt(e,t){this.Ct(e,t),t.vt()}Ct(e,t){if("nullValue"in e)this.Ft(t,5);else if("booleanValue"in e)this.Ft(t,10),t.Mt(e.booleanValue?1:0);else if("integerValue"in e)this.Ft(t,15),t.Mt(xe(e.integerValue));else if("doubleValue"in e){let r=xe(e.doubleValue);isNaN(r)?this.Ft(t,13):(this.Ft(t,15),Ui(r)?t.Mt(0):t.Mt(r))}else if("timestampValue"in e){let r=e.timestampValue;this.Ft(t,20),typeof r=="string"&&(r=Kt(r)),t.xt(`${r.seconds||""}`),t.Mt(r.nanos||0)}else if("stringValue"in e)this.Ot(e.stringValue,t),this.Nt(t);else if("bytesValue"in e)this.Ft(t,30),t.Bt(Wt(e.bytesValue)),this.Nt(t);else if("referenceValue"in e)this.Lt(e.referenceValue,t);else if("geoPointValue"in e){let r=e.geoPointValue;this.Ft(t,45),t.Mt(r.latitude||0),t.Mt(r.longitude||0)}else"mapValue"in e?Bp(e)?this.Ft(t,Number.MAX_SAFE_INTEGER):Up(e)?this.kt(e.mapValue,t):(this.qt(e.mapValue,t),this.Nt(t)):"arrayValue"in e?(this.Qt(e.arrayValue,t),this.Nt(t)):ie(19022,{$t:e})}Ot(e,t){this.Ft(t,25),this.Ut(e,t)}Ut(e,t){t.xt(e)}qt(e,t){let r=e.fields||{};this.Ft(t,55);for(let i of Object.keys(r))this.Ot(i,t),this.Ct(r[i],t)}kt(e,t){let r=e.fields||{};this.Ft(t,53);let i=Ar,s=r[i].arrayValue?.values?.length||0;this.Ft(t,15),t.Mt(xe(s)),this.Ot(i,t),this.Ct(r[i],t)}Qt(e,t){let r=e.values||[];this.Ft(t,50);for(let i of r)this.Ct(i,t)}Lt(e,t){this.Ft(t,37),se.fromName(e).path.forEach((r=>{this.Ft(t,60),this.Ut(r,t)}))}Ft(e,t){e.Mt(t)}Nt(e){e.Mt(2)}};Ro.Kt=new Ro;/**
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
 */var Eu=class{constructor(){this.Cn=new Tu}addToCollectionParentIndex(e,t){return this.Cn.add(t),q.resolve()}getCollectionParents(e,t){return q.resolve(this.Cn.getEntries(t))}addFieldIndex(e,t){return q.resolve()}deleteFieldIndex(e,t){return q.resolve()}deleteAllFieldIndexes(e){return q.resolve()}createTargetIndexes(e,t){return q.resolve()}getDocumentsMatchingTarget(e,t){return q.resolve(null)}getIndexType(e,t){return q.resolve(0)}getFieldIndexes(e,t){return q.resolve([])}getNextCollectionGroupToUpdate(e){return q.resolve(null)}getMinOffset(e,t){return q.resolve(jn.min())}getMinOffsetFromCollectionGroup(e,t){return q.resolve(jn.min())}updateCollectionGroup(e,t,r){return q.resolve()}updateIndexEntries(e,t){return q.resolve()}},Tu=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),r=e.popLast(),i=this.index[t]||new Je(Re.comparator),s=!i.has(r);return this.index[t]=i.add(r),s}has(e){let t=e.lastSegment(),r=e.popLast(),i=this.index[t];return i&&i.has(r)}getEntries(e){return(this.index[e]||new Je(Re.comparator)).toArray()}};/**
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
 */var g0=new Uint8Array(0);/**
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
 */var Yf={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},gm=41943040,_t=class n{static withCacheSize(e){return new n(e,n.DEFAULT_COLLECTION_PERCENTILE,n.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=r}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */_t.DEFAULT_COLLECTION_PERCENTILE=10,_t.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,_t.DEFAULT=new _t(gm,_t.DEFAULT_COLLECTION_PERCENTILE,_t.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),_t.DISABLED=new _t(-1,0,0);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $i=class n{constructor(e){this.ar=e}next(){return this.ar+=2,this.ar}static ur(){return new n(0)}static cr(){return new n(-1)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var Xf="LruGarbageCollector",FI=1048576;function Zf([n,e],[t,r]){let i=_e(n,t);return i===0?_e(e,r):i}var Au=class{constructor(e){this.Ir=e,this.buffer=new Je(Zf),this.Er=0}dr(){return++this.Er}Ar(e){let t=[e,this.dr()];if(this.buffer.size<this.Ir)this.buffer=this.buffer.add(t);else{let r=this.buffer.last();Zf(t,r)<0&&(this.buffer=this.buffer.delete(r).add(t))}}get maxValue(){return this.buffer.last()[0]}},bu=class{constructor(e,t,r){this.garbageCollector=e,this.asyncQueue=t,this.localStore=r,this.Rr=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Vr(6e4)}stop(){this.Rr&&(this.Rr.cancel(),this.Rr=null)}get started(){return this.Rr!==null}Vr(e){J(Xf,`Garbage collection scheduled in ${e}ms`),this.Rr=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.Rr=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){qr(t)?J(Xf,"Ignoring IndexedDB error during garbage collection: ",t):await Br(t)}await this.Vr(3e5)}))}},Su=class{constructor(e,t){this.mr=e,this.params=t}calculateTargetCount(e,t){return this.mr.gr(e).next((r=>Math.floor(t/100*r)))}nthSequenceNumber(e,t){if(t===0)return q.resolve(Tr.ce);let r=new Au(t);return this.mr.forEachTarget(e,(i=>r.Ar(i.sequenceNumber))).next((()=>this.mr.pr(e,(i=>r.Ar(i))))).next((()=>r.maxValue))}removeTargets(e,t,r){return this.mr.removeTargets(e,t,r)}removeOrphanedDocuments(e,t){return this.mr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(J("LruGarbageCollector","Garbage collection skipped; disabled"),q.resolve(Yf)):this.getCacheSize(e).next((r=>r<this.params.cacheSizeCollectionThreshold?(J("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),Yf):this.yr(e,t)))}getCacheSize(e){return this.mr.getCacheSize(e)}yr(e,t){let r,i,s,a,c,l,h,g=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((v=>(v>this.params.maximumSequenceNumbersToCollect?(J("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${v}`),i=this.params.maximumSequenceNumbersToCollect):i=v,a=Date.now(),this.nthSequenceNumber(e,i)))).next((v=>(r=v,c=Date.now(),this.removeTargets(e,r,t)))).next((v=>(s=v,l=Date.now(),this.removeOrphanedDocuments(e,r)))).next((v=>(h=Date.now(),pr()<=ge.DEBUG&&J("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-g}ms
	Determined least recently used ${i} in `+(c-a)+`ms
	Removed ${s} targets in `+(l-c)+`ms
	Removed ${v} documents in `+(h-l)+`ms
Total Duration: ${h-g}ms`),q.resolve({didRun:!0,sequenceNumbersCollected:i,targetsRemoved:s,documentsRemoved:v}))))}};function UI(n,e){return new Su(n,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var Ru=class{constructor(){this.changes=new Ht((e=>e.toString()),((e,t)=>e.isEqual(t))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,dt.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let r=this.changes.get(t);return r!==void 0?q.resolve(r):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var Pu=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Cu=class{constructor(e,t,r,i){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=r,this.indexManager=i}getDocument(e,t){let r=null;return this.documentOverlayCache.getOverlay(e,t).next((i=>(r=i,this.remoteDocumentCache.getEntry(e,t)))).next((i=>(r!==null&&Vi(r.mutation,i,wt.empty(),Pe.now()),i)))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.getLocalViewOfDocuments(e,r,ye()).next((()=>r))))}getLocalViewOfDocuments(e,t,r=ye()){let i=Fn();return this.populateOverlays(e,i,t).next((()=>this.computeViews(e,t,i,r).next((s=>{let a=ki();return s.forEach(((c,l)=>{a=a.insert(c,l.overlayedDocument)})),a}))))}getOverlayedDocuments(e,t){let r=Fn();return this.populateOverlays(e,r,t).next((()=>this.computeViews(e,t,r,ye())))}populateOverlays(e,t,r){let i=[];return r.forEach((s=>{t.has(s)||i.push(s)})),this.documentOverlayCache.getOverlays(e,i).next((s=>{s.forEach(((a,c)=>{t.set(a,c)}))}))}computeViews(e,t,r,i){let s=Qt(),a=Oi(),c=(function(){return Oi()})();return t.forEach(((l,h)=>{let g=r.get(h.key);i.has(h.key)&&(g===void 0||g.mutation instanceof Mt)?s=s.insert(h.key,h):g!==void 0?(a.set(h.key,g.mutation.getFieldMask()),Vi(g.mutation,h,g.mutation.getFieldMask(),Pe.now())):a.set(h.key,wt.empty())})),this.recalculateAndSaveOverlays(e,s).next((l=>(l.forEach(((h,g)=>a.set(h,g))),t.forEach(((h,g)=>c.set(h,new Pu(g,a.get(h)??null)))),c)))}recalculateAndSaveOverlays(e,t){let r=Oi(),i=new Ve(((a,c)=>a-c)),s=ye();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next((a=>{for(let c of a)c.keys().forEach((l=>{let h=t.get(l);if(h===null)return;let g=r.get(l)||wt.empty();g=c.applyToLocalView(h,g),r.set(l,g);let v=(i.get(c.batchId)||ye()).add(l);i=i.insert(c.batchId,v)}))})).next((()=>{let a=[],c=i.getReverseIterator();for(;c.hasNext();){let l=c.getNext(),h=l.key,g=l.value,v=Xp();g.forEach((A=>{if(!s.has(A)){let b=im(t.get(A),r.get(A));b!==null&&v.set(A,b),s=s.add(A)}})),a.push(this.documentOverlayCache.saveOverlays(e,h,v))}return q.waitFor(a)})).next((()=>r))}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.recalculateAndSaveOverlays(e,r)))}getDocumentsMatchingQuery(e,t,r,i){return(function(a){return se.isDocumentKey(a.path)&&a.collectionGroup===null&&a.filters.length===0})(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):Wp(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,r,i):this.getDocumentsMatchingCollectionQuery(e,t,r,i)}getNextDocuments(e,t,r,i){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,r,i).next((s=>{let a=i-s.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,r.largestBatchId,i-s.size):q.resolve(Fn()),c=Fi,l=s;return a.next((h=>q.forEach(h,((g,v)=>(c<v.largestBatchId&&(c=v.largestBatchId),s.get(g)?q.resolve():this.remoteDocumentCache.getEntry(e,g).next((A=>{l=l.insert(g,A)}))))).next((()=>this.populateOverlays(e,h,s))).next((()=>this.computeViews(e,l,h,ye()))).next((g=>({batchId:c,changes:Yp(g)})))))}))}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new se(t)).next((r=>{let i=ki();return r.isFoundDocument()&&(i=i.insert(r.key,r)),i}))}getDocumentsMatchingCollectionGroupQuery(e,t,r,i){let s=t.collectionGroup,a=ki();return this.indexManager.getCollectionParents(e,s).next((c=>q.forEach(c,(l=>{let h=(function(v,A){return new zn(A,null,v.explicitOrderBy.slice(),v.filters.slice(),v.limit,v.limitType,v.startAt,v.endAt)})(t,l.child(s));return this.getDocumentsMatchingCollectionQuery(e,h,r,i).next((g=>{g.forEach(((v,A)=>{a=a.insert(v,A)}))}))})).next((()=>a))))}getDocumentsMatchingCollectionQuery(e,t,r,i){let s;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,r.largestBatchId).next((a=>(s=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,s,i)))).next((a=>{s.forEach(((l,h)=>{let g=h.getKey();a.get(g)===null&&(a=a.insert(g,dt.newInvalidDocument(g)))}));let c=ki();return a.forEach(((l,h)=>{let g=s.get(l);g!==void 0&&Vi(g.mutation,h,wt.empty(),Pe.now()),Jo(t,h)&&(c=c.insert(l,h))})),c}))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ku=class{constructor(e){this.serializer=e,this.Lr=new Map,this.kr=new Map}getBundleMetadata(e,t){return q.resolve(this.Lr.get(t))}saveBundleMetadata(e,t){return this.Lr.set(t.id,(function(i){return{id:i.id,version:i.version,createTime:ht(i.createTime)}})(t)),q.resolve()}getNamedQuery(e,t){return q.resolve(this.kr.get(t))}saveNamedQuery(e,t){return this.kr.set(t.name,(function(i){return{name:i.name,query:MI(i.bundledQuery),readTime:ht(i.readTime)}})(t)),q.resolve()}};/**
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
 */var Du=class{constructor(){this.overlays=new Ve(se.comparator),this.qr=new Map}getOverlay(e,t){return q.resolve(this.overlays.get(t))}getOverlays(e,t){let r=Fn();return q.forEach(t,(i=>this.getOverlay(e,i).next((s=>{s!==null&&r.set(i,s)})))).next((()=>r))}saveOverlays(e,t,r){return r.forEach(((i,s)=>{this.St(e,t,s)})),q.resolve()}removeOverlaysForBatchId(e,t,r){let i=this.qr.get(r);return i!==void 0&&(i.forEach((s=>this.overlays=this.overlays.remove(s))),this.qr.delete(r)),q.resolve()}getOverlaysForCollection(e,t,r){let i=Fn(),s=t.length+1,a=new se(t.child("")),c=this.overlays.getIteratorFrom(a);for(;c.hasNext();){let l=c.getNext().value,h=l.getKey();if(!t.isPrefixOf(h.path))break;h.path.length===s&&l.largestBatchId>r&&i.set(l.getKey(),l)}return q.resolve(i)}getOverlaysForCollectionGroup(e,t,r,i){let s=new Ve(((h,g)=>h-g)),a=this.overlays.getIterator();for(;a.hasNext();){let h=a.getNext().value;if(h.getKey().getCollectionGroup()===t&&h.largestBatchId>r){let g=s.get(h.largestBatchId);g===null&&(g=Fn(),s=s.insert(h.largestBatchId,g)),g.set(h.getKey(),h)}}let c=Fn(),l=s.getIterator();for(;l.hasNext()&&(l.getNext().value.forEach(((h,g)=>c.set(h,g))),!(c.size()>=i)););return q.resolve(c)}St(e,t,r){let i=this.overlays.get(r.key);if(i!==null){let a=this.qr.get(i.largestBatchId).delete(r.key);this.qr.set(i.largestBatchId,a)}this.overlays=this.overlays.insert(r.key,new fu(t,r));let s=this.qr.get(t);s===void 0&&(s=ye(),this.qr.set(t,s)),this.qr.set(t,s.add(r.key))}};/**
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
 */var Nu=class{constructor(){this.sessionToken=et.EMPTY_BYTE_STRING}getSessionToken(e){return q.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,q.resolve()}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ki=class{constructor(){this.Qr=new Je(Be.$r),this.Ur=new Je(Be.Kr)}isEmpty(){return this.Qr.isEmpty()}addReference(e,t){let r=new Be(e,t);this.Qr=this.Qr.add(r),this.Ur=this.Ur.add(r)}Wr(e,t){e.forEach((r=>this.addReference(r,t)))}removeReference(e,t){this.Gr(new Be(e,t))}zr(e,t){e.forEach((r=>this.removeReference(r,t)))}jr(e){let t=new se(new Re([])),r=new Be(t,e),i=new Be(t,e+1),s=[];return this.Ur.forEachInRange([r,i],(a=>{this.Gr(a),s.push(a.key)})),s}Jr(){this.Qr.forEach((e=>this.Gr(e)))}Gr(e){this.Qr=this.Qr.delete(e),this.Ur=this.Ur.delete(e)}Hr(e){let t=new se(new Re([])),r=new Be(t,e),i=new Be(t,e+1),s=ye();return this.Ur.forEachInRange([r,i],(a=>{s=s.add(a.key)})),s}containsKey(e){let t=new Be(e,0),r=this.Qr.firstAfterOrEqual(t);return r!==null&&e.isEqual(r.key)}},Be=class{constructor(e,t){this.key=e,this.Yr=t}static $r(e,t){return se.comparator(e.key,t.key)||_e(e.Yr,t.Yr)}static Kr(e,t){return _e(e.Yr,t.Yr)||se.comparator(e.key,t.key)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xu=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.tr=1,this.Zr=new Je(Be.$r)}checkEmpty(e){return q.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,r,i){let s=this.tr;this.tr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let a=new hu(s,t,r,i);this.mutationQueue.push(a);for(let c of i)this.Zr=this.Zr.add(new Be(c.key,s)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return q.resolve(a)}lookupMutationBatch(e,t){return q.resolve(this.Xr(t))}getNextMutationBatchAfterBatchId(e,t){let r=t+1,i=this.ei(r),s=i<0?0:i;return q.resolve(this.mutationQueue.length>s?this.mutationQueue[s]:null)}getHighestUnacknowledgedBatchId(){return q.resolve(this.mutationQueue.length===0?Rl:this.tr-1)}getAllMutationBatches(e){return q.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let r=new Be(t,0),i=new Be(t,Number.POSITIVE_INFINITY),s=[];return this.Zr.forEachInRange([r,i],(a=>{let c=this.Xr(a.Yr);s.push(c)})),q.resolve(s)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new Je(_e);return t.forEach((i=>{let s=new Be(i,0),a=new Be(i,Number.POSITIVE_INFINITY);this.Zr.forEachInRange([s,a],(c=>{r=r.add(c.Yr)}))})),q.resolve(this.ti(r))}getAllMutationBatchesAffectingQuery(e,t){let r=t.path,i=r.length+1,s=r;se.isDocumentKey(s)||(s=s.child(""));let a=new Be(new se(s),0),c=new Je(_e);return this.Zr.forEachWhile((l=>{let h=l.key.path;return!!r.isPrefixOf(h)&&(h.length===i&&(c=c.add(l.Yr)),!0)}),a),q.resolve(this.ti(c))}ti(e){let t=[];return e.forEach((r=>{let i=this.Xr(r);i!==null&&t.push(i)})),t}removeMutationBatch(e,t){Ie(this.ni(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.Zr;return q.forEach(t.mutations,(i=>{let s=new Be(i.key,t.batchId);return r=r.delete(s),this.referenceDelegate.markPotentiallyOrphaned(e,i.key)})).next((()=>{this.Zr=r}))}ir(e){}containsKey(e,t){let r=new Be(t,0),i=this.Zr.firstAfterOrEqual(r);return q.resolve(t.isEqual(i&&i.key))}performConsistencyCheck(e){return this.mutationQueue.length,q.resolve()}ni(e,t){return this.ei(e)}ei(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Xr(e){let t=this.ei(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ou=class{constructor(e){this.ri=e,this.docs=(function(){return new Ve(se.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let r=t.key,i=this.docs.get(r),s=i?i.size:0,a=this.ri(t);return this.docs=this.docs.insert(r,{document:t.mutableCopy(),size:a}),this.size+=a-s,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let r=this.docs.get(t);return q.resolve(r?r.document.mutableCopy():dt.newInvalidDocument(t))}getEntries(e,t){let r=Qt();return t.forEach((i=>{let s=this.docs.get(i);r=r.insert(i,s?s.document.mutableCopy():dt.newInvalidDocument(i))})),q.resolve(r)}getDocumentsMatchingQuery(e,t,r,i){let s=Qt(),a=t.path,c=new se(a.child("__id-9223372036854775808__")),l=this.docs.getIteratorFrom(c);for(;l.hasNext();){let{key:h,value:{document:g}}=l.getNext();if(!a.isPrefixOf(h.path))break;h.path.length>a.length+1||Fw(Mw(g),r)<=0||(i.has(g.key)||Jo(t,g))&&(s=s.insert(g.key,g.mutableCopy()))}return q.resolve(s)}getAllFromCollectionGroup(e,t,r,i){ie(9500)}ii(e,t){return q.forEach(this.docs,(r=>t(r)))}newChangeBuffer(e){return new Vu(this)}getSize(e){return q.resolve(this.size)}},Vu=class extends Ru{constructor(e){super(),this.Nr=e}applyChanges(e){let t=[];return this.changes.forEach(((r,i)=>{i.isValidDocument()?t.push(this.Nr.addEntry(e,i)):this.Nr.removeEntry(r)})),q.waitFor(t)}getFromCache(e,t){return this.Nr.getEntry(e,t)}getAllFromCache(e,t){return this.Nr.getEntries(e,t)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Lu=class{constructor(e){this.persistence=e,this.si=new Ht((t=>Nl(t)),xl),this.lastRemoteSnapshotVersion=ue.min(),this.highestTargetId=0,this.oi=0,this._i=new Ki,this.targetCount=0,this.ai=$i.ur()}forEachTarget(e,t){return this.si.forEach(((r,i)=>t(i))),q.resolve()}getLastRemoteSnapshotVersion(e){return q.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return q.resolve(this.oi)}allocateTargetId(e){return this.highestTargetId=this.ai.next(),q.resolve(this.highestTargetId)}setTargetsMetadata(e,t,r){return r&&(this.lastRemoteSnapshotVersion=r),t>this.oi&&(this.oi=t),q.resolve()}Pr(e){this.si.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this.ai=new $i(t),this.highestTargetId=t),e.sequenceNumber>this.oi&&(this.oi=e.sequenceNumber)}addTargetData(e,t){return this.Pr(t),this.targetCount+=1,q.resolve()}updateTargetData(e,t){return this.Pr(t),q.resolve()}removeTargetData(e,t){return this.si.delete(t.target),this._i.jr(t.targetId),this.targetCount-=1,q.resolve()}removeTargets(e,t,r){let i=0,s=[];return this.si.forEach(((a,c)=>{c.sequenceNumber<=t&&r.get(c.targetId)===null&&(this.si.delete(a),s.push(this.removeMatchingKeysForTargetId(e,c.targetId)),i++)})),q.waitFor(s).next((()=>i))}getTargetCount(e){return q.resolve(this.targetCount)}getTargetData(e,t){let r=this.si.get(t)||null;return q.resolve(r)}addMatchingKeys(e,t,r){return this._i.Wr(t,r),q.resolve()}removeMatchingKeys(e,t,r){this._i.zr(t,r);let i=this.persistence.referenceDelegate,s=[];return i&&t.forEach((a=>{s.push(i.markPotentiallyOrphaned(e,a))})),q.waitFor(s)}removeMatchingKeysForTargetId(e,t){return this._i.jr(t),q.resolve()}getMatchingKeysForTargetId(e,t){let r=this._i.Hr(t);return q.resolve(r)}containsKey(e,t){return q.resolve(this._i.containsKey(t))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Po=class{constructor(e,t){this.ui={},this.overlays={},this.ci=new Tr(0),this.li=!1,this.li=!0,this.hi=new Nu,this.referenceDelegate=e(this),this.Pi=new Lu(this),this.indexManager=new Eu,this.remoteDocumentCache=(function(i){return new Ou(i)})((r=>this.referenceDelegate.Ti(r))),this.serializer=new vu(t),this.Ii=new ku(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.li=!1,Promise.resolve()}get started(){return this.li}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new Du,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let r=this.ui[e.toKey()];return r||(r=new xu(t,this.referenceDelegate),this.ui[e.toKey()]=r),r}getGlobalsCache(){return this.hi}getTargetCache(){return this.Pi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ii}runTransaction(e,t,r){J("MemoryPersistence","Starting transaction:",e);let i=new Mu(this.ci.next());return this.referenceDelegate.Ei(),r(i).next((s=>this.referenceDelegate.di(i).next((()=>s)))).toPromise().then((s=>(i.raiseOnCommittedEvent(),s)))}Ai(e,t){return q.or(Object.values(this.ui).map((r=>()=>r.containsKey(e,t))))}},Mu=class extends Wc{constructor(e){super(),this.currentSequenceNumber=e}},Fu=class n{constructor(e){this.persistence=e,this.Ri=new Ki,this.Vi=null}static mi(e){return new n(e)}get fi(){if(this.Vi)return this.Vi;throw ie(60996)}addReference(e,t,r){return this.Ri.addReference(r,t),this.fi.delete(r.toString()),q.resolve()}removeReference(e,t,r){return this.Ri.removeReference(r,t),this.fi.add(r.toString()),q.resolve()}markPotentiallyOrphaned(e,t){return this.fi.add(t.toString()),q.resolve()}removeTarget(e,t){this.Ri.jr(t.targetId).forEach((i=>this.fi.add(i.toString())));let r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,t.targetId).next((i=>{i.forEach((s=>this.fi.add(s.toString())))})).next((()=>r.removeTargetData(e,t)))}Ei(){this.Vi=new Set}di(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return q.forEach(this.fi,(r=>{let i=se.fromPath(r);return this.gi(e,i).next((s=>{s||t.removeEntry(i,ue.min())}))})).next((()=>(this.Vi=null,t.apply(e))))}updateLimboDocument(e,t){return this.gi(e,t).next((r=>{r?this.fi.delete(t.toString()):this.fi.add(t.toString())}))}Ti(e){return 0}gi(e,t){return q.or([()=>q.resolve(this.Ri.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ai(e,t)])}},Co=class n{constructor(e,t){this.persistence=e,this.pi=new Ht((r=>jw(r.path)),((r,i)=>r.isEqual(i))),this.garbageCollector=UI(this,t)}static mi(e,t){return new n(e,t)}Ei(){}di(e){return q.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}gr(e){let t=this.wr(e);return this.persistence.getTargetCache().getTargetCount(e).next((r=>t.next((i=>r+i))))}wr(e){let t=0;return this.pr(e,(r=>{t++})).next((()=>t))}pr(e,t){return q.forEach(this.pi,((r,i)=>this.br(e,r,i).next((s=>s?q.resolve():t(i)))))}removeTargets(e,t,r){return this.persistence.getTargetCache().removeTargets(e,t,r)}removeOrphanedDocuments(e,t){let r=0,i=this.persistence.getRemoteDocumentCache(),s=i.newChangeBuffer();return i.ii(e,(a=>this.br(e,a,t).next((c=>{c||(r++,s.removeEntry(a,ue.min()))})))).next((()=>s.apply(e))).next((()=>r))}markPotentiallyOrphaned(e,t){return this.pi.set(t,e.currentSequenceNumber),q.resolve()}removeTarget(e,t){let r=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,t,r){return this.pi.set(r,e.currentSequenceNumber),q.resolve()}removeReference(e,t,r){return this.pi.set(r,e.currentSequenceNumber),q.resolve()}updateLimboDocument(e,t){return this.pi.set(t,e.currentSequenceNumber),q.resolve()}Ti(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=co(e.data.value)),t}br(e,t,r){return q.or([()=>this.persistence.Ai(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{let i=this.pi.get(t);return q.resolve(i!==void 0&&i>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var Uu=class n{constructor(e,t,r,i){this.targetId=e,this.fromCache=t,this.Es=r,this.ds=i}static As(e,t){let r=ye(),i=ye();for(let s of t.docChanges)switch(s.type){case 0:r=r.add(s.doc.key);break;case 1:i=i.add(s.doc.key)}return new n(e,t.fromCache,r,i)}};/**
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
 */var Bu=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};/**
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
 */var qu=class{constructor(){this.Rs=!1,this.Vs=!1,this.fs=100,this.gs=(function(){return Id()?8:Bw(Xe())>0?6:4})()}initialize(e,t){this.ps=e,this.indexManager=t,this.Rs=!0}getDocumentsMatchingQuery(e,t,r,i){let s={result:null};return this.ys(e,t).next((a=>{s.result=a})).next((()=>{if(!s.result)return this.ws(e,t,i,r).next((a=>{s.result=a}))})).next((()=>{if(s.result)return;let a=new Bu;return this.Ss(e,t,a).next((c=>{if(s.result=c,this.Vs)return this.bs(e,t,a,c.size)}))})).next((()=>s.result))}bs(e,t,r,i){return r.documentReadCount<this.fs?(pr()<=ge.DEBUG&&J("QueryEngine","SDK will not create cache indexes for query:",mr(t),"since it only creates cache indexes for collection contains","more than or equal to",this.fs,"documents"),q.resolve()):(pr()<=ge.DEBUG&&J("QueryEngine","Query:",mr(t),"scans",r.documentReadCount,"local documents and returns",i,"documents as results."),r.documentReadCount>this.gs*i?(pr()<=ge.DEBUG&&J("QueryEngine","The SDK decides to create cache indexes for query:",mr(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Vt(t))):q.resolve())}ys(e,t){if(jf(t))return q.resolve(null);let r=Vt(t);return this.indexManager.getIndexType(e,r).next((i=>i===0?null:(t.limit!==null&&i===1&&(t=cu(t,null,"F"),r=Vt(t)),this.indexManager.getDocumentsMatchingTarget(e,r).next((s=>{let a=ye(...s);return this.ps.getDocuments(e,a).next((c=>this.indexManager.getMinOffset(e,r).next((l=>{let h=this.Ds(t,c);return this.Cs(t,h,a,l.readTime)?this.ys(e,cu(t,null,"F")):this.vs(e,h,t,l)}))))})))))}ws(e,t,r,i){return jf(t)||i.isEqual(ue.min())?q.resolve(null):this.ps.getDocuments(e,r).next((s=>{let a=this.Ds(t,s);return this.Cs(t,a,r,i)?q.resolve(null):(pr()<=ge.DEBUG&&J("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),mr(t)),this.vs(e,a,t,Lw(i,Fi)).next((c=>c)))}))}Ds(e,t){let r=new Je(Qp(e));return t.forEach(((i,s)=>{Jo(e,s)&&(r=r.add(s))})),r}Cs(e,t,r,i){if(e.limit===null)return!1;if(r.size!==t.size)return!0;let s=e.limitType==="F"?t.last():t.first();return!!s&&(s.hasPendingWrites||s.version.compareTo(i)>0)}Ss(e,t,r){return pr()<=ge.DEBUG&&J("QueryEngine","Using full collection scan to execute query:",mr(t)),this.ps.getDocumentsMatchingQuery(e,t,jn.min(),r)}vs(e,t,r,i){return this.ps.getDocumentsMatchingQuery(e,r,i).next((s=>(t.forEach((a=>{s=s.insert(a.key,a)})),s)))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ll="LocalStore",BI=3e8,ju=class{constructor(e,t,r,i){this.persistence=e,this.Fs=t,this.serializer=i,this.Ms=new Ve(_e),this.xs=new Ht((s=>Nl(s)),xl),this.Os=new Map,this.Ns=e.getRemoteDocumentCache(),this.Pi=e.getTargetCache(),this.Ii=e.getBundleCache(),this.Bs(r)}Bs(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new Cu(this.Ns,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Ns.setIndexManager(this.indexManager),this.Fs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(t=>e.collect(t,this.Ms)))}};function qI(n,e,t,r){return new ju(n,e,t,r)}async function _m(n,e){let t=le(n);return await t.persistence.runTransaction("Handle user change","readonly",(r=>{let i;return t.mutationQueue.getAllMutationBatches(r).next((s=>(i=s,t.Bs(e),t.mutationQueue.getAllMutationBatches(r)))).next((s=>{let a=[],c=[],l=ye();for(let h of i){a.push(h.batchId);for(let g of h.mutations)l=l.add(g.key)}for(let h of s){c.push(h.batchId);for(let g of h.mutations)l=l.add(g.key)}return t.localDocuments.getDocuments(r,l).next((h=>({Ls:h,removedBatchIds:a,addedBatchIds:c})))}))}))}function jI(n,e){let t=le(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",(r=>{let i=e.batch.keys(),s=t.Ns.newChangeBuffer({trackRemovals:!0});return(function(c,l,h,g){let v=h.batch,A=v.keys(),b=q.resolve();return A.forEach((N=>{b=b.next((()=>g.getEntry(l,N))).next((B=>{let U=h.docVersions.get(N);Ie(U!==null,48541),B.version.compareTo(U)<0&&(v.applyToRemoteDocument(B,h),B.isValidDocument()&&(B.setReadTime(h.commitVersion),g.addEntry(B)))}))})),b.next((()=>c.mutationQueue.removeMutationBatch(l,v)))})(t,r,e,s).next((()=>s.apply(r))).next((()=>t.mutationQueue.performConsistencyCheck(r))).next((()=>t.documentOverlayCache.removeOverlaysForBatchId(r,i,e.batch.batchId))).next((()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,(function(c){let l=ye();for(let h=0;h<c.mutationResults.length;++h)c.mutationResults[h].transformResults.length>0&&(l=l.add(c.batch.mutations[h].key));return l})(e)))).next((()=>t.localDocuments.getDocuments(r,i)))}))}function ym(n){let e=le(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(t=>e.Pi.getLastRemoteSnapshotVersion(t)))}function zI(n,e){let t=le(n),r=e.snapshotVersion,i=t.Ms;return t.persistence.runTransaction("Apply remote event","readwrite-primary",(s=>{let a=t.Ns.newChangeBuffer({trackRemovals:!0});i=t.Ms;let c=[];e.targetChanges.forEach(((g,v)=>{let A=i.get(v);if(!A)return;c.push(t.Pi.removeMatchingKeys(s,g.removedDocuments,v).next((()=>t.Pi.addMatchingKeys(s,g.addedDocuments,v))));let b=A.withSequenceNumber(s.currentSequenceNumber);e.targetMismatches.get(v)!==null?b=b.withResumeToken(et.EMPTY_BYTE_STRING,ue.min()).withLastLimboFreeSnapshotVersion(ue.min()):g.resumeToken.approximateByteSize()>0&&(b=b.withResumeToken(g.resumeToken,r)),i=i.insert(v,b),(function(B,U,$){return B.resumeToken.approximateByteSize()===0||U.snapshotVersion.toMicroseconds()-B.snapshotVersion.toMicroseconds()>=BI?!0:$.addedDocuments.size+$.modifiedDocuments.size+$.removedDocuments.size>0})(A,b,g)&&c.push(t.Pi.updateTargetData(s,b))}));let l=Qt(),h=ye();if(e.documentUpdates.forEach((g=>{e.resolvedLimboDocuments.has(g)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(s,g))})),c.push(GI(s,a,e.documentUpdates).next((g=>{l=g.ks,h=g.qs}))),!r.isEqual(ue.min())){let g=t.Pi.getLastRemoteSnapshotVersion(s).next((v=>t.Pi.setTargetsMetadata(s,s.currentSequenceNumber,r)));c.push(g)}return q.waitFor(c).next((()=>a.apply(s))).next((()=>t.localDocuments.getLocalViewOfDocuments(s,l,h))).next((()=>l))})).then((s=>(t.Ms=i,s)))}function GI(n,e,t){let r=ye(),i=ye();return t.forEach((s=>r=r.add(s))),e.getEntries(n,r).next((s=>{let a=Qt();return t.forEach(((c,l)=>{let h=s.get(c);l.isFoundDocument()!==h.isFoundDocument()&&(i=i.add(c)),l.isNoDocument()&&l.version.isEqual(ue.min())?(e.removeEntry(c,l.readTime),a=a.insert(c,l)):!h.isValidDocument()||l.version.compareTo(h.version)>0||l.version.compareTo(h.version)===0&&h.hasPendingWrites?(e.addEntry(l),a=a.insert(c,l)):J(Ll,"Ignoring outdated watch update for ",c,". Current version:",h.version," Watch version:",l.version)})),{ks:a,qs:i}}))}function $I(n,e){let t=le(n);return t.persistence.runTransaction("Get next mutation batch","readonly",(r=>(e===void 0&&(e=Rl),t.mutationQueue.getNextMutationBatchAfterBatchId(r,e))))}function KI(n,e){let t=le(n);return t.persistence.runTransaction("Allocate target","readwrite",(r=>{let i;return t.Pi.getTargetData(r,e).next((s=>s?(i=s,q.resolve(i)):t.Pi.allocateTargetId(r).next((a=>(i=new Gi(e,a,"TargetPurposeListen",r.currentSequenceNumber),t.Pi.addTargetData(r,i).next((()=>i)))))))})).then((r=>{let i=t.Ms.get(r.targetId);return(i===null||r.snapshotVersion.compareTo(i.snapshotVersion)>0)&&(t.Ms=t.Ms.insert(r.targetId,r),t.xs.set(e,r.targetId)),r}))}async function zu(n,e,t){let r=le(n),i=r.Ms.get(e),s=t?"readwrite":"readwrite-primary";try{t||await r.persistence.runTransaction("Release target",s,(a=>r.persistence.referenceDelegate.removeTarget(a,i)))}catch(a){if(!qr(a))throw a;J(Ll,`Failed to update sequence numbers for target ${e}: ${a}`)}r.Ms=r.Ms.remove(e),r.xs.delete(i.target)}function ep(n,e,t){let r=le(n),i=ue.min(),s=ye();return r.persistence.runTransaction("Execute query","readwrite",(a=>(function(l,h,g){let v=le(l),A=v.xs.get(g);return A!==void 0?q.resolve(v.Ms.get(A)):v.Pi.getTargetData(h,g)})(r,a,Vt(e)).next((c=>{if(c)return i=c.lastLimboFreeSnapshotVersion,r.Pi.getMatchingKeysForTargetId(a,c.targetId).next((l=>{s=l}))})).next((()=>r.Fs.getDocumentsMatchingQuery(a,e,t?i:ue.min(),t?s:ye()))).next((c=>(WI(r,sI(e),c),{documents:c,Qs:s})))))}function WI(n,e,t){let r=n.Os.get(e)||ue.min();t.forEach(((i,s)=>{s.readTime.compareTo(r)>0&&(r=s.readTime)})),n.Os.set(e,r)}/**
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
 */var ko=class{constructor(){this.activeTargetIds=hI()}zs(e){this.activeTargetIds=this.activeTargetIds.add(e)}js(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Gs(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}};var Gu=class{constructor(){this.Mo=new ko,this.xo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,r){}addLocalQueryTarget(e,t=!0){return t&&this.Mo.zs(e),this.xo[e]||"not-current"}updateQueryState(e,t,r){this.xo[e]=t}removeLocalQueryTarget(e){this.Mo.js(e)}isLocalQueryTarget(e){return this.Mo.activeTargetIds.has(e)}clearQueryState(e){delete this.xo[e]}getAllActiveQueryTargets(){return this.Mo.activeTargetIds}isActiveQueryTarget(e){return this.Mo.activeTargetIds.has(e)}start(){return this.Mo=new ko,Promise.resolve()}handleUserChange(e,t,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};/**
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
 */var $u=class{Oo(e){}shutdown(){}};/**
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
 */var tp="ConnectivityMonitor",Do=class{constructor(){this.No=()=>this.Bo(),this.Lo=()=>this.ko(),this.qo=[],this.Qo()}Oo(e){this.qo.push(e)}shutdown(){window.removeEventListener("online",this.No),window.removeEventListener("offline",this.Lo)}Qo(){window.addEventListener("online",this.No),window.addEventListener("offline",this.Lo)}Bo(){J(tp,"Network connectivity changed: AVAILABLE");for(let e of this.qo)e(0)}ko(){J(tp,"Network connectivity changed: UNAVAILABLE");for(let e of this.qo)e(1)}static v(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};/**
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
 */var ao=null;function Ku(){return ao===null?ao=(function(){return 268435456+Math.round(2147483648*Math.random())})():ao++,"0x"+ao.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Lc="RestConnection",HI={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"},Wu=class{get $o(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.Uo=t+"://"+e.host,this.Ko=`projects/${r}/databases/${i}`,this.Wo=this.databaseId.database===_o?`project_id=${r}`:`project_id=${r}&database_id=${i}`}Go(e,t,r,i,s){let a=Ku(),c=this.zo(e,t.toUriEncodedString());J(Lc,`Sending RPC '${e}' ${a}:`,c,r);let l={"google-cloud-resource-prefix":this.Ko,"x-goog-request-params":this.Wo};this.jo(l,i,s);let{host:h}=new URL(c),g=Rn(h);return this.Jo(e,c,l,r,g).then((v=>(J(Lc,`Received RPC '${e}' ${a}: `,v),v)),(v=>{throw vr(Lc,`RPC '${e}' ${a} failed with error: `,v,"url: ",c,"request:",r),v}))}Ho(e,t,r,i,s,a){return this.Go(e,t,r,i,s)}jo(e,t,r){e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+Ur})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach(((i,s)=>e[s]=i)),r&&r.headers.forEach(((i,s)=>e[s]=i))}zo(e,t){let r=HI[e];return`${this.Uo}/v1/${t}:${r}`}terminate(){}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Hu=class{constructor(e){this.Yo=e.Yo,this.Zo=e.Zo}Xo(e){this.e_=e}t_(e){this.n_=e}r_(e){this.i_=e}onMessage(e){this.s_=e}close(){this.Zo()}send(e){this.Yo(e)}o_(){this.e_()}__(){this.n_()}a_(e){this.i_(e)}u_(e){this.s_(e)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ze="WebChannelConnection",Qu=class extends Wu{constructor(e){super(e),this.c_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}Jo(e,t,r,i,s){let a=Ku();return new Promise(((c,l)=>{let h=new kc;h.setWithCredentials(!0),h.listenOnce(Dc.COMPLETE,(()=>{try{switch(h.getLastErrorCode()){case Ci.NO_ERROR:let v=h.getResponseJson();J(Ze,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(v)),c(v);break;case Ci.TIMEOUT:J(Ze,`RPC '${e}' ${a} timed out`),l(new W(M.DEADLINE_EXCEEDED,"Request time out"));break;case Ci.HTTP_ERROR:let A=h.getStatus();if(J(Ze,`RPC '${e}' ${a} failed with status:`,A,"response text:",h.getResponseText()),A>0){let b=h.getResponseJson();Array.isArray(b)&&(b=b[0]);let N=b?.error;if(N&&N.status&&N.message){let B=(function($){let V=$.toLowerCase().replace(/_/g,"-");return Object.values(M).indexOf(V)>=0?V:M.UNKNOWN})(N.status);l(new W(B,N.message))}else l(new W(M.UNKNOWN,"Server responded with status "+h.getStatus()))}else l(new W(M.UNAVAILABLE,"Connection failed."));break;default:ie(9055,{l_:e,streamId:a,h_:h.getLastErrorCode(),P_:h.getLastError()})}}finally{J(Ze,`RPC '${e}' ${a} completed.`)}}));let g=JSON.stringify(i);J(Ze,`RPC '${e}' ${a} sending request:`,i),h.send(t,"POST",g,r,15)}))}T_(e,t,r){let i=Ku(),s=[this.Uo,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=Oc(),c=xc(),l={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},h=this.longPollingOptions.timeoutSeconds;h!==void 0&&(l.longPollingTimeout=Math.round(1e3*h)),this.useFetchStreams&&(l.useFetchStreams=!0),this.jo(l.initMessageHeaders,t,r),l.encodeInitMessageHeaders=!0;let g=s.join("");J(Ze,`Creating RPC '${e}' stream ${i}: ${g}`,l);let v=a.createWebChannel(g,l);this.I_(v);let A=!1,b=!1,N=new Hu({Yo:U=>{b?J(Ze,`Not sending because RPC '${e}' stream ${i} is closed:`,U):(A||(J(Ze,`Opening RPC '${e}' stream ${i} transport.`),v.open(),A=!0),J(Ze,`RPC '${e}' stream ${i} sending:`,U),v.send(U))},Zo:()=>v.close()}),B=(U,$,V)=>{U.listen($,(F=>{try{V(F)}catch(L){setTimeout((()=>{throw L}),0)}}))};return B(v,fr.EventType.OPEN,(()=>{b||(J(Ze,`RPC '${e}' stream ${i} transport opened.`),N.o_())})),B(v,fr.EventType.CLOSE,(()=>{b||(b=!0,J(Ze,`RPC '${e}' stream ${i} transport closed`),N.a_(),this.E_(v))})),B(v,fr.EventType.ERROR,(U=>{b||(b=!0,vr(Ze,`RPC '${e}' stream ${i} transport errored. Name:`,U.name,"Message:",U.message),N.a_(new W(M.UNAVAILABLE,"The operation could not be completed")))})),B(v,fr.EventType.MESSAGE,(U=>{if(!b){let $=U.data[0];Ie(!!$,16349);let V=$,F=V?.error||V[0]?.error;if(F){J(Ze,`RPC '${e}' stream ${i} received error:`,F);let L=F.status,S=(function(d){let p=Ue[d];if(p!==void 0)return am(p)})(L),w=F.message;S===void 0&&(S=M.INTERNAL,w="Unknown error status: "+L+" with message "+F.message),b=!0,N.a_(new W(S,w)),v.close()}else J(Ze,`RPC '${e}' stream ${i} received:`,$),N.u_($)}})),B(c,Nc.STAT_EVENT,(U=>{U.stat===io.PROXY?J(Ze,`RPC '${e}' stream ${i} detected buffering proxy`):U.stat===io.NOPROXY&&J(Ze,`RPC '${e}' stream ${i} detected no buffering proxy`)})),setTimeout((()=>{N.__()}),0),N}terminate(){this.c_.forEach((e=>e.close())),this.c_=[]}I_(e){this.c_.push(e)}E_(e){this.c_=this.c_.filter((t=>t===e))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */function Mc(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Yo(n){return new _u(n,!0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Wi=class{constructor(e,t,r=1e3,i=1.5,s=6e4){this.Mi=e,this.timerId=t,this.d_=r,this.A_=i,this.R_=s,this.V_=0,this.m_=null,this.f_=Date.now(),this.reset()}reset(){this.V_=0}g_(){this.V_=this.R_}p_(e){this.cancel();let t=Math.floor(this.V_+this.y_()),r=Math.max(0,Date.now()-this.f_),i=Math.max(0,t-r);i>0&&J("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.V_} ms, delay with jitter: ${t} ms, last attempt: ${r} ms ago)`),this.m_=this.Mi.enqueueAfterDelay(this.timerId,i,(()=>(this.f_=Date.now(),e()))),this.V_*=this.A_,this.V_<this.d_&&(this.V_=this.d_),this.V_>this.R_&&(this.V_=this.R_)}w_(){this.m_!==null&&(this.m_.skipDelay(),this.m_=null)}cancel(){this.m_!==null&&(this.m_.cancel(),this.m_=null)}y_(){return(Math.random()-.5)*this.V_}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var np="PersistentStream",No=class{constructor(e,t,r,i,s,a,c,l){this.Mi=e,this.S_=r,this.b_=i,this.connection=s,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=c,this.listener=l,this.state=0,this.D_=0,this.C_=null,this.v_=null,this.stream=null,this.F_=0,this.M_=new Wi(e,t)}x_(){return this.state===1||this.state===5||this.O_()}O_(){return this.state===2||this.state===3}start(){this.F_=0,this.state!==4?this.auth():this.N_()}async stop(){this.x_()&&await this.close(0)}B_(){this.state=0,this.M_.reset()}L_(){this.O_()&&this.C_===null&&(this.C_=this.Mi.enqueueAfterDelay(this.S_,6e4,(()=>this.k_())))}q_(e){this.Q_(),this.stream.send(e)}async k_(){if(this.O_())return this.close(0)}Q_(){this.C_&&(this.C_.cancel(),this.C_=null)}U_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.Q_(),this.U_(),this.M_.cancel(),this.D_++,e!==4?this.M_.reset():t&&t.code===M.RESOURCE_EXHAUSTED?($t(t.toString()),$t("Using maximum backoff delay to prevent overloading the backend."),this.M_.g_()):t&&t.code===M.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.K_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.r_(t)}K_(){}auth(){this.state=1;let e=this.W_(this.D_),t=this.D_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([r,i])=>{this.D_===t&&this.G_(r,i)}),(r=>{e((()=>{let i=new W(M.UNKNOWN,"Fetching auth token failed: "+r.message);return this.z_(i)}))}))}G_(e,t){let r=this.W_(this.D_);this.stream=this.j_(e,t),this.stream.Xo((()=>{r((()=>this.listener.Xo()))})),this.stream.t_((()=>{r((()=>(this.state=2,this.v_=this.Mi.enqueueAfterDelay(this.b_,1e4,(()=>(this.O_()&&(this.state=3),Promise.resolve()))),this.listener.t_())))})),this.stream.r_((i=>{r((()=>this.z_(i)))})),this.stream.onMessage((i=>{r((()=>++this.F_==1?this.J_(i):this.onNext(i)))}))}N_(){this.state=5,this.M_.p_((async()=>{this.state=0,this.start()}))}z_(e){return J(np,`close with error: ${e}`),this.stream=null,this.close(4,e)}W_(e){return t=>{this.Mi.enqueueAndForget((()=>this.D_===e?t():(J(np,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}},Ju=class extends No{constructor(e,t,r,i,s,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,r,i,a),this.serializer=s}j_(e,t){return this.connection.T_("Listen",e,t)}J_(e){return this.onNext(e)}onNext(e){this.M_.reset();let t=RI(this.serializer,e),r=(function(s){if(!("targetChange"in s))return ue.min();let a=s.targetChange;return a.targetIds&&a.targetIds.length?ue.min():a.readTime?ht(a.readTime):ue.min()})(e);return this.listener.H_(t,r)}Y_(e){let t={};t.database=Iu(this.serializer),t.addTarget=(function(s,a){let c,l=a.target;if(c=ou(l)?{documents:CI(s,l)}:{query:kI(s,l).ft},c.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){c.resumeToken=cm(s,a.resumeToken);let h=yu(s,a.expectedCount);h!==null&&(c.expectedCount=h)}else if(a.snapshotVersion.compareTo(ue.min())>0){c.readTime=bo(s,a.snapshotVersion.toTimestamp());let h=yu(s,a.expectedCount);h!==null&&(c.expectedCount=h)}return c})(this.serializer,e);let r=NI(this.serializer,e);r&&(t.labels=r),this.q_(t)}Z_(e){let t={};t.database=Iu(this.serializer),t.removeTarget=e,this.q_(t)}},Yu=class extends No{constructor(e,t,r,i,s,a){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,r,i,a),this.serializer=s}get X_(){return this.F_>0}start(){this.lastStreamToken=void 0,super.start()}K_(){this.X_&&this.ea([])}j_(e,t){return this.connection.T_("Write",e,t)}J_(e){return Ie(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,Ie(!e.writeResults||e.writeResults.length===0,55816),this.listener.ta()}onNext(e){Ie(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.M_.reset();let t=PI(e.writeResults,e.commitTime),r=ht(e.commitTime);return this.listener.na(r,t)}ra(){let e={};e.database=Iu(this.serializer),this.q_(e)}ea(e){let t={streamToken:this.lastStreamToken,writes:e.map((r=>dm(this.serializer,r)))};this.q_(t)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xu=class{},Zu=class extends Xu{constructor(e,t,r,i){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=i,this.ia=!1}sa(){if(this.ia)throw new W(M.FAILED_PRECONDITION,"The client has already been terminated.")}Go(e,t,r,i){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([s,a])=>this.connection.Go(e,wu(t,r),i,s,a))).catch((s=>{throw s.name==="FirebaseError"?(s.code===M.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),s):new W(M.UNKNOWN,s.toString())}))}Ho(e,t,r,i,s){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([a,c])=>this.connection.Ho(e,wu(t,r),i,a,c,s))).catch((a=>{throw a.name==="FirebaseError"?(a.code===M.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new W(M.UNKNOWN,a.toString())}))}terminate(){this.ia=!0,this.connection.terminate()}},el=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.oa=0,this._a=null,this.aa=!0}ua(){this.oa===0&&(this.ca("Unknown"),this._a=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this._a=null,this.la("Backend didn't respond within 10 seconds."),this.ca("Offline"),Promise.resolve()))))}ha(e){this.state==="Online"?this.ca("Unknown"):(this.oa++,this.oa>=1&&(this.Pa(),this.la(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ca("Offline")))}set(e){this.Pa(),this.oa=0,e==="Online"&&(this.aa=!1),this.ca(e)}ca(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}la(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.aa?($t(t),this.aa=!1):J("OnlineStateTracker",t)}Pa(){this._a!==null&&(this._a.cancel(),this._a=null)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Hn="RemoteStore",tl=class{constructor(e,t,r,i,s){this.localStore=e,this.datastore=t,this.asyncQueue=r,this.remoteSyncer={},this.Ta=[],this.Ia=new Map,this.Ea=new Set,this.da=[],this.Aa=s,this.Aa.Oo((a=>{r.enqueueAndForget((async()=>{Jn(this)&&(J(Hn,"Restarting streams for network reachability change."),await(async function(l){let h=le(l);h.Ea.add(4),await es(h),h.Ra.set("Unknown"),h.Ea.delete(4),await Xo(h)})(this))}))})),this.Ra=new el(r,i)}};async function Xo(n){if(Jn(n))for(let e of n.da)await e(!0)}async function es(n){for(let e of n.da)await e(!1)}function wm(n,e){let t=le(n);t.Ia.has(e.targetId)||(t.Ia.set(e.targetId,e),Bl(t)?Ul(t):jr(t).O_()&&Fl(t,e))}function Ml(n,e){let t=le(n),r=jr(t);t.Ia.delete(e),r.O_()&&Im(t,e),t.Ia.size===0&&(r.O_()?r.L_():Jn(t)&&t.Ra.set("Unknown"))}function Fl(n,e){if(n.Va.Ue(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(ue.min())>0){let t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}jr(n).Y_(e)}function Im(n,e){n.Va.Ue(e),jr(n).Z_(e)}function Ul(n){n.Va=new gu({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),At:e=>n.Ia.get(e)||null,ht:()=>n.datastore.serializer.databaseId}),jr(n).start(),n.Ra.ua()}function Bl(n){return Jn(n)&&!jr(n).x_()&&n.Ia.size>0}function Jn(n){return le(n).Ea.size===0}function vm(n){n.Va=void 0}async function QI(n){n.Ra.set("Online")}async function JI(n){n.Ia.forEach(((e,t)=>{Fl(n,e)}))}async function YI(n,e){vm(n),Bl(n)?(n.Ra.ha(e),Ul(n)):n.Ra.set("Unknown")}async function XI(n,e,t){if(n.Ra.set("Online"),e instanceof To&&e.state===2&&e.cause)try{await(async function(i,s){let a=s.cause;for(let c of s.targetIds)i.Ia.has(c)&&(await i.remoteSyncer.rejectListen(c,a),i.Ia.delete(c),i.Va.removeTarget(c))})(n,e)}catch(r){J(Hn,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await xo(n,r)}else if(e instanceof wr?n.Va.Ze(e):e instanceof Eo?n.Va.st(e):n.Va.tt(e),!t.isEqual(ue.min()))try{let r=await ym(n.localStore);t.compareTo(r)>=0&&await(function(s,a){let c=s.Va.Tt(a);return c.targetChanges.forEach(((l,h)=>{if(l.resumeToken.approximateByteSize()>0){let g=s.Ia.get(h);g&&s.Ia.set(h,g.withResumeToken(l.resumeToken,a))}})),c.targetMismatches.forEach(((l,h)=>{let g=s.Ia.get(l);if(!g)return;s.Ia.set(l,g.withResumeToken(et.EMPTY_BYTE_STRING,g.snapshotVersion)),Im(s,l);let v=new Gi(g.target,l,h,g.sequenceNumber);Fl(s,v)})),s.remoteSyncer.applyRemoteEvent(c)})(n,t)}catch(r){J(Hn,"Failed to raise snapshot:",r),await xo(n,r)}}async function xo(n,e,t){if(!qr(e))throw e;n.Ea.add(1),await es(n),n.Ra.set("Offline"),t||(t=()=>ym(n.localStore)),n.asyncQueue.enqueueRetryable((async()=>{J(Hn,"Retrying IndexedDB access"),await t(),n.Ea.delete(1),await Xo(n)}))}function Em(n,e){return e().catch((t=>xo(n,t,e)))}async function Zo(n){let e=le(n),t=_n(e),r=e.Ta.length>0?e.Ta[e.Ta.length-1].batchId:Rl;for(;ZI(e);)try{let i=await $I(e.localStore,r);if(i===null){e.Ta.length===0&&t.L_();break}r=i.batchId,ev(e,i)}catch(i){await xo(e,i)}Tm(e)&&Am(e)}function ZI(n){return Jn(n)&&n.Ta.length<10}function ev(n,e){n.Ta.push(e);let t=_n(n);t.O_()&&t.X_&&t.ea(e.mutations)}function Tm(n){return Jn(n)&&!_n(n).x_()&&n.Ta.length>0}function Am(n){_n(n).start()}async function tv(n){_n(n).ra()}async function nv(n){let e=_n(n);for(let t of n.Ta)e.ea(t.mutations)}async function rv(n,e,t){let r=n.Ta.shift(),i=du.from(r,e,t);await Em(n,(()=>n.remoteSyncer.applySuccessfulWrite(i))),await Zo(n)}async function iv(n,e){e&&_n(n).X_&&await(async function(r,i){if((function(a){return om(a)&&a!==M.ABORTED})(i.code)){let s=r.Ta.shift();_n(r).B_(),await Em(r,(()=>r.remoteSyncer.rejectFailedWrite(s.batchId,i))),await Zo(r)}})(n,e),Tm(n)&&Am(n)}async function rp(n,e){let t=le(n);t.asyncQueue.verifyOperationInProgress(),J(Hn,"RemoteStore received new credentials");let r=Jn(t);t.Ea.add(3),await es(t),r&&t.Ra.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ea.delete(3),await Xo(t)}async function sv(n,e){let t=le(n);e?(t.Ea.delete(2),await Xo(t)):e||(t.Ea.add(2),await es(t),t.Ra.set("Unknown"))}function jr(n){return n.ma||(n.ma=(function(t,r,i){let s=le(t);return s.sa(),new Ju(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)})(n.datastore,n.asyncQueue,{Xo:QI.bind(null,n),t_:JI.bind(null,n),r_:YI.bind(null,n),H_:XI.bind(null,n)}),n.da.push((async e=>{e?(n.ma.B_(),Bl(n)?Ul(n):n.Ra.set("Unknown")):(await n.ma.stop(),vm(n))}))),n.ma}function _n(n){return n.fa||(n.fa=(function(t,r,i){let s=le(t);return s.sa(),new Yu(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)})(n.datastore,n.asyncQueue,{Xo:()=>Promise.resolve(),t_:tv.bind(null,n),r_:iv.bind(null,n),ta:nv.bind(null,n),na:rv.bind(null,n)}),n.da.push((async e=>{e?(n.fa.B_(),await Zo(n)):(await n.fa.stop(),n.Ta.length>0&&(J(Hn,`Stopping write stream with ${n.Ta.length} pending writes`),n.Ta=[]))}))),n.fa}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var nl=class n{constructor(e,t,r,i,s){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=r,this.op=i,this.removalCallback=s,this.deferred=new It,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((a=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,t,r,i,s){let a=Date.now()+r,c=new n(e,t,a,i,s);return c.start(r),c}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new W(M.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function ql(n,e){if($t("AsyncQueue",`${e}: ${n}`),qr(n))return new W(M.UNAVAILABLE,`${e}: ${n}`);throw n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Oo=class n{static emptySet(e){return new n(e.comparator)}constructor(e){this.comparator=e?(t,r)=>e(t,r)||se.comparator(t.key,r.key):(t,r)=>se.comparator(t.key,r.key),this.keyedMap=ki(),this.sortedSet=new Ve(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((t,r)=>(e(t),!1)))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;t.hasNext();){let i=t.getNext().key,s=r.getNext().key;if(!i.isEqual(s))return!1}return!0}toString(){let e=[];return this.forEach((t=>{e.push(t.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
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
 */var Vo=class{constructor(){this.ga=new Ve(se.comparator)}track(e){let t=e.doc.key,r=this.ga.get(t);r?e.type!==0&&r.type===3?this.ga=this.ga.insert(t,e):e.type===3&&r.type!==1?this.ga=this.ga.insert(t,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.ga=this.ga.insert(t,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.ga=this.ga.insert(t,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.ga=this.ga.remove(t):e.type===1&&r.type===2?this.ga=this.ga.insert(t,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.ga=this.ga.insert(t,{type:2,doc:e.doc}):ie(63341,{Rt:e,pa:r}):this.ga=this.ga.insert(t,e)}ya(){let e=[];return this.ga.inorderTraversal(((t,r)=>{e.push(r)})),e}},Nr=class n{constructor(e,t,r,i,s,a,c,l,h){this.query=e,this.docs=t,this.oldDocs=r,this.docChanges=i,this.mutatedKeys=s,this.fromCache=a,this.syncStateChanged=c,this.excludesMetadataChanges=l,this.hasCachedResults=h}static fromInitialDocuments(e,t,r,i,s){let a=[];return t.forEach((c=>{a.push({type:0,doc:c})})),new n(e,t,Oo.emptySet(t),a,r,i,!0,!1,s)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Qo(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,r=e.docChanges;if(t.length!==r.length)return!1;for(let i=0;i<t.length;i++)if(t[i].type!==r[i].type||!t[i].doc.isEqual(r[i].doc))return!1;return!0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rl=class{constructor(){this.wa=void 0,this.Sa=[]}ba(){return this.Sa.some((e=>e.Da()))}},il=class{constructor(){this.queries=ip(),this.onlineState="Unknown",this.Ca=new Set}terminate(){(function(t,r){let i=le(t),s=i.queries;i.queries=ip(),s.forEach(((a,c)=>{for(let l of c.Sa)l.onError(r)}))})(this,new W(M.ABORTED,"Firestore shutting down"))}};function ip(){return new Ht((n=>Hp(n)),Qo)}async function jl(n,e){let t=le(n),r=3,i=e.query,s=t.queries.get(i);s?!s.ba()&&e.Da()&&(r=2):(s=new rl,r=e.Da()?0:1);try{switch(r){case 0:s.wa=await t.onListen(i,!0);break;case 1:s.wa=await t.onListen(i,!1);break;case 2:await t.onFirstRemoteStoreListen(i)}}catch(a){let c=ql(a,`Initialization of query '${mr(e.query)}' failed`);return void e.onError(c)}t.queries.set(i,s),s.Sa.push(e),e.va(t.onlineState),s.wa&&e.Fa(s.wa)&&Gl(t)}async function zl(n,e){let t=le(n),r=e.query,i=3,s=t.queries.get(r);if(s){let a=s.Sa.indexOf(e);a>=0&&(s.Sa.splice(a,1),s.Sa.length===0?i=e.Da()?0:1:!s.ba()&&e.Da()&&(i=2))}switch(i){case 0:return t.queries.delete(r),t.onUnlisten(r,!0);case 1:return t.queries.delete(r),t.onUnlisten(r,!1);case 2:return t.onLastRemoteStoreUnlisten(r);default:return}}function ov(n,e){let t=le(n),r=!1;for(let i of e){let s=i.query,a=t.queries.get(s);if(a){for(let c of a.Sa)c.Fa(i)&&(r=!0);a.wa=i}}r&&Gl(t)}function av(n,e,t){let r=le(n),i=r.queries.get(e);if(i)for(let s of i.Sa)s.onError(t);r.queries.delete(e)}function Gl(n){n.Ca.forEach((e=>{e.next()}))}var sl,sp;(sp=sl||(sl={})).Ma="default",sp.Cache="cache";var Hi=class{constructor(e,t,r){this.query=e,this.xa=t,this.Oa=!1,this.Na=null,this.onlineState="Unknown",this.options=r||{}}Fa(e){if(!this.options.includeMetadataChanges){let r=[];for(let i of e.docChanges)i.type!==3&&r.push(i);e=new Nr(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.Oa?this.Ba(e)&&(this.xa.next(e),t=!0):this.La(e,this.onlineState)&&(this.ka(e),t=!0),this.Na=e,t}onError(e){this.xa.error(e)}va(e){this.onlineState=e;let t=!1;return this.Na&&!this.Oa&&this.La(this.Na,e)&&(this.ka(this.Na),t=!0),t}La(e,t){if(!e.fromCache||!this.Da())return!0;let r=t!=="Offline";return(!this.options.qa||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Ba(e){if(e.docChanges.length>0)return!0;let t=this.Na&&this.Na.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}ka(e){e=Nr.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.Oa=!0,this.xa.next(e)}Da(){return this.options.source!==sl.Cache}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var Lo=class{constructor(e){this.key=e}},Mo=class{constructor(e){this.key=e}},ol=class{constructor(e,t){this.query=e,this.Ya=t,this.Za=null,this.hasCachedResults=!1,this.current=!1,this.Xa=ye(),this.mutatedKeys=ye(),this.eu=Qp(e),this.tu=new Oo(this.eu)}get nu(){return this.Ya}ru(e,t){let r=t?t.iu:new Vo,i=t?t.tu:this.tu,s=t?t.mutatedKeys:this.mutatedKeys,a=i,c=!1,l=this.query.limitType==="F"&&i.size===this.query.limit?i.last():null,h=this.query.limitType==="L"&&i.size===this.query.limit?i.first():null;if(e.inorderTraversal(((g,v)=>{let A=i.get(g),b=Jo(this.query,v)?v:null,N=!!A&&this.mutatedKeys.has(A.key),B=!!b&&(b.hasLocalMutations||this.mutatedKeys.has(b.key)&&b.hasCommittedMutations),U=!1;A&&b?A.data.isEqual(b.data)?N!==B&&(r.track({type:3,doc:b}),U=!0):this.su(A,b)||(r.track({type:2,doc:b}),U=!0,(l&&this.eu(b,l)>0||h&&this.eu(b,h)<0)&&(c=!0)):!A&&b?(r.track({type:0,doc:b}),U=!0):A&&!b&&(r.track({type:1,doc:A}),U=!0,(l||h)&&(c=!0)),U&&(b?(a=a.add(b),s=B?s.add(g):s.delete(g)):(a=a.delete(g),s=s.delete(g)))})),this.query.limit!==null)for(;a.size>this.query.limit;){let g=this.query.limitType==="F"?a.last():a.first();a=a.delete(g.key),s=s.delete(g.key),r.track({type:1,doc:g})}return{tu:a,iu:r,Cs:c,mutatedKeys:s}}su(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,r,i){let s=this.tu;this.tu=e.tu,this.mutatedKeys=e.mutatedKeys;let a=e.iu.ya();a.sort(((g,v)=>(function(b,N){let B=U=>{switch(U){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return ie(20277,{Rt:U})}};return B(b)-B(N)})(g.type,v.type)||this.eu(g.doc,v.doc))),this.ou(r),i=i??!1;let c=t&&!i?this._u():[],l=this.Xa.size===0&&this.current&&!i?1:0,h=l!==this.Za;return this.Za=l,a.length!==0||h?{snapshot:new Nr(this.query,e.tu,s,a,e.mutatedKeys,l===0,h,!1,!!r&&r.resumeToken.approximateByteSize()>0),au:c}:{au:c}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({tu:this.tu,iu:new Vo,mutatedKeys:this.mutatedKeys,Cs:!1},!1)):{au:[]}}uu(e){return!this.Ya.has(e)&&!!this.tu.has(e)&&!this.tu.get(e).hasLocalMutations}ou(e){e&&(e.addedDocuments.forEach((t=>this.Ya=this.Ya.add(t))),e.modifiedDocuments.forEach((t=>{})),e.removedDocuments.forEach((t=>this.Ya=this.Ya.delete(t))),this.current=e.current)}_u(){if(!this.current)return[];let e=this.Xa;this.Xa=ye(),this.tu.forEach((r=>{this.uu(r.key)&&(this.Xa=this.Xa.add(r.key))}));let t=[];return e.forEach((r=>{this.Xa.has(r)||t.push(new Mo(r))})),this.Xa.forEach((r=>{e.has(r)||t.push(new Lo(r))})),t}cu(e){this.Ya=e.Qs,this.Xa=ye();let t=this.ru(e.documents);return this.applyChanges(t,!0)}lu(){return Nr.fromInitialDocuments(this.query,this.tu,this.mutatedKeys,this.Za===0,this.hasCachedResults)}},$l="SyncEngine",al=class{constructor(e,t,r){this.query=e,this.targetId=t,this.view=r}},cl=class{constructor(e){this.key=e,this.hu=!1}},ul=class{constructor(e,t,r,i,s,a){this.localStore=e,this.remoteStore=t,this.eventManager=r,this.sharedClientState=i,this.currentUser=s,this.maxConcurrentLimboResolutions=a,this.Pu={},this.Tu=new Ht((c=>Hp(c)),Qo),this.Iu=new Map,this.Eu=new Set,this.du=new Ve(se.comparator),this.Au=new Map,this.Ru=new Ki,this.Vu={},this.mu=new Map,this.fu=$i.cr(),this.onlineState="Unknown",this.gu=void 0}get isPrimaryClient(){return this.gu===!0}};async function cv(n,e,t=!0){let r=km(n),i,s=r.Tu.get(e);return s?(r.sharedClientState.addLocalQueryTarget(s.targetId),i=s.view.lu()):i=await bm(r,e,t,!0),i}async function uv(n,e){let t=km(n);await bm(t,e,!0,!1)}async function bm(n,e,t,r){let i=await KI(n.localStore,Vt(e)),s=i.targetId,a=n.sharedClientState.addLocalQueryTarget(s,t),c;return r&&(c=await lv(n,e,s,a==="current",i.resumeToken)),n.isPrimaryClient&&t&&wm(n.remoteStore,i),c}async function lv(n,e,t,r,i){n.pu=(v,A,b)=>(async function(B,U,$,V){let F=U.view.ru($);F.Cs&&(F=await ep(B.localStore,U.query,!1).then((({documents:m})=>U.view.ru(m,F))));let L=V&&V.targetChanges.get(U.targetId),S=V&&V.targetMismatches.get(U.targetId)!=null,w=U.view.applyChanges(F,B.isPrimaryClient,L,S);return ap(B,U.targetId,w.au),w.snapshot})(n,v,A,b);let s=await ep(n.localStore,e,!0),a=new ol(e,s.Qs),c=a.ru(s.documents),l=zi.createSynthesizedTargetChangeForCurrentChange(t,r&&n.onlineState!=="Offline",i),h=a.applyChanges(c,n.isPrimaryClient,l);ap(n,t,h.au);let g=new al(e,t,a);return n.Tu.set(e,g),n.Iu.has(t)?n.Iu.get(t).push(e):n.Iu.set(t,[e]),h.snapshot}async function hv(n,e,t){let r=le(n),i=r.Tu.get(e),s=r.Iu.get(i.targetId);if(s.length>1)return r.Iu.set(i.targetId,s.filter((a=>!Qo(a,e)))),void r.Tu.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(i.targetId),r.sharedClientState.isActiveQueryTarget(i.targetId)||await zu(r.localStore,i.targetId,!1).then((()=>{r.sharedClientState.clearQueryState(i.targetId),t&&Ml(r.remoteStore,i.targetId),ll(r,i.targetId)})).catch(Br)):(ll(r,i.targetId),await zu(r.localStore,i.targetId,!0))}async function dv(n,e){let t=le(n),r=t.Tu.get(e),i=t.Iu.get(r.targetId);t.isPrimaryClient&&i.length===1&&(t.sharedClientState.removeLocalQueryTarget(r.targetId),Ml(t.remoteStore,r.targetId))}async function fv(n,e,t){let r=Iv(n);try{let i=await(function(a,c){let l=le(a),h=Pe.now(),g=c.reduce(((b,N)=>b.add(N.key)),ye()),v,A;return l.persistence.runTransaction("Locally write mutations","readwrite",(b=>{let N=Qt(),B=ye();return l.Ns.getEntries(b,g).next((U=>{N=U,N.forEach((($,V)=>{V.isValidDocument()||(B=B.add($))}))})).next((()=>l.localDocuments.getOverlayedDocuments(b,N))).next((U=>{v=U;let $=[];for(let V of c){let F=_I(V,v.get(V.key).overlayedDocument);F!=null&&$.push(new Mt(V.key,F,qp(F.value.mapValue),yt.exists(!0)))}return l.mutationQueue.addMutationBatch(b,h,$,c)})).next((U=>{A=U;let $=U.applyToLocalDocumentSet(v,B);return l.documentOverlayCache.saveOverlays(b,U.batchId,$)}))})).then((()=>({batchId:A.batchId,changes:Yp(v)})))})(r.localStore,e);r.sharedClientState.addPendingMutation(i.batchId),(function(a,c,l){let h=a.Vu[a.currentUser.toKey()];h||(h=new Ve(_e)),h=h.insert(c,l),a.Vu[a.currentUser.toKey()]=h})(r,i.batchId,t),await ts(r,i.changes),await Zo(r.remoteStore)}catch(i){let s=ql(i,"Failed to persist write");t.reject(s)}}async function Sm(n,e){let t=le(n);try{let r=await zI(t.localStore,e);e.targetChanges.forEach(((i,s)=>{let a=t.Au.get(s);a&&(Ie(i.addedDocuments.size+i.modifiedDocuments.size+i.removedDocuments.size<=1,22616),i.addedDocuments.size>0?a.hu=!0:i.modifiedDocuments.size>0?Ie(a.hu,14607):i.removedDocuments.size>0&&(Ie(a.hu,42227),a.hu=!1))})),await ts(t,r,e)}catch(r){await Br(r)}}function op(n,e,t){let r=le(n);if(r.isPrimaryClient&&t===0||!r.isPrimaryClient&&t===1){let i=[];r.Tu.forEach(((s,a)=>{let c=a.view.va(e);c.snapshot&&i.push(c.snapshot)})),(function(a,c){let l=le(a);l.onlineState=c;let h=!1;l.queries.forEach(((g,v)=>{for(let A of v.Sa)A.va(c)&&(h=!0)})),h&&Gl(l)})(r.eventManager,e),i.length&&r.Pu.H_(i),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function pv(n,e,t){let r=le(n);r.sharedClientState.updateQueryState(e,"rejected",t);let i=r.Au.get(e),s=i&&i.key;if(s){let a=new Ve(se.comparator);a=a.insert(s,dt.newNoDocument(s,ue.min()));let c=ye().add(s),l=new vo(ue.min(),new Map,new Ve(_e),a,c);await Sm(r,l),r.du=r.du.remove(s),r.Au.delete(e),Kl(r)}else await zu(r.localStore,e,!1).then((()=>ll(r,e,t))).catch(Br)}async function mv(n,e){let t=le(n),r=e.batch.batchId;try{let i=await jI(t.localStore,e);Pm(t,r,null),Rm(t,r),t.sharedClientState.updateMutationState(r,"acknowledged"),await ts(t,i)}catch(i){await Br(i)}}async function gv(n,e,t){let r=le(n);try{let i=await(function(a,c){let l=le(a);return l.persistence.runTransaction("Reject batch","readwrite-primary",(h=>{let g;return l.mutationQueue.lookupMutationBatch(h,c).next((v=>(Ie(v!==null,37113),g=v.keys(),l.mutationQueue.removeMutationBatch(h,v)))).next((()=>l.mutationQueue.performConsistencyCheck(h))).next((()=>l.documentOverlayCache.removeOverlaysForBatchId(h,g,c))).next((()=>l.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(h,g))).next((()=>l.localDocuments.getDocuments(h,g)))}))})(r.localStore,e);Pm(r,e,t),Rm(r,e),r.sharedClientState.updateMutationState(e,"rejected",t),await ts(r,i)}catch(i){await Br(i)}}function Rm(n,e){(n.mu.get(e)||[]).forEach((t=>{t.resolve()})),n.mu.delete(e)}function Pm(n,e,t){let r=le(n),i=r.Vu[r.currentUser.toKey()];if(i){let s=i.get(e);s&&(t?s.reject(t):s.resolve(),i=i.remove(e)),r.Vu[r.currentUser.toKey()]=i}}function ll(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(let r of n.Iu.get(e))n.Tu.delete(r),t&&n.Pu.yu(r,t);n.Iu.delete(e),n.isPrimaryClient&&n.Ru.jr(e).forEach((r=>{n.Ru.containsKey(r)||Cm(n,r)}))}function Cm(n,e){n.Eu.delete(e.path.canonicalString());let t=n.du.get(e);t!==null&&(Ml(n.remoteStore,t),n.du=n.du.remove(e),n.Au.delete(t),Kl(n))}function ap(n,e,t){for(let r of t)r instanceof Lo?(n.Ru.addReference(r.key,e),_v(n,r)):r instanceof Mo?(J($l,"Document no longer in limbo: "+r.key),n.Ru.removeReference(r.key,e),n.Ru.containsKey(r.key)||Cm(n,r.key)):ie(19791,{wu:r})}function _v(n,e){let t=e.key,r=t.path.canonicalString();n.du.get(t)||n.Eu.has(r)||(J($l,"New document in limbo: "+t),n.Eu.add(r),Kl(n))}function Kl(n){for(;n.Eu.size>0&&n.du.size<n.maxConcurrentLimboResolutions;){let e=n.Eu.values().next().value;n.Eu.delete(e);let t=new se(Re.fromString(e)),r=n.fu.next();n.Au.set(r,new cl(t)),n.du=n.du.insert(t,r),wm(n.remoteStore,new Gi(Vt(Ho(t.path)),r,"TargetPurposeLimboResolution",Tr.ce))}}async function ts(n,e,t){let r=le(n),i=[],s=[],a=[];r.Tu.isEmpty()||(r.Tu.forEach(((c,l)=>{a.push(r.pu(l,e,t).then((h=>{if((h||t)&&r.isPrimaryClient){let g=h?!h.fromCache:t?.targetChanges.get(l.targetId)?.current;r.sharedClientState.updateQueryState(l.targetId,g?"current":"not-current")}if(h){i.push(h);let g=Uu.As(l.targetId,h);s.push(g)}})))})),await Promise.all(a),r.Pu.H_(i),await(async function(l,h){let g=le(l);try{await g.persistence.runTransaction("notifyLocalViewChanges","readwrite",(v=>q.forEach(h,(A=>q.forEach(A.Es,(b=>g.persistence.referenceDelegate.addReference(v,A.targetId,b))).next((()=>q.forEach(A.ds,(b=>g.persistence.referenceDelegate.removeReference(v,A.targetId,b)))))))))}catch(v){if(!qr(v))throw v;J(Ll,"Failed to update sequence numbers: "+v)}for(let v of h){let A=v.targetId;if(!v.fromCache){let b=g.Ms.get(A),N=b.snapshotVersion,B=b.withLastLimboFreeSnapshotVersion(N);g.Ms=g.Ms.insert(A,B)}}})(r.localStore,s))}async function yv(n,e){let t=le(n);if(!t.currentUser.isEqual(e)){J($l,"User change. New user:",e.toKey());let r=await _m(t.localStore,e);t.currentUser=e,(function(s,a){s.mu.forEach((c=>{c.forEach((l=>{l.reject(new W(M.CANCELLED,a))}))})),s.mu.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await ts(t,r.Ls)}}function wv(n,e){let t=le(n),r=t.Au.get(e);if(r&&r.hu)return ye().add(r.key);{let i=ye(),s=t.Iu.get(e);if(!s)return i;for(let a of s){let c=t.Tu.get(a);i=i.unionWith(c.view.nu)}return i}}function km(n){let e=le(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=Sm.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=wv.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=pv.bind(null,e),e.Pu.H_=ov.bind(null,e.eventManager),e.Pu.yu=av.bind(null,e.eventManager),e}function Iv(n){let e=le(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=mv.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=gv.bind(null,e),e}var xr=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Yo(e.databaseInfo.databaseId),this.sharedClientState=this.Du(e),this.persistence=this.Cu(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Fu(e,this.localStore),this.indexBackfillerScheduler=this.Mu(e,this.localStore)}Fu(e,t){return null}Mu(e,t){return null}vu(e){return qI(this.persistence,new qu,e.initialUser,this.serializer)}Cu(e){return new Po(Fu.mi,this.serializer)}Du(e){return new Gu}async terminate(){this.gcScheduler?.stop(),this.indexBackfillerScheduler?.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};xr.provider={build:()=>new xr};var hl=class extends xr{constructor(e){super(),this.cacheSizeBytes=e}Fu(e,t){Ie(this.persistence.referenceDelegate instanceof Co,46915);let r=this.persistence.referenceDelegate.garbageCollector;return new bu(r,e.asyncQueue,t)}Cu(e){let t=this.cacheSizeBytes!==void 0?_t.withCacheSize(this.cacheSizeBytes):_t.DEFAULT;return new Po((r=>Co.mi(r,t)),this.serializer)}};var Qi=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>op(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=yv.bind(null,this.syncEngine),await sv(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new il})()}createDatastore(e){let t=Yo(e.databaseInfo.databaseId),r=(function(s){return new Qu(s)})(e.databaseInfo);return(function(s,a,c,l){return new Zu(s,a,c,l)})(e.authCredentials,e.appCheckCredentials,r,t)}createRemoteStore(e){return(function(r,i,s,a,c){return new tl(r,i,s,a,c)})(this.localStore,this.datastore,e.asyncQueue,(t=>op(this.syncEngine,t,0)),(function(){return Do.v()?new Do:new $u})())}createSyncEngine(e,t){return(function(i,s,a,c,l,h,g){let v=new ul(i,s,a,c,l,h);return g&&(v.gu=!0),v})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){await(async function(t){let r=le(t);J(Hn,"RemoteStore shutting down."),r.Ea.add(5),await es(r),r.Aa.shutdown(),r.Ra.set("Unknown")})(this.remoteStore),this.datastore?.terminate(),this.eventManager?.terminate()}};Qi.provider={build:()=>new Qi};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var Ji=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Ou(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Ou(this.observer.error,e):$t("Uncaught Error in snapshot listener:",e.toString()))}Nu(){this.muted=!0}Ou(e,t){setTimeout((()=>{this.muted||e(t)}),0)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var dl=class{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new W(M.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;let t=await(async function(i,s){let a=le(i),c={documents:s.map((v=>So(a.serializer,v)))},l=await a.Ho("BatchGetDocuments",a.serializer.databaseId,Re.emptyPath(),c,s.length),h=new Map;l.forEach((v=>{let A=SI(a.serializer,v);h.set(A.key.toString(),A)}));let g=[];return s.forEach((v=>{let A=h.get(v.toString());Ie(!!A,55234,{key:v}),g.push(A)})),g})(this.datastore,e);return t.forEach((r=>this.recordVersion(r))),t}set(e,t){this.write(t.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,t){try{this.write(t.toMutation(e,this.preconditionForUpdate(e)))}catch(r){this.lastTransactionError=r}this.writtenDocs.add(e.toString())}delete(e){this.write(new ji(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;let e=this.readVersions;this.mutations.forEach((t=>{e.delete(t.key.toString())})),e.forEach(((t,r)=>{let i=se.fromPath(r);this.mutations.push(new Io(i,this.precondition(i)))})),await(async function(r,i){let s=le(r),a={writes:i.map((c=>dm(s.serializer,c)))};await s.Go("Commit",s.serializer.databaseId,Re.emptyPath(),a)})(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let t;if(e.isFoundDocument())t=e.version;else{if(!e.isNoDocument())throw ie(50498,{Gu:e.constructor.name});t=ue.min()}let r=this.readVersions.get(e.key.toString());if(r){if(!t.isEqual(r))throw new W(M.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),t)}precondition(e){let t=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&t?t.isEqual(ue.min())?yt.exists(!1):yt.updateTime(t):yt.none()}preconditionForUpdate(e){let t=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&t){if(t.isEqual(ue.min()))throw new W(M.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return yt.updateTime(t)}return yt.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}};/**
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
 */var fl=class{constructor(e,t,r,i,s){this.asyncQueue=e,this.datastore=t,this.options=r,this.updateFunction=i,this.deferred=s,this.zu=r.maxAttempts,this.M_=new Wi(this.asyncQueue,"transaction_retry")}ju(){this.zu-=1,this.Ju()}Ju(){this.M_.p_((async()=>{let e=new dl(this.datastore),t=this.Hu(e);t&&t.then((r=>{this.asyncQueue.enqueueAndForget((()=>e.commit().then((()=>{this.deferred.resolve(r)})).catch((i=>{this.Yu(i)}))))})).catch((r=>{this.Yu(r)}))}))}Hu(e){try{let t=this.updateFunction(e);return!Zi(t)&&t.catch&&t.then?t:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(t){return this.deferred.reject(t),null}}Yu(e){this.zu>0&&this.Zu(e)?(this.zu-=1,this.asyncQueue.enqueueAndForget((()=>(this.Ju(),Promise.resolve())))):this.deferred.reject(e)}Zu(e){if(e?.name==="FirebaseError"){let t=e.code;return t==="aborted"||t==="failed-precondition"||t==="already-exists"||!om(t)}return!1}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var yn="FirestoreClient",pl=class{constructor(e,t,r,i,s){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=r,this.databaseInfo=i,this.user=Qe.UNAUTHENTICATED,this.clientId=Mi.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=s,this.authCredentials.start(r,(async a=>{J(yn,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a})),this.appCheckCredentials.start(r,(a=>(J(yn,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new It;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let r=ql(t,"Failed to shutdown persistence");e.reject(r)}})),e.promise}};async function Fc(n,e){n.asyncQueue.verifyOperationInProgress(),J(yn,"Initializing OfflineComponentProvider");let t=n.configuration;await e.initialize(t);let r=t.initialUser;n.setCredentialChangeListener((async i=>{r.isEqual(i)||(await _m(e.localStore,i),r=i)})),e.persistence.setDatabaseDeletedListener((()=>n.terminate())),n._offlineComponents=e}async function cp(n,e){n.asyncQueue.verifyOperationInProgress();let t=await vv(n);J(yn,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener((r=>rp(e.remoteStore,r))),n.setAppCheckTokenChangeListener(((r,i)=>rp(e.remoteStore,i))),n._onlineComponents=e}async function vv(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){J(yn,"Using user provided OfflineComponentProvider");try{await Fc(n,n._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!(function(i){return i.name==="FirebaseError"?i.code===M.FAILED_PRECONDITION||i.code===M.UNIMPLEMENTED:!(typeof DOMException<"u"&&i instanceof DOMException)||i.code===22||i.code===20||i.code===11})(t))throw t;vr("Error using user provided cache. Falling back to memory cache: "+t),await Fc(n,new xr)}}else J(yn,"Using default OfflineComponentProvider"),await Fc(n,new hl(void 0));return n._offlineComponents}async function Wl(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(J(yn,"Using user provided OnlineComponentProvider"),await cp(n,n._uninitializedComponentsProvider._online)):(J(yn,"Using default OnlineComponentProvider"),await cp(n,new Qi))),n._onlineComponents}function Ev(n){return Wl(n).then((e=>e.syncEngine))}function Tv(n){return Wl(n).then((e=>e.datastore))}async function Fo(n){let e=await Wl(n),t=e.eventManager;return t.onListen=cv.bind(null,e.syncEngine),t.onUnlisten=hv.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=uv.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=dv.bind(null,e.syncEngine),t}function Av(n,e,t={}){let r=new It;return n.asyncQueue.enqueueAndForget((async()=>(function(s,a,c,l,h){let g=new Ji({next:A=>{g.Nu(),a.enqueueAndForget((()=>zl(s,v)));let b=A.docs.has(c);!b&&A.fromCache?h.reject(new W(M.UNAVAILABLE,"Failed to get document because the client is offline.")):b&&A.fromCache&&l&&l.source==="server"?h.reject(new W(M.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):h.resolve(A)},error:A=>h.reject(A)}),v=new Hi(Ho(c.path),g,{includeMetadataChanges:!0,qa:!0});return jl(s,v)})(await Fo(n),n.asyncQueue,e,t,r))),r.promise}function bv(n,e,t={}){let r=new It;return n.asyncQueue.enqueueAndForget((async()=>(function(s,a,c,l,h){let g=new Ji({next:A=>{g.Nu(),a.enqueueAndForget((()=>zl(s,v))),A.fromCache&&l.source==="server"?h.reject(new W(M.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):h.resolve(A)},error:A=>h.reject(A)}),v=new Hi(c,g,{includeMetadataChanges:!0,qa:!0});return jl(s,v)})(await Fo(n),n.asyncQueue,e,t,r))),r.promise}/**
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
 */function Dm(n){let e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var up=new Map;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Nm="firestore.googleapis.com",lp=!0,Uo=class{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new W(M.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=Nm,this.ssl=lp}else this.host=e.host,this.ssl=e.ssl??lp;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=gm;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<FI)throw new W(M.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}Vw("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Dm(e.experimentalLongPollingOptions??{}),(function(r){if(r.timeoutSeconds!==void 0){if(isNaN(r.timeoutSeconds))throw new W(M.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (must not be NaN)`);if(r.timeoutSeconds<5)throw new W(M.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (minimum allowed value is 5)`);if(r.timeoutSeconds>30)throw new W(M.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(r,i){return r.timeoutSeconds===i.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}},Or=class{constructor(e,t,r,i){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Uo({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new W(M.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new W(M.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Uo(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(r){if(!r)return new Uc;switch(r.type){case"firstParty":return new zc(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new W(M.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){let r=up.get(t);r&&(J("ComponentProvider","Removing Datastore"),up.delete(t),r.terminate())})(this),Promise.resolve()}};function Sv(n,e,t,r={}){n=St(n,Or);let i=Rn(e),s=n._getSettings(),a={...s,emulatorOptions:n._getEmulatorOptions()},c=`${e}:${t}`;i&&(Na(`https://${c}`),xa("Firestore",!0)),s.host!==Nm&&s.host!==c&&vr("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");let l={...s,host:c,ssl:i,emulatorOptions:r};if(!sn(l,a)&&(n._setSettings(l),r.mockUserToken)){let h,g;if(typeof r.mockUserToken=="string")h=r.mockUserToken,g=Qe.MOCK_USER;else{h=pd(r.mockUserToken,n._app?.options.projectId);let v=r.mockUserToken.sub||r.mockUserToken.user_id;if(!v)throw new W(M.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");g=new Qe(v)}n._authCredentials=new Bc(new ho(h,g))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qn=class n{constructor(e,t,r){this.converter=t,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new n(this.firestore,e,this._query)}},$e=class n{constructor(e,t,r){this.converter=t,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new dn(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new n(this.firestore,e,this._key)}toJSON(){return{type:n._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,r){if(Xi(t,n._jsonSchema))return new n(e,r||null,new se(Re.fromString(t.referencePath)))}};$e._jsonSchemaVersion="firestore/documentReference/1.0",$e._jsonSchema={type:je("string",$e._jsonSchemaVersion),referencePath:je("string")};var dn=class n extends Qn{constructor(e,t,r){super(e,t,Ho(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new $e(this.firestore,null,new se(e))}withConverter(e){return new n(this.firestore,e,this._path)}};function Yn(n,e,...t){if(n=Fe(n),_p("collection","path",e),n instanceof Or){let r=Re.fromString(e,...t);return Cf(r),new dn(n,null,r)}{if(!(n instanceof $e||n instanceof dn))throw new W(M.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(Re.fromString(e,...t));return Cf(r),new dn(n.firestore,null,r)}}function Yt(n,e,...t){if(n=Fe(n),arguments.length===1&&(e=Mi.newId()),_p("doc","path",e),n instanceof Or){let r=Re.fromString(e,...t);return Pf(r),new $e(n,null,new se(r))}{if(!(n instanceof $e||n instanceof dn))throw new W(M.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(Re.fromString(e,...t));return Pf(r),new $e(n.firestore,n instanceof dn?n.converter:null,new se(r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var hp="AsyncQueue",Bo=class{constructor(e=Promise.resolve()){this.Xu=[],this.ec=!1,this.tc=[],this.nc=null,this.rc=!1,this.sc=!1,this.oc=[],this.M_=new Wi(this,"async_queue_retry"),this._c=()=>{let r=Mc();r&&J(hp,"Visibility state changed to "+r.visibilityState),this.M_.w_()},this.ac=e;let t=Mc();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this._c)}get isShuttingDown(){return this.ec}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.uc(),this.cc(e)}enterRestrictedMode(e){if(!this.ec){this.ec=!0,this.sc=e||!1;let t=Mc();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this._c)}}enqueue(e){if(this.uc(),this.ec)return new Promise((()=>{}));let t=new It;return this.cc((()=>this.ec&&this.sc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise))).then((()=>t.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Xu.push(e),this.lc())))}async lc(){if(this.Xu.length!==0){try{await this.Xu[0](),this.Xu.shift(),this.M_.reset()}catch(e){if(!qr(e))throw e;J(hp,"Operation failed with retryable error: "+e)}this.Xu.length>0&&this.M_.p_((()=>this.lc()))}}cc(e){let t=this.ac.then((()=>(this.rc=!0,e().catch((r=>{throw this.nc=r,this.rc=!1,$t("INTERNAL UNHANDLED ERROR: ",dp(r)),r})).then((r=>(this.rc=!1,r))))));return this.ac=t,t}enqueueAfterDelay(e,t,r){this.uc(),this.oc.indexOf(e)>-1&&(t=0);let i=nl.createAndSchedule(this,e,t,r,(s=>this.hc(s)));return this.tc.push(i),i}uc(){this.nc&&ie(47125,{Pc:dp(this.nc)})}verifyOperationInProgress(){}async Tc(){let e;do e=this.ac,await e;while(e!==this.ac)}Ic(e){for(let t of this.tc)if(t.timerId===e)return!0;return!1}Ec(e){return this.Tc().then((()=>{this.tc.sort(((t,r)=>t.targetTimeMs-r.targetTimeMs));for(let t of this.tc)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Tc()}))}dc(e){this.oc.push(e)}hc(e){let t=this.tc.indexOf(e);this.tc.splice(t,1)}};function dp(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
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
 */function fp(n){return(function(t,r){if(typeof t!="object"||t===null)return!1;let i=t;for(let s of r)if(s in i&&typeof i[s]=="function")return!0;return!1})(n,["next","error","complete"])}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Jt=class extends Or{constructor(e,t,r,i){super(e,t,r,i),this.type="firestore",this._queue=new Bo,this._persistenceKey=i?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new Bo(e),this._firestoreClient=void 0,await e}}};function xm(n,e){let t=typeof n=="object"?n:Ja(),r=typeof n=="string"?n:e||_o,i=Cs(t,"firestore").getImmediate({identifier:r});if(!i._initialized){let s=dd("firestore");s&&Sv(i,...s)}return i}function ns(n){if(n._terminated)throw new W(M.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||Rv(n),n._firestoreClient}function Rv(n){let e=n._freezeSettings(),t=(function(i,s,a,c){return new Hc(i,s,a,c.host,c.ssl,c.experimentalForceLongPolling,c.experimentalAutoDetectLongPolling,Dm(c.experimentalLongPollingOptions),c.useFetchStreams,c.isUsingEmulator)})(n._databaseId,n._app?.options.appId||"",n._persistenceKey,e);n._componentsProvider||e.localCache?._offlineComponentProvider&&e.localCache?._onlineComponentProvider&&(n._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),n._firestoreClient=new pl(n._authCredentials,n._appCheckCredentials,n._queue,t,n._componentsProvider&&(function(i){let s=i?._online.build();return{_offline:i?._offline.build(s),_online:s}})(n._componentsProvider))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var Gt=class n{constructor(e){this._byteString=e}static fromBase64String(e){try{return new n(et.fromBase64String(e))}catch(t){throw new W(M.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new n(et.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:n._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(Xi(e,n._jsonSchema))return n.fromBase64String(e.bytes)}};Gt._jsonSchemaVersion="firestore/bytes/1.0",Gt._jsonSchema={type:je("string",Gt._jsonSchemaVersion),bytes:je("string")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vr=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new W(M.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new lt(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Lr=class{constructor(e){this._methodName=e}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fn=class n{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new W(M.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new W(M.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return _e(this._lat,e._lat)||_e(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:n._jsonSchemaVersion}}static fromJSON(e){if(Xi(e,n._jsonSchema))return new n(e.latitude,e.longitude)}};fn._jsonSchemaVersion="firestore/geoPoint/1.0",fn._jsonSchema={type:je("string",fn._jsonSchemaVersion),latitude:je("number"),longitude:je("number")};/**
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
 */var pn=class n{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(r,i){if(r.length!==i.length)return!1;for(let s=0;s<r.length;++s)if(r[s]!==i[s])return!1;return!0})(this._values,e._values)}toJSON(){return{type:n._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Xi(e,n._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((t=>typeof t=="number")))return new n(e.vectorValues);throw new W(M.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};pn._jsonSchemaVersion="firestore/vectorValue/1.0",pn._jsonSchema={type:je("string",pn._jsonSchemaVersion),vectorValues:je("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Pv=/^__.*__$/,ml=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return this.fieldMask!==null?new Mt(e,this.data,this.fieldMask,t,this.fieldTransforms):new Wn(e,this.data,t,this.fieldTransforms)}},qo=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return new Mt(e,this.data,this.fieldMask,t,this.fieldTransforms)}};function Om(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw ie(40011,{Ac:n})}}var gl=class n{constructor(e,t,r,i,s,a){this.settings=e,this.databaseId=t,this.serializer=r,this.ignoreUndefinedProperties=i,s===void 0&&this.Rc(),this.fieldTransforms=s||[],this.fieldMask=a||[]}get path(){return this.settings.path}get Ac(){return this.settings.Ac}Vc(e){return new n({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}mc(e){let t=this.path?.child(e),r=this.Vc({path:t,fc:!1});return r.gc(e),r}yc(e){let t=this.path?.child(e),r=this.Vc({path:t,fc:!1});return r.Rc(),r}wc(e){return this.Vc({path:void 0,fc:!0})}Sc(e){return zo(e,this.settings.methodName,this.settings.bc||!1,this.path,this.settings.Dc)}contains(e){return this.fieldMask.find((t=>e.isPrefixOf(t)))!==void 0||this.fieldTransforms.find((t=>e.isPrefixOf(t.field)))!==void 0}Rc(){if(this.path)for(let e=0;e<this.path.length;e++)this.gc(this.path.get(e))}gc(e){if(e.length===0)throw this.Sc("Document fields must not be empty");if(Om(this.Ac)&&Pv.test(e))throw this.Sc('Document fields cannot begin and end with "__"')}},_l=class{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||Yo(e)}Cc(e,t,r,i=!1){return new gl({Ac:e,methodName:t,Dc:r,path:lt.emptyPath(),fc:!1,bc:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function Hl(n){let e=n._freezeSettings(),t=Yo(n._databaseId);return new _l(n._databaseId,!!e.ignoreUndefinedProperties,t)}function Vm(n,e,t,r,i,s={}){let a=n.Cc(s.merge||s.mergeFields?2:0,e,t,i);Ql("Data must be an object, but it was:",a,r);let c=Lm(r,a),l,h;if(s.merge)l=new wt(a.fieldMask),h=a.fieldTransforms;else if(s.mergeFields){let g=[];for(let v of s.mergeFields){let A=wl(e,v,t);if(!a.contains(A))throw new W(M.INVALID_ARGUMENT,`Field '${A}' is specified in your field mask but missing from your input data.`);Fm(g,A)||g.push(A)}l=new wt(g),h=a.fieldTransforms.filter((v=>l.covers(v.field)))}else l=null,h=a.fieldTransforms;return new ml(new ot(c),l,h)}var jo=class n extends Lr{_toFieldTransform(e){if(e.Ac!==2)throw e.Ac===1?e.Sc(`${this._methodName}() can only appear at the top level of your update data`):e.Sc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof n}};var yl=class n extends Lr{_toFieldTransform(e){return new uu(e.path,new Gn)}isEqual(e){return e instanceof n}};function Cv(n,e,t,r){let i=n.Cc(1,e,t);Ql("Data must be an object, but it was:",i,r);let s=[],a=ot.empty();wn(r,((l,h)=>{let g=Jl(e,l,t);h=Fe(h);let v=i.yc(g);if(h instanceof jo)s.push(g);else{let A=rs(h,v);A!=null&&(s.push(g),a.set(g,A))}}));let c=new wt(s);return new qo(a,c,i.fieldTransforms)}function kv(n,e,t,r,i,s){let a=n.Cc(1,e,t),c=[wl(e,r,t)],l=[i];if(s.length%2!=0)throw new W(M.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let A=0;A<s.length;A+=2)c.push(wl(e,s[A])),l.push(s[A+1]);let h=[],g=ot.empty();for(let A=c.length-1;A>=0;--A)if(!Fm(h,c[A])){let b=c[A],N=l[A];N=Fe(N);let B=a.yc(b);if(N instanceof jo)h.push(b);else{let U=rs(N,B);U!=null&&(h.push(b),g.set(b,U))}}let v=new wt(h);return new qo(g,v,a.fieldTransforms)}function Dv(n,e,t,r=!1){return rs(t,n.Cc(r?4:3,e))}function rs(n,e){if(Mm(n=Fe(n)))return Ql("Unsupported field value:",e,n),Lm(n,e);if(n instanceof Lr)return(function(r,i){if(!Om(i.Ac))throw i.Sc(`${r._methodName}() can only be used with update() and set()`);if(!i.path)throw i.Sc(`${r._methodName}() is not currently supported inside arrays`);let s=r._toFieldTransform(i);s&&i.fieldTransforms.push(s)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.fc&&e.Ac!==4)throw e.Sc("Nested arrays are not supported");return(function(r,i){let s=[],a=0;for(let c of r){let l=rs(c,i.wc(a));l==null&&(l={nullValue:"NULL_VALUE"}),s.push(l),a++}return{arrayValue:{values:s}}})(n,e)}return(function(r,i){if((r=Fe(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return dI(i.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){let s=Pe.fromDate(r);return{timestampValue:bo(i.serializer,s)}}if(r instanceof Pe){let s=new Pe(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:bo(i.serializer,s)}}if(r instanceof fn)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof Gt)return{bytesValue:cm(i.serializer,r._byteString)};if(r instanceof $e){let s=i.databaseId,a=r.firestore._databaseId;if(!a.isEqual(s))throw i.Sc(`Document reference is for database ${a.projectId}/${a.database} but should be for database ${s.projectId}/${s.database}`);return{referenceValue:Vl(r.firestore._databaseId||i.databaseId,r._key.path)}}if(r instanceof pn)return(function(a,c){return{mapValue:{fields:{[Cl]:{stringValue:kl},[Ar]:{arrayValue:{values:a.toArray().map((h=>{if(typeof h!="number")throw c.Sc("VectorValues must only contain numeric values.");return Ol(c.serializer,h)}))}}}}}})(r,i);throw i.Sc(`Unsupported field value: ${Ko(r)}`)})(n,e)}function Lm(n,e){let t={};return xp(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):wn(n,((r,i)=>{let s=rs(i,e.mc(r));s!=null&&(t[r]=s)})),{mapValue:{fields:t}}}function Mm(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof Pe||n instanceof fn||n instanceof Gt||n instanceof $e||n instanceof Lr||n instanceof pn)}function Ql(n,e,t){if(!Mm(t)||!yp(t)){let r=Ko(t);throw r==="an object"?e.Sc(n+" a custom object"):e.Sc(n+" "+r)}}function wl(n,e,t){if((e=Fe(e))instanceof Vr)return e._internalPath;if(typeof e=="string")return Jl(n,e);throw zo("Field path arguments must be of type string or ",n,!1,void 0,t)}var Nv=new RegExp("[~\\*/\\[\\]]");function Jl(n,e,t){if(e.search(Nv)>=0)throw zo(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new Vr(...e.split("."))._internalPath}catch{throw zo(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function zo(n,e,t,r,i){let s=r&&!r.isEmpty(),a=i!==void 0,c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let l="";return(s||a)&&(l+=" (found",s&&(l+=` in field ${r}`),a&&(l+=` in document ${i}`),l+=")"),new W(M.INVALID_ARGUMENT,c+n+l)}function Fm(n,e){return n.some((t=>t.isEqual(e)))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Mr=class{constructor(e,t,r,i,s){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=i,this._converter=s}get id(){return this._key.path.lastSegment()}get ref(){return new $e(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new Il(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){let t=this._document.data.field(Yl("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},Il=class extends Mr{data(){return super.data()}};function Yl(n,e){return typeof e=="string"?Jl(n,e):e instanceof Vr?e._internalPath:e._delegate._internalPath}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xv(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new W(M.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var Yi=class{},vl=class extends Yi{};function ea(n,e,...t){let r=[];e instanceof Yi&&r.push(e),r=r.concat(t),(function(s){let a=s.filter((l=>l instanceof El)).length,c=s.filter((l=>l instanceof Go)).length;if(a>1||a>0&&c>0)throw new W(M.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(r);for(let i of r)n=i._apply(n);return n}var Go=class n extends vl{constructor(e,t,r){super(),this._field=e,this._op=t,this._value=r,this.type="where"}static _create(e,t,r){return new n(e,t,r)}_apply(e){let t=this._parse(e);return Um(e._query,t),new Qn(e.firestore,e.converter,au(e._query,t))}_parse(e){let t=Hl(e.firestore);return(function(s,a,c,l,h,g,v){let A;if(h.isKeyField()){if(g==="array-contains"||g==="array-contains-any")throw new W(M.INVALID_ARGUMENT,`Invalid Query. You can't perform '${g}' queries on documentId().`);if(g==="in"||g==="not-in"){mp(v,g);let N=[];for(let B of v)N.push(pp(l,s,B));A={arrayValue:{values:N}}}else A=pp(l,s,v)}else g!=="in"&&g!=="not-in"&&g!=="array-contains-any"||mp(v,g),A=Dv(c,a,v,g==="in"||g==="not-in");return qe.create(h,g,A)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}};function ta(n,e,t){let r=e,i=Yl("where",n);return Go._create(i,r,t)}var El=class n extends Yi{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new n(e,t)}_parse(e){let t=this._queryConstraints.map((r=>r._parse(e))).filter((r=>r.getFilters().length>0));return t.length===1?t[0]:Rt.create(t,this._getOperator())}_apply(e){let t=this._parse(e);return t.getFilters().length===0?e:((function(i,s){let a=i,c=s.getFlattenedFilters();for(let l of c)Um(a,l),a=au(a,l)})(e._query,t),new Qn(e.firestore,e.converter,au(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}};function pp(n,e,t){if(typeof(t=Fe(t))=="string"){if(t==="")throw new W(M.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!Wp(e)&&t.indexOf("/")!==-1)throw new W(M.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);let r=e.path.child(Re.fromString(t));if(!se.isDocumentKey(r))throw new W(M.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return Lf(n,new se(r))}if(t instanceof $e)return Lf(n,t._key);throw new W(M.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Ko(t)}.`)}function mp(n,e){if(!Array.isArray(n)||n.length===0)throw new W(M.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function Um(n,e){let t=(function(i,s){for(let a of i)for(let c of a.getFlattenedFilters())if(s.indexOf(c.op)>=0)return c.op;return null})(n.filters,(function(i){switch(i){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new W(M.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new W(M.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}var $o=class{convertValue(e,t="none"){switch(gn(e)){case 0:return null;case 1:return e.booleanValue;case 2:return xe(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(Wt(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw ie(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let r={};return wn(e,((i,s)=>{r[i]=this.convertValue(s,t)})),r}convertVectorValue(e){let t=e.fields?.[Ar].arrayValue?.values?.map((r=>xe(r.doubleValue)));return new pn(t)}convertGeoPoint(e){return new fn(xe(e.latitude),xe(e.longitude))}convertArray(e,t){return(e.values||[]).map((r=>this.convertValue(r,t)))}convertServerTimestamp(e,t){switch(t){case"previous":let r=Wo(e);return r==null?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp(Bi(e));default:return null}}convertTimestamp(e){let t=Kt(e);return new Pe(t.seconds,t.nanos)}convertDocumentKey(e,t){let r=Re.fromString(e);Ie(mm(r),9688,{name:e});let i=new yo(r.get(1),r.get(3)),s=new se(r.popFirst(5));return i.isEqual(t)||$t(`Document ${s} contains a document reference within a different database (${i.projectId}/${i.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),s}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Bm(n,e,t){let r;return r=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,r}var Tl=class extends $o{constructor(e){super(),this.firestore=e}convertBytes(e){return new Gt(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new $e(this.firestore,null,t)}};/**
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
 */var hn=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},mn=class n extends Mr{constructor(e,t,r,i,s,a){super(e,t,r,i,a),this._firestore=e,this._firestoreImpl=e,this.metadata=s}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new Ir(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let r=this._document.data.field(Yl("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new W(M.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,t={};return t.type=n._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};mn._jsonSchemaVersion="firestore/documentSnapshot/1.0",mn._jsonSchema={type:je("string",mn._jsonSchemaVersion),bundleSource:je("string","DocumentSnapshot"),bundleName:je("string"),bundle:je("string")};var Ir=class extends mn{data(e={}){return super.data(e)}},Bn=class n{constructor(e,t,r,i){this._firestore=e,this._userDataWriter=t,this._snapshot=i,this.metadata=new hn(i.hasPendingWrites,i.fromCache),this.query=r}get docs(){let e=[];return this.forEach((t=>e.push(t))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach((r=>{e.call(t,new Ir(this._firestore,this._userDataWriter,r.key,r,new hn(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new W(M.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(i,s){if(i._snapshot.oldDocs.isEmpty()){let a=0;return i._snapshot.docChanges.map((c=>{let l=new Ir(i._firestore,i._userDataWriter,c.doc.key,c.doc,new hn(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter);return c.doc,{type:"added",doc:l,oldIndex:-1,newIndex:a++}}))}{let a=i._snapshot.oldDocs;return i._snapshot.docChanges.filter((c=>s||c.type!==3)).map((c=>{let l=new Ir(i._firestore,i._userDataWriter,c.doc.key,c.doc,new hn(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter),h=-1,g=-1;return c.type!==0&&(h=a.indexOf(c.doc.key),a=a.delete(c.doc.key)),c.type!==1&&(a=a.add(c.doc),g=a.indexOf(c.doc.key)),{type:Ov(c.type),doc:l,oldIndex:h,newIndex:g}}))}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new W(M.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=n._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=Mi.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let t=[],r=[],i=[];return this.docs.forEach((s=>{s._document!==null&&(t.push(s._document),r.push(this._userDataWriter.convertObjectMap(s._document.data.value.mapValue.fields,"previous")),i.push(s.ref.path))})),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function Ov(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return ie(61501,{type:n})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Bn._jsonSchemaVersion="firestore/querySnapshot/1.0",Bn._jsonSchema={type:je("string",Bn._jsonSchemaVersion),bundleSource:je("string","QuerySnapshot"),bundleName:je("string"),bundle:je("string")};var Fr=class extends $o{constructor(e){super(),this.firestore=e}convertBytes(e){return new Gt(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new $e(this.firestore,null,t)}};function vt(n){n=St(n,$e);let e=St(n.firestore,Jt);return Av(ns(e),n._key,{source:"server"}).then((t=>jm(e,n,t)))}function na(n){n=St(n,Qn);let e=St(n.firestore,Jt),t=ns(e),r=new Fr(e);return bv(t,n._query,{source:"server"}).then((i=>new Bn(e,r,n,i)))}function qm(n,e,t){n=St(n,$e);let r=St(n.firestore,Jt),i=Bm(n.converter,e,t);return Vv(r,[Vm(Hl(r),"setDoc",n._key,i,n.converter!==null,t).toMutation(n._key,yt.none())])}function Pt(n,...e){n=Fe(n);let t={includeMetadataChanges:!1,source:"default"},r=0;typeof e[r]!="object"||fp(e[r])||(t=e[r++]);let i={includeMetadataChanges:t.includeMetadataChanges,source:t.source};if(fp(e[r])){let l=e[r];e[r]=l.next?.bind(l),e[r+1]=l.error?.bind(l),e[r+2]=l.complete?.bind(l)}let s,a,c;if(n instanceof $e)a=St(n.firestore,Jt),c=Ho(n._key.path),s={next:l=>{e[r]&&e[r](jm(a,n,l))},error:e[r+1],complete:e[r+2]};else{let l=St(n,Qn);a=St(l.firestore,Jt),c=l._query;let h=new Fr(a);s={next:g=>{e[r]&&e[r](new Bn(a,h,l,g))},error:e[r+1],complete:e[r+2]},xv(n._query)}return(function(h,g,v,A){let b=new Ji(A),N=new Hi(g,b,v);return h.asyncQueue.enqueueAndForget((async()=>jl(await Fo(h),N))),()=>{b.Nu(),h.asyncQueue.enqueueAndForget((async()=>zl(await Fo(h),N)))}})(ns(a),c,i,s)}function Vv(n,e){return(function(r,i){let s=new It;return r.asyncQueue.enqueueAndForget((async()=>fv(await Ev(r),i,s))),s.promise})(ns(n),e)}function jm(n,e,t){let r=t.docs.get(e._key),i=new Fr(n);return new mn(n,i,e._key,r,new hn(t.hasPendingWrites,t.fromCache),e.converter)}/**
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
 */var Lv={maxAttempts:5};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Di(n,e){if((n=Fe(n)).firestore!==e)throw new W(M.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Al=class{constructor(e,t){this._firestore=e,this._transaction=t,this._dataReader=Hl(e)}get(e){let t=Di(e,this._firestore),r=new Tl(this._firestore);return this._transaction.lookup([t._key]).then((i=>{if(!i||i.length!==1)return ie(24041);let s=i[0];if(s.isFoundDocument())return new Mr(this._firestore,r,s.key,s,t.converter);if(s.isNoDocument())return new Mr(this._firestore,r,t._key,null,t.converter);throw ie(18433,{doc:s})}))}set(e,t,r){let i=Di(e,this._firestore),s=Bm(i.converter,t,r),a=Vm(this._dataReader,"Transaction.set",i._key,s,i.converter!==null,r);return this._transaction.set(i._key,a),this}update(e,t,r,...i){let s=Di(e,this._firestore),a;return a=typeof(t=Fe(t))=="string"||t instanceof Vr?kv(this._dataReader,"Transaction.update",s._key,t,r,i):Cv(this._dataReader,"Transaction.update",s._key,t),this._transaction.update(s._key,a),this}delete(e){let t=Di(e,this._firestore);return this._transaction.delete(t._key),this}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bl=class extends Al{constructor(e,t){super(e,t),this._firestore=e}get(e){let t=Di(e,this._firestore),r=new Fr(this._firestore);return super.get(e).then((i=>new mn(this._firestore,r,t._key,i._document,new hn(!1,!1),t.converter)))}};function Ke(n,e,t){n=St(n,Jt);let r={...Lv,...t};return(function(s){if(s.maxAttempts<1)throw new W(M.INVALID_ARGUMENT,"Max attempts must be at least 1")})(r),(function(s,a,c){let l=new It;return s.asyncQueue.enqueueAndForget((async()=>{let h=await Tv(s);new fl(s.asyncQueue,h,c,a,l).ju()})),l.promise})(ns(n),(i=>e(new bl(n,i))),r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Xl(){return new yl("serverTimestamp")}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */(function(e,t=!0){(function(i){Ur=i})(cr),cn(new mt("firestore",((r,{instanceIdentifier:i,options:s})=>{let a=r.getProvider("app").getImmediate(),c=new Jt(new qc(r.getProvider("auth-internal")),new Gc(a,r.getProvider("app-check-internal")),(function(h,g){if(!Object.prototype.hasOwnProperty.apply(h.options,["projectId"]))throw new W(M.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new yo(h.options.projectId,g)})(a,i),a);return s={useFetchStreams:t,...s},c._setSettings(s),c}),"PUBLIC").setMultipleInstances(!0)),bt(bf,Sf,e),bt(bf,Sf,"esm2020")})();var zm=Qa({projectId:"trnasfer-2982c",authDomain:"trnasfer-2982c.firebaseapp.com",apiKey:"AIzaSyB8Yla5zv0r2i8pVqVVPB7W78feo69i99c",appId:"1:285593725279:web:a89cd45fadb20817416eea"},"transfer-academy"),Ae=xm(zm),Gm=/\/kiosk\.html$/.test(location.pathname),is=Ac(zm,{persistence:Gm?Rc:Pc}),Zn=["\uBD80\uD3C9","\uAC15\uB0A8","\uC2E0\uCD0C","\uB178\uC6D0","\uC678\uBD80\uC0DD"],Le=(n,e,t)=>Yt(Ae,"academy",n,e,t),st=()=>new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Seoul"}).format(new Date),In=n=>new Date((n?.toMillis()??Date.now())+324e5).toISOString().slice(0,19);function te(n,e){if(!n)throw Error(e)}var Tt=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),e=>e.toString(16).padStart(2,"0")).join("");async function Ft(n){let e=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(n));return Array.from(new Uint8Array(e),t=>t.toString(16).padStart(2,"0")).join("")}var ia=n=>String(n||"").normalize("NFC").replace(/\s+/g,"").toLowerCase(),Zl=n=>/^\d{4}$/.test(n||"");function $m(n){let e=r=>Zl(r.tail)?"n:"+ia(r.name)+":"+r.tail:null,t=new Map;for(let r of n){let i=e(r);i&&t.set(i,(t.get(i)||0)+1)}return n.map(r=>{let i=e(r);return i&&t.get(i)===1?i:r.pin})}var sa=n=>"kiosk|"+n,ss=(n,e)=>Ft(n.link?[n.link,n.date,n.code,e].join(":"):n.room+":"+e),fe=null,it=new Map,ra=[];function At(n){return te(Zn.includes(n)&&(fe?.branch===n||fe?.branch==="\uBCF8\uBD80"),"\uB2F4\uB2F9 \uBD84\uC6D0\uC744 \uD655\uC778\uD558\uC138\uC694."),n}function oa(n){let e=it.get(n);return te(e,"\uD559\uC0DD \uBA85\uB2E8\uC744 \uB2E4\uC2DC \uD655\uC778\uD574 \uC8FC\uC138\uC694."),At(e.branch),e}function Et(n,e,t){n.events.unshift({category:e,note:t,actor:fe.login,day:In(),branch:n.branch})}function Mv(){window.dispatchEvent(new Event("academy-changed"))}function Xn(n){if(n.code==="permission-denied")sessionStorage.setItem("academy-issue","\uC811\uADFC \uAD8C\uD55C\uC774 \uBCC0\uACBD\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uB85C\uADF8\uC778\uD574 \uC8FC\uC138\uC694."),os().then(()=>location.replace("./"));else{let e=document.querySelector("#notice,#feedback");e&&(e.textContent="\uB3D9\uAE30\uD654\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694. "+n.message)}}async function Fv(n){await Ke(Ae,async e=>{let t=(await e.get(n)).data();if(!t?.pending)return;let r=n.parent.parent.id,i=Le(r,"students",t.id),s=(await e.get(i)).data(),a=(await e.get(Le(r,"lessons",t.lesson))).data();te(s&&s.classroom===t.classroom&&a.room===t.room,"\uBC18 \uBCC0\uACBD \uC804 \uC81C\uCD9C \uB0B4\uC5ED\uC744 \uD655\uC778\uD558\uC138\uC694.");let c=t.date;s.attendance.some(h=>h.date===c&&h.lesson===t.classroom&&h.branch===r)||(s.attendance.unshift({date:c,lesson:t.classroom,branch:r,state:"\uCD9C\uC11D",arrived:In(t.arrived)}),Et(s,"\uCD9C\uC11D",c+" "+t.classroom+(a.link?" \xB7 \uAD50\uC2E4 \uC778\uC99D":" \xB7 \uAC1C\uC778 \uC785\uC2E4\uBC88\uD638")));let l={pending:!1,answers:[]};if(t.answers.length){let h=a.bank&&JSON.parse(a.bank),g=Ud(t.questions,t.answers,h?{groups:h}:{key:a.key}),v=g.map(B=>B.word),A=Math.round(100*(t.questions.length-v.length)/t.questions.length);t.scores.push(A),h&&A<t.cutoff&&(l.questions=Ds(h,t.questions));let b=!!h||A>=t.cutoff;l.review=g.map(B=>({word:B.word,chosen:B.chosen,answer:b?B.answer:null}));let N=Object.fromEntries(g.filter(B=>B.answer).map(B=>[B.word,B.answer]));s.grades.unshift({kind:"\uB370\uC77C\uB9AC",subject:"\uC5B4\uD718",date:c,branch:r,lesson:t.lesson,title:t.classroom+" \uC5B4\uD718 \uB370\uC77C\uB9AC",attempt:t.scores.length,score:A,maximum:100,origin:"\uC790\uB3D9 \uCC44\uC810",submitted:In(t.submitted),wrong:v,meanings:N}),Et(s,"\uB370\uC77C\uB9AC",c+" "+t.scores.length+"\uCC28 "+A+"\uC810")}e.set(i,s),e.update(n,{...l,scores:t.scores,canSubmit:!!t.questions.length&&(t.scores.at(-1)??-1)<t.cutoff})})}async function Uv(n){return new Promise((e,t)=>{let r=!1,i=Yn(Ae,"academy",n,"students");ra.push(Pt(i,{includeMetadataChanges:!0},a=>{if(!(a.metadata.fromCache||a.metadata.hasPendingWrites)){for(let[c,l]of it)l.branch===n&&it.delete(c);for(let c of a.docs)it.set(c.id,c.data());r&&Mv(),r=!0,e()}},a=>r?Xn(a):t(a)));let s=ea(Yn(Ae,"academy",n,"seats"),ta("pending","==",!0));ra.push(Pt(s,a=>{for(let c of a.docChanges())c.type!=="removed"&&Fv(c.doc.ref).catch(Xn)},Xn))})}async function os(){for(;ra.length;)ra.pop()();fe=null,it.clear(),await Sc(is)}async function Km({login:n,password:e}){await os();try{await bc(is,n.trim().toLowerCase()+"@transfer-ops.invalid",e)}catch(t){throw Error(t.code==="auth/too-many-requests"?"\uC7A0\uC2DC \uD6C4 \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694.":"\uC544\uC774\uB514\uC640 \uC554\uD638\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.")}}async function Wm(){if(await is.authStateReady(),!is.currentUser)return{staff:null};try{if(fe=(await vt(Yt(Ae,"academyStaff",is.currentUser.uid))).data(),te(fe?.active,"\uB4F1\uB85D\uB41C \uACC4\uC815\uC744 \uD655\uC778\uD558\uC138\uC694."),fe.kiosk)return te(Zn.includes(fe.branch),"\uD0DC\uBE14\uB9BF \uBD84\uC6D0\uC744 \uD655\uC778\uD558\uC138\uC694."),{staff:null,kiosk:{login:fe.login,branch:fe.branch}};te(!Gm,"\uC785\uAD6C \uD0DC\uBE14\uB9BF \uC804\uC6A9 \uACC4\uC815\uC73C\uB85C \uB85C\uADF8\uC778\uD558\uC138\uC694.");let n=fe.branch==="\uBCF8\uBD80"?Zn:[At(fe.branch)];return await Promise.all(n.map(Uv)),{staff:{login:fe.login,branch:fe.branch},branches:n,dailyBranches:[]}}catch(n){throw await os(),Error(/태블릿/.test(n.message)?n.message:"\uBD84\uC6D0 \uB4F1\uB85D\uACFC \uB124\uD2B8\uC6CC\uD06C \uC5F0\uACB0\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.")}}function Hm(n){return new URL("../daily/",location.href).href+"#"+fe.dailyKey+"&scope="+n}globalThis.DiaryExams=(()=>{let n=c=>c.replace(/\s/g,"").replace(/\(예정\)$/,"").replace("\uB300\uD559\uAD50","\uB300").replace("\uC5EC\uC790\uB300","\uC5EC\uB300").replace("\uD55C\uAD6D\uC678\uAD6D\uC5B4\uB300","\uD55C\uAD6D\uC678\uB300").replace("\uC11C\uC6B8\uACFC\uD559\uAE30\uC220\uB300","\uC11C\uC6B8\uACFC\uAE30\uB300").replace(/한양대(?:\(?에리카\)?|\(?ERICA\)?)/i,"\uD55C\uC591\uB300(ERICA)");function e(c,l){let h=n(c.school),g=n(l.name),v=h.split("(")[0],A=(h.match(/\((.+)\)/)?.[1]||c.campus).replace("\uCEA0\uD37C\uC2A4","").trim();if(v!==g.split("(")[0])return!1;let b=g.match(/\((.+)\)/)?.[1];return v==="\uD55C\uC591\uB300"?b===(/에리카|ERICA|안산/i.test(A)?"ERICA":"\uC11C\uC6B8"):v==="\uC0C1\uBA85\uB300"?!!A&&b===A:v==="\uD64D\uC775\uB300"&&A==="\uC138\uC885"&&l.tags.includes("\uD544\uAE30")&&l.detail.includes("\uC11C\uC6B8\uCEA0\uD37C\uC2A4")||v==="\uAC74\uAD6D\uB300"&&/글로컬|충주/.test(A)||v==="\uC5F0\uC138\uB300"&&/미래|원주/.test(A)?!1:!b||b===A||!A&&["\uC11C\uC6B8","\uC8FD\uC804"].includes(b)}let t=c=>Number(c.slice(0,2))*60+Number(c.slice(3)),r=c=>String(Math.floor(c/60)).padStart(2,"0")+":"+String(c%60).padStart(2,"0"),i=([c,l])=>r(c)+"\u2013"+r(l);function s(c,l){let h=n(c.name),g=l.department,v=c.detail,A=l.field;if(!c.tags.some($=>["\uD544\uAE30","\uBA74\uC811","\uC2E4\uAE30"].includes($)))return;if(!c.tags.includes("\uD544\uAE30")){if(/군위탁편입|군위탁 편입학|군위탁 면접 영상|북한이탈주민 전형만/.test(v)||/^(의학과|약학과|간호학과|체육학과|ICT디자인학부|음악학과|디자인학과|건축학부 건축학전공)( 면접|\n|$)/.test(v)&&!g.includes(v.split(/[\n ]/)[0].replace(/학[과부]$/,""))||h==="\uC138\uC885\uB300"&&v==="\uCCB4\uC721\uD559\uACFC"&&!g.includes("\uCCB4\uC721")||h==="\uC0BC\uC721\uB300"&&/^(미술|체육|음악)/.test(v)&&!g.includes(v.slice(0,2))||h==="\uD55C\uC131\uB300"&&/동양화·서양화·한국무용/.test(v)&&!/동양화|서양화|한국무용/.test(g)||h==="\uC911\uC559\uB300"&&/약학부·우선선발/.test(v)&&!g.includes("\uC57D\uD559")||h==="\uC544\uC8FC\uB300"&&/자동차특성화/.test(v)&&!/의학|간호|약학|기계/.test(g)||h==="\uC131\uADE0\uAD00\uB300"&&/학사 컴퓨터교육/.test(v)&&l.track==="\uD559\uC0AC"&&!g.includes("\uCEF4\uD4E8\uD130\uAD50\uC721")||h==="\uB355\uC131\uC5EC\uB300"&&/동·서양화/.test(v)&&!/동양화|서양화|미술/.test(g)||h==="\uACBD\uD76C\uB300"&&/의·약학/.test(v)&&!/의학|약학/.test(g)||h==="\uACBD\uD76C\uB300"&&/예술/.test(v)&&!/예술|음악|디자인|미술/.test(g))return;if(!v.startsWith("ICT\uB514\uC790\uC778\uD559\uBD80"))return null}if(h==="\uAC00\uD1A8\uB9AD\uB300"&&v.includes("\uC2E0\uD559\uACFC")&&/신학과 제외/.test(v)===g.includes("\uC2E0\uD559\uACFC")||h==="\uC138\uC885\uB300"&&v.includes("\uCC3D\uC758\uC18C\uD504\uD2B8")&&/창의소프트학부 제외/.test(v)===g.includes("\uCC3D\uC758\uC18C\uD504\uD2B8")||h==="\uB2E8\uAD6D\uB300(\uC8FD\uC804)"&&/^(인문|자연)/.test(v)&&["\uC778\uBB38","\uC790\uC5F0"].includes(A)&&!v.startsWith(A)&&!/체육교육/.test(g))return;if(/예정|미실시 가능/.test(c.name+v))return null;if(h==="\uC131\uADE0\uAD00\uB300"&&["\uC778\uBB38","\uC790\uC5F0"].includes(A)){let $=v.match(/인문\s*(\d\d:\d\d)\s*·\s*자연\s*(\d\d:\d\d)\s*·\s*각\s*(\d+)분/);if($){let V=t($[A==="\uC778\uBB38"?1:2]);return[V,V+Number($[3])]}}let b=v.split(`
`).filter($=>!/^.*(?:입실|서류|제출|출력|도착|공지)/.test($.split(/\d\d:\d\d/)[0])&&!/도착 마감|제출 시작|수험표 출력/.test($));if(h==="\uC11C\uAC15\uB300"&&b.some($=>$.includes("\uD559\uC0AC")))b=b.filter($=>$.includes(A)&&$.includes(l.track));else if(b.some($=>$.startsWith("\uC778\uBB38"))&&b.some($=>$.startsWith("\uC790\uC5F0"))){let $=h==="\uD55C\uC591\uB300(\uC11C\uC6B8)"&&/간호.*야/.test(g)?"\uC778\uBB38":A;b=b.filter(V=>V.startsWith($))}let N=b.flatMap($=>[...$.matchAll(/([01]\d:\d\d|2[0-3]:\d\d)\s*[~–-]\s*([01]\d:\d\d|2[0-3]:\d\d)/g)]);if(N.length!==1||/이내|선택|약학전공 제외/.test(v))return null;let[,B,U]=N[0];return t(B)<t(U)?[t(B),t(U)]:null}function a(c,l){let h=l.map(N=>{let[B,U,$,V,F]=N.split("|");return{school:B,campus:U,department:$,field:V,track:F}}),g=new Set,v=[],A=new Map,b=new Map;for(let N of c){let B=h.filter(F=>e(F,N));if(!B.length)continue;let U=[];for(let F of B){g.add(F);let L=s(N,F);L!==void 0&&U.push({range:L,row:F})}if(N.tags.some(F=>["\uD544\uAE30","\uC2E4\uAE30","\uBA74\uC811"].includes(F))&&!U.length&&N.tags.every(F=>["\uD544\uAE30","\uC2E4\uAE30","\uBA74\uC811"].includes(F)))continue;let V={...N,applications:B,tests:U};v.push(V),U.length&&(A.has(N.date)||A.set(N.date,[]),A.get(N.date).push(V))}for(let[N,B]of A){let U=0,$=new Set,V=new Set;for(let[F,L]of B.entries())for(let S of B.slice(F+1))if(L.name!==S.name){$.add(L.name),$.add(S.name);for(let w of L.tests)for(let m of S.tests){let d=w.range,p=m.range,y=2;if(d&&p){let _=Math.max(d[0],p[0]),T=Math.min(d[1],p[1]);y=_<T?3:1,y===3&&V.add(L.name+" \xB7 "+S.name+" "+i([_,T]))}U=Math.max(U,y);for(let _ of[L,S])_.level=Math.max(_.level||0,y)}}U&&b.set(N,{level:U,names:[...$],overlaps:[...V]})}return{items:v,warnings:b,missing:h.filter(N=>!g.has(N)),rows:h}}return{plan:a,span:i}})();var zr="2027",aa={directory:"diaryDirectory"+zr,shares:"diaryShares"+zr,views:"diaryViews"+zr},Qm=()=>new Date(zr+"-04-01T00:00:00Z");var Jm=new TextEncoder,Bv=n=>Array.from(new Uint8Array(n),e=>e.toString(16).padStart(2,"0")).join(""),Ym=async n=>Bv(await crypto.subtle.digest("SHA-256",Jm.encode(n)));async function Xm(n){let{choices:e,token:t,calendar:r}=n,{events:i,basis:s}=JSON.parse(r),{items:a,warnings:c,missing:l}=globalThis.DiaryExams.plan(i,e),h=a.map(({date:U,name:$,tags:V,detail:F,tests:L,level:S})=>({date:U,name:$,tags:V,detail:F,level:S,times:[...new Set(L.filter(w=>w.range).map(w=>globalThis.DiaryExams.span(w.range)))]})),g=Jm.encode(JSON.stringify({events:h,warnings:[...c],basis:s,missing:[...new Set(l.map(U=>U.school))]})),v=crypto.getRandomValues(new Uint8Array(12)),A=await crypto.subtle.importKey("raw",Uint8Array.from(t.match(/../g),U=>parseInt(U,16)),"AES-GCM",!1,["encrypt"]),b=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:v},A,g)),N=new Uint8Array(12+b.length);N.set(v),N.set(b,12);let B="";for(let U=0;U<N.length;U+=8192)B+=String.fromCharCode(...N.subarray(U,U+8192));return{body:btoa(B),until:Qm()}}var ca;function Zm(){return te(fe,"\uBD84\uC6D0 \uB85C\uADF8\uC778 \uD6C4 \uC774\uC6A9\uD574 \uC8FC\uC138\uC694."),ca||(ca=Promise.all((fe.branch==="\uBCF8\uBD80"?["\uAC15\uB0A8","\uBD80\uD3C9","\uC2E0\uCD0C","\uB178\uC6D0","\uC678\uBD80\uC0DD","\uC2DC\uC5F0"]:[fe.branch,"\uC2DC\uC5F0"]).map(async n=>{let e=await vt(Yt(Ae,aa.directory,n));return te(e.exists(),"\uC9C0\uC6D0 \uBA85\uB2E8\uC774 \uC544\uC9C1 \uC900\uBE44\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4."),Object.entries(e.data().members).map(([t,r])=>({id:t,...r,branch:n}))})).then(n=>n.flat().sort((e,t)=>e.name.localeCompare(t.name,"ko"))).catch(n=>{throw ca=null,n})),ca}var eg=n=>ea(Yn(Ae,"cycles",zr,"students",n,"applications"),ta("confirmed","==",!0)),tg=n=>[...new Set(n.docs.map(e=>{let t=e.data();return[t.school,t.campus,t.department,t.field,t.track].join("|")}))];function qv(n,e,t){return te(fe&&/^[a-f0-9]{64}$/.test(n),"\uD559\uC0DD\uC744 \uB2E4\uC2DC \uC120\uD0DD\uD574 \uC8FC\uC138\uC694."),Pt(eg(n),{includeMetadataChanges:!0},r=>{!r.metadata.hasPendingWrites&&!r.metadata.fromCache&&e(tg(r))},t)}async function jv(n,e,t){te((await Zm()).some(s=>s.id===n),"\uB2F4\uB2F9 \uD559\uC0DD\uC744 \uD655\uC778\uD558\uC138\uC694.");let r=Yt(Ae,aa.shares,n),i=async s=>Yt(Ae,aa.views,await Ym(s));return Ke(Ae,async s=>{let a=(await s.get(r)).data();if(e==="revoke"){a&&(s.delete(await i(a.token)),s.delete(r));return}let c=tg(await na(eg(n)));te(c.length,"\uC9C0\uC6D0 \uD655\uC815 \uD6C4 \uBC1C\uAE09\uD558\uC138\uC694.");let l=a?.token||Tt(32),h={token:l,choices:c,calendar:JSON.stringify(t)};return s.set(r,h),s.set(await i(l),await Xm(h)),new URL("../schedule/#"+l,location.href).href})}var ng={roster:Zm,watch:qv,share:jv};var mg=id(og());var th=3e4,eh=75e3,ag=n=>Le(n,"kiosk","config"),nh=(n,e=st())=>Le(n,"kiosk",e);function zv(n){let e;do e=String(1e5+parseInt(Tt(4),16)%9e5);while(e===n);return e}async function rh(n){At(n);try{return(await vt(ag(n))).data()||{enabled:!1}}catch(e){if(e.code==="permission-denied")return{enabled:!1,unavailable:!0};throw e}}async function cg(n,e){return At(n),te(fe.branch===n,"\uC18C\uC18D \uBD84\uC6D0\uC5D0\uC11C \uC124\uC815\uD558\uC138\uC694."),await qm(ag(n),{enabled:!!e,by:fe.login,at:Pe.now()}),{enabled:!!e}}async function ug(n){if(!(await rh(n)).enabled)return null;let e=nh(n);return Ke(Ae,async t=>{let r=(await t.get(e)).data();if(r)return r.code;let i=zv();return t.set(e,{date:st(),code:i,nonce:Tt(8),prev:"",until:Pe.fromMillis(Date.now()+eh)}),i})}function lg(n,e,t=Xn){te(fe&&(fe.branch===n||fe.branch==="\uBCF8\uBD80"),"\uB2F4\uB2F9 \uBD84\uC6D0\uC744 \uD655\uC778\uD558\uC138\uC694.");let r=st(),i=null,s=()=>{i?.(),i=Pt(nh(n,r),c=>e(c.exists()?{date:r,code:c.data().code,nonce:c.data().nonce}:{date:r}),t)};s();let a=setInterval(()=>{st()!==r&&(r=st(),s())},6e4);return()=>{i?.(),clearInterval(a)}}async function hg(n){te(fe&&(fe.kiosk?fe.branch===n:At(n)),"\uB2F4\uB2F9 \uBD84\uC6D0\uC744 \uD655\uC778\uD558\uC138\uC694.");let e=nh(n);await Ke(Ae,async t=>{let r=(await t.get(e)).data();r&&(r.until.toMillis()-eh>Date.now()-th+5e3||t.update(e,{nonce:Tt(8),prev:r.nonce,until:Pe.fromMillis(Date.now()+eh)}))})}var as="",dg,ze,cs,ih,sh=[];function gg(n){let e=(0,mg.default)(0,"M");return e.addData(n),e.make(),e.createDataURL(5,20)}var fg=n=>n.book+" \xB7 "+n.unit+" "+n.start+"~"+n.end,er=n=>!!(n?.bank||n?.key?.length);function $v(n){let e;do e=String(1e5+parseInt(Tt(4),16)%9e5);while(e===n);return e}function pg(n,e){te(n?.format==="eduwill.daily.v1"&&n.groups.includes(e)&&Array.isArray(n.tests),"\uB370\uC77C\uB9AC \uCD9C\uC81C \uD30C\uC77C\uC744 \uD655\uC778\uD558\uC138\uC694.");let t=n.tests.filter(r=>r.group===e);return te(t.length&&t.every(r=>r.day>=n.first&&r.day<=n.last&&r.words.length>0&&r.words.length<=30&&r.words.every(i=>i.length===2&&i.every(s=>typeof s=="string"&&s.trim()))),"\uC2DC\uD5D8\uC9C0\uC758 \uBC18\uACFC \uBB38\uD56D\uC744 \uD655\uC778\uD558\uC138\uC694."),t}async function Kv(n,e){if(as===n.path)return;dg?.(),as=n.path,sh=[],cs=null,ze=null,ih=null;let t=()=>window.dispatchEvent(new Event("academy-changed")),r=(s,a)=>new Promise((c,l)=>{let h=!1,g=Pt(s,{includeMetadataChanges:!0},v=>{v.metadata.fromCache||v.metadata.hasPendingWrites||(as===n.path&&a(v.data()),h&&t(),h=!0,c())},v=>h?Xn(v):l(v));i.push(g)}),i=[];dg=()=>i.forEach(s=>s()),await Promise.all([r(n,s=>ze=s),r(e,s=>cs=s&&JSON.parse(s.tests))])}async function _g(n,e){let{classroom:t,date:r}=e,i=At(e.branch),s=[...it.values()].filter(S=>S.branch===i&&S.status==="\uB4F1\uB85D");if(n==="rooms")return[...new Set(s.map(S=>S.classroom))].sort();let a=s.filter(S=>S.classroom===t);te(t&&r,"\uC218\uAC15\uBC18\uACFC \uB0A0\uC9DC\uB97C \uC120\uD0DD\uD558\uC138\uC694.");let c=await Ft(t+"|"+r),l=Le(i,"lessons",c),h=Le(i,"plans",c);if(n==="sync"){te(e.group===t&&e.plan.branch===i,"\uBD84\uC6D0\uACFC \uBC18\uC774 \uC77C\uCE58\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.");let S=pg(e.plan,t);return as!==l.path?{state:"current"}:(sh=S.filter(w=>w.day===r),ih=e.batch,{state:cs?"manual":"linked"})}if(n==="plan"){let S=pg(e.plan,e.group),w=[...new Set(S.map(d=>d.day))];te(w.length<=200,"\uD55C \uB2EC \uBD84\uB7C9\uC529 \uC5F0\uACB0\uD558\uC138\uC694.");let m=await Promise.all(w.map(async d=>[Le(i,"plans",await Ft(t+"|"+d)),d]));return Ke(Ae,async d=>{for(let[p,y]of m)d.set(p,{tests:JSON.stringify(S.filter(_=>_.day===y))})})}if(te(n==="board"||r===st(),"\uC624\uB298 \uC218\uC5C5\uC5D0\uC11C \uC9C4\uD589\uD558\uC138\uC694."),n==="pin"){let S=oa(e.student);return te(a.includes(S),"\uBC18\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694."),{pin:S.pin,tail:S.tail||""}}n==="board"&&await Kv(l,h),te(as===l.path,"\uC120\uD0DD\uD55C \uBC18\uC744 \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694.");let g=cs||sh,v=(await Ft("class-v2|"+i+"|"+t)).slice(0,40);if(n==="board"){let S=!!ze?.opened&&st()===r,w=new URL("student.html",location.href),m=S&&!ze.link;return w.search=new URLSearchParams(m?{branch:i,room:ze.room}:{branch:i,room:v,v:"2"}),{people:a.map(p=>{let y=p.attendance.find(E=>E.lesson===t&&E.date===r&&E.branch===i)?.state,_=p.grades.filter(E=>E.date===r&&E.kind==="\uB370\uC77C\uB9AC"&&E.subject==="\uC5B4\uD718"&&(E.lesson?E.lesson===c:E.branch===i)).sort((E,H)=>E.attempt-H.attempt).map(E=>100*E.score/E.maximum),T=_.length?_.at(-1)>=(ze?.cutoff??80)?"\uD1B5\uACFC":"\uC7AC\uC2DC\uD5D8":er(ze)?"\uBBF8\uC751\uC2DC":"\uC2DC\uD5D8 \uC804";return{id:p.id,name:p.name,attendance:y,state:T,scores:_.map(E=>Math.round(E*10)/10),tail:Zl(p.tail)}}),opened:S,today:st(),entry:w.href,code:S?ze.code:null,legacy:m,kiosk:S&&!!ze.kiosk,started:!!ze&&ze.date===r,published:er(ze),ranges:er(ze)?ze.ranges:g.map(fg),cutoff:ze?.cutoff}}te(["open","publish","close"].includes(n)&&a.length,"\uB4F1\uB85D\uC0DD\uACFC \uC218\uC5C5\uC744 \uD655\uC778\uD558\uC138\uC694.");let A=n==="open"?Tt(20):ze?.room;te(A,"\uBA3C\uC800 \uCD9C\uC11D\uC744 \uC5F4\uC5B4 \uC8FC\uC138\uC694.");let b=n==="open"?await ug(i):null,N=n==="open"?{link:v,room:A,date:r,code:b||$v(ze?.code),kiosk:!!b}:ze,B=N.kiosk?[...new Map([...it.values()].filter(S=>S.branch===i&&S.status==="\uB4F1\uB85D").concat(a).map(S=>[S.id,S])).values()]:a,U=new Map($m(B).map((S,w)=>[B[w].id,S])),$=N.kiosk?{...N,link:sa(i)}:N,V=await Promise.all(a.map(S=>ss($,U.get(S.id)))),F=V.map(S=>Le(i,"seats",S)),L=n!=="close"&&!er(ze)?await Md(g,cs?null:ih,fe.dailyKey):[];await Ke(Ae,async S=>{let w=(await S.get(l)).data();if(te(n==="open"?!w?.opened:w?.opened&&w.room===A,"\uB2E4\uB978 PC\uC5D0\uC11C \uC218\uC5C5 \uC0C1\uD0DC\uAC00 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4."),n==="close"){S.update(l,{opened:!1});return}let m=er(w)?w.cutoff:e.cutoff;te(Number.isInteger(m)&&m>=1&&m<=100,"\uD1B5\uACFC \uAE30\uC900\uC744 \uD655\uC778\uD558\uC138\uC694."),te(n!=="publish"||!er(w)&&L.length,"\uC2DC\uD5D8\uC9C0 \uC5F0\uACB0 \uC0C1\uD0DC\uB97C \uD655\uC778\uD558\uC138\uC694.");let d=w?.bank?JSON.parse(w.bank):L,p=!!w?.key?.length,y=new Date(r+"T00:00:00+09:00").getTime()+864e5,_=await Promise.all(a.map(z=>S.get(Le(i,"students",z.id)))),T=w?await Promise.all(a.map(async z=>S.get(Le(i,"seats",w.seatIds?.[z.id]||await ss(w,z.pin))))):[],E={opened:!0,until:Pe.fromMillis(y),classroom:t,date:r,room:A,cutoff:m,ranges:er(w)?w.ranges:g.map(fg),seatIds:Object.fromEntries(a.map((z,ae)=>[z.id,V[ae]]))};N.link&&Object.assign(E,{link:v,code:N.code}),N.kiosk&&(E.kiosk=!0),p?Object.assign(E,{questions:w.questions,key:w.key}):d.length&&(E.bank=JSON.stringify(d)),S.set(l,E);let H=[];_.forEach((z,ae)=>{let Y=z.data(),me=T[ae]?.data();te(Y?.classroom===t&&!me?.pending,"\uBA85\uB2E8 \uBCC0\uACBD \uB610\uB294 \uCC44\uC810 \uC911\uC785\uB2C8\uB2E4. \uC7A0\uC2DC \uD6C4 \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694.");let ne=me?.scores||[],oe=p?w.questions:me?.questions.length?me.questions:Ds(d,H);H=oe,S.set(F[ae],{id:Y.id,name:Y.name,room:A,classroom:t,date:r,lesson:c,cutoff:m,link:v,questions:oe,scores:ne,arrived:me?.arrived||null,submitted:me?.submitted||null,pending:!1,answers:[],canSubmit:!!oe.length&&(ne.at(-1)??-1)<m})})}),ze=(await vt(l)).data()}var ha=new URLSearchParams(location.search),tr=ha.get("room"),ua=ha.get("branch"),la,oh=!1;function ah(n){let e=n.scores.length+1,t=sessionStorage.getItem("attempt:"+tr)===n.room+":"+e;return{id:n.id,name:n.name,day:n.date,classLabel:ua+" "+n.classroom,title:n.questions.length?"\uC5B4\uD718 \uB370\uC77C\uB9AC":"",room:n.link||tr,opened:!0,count:n.questions.length,arrived:In(n.arrived),submitted:n.submitted?In(n.submitted):null,scores:n.scores,cutoff:n.cutoff,pending:n.pending,review:n.pending?[]:n.review||[],attempt:t&&n.canSubmit&&!n.pending?{id:e,number:e,questions:n.questions}:null}}function Wv(n){la?.(),la=Pt(n,{includeMetadataChanges:!0},e=>{e.metadata.fromCache||e.metadata.hasPendingWrites||oh||window.dispatchEvent(new CustomEvent("academy-student",{detail:ah(e.data())}))},()=>{la=null,window.dispatchEvent(new Event("academy-closed"))})}async function yg(n,e,t){let r=n==="join",i=r&&ha.get("v")==="2"&&/^[0-9a-f]{16}$/.test(e?.nonce||"");if(te(Zn.includes(ua)&&(i||/^[0-9a-f]{40}$/.test(tr)),"\uC120\uC0DD\uB2D8\uC774 \uC5F0 \uC624\uB298 \uC785\uC2E4 QR\uC744 \uD655\uC778\uD558\uC138\uC694."),r){let a=ha.get("v")==="2";a&&te(/^\d{6}$/.test(e.code),"\uAD50\uC2E4\uC5D0 \uD45C\uC2DC\uB41C \uC778\uC99D\uBC88\uD638 6\uC790\uB9AC\uB97C \uC785\uB825\uD558\uC138\uC694.");let c=i?{link:sa(ua),date:st(),code:e.code}:a?{link:tr,date:st(),code:e.code}:{room:tr};t=await ss(c,e.pin.trim().toLowerCase()),sessionStorage.removeItem("attempt:"+tr)}te(/^[a-f0-9]{64}$/.test(t),"\uB2E4\uC2DC \uC785\uC2E4\uD558\uC138\uC694.");let s=Le(ua,"seats",t);oh=!0;try{(r||n==="student/submit")&&await Ke(Ae,async c=>{let l=(await c.get(s)).data();if(te(l,e.pin.startsWith("n:")?"\uC774\uB984\xB7\uC804\uD654\uBC88\uD638 \uB4B7\uC790\uB9AC\uC640 \uAD50\uC2E4 \uC778\uC99D\uBC88\uD638\uB97C \uD655\uC778\uD558\uC138\uC694. \uB4F1\uB85D\uC774 \uC548 \uB410\uC73C\uBA74 \uC120\uC0DD\uB2D8\uAED8 \uB9D0\uC500\uD574 \uC8FC\uC138\uC694.":"\uC785\uC2E4\uBC88\uD638\uC640 \uAD50\uC2E4 \uC778\uC99D\uBC88\uD638\uB97C \uD655\uC778\uD558\uC138\uC694."),r){l.arrived||c.update(s,{arrived:Xl(),pending:!0,.../^[0-9a-f]{16}$/.test(e.nonce||"")?{nonce:e.nonce}:{}});return}te(!l.pending&&l.canSubmit&&e.attemptId===l.scores.length+1,"\uC774\uBBF8 \uCC98\uB9AC\uD55C \uB2F5\uC548\uC785\uB2C8\uB2E4."),c.update(s,{answers:e.answers,pending:!0,submitted:Xl()})});let a=(await vt(s)).data();return n==="student/start"&&(te(!a.pending&&a.canSubmit,"\uC751\uC2DC \uC0C1\uD0DC\uB97C \uD655\uC778\uD558\uC138\uC694."),sessionStorage.setItem("attempt:"+tr,a.room+":"+(a.scores.length+1))),(!la||r)&&Wv(s),r?{token:t,state:ah(a)}:ah(a)}catch(a){throw a.code==="permission-denied"?Error(r&&e.nonce?"QR \uC720\uD6A8 \uC2DC\uAC04\uC774 \uC9C0\uB0AC\uC2B5\uB2C8\uB2E4. \uC785\uAD6C \uD0DC\uBE14\uB9BF\uC758 QR\uC744 \uB2E4\uC2DC \uC2A4\uCE94\uD558\uC138\uC694.":"\uC785\uC2E4\uBC88\uD638\uB098 \uAD50\uC2E4 \uC778\uC99D\uBC88\uD638\uAC00 \uB2E4\uB974\uAC70\uB098 \uC218\uC5C5\uC774 \uB9C8\uAC10\uB418\uC5C8\uC2B5\uB2C8\uB2E4."):a}finally{oh=!1}}var vg=id(wg());var lh=n=>Le(oa(n).branch,"students",n),us=n=>n.trim().normalize("NFC");function Eg(n,e){let t=N=>N===""||N==null?null:Number(N),r=t(e.score),i=t(e.maximum),s=t(e.attempt)||1,a=t(e.percentile),c=t(e.population),l=us(e.title);te(n.status==="\uB4F1\uB85D"&&l&&["\uB370\uC77C\uB9AC","\uC8FC\uAC04","\uC6D4\uAC04","\uAE30\uCD9C"].includes(e.kind)&&["\uC5B4\uD718","\uC601\uC5B4","\uC218\uD559"].includes(e.subject)&&/^20\d\d-\d\d-\d\d$/.test(e.date)&&Number.isInteger(s)&&s>0&&r!==null&&r>=0&&i>0&&r<=i&&(a===null||a>=0&&a<=100)&&(c===null||Number.isInteger(c)&&c>=1),"\uB4F1\uB85D \uC0C1\uD0DC\uC640 \uC751\uC2DC\uC77C, \uC810\uC218, \uB9CC\uC810\uC744 \uD655\uC778\uD558\uC138\uC694.");let h=e.kind==="\uAE30\uCD9C",g=h?us(e.school):"",v=h?e.year:"";te(!h||g&&/^20\d\d$/.test(v),"\uAE30\uCD9C \uB300\uD559\uACFC \uD559\uB144\uB3C4\uB97C \uD655\uC778\uD558\uC138\uC694.");let A={kind:e.kind,title:l,subject:e.subject,date:e.date,attempt:s,school:g,year:v,score:r,maximum:i,percentile:a,population:c,origin:e.origin||"\uC9C1\uC811 \uC785\uB825",branch:n.branch},b=n.grades.find(N=>["kind","title","subject","date","attempt","school","year"].every(B=>(N[B]??"")===A[B]));return b?(te(["score","maximum","percentile","population"].every(N=>(b[N]??null)===A[N]),"\uAE30\uC874 \uC810\uC218\uC640 \uB2E4\uB985\uB2C8\uB2E4. \uC2DC\uD5D8\uBA85\xB7\uCC28\uC218\uC640 \uC6D0\uBCF8\uC744 \uD655\uC778\uD558\uC138\uC694."),0):(n.grades.unshift(A),Et(n,"\uC131\uC801",e.date+" "+l+" "+r+"/"+i),1)}function Ig(n){let e=String(n||"").replace(/\D/g,"");return te(!e||e.length>=4,"\uC804\uD654\uBC88\uD638 \uB4B7 4\uC790\uB9AC\uB97C \uD655\uC778\uD558\uC138\uC694."),e.slice(-4)}async function Hv({branch:n,classroom:e,text:t}){At(n);let r=[...it.values()].filter(g=>g.branch===n&&g.classroom===e&&g.status==="\uB4F1\uB85D");te(r.length,"\uBC18 \uBA85\uB2E8\uC744 \uD655\uC778\uD558\uC138\uC694.");let i=String(t||"").split(/\r?\n/).map(g=>g.trim()).filter(Boolean);te(i.length&&i.length<=200,"\uD55C \uC904\uC5D0 \uD55C \uBA85\uC529, 200\uC904 \uC774\uD558\uB85C \uBD99\uC5EC \uB123\uC73C\uC138\uC694.");let s=new Map,a=[],c=[],l=[];for(let g of i){let v=g.replace(/\D/g,""),A=ia(g.replace(/[0-9+()\-.,\t]/g," "));if(!A||v.length<4){l.push(g.slice(0,20));continue}let b=r.filter(N=>ia(N.name)===A);b.length?b.length>1?c.push(A):s.set(b[0].id,v.slice(-4)):a.push(A)}let h=await Ke(Ae,async g=>{let A=(await Promise.all([...s.keys()].map(b=>g.get(Le(n,"students",b))))).map(b=>b.data()).filter(b=>b&&b.classroom===e);for(let b of A){let N=s.get(b.id);b.tail!==N&&(b.tail=N,Et(b,"\uC785\uC2E4 \uD655\uC778","\uC804\uD654\uBC88\uD638 \uB4B7\uC790\uB9AC \uB4F1\uB85D"),g.set(Le(n,"students",b.id),b))}return A});for(let g of h)it.set(g.id,g);return{saved:h.length,missing:a,ambiguous:c,invalid:l}}async function Qv(n){let e=vg.default.parse(n.replace(/^\uFEFF/,""),{skipEmptyLines:"greedy"}),[t,...r]=e.data;te(!e.errors.length&&t?.join(",")==="\uD559\uC0DD\uBC88\uD638,\uD3C9\uAC00\uAD6C\uBD84,\uC751\uC2DC\uC77C,\uC2DC\uD5D8\uBA85,\uACFC\uBAA9,\uCC28\uC218,\uD559\uAD50,\uAE30\uCD9C\uB144\uB3C4,\uC6D0\uC810\uC218,\uB9CC\uC810,\uBC31\uBD84\uC704,\uC751\uC2DC\uC778\uC6D0"&&r.length,"\uACF5\uD1B5 \uC131\uC801\uD45C CSV \uC591\uC2DD\uC744 \uD655\uC778\uD558\uC138\uC694.");let i=[...new Set(r.map(s=>s[0]))];return te(i.length<=200,"200\uBA85 \uC774\uD558\uC529 \uB098\uB204\uC5B4 \uC8FC\uC138\uC694."),Ke(Ae,async s=>{let a=await Promise.all(i.map(h=>s.get(lh(h)))),c=new Map(a.map(h=>[h.id,h.data()])),l=0;for(let[h,g,v,A,b,N,B,U,$,V,F,L]of r)l+=Eg(c.get(h),{kind:g,date:v,title:A,subject:b,attempt:N,school:B,year:U,score:$,maximum:V,percentile:F,population:L,origin:"\uC131\uC801\uD45C"});for(let h of a)s.set(h.ref,c.get(h.id));return{saved:l,total:r.length}})}async function Tg(n,e){if(n==="students")return[...it.values()].sort((i,s)=>i.name.localeCompare(s.name,"ko"));if(n==="student"&&!e.action){let i=(await vt(lh(e.id))).data();return te(i,"\uD559\uC0DD \uC18C\uC18D\uC744 \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694."),it.set(e.id,i),i}if(n==="import")return Qv(e.csv);if(n==="tails")return Hv(e);if(n==="intake"){let i=At(e.branch),s="S"+(await Ft(e.request)).slice(0,12).toUpperCase(),a=us(e.name);te(a&&a.length<=50,"\uC774\uB984\uC744 \uD655\uC778\uD558\uC138\uC694.");let c=Le(i,"students",s),l={id:s,branch:i,name:a,created:In(),track:e.track,target:e.target,intake:e.note,tail:Ig(e.tail),classroom:"",status:"\uC0C1\uB2F4",pin:Tt(6),attendance:[],grades:[],reports:[],applications:[],events:[]};Et(l,"\uC2E0\uADDC\uC0C1\uB2F4",e.note||"\uC811\uC218");let h=await Ke(Ae,async g=>{let v=await g.get(c);return v.exists()?v.data():(g.set(c,l),l)});return it.set(s,h),{id:s}}let t=lh(e.student),r=await Ke(Ae,async i=>{let s=(await i.get(t)).data();te(s,"\uD559\uC0DD \uC18C\uC18D\uC774 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4.");let a=s.branch;if(n==="grade")Eg(s,e);else if(n==="application"){let c={...e,year:Number(e.year)},l=s.applications.find(h=>["school","campus","department","track","field","year"].every(g=>h[g]===c[g]));te((l?.revision||0)===c.revision,"\uB2E4\uB978 PC\uC5D0\uC11C \uC6D0\uC11C \uC815\uBCF4\uB97C \uBCC0\uACBD\uD588\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694."),delete c.report,Object.assign(c,{revision:c.revision+1,band:l?.band||"\uC9C1\uC811 \uB4F1\uB85D"}),l?Object.assign(l,c):s.applications.unshift(c),Et(s,"\uC9C0\uC6D0",c.school+" "+c.department+" \xB7 "+c.state)}else if(e.action==="attendance"){let c=us(e.lesson);te(s.status==="\uB4F1\uB85D"&&c&&e.date&&["\uCD9C\uC11D","\uC9C0\uAC01","\uACB0\uC11D","\uBCF4\uAC15"].includes(e.state),"\uC218\uC5C5\uACFC \uCD9C\uACB0\uC744 \uD655\uC778\uD558\uC138\uC694.");let l=s.attendance.find(h=>h.date===e.date&&h.lesson===c&&h.branch===a);l?l.state=e.state:s.attendance.unshift({date:e.date,lesson:c,branch:a,state:e.state}),Et(s,"\uCD9C\uACB0",e.date+" "+c+" "+e.state)}else if(e.action==="tail")s.tail=Ig(e.tail),Et(s,"\uC785\uC2E4 \uD655\uC778",s.tail?"\uC804\uD654\uBC88\uD638 \uB4B7\uC790\uB9AC \uB4F1\uB85D":"\uC804\uD654\uBC88\uD638 \uB4B7\uC790\uB9AC \uC0AD\uC81C");else if(e.action==="note")Et(s,"\uC0C1\uB2F4",e.note);else if(e.action==="enroll"||e.action==="transfer"){let c=e.action==="transfer",l=us(e.classroom);if(te(c||l&&l.length<=60,"\uC218\uAC15\uBC18\uC744 60\uC790 \uC774\uB0B4\uB85C \uC785\uB825\uD558\uC138\uC694."),s.classroom&&(s.classroom!==l||c)){let h=await i.get(Le(a,"lessons",await Ft(s.classroom+"|"+st())));te(!h.data()?.opened,"\uC9C4\uD589 \uC911\uC778 \uC218\uC5C5\uC744 \uB9C8\uAC10\uD55C \uB4A4 \uBC18\uC744 \uBCC0\uACBD\uD558\uC138\uC694.")}if(c){te(fe.branch==="\uBCF8\uBD80"&&At(e.branch)!==a,"\uBCF8\uBD80\uC5D0\uC11C \uB2E4\uB978 \uBD84\uC6D0\uC73C\uB85C \uC774\uAD00\uD574 \uC8FC\uC138\uC694.");let h=Le(e.branch,"students",s.id);te(!(await i.get(h)).exists(),"\uC774\uAD00\uD560 \uD559\uC0DD\uBC88\uD638\uB97C \uD655\uC778\uD558\uC138\uC694."),Et(s,"\uBD84\uC6D0 \uC774\uAD00",e.branch+" \xB7 "+e.note),s.branch=e.branch,s.pin=Tt(6),i.delete(t)}s.classroom=l,s.status=l?"\uB4F1\uB85D":"\uC0C1\uB2F4",Et(s,"\uC218\uAC15\uBC18",l||"\uBBF8\uBC30\uC815")}else throw Error("\uC694\uCCAD\uC744 \uD655\uC778\uD558\uC138\uC694.");return i.set(Le(s.branch,"students",s.id),s),s});it.set(r.id,r)}var da=new Map;async function hh(n){let e=await fetch("https://jjsjb88-alt.github.io/transfer-rates-dashboard/"+n);if(!e.ok)throw Error("\uACBD\uC7C1\uB960 \uC790\uB8CC \uC694\uCCAD \uC2E4\uD328");return e.text()}async function Jv(n){if(n==="data.js"){let i=await hh("data.js?v=20261217-pools");return JSON.parse(i.slice(i.indexOf("=")+1).trim().replace(/;$/,""))}let t=[...(await hh("")).matchAll(/<script src="(data-2027[\w-]*\.js(?:\?[\w=-]+)?)"/g)].map(i=>i[1]);if(t[0]?.split("?")[0]!==n)throw Error("\uBAA8\uC9D1\uD45C \uD655\uC778 \uD544\uC694");let r={schools:{},records:[]};for(let i of await Promise.all(t.map(hh))){let s=i.indexOf('{"schools":'),{schools:a,records:c}=JSON.parse(i.slice(s,i.indexOf("};",s)+1));if(!c.length||c.some(l=>!a[l.school]))throw Error("\uBAA8\uC9D1\uB2E8\uC704 \uBD88\uC77C\uCE58");r.records=r.records.filter(l=>!a[l.school]).concat(c),Object.assign(r.schools,a)}return r}async function Yv({year:n,q:e,track:t,directory:r}){let i=n==="2027"?"data-2027.js":"data.js";da.has(i)||da.set(i,Jv(i).catch(()=>{throw da.delete(i),Error("\uACBD\uC7C1\uB960 \uC790\uB8CC\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.")}));let s=await da.get(i);if(n==="2027"&&!e&&r){let l=[...new Set(s.records.filter(h=>h.track===(t==="\uC77C\uBC18"?"general":"bachelor")).map(h=>h.school))];return{schools:l,totals:Object.fromEntries(l.map(h=>[h,s.schools[h]?.totals]))}}let a=e.replaceAll("\uB300\uD559\uAD50","\uB300").replaceAll("\uC2DD\uC601","\uC2DD\uD488\uC601\uC591").trim().split(/\s+/),c=[];for(let l of s.records){if(l.track!==(t==="\uC77C\uBC18"?"general":"bachelor"))continue;let h=admissionLabels.describe(l.school,l.major,n,t),g=[l.school,l.major,l.division,l.field,h.name,...h.tags].join(" ");if(!a.every(L=>g.includes(L)))continue;let v=n==="2027",A=v?s.schools[l.school]:null,b=v?[l.seats,l.apps,l.rate]:l["y"+n.slice(2)];if(!b)continue;let[N,B,U]=b,$=n==="2026"?s.notices?.[l.notice]:null,V="y"+n.slice(2),F=v?l.seatText||l.kind&&l.kind+" "+N+"\uBA85":l[V+"Text"]||(l.pool?.[V]?"\uACF5\uB3D9 \uCD94\uC815 \xB7 "+N+"\uBA85":l.check?.includes(V)?"\uC120\uBC1C \uBC29\uC2DD \uBBF8\uD655\uC778":"");c.push({school:l.school,major:l.major,seats:N,seatText:F,apps:B,rate:U,asof:A?.asOf||"",guide:A?.guide||$?.source||"",note:v?l.note||A?.note:$?.text})}return{year:n,track:t,total:c.length,rows:c.slice(0,100)}}async function Xv(n){let e=["\uC785\uC2DC\uC815\uBCF4","\uAE30\uCD9C\uBD84\uC11D","\uBB38\uC81C\xB7\uD574\uC124","\uC218\uC5C5\uC790\uB8CC","\uBAA8\uC758\uACE0\uC0AC","\uBC30\uCE58\uC0C1\uB2F4","\uBD84\uC6D0\uC6B4\uC601"],t=Yn(Ae,"academyLibrary");if(n.title){te(!n.bytes&&/^https:\/\//i.test(n.url),"\uD30C\uC77C\uC740 \uC0AC\uB0B4 \uB4DC\uB77C\uC774\uBE0C\uC5D0 \uC62C\uB9AC\uACE0 https \uB9C1\uD06C\uB97C \uB4F1\uB85D\uD558\uC138\uC694.");let r=Yt(t,await Ft(n.url));return Ke(Ae,async i=>(await i.get(r)).exists()?{saved:!1}:(i.set(r,{title:n.title,year:n.year,category:n.category,url:n.url,branch:fe.branch}),{saved:!0}))}return{groups:e,tools:[],rows:(await na(t)).docs.map(r=>r.data()).filter(r=>/^https:\/\//.test(r.url))}}async function Zv(n,e,t){let[r,i]=n.replace(/^\/api\//,"").split("?"),s=e??Object.fromEntries(new URLSearchParams(i));if(r==="session")return Wm();if(r==="login")return Km(s);if(r==="logout")return os();if(r==="join"||r.startsWith("student/"))return yg(r,e,t);if(te(fe,"\uBA3C\uC800 \uB85C\uADF8\uC778\uD558\uC138\uC694."),te(!fe.kiosk,"\uC785\uAD6C \uD0DC\uBE14\uB9BF \uACC4\uC815\uC740 \uCD9C\uC11D QR\uB9CC \uD45C\uC2DC\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4."),r==="kiosk-config")return s.enabled===void 0?rh(s.branch):cg(s.branch,s.enabled);if(r==="diary"){let a=await fetch("./diary.enc",{cache:"no-cache"});if(!a.ok)throw Error("\uC77C\uC815 \uC790\uB8CC\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.");return Ya(await a.text(),fe.dailyKey)}return r==="daily-settings"?{key:fe.dailyKey}:r.startsWith("class/")?_g(r.slice(6),s):r==="materials"?s.tools?{tools:[]}:Xv(s):r==="admissions"?Yv(s):Tg(r,s)}window.Academy={api:Zv,qr:gg,diary:ng,kiosk:{watch:lg,rotate:hg,every:th},generator:n=>Hm(n||new URLSearchParams({branch:fe.branch==="\uBCF8\uBD80"?Zn[0]:fe.branch}))};window.addEventListener("pageshow",n=>{n.persisted&&location.reload()});})();
