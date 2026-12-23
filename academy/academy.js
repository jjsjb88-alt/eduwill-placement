(()=>{var Ey=Object.create;var lf=Object.defineProperty;var Ty=Object.getOwnPropertyDescriptor;var by=Object.getOwnPropertyNames;var Ay=Object.getPrototypeOf,Sy=Object.prototype.hasOwnProperty;var hf=(n,e)=>()=>(e||n((e={exports:{}}).exports,e),e.exports);var Ry=(n,e,t,r)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of by(e))!Sy.call(n,i)&&i!==t&&lf(n,i,{get:()=>e[i],enumerable:!(r=Ty(e,i))||r.enumerable});return n};var df=(n,e,t)=>(t=n!=null?Ey(Ay(n)):{},Ry(e||!n||!n.__esModule?lf(t,"default",{value:n,enumerable:!0}):t,n));var f_=hf((h_,d_)=>{var l_=(function(){var n=function(R,V){var C=236,x=17,I=R,p=t[V],d=null,f=0,y=null,w=[],b={},T=function(B,O){f=I*4+17,d=(function(N){for(var F=new Array(N),L=0;L<N;L+=1){F[L]=new Array(N);for(var z=0;z<N;z+=1)F[L][z]=null}return F})(f),$(0,0),$(f-7,0),$(0,f-7),X(),ae(),re(B,O),I>=7&&Ie(B),y==null&&(y=Me(I,p,w)),ue(y,O)},$=function(B,O){for(var N=-1;N<=7;N+=1)if(!(B+N<=-1||f<=B+N))for(var F=-1;F<=7;F+=1)O+F<=-1||f<=O+F||(0<=N&&N<=6&&(F==0||F==6)||0<=F&&F<=6&&(N==0||N==6)||2<=N&&N<=4&&2<=F&&F<=4?d[B+N][O+F]=!0:d[B+N][O+F]=!1)},K=function(){for(var B=0,O=0,N=0;N<8;N+=1){T(!0,N);var F=i.getLostPoint(b);(N==0||B>F)&&(B=F,O=N)}return O},ae=function(){for(var B=8;B<f-8;B+=1)d[B][6]==null&&(d[B][6]=B%2==0);for(var O=8;O<f-8;O+=1)d[6][O]==null&&(d[6][O]=O%2==0)},X=function(){for(var B=i.getPatternPosition(I),O=0;O<B.length;O+=1)for(var N=0;N<B.length;N+=1){var F=B[O],L=B[N];if(d[F][L]==null)for(var z=-2;z<=2;z+=1)for(var J=-2;J<=2;J+=1)z==-2||z==2||J==-2||J==2||z==0&&J==0?d[F+z][L+J]=!0:d[F+z][L+J]=!1}},Ie=function(B){for(var O=i.getBCHTypeNumber(I),N=0;N<18;N+=1){var F=!B&&(O>>N&1)==1;d[Math.floor(N/3)][N%3+f-8-3]=F}for(var N=0;N<18;N+=1){var F=!B&&(O>>N&1)==1;d[N%3+f-8-3][Math.floor(N/3)]=F}},re=function(B,O){for(var N=p<<3|O,F=i.getBCHTypeInfo(N),L=0;L<15;L+=1){var z=!B&&(F>>L&1)==1;L<6?d[L][8]=z:L<8?d[L+1][8]=z:d[f-15+L][8]=z}for(var L=0;L<15;L+=1){var z=!B&&(F>>L&1)==1;L<8?d[8][f-L-1]=z:L<9?d[8][15-L-1+1]=z:d[8][15-L-1]=z}d[f-8][8]=!B},ue=function(B,O){for(var N=-1,F=f-1,L=7,z=0,J=i.getMaskFunction(O),H=f-1;H>0;H-=2)for(H==6&&(H-=1);;){for(var ne=0;ne<2;ne+=1)if(d[F][H-ne]==null){var te=!1;z<B.length&&(te=(B[z]>>>L&1)==1);var ee=J(F,H-ne);ee&&(te=!te),d[F][H-ne]=te,L-=1,L==-1&&(z+=1,L=7)}if(F+=N,F<0||f<=F){F-=N,N=-N;break}}},Z=function(B,O){for(var N=0,F=0,L=0,z=new Array(O.length),J=new Array(O.length),H=0;H<O.length;H+=1){var ne=O[H].dataCount,te=O[H].totalCount-ne;F=Math.max(F,ne),L=Math.max(L,te),z[H]=new Array(ne);for(var ee=0;ee<z[H].length;ee+=1)z[H][ee]=255&B.getBuffer()[ee+N];N+=ne;var he=i.getErrorCorrectPolynomial(te),fe=a(z[H],he.getLength()-1),Ce=fe.mod(he);J[H]=new Array(he.getLength()-1);for(var ee=0;ee<J[H].length;ee+=1){var ht=ee+Ce.getLength()-J[H].length;J[H][ee]=ht>=0?Ce.getAt(ht):0}}for(var Ae=0,ee=0;ee<O.length;ee+=1)Ae+=O[ee].totalCount;for(var xe=new Array(Ae),De=0,ee=0;ee<F;ee+=1)for(var H=0;H<O.length;H+=1)ee<z[H].length&&(xe[De]=z[H][ee],De+=1);for(var ee=0;ee<L;ee+=1)for(var H=0;H<O.length;H+=1)ee<J[H].length&&(xe[De]=J[H][ee],De+=1);return xe},Me=function(B,O,N){for(var F=c.getRSBlocks(B,O),L=u(),z=0;z<N.length;z+=1){var J=N[z];L.put(J.getMode(),4),L.put(J.getLength(),i.getLengthInBits(J.getMode(),B)),J.write(L)}for(var H=0,z=0;z<F.length;z+=1)H+=F[z].dataCount;if(L.getLengthInBits()>H*8)throw"code length overflow. ("+L.getLengthInBits()+">"+H*8+")";for(L.getLengthInBits()+4<=H*8&&L.put(0,4);L.getLengthInBits()%8!=0;)L.putBit(!1);for(;!(L.getLengthInBits()>=H*8||(L.put(C,8),L.getLengthInBits()>=H*8));)L.put(x,8);return Z(L,F)};b.addData=function(B,O){O=O||"Byte";var N=null;switch(O){case"Numeric":N=h(B);break;case"Alphanumeric":N=g(B);break;case"Byte":N=_(B);break;case"Kanji":N=E(B);break;default:throw"mode:"+O}w.push(N),y=null},b.isDark=function(B,O){if(B<0||f<=B||O<0||f<=O)throw B+","+O;return d[B][O]},b.getModuleCount=function(){return f},b.make=function(){if(I<1){for(var B=1;B<40;B++){for(var O=c.getRSBlocks(B,p),N=u(),F=0;F<w.length;F++){var L=w[F];N.put(L.getMode(),4),N.put(L.getLength(),i.getLengthInBits(L.getMode(),B)),L.write(N)}for(var z=0,F=0;F<O.length;F++)z+=O[F].dataCount;if(N.getLengthInBits()<=z*8)break}I=B}T(!1,K())},b.createTableTag=function(B,O){B=B||2,O=typeof O>"u"?B*4:O;var N="";N+='<table style="',N+=" border-width: 0px; border-style: none;",N+=" border-collapse: collapse;",N+=" padding: 0px; margin: "+O+"px;",N+='">',N+="<tbody>";for(var F=0;F<b.getModuleCount();F+=1){N+="<tr>";for(var L=0;L<b.getModuleCount();L+=1)N+='<td style="',N+=" border-width: 0px; border-style: none;",N+=" border-collapse: collapse;",N+=" padding: 0px; margin: 0px;",N+=" width: "+B+"px;",N+=" height: "+B+"px;",N+=" background-color: ",N+=b.isDark(F,L)?"#000000":"#ffffff",N+=";",N+='"/>';N+="</tr>"}return N+="</tbody>",N+="</table>",N},b.createSvgTag=function(B,O,N,F){var L={};typeof arguments[0]=="object"&&(L=arguments[0],B=L.cellSize,O=L.margin,N=L.alt,F=L.title),B=B||2,O=typeof O>"u"?B*4:O,N=typeof N=="string"?{text:N}:N||{},N.text=N.text||null,N.id=N.text?N.id||"qrcode-description":null,F=typeof F=="string"?{text:F}:F||{},F.text=F.text||null,F.id=F.text?F.id||"qrcode-title":null;var z=b.getModuleCount()*B+O*2,J,H,ne,te,ee="",he;for(he="l"+B+",0 0,"+B+" -"+B+",0 0,-"+B+"z ",ee+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',ee+=L.scalable?"":' width="'+z+'px" height="'+z+'px"',ee+=' viewBox="0 0 '+z+" "+z+'" ',ee+=' preserveAspectRatio="xMinYMin meet"',ee+=F.text||N.text?' role="img" aria-labelledby="'+be([F.id,N.id].join(" ").trim())+'"':"",ee+=">",ee+=F.text?'<title id="'+be(F.id)+'">'+be(F.text)+"</title>":"",ee+=N.text?'<description id="'+be(N.id)+'">'+be(N.text)+"</description>":"",ee+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',ee+='<path d="',ne=0;ne<b.getModuleCount();ne+=1)for(te=ne*B+O,J=0;J<b.getModuleCount();J+=1)b.isDark(ne,J)&&(H=J*B+O,ee+="M"+H+","+te+he);return ee+='" stroke="transparent" fill="black"/>',ee+="</svg>",ee},b.createDataURL=function(B,O){B=B||2,O=typeof O>"u"?B*4:O;var N=b.getModuleCount()*B+O*2,F=O,L=N-O;return U(N,N,function(z,J){if(F<=z&&z<L&&F<=J&&J<L){var H=Math.floor((z-F)/B),ne=Math.floor((J-F)/B);return b.isDark(ne,H)?0:1}else return 1})},b.createImgTag=function(B,O,N){B=B||2,O=typeof O>"u"?B*4:O;var F=b.getModuleCount()*B+O*2,L="";return L+="<img",L+=' src="',L+=b.createDataURL(B,O),L+='"',L+=' width="',L+=F,L+='"',L+=' height="',L+=F,L+='"',N&&(L+=' alt="',L+=be(N),L+='"'),L+="/>",L};var be=function(B){for(var O="",N=0;N<B.length;N+=1){var F=B.charAt(N);switch(F){case"<":O+="&lt;";break;case">":O+="&gt;";break;case"&":O+="&amp;";break;case'"':O+="&quot;";break;default:O+=F;break}}return O},Le=function(B){var O=1;B=typeof B>"u"?O*2:B;var N=b.getModuleCount()*O+B*2,F=B,L=N-B,z,J,H,ne,te,ee={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},he={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},fe="";for(z=0;z<N;z+=2){for(H=Math.floor((z-F)/O),ne=Math.floor((z+1-F)/O),J=0;J<N;J+=1)te="\u2588",F<=J&&J<L&&F<=z&&z<L&&b.isDark(H,Math.floor((J-F)/O))&&(te=" "),F<=J&&J<L&&F<=z+1&&z+1<L&&b.isDark(ne,Math.floor((J-F)/O))?te+=" ":te+="\u2588",fe+=B<1&&z+1>=L?he[te]:ee[te];fe+=`
`}return N%2&&B>0?fe.substring(0,fe.length-N-1)+Array(N+1).join("\u2580"):fe.substring(0,fe.length-1)};return b.createASCII=function(B,O){if(B=B||1,B<2)return Le(O);B-=1,O=typeof O>"u"?B*2:O;var N=b.getModuleCount()*B+O*2,F=O,L=N-O,z,J,H,ne,te=Array(B+1).join("\u2588\u2588"),ee=Array(B+1).join("  "),he="",fe="";for(z=0;z<N;z+=1){for(H=Math.floor((z-F)/B),fe="",J=0;J<N;J+=1)ne=1,F<=J&&J<L&&F<=z&&z<L&&b.isDark(H,Math.floor((J-F)/B))&&(ne=0),fe+=ne?te:ee;for(H=0;H<B;H+=1)he+=fe+`
`}return he.substring(0,he.length-1)},b.renderTo2dContext=function(B,O){O=O||2;for(var N=b.getModuleCount(),F=0;F<N;F++)for(var L=0;L<N;L++)B.fillStyle=b.isDark(F,L)?"black":"white",B.fillRect(F*O,L*O,O,O)},b};n.stringToBytesFuncs={default:function(R){for(var V=[],C=0;C<R.length;C+=1){var x=R.charCodeAt(C);V.push(x&255)}return V}},n.stringToBytes=n.stringToBytesFuncs.default,n.createStringToBytes=function(R,V){var C=(function(){for(var I=D(R),p=function(){var ae=I.read();if(ae==-1)throw"eof";return ae},d=0,f={};;){var y=I.read();if(y==-1)break;var w=p(),b=p(),T=p(),$=String.fromCharCode(y<<8|w),K=b<<8|T;f[$]=K,d+=1}if(d!=V)throw d+" != "+V;return f})(),x=63;return function(I){for(var p=[],d=0;d<I.length;d+=1){var f=I.charCodeAt(d);if(f<128)p.push(f);else{var y=C[I.charAt(d)];typeof y=="number"?(y&255)==y?p.push(y):(p.push(y>>>8),p.push(y&255)):p.push(x)}}return p}};var e={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},t={L:1,M:0,Q:3,H:2},r={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},i=(function(){var R=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],V=1335,C=7973,x=21522,I={},p=function(d){for(var f=0;d!=0;)f+=1,d>>>=1;return f};return I.getBCHTypeInfo=function(d){for(var f=d<<10;p(f)-p(V)>=0;)f^=V<<p(f)-p(V);return(d<<10|f)^x},I.getBCHTypeNumber=function(d){for(var f=d<<12;p(f)-p(C)>=0;)f^=C<<p(f)-p(C);return d<<12|f},I.getPatternPosition=function(d){return R[d-1]},I.getMaskFunction=function(d){switch(d){case r.PATTERN000:return function(f,y){return(f+y)%2==0};case r.PATTERN001:return function(f,y){return f%2==0};case r.PATTERN010:return function(f,y){return y%3==0};case r.PATTERN011:return function(f,y){return(f+y)%3==0};case r.PATTERN100:return function(f,y){return(Math.floor(f/2)+Math.floor(y/3))%2==0};case r.PATTERN101:return function(f,y){return f*y%2+f*y%3==0};case r.PATTERN110:return function(f,y){return(f*y%2+f*y%3)%2==0};case r.PATTERN111:return function(f,y){return(f*y%3+(f+y)%2)%2==0};default:throw"bad maskPattern:"+d}},I.getErrorCorrectPolynomial=function(d){for(var f=a([1],0),y=0;y<d;y+=1)f=f.multiply(a([1,s.gexp(y)],0));return f},I.getLengthInBits=function(d,f){if(1<=f&&f<10)switch(d){case e.MODE_NUMBER:return 10;case e.MODE_ALPHA_NUM:return 9;case e.MODE_8BIT_BYTE:return 8;case e.MODE_KANJI:return 8;default:throw"mode:"+d}else if(f<27)switch(d){case e.MODE_NUMBER:return 12;case e.MODE_ALPHA_NUM:return 11;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 10;default:throw"mode:"+d}else if(f<41)switch(d){case e.MODE_NUMBER:return 14;case e.MODE_ALPHA_NUM:return 13;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 12;default:throw"mode:"+d}else throw"type:"+f},I.getLostPoint=function(d){for(var f=d.getModuleCount(),y=0,w=0;w<f;w+=1)for(var b=0;b<f;b+=1){for(var T=0,$=d.isDark(w,b),K=-1;K<=1;K+=1)if(!(w+K<0||f<=w+K))for(var ae=-1;ae<=1;ae+=1)b+ae<0||f<=b+ae||K==0&&ae==0||$==d.isDark(w+K,b+ae)&&(T+=1);T>5&&(y+=3+T-5)}for(var w=0;w<f-1;w+=1)for(var b=0;b<f-1;b+=1){var X=0;d.isDark(w,b)&&(X+=1),d.isDark(w+1,b)&&(X+=1),d.isDark(w,b+1)&&(X+=1),d.isDark(w+1,b+1)&&(X+=1),(X==0||X==4)&&(y+=3)}for(var w=0;w<f;w+=1)for(var b=0;b<f-6;b+=1)d.isDark(w,b)&&!d.isDark(w,b+1)&&d.isDark(w,b+2)&&d.isDark(w,b+3)&&d.isDark(w,b+4)&&!d.isDark(w,b+5)&&d.isDark(w,b+6)&&(y+=40);for(var b=0;b<f;b+=1)for(var w=0;w<f-6;w+=1)d.isDark(w,b)&&!d.isDark(w+1,b)&&d.isDark(w+2,b)&&d.isDark(w+3,b)&&d.isDark(w+4,b)&&!d.isDark(w+5,b)&&d.isDark(w+6,b)&&(y+=40);for(var Ie=0,b=0;b<f;b+=1)for(var w=0;w<f;w+=1)d.isDark(w,b)&&(Ie+=1);var re=Math.abs(100*Ie/f/f-50)/5;return y+=re*10,y},I})(),s=(function(){for(var R=new Array(256),V=new Array(256),C=0;C<8;C+=1)R[C]=1<<C;for(var C=8;C<256;C+=1)R[C]=R[C-4]^R[C-5]^R[C-6]^R[C-8];for(var C=0;C<255;C+=1)V[R[C]]=C;var x={};return x.glog=function(I){if(I<1)throw"glog("+I+")";return V[I]},x.gexp=function(I){for(;I<0;)I+=255;for(;I>=256;)I-=255;return R[I]},x})();function a(R,V){if(typeof R.length>"u")throw R.length+"/"+V;var C=(function(){for(var I=0;I<R.length&&R[I]==0;)I+=1;for(var p=new Array(R.length-I+V),d=0;d<R.length-I;d+=1)p[d]=R[d+I];return p})(),x={};return x.getAt=function(I){return C[I]},x.getLength=function(){return C.length},x.multiply=function(I){for(var p=new Array(x.getLength()+I.getLength()-1),d=0;d<x.getLength();d+=1)for(var f=0;f<I.getLength();f+=1)p[d+f]^=s.gexp(s.glog(x.getAt(d))+s.glog(I.getAt(f)));return a(p,0)},x.mod=function(I){if(x.getLength()-I.getLength()<0)return x;for(var p=s.glog(x.getAt(0))-s.glog(I.getAt(0)),d=new Array(x.getLength()),f=0;f<x.getLength();f+=1)d[f]=x.getAt(f);for(var f=0;f<I.getLength();f+=1)d[f]^=s.gexp(s.glog(I.getAt(f))+p);return a(d,0).mod(I)},x}var c=(function(){var R=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],V=function(I,p){var d={};return d.totalCount=I,d.dataCount=p,d},C={},x=function(I,p){switch(p){case t.L:return R[(I-1)*4+0];case t.M:return R[(I-1)*4+1];case t.Q:return R[(I-1)*4+2];case t.H:return R[(I-1)*4+3];default:return}};return C.getRSBlocks=function(I,p){var d=x(I,p);if(typeof d>"u")throw"bad rs block @ typeNumber:"+I+"/errorCorrectionLevel:"+p;for(var f=d.length/3,y=[],w=0;w<f;w+=1)for(var b=d[w*3+0],T=d[w*3+1],$=d[w*3+2],K=0;K<b;K+=1)y.push(V(T,$));return y},C})(),u=function(){var R=[],V=0,C={};return C.getBuffer=function(){return R},C.getAt=function(x){var I=Math.floor(x/8);return(R[I]>>>7-x%8&1)==1},C.put=function(x,I){for(var p=0;p<I;p+=1)C.putBit((x>>>I-p-1&1)==1)},C.getLengthInBits=function(){return V},C.putBit=function(x){var I=Math.floor(V/8);R.length<=I&&R.push(0),x&&(R[I]|=128>>>V%8),V+=1},C},h=function(R){var V=e.MODE_NUMBER,C=R,x={};x.getMode=function(){return V},x.getLength=function(d){return C.length},x.write=function(d){for(var f=C,y=0;y+2<f.length;)d.put(I(f.substring(y,y+3)),10),y+=3;y<f.length&&(f.length-y==1?d.put(I(f.substring(y,y+1)),4):f.length-y==2&&d.put(I(f.substring(y,y+2)),7))};var I=function(d){for(var f=0,y=0;y<d.length;y+=1)f=f*10+p(d.charAt(y));return f},p=function(d){if("0"<=d&&d<="9")return d.charCodeAt(0)-48;throw"illegal char :"+d};return x},g=function(R){var V=e.MODE_ALPHA_NUM,C=R,x={};x.getMode=function(){return V},x.getLength=function(p){return C.length},x.write=function(p){for(var d=C,f=0;f+1<d.length;)p.put(I(d.charAt(f))*45+I(d.charAt(f+1)),11),f+=2;f<d.length&&p.put(I(d.charAt(f)),6)};var I=function(p){if("0"<=p&&p<="9")return p.charCodeAt(0)-48;if("A"<=p&&p<="Z")return p.charCodeAt(0)-65+10;switch(p){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+p}};return x},_=function(R){var V=e.MODE_8BIT_BYTE,C=R,x=n.stringToBytes(R),I={};return I.getMode=function(){return V},I.getLength=function(p){return x.length},I.write=function(p){for(var d=0;d<x.length;d+=1)p.put(x[d],8)},I},E=function(R){var V=e.MODE_KANJI,C=R,x=n.stringToBytesFuncs.SJIS;if(!x)throw"sjis not supported.";(function(d,f){var y=x(d);if(y.length!=2||(y[0]<<8|y[1])!=f)throw"sjis not supported."})("\u53CB",38726);var I=x(R),p={};return p.getMode=function(){return V},p.getLength=function(d){return~~(I.length/2)},p.write=function(d){for(var f=I,y=0;y+1<f.length;){var w=(255&f[y])<<8|255&f[y+1];if(33088<=w&&w<=40956)w-=33088;else if(57408<=w&&w<=60351)w-=49472;else throw"illegal char at "+(y+1)+"/"+w;w=(w>>>8&255)*192+(w&255),d.put(w,13),y+=2}if(y<f.length)throw"illegal char at "+(y+1)},p},A=function(){var R=[],V={};return V.writeByte=function(C){R.push(C&255)},V.writeShort=function(C){V.writeByte(C),V.writeByte(C>>>8)},V.writeBytes=function(C,x,I){x=x||0,I=I||C.length;for(var p=0;p<I;p+=1)V.writeByte(C[p+x])},V.writeString=function(C){for(var x=0;x<C.length;x+=1)V.writeByte(C.charCodeAt(x))},V.toByteArray=function(){return R},V.toString=function(){var C="";C+="[";for(var x=0;x<R.length;x+=1)x>0&&(C+=","),C+=R[x];return C+="]",C},V},S=function(){var R=0,V=0,C=0,x="",I={},p=function(f){x+=String.fromCharCode(d(f&63))},d=function(f){if(!(f<0)){if(f<26)return 65+f;if(f<52)return 97+(f-26);if(f<62)return 48+(f-52);if(f==62)return 43;if(f==63)return 47}throw"n:"+f};return I.writeByte=function(f){for(R=R<<8|f&255,V+=8,C+=1;V>=6;)p(R>>>V-6),V-=6},I.flush=function(){if(V>0&&(p(R<<6-V),R=0,V=0),C%3!=0)for(var f=3-C%3,y=0;y<f;y+=1)x+="="},I.toString=function(){return x},I},D=function(R){var V=R,C=0,x=0,I=0,p={};p.read=function(){for(;I<8;){if(C>=V.length){if(I==0)return-1;throw"unexpected end of file./"+I}var f=V.charAt(C);if(C+=1,f=="=")return I=0,-1;if(f.match(/^\s$/))continue;x=x<<6|d(f.charCodeAt(0)),I+=6}var y=x>>>I-8&255;return I-=8,y};var d=function(f){if(65<=f&&f<=90)return f-65;if(97<=f&&f<=122)return f-97+26;if(48<=f&&f<=57)return f-48+52;if(f==43)return 62;if(f==47)return 63;throw"c:"+f};return p},P=function(R,V){var C=R,x=V,I=new Array(R*V),p={};p.setPixel=function(w,b,T){I[b*C+w]=T},p.write=function(w){w.writeString("GIF87a"),w.writeShort(C),w.writeShort(x),w.writeByte(128),w.writeByte(0),w.writeByte(0),w.writeByte(0),w.writeByte(0),w.writeByte(0),w.writeByte(255),w.writeByte(255),w.writeByte(255),w.writeString(","),w.writeShort(0),w.writeShort(0),w.writeShort(C),w.writeShort(x),w.writeByte(0);var b=2,T=f(b);w.writeByte(b);for(var $=0;T.length-$>255;)w.writeByte(255),w.writeBytes(T,$,255),$+=255;w.writeByte(T.length-$),w.writeBytes(T,$,T.length-$),w.writeByte(0),w.writeString(";")};var d=function(w){var b=w,T=0,$=0,K={};return K.write=function(ae,X){if(ae>>>X)throw"length over";for(;T+X>=8;)b.writeByte(255&(ae<<T|$)),X-=8-T,ae>>>=8-T,$=0,T=0;$=ae<<T|$,T=T+X},K.flush=function(){T>0&&b.writeByte($)},K},f=function(w){for(var b=1<<w,T=(1<<w)+1,$=w+1,K=y(),ae=0;ae<b;ae+=1)K.add(String.fromCharCode(ae));K.add(String.fromCharCode(b)),K.add(String.fromCharCode(T));var X=A(),Ie=d(X);Ie.write(b,$);var re=0,ue=String.fromCharCode(I[re]);for(re+=1;re<I.length;){var Z=String.fromCharCode(I[re]);re+=1,K.contains(ue+Z)?ue=ue+Z:(Ie.write(K.indexOf(ue),$),K.size()<4095&&(K.size()==1<<$&&($+=1),K.add(ue+Z)),ue=Z)}return Ie.write(K.indexOf(ue),$),Ie.write(T,$),Ie.flush(),X.toByteArray()},y=function(){var w={},b=0,T={};return T.add=function($){if(T.contains($))throw"dup key:"+$;w[$]=b,b+=1},T.size=function(){return b},T.indexOf=function($){return w[$]},T.contains=function($){return typeof w[$]<"u"},T};return p},U=function(R,V,C){for(var x=P(R,V),I=0;I<V;I+=1)for(var p=0;p<R;p+=1)x.setPixel(p,I,C(p,I));var d=A();x.write(d);for(var f=S(),y=d.toByteArray(),w=0;w<y.length;w+=1)f.writeByte(y[w]);return f.flush(),"data:image/gif;base64,"+f};return n})();(function(){l_.stringToBytesFuncs["UTF-8"]=function(n){function e(t){for(var r=[],i=0;i<t.length;i++){var s=t.charCodeAt(i);s<128?r.push(s):s<2048?r.push(192|s>>6,128|s&63):s<55296||s>=57344?r.push(224|s>>12,128|s>>6&63,128|s&63):(i++,s=65536+((s&1023)<<10|t.charCodeAt(i)&1023),r.push(240|s>>18,128|s>>12&63,128|s>>6&63,128|s&63))}return r}return e(n)}})();(function(n){typeof define=="function"&&define.amd?define([],n):typeof h_=="object"&&(d_.exports=n())})(function(){return l_})});var U_=hf((sd,od)=>{/* @license
Papa Parse
v5.5.3
https://github.com/mholt/PapaParse
License: MIT
*/((n,e)=>{typeof define=="function"&&define.amd?define([],e):typeof od=="object"&&typeof sd<"u"?od.exports=e():n.Papa=e()})(sd,function n(){var e=typeof self<"u"?self:typeof window<"u"?window:e!==void 0?e:{},t,r=!e.document&&!!e.postMessage,i=e.IS_PAPA_WORKER||!1,s={},a=0,c={};function u(I){this._handle=null,this._finished=!1,this._completed=!1,this._halted=!1,this._input=null,this._baseIndex=0,this._partialLine="",this._rowCount=0,this._start=0,this._nextChunk=null,this.isFirstChunk=!0,this._completeResults={data:[],errors:[],meta:{}},function(p){var d=V(p);d.chunkSize=parseInt(d.chunkSize),p.step||p.chunk||(d.chunkSize=null),this._handle=new A(d),(this._handle.streamer=this)._config=d}.call(this,I),this.parseChunk=function(p,d){var f=parseInt(this._config.skipFirstNLines)||0;if(this.isFirstChunk&&0<f){let w=this._config.newline;w||(y=this._config.quoteChar||'"',w=this._handle.guessLineEndings(p,y)),p=[...p.split(w).slice(f)].join(w)}this.isFirstChunk&&x(this._config.beforeFirstChunk)&&(y=this._config.beforeFirstChunk(p))!==void 0&&(p=y),this.isFirstChunk=!1,this._halted=!1;var f=this._partialLine+p,y=(this._partialLine="",this._handle.parse(f,this._baseIndex,!this._finished));if(!this._handle.paused()&&!this._handle.aborted()){if(p=y.meta.cursor,f=(this._finished||(this._partialLine=f.substring(p-this._baseIndex),this._baseIndex=p),y&&y.data&&(this._rowCount+=y.data.length),this._finished||this._config.preview&&this._rowCount>=this._config.preview),i)e.postMessage({results:y,workerId:c.WORKER_ID,finished:f});else if(x(this._config.chunk)&&!d){if(this._config.chunk(y,this._handle),this._handle.paused()||this._handle.aborted())return void(this._halted=!0);this._completeResults=y=void 0}return this._config.step||this._config.chunk||(this._completeResults.data=this._completeResults.data.concat(y.data),this._completeResults.errors=this._completeResults.errors.concat(y.errors),this._completeResults.meta=y.meta),this._completed||!f||!x(this._config.complete)||y&&y.meta.aborted||(this._config.complete(this._completeResults,this._input),this._completed=!0),f||y&&y.meta.paused||this._nextChunk(),y}this._halted=!0},this._sendError=function(p){x(this._config.error)?this._config.error(p):i&&this._config.error&&e.postMessage({workerId:c.WORKER_ID,error:p,finished:!1})}}function h(I){var p;(I=I||{}).chunkSize||(I.chunkSize=c.RemoteChunkSize),u.call(this,I),this._nextChunk=r?function(){this._readChunk(),this._chunkLoaded()}:function(){this._readChunk()},this.stream=function(d){this._input=d,this._nextChunk()},this._readChunk=function(){if(this._finished)this._chunkLoaded();else{if(p=new XMLHttpRequest,this._config.withCredentials&&(p.withCredentials=this._config.withCredentials),r||(p.onload=C(this._chunkLoaded,this),p.onerror=C(this._chunkError,this)),p.open(this._config.downloadRequestBody?"POST":"GET",this._input,!r),this._config.downloadRequestHeaders){var d,f=this._config.downloadRequestHeaders;for(d in f)p.setRequestHeader(d,f[d])}var y;this._config.chunkSize&&(y=this._start+this._config.chunkSize-1,p.setRequestHeader("Range","bytes="+this._start+"-"+y));try{p.send(this._config.downloadRequestBody)}catch(w){this._chunkError(w.message)}r&&p.status===0&&this._chunkError()}},this._chunkLoaded=function(){p.readyState===4&&(p.status<200||400<=p.status?this._chunkError():(this._start+=this._config.chunkSize||p.responseText.length,this._finished=!this._config.chunkSize||this._start>=(d=>(d=d.getResponseHeader("Content-Range"))!==null?parseInt(d.substring(d.lastIndexOf("/")+1)):-1)(p),this.parseChunk(p.responseText)))},this._chunkError=function(d){d=p.statusText||d,this._sendError(new Error(d))}}function g(I){(I=I||{}).chunkSize||(I.chunkSize=c.LocalChunkSize),u.call(this,I);var p,d,f=typeof FileReader<"u";this.stream=function(y){this._input=y,d=y.slice||y.webkitSlice||y.mozSlice,f?((p=new FileReader).onload=C(this._chunkLoaded,this),p.onerror=C(this._chunkError,this)):p=new FileReaderSync,this._nextChunk()},this._nextChunk=function(){this._finished||this._config.preview&&!(this._rowCount<this._config.preview)||this._readChunk()},this._readChunk=function(){var y=this._input,w=(this._config.chunkSize&&(w=Math.min(this._start+this._config.chunkSize,this._input.size),y=d.call(y,this._start,w)),p.readAsText(y,this._config.encoding));f||this._chunkLoaded({target:{result:w}})},this._chunkLoaded=function(y){this._start+=this._config.chunkSize,this._finished=!this._config.chunkSize||this._start>=this._input.size,this.parseChunk(y.target.result)},this._chunkError=function(){this._sendError(p.error)}}function _(I){var p;u.call(this,I=I||{}),this.stream=function(d){return p=d,this._nextChunk()},this._nextChunk=function(){var d,f;if(!this._finished)return d=this._config.chunkSize,p=d?(f=p.substring(0,d),p.substring(d)):(f=p,""),this._finished=!p,this.parseChunk(f)}}function E(I){u.call(this,I=I||{});var p=[],d=!0,f=!1;this.pause=function(){u.prototype.pause.apply(this,arguments),this._input.pause()},this.resume=function(){u.prototype.resume.apply(this,arguments),this._input.resume()},this.stream=function(y){this._input=y,this._input.on("data",this._streamData),this._input.on("end",this._streamEnd),this._input.on("error",this._streamError)},this._checkIsFinished=function(){f&&p.length===1&&(this._finished=!0)},this._nextChunk=function(){this._checkIsFinished(),p.length?this.parseChunk(p.shift()):d=!0},this._streamData=C(function(y){try{p.push(typeof y=="string"?y:y.toString(this._config.encoding)),d&&(d=!1,this._checkIsFinished(),this.parseChunk(p.shift()))}catch(w){this._streamError(w)}},this),this._streamError=C(function(y){this._streamCleanUp(),this._sendError(y)},this),this._streamEnd=C(function(){this._streamCleanUp(),f=!0,this._streamData("")},this),this._streamCleanUp=C(function(){this._input.removeListener("data",this._streamData),this._input.removeListener("end",this._streamEnd),this._input.removeListener("error",this._streamError)},this)}function A(I){var p,d,f,y,w=Math.pow(2,53),b=-w,T=/^\s*-?(\d+\.?|\.\d+|\d+\.\d+)([eE][-+]?\d+)?\s*$/,$=/^((\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d\.\d+([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z)))$/,K=this,ae=0,X=0,Ie=!1,re=!1,ue=[],Z={data:[],errors:[],meta:{}};function Me(O){return I.skipEmptyLines==="greedy"?O.join("").trim()==="":O.length===1&&O[0].length===0}function be(){if(Z&&f&&(B("Delimiter","UndetectableDelimiter","Unable to auto-detect delimiting character; defaulted to '"+c.DefaultDelimiter+"'"),f=!1),I.skipEmptyLines&&(Z.data=Z.data.filter(function(z){return!Me(z)})),Le()){let z=function(J,H){x(I.transformHeader)&&(J=I.transformHeader(J,H)),ue.push(J)};var L=z;if(Z)if(Array.isArray(Z.data[0])){for(var O=0;Le()&&O<Z.data.length;O++)Z.data[O].forEach(z);Z.data.splice(0,1)}else Z.data.forEach(z)}function N(z,J){for(var H=I.header?{}:[],ne=0;ne<z.length;ne++){var te=ne,ee=z[ne],ee=((he,fe)=>(Ce=>(I.dynamicTypingFunction&&I.dynamicTyping[Ce]===void 0&&(I.dynamicTyping[Ce]=I.dynamicTypingFunction(Ce)),(I.dynamicTyping[Ce]||I.dynamicTyping)===!0))(he)?fe==="true"||fe==="TRUE"||fe!=="false"&&fe!=="FALSE"&&((Ce=>{if(T.test(Ce)&&(Ce=parseFloat(Ce),b<Ce&&Ce<w))return 1})(fe)?parseFloat(fe):$.test(fe)?new Date(fe):fe===""?null:fe):fe)(te=I.header?ne>=ue.length?"__parsed_extra":ue[ne]:te,ee=I.transform?I.transform(ee,te):ee);te==="__parsed_extra"?(H[te]=H[te]||[],H[te].push(ee)):H[te]=ee}return I.header&&(ne>ue.length?B("FieldMismatch","TooManyFields","Too many fields: expected "+ue.length+" fields but parsed "+ne,X+J):ne<ue.length&&B("FieldMismatch","TooFewFields","Too few fields: expected "+ue.length+" fields but parsed "+ne,X+J)),H}var F;Z&&(I.header||I.dynamicTyping||I.transform)&&(F=1,!Z.data.length||Array.isArray(Z.data[0])?(Z.data=Z.data.map(N),F=Z.data.length):Z.data=N(Z.data,0),I.header&&Z.meta&&(Z.meta.fields=ue),X+=F)}function Le(){return I.header&&ue.length===0}function B(O,N,F,L){O={type:O,code:N,message:F},L!==void 0&&(O.row=L),Z.errors.push(O)}x(I.step)&&(y=I.step,I.step=function(O){Z=O,Le()?be():(be(),Z.data.length!==0&&(ae+=O.data.length,I.preview&&ae>I.preview?d.abort():(Z.data=Z.data[0],y(Z,K))))}),this.parse=function(O,N,F){var L=I.quoteChar||'"',L=(I.newline||(I.newline=this.guessLineEndings(O,L)),f=!1,I.delimiter?x(I.delimiter)&&(I.delimiter=I.delimiter(O),Z.meta.delimiter=I.delimiter):((L=((z,J,H,ne,te)=>{var ee,he,fe,Ce;te=te||[",","	","|",";",c.RECORD_SEP,c.UNIT_SEP];for(var ht=0;ht<te.length;ht++){for(var Ae,xe=te[ht],De=0,bt=0,je=0,nt=(fe=void 0,new D({comments:ne,delimiter:xe,newline:J,preview:10}).parse(z)),at=0;at<nt.data.length;at++)H&&Me(nt.data[at])?je++:(Ae=nt.data[at].length,bt+=Ae,fe===void 0?fe=Ae:0<Ae&&(De+=Math.abs(Ae-fe),fe=Ae));0<nt.data.length&&(bt/=nt.data.length-je),(he===void 0||De<=he)&&(Ce===void 0||Ce<bt)&&1.99<bt&&(he=De,ee=xe,Ce=bt)}return{successful:!!(I.delimiter=ee),bestDelimiter:ee}})(O,I.newline,I.skipEmptyLines,I.comments,I.delimitersToGuess)).successful?I.delimiter=L.bestDelimiter:(f=!0,I.delimiter=c.DefaultDelimiter),Z.meta.delimiter=I.delimiter),V(I));return I.preview&&I.header&&L.preview++,p=O,d=new D(L),Z=d.parse(p,N,F),be(),Ie?{meta:{paused:!0}}:Z||{meta:{paused:!1}}},this.paused=function(){return Ie},this.pause=function(){Ie=!0,d.abort(),p=x(I.chunk)?"":p.substring(d.getCharIndex())},this.resume=function(){K.streamer._halted?(Ie=!1,K.streamer.parseChunk(p,!0)):setTimeout(K.resume,3)},this.aborted=function(){return re},this.abort=function(){re=!0,d.abort(),Z.meta.aborted=!0,x(I.complete)&&I.complete(Z),p=""},this.guessLineEndings=function(z,L){z=z.substring(0,1048576);var L=new RegExp(S(L)+"([^]*?)"+S(L),"gm"),F=(z=z.replace(L,"")).split("\r"),L=z.split(`
`),z=1<L.length&&L[0].length<F[0].length;if(F.length===1||z)return`
`;for(var J=0,H=0;H<F.length;H++)F[H][0]===`
`&&J++;return J>=F.length/2?`\r
`:"\r"}}function S(I){return I.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function D(I){var p=(I=I||{}).delimiter,d=I.newline,f=I.comments,y=I.step,w=I.preview,b=I.fastMode,T=null,$=!1,K=I.quoteChar==null?'"':I.quoteChar,ae=K;if(I.escapeChar!==void 0&&(ae=I.escapeChar),(typeof p!="string"||-1<c.BAD_DELIMITERS.indexOf(p))&&(p=","),f===p)throw new Error("Comment character same as delimiter");f===!0?f="#":(typeof f!="string"||-1<c.BAD_DELIMITERS.indexOf(f))&&(f=!1),d!==`
`&&d!=="\r"&&d!==`\r
`&&(d=`
`);var X=0,Ie=!1;this.parse=function(re,ue,Z){if(typeof re!="string")throw new Error("Input must be a string");var Me=re.length,be=p.length,Le=d.length,B=f.length,O=x(y),N=[],F=[],L=[],z=X=0;if(!re)return De();if(b||b!==!1&&re.indexOf(K)===-1){for(var J=re.split(d),H=0;H<J.length;H++){if(L=J[H],X+=L.length,H!==J.length-1)X+=d.length;else if(Z)return De();if(!f||L.substring(0,B)!==f){if(O){if(N=[],Ce(L.split(p)),bt(),Ie)return De()}else Ce(L.split(p));if(w&&w<=H)return N=N.slice(0,w),De(!0)}}return De()}for(var ne=re.indexOf(p,X),te=re.indexOf(d,X),ee=new RegExp(S(ae)+S(K),"g"),he=re.indexOf(K,X);;)if(re[X]===K)for(he=X,X++;;){if((he=re.indexOf(K,he+1))===-1)return Z||F.push({type:"Quotes",code:"MissingQuotes",message:"Quoted field unterminated",row:N.length,index:X}),Ae();if(he===Me-1)return Ae(re.substring(X,he).replace(ee,K));if(K===ae&&re[he+1]===ae)he++;else if(K===ae||he===0||re[he-1]!==ae){ne!==-1&&ne<he+1&&(ne=re.indexOf(p,he+1));var fe=ht((te=te!==-1&&te<he+1?re.indexOf(d,he+1):te)===-1?ne:Math.min(ne,te));if(re.substr(he+1+fe,be)===p){L.push(re.substring(X,he).replace(ee,K)),re[X=he+1+fe+be]!==K&&(he=re.indexOf(K,X)),ne=re.indexOf(p,X),te=re.indexOf(d,X);break}if(fe=ht(te),re.substring(he+1+fe,he+1+fe+Le)===d){if(L.push(re.substring(X,he).replace(ee,K)),xe(he+1+fe+Le),ne=re.indexOf(p,X),he=re.indexOf(K,X),O&&(bt(),Ie))return De();if(w&&N.length>=w)return De(!0);break}F.push({type:"Quotes",code:"InvalidQuotes",message:"Trailing quote on quoted field is malformed",row:N.length,index:X}),he++}}else if(f&&L.length===0&&re.substring(X,X+B)===f){if(te===-1)return De();X=te+Le,te=re.indexOf(d,X),ne=re.indexOf(p,X)}else if(ne!==-1&&(ne<te||te===-1))L.push(re.substring(X,ne)),X=ne+be,ne=re.indexOf(p,X);else{if(te===-1)break;if(L.push(re.substring(X,te)),xe(te+Le),O&&(bt(),Ie))return De();if(w&&N.length>=w)return De(!0)}return Ae();function Ce(je){N.push(je),z=X}function ht(je){var nt=0;return nt=je!==-1&&(je=re.substring(he+1,je))&&je.trim()===""?je.length:nt}function Ae(je){return Z||(je===void 0&&(je=re.substring(X)),L.push(je),X=Me,Ce(L),O&&bt()),De()}function xe(je){X=je,Ce(L),L=[],te=re.indexOf(d,X)}function De(je){if(I.header&&!ue&&N.length&&!$){var nt=N[0],at=Object.create(null),Er=new Set(nt);let _i=!1;for(let Lt=0;Lt<nt.length;Lt++){let At=nt[Lt];if(at[At=x(I.transformHeader)?I.transformHeader(At,Lt):At]){let Bn,yi=at[At];for(;Bn=At+"_"+yi,yi++,Er.has(Bn););Er.add(Bn),nt[Lt]=Bn,at[At]++,_i=!0,(T=T===null?{}:T)[Bn]=At}else at[At]=1,nt[Lt]=At;Er.add(At)}_i&&console.warn("Duplicate headers found and renamed."),$=!0}return{data:N,errors:F,meta:{delimiter:p,linebreak:d,aborted:Ie,truncated:!!je,cursor:z+(ue||0),renamedHeaders:T}}}function bt(){y(De()),N=[],F=[]}},this.abort=function(){Ie=!0},this.getCharIndex=function(){return X}}function P(I){var p=I.data,d=s[p.workerId],f=!1;if(p.error)d.userError(p.error,p.file);else if(p.results&&p.results.data){var y={abort:function(){f=!0,U(p.workerId,{data:[],errors:[],meta:{aborted:!0}})},pause:R,resume:R};if(x(d.userStep)){for(var w=0;w<p.results.data.length&&(d.userStep({data:p.results.data[w],errors:p.results.errors,meta:p.results.meta},y),!f);w++);delete p.results}else x(d.userChunk)&&(d.userChunk(p.results,y,p.file),delete p.results)}p.finished&&!f&&U(p.workerId,p.results)}function U(I,p){var d=s[I];x(d.userComplete)&&d.userComplete(p),d.terminate(),delete s[I]}function R(){throw new Error("Not implemented.")}function V(I){if(typeof I!="object"||I===null)return I;var p,d=Array.isArray(I)?[]:{};for(p in I)d[p]=V(I[p]);return d}function C(I,p){return function(){I.apply(p,arguments)}}function x(I){return typeof I=="function"}return c.parse=function(I,p){var d=(p=p||{}).dynamicTyping||!1;if(x(d)&&(p.dynamicTypingFunction=d,d={}),p.dynamicTyping=d,p.transform=!!x(p.transform)&&p.transform,!p.worker||!c.WORKERS_SUPPORTED)return d=null,c.NODE_STREAM_INPUT,typeof I=="string"?(I=(f=>f.charCodeAt(0)!==65279?f:f.slice(1))(I),d=new(p.download?h:_)(p)):I.readable===!0&&x(I.read)&&x(I.on)?d=new E(p):(e.File&&I instanceof File||I instanceof Object)&&(d=new g(p)),d.stream(I);(d=(()=>{var f;return!!c.WORKERS_SUPPORTED&&(f=(()=>{var y=e.URL||e.webkitURL||null,w=n.toString();return c.BLOB_URL||(c.BLOB_URL=y.createObjectURL(new Blob(["var global = (function() { if (typeof self !== 'undefined') { return self; } if (typeof window !== 'undefined') { return window; } if (typeof global !== 'undefined') { return global; } return {}; })(); global.IS_PAPA_WORKER=true; ","(",w,")();"],{type:"text/javascript"})))})(),(f=new e.Worker(f)).onmessage=P,f.id=a++,s[f.id]=f)})()).userStep=p.step,d.userChunk=p.chunk,d.userComplete=p.complete,d.userError=p.error,p.step=x(p.step),p.chunk=x(p.chunk),p.complete=x(p.complete),p.error=x(p.error),delete p.worker,d.postMessage({input:I,config:p,workerId:d.id})},c.unparse=function(I,p){var d=!1,f=!0,y=",",w=`\r
`,b='"',T=b+b,$=!1,K=null,ae=!1,X=((()=>{if(typeof p=="object"){if(typeof p.delimiter!="string"||c.BAD_DELIMITERS.filter(function(ue){return p.delimiter.indexOf(ue)!==-1}).length||(y=p.delimiter),typeof p.quotes!="boolean"&&typeof p.quotes!="function"&&!Array.isArray(p.quotes)||(d=p.quotes),typeof p.skipEmptyLines!="boolean"&&typeof p.skipEmptyLines!="string"||($=p.skipEmptyLines),typeof p.newline=="string"&&(w=p.newline),typeof p.quoteChar=="string"&&(b=p.quoteChar),typeof p.header=="boolean"&&(f=p.header),Array.isArray(p.columns)){if(p.columns.length===0)throw new Error("Option columns is empty");K=p.columns}p.escapeChar!==void 0&&(T=p.escapeChar+b),p.escapeFormulae instanceof RegExp?ae=p.escapeFormulae:typeof p.escapeFormulae=="boolean"&&p.escapeFormulae&&(ae=/^[=+\-@\t\r].*$/)}})(),new RegExp(S(b),"g"));if(typeof I=="string"&&(I=JSON.parse(I)),Array.isArray(I)){if(!I.length||Array.isArray(I[0]))return Ie(null,I,$);if(typeof I[0]=="object")return Ie(K||Object.keys(I[0]),I,$)}else if(typeof I=="object")return typeof I.data=="string"&&(I.data=JSON.parse(I.data)),Array.isArray(I.data)&&(I.fields||(I.fields=I.meta&&I.meta.fields||K),I.fields||(I.fields=Array.isArray(I.data[0])?I.fields:typeof I.data[0]=="object"?Object.keys(I.data[0]):[]),Array.isArray(I.data[0])||typeof I.data[0]=="object"||(I.data=[I.data])),Ie(I.fields||[],I.data||[],$);throw new Error("Unable to serialize unrecognized input");function Ie(ue,Z,Me){var be="",Le=(typeof ue=="string"&&(ue=JSON.parse(ue)),typeof Z=="string"&&(Z=JSON.parse(Z)),Array.isArray(ue)&&0<ue.length),B=!Array.isArray(Z[0]);if(Le&&f){for(var O=0;O<ue.length;O++)0<O&&(be+=y),be+=re(ue[O],O);0<Z.length&&(be+=w)}for(var N=0;N<Z.length;N++){var F=(Le?ue:Z[N]).length,L=!1,z=Le?Object.keys(Z[N]).length===0:Z[N].length===0;if(Me&&!Le&&(L=Me==="greedy"?Z[N].join("").trim()==="":Z[N].length===1&&Z[N][0].length===0),Me==="greedy"&&Le){for(var J=[],H=0;H<F;H++){var ne=B?ue[H]:H;J.push(Z[N][ne])}L=J.join("").trim()===""}if(!L){for(var te=0;te<F;te++){0<te&&!z&&(be+=y);var ee=Le&&B?ue[te]:te;be+=re(Z[N][ee],te)}N<Z.length-1&&(!Me||0<F&&!z)&&(be+=w)}}return be}function re(ue,Z){var Me,be;return ue==null?"":ue.constructor===Date?JSON.stringify(ue).slice(1,25):(be=!1,ae&&typeof ue=="string"&&ae.test(ue)&&(ue="'"+ue,be=!0),Me=ue.toString().replace(X,T),(be=be||d===!0||typeof d=="function"&&d(ue,Z)||Array.isArray(d)&&d[Z]||((Le,B)=>{for(var O=0;O<B.length;O++)if(-1<Le.indexOf(B[O]))return!0;return!1})(Me,c.BAD_DELIMITERS)||-1<Me.indexOf(y)||Me.charAt(0)===" "||Me.charAt(Me.length-1)===" ")?b+Me+b:Me)}},c.RECORD_SEP="",c.UNIT_SEP="",c.BYTE_ORDER_MARK="\uFEFF",c.BAD_DELIMITERS=["\r",`
`,'"',c.BYTE_ORDER_MARK],c.WORKERS_SUPPORTED=!r&&!!e.Worker,c.NODE_STREAM_INPUT=1,c.LocalChunkSize=10485760,c.RemoteChunkSize=5242880,c.DefaultDelimiter=",",c.Parser=D,c.ParserHandle=A,c.NetworkStreamer=h,c.FileStreamer=g,c.StringStreamer=_,c.ReadableStreamStreamer=E,e.jQuery&&((t=e.jQuery).fn.parse=function(I){var p=I.config||{},d=[];return this.each(function(w){if(!(t(this).prop("tagName").toUpperCase()==="INPUT"&&t(this).attr("type").toLowerCase()==="file"&&e.FileReader)||!this.files||this.files.length===0)return!0;for(var b=0;b<this.files.length;b++)d.push({file:this.files[b],inputElem:this,instanceConfig:t.extend({},p)})}),f(),this;function f(){if(d.length===0)x(I.complete)&&I.complete();else{var w,b,T,$,K=d[0];if(x(I.before)){var ae=I.before(K.file,K.inputElem);if(typeof ae=="object"){if(ae.action==="abort")return w="AbortError",b=K.file,T=K.inputElem,$=ae.reason,void(x(I.error)&&I.error({name:w},b,T,$));if(ae.action==="skip")return void y();typeof ae.config=="object"&&(K.instanceConfig=t.extend(K.instanceConfig,ae.config))}else if(ae==="skip")return void y()}var X=K.instanceConfig.complete;K.instanceConfig.complete=function(Ie){x(X)&&X(Ie,K.file,K.inputElem),y()},c.parse(K.file,K.instanceConfig)}}function y(){d.splice(0,1),f()}}),i&&(e.onmessage=function(I){I=I.data,c.WORKER_ID===void 0&&I&&(c.WORKER_ID=I.workerId),typeof I.input=="string"?e.postMessage({workerId:c.WORKER_ID,results:c.parse(I.input,I.config),finished:!0}):(e.File&&I.input instanceof File||I.input instanceof Object)&&(I=c.parse(I.input,I.config))&&e.postMessage({workerId:c.WORKER_ID,results:I,finished:!0})}),(h.prototype=Object.create(u.prototype)).constructor=h,(g.prototype=Object.create(u.prototype)).constructor=g,(_.prototype=Object.create(_.prototype)).constructor=_,(E.prototype=Object.create(u.prototype)).constructor=E,c})});/**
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
 */var ff=()=>{};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var gf=function(n){let e=[],t=0;for(let r=0;r<n.length;r++){let i=n.charCodeAt(r);i<128?e[t++]=i:i<2048?(e[t++]=i>>6|192,e[t++]=i&63|128):(i&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(i=65536+((i&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=i>>18|240,e[t++]=i>>12&63|128,e[t++]=i>>6&63|128,e[t++]=i&63|128):(e[t++]=i>>12|224,e[t++]=i>>6&63|128,e[t++]=i&63|128)}return e},Py=function(n){let e=[],t=0,r=0;for(;t<n.length;){let i=n[t++];if(i<128)e[r++]=String.fromCharCode(i);else if(i>191&&i<224){let s=n[t++];e[r++]=String.fromCharCode((i&31)<<6|s&63)}else if(i>239&&i<365){let s=n[t++],a=n[t++],c=n[t++],u=((i&7)<<18|(s&63)<<12|(a&63)<<6|c&63)-65536;e[r++]=String.fromCharCode(55296+(u>>10)),e[r++]=String.fromCharCode(56320+(u&1023))}else{let s=n[t++],a=n[t++];e[r++]=String.fromCharCode((i&15)<<12|(s&63)<<6|a&63)}}return e.join("")},_f={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<n.length;i+=3){let s=n[i],a=i+1<n.length,c=a?n[i+1]:0,u=i+2<n.length,h=u?n[i+2]:0,g=s>>2,_=(s&3)<<4|c>>4,E=(c&15)<<2|h>>6,A=h&63;u||(A=64,a||(E=64)),r.push(t[g],t[_],t[E],t[A])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(gf(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):Py(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<n.length;){let s=t[n.charAt(i++)],c=i<n.length?t[n.charAt(i)]:0;++i;let h=i<n.length?t[n.charAt(i)]:64;++i;let _=i<n.length?t[n.charAt(i)]:64;if(++i,s==null||c==null||h==null||_==null)throw new dc;let E=s<<2|c>>4;if(r.push(E),h!==64){let A=c<<4&240|h>>2;if(r.push(A),_!==64){let S=h<<6&192|_;r.push(S)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}},dc=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},ky=function(n){let e=gf(n);return _f.encodeByteArray(e,!0)},Vi=function(n){return ky(n).replace(/\./g,"")},Ys=function(n){try{return _f.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */function yf(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */var Cy=()=>yf().__FIREBASE_DEFAULTS__,Dy=()=>{if(typeof process>"u"||typeof process.env>"u")return;let n=process.env.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},Ny=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=n&&Ys(n[1]);return e&&JSON.parse(e)},Xs=()=>{try{return ff()||Cy()||Dy()||Ny()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},wf=n=>Xs()?.emulatorHosts?.[n],If=n=>{let e=wf(n);if(!e)return;let t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);let r=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),r]:[e.substring(0,t),r]},pc=()=>Xs()?.config,vf=n=>Xs()?.[`_${n}`];/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Js=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,r))}}};/**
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
 */function Kn(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function mc(n){return(await fetch(n,{credentials:"include"})).ok}/**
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
 */function Ef(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},r=e||"demo-project",i=n.iat||0,s=n.sub||n.user_id;if(!s)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let a={iss:`https://securetoken.google.com/${r}`,aud:r,iat:i,exp:i+3600,auth_time:i,sub:s,user_id:s,firebase:{sign_in_provider:"custom",identities:{}},...n};return[Vi(JSON.stringify(t)),Vi(JSON.stringify(a)),""].join(".")}var Oi={};function xy(){let n={prod:[],emulator:[]};for(let e of Object.keys(Oi))Oi[e]?n.emulator.push(e):n.prod.push(e);return n}function Oy(n){let e=document.getElementById(n),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",n),t=!0),{created:t,element:e}}var pf=!1;function gc(n,e){if(typeof window>"u"||typeof document>"u"||!Kn(window.location.host)||Oi[n]===e||Oi[n]||pf)return;Oi[n]=e;function t(E){return`__firebase__banner__${E}`}let r="__firebase__banner",s=xy().prod.length>0;function a(){let E=document.getElementById(r);E&&E.remove()}function c(E){E.style.display="flex",E.style.background="#7faaf0",E.style.position="fixed",E.style.bottom="5px",E.style.left="5px",E.style.padding=".5em",E.style.borderRadius="5px",E.style.alignItems="center"}function u(E,A){E.setAttribute("width","24"),E.setAttribute("id",A),E.setAttribute("height","24"),E.setAttribute("viewBox","0 0 24 24"),E.setAttribute("fill","none"),E.style.marginLeft="-6px"}function h(){let E=document.createElement("span");return E.style.cursor="pointer",E.style.marginLeft="16px",E.style.fontSize="24px",E.innerHTML=" &times;",E.onclick=()=>{pf=!0,a()},E}function g(E,A){E.setAttribute("id",A),E.innerText="Learn more",E.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",E.setAttribute("target","__blank"),E.style.paddingLeft="5px",E.style.textDecoration="underline"}function _(){let E=Oy(r),A=t("text"),S=document.getElementById(A)||document.createElement("span"),D=t("learnmore"),P=document.getElementById(D)||document.createElement("a"),U=t("preprendIcon"),R=document.getElementById(U)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(E.created){let V=E.element;c(V),g(P,D);let C=h();u(R,U),V.append(R,S,P,C),document.body.appendChild(V)}s?(S.innerText="Preview backend disconnected.",R.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(R.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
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
 */function rt(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Tf(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(rt())}function Vy(){let n=Xs()?.forceEnvironment;if(n==="node")return!0;if(n==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function bf(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Af(){let n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function Sf(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Rf(){let n=rt();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function Pf(){return!Vy()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function _c(){try{return typeof indexedDB=="object"}catch{return!1}}function kf(){return new Promise((n,e)=>{try{let t=!0,r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),t||self.indexedDB.deleteDatabase(r),n(!0)},i.onupgradeneeded=()=>{t=!1},i.onerror=()=>{e(i.error?.message||"")}}catch(t){e(t)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var My="FirebaseError",ft=class n extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=My,Object.setPrototypeOf(this,n.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Ht.prototype.create)}},Ht=class{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){let r=t[0]||{},i=`${this.service}/${e}`,s=this.errors[e],a=s?Ly(s,r):"Error",c=`${this.serviceName}: ${a} (${i}).`;return new ft(i,c,r)}};function Ly(n,e){return n.replace(Fy,(t,r)=>{let i=e[r];return i!=null?String(i):`<${r}?>`})}var Fy=/\{\$([^}]+)}/g;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */function Qt(n,e){if(n===e)return!0;let t=Object.keys(n),r=Object.keys(e);for(let i of t){if(!r.includes(i))return!1;let s=n[i],a=e[i];if(mf(s)&&mf(a)){if(!Qt(s,a))return!1}else if(s!==a)return!1}for(let i of r)if(!t.includes(i))return!1;return!0}function mf(n){return n!==null&&typeof n=="object"}/**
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
 */function Zs(n){let e=[];for(let[t,r]of Object.entries(n))Array.isArray(r)?r.forEach(i=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function Sr(n){let e={};return n.replace(/^\?/,"").split("&").forEach(r=>{if(r){let[i,s]=r.split("=");e[decodeURIComponent(i)]=decodeURIComponent(s)}}),e}function Rr(n){let e=n.indexOf("?");if(!e)return"";let t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Cf(n,e){let t=new fc(n,e);return t.subscribe.bind(t)}var fc=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,r){let i;if(e===void 0&&t===void 0&&r===void 0)throw new Error("Missing Observer.");Uy(e,["next","error","complete"])?i=e:i={next:e,error:t,complete:r},i.next===void 0&&(i.next=hc),i.error===void 0&&(i.error=hc),i.complete===void 0&&(i.complete=hc);let s=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),s}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function Uy(n,e){if(typeof n!="object"||n===null)return!1;for(let t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function hc(){}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var n0=14400*1e3;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */function Ge(n){return n&&n._delegate?n._delegate:n}var St=class{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};/**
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
 */var Wn="[DEFAULT]";/**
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
 */var yc=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let r=new Js;if(this.instancesDeferred.set(t,r),this.isInitialized(t)||this.shouldAutoInitialize())try{let i=this.getOrInitializeService({instanceIdentifier:t});i&&r.resolve(i)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){let t=this.normalizeInstanceIdentifier(e?.identifier),r=e?.optional??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(i){if(r)return null;throw i}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(qy(e))try{this.getOrInitializeService({instanceIdentifier:Wn})}catch{}for(let[t,r]of this.instancesDeferred.entries()){let i=this.normalizeInstanceIdentifier(t);try{let s=this.getOrInitializeService({instanceIdentifier:i});r.resolve(s)}catch{}}}}clearInstance(e=Wn){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Wn){return this.instances.has(e)}getOptions(e=Wn){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let i=this.getOrInitializeService({instanceIdentifier:r,options:t});for(let[s,a]of this.instancesDeferred.entries()){let c=this.normalizeInstanceIdentifier(s);r===c&&a.resolve(i)}return i}onInit(e,t){let r=this.normalizeInstanceIdentifier(t),i=this.onInitCallbacks.get(r)??new Set;i.add(e),this.onInitCallbacks.set(r,i);let s=this.instances.get(r);return s&&e(s,r),()=>{i.delete(e)}}invokeOnInitCallbacks(e,t){let r=this.onInitCallbacks.get(t);if(r)for(let i of r)try{i(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:By(e),options:t}),this.instances.set(e,r),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=Wn){return this.component?this.component.multipleInstances?e:Wn:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function By(n){return n===Wn?void 0:n}function qy(n){return n.instantiationMode==="EAGER"}/**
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
 */var eo=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new yc(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jy=[],ge;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(ge||(ge={}));var zy={debug:ge.DEBUG,verbose:ge.VERBOSE,info:ge.INFO,warn:ge.WARN,error:ge.ERROR,silent:ge.SILENT},Gy=ge.INFO,$y={[ge.DEBUG]:"log",[ge.VERBOSE]:"log",[ge.INFO]:"info",[ge.WARN]:"warn",[ge.ERROR]:"error"},Ky=(n,e,...t)=>{if(e<n.logLevel)return;let r=new Date().toISOString(),i=$y[e];if(i)console[i](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},yn=class{constructor(e){this.name=e,this._logLevel=Gy,this._logHandler=Ky,this._userLogHandler=null,jy.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in ge))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?zy[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,ge.DEBUG,...e),this._logHandler(this,ge.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,ge.VERBOSE,...e),this._logHandler(this,ge.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,ge.INFO,...e),this._logHandler(this,ge.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,ge.WARN,...e),this._logHandler(this,ge.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,ge.ERROR,...e),this._logHandler(this,ge.ERROR,...e)}};var Wy=(n,e)=>e.some(t=>n instanceof t),Df,Nf;function Hy(){return Df||(Df=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Qy(){return Nf||(Nf=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var xf=new WeakMap,Ic=new WeakMap,Of=new WeakMap,wc=new WeakMap,Ec=new WeakMap;function Jy(n){let e=new Promise((t,r)=>{let i=()=>{n.removeEventListener("success",s),n.removeEventListener("error",a)},s=()=>{t(Bt(n.result)),i()},a=()=>{r(n.error),i()};n.addEventListener("success",s),n.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&xf.set(t,n)}).catch(()=>{}),Ec.set(e,n),e}function Yy(n){if(Ic.has(n))return;let e=new Promise((t,r)=>{let i=()=>{n.removeEventListener("complete",s),n.removeEventListener("error",a),n.removeEventListener("abort",a)},s=()=>{t(),i()},a=()=>{r(n.error||new DOMException("AbortError","AbortError")),i()};n.addEventListener("complete",s),n.addEventListener("error",a),n.addEventListener("abort",a)});Ic.set(n,e)}var vc={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return Ic.get(n);if(e==="objectStoreNames")return n.objectStoreNames||Of.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Bt(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function Vf(n){vc=n(vc)}function Xy(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let r=n.call(to(this),e,...t);return Of.set(r,e.sort?e.sort():[e]),Bt(r)}:Qy().includes(n)?function(...e){return n.apply(to(this),e),Bt(xf.get(this))}:function(...e){return Bt(n.apply(to(this),e))}}function Zy(n){return typeof n=="function"?Xy(n):(n instanceof IDBTransaction&&Yy(n),Wy(n,Hy())?new Proxy(n,vc):n)}function Bt(n){if(n instanceof IDBRequest)return Jy(n);if(wc.has(n))return wc.get(n);let e=Zy(n);return e!==n&&(wc.set(n,e),Ec.set(e,n)),e}var to=n=>Ec.get(n);function Lf(n,e,{blocked:t,upgrade:r,blocking:i,terminated:s}={}){let a=indexedDB.open(n,e),c=Bt(a);return r&&a.addEventListener("upgradeneeded",u=>{r(Bt(a.result),u.oldVersion,u.newVersion,Bt(a.transaction),u)}),t&&a.addEventListener("blocked",u=>t(u.oldVersion,u.newVersion,u)),c.then(u=>{s&&u.addEventListener("close",()=>s()),i&&u.addEventListener("versionchange",h=>i(h.oldVersion,h.newVersion,h))}).catch(()=>{}),c}var ew=["get","getKey","getAll","getAllKeys","count"],tw=["put","add","delete","clear"],Tc=new Map;function Mf(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(Tc.get(e))return Tc.get(e);let t=e.replace(/FromIndex$/,""),r=e!==t,i=tw.includes(t);if(!(t in(r?IDBIndex:IDBObjectStore).prototype)||!(i||ew.includes(t)))return;let s=async function(a,...c){let u=this.transaction(a,i?"readwrite":"readonly"),h=u.store;return r&&(h=h.index(c.shift())),(await Promise.all([h[t](...c),i&&u.done]))[0]};return Tc.set(e,s),s}Vf(n=>({...n,get:(e,t,r)=>Mf(e,t)||n.get(e,t,r),has:(e,t)=>!!Mf(e,t)||n.has(e,t)}));/**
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
 */var Ac=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(nw(t)){let r=t.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(t=>t).join(" ")}};function nw(n){return n.getComponent()?.type==="VERSION"}var Sc="@firebase/app",Ff="0.14.6";/**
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
 */var Jt=new yn("@firebase/app"),rw="@firebase/app-compat",iw="@firebase/analytics-compat",sw="@firebase/analytics",ow="@firebase/app-check-compat",aw="@firebase/app-check",cw="@firebase/auth",uw="@firebase/auth-compat",lw="@firebase/database",hw="@firebase/data-connect",dw="@firebase/database-compat",fw="@firebase/functions",pw="@firebase/functions-compat",mw="@firebase/installations",gw="@firebase/installations-compat",_w="@firebase/messaging",yw="@firebase/messaging-compat",ww="@firebase/performance",Iw="@firebase/performance-compat",vw="@firebase/remote-config",Ew="@firebase/remote-config-compat",Tw="@firebase/storage",bw="@firebase/storage-compat",Aw="@firebase/firestore",Sw="@firebase/ai",Rw="@firebase/firestore-compat",Pw="firebase",kw="12.6.0";/**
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
 */var Rc="[DEFAULT]",Cw={[Sc]:"fire-core",[rw]:"fire-core-compat",[sw]:"fire-analytics",[iw]:"fire-analytics-compat",[aw]:"fire-app-check",[ow]:"fire-app-check-compat",[cw]:"fire-auth",[uw]:"fire-auth-compat",[lw]:"fire-rtdb",[hw]:"fire-data-connect",[dw]:"fire-rtdb-compat",[fw]:"fire-fn",[pw]:"fire-fn-compat",[mw]:"fire-iid",[gw]:"fire-iid-compat",[_w]:"fire-fcm",[yw]:"fire-fcm-compat",[ww]:"fire-perf",[Iw]:"fire-perf-compat",[vw]:"fire-rc",[Ew]:"fire-rc-compat",[Tw]:"fire-gcs",[bw]:"fire-gcs-compat",[Aw]:"fire-fst",[Rw]:"fire-fst-compat",[Sw]:"fire-vertex","fire-js":"fire-js",[Pw]:"fire-js-all"};/**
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
 */var no=new Map,Dw=new Map,Pc=new Map;function Uf(n,e){try{n.container.addComponent(e)}catch(t){Jt.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function In(n){let e=n.name;if(Pc.has(e))return Jt.debug(`There were multiple attempts to register component ${e}.`),!1;Pc.set(e,n);for(let t of no.values())Uf(t,n);for(let t of Dw.values())Uf(t,n);return!0}function ro(n,e){let t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function Rt(n){return n==null?!1:n.settings!==void 0}/**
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
 */var Nw={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},wn=new Ht("app","Firebase",Nw);/**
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
 */var kc=class{constructor(e,t,r){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new St("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw wn.create("app-deleted",{appName:this._name})}};/**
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
 */var Pr=kw;function Nc(n,e={}){let t=n;typeof e!="object"&&(e={name:e});let r={name:Rc,automaticDataCollectionEnabled:!0,...e},i=r.name;if(typeof i!="string"||!i)throw wn.create("bad-app-name",{appName:String(i)});if(t||(t=pc()),!t)throw wn.create("no-options");let s=no.get(i);if(s){if(Qt(t,s.options)&&Qt(r,s.config))return s;throw wn.create("duplicate-app",{appName:i})}let a=new eo(i);for(let u of Pc.values())a.addComponent(u);let c=new kc(t,r,a);return no.set(i,c),c}function xc(n=Rc){let e=no.get(n);if(!e&&n===Rc&&pc())return Nc();if(!e)throw wn.create("no-app",{appName:n});return e}function xt(n,e,t){let r=Cw[n]??n;t&&(r+=`-${t}`);let i=r.match(/\s|\//),s=e.match(/\s|\//);if(i||s){let a=[`Unable to register library "${r}" with version "${e}":`];i&&a.push(`library name "${r}" contains illegal characters (whitespace or "/")`),i&&s&&a.push("and"),s&&a.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Jt.warn(a.join(" "));return}In(new St(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}/**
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
 */var xw="firebase-heartbeat-database",Ow=1,Mi="firebase-heartbeat-store",bc=null;function zf(){return bc||(bc=Lf(xw,Ow,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(Mi)}catch(t){console.warn(t)}}}}).catch(n=>{throw wn.create("idb-open",{originalErrorMessage:n.message})})),bc}async function Vw(n){try{let t=(await zf()).transaction(Mi),r=await t.objectStore(Mi).get(Gf(n));return await t.done,r}catch(e){if(e instanceof ft)Jt.warn(e.message);else{let t=wn.create("idb-get",{originalErrorMessage:e?.message});Jt.warn(t.message)}}}async function Bf(n,e){try{let r=(await zf()).transaction(Mi,"readwrite");await r.objectStore(Mi).put(e,Gf(n)),await r.done}catch(t){if(t instanceof ft)Jt.warn(t.message);else{let r=wn.create("idb-set",{originalErrorMessage:t?.message});Jt.warn(r.message)}}}function Gf(n){return`${n.name}!${n.options.appId}`}/**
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
 */var Mw=1024,Lw=30,Cc=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new Dc(t),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){try{let t=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),r=qf();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===r||this._heartbeatsCache.heartbeats.some(i=>i.date===r))return;if(this._heartbeatsCache.heartbeats.push({date:r,agent:t}),this._heartbeatsCache.heartbeats.length>Lw){let i=Uw(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(i,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){Jt.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";let e=qf(),{heartbeatsToSend:t,unsentEntries:r}=Fw(this._heartbeatsCache.heartbeats),i=Vi(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,r.length>0?(this._heartbeatsCache.heartbeats=r,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(e){return Jt.warn(e),""}}};function qf(){return new Date().toISOString().substring(0,10)}function Fw(n,e=Mw){let t=[],r=n.slice();for(let i of n){let s=t.find(a=>a.agent===i.agent);if(s){if(s.dates.push(i.date),jf(t)>e){s.dates.pop();break}}else if(t.push({agent:i.agent,dates:[i.date]}),jf(t)>e){t.pop();break}r=r.slice(1)}return{heartbeatsToSend:t,unsentEntries:r}}var Dc=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return _c()?kf().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await Vw(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){let r=await this.read();return Bf(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){let r=await this.read();return Bf(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}};function jf(n){return Vi(JSON.stringify({version:2,heartbeats:n})).length}function Uw(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let r=1;r<n.length;r++)n[r].date<t&&(t=n[r].date,e=r);return e}/**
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
 */function Bw(n){In(new St("platform-logger",e=>new Ac(e),"PRIVATE")),In(new St("heartbeat",e=>new Cc(e),"PRIVATE")),xt(Sc,Ff,n),xt(Sc,Ff,"esm2020"),xt("fire-js","")}Bw("");var qw="firebase",jw="12.6.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */xt(qw,jw,"app");var io;async function zw(n){if(io)return io;let e=await fetch(new URL("../daily/index.html",location.href),{referrerPolicy:"no-referrer"}),t=(await e.text()).match(/<script id="word-data"[^>]*>([^<]+)<\/script>/)?.[1];if(!e.ok||!t)throw Error("\uB370\uC77C\uB9AC \uAD50\uC7AC\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694.");return io=await Oc(t,n),io}async function Oc(n,e){let t=a=>Uint8Array.from(atob(a),c=>c.charCodeAt(0)),r=await crypto.subtle.importKey("raw",t(e.replace(/-/g,"+").replace(/_/g,"/")),"AES-GCM",!1,["decrypt"]),i=t(n),s=await crypto.subtle.decrypt({name:"AES-GCM",iv:i.slice(0,12)},r,i.slice(12));return JSON.parse(new TextDecoder().decode(s))}function Gw(n,e,t){let r=e?.classes[0].subjects.find(h=>h.bookName===n.book&&h.unit===(n.baseUnit||n.unit)),i=e?.editions?.find(h=>h.name===n.book&&(h.editionId||h.updatedAt||h.fileName)===r?.edition),s=t[r?.bookKey||n.book],a=i?.db||(!r||s?.source===r.edition)&&s?.db,c={words:n.words,count:n.words.length};if(!a)return c;let u=[];for(let[h,g]of n.ranges||[[n.start,n.end]]){if(!Number.isInteger(h)||!Number.isInteger(g)||h<1||g<h||g-h>1e3)return c;for(let _=h;_<=g;_++){if(!Array.isArray(a[_]))return c;u.push(...a[_])}}return n.words.every(([h,g])=>u.some(_=>_[0]===h&&_[1]===g))?{...c,words:u}:c}async function Vc(n,e,t){if(!n.length)return[];let r=await zw(t);return n.map(i=>Gw(i,e,r))}function Li(n){let e=Array.from(n);for(let t=e.length-1;t>0;t--){let r=Math.floor(Math.random()*(t+1));[e[t],e[r]]=[e[r],e[t]]}return e}var Fi=n=>n.trim().toLowerCase();function $f(n){let e=new Map;for(let{words:t}of n)for(let[r,i]of t){let s=Fi(r);e.has(s)||e.set(s,new Set),e.get(s).add(i)}return e}function kr(n,e=[]){let t=$f(n),r=[];for(let{words:s,count:a}of n){let c=new Set(s.map(_=>_[1])),u=new Map(Li(s).map(_=>[Fi(_[0]),_])),h=Li(u.values()),g=h.slice(0,a);if(h.length>a&&g.every(([_])=>e.some(E=>E.word===_))){let _=h.slice(a).find(([E])=>!e.some(A=>A.word===E));_&&(g[0]=_)}for(let[_,E]of g){let A=Li(c).filter(S=>!t.get(Fi(_)).has(S));if(!A.length)throw Error("\uAC1D\uAD00\uC2DD \uBCF4\uAE30\uB97C \uB9CC\uB4E4 \uC218 \uC788\uB3C4\uB85D \uB2E4\uB978 \uB73B\uC774 \uC788\uB294 \uBC94\uC704\uB97C \uC120\uD0DD\uD558\uC138\uC694.");r.push({word:_,choices:Li([E,...A.slice(0,3)])})}}let i=Li(r);return i.length>1&&i.every((s,a)=>s.word===e[a]?.word)&&i.push(i.shift()),i}function Kf(n,e,{groups:t,key:r}={}){let i=t&&$f(t),s=[];return n.forEach((a,c)=>{let u=Number.isInteger(e[c])?a.choices[e[c]]??null:null,h=i?a.choices.find(_=>i.get(Fi(a.word))?.has(_))??null:a.choices[r?.[c]]??null;(i?u!==null&&!!i.get(Fi(a.word))?.has(u):Number.isInteger(e[c])&&e[c]===r?.[c])||s.push({word:a.word,chosen:u,answer:h})}),s}/**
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
 */function ap(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var cp=ap,up=new Ht("auth","Firebase",ap());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var co=new yn("@firebase/auth");function $w(n,...e){co.logLevel<=ge.WARN&&co.warn(`Auth (${Pr}): ${n}`,...e)}function oo(n,...e){co.logLevel<=ge.ERROR&&co.error(`Auth (${Pr}): ${n}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Yt(n,...e){throw ou(n,...e)}function Cr(n,...e){return ou(n,...e)}function lp(n,e,t){let r={...cp(),[e]:t};return new Ht("auth","Firebase",r).create(e,{appName:n.name})}function Qn(n){return lp(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function ou(n,...e){if(typeof n!="string"){let t=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=n.name),n._errorFactory.create(t,...r)}return up.create(n,...e)}function oe(n,e,...t){if(!n)throw ou(e,...t)}function qt(n){let e="INTERNAL ASSERTION FAILED: "+n;throw oo(e),new Error(e)}function Jn(n,e){n||qt(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Kw(){return Wf()==="http:"||Wf()==="https:"}function Wf(){return typeof self<"u"&&self.location?.protocol||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ww(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(Kw()||Af()||"connection"in navigator)?navigator.onLine:!0}function Hw(){if(typeof navigator>"u")return null;let n=navigator;return n.languages&&n.languages[0]||n.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yn=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,Jn(t>e,"Short delay should be less than long delay!"),this.isMobile=Tf()||Sf()}get(){return Ww()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Qw(n,e){Jn(n.emulator,"Emulator should always be set here");let{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var uo=class{static initialize(e,t,r){this.fetchImpl=e,t&&(this.headersImpl=t),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;qt("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;qt("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;qt("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Jw={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yw=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],Xw=new Yn(3e4,6e4);function Ze(n,e){return n.tenantId&&!e.tenantId?{...e,tenantId:n.tenantId}:e}async function ut(n,e,t,r,i={}){return hp(n,i,async()=>{let s={},a={};r&&(e==="GET"?a=r:s={body:JSON.stringify(r)});let c=Zs({key:n.config.apiKey,...a}).slice(1),u=await n._getAdditionalHeaders();u["Content-Type"]="application/json",n.languageCode&&(u["X-Firebase-Locale"]=n.languageCode);let h={method:e,headers:u,...s};return bf()||(h.referrerPolicy="no-referrer"),n.emulatorConfig&&Kn(n.emulatorConfig.host)&&(h.credentials="include"),uo.fetch()(await dp(n,n.config.apiHost,t,c),h)})}async function hp(n,e,t){n._canInitEmulator=!1;let r={...Jw,...e};try{let i=new qc(n),s=await Promise.race([t(),i.promise]);i.clearNetworkTimeout();let a=await s.json();if("needConfirmation"in a)throw Bi(n,"account-exists-with-different-credential",a);if(s.ok&&!("errorMessage"in a))return a;{let c=s.ok?a.errorMessage:a.error.message,[u,h]=c.split(" : ");if(u==="FEDERATED_USER_ID_ALREADY_LINKED")throw Bi(n,"credential-already-in-use",a);if(u==="EMAIL_EXISTS")throw Bi(n,"email-already-in-use",a);if(u==="USER_DISABLED")throw Bi(n,"user-disabled",a);let g=r[u]||u.toLowerCase().replace(/[_\s]+/g,"-");if(h)throw lp(n,g,h);Yt(n,g)}}catch(i){if(i instanceof ft)throw i;Yt(n,"network-request-failed",{message:String(i)})}}async function nr(n,e,t,r,i={}){let s=await ut(n,e,t,r,i);return"mfaPendingCredential"in s&&Yt(n,"multi-factor-auth-required",{_serverResponse:s}),s}async function dp(n,e,t,r){let i=`${e}${t}?${r}`,s=n,a=s.config.emulator?Qw(n.config,i):`${n.config.apiScheme}://${i}`;return Yw.includes(t)&&(await s._persistenceManagerAvailable,s._getPersistenceType()==="COOKIE")?s._getPersistence()._getFinalTarget(a).toString():a}function Zw(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var qc=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,r)=>{this.timer=setTimeout(()=>r(Cr(this.auth,"network-request-failed")),Xw.get())})}};function Bi(n,e,t){let r={appName:n.name};t.email&&(r.email=t.email),t.phoneNumber&&(r.phoneNumber=t.phoneNumber);let i=Cr(n,e,r);return i.customData._tokenResponse=t,i}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Hf(n){return n!==void 0&&n.enterprise!==void 0}var lo=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return Zw(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function fp(n,e){return ut(n,"GET","/v2/recaptchaConfig",Ze(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function eI(n,e){return ut(n,"POST","/v1/accounts:delete",e)}async function ho(n,e){return ut(n,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qi(n){if(n)try{let e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function pp(n,e=!1){let t=Ge(n),r=await t.getIdToken(e),i=au(r);oe(i&&i.exp&&i.auth_time&&i.iat,t.auth,"internal-error");let s=typeof i.firebase=="object"?i.firebase:void 0,a=s?.sign_in_provider;return{claims:i,token:r,authTime:qi(Mc(i.auth_time)),issuedAtTime:qi(Mc(i.iat)),expirationTime:qi(Mc(i.exp)),signInProvider:a||null,signInSecondFactor:s?.sign_in_second_factor||null}}function Mc(n){return Number(n)*1e3}function au(n){let[e,t,r]=n.split(".");if(e===void 0||t===void 0||r===void 0)return oo("JWT malformed, contained fewer than 3 sections"),null;try{let i=Ys(t);return i?JSON.parse(i):(oo("Failed to decode base64 JWT payload"),null)}catch(i){return oo("Caught error parsing JWT payload as JSON",i?.toString()),null}}function Qf(n){let e=au(n);return oe(e,"internal-error"),oe(typeof e.exp<"u","internal-error"),oe(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function $i(n,e,t=!1){if(t)return e;try{return await e}catch(r){throw r instanceof ft&&tI(r)&&n.auth.currentUser===n&&await n.auth.signOut(),r}}function tI({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jc=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){if(e){let t=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),t}else{this.errorBackoff=3e4;let r=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,r)}}schedule(e=!1){if(!this.isRunning)return;let t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){e?.code==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ki=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=qi(this.lastLoginAt),this.creationTime=qi(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};/**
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
 */async function fo(n){let e=n.auth,t=await n.getIdToken(),r=await $i(n,ho(e,{idToken:t}));oe(r?.users.length,e,"internal-error");let i=r.users[0];n._notifyReloadListener(i);let s=i.providerUserInfo?.length?gp(i.providerUserInfo):[],a=nI(n.providerData,s),c=n.isAnonymous,u=!(n.email&&i.passwordHash)&&!a?.length,h=c?u:!1,g={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:a,metadata:new Ki(i.createdAt,i.lastLoginAt),isAnonymous:h};Object.assign(n,g)}async function mp(n){let e=Ge(n);await fo(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function nI(n,e){return[...n.filter(r=>!e.some(i=>i.providerId===r.providerId)),...e]}function gp(n){return n.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function rI(n,e){let t=await hp(n,{},async()=>{let r=Zs({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:s}=n.config,a=await dp(n,i,"/v1/token",`key=${s}`),c=await n._getAdditionalHeaders();c["Content-Type"]="application/x-www-form-urlencoded";let u={method:"POST",headers:c,body:r};return n.emulatorConfig&&Kn(n.emulatorConfig.host)&&(u.credentials="include"),uo.fetch()(a,u)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function iI(n,e){return ut(n,"POST","/v2/accounts:revokeToken",Ze(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ji=class n{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){oe(e.idToken,"internal-error"),oe(typeof e.idToken<"u","internal-error"),oe(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Qf(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){oe(e.length!==0,"internal-error");let t=Qf(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(oe(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:r,refreshToken:i,expiresIn:s}=await rI(e,t);this.updateTokensAndExpiration(r,i,Number(s))}updateTokensAndExpiration(e,t,r){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,t){let{refreshToken:r,accessToken:i,expirationTime:s}=t,a=new n;return r&&(oe(typeof r=="string","internal-error",{appName:e}),a.refreshToken=r),i&&(oe(typeof i=="string","internal-error",{appName:e}),a.accessToken=i),s&&(oe(typeof s=="number","internal-error",{appName:e}),a.expirationTime=s),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new n,this.toJSON())}_performRefresh(){return qt("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function vn(n,e){oe(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}var En=class n{constructor({uid:e,auth:t,stsTokenManager:r,...i}){this.providerId="firebase",this.proactiveRefresh=new jc(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new Ki(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){let t=await $i(this,this.stsTokenManager.getToken(this.auth,e));return oe(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return pp(this,e)}reload(){return mp(this)}_assign(e){this!==e&&(oe(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){let t=new n({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){oe(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),t&&await fo(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Rt(this.auth.app))return Promise.reject(Qn(this.auth));let e=await this.getIdToken();return await $i(this,eI(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){let r=t.displayName??void 0,i=t.email??void 0,s=t.phoneNumber??void 0,a=t.photoURL??void 0,c=t.tenantId??void 0,u=t._redirectEventId??void 0,h=t.createdAt??void 0,g=t.lastLoginAt??void 0,{uid:_,emailVerified:E,isAnonymous:A,providerData:S,stsTokenManager:D}=t;oe(_&&D,e,"internal-error");let P=ji.fromJSON(this.name,D);oe(typeof _=="string",e,"internal-error"),vn(r,e.name),vn(i,e.name),oe(typeof E=="boolean",e,"internal-error"),oe(typeof A=="boolean",e,"internal-error"),vn(s,e.name),vn(a,e.name),vn(c,e.name),vn(u,e.name),vn(h,e.name),vn(g,e.name);let U=new n({uid:_,auth:e,email:i,emailVerified:E,displayName:r,isAnonymous:A,photoURL:a,phoneNumber:s,tenantId:c,stsTokenManager:P,createdAt:h,lastLoginAt:g});return S&&Array.isArray(S)&&(U.providerData=S.map(R=>({...R}))),u&&(U._redirectEventId=u),U}static async _fromIdTokenResponse(e,t,r=!1){let i=new ji;i.updateFromServerResponse(t);let s=new n({uid:t.localId,auth:e,stsTokenManager:i,isAnonymous:r});return await fo(s),s}static async _fromGetAccountInfoResponse(e,t,r){let i=t.users[0];oe(i.localId!==void 0,"internal-error");let s=i.providerUserInfo!==void 0?gp(i.providerUserInfo):[],a=!(i.email&&i.passwordHash)&&!s?.length,c=new ji;c.updateFromIdToken(r);let u=new n({uid:i.localId,auth:e,stsTokenManager:c,isAnonymous:a}),h={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:s,metadata:new Ki(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!s?.length};return Object.assign(u,h),u}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Jf=new Map;function Hn(n){Jn(n instanceof Function,"Expected a class definition");let e=Jf.get(n);return e?(Jn(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,Jf.set(n,e),e)}/**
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
 */var po=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};po.type="NONE";var zc=po;/**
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
 */function Lc(n,e,t){return`firebase:${n}:${e}:${t}`}var mo=class n{constructor(e,t,r){this.persistence=e,this.auth=t,this.userKey=r;let{config:i,name:s}=this.auth;this.fullUserKey=Lc(this.userKey,i.apiKey,s),this.fullPersistenceKey=Lc("persistence",i.apiKey,s),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await ho(this.auth,{idToken:e}).catch(()=>{});return t?En._fromGetAccountInfoResponse(this.auth,t,e):null}return En._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,r="authUser"){if(!t.length)return new n(Hn(zc),e,r);let i=(await Promise.all(t.map(async h=>{if(await h._isAvailable())return h}))).filter(h=>h),s=i[0]||Hn(zc),a=Lc(r,e.config.apiKey,e.name),c=null;for(let h of t)try{let g=await h._get(a);if(g){let _;if(typeof g=="string"){let E=await ho(e,{idToken:g}).catch(()=>{});if(!E)break;_=await En._fromGetAccountInfoResponse(e,E,g)}else _=En._fromJSON(e,g);h!==s&&(c=_),s=h;break}}catch{}let u=i.filter(h=>h._shouldAllowMigration);return!s._shouldAllowMigration||!u.length?new n(s,e,r):(s=u[0],c&&await s._set(a,c.toJSON()),await Promise.all(t.map(async h=>{if(h!==s)try{await h._remove(a)}catch{}})),new n(s,e,r))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Yf(n){let e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(_p(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(sI(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(wp(e))return"Blackberry";if(Ip(e))return"Webos";if(oI(e))return"Safari";if((e.includes("chrome/")||aI(e))&&!e.includes("edge/"))return"Chrome";if(yp(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=n.match(t);if(r?.length===2)return r[1]}return"Other"}function sI(n=rt()){return/firefox\//i.test(n)}function oI(n=rt()){let e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function aI(n=rt()){return/crios\//i.test(n)}function _p(n=rt()){return/iemobile/i.test(n)}function yp(n=rt()){return/android/i.test(n)}function wp(n=rt()){return/blackberry/i.test(n)}function Ip(n=rt()){return/webos/i.test(n)}function cI(n=rt()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function uI(){return Rf()&&document.documentMode===10}function lI(n=rt()){return cI(n)||yp(n)||Ip(n)||wp(n)||/windows phone/i.test(n)||_p(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function vp(n,e=[]){let t;switch(n){case"Browser":t=Yf(rt());break;case"Worker":t=`${Yf(rt())}-${n}`;break;default:t=n}let r=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Pr}/${r}`}/**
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
 */var Gc=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let r=s=>new Promise((a,c)=>{try{let u=e(s);a(u)}catch(u){c(u)}});r.onAbort=t,this.queue.push(r);let i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let r of this.queue)await r(e),r.onAbort&&t.push(r.onAbort)}catch(r){t.reverse();for(let i of t)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r?.message})}}};/**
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
 */async function hI(n,e={}){return ut(n,"GET","/v2/passwordPolicy",Ze(n,e))}/**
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
 */var dI=6,$c=class{constructor(e){let t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??dI,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join("")??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){let t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){let r=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;r&&(t.meetsMinPasswordLength=e.length>=r),i&&(t.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let r;for(let i=0;i<e.length;i++)r=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(t,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,t,r,i,s){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=s))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Kc=class{constructor(e,t,r,i){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=r,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new go(this),this.idTokenSubscription=new go(this),this.beforeStateQueue=new Gc(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=up,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise(s=>this._resolvePersistenceManagerAvailable=s)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=Hn(t)),this._initializationPromise=this.queue(async()=>{if(!this._deleted&&(this.persistenceManager=await mo.create(this,e),this._resolvePersistenceManagerAvailable?.(),!this._deleted)){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=this.currentUser?.uid||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{let t=await ho(this,{idToken:e}),r=await En._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(r)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if(Rt(this.app)){let s=this.app.settings.authIdToken;return s?new Promise(a=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(s).then(a,a))}):this.directlySetCurrentUser(null)}let t=await this.assertedPersistence.getCurrentUser(),r=t,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let s=this.redirectUser?._redirectEventId,a=r?._redirectEventId,c=await this.tryRedirectSignIn(e);(!s||s===a)&&c?.user&&(r=c.user,i=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(r)}catch(s){r=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(s))}return r?this.reloadAndSetCurrentUserOrClear(r):this.directlySetCurrentUser(null)}return oe(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r):this.reloadAndSetCurrentUserOrClear(r)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await fo(e)}catch(t){if(t?.code!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=Hw()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Rt(this.app))return Promise.reject(Qn(this));let t=e?Ge(e):null;return t&&oe(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&oe(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Rt(this.app)?Promise.reject(Qn(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Rt(this.app)?Promise.reject(Qn(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Hn(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await hI(this),t=new $c(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new Ht("auth","Firebase",e())}onAuthStateChanged(e,t,r){return this.registerStateListener(this.authStateSubscription,e,t,r)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,r){return this.registerStateListener(this.idTokenSubscription,e,t,r)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let r=this.onAuthStateChanged(()=>{r(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(r.tenantId=this.tenantId),await iI(this,r)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,t){let r=await this.getOrInitRedirectPersistenceManager(t);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&Hn(e)||this._popupRedirectResolver;oe(t,this,"argument-error"),this.redirectPersistenceManager=await mo.create(this,[Hn(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);let e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,r,i){if(this._deleted)return()=>{};let s=typeof t=="function"?t:t.next.bind(t),a=!1,c=this._isInitialized?Promise.resolve():this._initializationPromise;if(oe(c,this,"internal-error"),c.then(()=>{a||s(this.currentUser)}),typeof t=="function"){let u=e.addObserver(t,r,i);return()=>{a=!0,u()}}else{let u=e.addObserver(t);return()=>{a=!0,u()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return oe(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=vp(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){let e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);let t=await this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader();t&&(e["X-Firebase-Client"]=t);let r=await this._getAppCheckToken();return r&&(e["X-Firebase-AppCheck"]=r),e}async _getAppCheckToken(){if(Rt(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let e=await this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken();return e?.error&&$w(`Error while retrieving App Check token: ${e.error}`),e?.token}};function xr(n){return Ge(n)}var go=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=Cf(t=>this.observer=t)}get next(){return oe(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var cu={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function fI(n){cu=n}function pI(n){return cu.loadJS(n)}function mI(){return cu.recaptchaEnterpriseScript}function gI(n){return`__${n}${Math.floor(Math.random()*1e6)}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Wc=class{constructor(){this.enterprise=new Hc}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},Hc=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};var _I="recaptcha-enterprise",zi="NO_RECAPTCHA",_o=class{constructor(e){this.type=_I,this.auth=xr(e)}async verify(e="verify",t=!1){async function r(s){if(!t){if(s.tenantId==null&&s._agentRecaptchaConfig!=null)return s._agentRecaptchaConfig.siteKey;if(s.tenantId!=null&&s._tenantRecaptchaConfigs[s.tenantId]!==void 0)return s._tenantRecaptchaConfigs[s.tenantId].siteKey}return new Promise(async(a,c)=>{fp(s,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(u=>{if(u.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{let h=new lo(u);return s.tenantId==null?s._agentRecaptchaConfig=h:s._tenantRecaptchaConfigs[s.tenantId]=h,a(h.siteKey)}}).catch(u=>{c(u)})})}function i(s,a,c){let u=window.grecaptcha;Hf(u)?u.enterprise.ready(()=>{u.enterprise.execute(s,{action:e}).then(h=>{a(h)}).catch(()=>{a(zi)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new Wc().execute("siteKey",{action:"verify"}):new Promise((s,a)=>{r(this.auth).then(c=>{if(!t&&Hf(window.grecaptcha))i(c,s,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let u=mI();u.length!==0&&(u+=c),pI(u).then(()=>{i(c,s,a)}).catch(h=>{a(h)})}}).catch(c=>{a(c)})})}};async function Ui(n,e,t,r=!1,i=!1){let s=new _o(n),a;if(i)a=zi;else try{a=await s.verify(t)}catch{a=await s.verify(t,!0)}let c={...e};if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in c){let u=c.phoneEnrollmentInfo.phoneNumber,h=c.phoneEnrollmentInfo.recaptchaToken;Object.assign(c,{phoneEnrollmentInfo:{phoneNumber:u,recaptchaToken:h,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in c){let u=c.phoneSignInInfo.recaptchaToken;Object.assign(c,{phoneSignInInfo:{recaptchaToken:u,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return c}return r?Object.assign(c,{captchaResp:a}):Object.assign(c,{captchaResponse:a}),Object.assign(c,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(c,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),c}async function Gi(n,e,t,r,i){if(i==="EMAIL_PASSWORD_PROVIDER")if(n._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let s=await Ui(n,e,t,t==="getOobCode");return r(n,s)}else return r(n,e).catch(async s=>{if(s.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let a=await Ui(n,e,t,t==="getOobCode");return r(n,a)}else return Promise.reject(s)});else if(i==="PHONE_PROVIDER")if(n._getRecaptchaConfig()?.isProviderEnabled("PHONE_PROVIDER")){let s=await Ui(n,e,t);return r(n,s).catch(async a=>{if(n._getRecaptchaConfig()?.getProviderEnforcementState("PHONE_PROVIDER")==="AUDIT"&&(a.code==="auth/missing-recaptcha-token"||a.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let c=await Ui(n,e,t,!1,!0);return r(n,c)}return Promise.reject(a)})}else{let s=await Ui(n,e,t,!1,!0);return r(n,s)}else return Promise.reject(i+" provider is not supported.")}async function yI(n){let e=xr(n),t=await fp(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),r=new lo(t);e.tenantId==null?e._agentRecaptchaConfig=r:e._tenantRecaptchaConfigs[e.tenantId]=r,r.isAnyProviderEnabled()&&new _o(e).verify()}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function uu(n,e){let t=ro(n,"auth");if(t.isInitialized()){let i=t.getImmediate(),s=t.getOptions();if(Qt(s,e??{}))return i;Yt(i,"already-initialized")}return t.initialize({options:e})}function wI(n,e){let t=e?.persistence||[],r=(Array.isArray(t)?t:[t]).map(Hn);e?.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(r,e?.popupRedirectResolver)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xn=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return qt("not implemented")}_getIdTokenResponse(e){return qt("not implemented")}_linkToIdToken(e,t){return qt("not implemented")}_getReauthenticationResolver(e){return qt("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function II(n,e){return ut(n,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function vI(n,e){return nr(n,"POST","/v1/accounts:signInWithPassword",Ze(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function EI(n,e){return nr(n,"POST","/v1/accounts:signInWithEmailLink",Ze(n,e))}async function TI(n,e){return nr(n,"POST","/v1/accounts:signInWithEmailLink",Ze(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Wi=class n extends Xn{constructor(e,t,r,i=null){super("password",r),this._email=e,this._password=t,this._tenantId=i}static _fromEmailAndPassword(e,t){return new n(e,t,"password")}static _fromEmailAndCode(e,t,r=null){return new n(e,t,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Gi(e,t,"signInWithPassword",vI,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return EI(e,{email:this._email,oobCode:this._password});default:Yt(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let r={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Gi(e,r,"signUpPassword",II,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return TI(e,{idToken:t,email:this._email,oobCode:this._password});default:Yt(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Dr(n,e){return nr(n,"POST","/v1/accounts:signInWithIdp",Ze(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bI="http://localhost",Zn=class n extends Xn{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new n(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):Yt("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:i,...s}=t;if(!r||!i)return null;let a=new n(r,i);return a.idToken=s.idToken||void 0,a.accessToken=s.accessToken||void 0,a.secret=s.secret,a.nonce=s.nonce,a.pendingToken=s.pendingToken||null,a}_getIdTokenResponse(e){let t=this.buildRequest();return Dr(e,t)}_linkToIdToken(e,t){let r=this.buildRequest();return r.idToken=t,Dr(e,r)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,Dr(e,t)}buildRequest(){let e={requestUri:bI,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=Zs(t)}return e}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Xf(n,e){return ut(n,"POST","/v1/accounts:sendVerificationCode",Ze(n,e))}async function AI(n,e){return nr(n,"POST","/v1/accounts:signInWithPhoneNumber",Ze(n,e))}async function SI(n,e){let t=await nr(n,"POST","/v1/accounts:signInWithPhoneNumber",Ze(n,e));if(t.temporaryProof)throw Bi(n,"account-exists-with-different-credential",t);return t}var RI={USER_NOT_FOUND:"user-not-found"};async function PI(n,e){let t={...e,operation:"REAUTH"};return nr(n,"POST","/v1/accounts:signInWithPhoneNumber",Ze(n,t),RI)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Hi=class n extends Xn{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new n({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new n({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return AI(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return SI(e,{idToken:t,...this._makeVerificationRequest()})}_getReauthenticationResolver(e){return PI(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:r,verificationCode:i}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:r,code:i}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:r,phoneNumber:i,temporaryProof:s}=e;return!r&&!t&&!i&&!s?null:new n({verificationId:t,verificationCode:r,phoneNumber:i,temporaryProof:s})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function kI(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function CI(n){let e=Sr(Rr(n)).link,t=e?Sr(Rr(e)).deep_link_id:null,r=Sr(Rr(n)).deep_link_id;return(r?Sr(Rr(r)).link:null)||r||t||e||n}var yo=class n{constructor(e){let t=Sr(Rr(e)),r=t.apiKey??null,i=t.oobCode??null,s=kI(t.mode??null);oe(r&&i&&s,"argument-error"),this.apiKey=r,this.operation=s,this.code=i,this.continueUrl=t.continueUrl??null,this.languageCode=t.lang??null,this.tenantId=t.tenantId??null}static parseLink(e){let t=CI(e);try{return new n(t)}catch{return null}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var er=class n{constructor(){this.providerId=n.PROVIDER_ID}static credential(e,t){return Wi._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let r=yo.parseLink(t);return oe(r,"argument-error"),Wi._fromEmailAndCode(e,r.code,r.tenantId)}};er.PROVIDER_ID="password";er.EMAIL_PASSWORD_SIGN_IN_METHOD="password";er.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qc=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};/**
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
 */var Nr=class extends Qc{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qi=class n extends Nr{constructor(){super("facebook.com")}static credential(e){return Zn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};Qi.FACEBOOK_SIGN_IN_METHOD="facebook.com";Qi.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ji=class n extends Nr{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return Zn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:r}=e;if(!t&&!r)return null;try{return n.credential(t,r)}catch{return null}}};Ji.GOOGLE_SIGN_IN_METHOD="google.com";Ji.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yi=class n extends Nr{constructor(){super("github.com")}static credential(e){return Zn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};Yi.GITHUB_SIGN_IN_METHOD="github.com";Yi.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var Xi=class n extends Nr{constructor(){super("twitter.com")}static credential(e,t){return Zn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:r}=e;if(!t||!r)return null;try{return n.credential(t,r)}catch{return null}}};Xi.TWITTER_SIGN_IN_METHOD="twitter.com";Xi.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var Zi=class n{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,r,i=!1){let s=await En._fromIdTokenResponse(e,r,i),a=Zf(r);return new n({user:s,providerId:a,_tokenResponse:r,operationType:t})}static async _forOperation(e,t,r){await e._updateTokensIfNecessary(r,!0);let i=Zf(r);return new n({user:e,providerId:i,_tokenResponse:r,operationType:t})}};function Zf(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var Jc=class n extends ft{constructor(e,t,r,i){super(t.code,t.message),this.operationType=r,this.user=i,Object.setPrototypeOf(this,n.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,t,r,i){return new n(e,t,r,i)}};function Ep(n,e,t,r){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(s=>{throw s.code==="auth/multi-factor-auth-required"?Jc._fromErrorAndOperation(n,s,e,r):s})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */async function DI(n,e,t=!1){let r=await $i(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return Zi._forOperation(n,"link",r)}/**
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
 */async function NI(n,e,t=!1){let{auth:r}=n;if(Rt(r.app))return Promise.reject(Qn(r));let i="reauthenticate";try{let s=await $i(n,Ep(r,i,e,n),t);oe(s.idToken,r,"internal-error");let a=au(s.idToken);oe(a,r,"internal-error");let{sub:c}=a;return oe(n.uid===c,r,"user-mismatch"),Zi._forOperation(n,i,s)}catch(s){throw s?.code==="auth/user-not-found"&&Yt(r,"user-mismatch"),s}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Tp(n,e,t=!1){if(Rt(n.app))return Promise.reject(Qn(n));let r="signIn",i=await Ep(n,r,e),s=await Zi._fromIdTokenResponse(n,r,i);return t||await n._updateCurrentUser(s.user),s}async function bp(n,e){return Tp(xr(n),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */async function xI(n){let e=xr(n);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}function lu(n,e,t){return Rt(n.app)?Promise.reject(Qn(n)):bp(Ge(n),er.credential(e,t)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&xI(n),r})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */function hu(n){return Ge(n).signOut()}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */function ep(n,e){return ut(n,"POST","/v2/accounts/mfaEnrollment:start",Ze(n,e))}function OI(n,e){return ut(n,"POST","/v2/accounts/mfaEnrollment:finalize",Ze(n,e))}function VI(n,e){return ut(n,"POST","/v2/accounts/mfaEnrollment:start",Ze(n,e))}function MI(n,e){return ut(n,"POST","/v2/accounts/mfaEnrollment:finalize",Ze(n,e))}var wo="__sak";/**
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
 */var Io=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(wo,"1"),this.storage.removeItem(wo),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var LI=1e3,FI=10,Yc=class extends Io{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=lI(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let r=this.storage.getItem(t),i=this.localCache[t];r!==i&&e(t,i,r)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,c,u)=>{this.notifyListeners(a,u)});return}let r=e.key;t?this.detachListener():this.stopPolling();let i=()=>{let a=this.storage.getItem(r);!t&&this.localCache[r]===a||this.notifyListeners(r,a)},s=this.storage.getItem(r);uI()&&s!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,FI):i()}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let i of Array.from(r))i(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:r}),!0)})},LI)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};Yc.type="LOCAL";/**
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
 */var UI=1e3;function Fc(n){let e=n.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),t=RegExp(`${e}=([^;]+)`);return document.cookie.match(t)?.[1]??null}function Uc(n){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${n.split(":")[3]}`}var Xc=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:navigator.cookieEnabled??!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=Uc(e);return window.cookieStore?(await window.cookieStore.get(t))?.value:Fc(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let r=Uc(e);document.cookie=`${r}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let r=Uc(e);if(window.cookieStore){let c=(h=>{let g=h.changed.find(E=>E.name===r);g&&t(g.value),h.deleted.find(E=>E.name===r)&&t(null)}),u=()=>window.cookieStore.removeEventListener("change",c);return this.listenerUnsubscribes.set(t,u),window.cookieStore.addEventListener("change",c)}let i=Fc(r),s=setInterval(()=>{let c=Fc(r);c!==i&&(t(c),i=c)},UI),a=()=>clearInterval(s);this.listenerUnsubscribes.set(t,a)}_removeListener(e,t){let r=this.listenerUnsubscribes.get(t);r&&(r(),this.listenerUnsubscribes.delete(t))}};Xc.type="COOKIE";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vo=class extends Io{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};vo.type="SESSION";var du=vo;/**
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
 */function BI(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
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
 */var Eo=class n{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(i=>i.isListeningto(e));if(t)return t;let r=new n(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:r,eventType:i,data:s}=t.data,a=this.handlersMap[i];if(!a?.size)return;t.ports[0].postMessage({status:"ack",eventId:r,eventType:i});let c=Array.from(a).map(async h=>h(t.origin,s)),u=await BI(c);t.ports[0].postMessage({status:"done",eventId:r,eventType:i,response:u})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};Eo.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ap(n="",e=10){let t="";for(let r=0;r<e;r++)t+=Math.floor(Math.random()*10);return n+t}/**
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
 */var Zc=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,r=50){let i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let s,a;return new Promise((c,u)=>{let h=Ap("",20);i.port1.start();let g=setTimeout(()=>{u(new Error("unsupported_event"))},r);a={messageChannel:i,onMessage(_){let E=_;if(E.data.eventId===h)switch(E.data.status){case"ack":clearTimeout(g),s=setTimeout(()=>{u(new Error("timeout"))},3e3);break;case"done":clearTimeout(s),c(E.data.response);break;default:clearTimeout(g),clearTimeout(s),u(new Error("invalid_response"));break}}},this.handlers.add(a),i.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:h,data:t},[i.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function tp(){return window}/**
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
 */function Sp(){return typeof tp().WorkerGlobalScope<"u"&&typeof tp().importScripts=="function"}async function qI(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function jI(){return navigator?.serviceWorker?.controller||null}function zI(){return Sp()?self:null}/**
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
 */var Rp="firebaseLocalStorageDb",GI=1,To="firebaseLocalStorage",Pp="fbase_key",tr=class{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}};function ko(n,e){return n.transaction([To],e?"readwrite":"readonly").objectStore(To)}function $I(){let n=indexedDB.deleteDatabase(Rp);return new tr(n).toPromise()}function eu(){let n=indexedDB.open(Rp,GI);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{let r=n.result;try{r.createObjectStore(To,{keyPath:Pp})}catch(i){t(i)}}),n.addEventListener("success",async()=>{let r=n.result;r.objectStoreNames.contains(To)?e(r):(r.close(),await $I(),e(await eu()))})})}async function np(n,e,t){let r=ko(n,!0).put({[Pp]:e,value:t});return new tr(r).toPromise()}async function KI(n,e){let t=ko(n,!1).get(e),r=await new tr(t).toPromise();return r===void 0?null:r.value}function rp(n,e){let t=ko(n,!0).delete(e);return new tr(t).toPromise()}var WI=800,HI=3,tu=class{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await eu(),this.db)}async _withRetries(e){let t=0;for(;;)try{let r=await this._openDb();return await e(r)}catch(r){if(t++>HI)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return Sp()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Eo._getInstance(zI()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await qI(),!this.activeServiceWorker)return;this.sender=new Zc(this.activeServiceWorker);let e=await this.sender._send("ping",{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||jI()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;let e=await eu();return await np(e,wo,"1"),await rp(e,wo),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(r=>np(r,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){let t=await this._withRetries(r=>KI(r,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>rp(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){let e=await this._withRetries(i=>{let s=ko(i,!1).getAll();return new tr(s).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];let t=[],r=new Set;if(e.length!==0)for(let{fbase_key:i,value:s}of e)r.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(s)&&(this.notifyListeners(i,s),t.push(i));for(let i of Object.keys(this.localCache))this.localCache[i]&&!r.has(i)&&(this.notifyListeners(i,null),t.push(i));return t}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let i of Array.from(r))i(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),WI)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}};tu.type="LOCAL";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ip(n,e){return ut(n,"POST","/v2/accounts/mfaSignIn:start",Ze(n,e))}function QI(n,e){return ut(n,"POST","/v2/accounts/mfaSignIn:finalize",Ze(n,e))}function JI(n,e){return ut(n,"POST","/v2/accounts/mfaSignIn:finalize",Ze(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var C0=gI("rcb"),D0=new Yn(3e4,6e4);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ao="recaptcha";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function YI(n,e,t){if(!n._getRecaptchaConfig())try{await yI(n)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let r;if(typeof e=="string"?r={phoneNumber:e}:r=e,"session"in r){let i=r.session;if("phoneNumber"in r){oe(i.type==="enroll",n,"internal-error");let s={idToken:i.credential,phoneEnrollmentInfo:{phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await Gi(n,s,"mfaSmsEnrollment",async(h,g)=>{if(g.phoneEnrollmentInfo.captchaResponse===zi){oe(t?.type===ao,h,"argument-error");let _=await Bc(h,g,t);return ep(h,_)}return ep(h,g)},"PHONE_PROVIDER").catch(h=>Promise.reject(h))).phoneSessionInfo.sessionInfo}else{oe(i.type==="signin",n,"internal-error");let s=r.multiFactorHint?.uid||r.multiFactorUid;oe(s,n,"missing-multi-factor-info");let a={mfaPendingCredential:i.credential,mfaEnrollmentId:s,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await Gi(n,a,"mfaSmsSignIn",async(g,_)=>{if(_.phoneSignInInfo.captchaResponse===zi){oe(t?.type===ao,g,"argument-error");let E=await Bc(g,_,t);return ip(g,E)}return ip(g,_)},"PHONE_PROVIDER").catch(g=>Promise.reject(g))).phoneResponseInfo.sessionInfo}}else{let i={phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await Gi(n,i,"sendVerificationCode",async(u,h)=>{if(h.captchaResponse===zi){oe(t?.type===ao,u,"argument-error");let g=await Bc(u,h,t);return Xf(u,g)}return Xf(u,h)},"PHONE_PROVIDER").catch(u=>Promise.reject(u))).sessionInfo}}finally{t?._reset()}}async function Bc(n,e,t){oe(t.type===ao,n,"argument-error");let r=await t.verify();oe(typeof r=="string",n,"argument-error");let i={...e};if("phoneEnrollmentInfo"in i){let s=i.phoneEnrollmentInfo.phoneNumber,a=i.phoneEnrollmentInfo.captchaResponse,c=i.phoneEnrollmentInfo.clientType,u=i.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(i,{phoneEnrollmentInfo:{phoneNumber:s,recaptchaToken:r,captchaResponse:a,clientType:c,recaptchaVersion:u}}),i}else if("phoneSignInInfo"in i){let s=i.phoneSignInInfo.captchaResponse,a=i.phoneSignInInfo.clientType,c=i.phoneSignInInfo.recaptchaVersion;return Object.assign(i,{phoneSignInInfo:{recaptchaToken:r,captchaResponse:s,clientType:a,recaptchaVersion:c}}),i}else return Object.assign(i,{recaptchaToken:r}),i}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var es=class n{constructor(e){this.providerId=n.PROVIDER_ID,this.auth=xr(e)}verifyPhoneNumber(e,t){return YI(this.auth,e,Ge(t))}static credential(e,t){return Hi._fromVerification(e,t)}static credentialFromResult(e){let t=e;return n.credentialFromTaggedObject(t)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:r}=e;return t&&r?Hi._fromTokenResponse(t,r):null}};es.PROVIDER_ID="phone";es.PHONE_SIGN_IN_METHOD="phone";/**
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
 */var ts=class extends Xn{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Dr(e,this._buildIdpRequest())}_linkToIdToken(e,t){return Dr(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return Dr(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function XI(n){return Tp(n.auth,new ts(n),n.bypassAuthState)}function ZI(n){let{auth:e,user:t}=n;return oe(t,e,"internal-error"),NI(t,new ts(n),n.bypassAuthState)}async function ev(n){let{auth:e,user:t}=n;return oe(t,e,"internal-error"),DI(t,new ts(n),n.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var nu=class{constructor(e,t,r,i,s=!1){this.auth=e,this.resolver=r,this.user=i,this.bypassAuthState=s,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){let{urlResponse:t,sessionId:r,postBody:i,tenantId:s,error:a,type:c}=e;if(a){this.reject(a);return}let u={auth:this.auth,requestUri:t,sessionId:r,tenantId:s||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(u))}catch(h){this.reject(h)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return XI;case"linkViaPopup":case"linkViaRedirect":return ev;case"reauthViaPopup":case"reauthViaRedirect":return ZI;default:Yt(this.auth,"internal-error")}}resolve(e){Jn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){Jn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var tv=new Yn(2e3,1e4);var ru=class n extends nu{constructor(e,t,r,i,s){super(e,t,i,s),this.provider=r,this.authWindow=null,this.pollId=null,n.currentPopupAction&&n.currentPopupAction.cancel(),n.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return oe(e,this.auth,"internal-error"),e}async onExecution(){Jn(this.filter.length===1,"Popup operations only handle one event");let e=Ap();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(Cr(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(Cr(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,n.currentPopupAction=null}pollUserCancellation(){let e=()=>{if(this.authWindow?.window?.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Cr(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,tv.get())};e()}};ru.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var N0=600*1e3;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var x0=new Yn(3e4,6e4);/**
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
 */var O0=new Yn(5e3,15e3);/**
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
 */var V0=encodeURIComponent("fac");/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bo=class{constructor(e){this.factorId=e}_process(e,t,r){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,r);case"signin":return this._finalizeSignIn(e,t.credential);default:return qt("unexpected MultiFactorSessionType")}}},iu=class n extends bo{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new n(e)}_finalizeEnroll(e,t,r){return OI(e,{idToken:t,displayName:r,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return QI(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},Ao=class{constructor(){}static assertion(e){return iu._fromCredential(e)}};Ao.FACTOR_ID="phone";var So=class{static assertionForEnrollment(e,t){return Ro._fromSecret(e,t)}static assertionForSignIn(e,t){return Ro._fromEnrollmentId(e,t)}static async generateSecret(e){let t=e;oe(typeof t.user?.auth<"u","internal-error");let r=await VI(t.user.auth,{idToken:t.credential,totpEnrollmentInfo:{}});return Po._fromStartTotpMfaEnrollmentResponse(r,t.user.auth)}};So.FACTOR_ID="totp";var Ro=class n extends bo{constructor(e,t,r){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=r}static _fromSecret(e,t){return new n(t,void 0,e)}static _fromEnrollmentId(e,t){return new n(t,e)}async _finalizeEnroll(e,t,r){return oe(typeof this.secret<"u",e,"argument-error"),MI(e,{idToken:t,displayName:r,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){oe(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let r={verificationCode:this.otp};return JI(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:r})}},Po=class n{constructor(e,t,r,i,s,a,c){this.sessionInfo=a,this.auth=c,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=r,this.codeIntervalSeconds=i,this.enrollmentCompletionDeadline=s}static _fromStartTotpMfaEnrollmentResponse(e,t){return new n(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){let r=!1;return(so(e)||so(t))&&(r=!0),r&&(so(e)&&(e=this.auth.currentUser?.email||"unknownuser"),so(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function so(n){return typeof n>"u"||n?.length===0}var sp="@firebase/auth",op="1.11.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var su=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(r=>{e(r?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){oe(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nv(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function rv(n){In(new St("auth",(e,{options:t})=>{let r=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),s=e.getProvider("app-check-internal"),{apiKey:a,authDomain:c}=r.options;oe(a&&!a.includes(":"),"invalid-api-key",{appName:r.name});let u={apiKey:a,authDomain:c,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:vp(n)},h=new Kc(r,i,s,u);return wI(h,t),h},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider("auth-internal").initialize()})),In(new St("auth-internal",e=>{let t=xr(e.getProvider("auth").getImmediate());return(r=>new su(r))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),xt(sp,op,nv(n)),xt(sp,op,"esm2020")}/**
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
 */var iv=300,M0=vf("authIdTokenMaxAge")||iv;function sv(){return document.getElementsByTagName("head")?.[0]??document}fI({loadJS(n){return new Promise((e,t)=>{let r=document.createElement("script");r.setAttribute("src",n),r.onload=e,r.onerror=i=>{let s=Cr("internal-error");s.customData=i,t(s)},r.type="text/javascript",r.charset="UTF-8",sv().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});rv("Browser");var kp=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},Cp={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Xt,fu;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(p,d){function f(){}f.prototype=d.prototype,p.F=d.prototype,p.prototype=new f,p.prototype.constructor=p,p.D=function(y,w,b){for(var T=Array(arguments.length-2),$=2;$<arguments.length;$++)T[$-2]=arguments[$];return d.prototype[w].apply(y,T)}}function t(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(r,t),r.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(p,d,f){f||(f=0);let y=Array(16);if(typeof d=="string")for(var w=0;w<16;++w)y[w]=d.charCodeAt(f++)|d.charCodeAt(f++)<<8|d.charCodeAt(f++)<<16|d.charCodeAt(f++)<<24;else for(w=0;w<16;++w)y[w]=d[f++]|d[f++]<<8|d[f++]<<16|d[f++]<<24;d=p.g[0],f=p.g[1],w=p.g[2];let b=p.g[3],T;T=d+(b^f&(w^b))+y[0]+3614090360&4294967295,d=f+(T<<7&4294967295|T>>>25),T=b+(w^d&(f^w))+y[1]+3905402710&4294967295,b=d+(T<<12&4294967295|T>>>20),T=w+(f^b&(d^f))+y[2]+606105819&4294967295,w=b+(T<<17&4294967295|T>>>15),T=f+(d^w&(b^d))+y[3]+3250441966&4294967295,f=w+(T<<22&4294967295|T>>>10),T=d+(b^f&(w^b))+y[4]+4118548399&4294967295,d=f+(T<<7&4294967295|T>>>25),T=b+(w^d&(f^w))+y[5]+1200080426&4294967295,b=d+(T<<12&4294967295|T>>>20),T=w+(f^b&(d^f))+y[6]+2821735955&4294967295,w=b+(T<<17&4294967295|T>>>15),T=f+(d^w&(b^d))+y[7]+4249261313&4294967295,f=w+(T<<22&4294967295|T>>>10),T=d+(b^f&(w^b))+y[8]+1770035416&4294967295,d=f+(T<<7&4294967295|T>>>25),T=b+(w^d&(f^w))+y[9]+2336552879&4294967295,b=d+(T<<12&4294967295|T>>>20),T=w+(f^b&(d^f))+y[10]+4294925233&4294967295,w=b+(T<<17&4294967295|T>>>15),T=f+(d^w&(b^d))+y[11]+2304563134&4294967295,f=w+(T<<22&4294967295|T>>>10),T=d+(b^f&(w^b))+y[12]+1804603682&4294967295,d=f+(T<<7&4294967295|T>>>25),T=b+(w^d&(f^w))+y[13]+4254626195&4294967295,b=d+(T<<12&4294967295|T>>>20),T=w+(f^b&(d^f))+y[14]+2792965006&4294967295,w=b+(T<<17&4294967295|T>>>15),T=f+(d^w&(b^d))+y[15]+1236535329&4294967295,f=w+(T<<22&4294967295|T>>>10),T=d+(w^b&(f^w))+y[1]+4129170786&4294967295,d=f+(T<<5&4294967295|T>>>27),T=b+(f^w&(d^f))+y[6]+3225465664&4294967295,b=d+(T<<9&4294967295|T>>>23),T=w+(d^f&(b^d))+y[11]+643717713&4294967295,w=b+(T<<14&4294967295|T>>>18),T=f+(b^d&(w^b))+y[0]+3921069994&4294967295,f=w+(T<<20&4294967295|T>>>12),T=d+(w^b&(f^w))+y[5]+3593408605&4294967295,d=f+(T<<5&4294967295|T>>>27),T=b+(f^w&(d^f))+y[10]+38016083&4294967295,b=d+(T<<9&4294967295|T>>>23),T=w+(d^f&(b^d))+y[15]+3634488961&4294967295,w=b+(T<<14&4294967295|T>>>18),T=f+(b^d&(w^b))+y[4]+3889429448&4294967295,f=w+(T<<20&4294967295|T>>>12),T=d+(w^b&(f^w))+y[9]+568446438&4294967295,d=f+(T<<5&4294967295|T>>>27),T=b+(f^w&(d^f))+y[14]+3275163606&4294967295,b=d+(T<<9&4294967295|T>>>23),T=w+(d^f&(b^d))+y[3]+4107603335&4294967295,w=b+(T<<14&4294967295|T>>>18),T=f+(b^d&(w^b))+y[8]+1163531501&4294967295,f=w+(T<<20&4294967295|T>>>12),T=d+(w^b&(f^w))+y[13]+2850285829&4294967295,d=f+(T<<5&4294967295|T>>>27),T=b+(f^w&(d^f))+y[2]+4243563512&4294967295,b=d+(T<<9&4294967295|T>>>23),T=w+(d^f&(b^d))+y[7]+1735328473&4294967295,w=b+(T<<14&4294967295|T>>>18),T=f+(b^d&(w^b))+y[12]+2368359562&4294967295,f=w+(T<<20&4294967295|T>>>12),T=d+(f^w^b)+y[5]+4294588738&4294967295,d=f+(T<<4&4294967295|T>>>28),T=b+(d^f^w)+y[8]+2272392833&4294967295,b=d+(T<<11&4294967295|T>>>21),T=w+(b^d^f)+y[11]+1839030562&4294967295,w=b+(T<<16&4294967295|T>>>16),T=f+(w^b^d)+y[14]+4259657740&4294967295,f=w+(T<<23&4294967295|T>>>9),T=d+(f^w^b)+y[1]+2763975236&4294967295,d=f+(T<<4&4294967295|T>>>28),T=b+(d^f^w)+y[4]+1272893353&4294967295,b=d+(T<<11&4294967295|T>>>21),T=w+(b^d^f)+y[7]+4139469664&4294967295,w=b+(T<<16&4294967295|T>>>16),T=f+(w^b^d)+y[10]+3200236656&4294967295,f=w+(T<<23&4294967295|T>>>9),T=d+(f^w^b)+y[13]+681279174&4294967295,d=f+(T<<4&4294967295|T>>>28),T=b+(d^f^w)+y[0]+3936430074&4294967295,b=d+(T<<11&4294967295|T>>>21),T=w+(b^d^f)+y[3]+3572445317&4294967295,w=b+(T<<16&4294967295|T>>>16),T=f+(w^b^d)+y[6]+76029189&4294967295,f=w+(T<<23&4294967295|T>>>9),T=d+(f^w^b)+y[9]+3654602809&4294967295,d=f+(T<<4&4294967295|T>>>28),T=b+(d^f^w)+y[12]+3873151461&4294967295,b=d+(T<<11&4294967295|T>>>21),T=w+(b^d^f)+y[15]+530742520&4294967295,w=b+(T<<16&4294967295|T>>>16),T=f+(w^b^d)+y[2]+3299628645&4294967295,f=w+(T<<23&4294967295|T>>>9),T=d+(w^(f|~b))+y[0]+4096336452&4294967295,d=f+(T<<6&4294967295|T>>>26),T=b+(f^(d|~w))+y[7]+1126891415&4294967295,b=d+(T<<10&4294967295|T>>>22),T=w+(d^(b|~f))+y[14]+2878612391&4294967295,w=b+(T<<15&4294967295|T>>>17),T=f+(b^(w|~d))+y[5]+4237533241&4294967295,f=w+(T<<21&4294967295|T>>>11),T=d+(w^(f|~b))+y[12]+1700485571&4294967295,d=f+(T<<6&4294967295|T>>>26),T=b+(f^(d|~w))+y[3]+2399980690&4294967295,b=d+(T<<10&4294967295|T>>>22),T=w+(d^(b|~f))+y[10]+4293915773&4294967295,w=b+(T<<15&4294967295|T>>>17),T=f+(b^(w|~d))+y[1]+2240044497&4294967295,f=w+(T<<21&4294967295|T>>>11),T=d+(w^(f|~b))+y[8]+1873313359&4294967295,d=f+(T<<6&4294967295|T>>>26),T=b+(f^(d|~w))+y[15]+4264355552&4294967295,b=d+(T<<10&4294967295|T>>>22),T=w+(d^(b|~f))+y[6]+2734768916&4294967295,w=b+(T<<15&4294967295|T>>>17),T=f+(b^(w|~d))+y[13]+1309151649&4294967295,f=w+(T<<21&4294967295|T>>>11),T=d+(w^(f|~b))+y[4]+4149444226&4294967295,d=f+(T<<6&4294967295|T>>>26),T=b+(f^(d|~w))+y[11]+3174756917&4294967295,b=d+(T<<10&4294967295|T>>>22),T=w+(d^(b|~f))+y[2]+718787259&4294967295,w=b+(T<<15&4294967295|T>>>17),T=f+(b^(w|~d))+y[9]+3951481745&4294967295,p.g[0]=p.g[0]+d&4294967295,p.g[1]=p.g[1]+(w+(T<<21&4294967295|T>>>11))&4294967295,p.g[2]=p.g[2]+w&4294967295,p.g[3]=p.g[3]+b&4294967295}r.prototype.v=function(p,d){d===void 0&&(d=p.length);let f=d-this.blockSize,y=this.C,w=this.h,b=0;for(;b<d;){if(w==0)for(;b<=f;)i(this,p,b),b+=this.blockSize;if(typeof p=="string"){for(;b<d;)if(y[w++]=p.charCodeAt(b++),w==this.blockSize){i(this,y),w=0;break}}else for(;b<d;)if(y[w++]=p[b++],w==this.blockSize){i(this,y),w=0;break}}this.h=w,this.o+=d},r.prototype.A=function(){var p=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);p[0]=128;for(var d=1;d<p.length-8;++d)p[d]=0;d=this.o*8;for(var f=p.length-8;f<p.length;++f)p[f]=d&255,d/=256;for(this.v(p),p=Array(16),d=0,f=0;f<4;++f)for(let y=0;y<32;y+=8)p[d++]=this.g[f]>>>y&255;return p};function s(p,d){var f=c;return Object.prototype.hasOwnProperty.call(f,p)?f[p]:f[p]=d(p)}function a(p,d){this.h=d;let f=[],y=!0;for(let w=p.length-1;w>=0;w--){let b=p[w]|0;y&&b==d||(f[w]=b,y=!1)}this.g=f}var c={};function u(p){return-128<=p&&p<128?s(p,function(d){return new a([d|0],d<0?-1:0)}):new a([p|0],p<0?-1:0)}function h(p){if(isNaN(p)||!isFinite(p))return _;if(p<0)return P(h(-p));let d=[],f=1;for(let y=0;p>=f;y++)d[y]=p/f|0,f*=4294967296;return new a(d,0)}function g(p,d){if(p.length==0)throw Error("number format error: empty string");if(d=d||10,d<2||36<d)throw Error("radix out of range: "+d);if(p.charAt(0)=="-")return P(g(p.substring(1),d));if(p.indexOf("-")>=0)throw Error('number format error: interior "-" character');let f=h(Math.pow(d,8)),y=_;for(let b=0;b<p.length;b+=8){var w=Math.min(8,p.length-b);let T=parseInt(p.substring(b,b+w),d);w<8?(w=h(Math.pow(d,w)),y=y.j(w).add(h(T))):(y=y.j(f),y=y.add(h(T)))}return y}var _=u(0),E=u(1),A=u(16777216);n=a.prototype,n.m=function(){if(D(this))return-P(this).m();let p=0,d=1;for(let f=0;f<this.g.length;f++){let y=this.i(f);p+=(y>=0?y:4294967296+y)*d,d*=4294967296}return p},n.toString=function(p){if(p=p||10,p<2||36<p)throw Error("radix out of range: "+p);if(S(this))return"0";if(D(this))return"-"+P(this).toString(p);let d=h(Math.pow(p,6));var f=this;let y="";for(;;){let w=C(f,d).g;f=U(f,w.j(d));let b=((f.g.length>0?f.g[0]:f.h)>>>0).toString(p);if(f=w,S(f))return b+y;for(;b.length<6;)b="0"+b;y=b+y}},n.i=function(p){return p<0?0:p<this.g.length?this.g[p]:this.h};function S(p){if(p.h!=0)return!1;for(let d=0;d<p.g.length;d++)if(p.g[d]!=0)return!1;return!0}function D(p){return p.h==-1}n.l=function(p){return p=U(this,p),D(p)?-1:S(p)?0:1};function P(p){let d=p.g.length,f=[];for(let y=0;y<d;y++)f[y]=~p.g[y];return new a(f,~p.h).add(E)}n.abs=function(){return D(this)?P(this):this},n.add=function(p){let d=Math.max(this.g.length,p.g.length),f=[],y=0;for(let w=0;w<=d;w++){let b=y+(this.i(w)&65535)+(p.i(w)&65535),T=(b>>>16)+(this.i(w)>>>16)+(p.i(w)>>>16);y=T>>>16,b&=65535,T&=65535,f[w]=T<<16|b}return new a(f,f[f.length-1]&-2147483648?-1:0)};function U(p,d){return p.add(P(d))}n.j=function(p){if(S(this)||S(p))return _;if(D(this))return D(p)?P(this).j(P(p)):P(P(this).j(p));if(D(p))return P(this.j(P(p)));if(this.l(A)<0&&p.l(A)<0)return h(this.m()*p.m());let d=this.g.length+p.g.length,f=[];for(var y=0;y<2*d;y++)f[y]=0;for(y=0;y<this.g.length;y++)for(let w=0;w<p.g.length;w++){let b=this.i(y)>>>16,T=this.i(y)&65535,$=p.i(w)>>>16,K=p.i(w)&65535;f[2*y+2*w]+=T*K,R(f,2*y+2*w),f[2*y+2*w+1]+=b*K,R(f,2*y+2*w+1),f[2*y+2*w+1]+=T*$,R(f,2*y+2*w+1),f[2*y+2*w+2]+=b*$,R(f,2*y+2*w+2)}for(p=0;p<d;p++)f[p]=f[2*p+1]<<16|f[2*p];for(p=d;p<2*d;p++)f[p]=0;return new a(f,0)};function R(p,d){for(;(p[d]&65535)!=p[d];)p[d+1]+=p[d]>>>16,p[d]&=65535,d++}function V(p,d){this.g=p,this.h=d}function C(p,d){if(S(d))throw Error("division by zero");if(S(p))return new V(_,_);if(D(p))return d=C(P(p),d),new V(P(d.g),P(d.h));if(D(d))return d=C(p,P(d)),new V(P(d.g),d.h);if(p.g.length>30){if(D(p)||D(d))throw Error("slowDivide_ only works with positive integers.");for(var f=E,y=d;y.l(p)<=0;)f=x(f),y=x(y);var w=I(f,1),b=I(y,1);for(y=I(y,2),f=I(f,2);!S(y);){var T=b.add(y);T.l(p)<=0&&(w=w.add(f),b=T),y=I(y,1),f=I(f,1)}return d=U(p,w.j(d)),new V(w,d)}for(w=_;p.l(d)>=0;){for(f=Math.max(1,Math.floor(p.m()/d.m())),y=Math.ceil(Math.log(f)/Math.LN2),y=y<=48?1:Math.pow(2,y-48),b=h(f),T=b.j(d);D(T)||T.l(p)>0;)f-=y,b=h(f),T=b.j(d);S(b)&&(b=E),w=w.add(b),p=U(p,T)}return new V(w,p)}n.B=function(p){return C(this,p).h},n.and=function(p){let d=Math.max(this.g.length,p.g.length),f=[];for(let y=0;y<d;y++)f[y]=this.i(y)&p.i(y);return new a(f,this.h&p.h)},n.or=function(p){let d=Math.max(this.g.length,p.g.length),f=[];for(let y=0;y<d;y++)f[y]=this.i(y)|p.i(y);return new a(f,this.h|p.h)},n.xor=function(p){let d=Math.max(this.g.length,p.g.length),f=[];for(let y=0;y<d;y++)f[y]=this.i(y)^p.i(y);return new a(f,this.h^p.h)};function x(p){let d=p.g.length+1,f=[];for(let y=0;y<d;y++)f[y]=p.i(y)<<1|p.i(y-1)>>>31;return new a(f,p.h)}function I(p,d){let f=d>>5;d%=32;let y=p.g.length-f,w=[];for(let b=0;b<y;b++)w[b]=d>0?p.i(b+f)>>>d|p.i(b+f+1)<<32-d:p.i(b+f);return new a(w,p.h)}r.prototype.digest=r.prototype.A,r.prototype.reset=r.prototype.u,r.prototype.update=r.prototype.v,fu=Cp.Md5=r,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.B,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=h,a.fromString=g,Xt=Cp.Integer=a}).apply(typeof kp<"u"?kp:typeof self<"u"?self:typeof window<"u"?window:{});var Co=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},Zt={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var pu,ov,Or,mu,ns,Do,gu,_u,yu;(function(){var n,e=Object.defineProperty;function t(o){o=[typeof globalThis=="object"&&globalThis,o,typeof window=="object"&&window,typeof self=="object"&&self,typeof Co=="object"&&Co];for(var l=0;l<o.length;++l){var m=o[l];if(m&&m.Math==Math)return m}throw Error("Cannot find global object")}var r=t(this);function i(o,l){if(l)e:{var m=r;o=o.split(".");for(var v=0;v<o.length-1;v++){var k=o[v];if(!(k in m))break e;m=m[k]}o=o[o.length-1],v=m[o],l=l(v),l!=v&&l!=null&&e(m,o,{configurable:!0,writable:!0,value:l})}}i("Symbol.dispose",function(o){return o||Symbol("Symbol.dispose")}),i("Array.prototype.values",function(o){return o||function(){return this[Symbol.iterator]()}}),i("Object.entries",function(o){return o||function(l){var m=[],v;for(v in l)Object.prototype.hasOwnProperty.call(l,v)&&m.push([v,l[v]]);return m}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var s=s||{},a=this||self;function c(o){var l=typeof o;return l=="object"&&o!=null||l=="function"}function u(o,l,m){return o.call.apply(o.bind,arguments)}function h(o,l,m){return h=u,h.apply(null,arguments)}function g(o,l){var m=Array.prototype.slice.call(arguments,1);return function(){var v=m.slice();return v.push.apply(v,arguments),o.apply(this,v)}}function _(o,l){function m(){}m.prototype=l.prototype,o.Z=l.prototype,o.prototype=new m,o.prototype.constructor=o,o.Ob=function(v,k,M){for(var W=Array(arguments.length-2),me=2;me<arguments.length;me++)W[me-2]=arguments[me];return l.prototype[k].apply(v,W)}}var E=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?o=>o&&AsyncContext.Snapshot.wrap(o):o=>o;function A(o){let l=o.length;if(l>0){let m=Array(l);for(let v=0;v<l;v++)m[v]=o[v];return m}return[]}function S(o,l){for(let v=1;v<arguments.length;v++){let k=arguments[v];var m=typeof k;if(m=m!="object"?m:k?Array.isArray(k)?"array":m:"null",m=="array"||m=="object"&&typeof k.length=="number"){m=o.length||0;let M=k.length||0;o.length=m+M;for(let W=0;W<M;W++)o[m+W]=k[W]}else o.push(k)}}class D{constructor(l,m){this.i=l,this.j=m,this.h=0,this.g=null}get(){let l;return this.h>0?(this.h--,l=this.g,this.g=l.next,l.next=null):l=this.i(),l}}function P(o){a.setTimeout(()=>{throw o},0)}function U(){var o=p;let l=null;return o.g&&(l=o.g,o.g=o.g.next,o.g||(o.h=null),l.next=null),l}class R{constructor(){this.h=this.g=null}add(l,m){let v=V.get();v.set(l,m),this.h?this.h.next=v:this.g=v,this.h=v}}var V=new D(()=>new C,o=>o.reset());class C{constructor(){this.next=this.g=this.h=null}set(l,m){this.h=l,this.g=m,this.next=null}reset(){this.next=this.g=this.h=null}}let x,I=!1,p=new R,d=()=>{let o=Promise.resolve(void 0);x=()=>{o.then(f)}};function f(){for(var o;o=U();){try{o.h.call(o.g)}catch(m){P(m)}var l=V;l.j(o),l.h<100&&(l.h++,o.next=l.g,l.g=o)}I=!1}function y(){this.u=this.u,this.C=this.C}y.prototype.u=!1,y.prototype.dispose=function(){this.u||(this.u=!0,this.N())},y.prototype[Symbol.dispose]=function(){this.dispose()},y.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function w(o,l){this.type=o,this.g=this.target=l,this.defaultPrevented=!1}w.prototype.h=function(){this.defaultPrevented=!0};var b=(function(){if(!a.addEventListener||!Object.defineProperty)return!1;var o=!1,l=Object.defineProperty({},"passive",{get:function(){o=!0}});try{let m=()=>{};a.addEventListener("test",m,l),a.removeEventListener("test",m,l)}catch{}return o})();function T(o){return/^[\s\xa0]*$/.test(o)}function $(o,l){w.call(this,o?o.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,o&&this.init(o,l)}_($,w),$.prototype.init=function(o,l){let m=this.type=o.type,v=o.changedTouches&&o.changedTouches.length?o.changedTouches[0]:null;this.target=o.target||o.srcElement,this.g=l,l=o.relatedTarget,l||(m=="mouseover"?l=o.fromElement:m=="mouseout"&&(l=o.toElement)),this.relatedTarget=l,v?(this.clientX=v.clientX!==void 0?v.clientX:v.pageX,this.clientY=v.clientY!==void 0?v.clientY:v.pageY,this.screenX=v.screenX||0,this.screenY=v.screenY||0):(this.clientX=o.clientX!==void 0?o.clientX:o.pageX,this.clientY=o.clientY!==void 0?o.clientY:o.pageY,this.screenX=o.screenX||0,this.screenY=o.screenY||0),this.button=o.button,this.key=o.key||"",this.ctrlKey=o.ctrlKey,this.altKey=o.altKey,this.shiftKey=o.shiftKey,this.metaKey=o.metaKey,this.pointerId=o.pointerId||0,this.pointerType=o.pointerType,this.state=o.state,this.i=o,o.defaultPrevented&&$.Z.h.call(this)},$.prototype.h=function(){$.Z.h.call(this);let o=this.i;o.preventDefault?o.preventDefault():o.returnValue=!1};var K="closure_listenable_"+(Math.random()*1e6|0),ae=0;function X(o,l,m,v,k){this.listener=o,this.proxy=null,this.src=l,this.type=m,this.capture=!!v,this.ha=k,this.key=++ae,this.da=this.fa=!1}function Ie(o){o.da=!0,o.listener=null,o.proxy=null,o.src=null,o.ha=null}function re(o,l,m){for(let v in o)l.call(m,o[v],v,o)}function ue(o,l){for(let m in o)l.call(void 0,o[m],m,o)}function Z(o){let l={};for(let m in o)l[m]=o[m];return l}let Me="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function be(o,l){let m,v;for(let k=1;k<arguments.length;k++){v=arguments[k];for(m in v)o[m]=v[m];for(let M=0;M<Me.length;M++)m=Me[M],Object.prototype.hasOwnProperty.call(v,m)&&(o[m]=v[m])}}function Le(o){this.src=o,this.g={},this.h=0}Le.prototype.add=function(o,l,m,v,k){let M=o.toString();o=this.g[M],o||(o=this.g[M]=[],this.h++);let W=O(o,l,v,k);return W>-1?(l=o[W],m||(l.fa=!1)):(l=new X(l,this.src,M,!!v,k),l.fa=m,o.push(l)),l};function B(o,l){let m=l.type;if(m in o.g){var v=o.g[m],k=Array.prototype.indexOf.call(v,l,void 0),M;(M=k>=0)&&Array.prototype.splice.call(v,k,1),M&&(Ie(l),o.g[m].length==0&&(delete o.g[m],o.h--))}}function O(o,l,m,v){for(let k=0;k<o.length;++k){let M=o[k];if(!M.da&&M.listener==l&&M.capture==!!m&&M.ha==v)return k}return-1}var N="closure_lm_"+(Math.random()*1e6|0),F={};function L(o,l,m,v,k){if(v&&v.once)return H(o,l,m,v,k);if(Array.isArray(l)){for(let M=0;M<l.length;M++)L(o,l[M],m,v,k);return null}return m=ht(m),o&&o[K]?o.J(l,m,c(v)?!!v.capture:!!v,k):z(o,l,m,!1,v,k)}function z(o,l,m,v,k,M){if(!l)throw Error("Invalid event type");let W=c(k)?!!k.capture:!!k,me=fe(o);if(me||(o[N]=me=new Le(o)),m=me.add(l,m,v,W,M),m.proxy)return m;if(v=J(),m.proxy=v,v.src=o,v.listener=m,o.addEventListener)b||(k=W),k===void 0&&(k=!1),o.addEventListener(l.toString(),v,k);else if(o.attachEvent)o.attachEvent(ee(l.toString()),v);else if(o.addListener&&o.removeListener)o.addListener(v);else throw Error("addEventListener and attachEvent are unavailable.");return m}function J(){function o(m){return l.call(o.src,o.listener,m)}let l=he;return o}function H(o,l,m,v,k){if(Array.isArray(l)){for(let M=0;M<l.length;M++)H(o,l[M],m,v,k);return null}return m=ht(m),o&&o[K]?o.K(l,m,c(v)?!!v.capture:!!v,k):z(o,l,m,!0,v,k)}function ne(o,l,m,v,k){if(Array.isArray(l))for(var M=0;M<l.length;M++)ne(o,l[M],m,v,k);else v=c(v)?!!v.capture:!!v,m=ht(m),o&&o[K]?(o=o.i,M=String(l).toString(),M in o.g&&(l=o.g[M],m=O(l,m,v,k),m>-1&&(Ie(l[m]),Array.prototype.splice.call(l,m,1),l.length==0&&(delete o.g[M],o.h--)))):o&&(o=fe(o))&&(l=o.g[l.toString()],o=-1,l&&(o=O(l,m,v,k)),(m=o>-1?l[o]:null)&&te(m))}function te(o){if(typeof o!="number"&&o&&!o.da){var l=o.src;if(l&&l[K])B(l.i,o);else{var m=o.type,v=o.proxy;l.removeEventListener?l.removeEventListener(m,v,o.capture):l.detachEvent?l.detachEvent(ee(m),v):l.addListener&&l.removeListener&&l.removeListener(v),(m=fe(l))?(B(m,o),m.h==0&&(m.src=null,l[N]=null)):Ie(o)}}}function ee(o){return o in F?F[o]:F[o]="on"+o}function he(o,l){if(o.da)o=!0;else{l=new $(l,this);let m=o.listener,v=o.ha||o.src;o.fa&&te(o),o=m.call(v,l)}return o}function fe(o){return o=o[N],o instanceof Le?o:null}var Ce="__closure_events_fn_"+(Math.random()*1e9>>>0);function ht(o){return typeof o=="function"?o:(o[Ce]||(o[Ce]=function(l){return o.handleEvent(l)}),o[Ce])}function Ae(){y.call(this),this.i=new Le(this),this.M=this,this.G=null}_(Ae,y),Ae.prototype[K]=!0,Ae.prototype.removeEventListener=function(o,l,m,v){ne(this,o,l,m,v)};function xe(o,l){var m,v=o.G;if(v)for(m=[];v;v=v.G)m.push(v);if(o=o.M,v=l.type||l,typeof l=="string")l=new w(l,o);else if(l instanceof w)l.target=l.target||o;else{var k=l;l=new w(v,o),be(l,k)}k=!0;let M,W;if(m)for(W=m.length-1;W>=0;W--)M=l.g=m[W],k=De(M,v,!0,l)&&k;if(M=l.g=o,k=De(M,v,!0,l)&&k,k=De(M,v,!1,l)&&k,m)for(W=0;W<m.length;W++)M=l.g=m[W],k=De(M,v,!1,l)&&k}Ae.prototype.N=function(){if(Ae.Z.N.call(this),this.i){var o=this.i;for(let l in o.g){let m=o.g[l];for(let v=0;v<m.length;v++)Ie(m[v]);delete o.g[l],o.h--}}this.G=null},Ae.prototype.J=function(o,l,m,v){return this.i.add(String(o),l,!1,m,v)},Ae.prototype.K=function(o,l,m,v){return this.i.add(String(o),l,!0,m,v)};function De(o,l,m,v){if(l=o.i.g[String(l)],!l)return!0;l=l.concat();let k=!0;for(let M=0;M<l.length;++M){let W=l[M];if(W&&!W.da&&W.capture==m){let me=W.listener,Qe=W.ha||W.src;W.fa&&B(o.i,W),k=me.call(Qe,v)!==!1&&k}}return k&&!v.defaultPrevented}function bt(o,l){if(typeof o!="function")if(o&&typeof o.handleEvent=="function")o=h(o.handleEvent,o);else throw Error("Invalid listener argument");return Number(l)>2147483647?-1:a.setTimeout(o,l||0)}function je(o){o.g=bt(()=>{o.g=null,o.i&&(o.i=!1,je(o))},o.l);let l=o.h;o.h=null,o.m.apply(null,l)}class nt extends y{constructor(l,m){super(),this.m=l,this.l=m,this.h=null,this.i=!1,this.g=null}j(l){this.h=arguments,this.g?this.i=!0:je(this)}N(){super.N(),this.g&&(a.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function at(o){y.call(this),this.h=o,this.g={}}_(at,y);var Er=[];function _i(o){re(o.g,function(l,m){this.g.hasOwnProperty(m)&&te(l)},o),o.g={}}at.prototype.N=function(){at.Z.N.call(this),_i(this)},at.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var Lt=a.JSON.stringify,At=a.JSON.parse,Bn=class{stringify(o){return a.JSON.stringify(o,void 0)}parse(o){return a.JSON.parse(o,void 0)}};function yi(){}function wd(){}var wi={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function Ja(){w.call(this,"d")}_(Ja,w);function Ya(){w.call(this,"c")}_(Ya,w);var qn={},Id=null;function Fs(){return Id=Id||new Ae}qn.Ia="serverreachability";function vd(o){w.call(this,qn.Ia,o)}_(vd,w);function Ii(o){let l=Fs();xe(l,new vd(l))}qn.STAT_EVENT="statevent";function Ed(o,l){w.call(this,qn.STAT_EVENT,o),this.stat=l}_(Ed,w);function ct(o){let l=Fs();xe(l,new Ed(l,o))}qn.Ja="timingevent";function Td(o,l){w.call(this,qn.Ja,o),this.size=l}_(Td,w);function vi(o,l){if(typeof o!="function")throw Error("Fn must not be null and must be a function");return a.setTimeout(function(){o()},l)}function Ei(){this.g=!0}Ei.prototype.ua=function(){this.g=!1};function ey(o,l,m,v,k,M){o.info(function(){if(o.g)if(M){var W="",me=M.split("&");for(let ke=0;ke<me.length;ke++){var Qe=me[ke].split("=");if(Qe.length>1){let Xe=Qe[0];Qe=Qe[1];let Ut=Xe.split("_");W=Ut.length>=2&&Ut[1]=="type"?W+(Xe+"="+Qe+"&"):W+(Xe+"=redacted&")}}}else W=null;else W=M;return"XMLHTTP REQ ("+v+") [attempt "+k+"]: "+l+`
`+m+`
`+W})}function ty(o,l,m,v,k,M,W){o.info(function(){return"XMLHTTP RESP ("+v+") [ attempt "+k+"]: "+l+`
`+m+`
`+M+" "+W})}function Tr(o,l,m,v){o.info(function(){return"XMLHTTP TEXT ("+l+"): "+ry(o,m)+(v?" "+v:"")})}function ny(o,l){o.info(function(){return"TIMEOUT: "+l})}Ei.prototype.info=function(){};function ry(o,l){if(!o.g)return l;if(!l)return null;try{let M=JSON.parse(l);if(M){for(o=0;o<M.length;o++)if(Array.isArray(M[o])){var m=M[o];if(!(m.length<2)){var v=m[1];if(Array.isArray(v)&&!(v.length<1)){var k=v[0];if(k!="noop"&&k!="stop"&&k!="close")for(let W=1;W<v.length;W++)v[W]=""}}}}return Lt(M)}catch{return l}}var Us={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},bd={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},Ad;function Xa(){}_(Xa,yi),Xa.prototype.g=function(){return new XMLHttpRequest},Ad=new Xa;function Ti(o){return encodeURIComponent(String(o))}function iy(o){var l=1;o=o.split(":");let m=[];for(;l>0&&o.length;)m.push(o.shift()),l--;return o.length&&m.push(o.join(":")),m}function dn(o,l,m,v){this.j=o,this.i=l,this.l=m,this.S=v||1,this.V=new at(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new Sd}function Sd(){this.i=null,this.g="",this.h=!1}var Rd={},Za={};function ec(o,l,m){o.M=1,o.A=qs(Ft(l)),o.u=m,o.R=!0,Pd(o,null)}function Pd(o,l){o.F=Date.now(),Bs(o),o.B=Ft(o.A);var m=o.B,v=o.S;Array.isArray(v)||(v=[String(v)]),qd(m.i,"t",v),o.C=0,m=o.j.L,o.h=new Sd,o.g=of(o.j,m?l:null,!o.u),o.P>0&&(o.O=new nt(h(o.Y,o,o.g),o.P)),l=o.V,m=o.g,v=o.ba;var k="readystatechange";Array.isArray(k)||(k&&(Er[0]=k.toString()),k=Er);for(let M=0;M<k.length;M++){let W=L(m,k[M],v||l.handleEvent,!1,l.h||l);if(!W)break;l.g[W.key]=W}l=o.J?Z(o.J):{},o.u?(o.v||(o.v="POST"),l["Content-Type"]="application/x-www-form-urlencoded",o.g.ea(o.B,o.v,o.u,l)):(o.v="GET",o.g.ea(o.B,o.v,null,l)),Ii(),ey(o.i,o.v,o.B,o.l,o.S,o.u)}dn.prototype.ba=function(o){o=o.target;let l=this.O;l&&mn(o)==3?l.j():this.Y(o)},dn.prototype.Y=function(o){try{if(o==this.g)e:{let me=mn(this.g),Qe=this.g.ya(),ke=this.g.ca();if(!(me<3)&&(me!=3||this.g&&(this.h.h||this.g.la()||Hd(this.g)))){this.K||me!=4||Qe==7||(Qe==8||ke<=0?Ii(3):Ii(2)),tc(this);var l=this.g.ca();this.X=l;var m=sy(this);if(this.o=l==200,ty(this.i,this.v,this.B,this.l,this.S,me,l),this.o){if(this.U&&!this.L){t:{if(this.g){var v,k=this.g;if((v=k.g?k.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!T(v)){var M=v;break t}}M=null}if(o=M)Tr(this.i,this.l,o,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,nc(this,o);else{this.o=!1,this.m=3,ct(12),jn(this),bi(this);break e}}if(this.R){o=!0;let Xe;for(;!this.K&&this.C<m.length;)if(Xe=oy(this,m),Xe==Za){me==4&&(this.m=4,ct(14),o=!1),Tr(this.i,this.l,null,"[Incomplete Response]");break}else if(Xe==Rd){this.m=4,ct(15),Tr(this.i,this.l,m,"[Invalid Chunk]"),o=!1;break}else Tr(this.i,this.l,Xe,null),nc(this,Xe);if(kd(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),me!=4||m.length!=0||this.h.h||(this.m=1,ct(16),o=!1),this.o=this.o&&o,!o)Tr(this.i,this.l,m,"[Invalid Chunked Response]"),jn(this),bi(this);else if(m.length>0&&!this.W){this.W=!0;var W=this.j;W.g==this&&W.aa&&!W.P&&(W.j.info("Great, no buffering proxy detected. Bytes received: "+m.length),uc(W),W.P=!0,ct(11))}}else Tr(this.i,this.l,m,null),nc(this,m);me==4&&jn(this),this.o&&!this.K&&(me==4?tf(this.j,this):(this.o=!1,Bs(this)))}else Iy(this.g),l==400&&m.indexOf("Unknown SID")>0?(this.m=3,ct(12)):(this.m=0,ct(13)),jn(this),bi(this)}}}catch{}finally{}};function sy(o){if(!kd(o))return o.g.la();let l=Hd(o.g);if(l==="")return"";let m="",v=l.length,k=mn(o.g)==4;if(!o.h.i){if(typeof TextDecoder>"u")return jn(o),bi(o),"";o.h.i=new a.TextDecoder}for(let M=0;M<v;M++)o.h.h=!0,m+=o.h.i.decode(l[M],{stream:!(k&&M==v-1)});return l.length=0,o.h.g+=m,o.C=0,o.h.g}function kd(o){return o.g?o.v=="GET"&&o.M!=2&&o.j.Aa:!1}function oy(o,l){var m=o.C,v=l.indexOf(`
`,m);return v==-1?Za:(m=Number(l.substring(m,v)),isNaN(m)?Rd:(v+=1,v+m>l.length?Za:(l=l.slice(v,v+m),o.C=v+m,l)))}dn.prototype.cancel=function(){this.K=!0,jn(this)};function Bs(o){o.T=Date.now()+o.H,Cd(o,o.H)}function Cd(o,l){if(o.D!=null)throw Error("WatchDog timer not null");o.D=vi(h(o.aa,o),l)}function tc(o){o.D&&(a.clearTimeout(o.D),o.D=null)}dn.prototype.aa=function(){this.D=null;let o=Date.now();o-this.T>=0?(ny(this.i,this.B),this.M!=2&&(Ii(),ct(17)),jn(this),this.m=2,bi(this)):Cd(this,this.T-o)};function bi(o){o.j.I==0||o.K||tf(o.j,o)}function jn(o){tc(o);var l=o.O;l&&typeof l.dispose=="function"&&l.dispose(),o.O=null,_i(o.V),o.g&&(l=o.g,o.g=null,l.abort(),l.dispose())}function nc(o,l){try{var m=o.j;if(m.I!=0&&(m.g==o||rc(m.h,o))){if(!o.L&&rc(m.h,o)&&m.I==3){try{var v=m.Ba.g.parse(l)}catch{v=null}if(Array.isArray(v)&&v.length==3){var k=v;if(k[0]==0){e:if(!m.v){if(m.g)if(m.g.F+3e3<o.F)Ws(m),$s(m);else break e;cc(m),ct(18)}}else m.xa=k[1],0<m.xa-m.K&&k[2]<37500&&m.F&&m.A==0&&!m.C&&(m.C=vi(h(m.Va,m),6e3));xd(m.h)<=1&&m.ta&&(m.ta=void 0)}else Gn(m,11)}else if((o.L||m.g==o)&&Ws(m),!T(l))for(k=m.Ba.g.parse(l),l=0;l<k.length;l++){let ke=k[l],Xe=ke[0];if(!(Xe<=m.K))if(m.K=Xe,ke=ke[1],m.I==2)if(ke[0]=="c"){m.M=ke[1],m.ba=ke[2];let Ut=ke[3];Ut!=null&&(m.ka=Ut,m.j.info("VER="+m.ka));let $n=ke[4];$n!=null&&(m.za=$n,m.j.info("SVER="+m.za));let gn=ke[5];gn!=null&&typeof gn=="number"&&gn>0&&(v=1.5*gn,m.O=v,m.j.info("backChannelRequestTimeoutMs_="+v)),v=m;let _n=o.g;if(_n){let Qs=_n.g?_n.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Qs){var M=v.h;M.g||Qs.indexOf("spdy")==-1&&Qs.indexOf("quic")==-1&&Qs.indexOf("h2")==-1||(M.j=M.l,M.g=new Set,M.h&&(ic(M,M.h),M.h=null))}if(v.G){let lc=_n.g?_n.g.getResponseHeader("X-HTTP-Session-Id"):null;lc&&(v.wa=lc,Oe(v.J,v.G,lc))}}m.I=3,m.l&&m.l.ra(),m.aa&&(m.T=Date.now()-o.F,m.j.info("Handshake RTT: "+m.T+"ms")),v=m;var W=o;if(v.na=sf(v,v.L?v.ba:null,v.W),W.L){Od(v.h,W);var me=W,Qe=v.O;Qe&&(me.H=Qe),me.D&&(tc(me),Bs(me)),v.g=W}else Zd(v);m.i.length>0&&Ks(m)}else ke[0]!="stop"&&ke[0]!="close"||Gn(m,7);else m.I==3&&(ke[0]=="stop"||ke[0]=="close"?ke[0]=="stop"?Gn(m,7):ac(m):ke[0]!="noop"&&m.l&&m.l.qa(ke),m.A=0)}}Ii(4)}catch{}}var ay=class{constructor(o,l){this.g=o,this.map=l}};function Dd(o){this.l=o||10,a.PerformanceNavigationTiming?(o=a.performance.getEntriesByType("navigation"),o=o.length>0&&(o[0].nextHopProtocol=="hq"||o[0].nextHopProtocol=="h2")):o=!!(a.chrome&&a.chrome.loadTimes&&a.chrome.loadTimes()&&a.chrome.loadTimes().wasFetchedViaSpdy),this.j=o?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function Nd(o){return o.h?!0:o.g?o.g.size>=o.j:!1}function xd(o){return o.h?1:o.g?o.g.size:0}function rc(o,l){return o.h?o.h==l:o.g?o.g.has(l):!1}function ic(o,l){o.g?o.g.add(l):o.h=l}function Od(o,l){o.h&&o.h==l?o.h=null:o.g&&o.g.has(l)&&o.g.delete(l)}Dd.prototype.cancel=function(){if(this.i=Vd(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let o of this.g.values())o.cancel();this.g.clear()}};function Vd(o){if(o.h!=null)return o.i.concat(o.h.G);if(o.g!=null&&o.g.size!==0){let l=o.i;for(let m of o.g.values())l=l.concat(m.G);return l}return A(o.i)}var Md=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function cy(o,l){if(o){o=o.split("&");for(let m=0;m<o.length;m++){let v=o[m].indexOf("="),k,M=null;v>=0?(k=o[m].substring(0,v),M=o[m].substring(v+1)):k=o[m],l(k,M?decodeURIComponent(M.replace(/\+/g," ")):"")}}}function fn(o){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let l;o instanceof fn?(this.l=o.l,Ai(this,o.j),this.o=o.o,this.g=o.g,Si(this,o.u),this.h=o.h,sc(this,jd(o.i)),this.m=o.m):o&&(l=String(o).match(Md))?(this.l=!1,Ai(this,l[1]||"",!0),this.o=Ri(l[2]||""),this.g=Ri(l[3]||"",!0),Si(this,l[4]),this.h=Ri(l[5]||"",!0),sc(this,l[6]||"",!0),this.m=Ri(l[7]||"")):(this.l=!1,this.i=new ki(null,this.l))}fn.prototype.toString=function(){let o=[];var l=this.j;l&&o.push(Pi(l,Ld,!0),":");var m=this.g;return(m||l=="file")&&(o.push("//"),(l=this.o)&&o.push(Pi(l,Ld,!0),"@"),o.push(Ti(m).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),m=this.u,m!=null&&o.push(":",String(m))),(m=this.h)&&(this.g&&m.charAt(0)!="/"&&o.push("/"),o.push(Pi(m,m.charAt(0)=="/"?hy:ly,!0))),(m=this.i.toString())&&o.push("?",m),(m=this.m)&&o.push("#",Pi(m,fy)),o.join("")},fn.prototype.resolve=function(o){let l=Ft(this),m=!!o.j;m?Ai(l,o.j):m=!!o.o,m?l.o=o.o:m=!!o.g,m?l.g=o.g:m=o.u!=null;var v=o.h;if(m)Si(l,o.u);else if(m=!!o.h){if(v.charAt(0)!="/")if(this.g&&!this.h)v="/"+v;else{var k=l.h.lastIndexOf("/");k!=-1&&(v=l.h.slice(0,k+1)+v)}if(k=v,k==".."||k==".")v="";else if(k.indexOf("./")!=-1||k.indexOf("/.")!=-1){v=k.lastIndexOf("/",0)==0,k=k.split("/");let M=[];for(let W=0;W<k.length;){let me=k[W++];me=="."?v&&W==k.length&&M.push(""):me==".."?((M.length>1||M.length==1&&M[0]!="")&&M.pop(),v&&W==k.length&&M.push("")):(M.push(me),v=!0)}v=M.join("/")}else v=k}return m?l.h=v:m=o.i.toString()!=="",m?sc(l,jd(o.i)):m=!!o.m,m&&(l.m=o.m),l};function Ft(o){return new fn(o)}function Ai(o,l,m){o.j=m?Ri(l,!0):l,o.j&&(o.j=o.j.replace(/:$/,""))}function Si(o,l){if(l){if(l=Number(l),isNaN(l)||l<0)throw Error("Bad port number "+l);o.u=l}else o.u=null}function sc(o,l,m){l instanceof ki?(o.i=l,py(o.i,o.l)):(m||(l=Pi(l,dy)),o.i=new ki(l,o.l))}function Oe(o,l,m){o.i.set(l,m)}function qs(o){return Oe(o,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),o}function Ri(o,l){return o?l?decodeURI(o.replace(/%25/g,"%2525")):decodeURIComponent(o):""}function Pi(o,l,m){return typeof o=="string"?(o=encodeURI(o).replace(l,uy),m&&(o=o.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),o):null}function uy(o){return o=o.charCodeAt(0),"%"+(o>>4&15).toString(16)+(o&15).toString(16)}var Ld=/[#\/\?@]/g,ly=/[#\?:]/g,hy=/[#\?]/g,dy=/[#\?@]/g,fy=/#/g;function ki(o,l){this.h=this.g=null,this.i=o||null,this.j=!!l}function zn(o){o.g||(o.g=new Map,o.h=0,o.i&&cy(o.i,function(l,m){o.add(decodeURIComponent(l.replace(/\+/g," ")),m)}))}n=ki.prototype,n.add=function(o,l){zn(this),this.i=null,o=br(this,o);let m=this.g.get(o);return m||this.g.set(o,m=[]),m.push(l),this.h+=1,this};function Fd(o,l){zn(o),l=br(o,l),o.g.has(l)&&(o.i=null,o.h-=o.g.get(l).length,o.g.delete(l))}function Ud(o,l){return zn(o),l=br(o,l),o.g.has(l)}n.forEach=function(o,l){zn(this),this.g.forEach(function(m,v){m.forEach(function(k){o.call(l,k,v,this)},this)},this)};function Bd(o,l){zn(o);let m=[];if(typeof l=="string")Ud(o,l)&&(m=m.concat(o.g.get(br(o,l))));else for(o=Array.from(o.g.values()),l=0;l<o.length;l++)m=m.concat(o[l]);return m}n.set=function(o,l){return zn(this),this.i=null,o=br(this,o),Ud(this,o)&&(this.h-=this.g.get(o).length),this.g.set(o,[l]),this.h+=1,this},n.get=function(o,l){return o?(o=Bd(this,o),o.length>0?String(o[0]):l):l};function qd(o,l,m){Fd(o,l),m.length>0&&(o.i=null,o.g.set(br(o,l),A(m)),o.h+=m.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";let o=[],l=Array.from(this.g.keys());for(let v=0;v<l.length;v++){var m=l[v];let k=Ti(m);m=Bd(this,m);for(let M=0;M<m.length;M++){let W=k;m[M]!==""&&(W+="="+Ti(m[M])),o.push(W)}}return this.i=o.join("&")};function jd(o){let l=new ki;return l.i=o.i,o.g&&(l.g=new Map(o.g),l.h=o.h),l}function br(o,l){return l=String(l),o.j&&(l=l.toLowerCase()),l}function py(o,l){l&&!o.j&&(zn(o),o.i=null,o.g.forEach(function(m,v){let k=v.toLowerCase();v!=k&&(Fd(this,v),qd(this,k,m))},o)),o.j=l}function my(o,l){let m=new Ei;if(a.Image){let v=new Image;v.onload=g(pn,m,"TestLoadImage: loaded",!0,l,v),v.onerror=g(pn,m,"TestLoadImage: error",!1,l,v),v.onabort=g(pn,m,"TestLoadImage: abort",!1,l,v),v.ontimeout=g(pn,m,"TestLoadImage: timeout",!1,l,v),a.setTimeout(function(){v.ontimeout&&v.ontimeout()},1e4),v.src=o}else l(!1)}function gy(o,l){let m=new Ei,v=new AbortController,k=setTimeout(()=>{v.abort(),pn(m,"TestPingServer: timeout",!1,l)},1e4);fetch(o,{signal:v.signal}).then(M=>{clearTimeout(k),M.ok?pn(m,"TestPingServer: ok",!0,l):pn(m,"TestPingServer: server error",!1,l)}).catch(()=>{clearTimeout(k),pn(m,"TestPingServer: error",!1,l)})}function pn(o,l,m,v,k){try{k&&(k.onload=null,k.onerror=null,k.onabort=null,k.ontimeout=null),v(m)}catch{}}function _y(){this.g=new Bn}function js(o){this.i=o.Sb||null,this.h=o.ab||!1}_(js,yi),js.prototype.g=function(){return new zs(this.i,this.h)};function zs(o,l){Ae.call(this),this.H=o,this.o=l,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}_(zs,Ae),n=zs.prototype,n.open=function(o,l){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=o,this.D=l,this.readyState=1,Di(this)},n.send=function(o){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;let l={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};o&&(l.body=o),(this.H||a).fetch(new Request(this.D,l)).then(this.Pa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,Ci(this)),this.readyState=0},n.Pa=function(o){if(this.g&&(this.l=o,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=o.headers,this.readyState=2,Di(this)),this.g&&(this.readyState=3,Di(this),this.g)))if(this.responseType==="arraybuffer")o.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof a.ReadableStream<"u"&&"body"in o){if(this.j=o.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;zd(this)}else o.text().then(this.Oa.bind(this),this.ga.bind(this))};function zd(o){o.j.read().then(o.Ma.bind(o)).catch(o.ga.bind(o))}n.Ma=function(o){if(this.g){if(this.o&&o.value)this.response.push(o.value);else if(!this.o){var l=o.value?o.value:new Uint8Array(0);(l=this.B.decode(l,{stream:!o.done}))&&(this.response=this.responseText+=l)}o.done?Ci(this):Di(this),this.readyState==3&&zd(this)}},n.Oa=function(o){this.g&&(this.response=this.responseText=o,Ci(this))},n.Na=function(o){this.g&&(this.response=o,Ci(this))},n.ga=function(){this.g&&Ci(this)};function Ci(o){o.readyState=4,o.l=null,o.j=null,o.B=null,Di(o)}n.setRequestHeader=function(o,l){this.A.append(o,l)},n.getResponseHeader=function(o){return this.h&&this.h.get(o.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";let o=[],l=this.h.entries();for(var m=l.next();!m.done;)m=m.value,o.push(m[0]+": "+m[1]),m=l.next();return o.join(`\r
`)};function Di(o){o.onreadystatechange&&o.onreadystatechange.call(o)}Object.defineProperty(zs.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(o){this.m=o?"include":"same-origin"}});function Gd(o){let l="";return re(o,function(m,v){l+=v,l+=":",l+=m,l+=`\r
`}),l}function oc(o,l,m){e:{for(v in m){var v=!1;break e}v=!0}v||(m=Gd(m),typeof o=="string"?m!=null&&Ti(m):Oe(o,l,m))}function Be(o){Ae.call(this),this.headers=new Map,this.L=o||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}_(Be,Ae);var yy=/^https?$/i,wy=["POST","PUT"];n=Be.prototype,n.Fa=function(o){this.H=o},n.ea=function(o,l,m,v){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+o);l=l?l.toUpperCase():"GET",this.D=o,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():Ad.g(),this.g.onreadystatechange=E(h(this.Ca,this));try{this.B=!0,this.g.open(l,String(o),!0),this.B=!1}catch(M){$d(this,M);return}if(o=m||"",m=new Map(this.headers),v)if(Object.getPrototypeOf(v)===Object.prototype)for(var k in v)m.set(k,v[k]);else if(typeof v.keys=="function"&&typeof v.get=="function")for(let M of v.keys())m.set(M,v.get(M));else throw Error("Unknown input type for opt_headers: "+String(v));v=Array.from(m.keys()).find(M=>M.toLowerCase()=="content-type"),k=a.FormData&&o instanceof a.FormData,!(Array.prototype.indexOf.call(wy,l,void 0)>=0)||v||k||m.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[M,W]of m)this.g.setRequestHeader(M,W);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(o),this.v=!1}catch(M){$d(this,M)}};function $d(o,l){o.h=!1,o.g&&(o.j=!0,o.g.abort(),o.j=!1),o.l=l,o.o=5,Kd(o),Gs(o)}function Kd(o){o.A||(o.A=!0,xe(o,"complete"),xe(o,"error"))}n.abort=function(o){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=o||7,xe(this,"complete"),xe(this,"abort"),Gs(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Gs(this,!0)),Be.Z.N.call(this)},n.Ca=function(){this.u||(this.B||this.v||this.j?Wd(this):this.Xa())},n.Xa=function(){Wd(this)};function Wd(o){if(o.h&&typeof s<"u"){if(o.v&&mn(o)==4)setTimeout(o.Ca.bind(o),0);else if(xe(o,"readystatechange"),mn(o)==4){o.h=!1;try{let M=o.ca();e:switch(M){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var l=!0;break e;default:l=!1}var m;if(!(m=l)){var v;if(v=M===0){let W=String(o.D).match(Md)[1]||null;!W&&a.self&&a.self.location&&(W=a.self.location.protocol.slice(0,-1)),v=!yy.test(W?W.toLowerCase():"")}m=v}if(m)xe(o,"complete"),xe(o,"success");else{o.o=6;try{var k=mn(o)>2?o.g.statusText:""}catch{k=""}o.l=k+" ["+o.ca()+"]",Kd(o)}}finally{Gs(o)}}}}function Gs(o,l){if(o.g){o.m&&(clearTimeout(o.m),o.m=null);let m=o.g;o.g=null,l||xe(o,"ready");try{m.onreadystatechange=null}catch{}}}n.isActive=function(){return!!this.g};function mn(o){return o.g?o.g.readyState:0}n.ca=function(){try{return mn(this)>2?this.g.status:-1}catch{return-1}},n.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.La=function(o){if(this.g){var l=this.g.responseText;return o&&l.indexOf(o)==0&&(l=l.substring(o.length)),At(l)}};function Hd(o){try{if(!o.g)return null;if("response"in o.g)return o.g.response;switch(o.F){case"":case"text":return o.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in o.g)return o.g.mozResponseArrayBuffer}return null}catch{return null}}function Iy(o){let l={};o=(o.g&&mn(o)>=2&&o.g.getAllResponseHeaders()||"").split(`\r
`);for(let v=0;v<o.length;v++){if(T(o[v]))continue;var m=iy(o[v]);let k=m[0];if(m=m[1],typeof m!="string")continue;m=m.trim();let M=l[k]||[];l[k]=M,M.push(m)}ue(l,function(v){return v.join(", ")})}n.ya=function(){return this.o},n.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function Ni(o,l,m){return m&&m.internalChannelParams&&m.internalChannelParams[o]||l}function Qd(o){this.za=0,this.i=[],this.j=new Ei,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=Ni("failFast",!1,o),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=Ni("baseRetryDelayMs",5e3,o),this.Za=Ni("retryDelaySeedMs",1e4,o),this.Ta=Ni("forwardChannelMaxRetries",2,o),this.va=Ni("forwardChannelRequestTimeoutMs",2e4,o),this.ma=o&&o.xmlHttpFactory||void 0,this.Ua=o&&o.Rb||void 0,this.Aa=o&&o.useFetchStreams||!1,this.O=void 0,this.L=o&&o.supportsCrossDomainXhr||!1,this.M="",this.h=new Dd(o&&o.concurrentRequestLimit),this.Ba=new _y,this.S=o&&o.fastHandshake||!1,this.R=o&&o.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=o&&o.Pb||!1,o&&o.ua&&this.j.ua(),o&&o.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&o&&o.detectBufferingProxy||!1,this.ia=void 0,o&&o.longPollingTimeout&&o.longPollingTimeout>0&&(this.ia=o.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}n=Qd.prototype,n.ka=8,n.I=1,n.connect=function(o,l,m,v){ct(0),this.W=o,this.H=l||{},m&&v!==void 0&&(this.H.OSID=m,this.H.OAID=v),this.F=this.X,this.J=sf(this,null,this.W),Ks(this)};function ac(o){if(Jd(o),o.I==3){var l=o.V++,m=Ft(o.J);if(Oe(m,"SID",o.M),Oe(m,"RID",l),Oe(m,"TYPE","terminate"),xi(o,m),l=new dn(o,o.j,l),l.M=2,l.A=qs(Ft(m)),m=!1,a.navigator&&a.navigator.sendBeacon)try{m=a.navigator.sendBeacon(l.A.toString(),"")}catch{}!m&&a.Image&&(new Image().src=l.A,m=!0),m||(l.g=of(l.j,null),l.g.ea(l.A)),l.F=Date.now(),Bs(l)}rf(o)}function $s(o){o.g&&(uc(o),o.g.cancel(),o.g=null)}function Jd(o){$s(o),o.v&&(a.clearTimeout(o.v),o.v=null),Ws(o),o.h.cancel(),o.m&&(typeof o.m=="number"&&a.clearTimeout(o.m),o.m=null)}function Ks(o){if(!Nd(o.h)&&!o.m){o.m=!0;var l=o.Ea;x||d(),I||(x(),I=!0),p.add(l,o),o.D=0}}function vy(o,l){return xd(o.h)>=o.h.j-(o.m?1:0)?!1:o.m?(o.i=l.G.concat(o.i),!0):o.I==1||o.I==2||o.D>=(o.Sa?0:o.Ta)?!1:(o.m=vi(h(o.Ea,o,l),nf(o,o.D)),o.D++,!0)}n.Ea=function(o){if(this.m)if(this.m=null,this.I==1){if(!o){this.V=Math.floor(Math.random()*1e5),o=this.V++;let k=new dn(this,this.j,o),M=this.o;if(this.U&&(M?(M=Z(M),be(M,this.U)):M=this.U),this.u!==null||this.R||(k.J=M,M=null),this.S)e:{for(var l=0,m=0;m<this.i.length;m++){t:{var v=this.i[m];if("__data__"in v.map&&(v=v.map.__data__,typeof v=="string")){v=v.length;break t}v=void 0}if(v===void 0)break;if(l+=v,l>4096){l=m;break e}if(l===4096||m===this.i.length-1){l=m+1;break e}}l=1e3}else l=1e3;l=Xd(this,k,l),m=Ft(this.J),Oe(m,"RID",o),Oe(m,"CVER",22),this.G&&Oe(m,"X-HTTP-Session-Id",this.G),xi(this,m),M&&(this.R?l="headers="+Ti(Gd(M))+"&"+l:this.u&&oc(m,this.u,M)),ic(this.h,k),this.Ra&&Oe(m,"TYPE","init"),this.S?(Oe(m,"$req",l),Oe(m,"SID","null"),k.U=!0,ec(k,m,null)):ec(k,m,l),this.I=2}}else this.I==3&&(o?Yd(this,o):this.i.length==0||Nd(this.h)||Yd(this))};function Yd(o,l){var m;l?m=l.l:m=o.V++;let v=Ft(o.J);Oe(v,"SID",o.M),Oe(v,"RID",m),Oe(v,"AID",o.K),xi(o,v),o.u&&o.o&&oc(v,o.u,o.o),m=new dn(o,o.j,m,o.D+1),o.u===null&&(m.J=o.o),l&&(o.i=l.G.concat(o.i)),l=Xd(o,m,1e3),m.H=Math.round(o.va*.5)+Math.round(o.va*.5*Math.random()),ic(o.h,m),ec(m,v,l)}function xi(o,l){o.H&&re(o.H,function(m,v){Oe(l,v,m)}),o.l&&re({},function(m,v){Oe(l,v,m)})}function Xd(o,l,m){m=Math.min(o.i.length,m);let v=o.l?h(o.l.Ka,o.l,o):null;e:{var k=o.i;let me=-1;for(;;){let Qe=["count="+m];me==-1?m>0?(me=k[0].g,Qe.push("ofs="+me)):me=0:Qe.push("ofs="+me);let ke=!0;for(let Xe=0;Xe<m;Xe++){var M=k[Xe].g;let Ut=k[Xe].map;if(M-=me,M<0)me=Math.max(0,k[Xe].g-100),ke=!1;else try{M="req"+M+"_"||"";try{var W=Ut instanceof Map?Ut:Object.entries(Ut);for(let[$n,gn]of W){let _n=gn;c(gn)&&(_n=Lt(gn)),Qe.push(M+$n+"="+encodeURIComponent(_n))}}catch($n){throw Qe.push(M+"type="+encodeURIComponent("_badmap")),$n}}catch{v&&v(Ut)}}if(ke){W=Qe.join("&");break e}}W=void 0}return o=o.i.splice(0,m),l.G=o,W}function Zd(o){if(!o.g&&!o.v){o.Y=1;var l=o.Da;x||d(),I||(x(),I=!0),p.add(l,o),o.A=0}}function cc(o){return o.g||o.v||o.A>=3?!1:(o.Y++,o.v=vi(h(o.Da,o),nf(o,o.A)),o.A++,!0)}n.Da=function(){if(this.v=null,ef(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var o=4*this.T;this.j.info("BP detection timer enabled: "+o),this.B=vi(h(this.Wa,this),o)}},n.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,ct(10),$s(this),ef(this))};function uc(o){o.B!=null&&(a.clearTimeout(o.B),o.B=null)}function ef(o){o.g=new dn(o,o.j,"rpc",o.Y),o.u===null&&(o.g.J=o.o),o.g.P=0;var l=Ft(o.na);Oe(l,"RID","rpc"),Oe(l,"SID",o.M),Oe(l,"AID",o.K),Oe(l,"CI",o.F?"0":"1"),!o.F&&o.ia&&Oe(l,"TO",o.ia),Oe(l,"TYPE","xmlhttp"),xi(o,l),o.u&&o.o&&oc(l,o.u,o.o),o.O&&(o.g.H=o.O);var m=o.g;o=o.ba,m.M=1,m.A=qs(Ft(l)),m.u=null,m.R=!0,Pd(m,o)}n.Va=function(){this.C!=null&&(this.C=null,$s(this),cc(this),ct(19))};function Ws(o){o.C!=null&&(a.clearTimeout(o.C),o.C=null)}function tf(o,l){var m=null;if(o.g==l){Ws(o),uc(o),o.g=null;var v=2}else if(rc(o.h,l))m=l.G,Od(o.h,l),v=1;else return;if(o.I!=0){if(l.o)if(v==1){m=l.u?l.u.length:0,l=Date.now()-l.F;var k=o.D;v=Fs(),xe(v,new Td(v,m)),Ks(o)}else Zd(o);else if(k=l.m,k==3||k==0&&l.X>0||!(v==1&&vy(o,l)||v==2&&cc(o)))switch(m&&m.length>0&&(l=o.h,l.i=l.i.concat(m)),k){case 1:Gn(o,5);break;case 4:Gn(o,10);break;case 3:Gn(o,6);break;default:Gn(o,2)}}}function nf(o,l){let m=o.Qa+Math.floor(Math.random()*o.Za);return o.isActive()||(m*=2),m*l}function Gn(o,l){if(o.j.info("Error code "+l),l==2){var m=h(o.bb,o),v=o.Ua;let k=!v;v=new fn(v||"//www.google.com/images/cleardot.gif"),a.location&&a.location.protocol=="http"||Ai(v,"https"),qs(v),k?my(v.toString(),m):gy(v.toString(),m)}else ct(2);o.I=0,o.l&&o.l.pa(l),rf(o),Jd(o)}n.bb=function(o){o?(this.j.info("Successfully pinged google.com"),ct(2)):(this.j.info("Failed to ping google.com"),ct(1))};function rf(o){if(o.I=0,o.ja=[],o.l){let l=Vd(o.h);(l.length!=0||o.i.length!=0)&&(S(o.ja,l),S(o.ja,o.i),o.h.i.length=0,A(o.i),o.i.length=0),o.l.oa()}}function sf(o,l,m){var v=m instanceof fn?Ft(m):new fn(m);if(v.g!="")l&&(v.g=l+"."+v.g),Si(v,v.u);else{var k=a.location;v=k.protocol,l=l?l+"."+k.hostname:k.hostname,k=+k.port;let M=new fn(null);v&&Ai(M,v),l&&(M.g=l),k&&Si(M,k),m&&(M.h=m),v=M}return m=o.G,l=o.wa,m&&l&&Oe(v,m,l),Oe(v,"VER",o.ka),xi(o,v),v}function of(o,l,m){if(l&&!o.L)throw Error("Can't create secondary domain capable XhrIo object.");return l=o.Aa&&!o.ma?new Be(new js({ab:m})):new Be(o.ma),l.Fa(o.L),l}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function af(){}n=af.prototype,n.ra=function(){},n.qa=function(){},n.pa=function(){},n.oa=function(){},n.isActive=function(){return!0},n.Ka=function(){};function Hs(){}Hs.prototype.g=function(o,l){return new dt(o,l)};function dt(o,l){Ae.call(this),this.g=new Qd(l),this.l=o,this.h=l&&l.messageUrlParams||null,o=l&&l.messageHeaders||null,l&&l.clientProtocolHeaderRequired&&(o?o["X-Client-Protocol"]="webchannel":o={"X-Client-Protocol":"webchannel"}),this.g.o=o,o=l&&l.initMessageHeaders||null,l&&l.messageContentType&&(o?o["X-WebChannel-Content-Type"]=l.messageContentType:o={"X-WebChannel-Content-Type":l.messageContentType}),l&&l.sa&&(o?o["X-WebChannel-Client-Profile"]=l.sa:o={"X-WebChannel-Client-Profile":l.sa}),this.g.U=o,(o=l&&l.Qb)&&!T(o)&&(this.g.u=o),this.A=l&&l.supportsCrossDomainXhr||!1,this.v=l&&l.sendRawJson||!1,(l=l&&l.httpSessionIdParam)&&!T(l)&&(this.g.G=l,o=this.h,o!==null&&l in o&&(o=this.h,l in o&&delete o[l])),this.j=new Ar(this)}_(dt,Ae),dt.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},dt.prototype.close=function(){ac(this.g)},dt.prototype.o=function(o){var l=this.g;if(typeof o=="string"){var m={};m.__data__=o,o=m}else this.v&&(m={},m.__data__=Lt(o),o=m);l.i.push(new ay(l.Ya++,o)),l.I==3&&Ks(l)},dt.prototype.N=function(){this.g.l=null,delete this.j,ac(this.g),delete this.g,dt.Z.N.call(this)};function cf(o){Ja.call(this),o.__headers__&&(this.headers=o.__headers__,this.statusCode=o.__status__,delete o.__headers__,delete o.__status__);var l=o.__sm__;if(l){e:{for(let m in l){o=m;break e}o=void 0}(this.i=o)&&(o=this.i,l=l!==null&&o in l?l[o]:void 0),this.data=l}else this.data=o}_(cf,Ja);function uf(){Ya.call(this),this.status=1}_(uf,Ya);function Ar(o){this.g=o}_(Ar,af),Ar.prototype.ra=function(){xe(this.g,"a")},Ar.prototype.qa=function(o){xe(this.g,new cf(o))},Ar.prototype.pa=function(o){xe(this.g,new uf)},Ar.prototype.oa=function(){xe(this.g,"b")},Hs.prototype.createWebChannel=Hs.prototype.g,dt.prototype.send=dt.prototype.o,dt.prototype.open=dt.prototype.m,dt.prototype.close=dt.prototype.close,yu=Zt.createWebChannelTransport=function(){return new Hs},_u=Zt.getStatEventTarget=function(){return Fs()},gu=Zt.Event=qn,Do=Zt.Stat={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},Us.NO_ERROR=0,Us.TIMEOUT=8,Us.HTTP_ERROR=6,ns=Zt.ErrorCode=Us,bd.COMPLETE="complete",mu=Zt.EventType=bd,wd.EventType=wi,wi.OPEN="a",wi.CLOSE="b",wi.ERROR="c",wi.MESSAGE="d",Ae.prototype.listen=Ae.prototype.J,Or=Zt.WebChannel=wd,ov=Zt.FetchXmlHttpFactory=js,Be.prototype.listenOnce=Be.prototype.K,Be.prototype.getLastError=Be.prototype.Ha,Be.prototype.getLastErrorCode=Be.prototype.ya,Be.prototype.getStatus=Be.prototype.ca,Be.prototype.getResponseJson=Be.prototype.La,Be.prototype.getResponseText=Be.prototype.la,Be.prototype.send=Be.prototype.ea,Be.prototype.setWithCredentials=Be.prototype.Fa,pu=Zt.XhrIo=Be}).apply(typeof Co<"u"?Co:typeof self<"u"?self:typeof window<"u"?window:{});var Dp="@firebase/firestore",Np="4.9.2";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var ii="12.3.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var or=new yn("@firebase/firestore");function Vr(){return or.logLevel}function Y(n,...e){if(or.logLevel<=ge.DEBUG){let t=e.map(dh);or.debug(`Firestore (${ii}): ${n}`,...t)}}function tn(n,...e){if(or.logLevel<=ge.ERROR){let t=e.map(dh);or.error(`Firestore (${ii}): ${n}`,...t)}}function qr(n,...e){if(or.logLevel<=ge.WARN){let t=e.map(dh);or.warn(`Firestore (${ii}): ${n}`,...t)}}function dh(n){if(typeof n=="string")return n;try{/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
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
 */function ie(n,e,t){let r="Unexpected state";typeof e=="string"?r=e:t=e,Em(n,r,t)}function Em(n,e,t){let r=`FIRESTORE (${ii}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{r+=" CONTEXT: "+JSON.stringify(t)}catch{r+=" CONTEXT: "+t}throw tn(r),new Error(r)}function ve(n,e,t,r){let i="Unexpected state";typeof t=="string"?i=t:r=t,n||Em(e,i,r)}function ce(n,e){return n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var q={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},Q=class extends ft{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var Fo=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},Tu=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(et.UNAUTHENTICATED)))}shutdown(){}},bu=class{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable((()=>t(this.token.user)))}shutdown(){this.changeListener=null}},Au=class{constructor(e){this.t=e,this.currentUser=et.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){ve(this.o===void 0,42304);let r=this.i,i=u=>this.i!==r?(r=this.i,t(u)):Promise.resolve(),s=new mt;this.o=()=>{this.i++,this.currentUser=this.u(),s.resolve(),s=new mt,e.enqueueRetryable((()=>i(this.currentUser)))};let a=()=>{let u=s;e.enqueueRetryable((async()=>{await u.promise,await i(this.currentUser)}))},c=u=>{Y("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.o&&(this.auth.addAuthTokenListener(this.o),a())};this.t.onInit((u=>c(u))),setTimeout((()=>{if(!this.auth){let u=this.t.getImmediate({optional:!0});u?c(u):(Y("FirebaseAuthCredentialsProvider","Auth not yet detected"),s.resolve(),s=new mt)}}),0),a()}getToken(){let e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then((r=>this.i!==e?(Y("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(ve(typeof r.accessToken=="string",31837,{l:r}),new Fo(r.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){let e=this.auth&&this.auth.getUid();return ve(e===null||typeof e=="string",2055,{h:e}),new et(e)}},Su=class{constructor(e,t,r){this.P=e,this.T=t,this.I=r,this.type="FirstParty",this.user=et.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);let e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}},Ru=class{constructor(e,t,r){this.P=e,this.T=t,this.I=r}getToken(){return Promise.resolve(new Su(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable((()=>t(et.FIRST_PARTY)))}shutdown(){}invalidateToken(){}},Uo=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},Pu=class{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,Rt(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){ve(this.o===void 0,3512);let r=s=>{s.error!=null&&Y("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${s.error.message}`);let a=s.token!==this.m;return this.m=s.token,Y("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(s.token):Promise.resolve()};this.o=s=>{e.enqueueRetryable((()=>r(s)))};let i=s=>{Y("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=s,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit((s=>i(s))),setTimeout((()=>{if(!this.appCheck){let s=this.V.getImmediate({optional:!0});s?i(s):Y("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.p)return Promise.resolve(new Uo(this.p));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((t=>t?(ve(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new Uo(t.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function av(n){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let r=0;r<n;r++)t[r]=Math.floor(256*Math.random());return t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ls=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),r="";for(;r.length<20;){let i=av(40);for(let s=0;s<i.length;++s)r.length<20&&i[s]<t&&(r+=e.charAt(i[s]%62))}return r}};function ye(n,e){return n<e?-1:n>e?1:0}function ku(n,e){let t=Math.min(n.length,e.length);for(let r=0;r<t;r++){let i=n.charAt(r),s=e.charAt(r);if(i!==s)return wu(i)===wu(s)?ye(i,s):wu(i)?1:-1}return ye(n.length,e.length)}var cv=55296,uv=57343;function wu(n){let e=n.charCodeAt(0);return e>=cv&&e<=uv}function jr(n,e,t){return n.length===e.length&&n.every(((r,i)=>t(r,e[i])))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xp="__name__",Bo=class n{constructor(e,t,r){t===void 0?t=0:t>e.length&&ie(637,{offset:t,range:e.length}),r===void 0?r=e.length-t:r>e.length-t&&ie(1746,{length:r,range:e.length-t}),this.segments=e,this.offset=t,this.len=r}get length(){return this.len}isEqual(e){return n.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof n?e.forEach((r=>{t.push(r)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,r=this.limit();t<r;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let r=Math.min(e.length,t.length);for(let i=0;i<r;i++){let s=n.compareSegments(e.get(i),t.get(i));if(s!==0)return s}return ye(e.length,t.length)}static compareSegments(e,t){let r=n.isNumericId(e),i=n.isNumericId(t);return r&&!i?-1:!r&&i?1:r&&i?n.extractNumericId(e).compare(n.extractNumericId(t)):ku(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return Xt.fromString(e.substring(4,e.length-2))}},Ne=class n extends Bo{construct(e,t,r){return new n(e,t,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let r of e){if(r.indexOf("//")>=0)throw new Q(q.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);t.push(...r.split("/").filter((i=>i.length>0)))}return new n(t)}static emptyPath(){return new n([])}},lv=/^[_a-zA-Z][_a-zA-Z0-9]*$/,gt=class n extends Bo{construct(e,t,r){return new n(e,t,r)}static isValidIdentifier(e){return lv.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),n.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===xp}static keyField(){return new n([xp])}static fromServerFormat(e){let t=[],r="",i=0,s=()=>{if(r.length===0)throw new Q(q.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(r),r=""},a=!1;for(;i<e.length;){let c=e[i];if(c==="\\"){if(i+1===e.length)throw new Q(q.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let u=e[i+1];if(u!=="\\"&&u!=="."&&u!=="`")throw new Q(q.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=u,i+=2}else c==="`"?(a=!a,i++):c!=="."||a?(r+=c,i++):(s(),i++)}if(s(),a)throw new Q(q.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new n(t)}static emptyPath(){return new n([])}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */function Tm(n,e,t){if(!t)throw new Q(q.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function hv(n,e,t,r){if(e===!0&&r===!0)throw new Q(q.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function Op(n){if(!se.isDocumentKey(n))throw new Q(q.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function Vp(n){if(se.isDocumentKey(n))throw new Q(q.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function bm(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function wa(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{let e=(function(r){return r.constructor?r.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":ie(12329,{type:typeof n})}function _t(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new Q(q.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=wa(n);throw new Q(q.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}/**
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
 */function He(n,e){let t={typeString:n};return e&&(t.value=e),t}function As(n,e){if(!bm(n))throw new Q(q.INVALID_ARGUMENT,"JSON must be an object");let t;for(let r in e)if(e[r]){let i=e[r].typeString,s="value"in e[r]?{value:e[r].value}:void 0;if(!(r in n)){t=`JSON missing required field: '${r}'`;break}let a=n[r];if(i&&typeof a!==i){t=`JSON field '${r}' must be a ${i}.`;break}if(s!==void 0&&a!==s.value){t=`Expected '${r}' field to equal '${s.value}'`;break}}if(t)throw new Q(q.INVALID_ARGUMENT,t);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Mp=-62135596800,Lp=1e6,Se=class n{static now(){return n.fromMillis(Date.now())}static fromDate(e){return n.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),r=Math.floor((e-1e3*t)*Lp);return new n(t,r)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new Q(q.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new Q(q.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<Mp)throw new Q(q.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new Q(q.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Lp}_compareTo(e){return this.seconds===e.seconds?ye(this.nanoseconds,e.nanoseconds):ye(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:n._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(As(e,n._jsonSchema))return new n(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-Mp;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};Se._jsonSchemaVersion="firestore/timestamp/1.0",Se._jsonSchema={type:He("string",Se._jsonSchemaVersion),seconds:He("number"),nanoseconds:He("number")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var hs=-1,Cu=class{constructor(e,t,r,i){this.indexId=e,this.collectionGroup=t,this.fields=r,this.indexState=i}};Cu.UNKNOWN_ID=-1;function dv(n,e){let t=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,i=le.fromTimestamp(r===1e9?new Se(t+1,0):new Se(t,r));return new ar(i,se.empty(),e)}function fv(n){return new ar(n.readTime,n.key,hs)}var ar=class n{constructor(e,t,r){this.readTime=e,this.documentKey=t,this.largestBatchId=r}static min(){return new n(le.min(),se.empty(),hs)}static max(){return new n(le.max(),se.empty(),hs)}};function pv(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=se.comparator(n.documentKey,e.documentKey),t!==0?t:ye(n.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mv="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",Du=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function si(n){if(n.code!==q.FAILED_PRECONDITION||n.message!==mv)throw n;Y("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */function gv(n){let e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function oi(n){return n.name==="IndexedDbTransactionError"}/**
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
 */var zr=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=r=>this.ae(r),this.ue=r=>t.writeSequenceNumber(r))}ae(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.ue&&this.ue(e),e}};zr.ce=-1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fh=-1;function Ss(n){return n==null}function ds(n){return n===0&&1/n==-1/0}function _v(n){return typeof n=="number"&&Number.isInteger(n)&&!ds(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Am="";function yv(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=Fp(e)),e=wv(n.get(t),e);return Fp(e)}function wv(n,e){let t=e,r=n.length;for(let i=0;i<r;i++){let s=n.charAt(i);switch(s){case"\0":t+="";break;case Am:t+="";break;default:t+=s}}return t}function Fp(n){return n+Am+""}/**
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
 */var Iv="remoteDocuments",Sm="owner";var Rm="mutationQueues";var Pm="mutations";/**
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
 */var km="documentMutations",vv="remoteDocumentsV14";var Cm="remoteDocumentGlobal";var Dm="targets";var Nm="targetDocuments";var xm="targetGlobal",Om="collectionParents";var Vm="clientMetadata";var Mm="bundles";var Lm="namedQueries";var Ev="indexConfiguration";var Tv="indexState";var bv="indexEntries";var Fm="documentOverlays";var Av="globals";var Sv=[Rm,Pm,km,Iv,Dm,Sm,xm,Nm,Vm,Cm,Om,Mm,Lm],dA=[...Sv,Fm],Rv=[Rm,Pm,km,vv,Dm,Sm,xm,Nm,Vm,Cm,Om,Mm,Lm,Fm],Pv=Rv,kv=[...Pv,Ev,Tv,bv];var fA=[...kv,Av];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */function Up(n){let e=0;for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function xn(n,e){for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function Cv(n,e){let t=[];for(let r in n)Object.prototype.hasOwnProperty.call(n,r)&&t.push(e(n[r],r,n));return t}function Um(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qe=class n{constructor(e,t){this.comparator=e,this.root=t||jt.EMPTY}insert(e,t){return new n(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,jt.BLACK,null,null))}remove(e){return new n(this.comparator,this.root.remove(e,this.comparator).copy(null,null,jt.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let r=this.comparator(e,t.key);if(r===0)return t.value;r<0?t=t.left:r>0&&(t=t.right)}return null}indexOf(e){let t=0,r=this.root;for(;!r.isEmpty();){let i=this.comparator(e,r.key);if(i===0)return t+r.left.size;i<0?r=r.left:(t+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((t,r)=>(e(t,r),!1)))}toString(){let e=[];return this.inorderTraversal(((t,r)=>(e.push(`${t}:${r}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new Fr(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new Fr(this.root,e,this.comparator,!1)}getReverseIterator(){return new Fr(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new Fr(this.root,e,this.comparator,!0)}},Fr=class{constructor(e,t,r,i){this.isReverse=i,this.nodeStack=[];let s=1;for(;!e.isEmpty();)if(s=t?r(e.key,t):1,t&&i&&(s*=-1),s<0)e=this.isReverse?e.left:e.right;else{if(s===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},jt=class n{constructor(e,t,r,i,s){this.key=e,this.value=t,this.color=r??n.RED,this.left=i??n.EMPTY,this.right=s??n.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,r,i,s){return new n(e??this.key,t??this.value,r??this.color,i??this.left,s??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,r){let i=this,s=r(e,i.key);return i=s<0?i.copy(null,null,null,i.left.insert(e,t,r),null):s===0?i.copy(null,t,null,null,null):i.copy(null,null,null,null,i.right.insert(e,t,r)),i.fixUp()}removeMin(){if(this.left.isEmpty())return n.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let r,i=this;if(t(e,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(e,t),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),t(e,i.key)===0){if(i.right.isEmpty())return n.EMPTY;r=i.right.min(),i=i.copy(r.key,r.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(e,t))}return i.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,n.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,n.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw ie(43730,{key:this.key,value:this.value});if(this.right.isRed())throw ie(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw ie(27949);return e+(this.isRed()?0:1)}};jt.EMPTY=null,jt.RED=!0,jt.BLACK=!1;jt.EMPTY=new class{constructor(){this.size=0}get key(){throw ie(57766)}get value(){throw ie(16141)}get color(){throw ie(16727)}get left(){throw ie(29726)}get right(){throw ie(36894)}copy(e,t,r,i,s){return this}insert(e,t,r){return new jt(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var tt=class n{constructor(e){this.comparator=e,this.data=new qe(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((t,r)=>(e(t),!1)))}forEachInRange(e,t){let r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){let i=r.getNext();if(this.comparator(i.key,e[1])>=0)return;t(i.key)}}forEachWhile(e,t){let r;for(r=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new qo(this.data.getIterator())}getIteratorFrom(e){return new qo(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach((r=>{t=t.add(r)})),t}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.data.getIterator(),r=e.data.getIterator();for(;t.hasNext();){let i=t.getNext().key,s=r.getNext().key;if(this.comparator(i,s)!==0)return!1}return!0}toArray(){let e=[];return this.forEach((t=>{e.push(t)})),e}toString(){let e=[];return this.forEach((t=>e.push(t))),"SortedSet("+e.toString()+")"}copy(e){let t=new n(this.comparator);return t.data=e,t}},qo=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var kt=class n{constructor(e){this.fields=e,e.sort(gt.comparator)}static empty(){return new n([])}unionWith(e){let t=new tt(gt.comparator);for(let r of this.fields)t=t.add(r);for(let r of e)t=t.add(r);return new n(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return jr(this.fields,e.fields,((t,r)=>t.isEqual(r)))}};/**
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
 */var jo=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var st=class n{constructor(e){this.binaryString=e}static fromBase64String(e){let t=(function(i){try{return atob(i)}catch(s){throw typeof DOMException<"u"&&s instanceof DOMException?new jo("Invalid base64 string: "+s):s}})(e);return new n(t)}static fromUint8Array(e){let t=(function(i){let s="";for(let a=0;a<i.length;++a)s+=String.fromCharCode(i[a]);return s})(e);return new n(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){let r=new Uint8Array(t.length);for(let i=0;i<t.length;i++)r[i]=t.charCodeAt(i);return r})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return ye(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};st.EMPTY_BYTE_STRING=new st("");var Dv=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function nn(n){if(ve(!!n,39018),typeof n=="string"){let e=0,t=Dv.exec(n);if(ve(!!t,46558,{timestamp:n}),t[1]){let i=t[1];i=(i+"000000000").substr(0,9),e=Number(i)}let r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:Fe(n.seconds),nanos:Fe(n.nanos)}}function Fe(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function rn(n){return typeof n=="string"?st.fromBase64String(n):st.fromUint8Array(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Bm="server_timestamp",qm="__type__",jm="__previous_value__",zm="__local_write_time__";function ph(n){return(n?.mapValue?.fields||{})[qm]?.stringValue===Bm}function Ia(n){let e=n.mapValue.fields[jm];return ph(e)?Ia(e):e}function fs(n){let e=nn(n.mapValue.fields[zm].timestampValue);return new Se(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Nu=class{constructor(e,t,r,i,s,a,c,u,h,g){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=i,this.ssl=s,this.forceLongPolling=a,this.autoDetectLongPolling=c,this.longPollingOptions=u,this.useFetchStreams=h,this.isUsingEmulator=g}},zo="(default)",Go=class n{constructor(e,t){this.projectId=e,this.database=t||zo}static empty(){return new n("","")}get isDefaultDatabase(){return this.database===zo}isEqual(e){return e instanceof n&&e.projectId===this.projectId&&e.database===this.database}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mh="__type__",Gm="__max__",No={mapValue:{fields:{__type__:{stringValue:Gm}}}},gh="__vector__",Gr="value";function kn(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?ph(n)?4:Km(n)?9007199254740991:$m(n)?10:11:ie(28295,{value:n})}function Gt(n,e){if(n===e)return!0;let t=kn(n);if(t!==kn(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return fs(n).isEqual(fs(e));case 3:return(function(i,s){if(typeof i.timestampValue=="string"&&typeof s.timestampValue=="string"&&i.timestampValue.length===s.timestampValue.length)return i.timestampValue===s.timestampValue;let a=nn(i.timestampValue),c=nn(s.timestampValue);return a.seconds===c.seconds&&a.nanos===c.nanos})(n,e);case 5:return n.stringValue===e.stringValue;case 6:return(function(i,s){return rn(i.bytesValue).isEqual(rn(s.bytesValue))})(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return(function(i,s){return Fe(i.geoPointValue.latitude)===Fe(s.geoPointValue.latitude)&&Fe(i.geoPointValue.longitude)===Fe(s.geoPointValue.longitude)})(n,e);case 2:return(function(i,s){if("integerValue"in i&&"integerValue"in s)return Fe(i.integerValue)===Fe(s.integerValue);if("doubleValue"in i&&"doubleValue"in s){let a=Fe(i.doubleValue),c=Fe(s.doubleValue);return a===c?ds(a)===ds(c):isNaN(a)&&isNaN(c)}return!1})(n,e);case 9:return jr(n.arrayValue.values||[],e.arrayValue.values||[],Gt);case 10:case 11:return(function(i,s){let a=i.mapValue.fields||{},c=s.mapValue.fields||{};if(Up(a)!==Up(c))return!1;for(let u in a)if(a.hasOwnProperty(u)&&(c[u]===void 0||!Gt(a[u],c[u])))return!1;return!0})(n,e);default:return ie(52216,{left:n})}}function ps(n,e){return(n.values||[]).find((t=>Gt(t,e)))!==void 0}function $r(n,e){if(n===e)return 0;let t=kn(n),r=kn(e);if(t!==r)return ye(t,r);switch(t){case 0:case 9007199254740991:return 0;case 1:return ye(n.booleanValue,e.booleanValue);case 2:return(function(s,a){let c=Fe(s.integerValue||s.doubleValue),u=Fe(a.integerValue||a.doubleValue);return c<u?-1:c>u?1:c===u?0:isNaN(c)?isNaN(u)?0:-1:1})(n,e);case 3:return Bp(n.timestampValue,e.timestampValue);case 4:return Bp(fs(n),fs(e));case 5:return ku(n.stringValue,e.stringValue);case 6:return(function(s,a){let c=rn(s),u=rn(a);return c.compareTo(u)})(n.bytesValue,e.bytesValue);case 7:return(function(s,a){let c=s.split("/"),u=a.split("/");for(let h=0;h<c.length&&h<u.length;h++){let g=ye(c[h],u[h]);if(g!==0)return g}return ye(c.length,u.length)})(n.referenceValue,e.referenceValue);case 8:return(function(s,a){let c=ye(Fe(s.latitude),Fe(a.latitude));return c!==0?c:ye(Fe(s.longitude),Fe(a.longitude))})(n.geoPointValue,e.geoPointValue);case 9:return qp(n.arrayValue,e.arrayValue);case 10:return(function(s,a){let c=s.fields||{},u=a.fields||{},h=c[Gr]?.arrayValue,g=u[Gr]?.arrayValue,_=ye(h?.values?.length||0,g?.values?.length||0);return _!==0?_:qp(h,g)})(n.mapValue,e.mapValue);case 11:return(function(s,a){if(s===No.mapValue&&a===No.mapValue)return 0;if(s===No.mapValue)return 1;if(a===No.mapValue)return-1;let c=s.fields||{},u=Object.keys(c),h=a.fields||{},g=Object.keys(h);u.sort(),g.sort();for(let _=0;_<u.length&&_<g.length;++_){let E=ku(u[_],g[_]);if(E!==0)return E;let A=$r(c[u[_]],h[g[_]]);if(A!==0)return A}return ye(u.length,g.length)})(n.mapValue,e.mapValue);default:throw ie(23264,{he:t})}}function Bp(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return ye(n,e);let t=nn(n),r=nn(e),i=ye(t.seconds,r.seconds);return i!==0?i:ye(t.nanos,r.nanos)}function qp(n,e){let t=n.values||[],r=e.values||[];for(let i=0;i<t.length&&i<r.length;++i){let s=$r(t[i],r[i]);if(s)return s}return ye(t.length,r.length)}function Kr(n){return xu(n)}function xu(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(t){let r=nn(t);return`time(${r.seconds},${r.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(t){return rn(t).toBase64()})(n.bytesValue):"referenceValue"in n?(function(t){return se.fromName(t).toString()})(n.referenceValue):"geoPointValue"in n?(function(t){return`geo(${t.latitude},${t.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(t){let r="[",i=!0;for(let s of t.values||[])i?i=!1:r+=",",r+=xu(s);return r+"]"})(n.arrayValue):"mapValue"in n?(function(t){let r=Object.keys(t.fields||{}).sort(),i="{",s=!0;for(let a of r)s?s=!1:i+=",",i+=`${a}:${xu(t.fields[a])}`;return i+"}"})(n.mapValue):ie(61005,{value:n})}function Vo(n){switch(kn(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:let e=Ia(n);return e?16+Vo(e):16;case 5:return 2*n.stringValue.length;case 6:return rn(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return(function(r){return(r.values||[]).reduce(((i,s)=>i+Vo(s)),0)})(n.arrayValue);case 10:case 11:return(function(r){let i=0;return xn(r.fields,((s,a)=>{i+=s.length+Vo(a)})),i})(n.mapValue);default:throw ie(13486,{value:n})}}function jp(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function Ou(n){return!!n&&"integerValue"in n}function _h(n){return!!n&&"arrayValue"in n}function zp(n){return!!n&&"nullValue"in n}function Gp(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function Mo(n){return!!n&&"mapValue"in n}function $m(n){return(n?.mapValue?.fields||{})[mh]?.stringValue===gh}function ss(n){if(n.geoPointValue)return{geoPointValue:{...n.geoPointValue}};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:{...n.timestampValue}};if(n.mapValue){let e={mapValue:{fields:{}}};return xn(n.mapValue.fields,((t,r)=>e.mapValue.fields[t]=ss(r))),e}if(n.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=ss(n.arrayValue.values[t]);return e}return{...n}}function Km(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===Gm}var mA={mapValue:{fields:{[mh]:{stringValue:gh},[Gr]:{arrayValue:{}}}}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var lt=class n{constructor(e){this.value=e}static empty(){return new n({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let r=0;r<e.length-1;++r)if(t=(t.mapValue.fields||{})[e.get(r)],!Mo(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=ss(t)}setAll(e){let t=gt.emptyPath(),r={},i=[];e.forEach(((a,c)=>{if(!t.isImmediateParentOf(c)){let u=this.getFieldsMap(t);this.applyChanges(u,r,i),r={},i=[],t=c.popLast()}a?r[c.lastSegment()]=ss(a):i.push(c.lastSegment())}));let s=this.getFieldsMap(t);this.applyChanges(s,r,i)}delete(e){let t=this.field(e.popLast());Mo(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return Gt(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let r=0;r<e.length;++r){let i=t.mapValue.fields[e.get(r)];Mo(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},t.mapValue.fields[e.get(r)]=i),t=i}return t.mapValue.fields}applyChanges(e,t,r){xn(t,((i,s)=>e[i]=s));for(let i of r)delete e[i]}clone(){return new n(ss(this.value))}};function Wm(n){let e=[];return xn(n.fields,((t,r)=>{let i=new gt([t]);if(Mo(r)){let s=Wm(r.mapValue).fields;if(s.length===0)e.push(i);else for(let a of s)e.push(i.child(a))}else e.push(i)})),new kt(e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var Wr=class{constructor(e,t){this.position=e,this.inclusive=t}};function $p(n,e,t){let r=0;for(let i=0;i<n.position.length;i++){let s=e[i],a=n.position[i];if(s.field.isKeyField()?r=se.comparator(se.fromName(a.referenceValue),t.key):r=$r(a,t.data.field(s.field)),s.dir==="desc"&&(r*=-1),r!==0)break}return r}function Kp(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!Gt(n.position[t],e.position[t]))return!1;return!0}/**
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
 */var Hr=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function Nv(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}/**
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
 */var $o=class{},We=class n extends $o{constructor(e,t,r){super(),this.field=e,this.op=t,this.value=r}static create(e,t,r){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,r):new Mu(e,t,r):t==="array-contains"?new Uu(e,r):t==="in"?new Bu(e,r):t==="not-in"?new qu(e,r):t==="array-contains-any"?new ju(e,r):new n(e,t,r)}static createKeyFieldInFilter(e,t,r){return t==="in"?new Lu(e,r):new Fu(e,r)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison($r(t,this.value)):t!==null&&kn(this.value)===kn(t)&&this.matchesComparison($r(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return ie(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},Ot=class n extends $o{constructor(e,t){super(),this.filters=e,this.op=t,this.Pe=null}static create(e,t){return new n(e,t)}matches(e){return Hm(this)?this.filters.find((t=>!t.matches(e)))===void 0:this.filters.find((t=>t.matches(e)))!==void 0}getFlattenedFilters(){return this.Pe!==null||(this.Pe=this.filters.reduce(((e,t)=>e.concat(t.getFlattenedFilters())),[])),this.Pe}getFilters(){return Object.assign([],this.filters)}};function Hm(n){return n.op==="and"}function Qm(n){return xv(n)&&Hm(n)}function xv(n){for(let e of n.filters)if(e instanceof Ot)return!1;return!0}function Vu(n){if(n instanceof We)return n.field.canonicalString()+n.op.toString()+Kr(n.value);if(Qm(n))return n.filters.map((e=>Vu(e))).join(",");{let e=n.filters.map((t=>Vu(t))).join(",");return`${n.op}(${e})`}}function Jm(n,e){return n instanceof We?(function(r,i){return i instanceof We&&r.op===i.op&&r.field.isEqual(i.field)&&Gt(r.value,i.value)})(n,e):n instanceof Ot?(function(r,i){return i instanceof Ot&&r.op===i.op&&r.filters.length===i.filters.length?r.filters.reduce(((s,a,c)=>s&&Jm(a,i.filters[c])),!0):!1})(n,e):void ie(19439)}function Ym(n){return n instanceof We?(function(t){return`${t.field.canonicalString()} ${t.op} ${Kr(t.value)}`})(n):n instanceof Ot?(function(t){return t.op.toString()+" {"+t.getFilters().map(Ym).join(" ,")+"}"})(n):"Filter"}var Mu=class extends We{constructor(e,t,r){super(e,t,r),this.key=se.fromName(r.referenceValue)}matches(e){let t=se.comparator(e.key,this.key);return this.matchesComparison(t)}},Lu=class extends We{constructor(e,t){super(e,"in",t),this.keys=Xm("in",t)}matches(e){return this.keys.some((t=>t.isEqual(e.key)))}},Fu=class extends We{constructor(e,t){super(e,"not-in",t),this.keys=Xm("not-in",t)}matches(e){return!this.keys.some((t=>t.isEqual(e.key)))}};function Xm(n,e){return(e.arrayValue?.values||[]).map((t=>se.fromName(t.referenceValue)))}var Uu=class extends We{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return _h(t)&&ps(t.arrayValue,this.value)}},Bu=class extends We{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&ps(this.value.arrayValue,t)}},qu=class extends We{constructor(e,t){super(e,"not-in",t)}matches(e){if(ps(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!ps(this.value.arrayValue,t)}},ju=class extends We{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!_h(t)||!t.arrayValue.values)&&t.arrayValue.values.some((r=>ps(this.value.arrayValue,r)))}};/**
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
 */var zu=class{constructor(e,t=null,r=[],i=[],s=null,a=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=i,this.limit=s,this.startAt=a,this.endAt=c,this.Te=null}};function Wp(n,e=null,t=[],r=[],i=null,s=null,a=null){return new zu(n,e,t,r,i,s,a)}function yh(n){let e=ce(n);if(e.Te===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map((r=>Vu(r))).join(","),t+="|ob:",t+=e.orderBy.map((r=>(function(s){return s.field.canonicalString()+s.dir})(r))).join(","),Ss(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map((r=>Kr(r))).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map((r=>Kr(r))).join(",")),e.Te=t}return e.Te}function wh(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!Nv(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!Jm(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!Kp(n.startAt,e.startAt)&&Kp(n.endAt,e.endAt)}function Gu(n){return se.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var cr=class{constructor(e,t=null,r=[],i=[],s=null,a="F",c=null,u=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=i,this.limit=s,this.limitType=a,this.startAt=c,this.endAt=u,this.Ie=null,this.Ee=null,this.de=null,this.startAt,this.endAt}};function Ov(n,e,t,r,i,s,a,c){return new cr(n,e,t,r,i,s,a,c)}function va(n){return new cr(n)}function Hp(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function Zm(n){return n.collectionGroup!==null}function os(n){let e=ce(n);if(e.Ie===null){e.Ie=[];let t=new Set;for(let s of e.explicitOrderBy)e.Ie.push(s),t.add(s.field.canonicalString());let r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let c=new tt(gt.comparator);return a.filters.forEach((u=>{u.getFlattenedFilters().forEach((h=>{h.isInequality()&&(c=c.add(h.field))}))})),c})(e).forEach((s=>{t.has(s.canonicalString())||s.isKeyField()||e.Ie.push(new Hr(s,r))})),t.has(gt.keyField().canonicalString())||e.Ie.push(new Hr(gt.keyField(),r))}return e.Ie}function zt(n){let e=ce(n);return e.Ee||(e.Ee=eg(e,os(n))),e.Ee}function Vv(n){let e=ce(n);return e.de||(e.de=eg(e,n.explicitOrderBy)),e.de}function eg(n,e){if(n.limitType==="F")return Wp(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map((i=>{let s=i.dir==="desc"?"asc":"desc";return new Hr(i.field,s)}));let t=n.endAt?new Wr(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new Wr(n.startAt.position,n.startAt.inclusive):null;return Wp(n.path,n.collectionGroup,e,n.filters,n.limit,t,r)}}function $u(n,e){let t=n.filters.concat([e]);return new cr(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function Ku(n,e,t){return new cr(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function Ea(n,e){return wh(zt(n),zt(e))&&n.limitType===e.limitType}function tg(n){return`${yh(zt(n))}|lt:${n.limitType}`}function Mr(n){return`Query(target=${(function(t){let r=t.path.canonicalString();return t.collectionGroup!==null&&(r+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(r+=`, filters: [${t.filters.map((i=>Ym(i))).join(", ")}]`),Ss(t.limit)||(r+=", limit: "+t.limit),t.orderBy.length>0&&(r+=`, orderBy: [${t.orderBy.map((i=>(function(a){return`${a.field.canonicalString()} (${a.dir})`})(i))).join(", ")}]`),t.startAt&&(r+=", startAt: ",r+=t.startAt.inclusive?"b:":"a:",r+=t.startAt.position.map((i=>Kr(i))).join(",")),t.endAt&&(r+=", endAt: ",r+=t.endAt.inclusive?"a:":"b:",r+=t.endAt.position.map((i=>Kr(i))).join(",")),`Target(${r})`})(zt(n))}; limitType=${n.limitType})`}function Ta(n,e){return e.isFoundDocument()&&(function(r,i){let s=i.key.path;return r.collectionGroup!==null?i.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(s):se.isDocumentKey(r.path)?r.path.isEqual(s):r.path.isImmediateParentOf(s)})(n,e)&&(function(r,i){for(let s of os(r))if(!s.field.isKeyField()&&i.data.field(s.field)===null)return!1;return!0})(n,e)&&(function(r,i){for(let s of r.filters)if(!s.matches(i))return!1;return!0})(n,e)&&(function(r,i){return!(r.startAt&&!(function(a,c,u){let h=$p(a,c,u);return a.inclusive?h<=0:h<0})(r.startAt,os(r),i)||r.endAt&&!(function(a,c,u){let h=$p(a,c,u);return a.inclusive?h>=0:h>0})(r.endAt,os(r),i))})(n,e)}function Mv(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function ng(n){return(e,t)=>{let r=!1;for(let i of os(n)){let s=Lv(i,e,t);if(s!==0)return s;r=r||i.field.isKeyField()}return 0}}function Lv(n,e,t){let r=n.field.isKeyField()?se.comparator(e.key,t.key):(function(s,a,c){let u=a.data.field(s),h=c.data.field(s);return u!==null&&h!==null?$r(u,h):ie(42886)})(n.field,e,t);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return ie(19790,{direction:n.dir})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var sn=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r!==void 0){for(let[i,s]of r)if(this.equalsFn(i,e))return s}}has(e){return this.get(e)!==void 0}set(e,t){let r=this.mapKeyFn(e),i=this.inner[r];if(i===void 0)return this.inner[r]=[[e,t]],void this.innerSize++;for(let s=0;s<i.length;s++)if(this.equalsFn(i[s][0],e))return void(i[s]=[e,t]);i.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r===void 0)return!1;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return r.length===1?delete this.inner[t]:r.splice(i,1),this.innerSize--,!0;return!1}forEach(e){xn(this.inner,((t,r)=>{for(let[i,s]of r)e(i,s)}))}isEmpty(){return Um(this.inner)}size(){return this.innerSize}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fv=new qe(se.comparator);function on(){return Fv}var rg=new qe(se.comparator);function rs(...n){let e=rg;for(let t of n)e=e.insert(t.key,t);return e}function ig(n){let e=rg;return n.forEach(((t,r)=>e=e.insert(t,r.overlayedDocument))),e}function rr(){return as()}function sg(){return as()}function as(){return new sn((n=>n.toString()),((n,e)=>n.isEqual(e)))}var Uv=new qe(se.comparator),Bv=new tt(se.comparator);function we(...n){let e=Bv;for(let t of n)e=e.add(t);return e}var qv=new tt(ye);function jv(){return qv}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ih(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:ds(e)?"-0":e}}function og(n){return{integerValue:""+n}}function zv(n,e){return _v(e)?og(e):Ih(n,e)}/**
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
 */var Qr=class{constructor(){this._=void 0}};function Gv(n,e,t){return n instanceof ur?(function(i,s){let a={fields:{[qm]:{stringValue:Bm},[zm]:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return s&&ph(s)&&(s=Ia(s)),s&&(a.fields[jm]=s),{mapValue:a}})(t,e):n instanceof lr?cg(n,e):n instanceof Cn?ug(n,e):(function(i,s){let a=ag(i,s),c=Qp(a)+Qp(i.Ae);return Ou(a)&&Ou(i.Ae)?og(c):Ih(i.serializer,c)})(n,e)}function $v(n,e,t){return n instanceof lr?cg(n,e):n instanceof Cn?ug(n,e):t}function ag(n,e){return n instanceof Jr?(function(r){return Ou(r)||(function(s){return!!s&&"doubleValue"in s})(r)})(e)?e:{integerValue:0}:null}var ur=class extends Qr{},lr=class extends Qr{constructor(e){super(),this.elements=e}};function cg(n,e){let t=lg(e);for(let r of n.elements)t.some((i=>Gt(i,r)))||t.push(r);return{arrayValue:{values:t}}}var Cn=class extends Qr{constructor(e){super(),this.elements=e}};function ug(n,e){let t=lg(e);for(let r of n.elements)t=t.filter((i=>!Gt(i,r)));return{arrayValue:{values:t}}}var Jr=class extends Qr{constructor(e,t){super(),this.serializer=e,this.Ae=t}};function Qp(n){return Fe(n.integerValue||n.doubleValue)}function lg(n){return _h(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ko=class{constructor(e,t){this.field=e,this.transform=t}};function Kv(n,e){return n.field.isEqual(e.field)&&(function(r,i){return r instanceof lr&&i instanceof lr||r instanceof Cn&&i instanceof Cn?jr(r.elements,i.elements,Gt):r instanceof Jr&&i instanceof Jr?Gt(r.Ae,i.Ae):r instanceof ur&&i instanceof ur})(n.transform,e.transform)}var Wu=class{constructor(e,t){this.version=e,this.transformResults=t}},pt=class n{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new n}static exists(e){return new n(void 0,e)}static updateTime(e){return new n(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function Lo(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}var Yr=class{};function hg(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new Xr(n.key,pt.none()):new hr(n.key,n.data,pt.none());{let t=n.data,r=lt.empty(),i=new tt(gt.comparator);for(let s of e.fields)if(!i.has(s)){let a=t.field(s);a===null&&s.length>1&&(s=s.popLast(),a=t.field(s)),a===null?r.delete(s):r.set(s,a),i=i.add(s)}return new $t(n.key,r,new kt(i.toArray()),pt.none())}}function Wv(n,e,t){n instanceof hr?(function(i,s,a){let c=i.value.clone(),u=Yp(i.fieldTransforms,s,a.transformResults);c.setAll(u),s.convertToFoundDocument(a.version,c).setHasCommittedMutations()})(n,e,t):n instanceof $t?(function(i,s,a){if(!Lo(i.precondition,s))return void s.convertToUnknownDocument(a.version);let c=Yp(i.fieldTransforms,s,a.transformResults),u=s.data;u.setAll(dg(i)),u.setAll(c),s.convertToFoundDocument(a.version,u).setHasCommittedMutations()})(n,e,t):(function(i,s,a){s.convertToNoDocument(a.version).setHasCommittedMutations()})(0,e,t)}function cs(n,e,t,r){return n instanceof hr?(function(s,a,c,u){if(!Lo(s.precondition,a))return c;let h=s.value.clone(),g=Xp(s.fieldTransforms,u,a);return h.setAll(g),a.convertToFoundDocument(a.version,h).setHasLocalMutations(),null})(n,e,t,r):n instanceof $t?(function(s,a,c,u){if(!Lo(s.precondition,a))return c;let h=Xp(s.fieldTransforms,u,a),g=a.data;return g.setAll(dg(s)),g.setAll(h),a.convertToFoundDocument(a.version,g).setHasLocalMutations(),c===null?null:c.unionWith(s.fieldMask.fields).unionWith(s.fieldTransforms.map((_=>_.field)))})(n,e,t,r):(function(s,a,c){return Lo(s.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):c})(n,e,t)}function Hv(n,e){let t=null;for(let r of n.fieldTransforms){let i=e.data.field(r.field),s=ag(r.transform,i||null);s!=null&&(t===null&&(t=lt.empty()),t.set(r.field,s))}return t||null}function Jp(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!(function(r,i){return r===void 0&&i===void 0||!(!r||!i)&&jr(r,i,((s,a)=>Kv(s,a)))})(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}var hr=class extends Yr{constructor(e,t,r,i=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}},$t=class extends Yr{constructor(e,t,r,i,s=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=i,this.fieldTransforms=s,this.type=1}getFieldMask(){return this.fieldMask}};function dg(n){let e=new Map;return n.fieldMask.fields.forEach((t=>{if(!t.isEmpty()){let r=n.data.field(t);e.set(t,r)}})),e}function Yp(n,e,t){let r=new Map;ve(n.length===t.length,32656,{Re:t.length,Ve:n.length});for(let i=0;i<t.length;i++){let s=n[i],a=s.transform,c=e.data.field(s.field);r.set(s.field,$v(a,c,t[i]))}return r}function Xp(n,e,t){let r=new Map;for(let i of n){let s=i.transform,a=t.data.field(i.field);r.set(i.field,Gv(s,a,e))}return r}var Xr=class extends Yr{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},Wo=class extends Yr{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Hu=class{constructor(e,t,r,i){this.batchId=e,this.localWriteTime=t,this.baseMutations=r,this.mutations=i}applyToRemoteDocument(e,t){let r=t.mutationResults;for(let i=0;i<this.mutations.length;i++){let s=this.mutations[i];s.key.isEqual(e.key)&&Wv(s,e,r[i])}}applyToLocalView(e,t){for(let r of this.baseMutations)r.key.isEqual(e.key)&&(t=cs(r,e,t,this.localWriteTime));for(let r of this.mutations)r.key.isEqual(e.key)&&(t=cs(r,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let r=sg();return this.mutations.forEach((i=>{let s=e.get(i.key),a=s.overlayedDocument,c=this.applyToLocalView(a,s.mutatedFields);c=t.has(i.key)?null:c;let u=hg(a,c);u!==null&&r.set(i.key,u),a.isValidDocument()||a.convertToNoDocument(le.min())})),r}keys(){return this.mutations.reduce(((e,t)=>e.add(t.key)),we())}isEqual(e){return this.batchId===e.batchId&&jr(this.mutations,e.mutations,((t,r)=>Jp(t,r)))&&jr(this.baseMutations,e.baseMutations,((t,r)=>Jp(t,r)))}},Qu=class n{constructor(e,t,r,i){this.batch=e,this.commitVersion=t,this.mutationResults=r,this.docVersions=i}static from(e,t,r){ve(e.mutations.length===r.length,58842,{me:e.mutations.length,fe:r.length});let i=(function(){return Uv})(),s=e.mutations;for(let a=0;a<s.length;a++)i=i.insert(s[a].key,r[a].version);return new n(e,t,r,i)}};/**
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
 */var Ju=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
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
 */var Yu=class{constructor(e,t,r){this.alias=e,this.aggregateType=t,this.fieldPath=r}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xu=class{constructor(e,t){this.count=e,this.unchangedNames=t}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $e,Ee;function fg(n){switch(n){case q.OK:return ie(64938);case q.CANCELLED:case q.UNKNOWN:case q.DEADLINE_EXCEEDED:case q.RESOURCE_EXHAUSTED:case q.INTERNAL:case q.UNAVAILABLE:case q.UNAUTHENTICATED:return!1;case q.INVALID_ARGUMENT:case q.NOT_FOUND:case q.ALREADY_EXISTS:case q.PERMISSION_DENIED:case q.FAILED_PRECONDITION:case q.ABORTED:case q.OUT_OF_RANGE:case q.UNIMPLEMENTED:case q.DATA_LOSS:return!0;default:return ie(15467,{code:n})}}function pg(n){if(n===void 0)return tn("GRPC error has no .code"),q.UNKNOWN;switch(n){case $e.OK:return q.OK;case $e.CANCELLED:return q.CANCELLED;case $e.UNKNOWN:return q.UNKNOWN;case $e.DEADLINE_EXCEEDED:return q.DEADLINE_EXCEEDED;case $e.RESOURCE_EXHAUSTED:return q.RESOURCE_EXHAUSTED;case $e.INTERNAL:return q.INTERNAL;case $e.UNAVAILABLE:return q.UNAVAILABLE;case $e.UNAUTHENTICATED:return q.UNAUTHENTICATED;case $e.INVALID_ARGUMENT:return q.INVALID_ARGUMENT;case $e.NOT_FOUND:return q.NOT_FOUND;case $e.ALREADY_EXISTS:return q.ALREADY_EXISTS;case $e.PERMISSION_DENIED:return q.PERMISSION_DENIED;case $e.FAILED_PRECONDITION:return q.FAILED_PRECONDITION;case $e.ABORTED:return q.ABORTED;case $e.OUT_OF_RANGE:return q.OUT_OF_RANGE;case $e.UNIMPLEMENTED:return q.UNIMPLEMENTED;case $e.DATA_LOSS:return q.DATA_LOSS;default:return ie(39323,{code:n})}}(Ee=$e||($e={}))[Ee.OK=0]="OK",Ee[Ee.CANCELLED=1]="CANCELLED",Ee[Ee.UNKNOWN=2]="UNKNOWN",Ee[Ee.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",Ee[Ee.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",Ee[Ee.NOT_FOUND=5]="NOT_FOUND",Ee[Ee.ALREADY_EXISTS=6]="ALREADY_EXISTS",Ee[Ee.PERMISSION_DENIED=7]="PERMISSION_DENIED",Ee[Ee.UNAUTHENTICATED=16]="UNAUTHENTICATED",Ee[Ee.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",Ee[Ee.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",Ee[Ee.ABORTED=10]="ABORTED",Ee[Ee.OUT_OF_RANGE=11]="OUT_OF_RANGE",Ee[Ee.UNIMPLEMENTED=12]="UNIMPLEMENTED",Ee[Ee.INTERNAL=13]="INTERNAL",Ee[Ee.UNAVAILABLE=14]="UNAVAILABLE",Ee[Ee.DATA_LOSS=15]="DATA_LOSS";/**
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
 */var Qv=null;/**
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
 */function Jv(){return new TextEncoder}/**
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
 */var Yv=new Xt([4294967295,4294967295],0);function Zp(n){let e=Jv().encode(n),t=new fu;return t.update(e),new Uint8Array(t.digest())}function em(n){let e=new DataView(n.buffer),t=e.getUint32(0,!0),r=e.getUint32(4,!0),i=e.getUint32(8,!0),s=e.getUint32(12,!0);return[new Xt([t,r],0),new Xt([i,s],0)]}var Zu=class n{constructor(e,t,r){if(this.bitmap=e,this.padding=t,this.hashCount=r,t<0||t>=8)throw new ir(`Invalid padding: ${t}`);if(r<0)throw new ir(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new ir(`Invalid hash count: ${r}`);if(e.length===0&&t!==0)throw new ir(`Invalid padding when bitmap length is 0: ${t}`);this.ge=8*e.length-t,this.pe=Xt.fromNumber(this.ge)}ye(e,t,r){let i=e.add(t.multiply(Xt.fromNumber(r)));return i.compare(Yv)===1&&(i=new Xt([i.getBits(0),i.getBits(1)],0)),i.modulo(this.pe).toNumber()}we(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.ge===0)return!1;let t=Zp(e),[r,i]=em(t);for(let s=0;s<this.hashCount;s++){let a=this.ye(r,i,s);if(!this.we(a))return!1}return!0}static create(e,t,r){let i=e%8==0?0:8-e%8,s=new Uint8Array(Math.ceil(e/8)),a=new n(s,i,t);return r.forEach((c=>a.insert(c))),a}insert(e){if(this.ge===0)return;let t=Zp(e),[r,i]=em(t);for(let s=0;s<this.hashCount;s++){let a=this.ye(r,i,s);this.Se(a)}}Se(e){let t=Math.floor(e/8),r=e%8;this.bitmap[t]|=1<<r}},ir=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ho=class n{constructor(e,t,r,i,s){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=r,this.documentUpdates=i,this.resolvedLimboDocuments=s}static createSynthesizedRemoteEventForCurrentChange(e,t,r){let i=new Map;return i.set(e,ms.createSynthesizedTargetChangeForCurrentChange(e,t,r)),new n(le.min(),i,new qe(ye),on(),we())}},ms=class n{constructor(e,t,r,i,s){this.resumeToken=e,this.current=t,this.addedDocuments=r,this.modifiedDocuments=i,this.removedDocuments=s}static createSynthesizedTargetChangeForCurrentChange(e,t,r){return new n(r,t,we(),we(),we())}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ur=class{constructor(e,t,r,i){this.be=e,this.removedTargetIds=t,this.key=r,this.De=i}},Qo=class{constructor(e,t){this.targetId=e,this.Ce=t}},Jo=class{constructor(e,t,r=st.EMPTY_BYTE_STRING,i=null){this.state=e,this.targetIds=t,this.resumeToken=r,this.cause=i}},Yo=class{constructor(){this.ve=0,this.Fe=tm(),this.Me=st.EMPTY_BYTE_STRING,this.xe=!1,this.Oe=!0}get current(){return this.xe}get resumeToken(){return this.Me}get Ne(){return this.ve!==0}get Be(){return this.Oe}Le(e){e.approximateByteSize()>0&&(this.Oe=!0,this.Me=e)}ke(){let e=we(),t=we(),r=we();return this.Fe.forEach(((i,s)=>{switch(s){case 0:e=e.add(i);break;case 2:t=t.add(i);break;case 1:r=r.add(i);break;default:ie(38017,{changeType:s})}})),new ms(this.Me,this.xe,e,t,r)}qe(){this.Oe=!1,this.Fe=tm()}Qe(e,t){this.Oe=!0,this.Fe=this.Fe.insert(e,t)}$e(e){this.Oe=!0,this.Fe=this.Fe.remove(e)}Ue(){this.ve+=1}Ke(){this.ve-=1,ve(this.ve>=0,3241,{ve:this.ve})}We(){this.Oe=!0,this.xe=!0}},el=class{constructor(e){this.Ge=e,this.ze=new Map,this.je=on(),this.Je=xo(),this.He=xo(),this.Ye=new qe(ye)}Ze(e){for(let t of e.be)e.De&&e.De.isFoundDocument()?this.Xe(t,e.De):this.et(t,e.key,e.De);for(let t of e.removedTargetIds)this.et(t,e.key,e.De)}tt(e){this.forEachTarget(e,(t=>{let r=this.nt(t);switch(e.state){case 0:this.rt(t)&&r.Le(e.resumeToken);break;case 1:r.Ke(),r.Ne||r.qe(),r.Le(e.resumeToken);break;case 2:r.Ke(),r.Ne||this.removeTarget(t);break;case 3:this.rt(t)&&(r.We(),r.Le(e.resumeToken));break;case 4:this.rt(t)&&(this.it(t),r.Le(e.resumeToken));break;default:ie(56790,{state:e.state})}}))}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.ze.forEach(((r,i)=>{this.rt(i)&&t(i)}))}st(e){let t=e.targetId,r=e.Ce.count,i=this.ot(t);if(i){let s=i.target;if(Gu(s))if(r===0){let a=new se(s.path);this.et(t,a,wt.newNoDocument(a,le.min()))}else ve(r===1,20013,{expectedCount:r});else{let a=this._t(t);if(a!==r){let c=this.ut(e),u=c?this.ct(c,e,a):1;if(u!==0){this.it(t);let h=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Ye=this.Ye.insert(t,h)}Qv?.lt((function(g,_,E,A,S){let D={localCacheCount:g,existenceFilterCount:_.count,databaseId:E.database,projectId:E.projectId},P=_.unchangedNames;return P&&(D.bloomFilter={applied:S===0,hashCount:P?.hashCount??0,bitmapLength:P?.bits?.bitmap?.length??0,padding:P?.bits?.padding??0,mightContain:U=>A?.mightContain(U)??!1}),D})(a,e.Ce,this.Ge.ht(),c,u))}}}}ut(e){let t=e.Ce.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:r="",padding:i=0},hashCount:s=0}=t,a,c;try{a=rn(r).toUint8Array()}catch(u){if(u instanceof jo)return qr("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{c=new Zu(a,i,s)}catch(u){return qr(u instanceof ir?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return c.ge===0?null:c}ct(e,t,r){return t.Ce.count===r-this.Pt(e,t.targetId)?0:2}Pt(e,t){let r=this.Ge.getRemoteKeysForTarget(t),i=0;return r.forEach((s=>{let a=this.Ge.ht(),c=`projects/${a.projectId}/databases/${a.database}/documents/${s.path.canonicalString()}`;e.mightContain(c)||(this.et(t,s,null),i++)})),i}Tt(e){let t=new Map;this.ze.forEach(((s,a)=>{let c=this.ot(a);if(c){if(s.current&&Gu(c.target)){let u=new se(c.target.path);this.It(u).has(a)||this.Et(a,u)||this.et(a,u,wt.newNoDocument(u,e))}s.Be&&(t.set(a,s.ke()),s.qe())}}));let r=we();this.He.forEach(((s,a)=>{let c=!0;a.forEachWhile((u=>{let h=this.ot(u);return!h||h.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)})),c&&(r=r.add(s))})),this.je.forEach(((s,a)=>a.setReadTime(e)));let i=new Ho(e,t,this.Ye,this.je,r);return this.je=on(),this.Je=xo(),this.He=xo(),this.Ye=new qe(ye),i}Xe(e,t){if(!this.rt(e))return;let r=this.Et(e,t.key)?2:0;this.nt(e).Qe(t.key,r),this.je=this.je.insert(t.key,t),this.Je=this.Je.insert(t.key,this.It(t.key).add(e)),this.He=this.He.insert(t.key,this.dt(t.key).add(e))}et(e,t,r){if(!this.rt(e))return;let i=this.nt(e);this.Et(e,t)?i.Qe(t,1):i.$e(t),this.He=this.He.insert(t,this.dt(t).delete(e)),this.He=this.He.insert(t,this.dt(t).add(e)),r&&(this.je=this.je.insert(t,r))}removeTarget(e){this.ze.delete(e)}_t(e){let t=this.nt(e).ke();return this.Ge.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}Ue(e){this.nt(e).Ue()}nt(e){let t=this.ze.get(e);return t||(t=new Yo,this.ze.set(e,t)),t}dt(e){let t=this.He.get(e);return t||(t=new tt(ye),this.He=this.He.insert(e,t)),t}It(e){let t=this.Je.get(e);return t||(t=new tt(ye),this.Je=this.Je.insert(e,t)),t}rt(e){let t=this.ot(e)!==null;return t||Y("WatchChangeAggregator","Detected inactive target",e),t}ot(e){let t=this.ze.get(e);return t&&t.Ne?null:this.Ge.At(e)}it(e){this.ze.set(e,new Yo),this.Ge.getRemoteKeysForTarget(e).forEach((t=>{this.et(e,t,null)}))}Et(e,t){return this.Ge.getRemoteKeysForTarget(e).has(t)}};function xo(){return new qe(se.comparator)}function tm(){return new qe(se.comparator)}var Xv={asc:"ASCENDING",desc:"DESCENDING"},Zv={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},eE={and:"AND",or:"OR"},tl=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function nl(n,e){return n.useProto3Json||Ss(e)?e:{value:e}}function Xo(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function mg(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function tE(n,e){return Xo(n,e.toTimestamp())}function yt(n){return ve(!!n,49232),le.fromTimestamp((function(t){let r=nn(t);return new Se(r.seconds,r.nanos)})(n))}function vh(n,e){return rl(n,e).canonicalString()}function rl(n,e){let t=(function(i){return new Ne(["projects",i.projectId,"databases",i.database])})(n).child("documents");return e===void 0?t:t.child(e)}function gg(n){let e=Ne.fromString(n);return ve(Tg(e),10190,{key:e.toString()}),e}function Zo(n,e){return vh(n.databaseId,e.path)}function us(n,e){let t=gg(e);if(t.get(1)!==n.databaseId.projectId)throw new Q(q.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new Q(q.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new se(yg(t))}function _g(n,e){return vh(n.databaseId,e)}function nE(n){let e=gg(n);return e.length===4?Ne.emptyPath():yg(e)}function il(n){return new Ne(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function yg(n){return ve(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function nm(n,e,t){return{name:Zo(n,e),fields:t.value.mapValue.fields}}function rE(n,e){return"found"in e?(function(r,i){ve(!!i.found,43571),i.found.name,i.found.updateTime;let s=us(r,i.found.name),a=yt(i.found.updateTime),c=i.found.createTime?yt(i.found.createTime):le.min(),u=new lt({mapValue:{fields:i.found.fields}});return wt.newFoundDocument(s,a,c,u)})(n,e):"missing"in e?(function(r,i){ve(!!i.missing,3894),ve(!!i.readTime,22933);let s=us(r,i.missing),a=yt(i.readTime);return wt.newNoDocument(s,a)})(n,e):ie(7234,{result:e})}function iE(n,e){let t;if("targetChange"in e){e.targetChange;let r=(function(h){return h==="NO_CHANGE"?0:h==="ADD"?1:h==="REMOVE"?2:h==="CURRENT"?3:h==="RESET"?4:ie(39313,{state:h})})(e.targetChange.targetChangeType||"NO_CHANGE"),i=e.targetChange.targetIds||[],s=(function(h,g){return h.useProto3Json?(ve(g===void 0||typeof g=="string",58123),st.fromBase64String(g||"")):(ve(g===void 0||g instanceof Buffer||g instanceof Uint8Array,16193),st.fromUint8Array(g||new Uint8Array))})(n,e.targetChange.resumeToken),a=e.targetChange.cause,c=a&&(function(h){let g=h.code===void 0?q.UNKNOWN:pg(h.code);return new Q(g,h.message||"")})(a);t=new Jo(r,i,s,c||null)}else if("documentChange"in e){e.documentChange;let r=e.documentChange;r.document,r.document.name,r.document.updateTime;let i=us(n,r.document.name),s=yt(r.document.updateTime),a=r.document.createTime?yt(r.document.createTime):le.min(),c=new lt({mapValue:{fields:r.document.fields}}),u=wt.newFoundDocument(i,s,a,c),h=r.targetIds||[],g=r.removedTargetIds||[];t=new Ur(h,g,u.key,u)}else if("documentDelete"in e){e.documentDelete;let r=e.documentDelete;r.document;let i=us(n,r.document),s=r.readTime?yt(r.readTime):le.min(),a=wt.newNoDocument(i,s),c=r.removedTargetIds||[];t=new Ur([],c,a.key,a)}else if("documentRemove"in e){e.documentRemove;let r=e.documentRemove;r.document;let i=us(n,r.document),s=r.removedTargetIds||[];t=new Ur([],s,i,null)}else{if(!("filter"in e))return ie(11601,{Rt:e});{e.filter;let r=e.filter;r.targetId;let{count:i=0,unchangedNames:s}=r,a=new Xu(i,s),c=r.targetId;t=new Qo(c,a)}}return t}function wg(n,e){let t;if(e instanceof hr)t={update:nm(n,e.key,e.value)};else if(e instanceof Xr)t={delete:Zo(n,e.key)};else if(e instanceof $t)t={update:nm(n,e.key,e.data),updateMask:fE(e.fieldMask)};else{if(!(e instanceof Wo))return ie(16599,{Vt:e.type});t={verify:Zo(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map((r=>(function(s,a){let c=a.transform;if(c instanceof ur)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof lr)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof Cn)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof Jr)return{fieldPath:a.field.canonicalString(),increment:c.Ae};throw ie(20930,{transform:a.transform})})(0,r)))),e.precondition.isNone||(t.currentDocument=(function(i,s){return s.updateTime!==void 0?{updateTime:tE(i,s.updateTime)}:s.exists!==void 0?{exists:s.exists}:ie(27497)})(n,e.precondition)),t}function sE(n,e){return n&&n.length>0?(ve(e!==void 0,14353),n.map((t=>(function(i,s){let a=i.updateTime?yt(i.updateTime):yt(s);return a.isEqual(le.min())&&(a=yt(s)),new Wu(a,i.transformResults||[])})(t,e)))):[]}function oE(n,e){return{documents:[_g(n,e.path)]}}function Ig(n,e){let t={structuredQuery:{}},r=e.path,i;e.collectionGroup!==null?(i=r,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(i=r.popLast(),t.structuredQuery.from=[{collectionId:r.lastSegment()}]),t.parent=_g(n,i);let s=(function(h){if(h.length!==0)return Eg(Ot.create(h,"and"))})(e.filters);s&&(t.structuredQuery.where=s);let a=(function(h){if(h.length!==0)return h.map((g=>(function(E){return{field:Tn(E.field),direction:lE(E.dir)}})(g)))})(e.orderBy);a&&(t.structuredQuery.orderBy=a);let c=nl(n,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=(function(h){return{before:h.inclusive,values:h.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(h){return{before:!h.inclusive,values:h.position}})(e.endAt)),{ft:t,parent:i}}function aE(n,e,t,r){let{ft:i,parent:s}=Ig(n,e),a={},c=[],u=0;return t.forEach((h=>{let g=r?h.alias:"aggregate_"+u++;a[g]=h.alias,h.aggregateType==="count"?c.push({alias:g,count:{}}):h.aggregateType==="avg"?c.push({alias:g,avg:{field:Tn(h.fieldPath)}}):h.aggregateType==="sum"&&c.push({alias:g,sum:{field:Tn(h.fieldPath)}})})),{request:{structuredAggregationQuery:{aggregations:c,structuredQuery:i.structuredQuery},parent:i.parent},gt:a,parent:s}}function cE(n){let e=nE(n.parent),t=n.structuredQuery,r=t.from?t.from.length:0,i=null;if(r>0){ve(r===1,65062);let g=t.from[0];g.allDescendants?i=g.collectionId:e=e.child(g.collectionId)}let s=[];t.where&&(s=(function(_){let E=vg(_);return E instanceof Ot&&Qm(E)?E.getFilters():[E]})(t.where));let a=[];t.orderBy&&(a=(function(_){return _.map((E=>(function(S){return new Hr(Lr(S.field),(function(P){switch(P){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(S.direction))})(E)))})(t.orderBy));let c=null;t.limit&&(c=(function(_){let E;return E=typeof _=="object"?_.value:_,Ss(E)?null:E})(t.limit));let u=null;t.startAt&&(u=(function(_){let E=!!_.before,A=_.values||[];return new Wr(A,E)})(t.startAt));let h=null;return t.endAt&&(h=(function(_){let E=!_.before,A=_.values||[];return new Wr(A,E)})(t.endAt)),Ov(e,i,a,s,c,"F",u,h)}function uE(n,e){let t=(function(i){switch(i){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return ie(28987,{purpose:i})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function vg(n){return n.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":let r=Lr(t.unaryFilter.field);return We.create(r,"==",{doubleValue:NaN});case"IS_NULL":let i=Lr(t.unaryFilter.field);return We.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let s=Lr(t.unaryFilter.field);return We.create(s,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let a=Lr(t.unaryFilter.field);return We.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return ie(61313);default:return ie(60726)}})(n):n.fieldFilter!==void 0?(function(t){return We.create(Lr(t.fieldFilter.field),(function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return ie(58110);default:return ie(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(t){return Ot.create(t.compositeFilter.filters.map((r=>vg(r))),(function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return ie(1026)}})(t.compositeFilter.op))})(n):ie(30097,{filter:n})}function lE(n){return Xv[n]}function hE(n){return Zv[n]}function dE(n){return eE[n]}function Tn(n){return{fieldPath:n.canonicalString()}}function Lr(n){return gt.fromServerFormat(n.fieldPath)}function Eg(n){return n instanceof We?(function(t){if(t.op==="=="){if(Gp(t.value))return{unaryFilter:{field:Tn(t.field),op:"IS_NAN"}};if(zp(t.value))return{unaryFilter:{field:Tn(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(Gp(t.value))return{unaryFilter:{field:Tn(t.field),op:"IS_NOT_NAN"}};if(zp(t.value))return{unaryFilter:{field:Tn(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Tn(t.field),op:hE(t.op),value:t.value}}})(n):n instanceof Ot?(function(t){let r=t.getFilters().map((i=>Eg(i)));return r.length===1?r[0]:{compositeFilter:{op:dE(t.op),filters:r}}})(n):ie(54877,{filter:n})}function fE(n){let e=[];return n.fields.forEach((t=>e.push(t.canonicalString()))),{fieldPaths:e}}function Tg(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gs=class n{constructor(e,t,r,i,s=le.min(),a=le.min(),c=st.EMPTY_BYTE_STRING,u=null){this.target=e,this.targetId=t,this.purpose=r,this.sequenceNumber=i,this.snapshotVersion=s,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=c,this.expectedCount=u}withSequenceNumber(e){return new n(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var sl=class{constructor(e){this.yt=e}};function pE(n){let e=cE({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?Ku(e,e.limit,"L"):e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var ea=class{constructor(){}Dt(e,t){this.Ct(e,t),t.vt()}Ct(e,t){if("nullValue"in e)this.Ft(t,5);else if("booleanValue"in e)this.Ft(t,10),t.Mt(e.booleanValue?1:0);else if("integerValue"in e)this.Ft(t,15),t.Mt(Fe(e.integerValue));else if("doubleValue"in e){let r=Fe(e.doubleValue);isNaN(r)?this.Ft(t,13):(this.Ft(t,15),ds(r)?t.Mt(0):t.Mt(r))}else if("timestampValue"in e){let r=e.timestampValue;this.Ft(t,20),typeof r=="string"&&(r=nn(r)),t.xt(`${r.seconds||""}`),t.Mt(r.nanos||0)}else if("stringValue"in e)this.Ot(e.stringValue,t),this.Nt(t);else if("bytesValue"in e)this.Ft(t,30),t.Bt(rn(e.bytesValue)),this.Nt(t);else if("referenceValue"in e)this.Lt(e.referenceValue,t);else if("geoPointValue"in e){let r=e.geoPointValue;this.Ft(t,45),t.Mt(r.latitude||0),t.Mt(r.longitude||0)}else"mapValue"in e?Km(e)?this.Ft(t,Number.MAX_SAFE_INTEGER):$m(e)?this.kt(e.mapValue,t):(this.qt(e.mapValue,t),this.Nt(t)):"arrayValue"in e?(this.Qt(e.arrayValue,t),this.Nt(t)):ie(19022,{$t:e})}Ot(e,t){this.Ft(t,25),this.Ut(e,t)}Ut(e,t){t.xt(e)}qt(e,t){let r=e.fields||{};this.Ft(t,55);for(let i of Object.keys(r))this.Ot(i,t),this.Ct(r[i],t)}kt(e,t){let r=e.fields||{};this.Ft(t,53);let i=Gr,s=r[i].arrayValue?.values?.length||0;this.Ft(t,15),t.Mt(Fe(s)),this.Ot(i,t),this.Ct(r[i],t)}Qt(e,t){let r=e.values||[];this.Ft(t,50);for(let i of r)this.Ct(i,t)}Lt(e,t){this.Ft(t,37),se.fromName(e).path.forEach((r=>{this.Ft(t,60),this.Ut(r,t)}))}Ft(e,t){e.Mt(t)}Nt(e){e.Mt(2)}};ea.Kt=new ea;/**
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
 */var ol=class{constructor(){this.Cn=new al}addToCollectionParentIndex(e,t){return this.Cn.add(t),j.resolve()}getCollectionParents(e,t){return j.resolve(this.Cn.getEntries(t))}addFieldIndex(e,t){return j.resolve()}deleteFieldIndex(e,t){return j.resolve()}deleteAllFieldIndexes(e){return j.resolve()}createTargetIndexes(e,t){return j.resolve()}getDocumentsMatchingTarget(e,t){return j.resolve(null)}getIndexType(e,t){return j.resolve(0)}getFieldIndexes(e,t){return j.resolve([])}getNextCollectionGroupToUpdate(e){return j.resolve(null)}getMinOffset(e,t){return j.resolve(ar.min())}getMinOffsetFromCollectionGroup(e,t){return j.resolve(ar.min())}updateCollectionGroup(e,t,r){return j.resolve()}updateIndexEntries(e,t){return j.resolve()}},al=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),r=e.popLast(),i=this.index[t]||new tt(Ne.comparator),s=!i.has(r);return this.index[t]=i.add(r),s}has(e){let t=e.lastSegment(),r=e.popLast(),i=this.index[t];return i&&i.has(r)}getEntries(e){return(this.index[e]||new tt(Ne.comparator)).toArray()}};/**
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
 */var gA=new Uint8Array(0);/**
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
 */var rm={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},bg=41943040,Pt=class n{static withCacheSize(e){return new n(e,n.DEFAULT_COLLECTION_PERCENTILE,n.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=r}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */Pt.DEFAULT_COLLECTION_PERCENTILE=10,Pt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,Pt.DEFAULT=new Pt(bg,Pt.DEFAULT_COLLECTION_PERCENTILE,Pt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),Pt.DISABLED=new Pt(-1,0,0);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _s=class n{constructor(e){this.ar=e}next(){return this.ar+=2,this.ar}static ur(){return new n(0)}static cr(){return new n(-1)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var im="LruGarbageCollector",mE=1048576;function sm([n,e],[t,r]){let i=ye(n,t);return i===0?ye(e,r):i}var cl=class{constructor(e){this.Ir=e,this.buffer=new tt(sm),this.Er=0}dr(){return++this.Er}Ar(e){let t=[e,this.dr()];if(this.buffer.size<this.Ir)this.buffer=this.buffer.add(t);else{let r=this.buffer.last();sm(t,r)<0&&(this.buffer=this.buffer.delete(r).add(t))}}get maxValue(){return this.buffer.last()[0]}},ul=class{constructor(e,t,r){this.garbageCollector=e,this.asyncQueue=t,this.localStore=r,this.Rr=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Vr(6e4)}stop(){this.Rr&&(this.Rr.cancel(),this.Rr=null)}get started(){return this.Rr!==null}Vr(e){Y(im,`Garbage collection scheduled in ${e}ms`),this.Rr=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.Rr=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){oi(t)?Y(im,"Ignoring IndexedDB error during garbage collection: ",t):await si(t)}await this.Vr(3e5)}))}},ll=class{constructor(e,t){this.mr=e,this.params=t}calculateTargetCount(e,t){return this.mr.gr(e).next((r=>Math.floor(t/100*r)))}nthSequenceNumber(e,t){if(t===0)return j.resolve(zr.ce);let r=new cl(t);return this.mr.forEachTarget(e,(i=>r.Ar(i.sequenceNumber))).next((()=>this.mr.pr(e,(i=>r.Ar(i))))).next((()=>r.maxValue))}removeTargets(e,t,r){return this.mr.removeTargets(e,t,r)}removeOrphanedDocuments(e,t){return this.mr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(Y("LruGarbageCollector","Garbage collection skipped; disabled"),j.resolve(rm)):this.getCacheSize(e).next((r=>r<this.params.cacheSizeCollectionThreshold?(Y("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),rm):this.yr(e,t)))}getCacheSize(e){return this.mr.getCacheSize(e)}yr(e,t){let r,i,s,a,c,u,h,g=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((_=>(_>this.params.maximumSequenceNumbersToCollect?(Y("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${_}`),i=this.params.maximumSequenceNumbersToCollect):i=_,a=Date.now(),this.nthSequenceNumber(e,i)))).next((_=>(r=_,c=Date.now(),this.removeTargets(e,r,t)))).next((_=>(s=_,u=Date.now(),this.removeOrphanedDocuments(e,r)))).next((_=>(h=Date.now(),Vr()<=ge.DEBUG&&Y("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-g}ms
	Determined least recently used ${i} in `+(c-a)+`ms
	Removed ${s} targets in `+(u-c)+`ms
	Removed ${_} documents in `+(h-u)+`ms
Total Duration: ${h-g}ms`),j.resolve({didRun:!0,sequenceNumbersCollected:i,targetsRemoved:s,documentsRemoved:_}))))}};function gE(n,e){return new ll(n,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var hl=class{constructor(){this.changes=new sn((e=>e.toString()),((e,t)=>e.isEqual(t))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,wt.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let r=this.changes.get(t);return r!==void 0?j.resolve(r):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var dl=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fl=class{constructor(e,t,r,i){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=r,this.indexManager=i}getDocument(e,t){let r=null;return this.documentOverlayCache.getOverlay(e,t).next((i=>(r=i,this.remoteDocumentCache.getEntry(e,t)))).next((i=>(r!==null&&cs(r.mutation,i,kt.empty(),Se.now()),i)))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.getLocalViewOfDocuments(e,r,we()).next((()=>r))))}getLocalViewOfDocuments(e,t,r=we()){let i=rr();return this.populateOverlays(e,i,t).next((()=>this.computeViews(e,t,i,r).next((s=>{let a=rs();return s.forEach(((c,u)=>{a=a.insert(c,u.overlayedDocument)})),a}))))}getOverlayedDocuments(e,t){let r=rr();return this.populateOverlays(e,r,t).next((()=>this.computeViews(e,t,r,we())))}populateOverlays(e,t,r){let i=[];return r.forEach((s=>{t.has(s)||i.push(s)})),this.documentOverlayCache.getOverlays(e,i).next((s=>{s.forEach(((a,c)=>{t.set(a,c)}))}))}computeViews(e,t,r,i){let s=on(),a=as(),c=(function(){return as()})();return t.forEach(((u,h)=>{let g=r.get(h.key);i.has(h.key)&&(g===void 0||g.mutation instanceof $t)?s=s.insert(h.key,h):g!==void 0?(a.set(h.key,g.mutation.getFieldMask()),cs(g.mutation,h,g.mutation.getFieldMask(),Se.now())):a.set(h.key,kt.empty())})),this.recalculateAndSaveOverlays(e,s).next((u=>(u.forEach(((h,g)=>a.set(h,g))),t.forEach(((h,g)=>c.set(h,new dl(g,a.get(h)??null)))),c)))}recalculateAndSaveOverlays(e,t){let r=as(),i=new qe(((a,c)=>a-c)),s=we();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next((a=>{for(let c of a)c.keys().forEach((u=>{let h=t.get(u);if(h===null)return;let g=r.get(u)||kt.empty();g=c.applyToLocalView(h,g),r.set(u,g);let _=(i.get(c.batchId)||we()).add(u);i=i.insert(c.batchId,_)}))})).next((()=>{let a=[],c=i.getReverseIterator();for(;c.hasNext();){let u=c.getNext(),h=u.key,g=u.value,_=sg();g.forEach((E=>{if(!s.has(E)){let A=hg(t.get(E),r.get(E));A!==null&&_.set(E,A),s=s.add(E)}})),a.push(this.documentOverlayCache.saveOverlays(e,h,_))}return j.waitFor(a)})).next((()=>r))}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.recalculateAndSaveOverlays(e,r)))}getDocumentsMatchingQuery(e,t,r,i){return(function(a){return se.isDocumentKey(a.path)&&a.collectionGroup===null&&a.filters.length===0})(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):Zm(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,r,i):this.getDocumentsMatchingCollectionQuery(e,t,r,i)}getNextDocuments(e,t,r,i){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,r,i).next((s=>{let a=i-s.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,r.largestBatchId,i-s.size):j.resolve(rr()),c=hs,u=s;return a.next((h=>j.forEach(h,((g,_)=>(c<_.largestBatchId&&(c=_.largestBatchId),s.get(g)?j.resolve():this.remoteDocumentCache.getEntry(e,g).next((E=>{u=u.insert(g,E)}))))).next((()=>this.populateOverlays(e,h,s))).next((()=>this.computeViews(e,u,h,we()))).next((g=>({batchId:c,changes:ig(g)})))))}))}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new se(t)).next((r=>{let i=rs();return r.isFoundDocument()&&(i=i.insert(r.key,r)),i}))}getDocumentsMatchingCollectionGroupQuery(e,t,r,i){let s=t.collectionGroup,a=rs();return this.indexManager.getCollectionParents(e,s).next((c=>j.forEach(c,(u=>{let h=(function(_,E){return new cr(E,null,_.explicitOrderBy.slice(),_.filters.slice(),_.limit,_.limitType,_.startAt,_.endAt)})(t,u.child(s));return this.getDocumentsMatchingCollectionQuery(e,h,r,i).next((g=>{g.forEach(((_,E)=>{a=a.insert(_,E)}))}))})).next((()=>a))))}getDocumentsMatchingCollectionQuery(e,t,r,i){let s;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,r.largestBatchId).next((a=>(s=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,s,i)))).next((a=>{s.forEach(((u,h)=>{let g=h.getKey();a.get(g)===null&&(a=a.insert(g,wt.newInvalidDocument(g)))}));let c=rs();return a.forEach(((u,h)=>{let g=s.get(u);g!==void 0&&cs(g.mutation,h,kt.empty(),Se.now()),Ta(t,h)&&(c=c.insert(u,h))})),c}))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var pl=class{constructor(e){this.serializer=e,this.Lr=new Map,this.kr=new Map}getBundleMetadata(e,t){return j.resolve(this.Lr.get(t))}saveBundleMetadata(e,t){return this.Lr.set(t.id,(function(i){return{id:i.id,version:i.version,createTime:yt(i.createTime)}})(t)),j.resolve()}getNamedQuery(e,t){return j.resolve(this.kr.get(t))}saveNamedQuery(e,t){return this.kr.set(t.name,(function(i){return{name:i.name,query:pE(i.bundledQuery),readTime:yt(i.readTime)}})(t)),j.resolve()}};/**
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
 */var ml=class{constructor(){this.overlays=new qe(se.comparator),this.qr=new Map}getOverlay(e,t){return j.resolve(this.overlays.get(t))}getOverlays(e,t){let r=rr();return j.forEach(t,(i=>this.getOverlay(e,i).next((s=>{s!==null&&r.set(i,s)})))).next((()=>r))}saveOverlays(e,t,r){return r.forEach(((i,s)=>{this.St(e,t,s)})),j.resolve()}removeOverlaysForBatchId(e,t,r){let i=this.qr.get(r);return i!==void 0&&(i.forEach((s=>this.overlays=this.overlays.remove(s))),this.qr.delete(r)),j.resolve()}getOverlaysForCollection(e,t,r){let i=rr(),s=t.length+1,a=new se(t.child("")),c=this.overlays.getIteratorFrom(a);for(;c.hasNext();){let u=c.getNext().value,h=u.getKey();if(!t.isPrefixOf(h.path))break;h.path.length===s&&u.largestBatchId>r&&i.set(u.getKey(),u)}return j.resolve(i)}getOverlaysForCollectionGroup(e,t,r,i){let s=new qe(((h,g)=>h-g)),a=this.overlays.getIterator();for(;a.hasNext();){let h=a.getNext().value;if(h.getKey().getCollectionGroup()===t&&h.largestBatchId>r){let g=s.get(h.largestBatchId);g===null&&(g=rr(),s=s.insert(h.largestBatchId,g)),g.set(h.getKey(),h)}}let c=rr(),u=s.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach(((h,g)=>c.set(h,g))),!(c.size()>=i)););return j.resolve(c)}St(e,t,r){let i=this.overlays.get(r.key);if(i!==null){let a=this.qr.get(i.largestBatchId).delete(r.key);this.qr.set(i.largestBatchId,a)}this.overlays=this.overlays.insert(r.key,new Ju(t,r));let s=this.qr.get(t);s===void 0&&(s=we(),this.qr.set(t,s)),this.qr.set(t,s.add(r.key))}};/**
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
 */var gl=class{constructor(){this.sessionToken=st.EMPTY_BYTE_STRING}getSessionToken(e){return j.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,j.resolve()}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ys=class{constructor(){this.Qr=new tt(Ke.$r),this.Ur=new tt(Ke.Kr)}isEmpty(){return this.Qr.isEmpty()}addReference(e,t){let r=new Ke(e,t);this.Qr=this.Qr.add(r),this.Ur=this.Ur.add(r)}Wr(e,t){e.forEach((r=>this.addReference(r,t)))}removeReference(e,t){this.Gr(new Ke(e,t))}zr(e,t){e.forEach((r=>this.removeReference(r,t)))}jr(e){let t=new se(new Ne([])),r=new Ke(t,e),i=new Ke(t,e+1),s=[];return this.Ur.forEachInRange([r,i],(a=>{this.Gr(a),s.push(a.key)})),s}Jr(){this.Qr.forEach((e=>this.Gr(e)))}Gr(e){this.Qr=this.Qr.delete(e),this.Ur=this.Ur.delete(e)}Hr(e){let t=new se(new Ne([])),r=new Ke(t,e),i=new Ke(t,e+1),s=we();return this.Ur.forEachInRange([r,i],(a=>{s=s.add(a.key)})),s}containsKey(e){let t=new Ke(e,0),r=this.Qr.firstAfterOrEqual(t);return r!==null&&e.isEqual(r.key)}},Ke=class{constructor(e,t){this.key=e,this.Yr=t}static $r(e,t){return se.comparator(e.key,t.key)||ye(e.Yr,t.Yr)}static Kr(e,t){return ye(e.Yr,t.Yr)||se.comparator(e.key,t.key)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _l=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.tr=1,this.Zr=new tt(Ke.$r)}checkEmpty(e){return j.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,r,i){let s=this.tr;this.tr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let a=new Hu(s,t,r,i);this.mutationQueue.push(a);for(let c of i)this.Zr=this.Zr.add(new Ke(c.key,s)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return j.resolve(a)}lookupMutationBatch(e,t){return j.resolve(this.Xr(t))}getNextMutationBatchAfterBatchId(e,t){let r=t+1,i=this.ei(r),s=i<0?0:i;return j.resolve(this.mutationQueue.length>s?this.mutationQueue[s]:null)}getHighestUnacknowledgedBatchId(){return j.resolve(this.mutationQueue.length===0?fh:this.tr-1)}getAllMutationBatches(e){return j.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let r=new Ke(t,0),i=new Ke(t,Number.POSITIVE_INFINITY),s=[];return this.Zr.forEachInRange([r,i],(a=>{let c=this.Xr(a.Yr);s.push(c)})),j.resolve(s)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new tt(ye);return t.forEach((i=>{let s=new Ke(i,0),a=new Ke(i,Number.POSITIVE_INFINITY);this.Zr.forEachInRange([s,a],(c=>{r=r.add(c.Yr)}))})),j.resolve(this.ti(r))}getAllMutationBatchesAffectingQuery(e,t){let r=t.path,i=r.length+1,s=r;se.isDocumentKey(s)||(s=s.child(""));let a=new Ke(new se(s),0),c=new tt(ye);return this.Zr.forEachWhile((u=>{let h=u.key.path;return!!r.isPrefixOf(h)&&(h.length===i&&(c=c.add(u.Yr)),!0)}),a),j.resolve(this.ti(c))}ti(e){let t=[];return e.forEach((r=>{let i=this.Xr(r);i!==null&&t.push(i)})),t}removeMutationBatch(e,t){ve(this.ni(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.Zr;return j.forEach(t.mutations,(i=>{let s=new Ke(i.key,t.batchId);return r=r.delete(s),this.referenceDelegate.markPotentiallyOrphaned(e,i.key)})).next((()=>{this.Zr=r}))}ir(e){}containsKey(e,t){let r=new Ke(t,0),i=this.Zr.firstAfterOrEqual(r);return j.resolve(t.isEqual(i&&i.key))}performConsistencyCheck(e){return this.mutationQueue.length,j.resolve()}ni(e,t){return this.ei(e)}ei(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Xr(e){let t=this.ei(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var yl=class{constructor(e){this.ri=e,this.docs=(function(){return new qe(se.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let r=t.key,i=this.docs.get(r),s=i?i.size:0,a=this.ri(t);return this.docs=this.docs.insert(r,{document:t.mutableCopy(),size:a}),this.size+=a-s,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let r=this.docs.get(t);return j.resolve(r?r.document.mutableCopy():wt.newInvalidDocument(t))}getEntries(e,t){let r=on();return t.forEach((i=>{let s=this.docs.get(i);r=r.insert(i,s?s.document.mutableCopy():wt.newInvalidDocument(i))})),j.resolve(r)}getDocumentsMatchingQuery(e,t,r,i){let s=on(),a=t.path,c=new se(a.child("__id-9223372036854775808__")),u=this.docs.getIteratorFrom(c);for(;u.hasNext();){let{key:h,value:{document:g}}=u.getNext();if(!a.isPrefixOf(h.path))break;h.path.length>a.length+1||pv(fv(g),r)<=0||(i.has(g.key)||Ta(t,g))&&(s=s.insert(g.key,g.mutableCopy()))}return j.resolve(s)}getAllFromCollectionGroup(e,t,r,i){ie(9500)}ii(e,t){return j.forEach(this.docs,(r=>t(r)))}newChangeBuffer(e){return new wl(this)}getSize(e){return j.resolve(this.size)}},wl=class extends hl{constructor(e){super(),this.Nr=e}applyChanges(e){let t=[];return this.changes.forEach(((r,i)=>{i.isValidDocument()?t.push(this.Nr.addEntry(e,i)):this.Nr.removeEntry(r)})),j.waitFor(t)}getFromCache(e,t){return this.Nr.getEntry(e,t)}getAllFromCache(e,t){return this.Nr.getEntries(e,t)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Il=class{constructor(e){this.persistence=e,this.si=new sn((t=>yh(t)),wh),this.lastRemoteSnapshotVersion=le.min(),this.highestTargetId=0,this.oi=0,this._i=new ys,this.targetCount=0,this.ai=_s.ur()}forEachTarget(e,t){return this.si.forEach(((r,i)=>t(i))),j.resolve()}getLastRemoteSnapshotVersion(e){return j.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return j.resolve(this.oi)}allocateTargetId(e){return this.highestTargetId=this.ai.next(),j.resolve(this.highestTargetId)}setTargetsMetadata(e,t,r){return r&&(this.lastRemoteSnapshotVersion=r),t>this.oi&&(this.oi=t),j.resolve()}Pr(e){this.si.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this.ai=new _s(t),this.highestTargetId=t),e.sequenceNumber>this.oi&&(this.oi=e.sequenceNumber)}addTargetData(e,t){return this.Pr(t),this.targetCount+=1,j.resolve()}updateTargetData(e,t){return this.Pr(t),j.resolve()}removeTargetData(e,t){return this.si.delete(t.target),this._i.jr(t.targetId),this.targetCount-=1,j.resolve()}removeTargets(e,t,r){let i=0,s=[];return this.si.forEach(((a,c)=>{c.sequenceNumber<=t&&r.get(c.targetId)===null&&(this.si.delete(a),s.push(this.removeMatchingKeysForTargetId(e,c.targetId)),i++)})),j.waitFor(s).next((()=>i))}getTargetCount(e){return j.resolve(this.targetCount)}getTargetData(e,t){let r=this.si.get(t)||null;return j.resolve(r)}addMatchingKeys(e,t,r){return this._i.Wr(t,r),j.resolve()}removeMatchingKeys(e,t,r){this._i.zr(t,r);let i=this.persistence.referenceDelegate,s=[];return i&&t.forEach((a=>{s.push(i.markPotentiallyOrphaned(e,a))})),j.waitFor(s)}removeMatchingKeysForTargetId(e,t){return this._i.jr(t),j.resolve()}getMatchingKeysForTargetId(e,t){let r=this._i.Hr(t);return j.resolve(r)}containsKey(e,t){return j.resolve(this._i.containsKey(t))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ta=class{constructor(e,t){this.ui={},this.overlays={},this.ci=new zr(0),this.li=!1,this.li=!0,this.hi=new gl,this.referenceDelegate=e(this),this.Pi=new Il(this),this.indexManager=new ol,this.remoteDocumentCache=(function(i){return new yl(i)})((r=>this.referenceDelegate.Ti(r))),this.serializer=new sl(t),this.Ii=new pl(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.li=!1,Promise.resolve()}get started(){return this.li}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new ml,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let r=this.ui[e.toKey()];return r||(r=new _l(t,this.referenceDelegate),this.ui[e.toKey()]=r),r}getGlobalsCache(){return this.hi}getTargetCache(){return this.Pi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ii}runTransaction(e,t,r){Y("MemoryPersistence","Starting transaction:",e);let i=new vl(this.ci.next());return this.referenceDelegate.Ei(),r(i).next((s=>this.referenceDelegate.di(i).next((()=>s)))).toPromise().then((s=>(i.raiseOnCommittedEvent(),s)))}Ai(e,t){return j.or(Object.values(this.ui).map((r=>()=>r.containsKey(e,t))))}},vl=class extends Du{constructor(e){super(),this.currentSequenceNumber=e}},El=class n{constructor(e){this.persistence=e,this.Ri=new ys,this.Vi=null}static mi(e){return new n(e)}get fi(){if(this.Vi)return this.Vi;throw ie(60996)}addReference(e,t,r){return this.Ri.addReference(r,t),this.fi.delete(r.toString()),j.resolve()}removeReference(e,t,r){return this.Ri.removeReference(r,t),this.fi.add(r.toString()),j.resolve()}markPotentiallyOrphaned(e,t){return this.fi.add(t.toString()),j.resolve()}removeTarget(e,t){this.Ri.jr(t.targetId).forEach((i=>this.fi.add(i.toString())));let r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,t.targetId).next((i=>{i.forEach((s=>this.fi.add(s.toString())))})).next((()=>r.removeTargetData(e,t)))}Ei(){this.Vi=new Set}di(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return j.forEach(this.fi,(r=>{let i=se.fromPath(r);return this.gi(e,i).next((s=>{s||t.removeEntry(i,le.min())}))})).next((()=>(this.Vi=null,t.apply(e))))}updateLimboDocument(e,t){return this.gi(e,t).next((r=>{r?this.fi.delete(t.toString()):this.fi.add(t.toString())}))}Ti(e){return 0}gi(e,t){return j.or([()=>j.resolve(this.Ri.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ai(e,t)])}},na=class n{constructor(e,t){this.persistence=e,this.pi=new sn((r=>yv(r.path)),((r,i)=>r.isEqual(i))),this.garbageCollector=gE(this,t)}static mi(e,t){return new n(e,t)}Ei(){}di(e){return j.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}gr(e){let t=this.wr(e);return this.persistence.getTargetCache().getTargetCount(e).next((r=>t.next((i=>r+i))))}wr(e){let t=0;return this.pr(e,(r=>{t++})).next((()=>t))}pr(e,t){return j.forEach(this.pi,((r,i)=>this.br(e,r,i).next((s=>s?j.resolve():t(i)))))}removeTargets(e,t,r){return this.persistence.getTargetCache().removeTargets(e,t,r)}removeOrphanedDocuments(e,t){let r=0,i=this.persistence.getRemoteDocumentCache(),s=i.newChangeBuffer();return i.ii(e,(a=>this.br(e,a,t).next((c=>{c||(r++,s.removeEntry(a,le.min()))})))).next((()=>s.apply(e))).next((()=>r))}markPotentiallyOrphaned(e,t){return this.pi.set(t,e.currentSequenceNumber),j.resolve()}removeTarget(e,t){let r=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,t,r){return this.pi.set(r,e.currentSequenceNumber),j.resolve()}removeReference(e,t,r){return this.pi.set(r,e.currentSequenceNumber),j.resolve()}updateLimboDocument(e,t){return this.pi.set(t,e.currentSequenceNumber),j.resolve()}Ti(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=Vo(e.data.value)),t}br(e,t,r){return j.or([()=>this.persistence.Ai(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{let i=this.pi.get(t);return j.resolve(i!==void 0&&i>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var Tl=class n{constructor(e,t,r,i){this.targetId=e,this.fromCache=t,this.Es=r,this.ds=i}static As(e,t){let r=we(),i=we();for(let s of t.docChanges)switch(s.type){case 0:r=r.add(s.doc.key);break;case 1:i=i.add(s.doc.key)}return new n(e,t.fromCache,r,i)}};/**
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
 */var bl=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};/**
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
 */var Al=class{constructor(){this.Rs=!1,this.Vs=!1,this.fs=100,this.gs=(function(){return Pf()?8:gv(rt())>0?6:4})()}initialize(e,t){this.ps=e,this.indexManager=t,this.Rs=!0}getDocumentsMatchingQuery(e,t,r,i){let s={result:null};return this.ys(e,t).next((a=>{s.result=a})).next((()=>{if(!s.result)return this.ws(e,t,i,r).next((a=>{s.result=a}))})).next((()=>{if(s.result)return;let a=new bl;return this.Ss(e,t,a).next((c=>{if(s.result=c,this.Vs)return this.bs(e,t,a,c.size)}))})).next((()=>s.result))}bs(e,t,r,i){return r.documentReadCount<this.fs?(Vr()<=ge.DEBUG&&Y("QueryEngine","SDK will not create cache indexes for query:",Mr(t),"since it only creates cache indexes for collection contains","more than or equal to",this.fs,"documents"),j.resolve()):(Vr()<=ge.DEBUG&&Y("QueryEngine","Query:",Mr(t),"scans",r.documentReadCount,"local documents and returns",i,"documents as results."),r.documentReadCount>this.gs*i?(Vr()<=ge.DEBUG&&Y("QueryEngine","The SDK decides to create cache indexes for query:",Mr(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,zt(t))):j.resolve())}ys(e,t){if(Hp(t))return j.resolve(null);let r=zt(t);return this.indexManager.getIndexType(e,r).next((i=>i===0?null:(t.limit!==null&&i===1&&(t=Ku(t,null,"F"),r=zt(t)),this.indexManager.getDocumentsMatchingTarget(e,r).next((s=>{let a=we(...s);return this.ps.getDocuments(e,a).next((c=>this.indexManager.getMinOffset(e,r).next((u=>{let h=this.Ds(t,c);return this.Cs(t,h,a,u.readTime)?this.ys(e,Ku(t,null,"F")):this.vs(e,h,t,u)}))))})))))}ws(e,t,r,i){return Hp(t)||i.isEqual(le.min())?j.resolve(null):this.ps.getDocuments(e,r).next((s=>{let a=this.Ds(t,s);return this.Cs(t,a,r,i)?j.resolve(null):(Vr()<=ge.DEBUG&&Y("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),Mr(t)),this.vs(e,a,t,dv(i,hs)).next((c=>c)))}))}Ds(e,t){let r=new tt(ng(e));return t.forEach(((i,s)=>{Ta(e,s)&&(r=r.add(s))})),r}Cs(e,t,r,i){if(e.limit===null)return!1;if(r.size!==t.size)return!0;let s=e.limitType==="F"?t.last():t.first();return!!s&&(s.hasPendingWrites||s.version.compareTo(i)>0)}Ss(e,t,r){return Vr()<=ge.DEBUG&&Y("QueryEngine","Using full collection scan to execute query:",Mr(t)),this.ps.getDocumentsMatchingQuery(e,t,ar.min(),r)}vs(e,t,r,i){return this.ps.getDocumentsMatchingQuery(e,r,i).next((s=>(t.forEach((a=>{s=s.insert(a.key,a)})),s)))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Eh="LocalStore",_E=3e8,Sl=class{constructor(e,t,r,i){this.persistence=e,this.Fs=t,this.serializer=i,this.Ms=new qe(ye),this.xs=new sn((s=>yh(s)),wh),this.Os=new Map,this.Ns=e.getRemoteDocumentCache(),this.Pi=e.getTargetCache(),this.Ii=e.getBundleCache(),this.Bs(r)}Bs(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new fl(this.Ns,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Ns.setIndexManager(this.indexManager),this.Fs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(t=>e.collect(t,this.Ms)))}};function yE(n,e,t,r){return new Sl(n,e,t,r)}async function Ag(n,e){let t=ce(n);return await t.persistence.runTransaction("Handle user change","readonly",(r=>{let i;return t.mutationQueue.getAllMutationBatches(r).next((s=>(i=s,t.Bs(e),t.mutationQueue.getAllMutationBatches(r)))).next((s=>{let a=[],c=[],u=we();for(let h of i){a.push(h.batchId);for(let g of h.mutations)u=u.add(g.key)}for(let h of s){c.push(h.batchId);for(let g of h.mutations)u=u.add(g.key)}return t.localDocuments.getDocuments(r,u).next((h=>({Ls:h,removedBatchIds:a,addedBatchIds:c})))}))}))}function wE(n,e){let t=ce(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",(r=>{let i=e.batch.keys(),s=t.Ns.newChangeBuffer({trackRemovals:!0});return(function(c,u,h,g){let _=h.batch,E=_.keys(),A=j.resolve();return E.forEach((S=>{A=A.next((()=>g.getEntry(u,S))).next((D=>{let P=h.docVersions.get(S);ve(P!==null,48541),D.version.compareTo(P)<0&&(_.applyToRemoteDocument(D,h),D.isValidDocument()&&(D.setReadTime(h.commitVersion),g.addEntry(D)))}))})),A.next((()=>c.mutationQueue.removeMutationBatch(u,_)))})(t,r,e,s).next((()=>s.apply(r))).next((()=>t.mutationQueue.performConsistencyCheck(r))).next((()=>t.documentOverlayCache.removeOverlaysForBatchId(r,i,e.batch.batchId))).next((()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,(function(c){let u=we();for(let h=0;h<c.mutationResults.length;++h)c.mutationResults[h].transformResults.length>0&&(u=u.add(c.batch.mutations[h].key));return u})(e)))).next((()=>t.localDocuments.getDocuments(r,i)))}))}function Sg(n){let e=ce(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(t=>e.Pi.getLastRemoteSnapshotVersion(t)))}function IE(n,e){let t=ce(n),r=e.snapshotVersion,i=t.Ms;return t.persistence.runTransaction("Apply remote event","readwrite-primary",(s=>{let a=t.Ns.newChangeBuffer({trackRemovals:!0});i=t.Ms;let c=[];e.targetChanges.forEach(((g,_)=>{let E=i.get(_);if(!E)return;c.push(t.Pi.removeMatchingKeys(s,g.removedDocuments,_).next((()=>t.Pi.addMatchingKeys(s,g.addedDocuments,_))));let A=E.withSequenceNumber(s.currentSequenceNumber);e.targetMismatches.get(_)!==null?A=A.withResumeToken(st.EMPTY_BYTE_STRING,le.min()).withLastLimboFreeSnapshotVersion(le.min()):g.resumeToken.approximateByteSize()>0&&(A=A.withResumeToken(g.resumeToken,r)),i=i.insert(_,A),(function(D,P,U){return D.resumeToken.approximateByteSize()===0||P.snapshotVersion.toMicroseconds()-D.snapshotVersion.toMicroseconds()>=_E?!0:U.addedDocuments.size+U.modifiedDocuments.size+U.removedDocuments.size>0})(E,A,g)&&c.push(t.Pi.updateTargetData(s,A))}));let u=on(),h=we();if(e.documentUpdates.forEach((g=>{e.resolvedLimboDocuments.has(g)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(s,g))})),c.push(vE(s,a,e.documentUpdates).next((g=>{u=g.ks,h=g.qs}))),!r.isEqual(le.min())){let g=t.Pi.getLastRemoteSnapshotVersion(s).next((_=>t.Pi.setTargetsMetadata(s,s.currentSequenceNumber,r)));c.push(g)}return j.waitFor(c).next((()=>a.apply(s))).next((()=>t.localDocuments.getLocalViewOfDocuments(s,u,h))).next((()=>u))})).then((s=>(t.Ms=i,s)))}function vE(n,e,t){let r=we(),i=we();return t.forEach((s=>r=r.add(s))),e.getEntries(n,r).next((s=>{let a=on();return t.forEach(((c,u)=>{let h=s.get(c);u.isFoundDocument()!==h.isFoundDocument()&&(i=i.add(c)),u.isNoDocument()&&u.version.isEqual(le.min())?(e.removeEntry(c,u.readTime),a=a.insert(c,u)):!h.isValidDocument()||u.version.compareTo(h.version)>0||u.version.compareTo(h.version)===0&&h.hasPendingWrites?(e.addEntry(u),a=a.insert(c,u)):Y(Eh,"Ignoring outdated watch update for ",c,". Current version:",h.version," Watch version:",u.version)})),{ks:a,qs:i}}))}function EE(n,e){let t=ce(n);return t.persistence.runTransaction("Get next mutation batch","readonly",(r=>(e===void 0&&(e=fh),t.mutationQueue.getNextMutationBatchAfterBatchId(r,e))))}function TE(n,e){let t=ce(n);return t.persistence.runTransaction("Allocate target","readwrite",(r=>{let i;return t.Pi.getTargetData(r,e).next((s=>s?(i=s,j.resolve(i)):t.Pi.allocateTargetId(r).next((a=>(i=new gs(e,a,"TargetPurposeListen",r.currentSequenceNumber),t.Pi.addTargetData(r,i).next((()=>i)))))))})).then((r=>{let i=t.Ms.get(r.targetId);return(i===null||r.snapshotVersion.compareTo(i.snapshotVersion)>0)&&(t.Ms=t.Ms.insert(r.targetId,r),t.xs.set(e,r.targetId)),r}))}async function Rl(n,e,t){let r=ce(n),i=r.Ms.get(e),s=t?"readwrite":"readwrite-primary";try{t||await r.persistence.runTransaction("Release target",s,(a=>r.persistence.referenceDelegate.removeTarget(a,i)))}catch(a){if(!oi(a))throw a;Y(Eh,`Failed to update sequence numbers for target ${e}: ${a}`)}r.Ms=r.Ms.remove(e),r.xs.delete(i.target)}function om(n,e,t){let r=ce(n),i=le.min(),s=we();return r.persistence.runTransaction("Execute query","readwrite",(a=>(function(u,h,g){let _=ce(u),E=_.xs.get(g);return E!==void 0?j.resolve(_.Ms.get(E)):_.Pi.getTargetData(h,g)})(r,a,zt(e)).next((c=>{if(c)return i=c.lastLimboFreeSnapshotVersion,r.Pi.getMatchingKeysForTargetId(a,c.targetId).next((u=>{s=u}))})).next((()=>r.Fs.getDocumentsMatchingQuery(a,e,t?i:le.min(),t?s:we()))).next((c=>(bE(r,Mv(e),c),{documents:c,Qs:s})))))}function bE(n,e,t){let r=n.Os.get(e)||le.min();t.forEach(((i,s)=>{s.readTime.compareTo(r)>0&&(r=s.readTime)})),n.Os.set(e,r)}/**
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
 */var ra=class{constructor(){this.activeTargetIds=jv()}zs(e){this.activeTargetIds=this.activeTargetIds.add(e)}js(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Gs(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}};var Pl=class{constructor(){this.Mo=new ra,this.xo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,r){}addLocalQueryTarget(e,t=!0){return t&&this.Mo.zs(e),this.xo[e]||"not-current"}updateQueryState(e,t,r){this.xo[e]=t}removeLocalQueryTarget(e){this.Mo.js(e)}isLocalQueryTarget(e){return this.Mo.activeTargetIds.has(e)}clearQueryState(e){delete this.xo[e]}getAllActiveQueryTargets(){return this.Mo.activeTargetIds}isActiveQueryTarget(e){return this.Mo.activeTargetIds.has(e)}start(){return this.Mo=new ra,Promise.resolve()}handleUserChange(e,t,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};/**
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
 */var kl=class{Oo(e){}shutdown(){}};/**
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
 */var am="ConnectivityMonitor",ia=class{constructor(){this.No=()=>this.Bo(),this.Lo=()=>this.ko(),this.qo=[],this.Qo()}Oo(e){this.qo.push(e)}shutdown(){window.removeEventListener("online",this.No),window.removeEventListener("offline",this.Lo)}Qo(){window.addEventListener("online",this.No),window.addEventListener("offline",this.Lo)}Bo(){Y(am,"Network connectivity changed: AVAILABLE");for(let e of this.qo)e(0)}ko(){Y(am,"Network connectivity changed: UNAVAILABLE");for(let e of this.qo)e(1)}static v(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};/**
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
 */var Oo=null;function Cl(){return Oo===null?Oo=(function(){return 268435456+Math.round(2147483648*Math.random())})():Oo++,"0x"+Oo.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Iu="RestConnection",AE={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"},Dl=class{get $o(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.Uo=t+"://"+e.host,this.Ko=`projects/${r}/databases/${i}`,this.Wo=this.databaseId.database===zo?`project_id=${r}`:`project_id=${r}&database_id=${i}`}Go(e,t,r,i,s){let a=Cl(),c=this.zo(e,t.toUriEncodedString());Y(Iu,`Sending RPC '${e}' ${a}:`,c,r);let u={"google-cloud-resource-prefix":this.Ko,"x-goog-request-params":this.Wo};this.jo(u,i,s);let{host:h}=new URL(c),g=Kn(h);return this.Jo(e,c,u,r,g).then((_=>(Y(Iu,`Received RPC '${e}' ${a}: `,_),_)),(_=>{throw qr(Iu,`RPC '${e}' ${a} failed with error: `,_,"url: ",c,"request:",r),_}))}Ho(e,t,r,i,s,a){return this.Go(e,t,r,i,s)}jo(e,t,r){e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+ii})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach(((i,s)=>e[s]=i)),r&&r.headers.forEach(((i,s)=>e[s]=i))}zo(e,t){let r=AE[e];return`${this.Uo}/v1/${t}:${r}`}terminate(){}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Nl=class{constructor(e){this.Yo=e.Yo,this.Zo=e.Zo}Xo(e){this.e_=e}t_(e){this.n_=e}r_(e){this.i_=e}onMessage(e){this.s_=e}close(){this.Zo()}send(e){this.Yo(e)}o_(){this.e_()}__(){this.n_()}a_(e){this.i_(e)}u_(e){this.s_(e)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var it="WebChannelConnection",xl=class extends Dl{constructor(e){super(e),this.c_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}Jo(e,t,r,i,s){let a=Cl();return new Promise(((c,u)=>{let h=new pu;h.setWithCredentials(!0),h.listenOnce(mu.COMPLETE,(()=>{try{switch(h.getLastErrorCode()){case ns.NO_ERROR:let _=h.getResponseJson();Y(it,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(_)),c(_);break;case ns.TIMEOUT:Y(it,`RPC '${e}' ${a} timed out`),u(new Q(q.DEADLINE_EXCEEDED,"Request time out"));break;case ns.HTTP_ERROR:let E=h.getStatus();if(Y(it,`RPC '${e}' ${a} failed with status:`,E,"response text:",h.getResponseText()),E>0){let A=h.getResponseJson();Array.isArray(A)&&(A=A[0]);let S=A?.error;if(S&&S.status&&S.message){let D=(function(U){let R=U.toLowerCase().replace(/_/g,"-");return Object.values(q).indexOf(R)>=0?R:q.UNKNOWN})(S.status);u(new Q(D,S.message))}else u(new Q(q.UNKNOWN,"Server responded with status "+h.getStatus()))}else u(new Q(q.UNAVAILABLE,"Connection failed."));break;default:ie(9055,{l_:e,streamId:a,h_:h.getLastErrorCode(),P_:h.getLastError()})}}finally{Y(it,`RPC '${e}' ${a} completed.`)}}));let g=JSON.stringify(i);Y(it,`RPC '${e}' ${a} sending request:`,i),h.send(t,"POST",g,r,15)}))}T_(e,t,r){let i=Cl(),s=[this.Uo,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=yu(),c=_u(),u={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},h=this.longPollingOptions.timeoutSeconds;h!==void 0&&(u.longPollingTimeout=Math.round(1e3*h)),this.useFetchStreams&&(u.useFetchStreams=!0),this.jo(u.initMessageHeaders,t,r),u.encodeInitMessageHeaders=!0;let g=s.join("");Y(it,`Creating RPC '${e}' stream ${i}: ${g}`,u);let _=a.createWebChannel(g,u);this.I_(_);let E=!1,A=!1,S=new Nl({Yo:P=>{A?Y(it,`Not sending because RPC '${e}' stream ${i} is closed:`,P):(E||(Y(it,`Opening RPC '${e}' stream ${i} transport.`),_.open(),E=!0),Y(it,`RPC '${e}' stream ${i} sending:`,P),_.send(P))},Zo:()=>_.close()}),D=(P,U,R)=>{P.listen(U,(V=>{try{R(V)}catch(C){setTimeout((()=>{throw C}),0)}}))};return D(_,Or.EventType.OPEN,(()=>{A||(Y(it,`RPC '${e}' stream ${i} transport opened.`),S.o_())})),D(_,Or.EventType.CLOSE,(()=>{A||(A=!0,Y(it,`RPC '${e}' stream ${i} transport closed`),S.a_(),this.E_(_))})),D(_,Or.EventType.ERROR,(P=>{A||(A=!0,qr(it,`RPC '${e}' stream ${i} transport errored. Name:`,P.name,"Message:",P.message),S.a_(new Q(q.UNAVAILABLE,"The operation could not be completed")))})),D(_,Or.EventType.MESSAGE,(P=>{if(!A){let U=P.data[0];ve(!!U,16349);let R=U,V=R?.error||R[0]?.error;if(V){Y(it,`RPC '${e}' stream ${i} received error:`,V);let C=V.status,x=(function(d){let f=$e[d];if(f!==void 0)return pg(f)})(C),I=V.message;x===void 0&&(x=q.INTERNAL,I="Unknown error status: "+C+" with message "+V.message),A=!0,S.a_(new Q(x,I)),_.close()}else Y(it,`RPC '${e}' stream ${i} received:`,U),S.u_(U)}})),D(c,gu.STAT_EVENT,(P=>{P.stat===Do.PROXY?Y(it,`RPC '${e}' stream ${i} detected buffering proxy`):P.stat===Do.NOPROXY&&Y(it,`RPC '${e}' stream ${i} detected no buffering proxy`)})),setTimeout((()=>{S.__()}),0),S}terminate(){this.c_.forEach((e=>e.close())),this.c_=[]}I_(e){this.c_.push(e)}E_(e){this.c_=this.c_.filter((t=>t===e))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */function vu(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ba(n){return new tl(n,!0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ws=class{constructor(e,t,r=1e3,i=1.5,s=6e4){this.Mi=e,this.timerId=t,this.d_=r,this.A_=i,this.R_=s,this.V_=0,this.m_=null,this.f_=Date.now(),this.reset()}reset(){this.V_=0}g_(){this.V_=this.R_}p_(e){this.cancel();let t=Math.floor(this.V_+this.y_()),r=Math.max(0,Date.now()-this.f_),i=Math.max(0,t-r);i>0&&Y("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.V_} ms, delay with jitter: ${t} ms, last attempt: ${r} ms ago)`),this.m_=this.Mi.enqueueAfterDelay(this.timerId,i,(()=>(this.f_=Date.now(),e()))),this.V_*=this.A_,this.V_<this.d_&&(this.V_=this.d_),this.V_>this.R_&&(this.V_=this.R_)}w_(){this.m_!==null&&(this.m_.skipDelay(),this.m_=null)}cancel(){this.m_!==null&&(this.m_.cancel(),this.m_=null)}y_(){return(Math.random()-.5)*this.V_}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var cm="PersistentStream",sa=class{constructor(e,t,r,i,s,a,c,u){this.Mi=e,this.S_=r,this.b_=i,this.connection=s,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=c,this.listener=u,this.state=0,this.D_=0,this.C_=null,this.v_=null,this.stream=null,this.F_=0,this.M_=new ws(e,t)}x_(){return this.state===1||this.state===5||this.O_()}O_(){return this.state===2||this.state===3}start(){this.F_=0,this.state!==4?this.auth():this.N_()}async stop(){this.x_()&&await this.close(0)}B_(){this.state=0,this.M_.reset()}L_(){this.O_()&&this.C_===null&&(this.C_=this.Mi.enqueueAfterDelay(this.S_,6e4,(()=>this.k_())))}q_(e){this.Q_(),this.stream.send(e)}async k_(){if(this.O_())return this.close(0)}Q_(){this.C_&&(this.C_.cancel(),this.C_=null)}U_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.Q_(),this.U_(),this.M_.cancel(),this.D_++,e!==4?this.M_.reset():t&&t.code===q.RESOURCE_EXHAUSTED?(tn(t.toString()),tn("Using maximum backoff delay to prevent overloading the backend."),this.M_.g_()):t&&t.code===q.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.K_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.r_(t)}K_(){}auth(){this.state=1;let e=this.W_(this.D_),t=this.D_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([r,i])=>{this.D_===t&&this.G_(r,i)}),(r=>{e((()=>{let i=new Q(q.UNKNOWN,"Fetching auth token failed: "+r.message);return this.z_(i)}))}))}G_(e,t){let r=this.W_(this.D_);this.stream=this.j_(e,t),this.stream.Xo((()=>{r((()=>this.listener.Xo()))})),this.stream.t_((()=>{r((()=>(this.state=2,this.v_=this.Mi.enqueueAfterDelay(this.b_,1e4,(()=>(this.O_()&&(this.state=3),Promise.resolve()))),this.listener.t_())))})),this.stream.r_((i=>{r((()=>this.z_(i)))})),this.stream.onMessage((i=>{r((()=>++this.F_==1?this.J_(i):this.onNext(i)))}))}N_(){this.state=5,this.M_.p_((async()=>{this.state=0,this.start()}))}z_(e){return Y(cm,`close with error: ${e}`),this.stream=null,this.close(4,e)}W_(e){return t=>{this.Mi.enqueueAndForget((()=>this.D_===e?t():(Y(cm,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}},Ol=class extends sa{constructor(e,t,r,i,s,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,r,i,a),this.serializer=s}j_(e,t){return this.connection.T_("Listen",e,t)}J_(e){return this.onNext(e)}onNext(e){this.M_.reset();let t=iE(this.serializer,e),r=(function(s){if(!("targetChange"in s))return le.min();let a=s.targetChange;return a.targetIds&&a.targetIds.length?le.min():a.readTime?yt(a.readTime):le.min()})(e);return this.listener.H_(t,r)}Y_(e){let t={};t.database=il(this.serializer),t.addTarget=(function(s,a){let c,u=a.target;if(c=Gu(u)?{documents:oE(s,u)}:{query:Ig(s,u).ft},c.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){c.resumeToken=mg(s,a.resumeToken);let h=nl(s,a.expectedCount);h!==null&&(c.expectedCount=h)}else if(a.snapshotVersion.compareTo(le.min())>0){c.readTime=Xo(s,a.snapshotVersion.toTimestamp());let h=nl(s,a.expectedCount);h!==null&&(c.expectedCount=h)}return c})(this.serializer,e);let r=uE(this.serializer,e);r&&(t.labels=r),this.q_(t)}Z_(e){let t={};t.database=il(this.serializer),t.removeTarget=e,this.q_(t)}},Vl=class extends sa{constructor(e,t,r,i,s,a){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,r,i,a),this.serializer=s}get X_(){return this.F_>0}start(){this.lastStreamToken=void 0,super.start()}K_(){this.X_&&this.ea([])}j_(e,t){return this.connection.T_("Write",e,t)}J_(e){return ve(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,ve(!e.writeResults||e.writeResults.length===0,55816),this.listener.ta()}onNext(e){ve(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.M_.reset();let t=sE(e.writeResults,e.commitTime),r=yt(e.commitTime);return this.listener.na(r,t)}ra(){let e={};e.database=il(this.serializer),this.q_(e)}ea(e){let t={streamToken:this.lastStreamToken,writes:e.map((r=>wg(this.serializer,r)))};this.q_(t)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ml=class{},Ll=class extends Ml{constructor(e,t,r,i){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=i,this.ia=!1}sa(){if(this.ia)throw new Q(q.FAILED_PRECONDITION,"The client has already been terminated.")}Go(e,t,r,i){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([s,a])=>this.connection.Go(e,rl(t,r),i,s,a))).catch((s=>{throw s.name==="FirebaseError"?(s.code===q.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),s):new Q(q.UNKNOWN,s.toString())}))}Ho(e,t,r,i,s){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([a,c])=>this.connection.Ho(e,rl(t,r),i,a,c,s))).catch((a=>{throw a.name==="FirebaseError"?(a.code===q.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new Q(q.UNKNOWN,a.toString())}))}terminate(){this.ia=!0,this.connection.terminate()}},Fl=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.oa=0,this._a=null,this.aa=!0}ua(){this.oa===0&&(this.ca("Unknown"),this._a=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this._a=null,this.la("Backend didn't respond within 10 seconds."),this.ca("Offline"),Promise.resolve()))))}ha(e){this.state==="Online"?this.ca("Unknown"):(this.oa++,this.oa>=1&&(this.Pa(),this.la(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ca("Offline")))}set(e){this.Pa(),this.oa=0,e==="Online"&&(this.aa=!1),this.ca(e)}ca(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}la(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.aa?(tn(t),this.aa=!1):Y("OnlineStateTracker",t)}Pa(){this._a!==null&&(this._a.cancel(),this._a=null)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dr="RemoteStore",Ul=class{constructor(e,t,r,i,s){this.localStore=e,this.datastore=t,this.asyncQueue=r,this.remoteSyncer={},this.Ta=[],this.Ia=new Map,this.Ea=new Set,this.da=[],this.Aa=s,this.Aa.Oo((a=>{r.enqueueAndForget((async()=>{gr(this)&&(Y(dr,"Restarting streams for network reachability change."),await(async function(u){let h=ce(u);h.Ea.add(4),await Rs(h),h.Ra.set("Unknown"),h.Ea.delete(4),await Aa(h)})(this))}))})),this.Ra=new Fl(r,i)}};async function Aa(n){if(gr(n))for(let e of n.da)await e(!0)}async function Rs(n){for(let e of n.da)await e(!1)}function Rg(n,e){let t=ce(n);t.Ia.has(e.targetId)||(t.Ia.set(e.targetId,e),Sh(t)?Ah(t):ai(t).O_()&&bh(t,e))}function Th(n,e){let t=ce(n),r=ai(t);t.Ia.delete(e),r.O_()&&Pg(t,e),t.Ia.size===0&&(r.O_()?r.L_():gr(t)&&t.Ra.set("Unknown"))}function bh(n,e){if(n.Va.Ue(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(le.min())>0){let t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}ai(n).Y_(e)}function Pg(n,e){n.Va.Ue(e),ai(n).Z_(e)}function Ah(n){n.Va=new el({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),At:e=>n.Ia.get(e)||null,ht:()=>n.datastore.serializer.databaseId}),ai(n).start(),n.Ra.ua()}function Sh(n){return gr(n)&&!ai(n).x_()&&n.Ia.size>0}function gr(n){return ce(n).Ea.size===0}function kg(n){n.Va=void 0}async function SE(n){n.Ra.set("Online")}async function RE(n){n.Ia.forEach(((e,t)=>{bh(n,e)}))}async function PE(n,e){kg(n),Sh(n)?(n.Ra.ha(e),Ah(n)):n.Ra.set("Unknown")}async function kE(n,e,t){if(n.Ra.set("Online"),e instanceof Jo&&e.state===2&&e.cause)try{await(async function(i,s){let a=s.cause;for(let c of s.targetIds)i.Ia.has(c)&&(await i.remoteSyncer.rejectListen(c,a),i.Ia.delete(c),i.Va.removeTarget(c))})(n,e)}catch(r){Y(dr,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await oa(n,r)}else if(e instanceof Ur?n.Va.Ze(e):e instanceof Qo?n.Va.st(e):n.Va.tt(e),!t.isEqual(le.min()))try{let r=await Sg(n.localStore);t.compareTo(r)>=0&&await(function(s,a){let c=s.Va.Tt(a);return c.targetChanges.forEach(((u,h)=>{if(u.resumeToken.approximateByteSize()>0){let g=s.Ia.get(h);g&&s.Ia.set(h,g.withResumeToken(u.resumeToken,a))}})),c.targetMismatches.forEach(((u,h)=>{let g=s.Ia.get(u);if(!g)return;s.Ia.set(u,g.withResumeToken(st.EMPTY_BYTE_STRING,g.snapshotVersion)),Pg(s,u);let _=new gs(g.target,u,h,g.sequenceNumber);bh(s,_)})),s.remoteSyncer.applyRemoteEvent(c)})(n,t)}catch(r){Y(dr,"Failed to raise snapshot:",r),await oa(n,r)}}async function oa(n,e,t){if(!oi(e))throw e;n.Ea.add(1),await Rs(n),n.Ra.set("Offline"),t||(t=()=>Sg(n.localStore)),n.asyncQueue.enqueueRetryable((async()=>{Y(dr,"Retrying IndexedDB access"),await t(),n.Ea.delete(1),await Aa(n)}))}function Cg(n,e){return e().catch((t=>oa(n,t,e)))}async function Sa(n){let e=ce(n),t=Dn(e),r=e.Ta.length>0?e.Ta[e.Ta.length-1].batchId:fh;for(;CE(e);)try{let i=await EE(e.localStore,r);if(i===null){e.Ta.length===0&&t.L_();break}r=i.batchId,DE(e,i)}catch(i){await oa(e,i)}Dg(e)&&Ng(e)}function CE(n){return gr(n)&&n.Ta.length<10}function DE(n,e){n.Ta.push(e);let t=Dn(n);t.O_()&&t.X_&&t.ea(e.mutations)}function Dg(n){return gr(n)&&!Dn(n).x_()&&n.Ta.length>0}function Ng(n){Dn(n).start()}async function NE(n){Dn(n).ra()}async function xE(n){let e=Dn(n);for(let t of n.Ta)e.ea(t.mutations)}async function OE(n,e,t){let r=n.Ta.shift(),i=Qu.from(r,e,t);await Cg(n,(()=>n.remoteSyncer.applySuccessfulWrite(i))),await Sa(n)}async function VE(n,e){e&&Dn(n).X_&&await(async function(r,i){if((function(a){return fg(a)&&a!==q.ABORTED})(i.code)){let s=r.Ta.shift();Dn(r).B_(),await Cg(r,(()=>r.remoteSyncer.rejectFailedWrite(s.batchId,i))),await Sa(r)}})(n,e),Dg(n)&&Ng(n)}async function um(n,e){let t=ce(n);t.asyncQueue.verifyOperationInProgress(),Y(dr,"RemoteStore received new credentials");let r=gr(t);t.Ea.add(3),await Rs(t),r&&t.Ra.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ea.delete(3),await Aa(t)}async function ME(n,e){let t=ce(n);e?(t.Ea.delete(2),await Aa(t)):e||(t.Ea.add(2),await Rs(t),t.Ra.set("Unknown"))}function ai(n){return n.ma||(n.ma=(function(t,r,i){let s=ce(t);return s.sa(),new Ol(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)})(n.datastore,n.asyncQueue,{Xo:SE.bind(null,n),t_:RE.bind(null,n),r_:PE.bind(null,n),H_:kE.bind(null,n)}),n.da.push((async e=>{e?(n.ma.B_(),Sh(n)?Ah(n):n.Ra.set("Unknown")):(await n.ma.stop(),kg(n))}))),n.ma}function Dn(n){return n.fa||(n.fa=(function(t,r,i){let s=ce(t);return s.sa(),new Vl(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)})(n.datastore,n.asyncQueue,{Xo:()=>Promise.resolve(),t_:NE.bind(null,n),r_:VE.bind(null,n),ta:xE.bind(null,n),na:OE.bind(null,n)}),n.da.push((async e=>{e?(n.fa.B_(),await Sa(n)):(await n.fa.stop(),n.Ta.length>0&&(Y(dr,`Stopping write stream with ${n.Ta.length} pending writes`),n.Ta=[]))}))),n.fa}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Bl=class n{constructor(e,t,r,i,s){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=r,this.op=i,this.removalCallback=s,this.deferred=new mt,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((a=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,t,r,i,s){let a=Date.now()+r,c=new n(e,t,a,i,s);return c.start(r),c}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new Q(q.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function Rh(n,e){if(tn("AsyncQueue",`${e}: ${n}`),oi(n))return new Q(q.UNAVAILABLE,`${e}: ${n}`);throw n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var aa=class n{static emptySet(e){return new n(e.comparator)}constructor(e){this.comparator=e?(t,r)=>e(t,r)||se.comparator(t.key,r.key):(t,r)=>se.comparator(t.key,r.key),this.keyedMap=rs(),this.sortedSet=new qe(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((t,r)=>(e(t),!1)))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;t.hasNext();){let i=t.getNext().key,s=r.getNext().key;if(!i.isEqual(s))return!1}return!0}toString(){let e=[];return this.forEach((t=>{e.push(t.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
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
 */var ca=class{constructor(){this.ga=new qe(se.comparator)}track(e){let t=e.doc.key,r=this.ga.get(t);r?e.type!==0&&r.type===3?this.ga=this.ga.insert(t,e):e.type===3&&r.type!==1?this.ga=this.ga.insert(t,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.ga=this.ga.insert(t,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.ga=this.ga.insert(t,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.ga=this.ga.remove(t):e.type===1&&r.type===2?this.ga=this.ga.insert(t,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.ga=this.ga.insert(t,{type:2,doc:e.doc}):ie(63341,{Rt:e,pa:r}):this.ga=this.ga.insert(t,e)}ya(){let e=[];return this.ga.inorderTraversal(((t,r)=>{e.push(r)})),e}},Zr=class n{constructor(e,t,r,i,s,a,c,u,h){this.query=e,this.docs=t,this.oldDocs=r,this.docChanges=i,this.mutatedKeys=s,this.fromCache=a,this.syncStateChanged=c,this.excludesMetadataChanges=u,this.hasCachedResults=h}static fromInitialDocuments(e,t,r,i,s){let a=[];return t.forEach((c=>{a.push({type:0,doc:c})})),new n(e,t,aa.emptySet(t),a,r,i,!0,!1,s)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Ea(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,r=e.docChanges;if(t.length!==r.length)return!1;for(let i=0;i<t.length;i++)if(t[i].type!==r[i].type||!t[i].doc.isEqual(r[i].doc))return!1;return!0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ql=class{constructor(){this.wa=void 0,this.Sa=[]}ba(){return this.Sa.some((e=>e.Da()))}},jl=class{constructor(){this.queries=lm(),this.onlineState="Unknown",this.Ca=new Set}terminate(){(function(t,r){let i=ce(t),s=i.queries;i.queries=lm(),s.forEach(((a,c)=>{for(let u of c.Sa)u.onError(r)}))})(this,new Q(q.ABORTED,"Firestore shutting down"))}};function lm(){return new sn((n=>tg(n)),Ea)}async function Ph(n,e){let t=ce(n),r=3,i=e.query,s=t.queries.get(i);s?!s.ba()&&e.Da()&&(r=2):(s=new ql,r=e.Da()?0:1);try{switch(r){case 0:s.wa=await t.onListen(i,!0);break;case 1:s.wa=await t.onListen(i,!1);break;case 2:await t.onFirstRemoteStoreListen(i)}}catch(a){let c=Rh(a,`Initialization of query '${Mr(e.query)}' failed`);return void e.onError(c)}t.queries.set(i,s),s.Sa.push(e),e.va(t.onlineState),s.wa&&e.Fa(s.wa)&&Ch(t)}async function kh(n,e){let t=ce(n),r=e.query,i=3,s=t.queries.get(r);if(s){let a=s.Sa.indexOf(e);a>=0&&(s.Sa.splice(a,1),s.Sa.length===0?i=e.Da()?0:1:!s.ba()&&e.Da()&&(i=2))}switch(i){case 0:return t.queries.delete(r),t.onUnlisten(r,!0);case 1:return t.queries.delete(r),t.onUnlisten(r,!1);case 2:return t.onLastRemoteStoreUnlisten(r);default:return}}function LE(n,e){let t=ce(n),r=!1;for(let i of e){let s=i.query,a=t.queries.get(s);if(a){for(let c of a.Sa)c.Fa(i)&&(r=!0);a.wa=i}}r&&Ch(t)}function FE(n,e,t){let r=ce(n),i=r.queries.get(e);if(i)for(let s of i.Sa)s.onError(t);r.queries.delete(e)}function Ch(n){n.Ca.forEach((e=>{e.next()}))}var zl,hm;(hm=zl||(zl={})).Ma="default",hm.Cache="cache";var Is=class{constructor(e,t,r){this.query=e,this.xa=t,this.Oa=!1,this.Na=null,this.onlineState="Unknown",this.options=r||{}}Fa(e){if(!this.options.includeMetadataChanges){let r=[];for(let i of e.docChanges)i.type!==3&&r.push(i);e=new Zr(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.Oa?this.Ba(e)&&(this.xa.next(e),t=!0):this.La(e,this.onlineState)&&(this.ka(e),t=!0),this.Na=e,t}onError(e){this.xa.error(e)}va(e){this.onlineState=e;let t=!1;return this.Na&&!this.Oa&&this.La(this.Na,e)&&(this.ka(this.Na),t=!0),t}La(e,t){if(!e.fromCache||!this.Da())return!0;let r=t!=="Offline";return(!this.options.qa||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Ba(e){if(e.docChanges.length>0)return!0;let t=this.Na&&this.Na.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}ka(e){e=Zr.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.Oa=!0,this.xa.next(e)}Da(){return this.options.source!==zl.Cache}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var ua=class{constructor(e){this.key=e}},la=class{constructor(e){this.key=e}},Gl=class{constructor(e,t){this.query=e,this.Ya=t,this.Za=null,this.hasCachedResults=!1,this.current=!1,this.Xa=we(),this.mutatedKeys=we(),this.eu=ng(e),this.tu=new aa(this.eu)}get nu(){return this.Ya}ru(e,t){let r=t?t.iu:new ca,i=t?t.tu:this.tu,s=t?t.mutatedKeys:this.mutatedKeys,a=i,c=!1,u=this.query.limitType==="F"&&i.size===this.query.limit?i.last():null,h=this.query.limitType==="L"&&i.size===this.query.limit?i.first():null;if(e.inorderTraversal(((g,_)=>{let E=i.get(g),A=Ta(this.query,_)?_:null,S=!!E&&this.mutatedKeys.has(E.key),D=!!A&&(A.hasLocalMutations||this.mutatedKeys.has(A.key)&&A.hasCommittedMutations),P=!1;E&&A?E.data.isEqual(A.data)?S!==D&&(r.track({type:3,doc:A}),P=!0):this.su(E,A)||(r.track({type:2,doc:A}),P=!0,(u&&this.eu(A,u)>0||h&&this.eu(A,h)<0)&&(c=!0)):!E&&A?(r.track({type:0,doc:A}),P=!0):E&&!A&&(r.track({type:1,doc:E}),P=!0,(u||h)&&(c=!0)),P&&(A?(a=a.add(A),s=D?s.add(g):s.delete(g)):(a=a.delete(g),s=s.delete(g)))})),this.query.limit!==null)for(;a.size>this.query.limit;){let g=this.query.limitType==="F"?a.last():a.first();a=a.delete(g.key),s=s.delete(g.key),r.track({type:1,doc:g})}return{tu:a,iu:r,Cs:c,mutatedKeys:s}}su(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,r,i){let s=this.tu;this.tu=e.tu,this.mutatedKeys=e.mutatedKeys;let a=e.iu.ya();a.sort(((g,_)=>(function(A,S){let D=P=>{switch(P){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return ie(20277,{Rt:P})}};return D(A)-D(S)})(g.type,_.type)||this.eu(g.doc,_.doc))),this.ou(r),i=i??!1;let c=t&&!i?this._u():[],u=this.Xa.size===0&&this.current&&!i?1:0,h=u!==this.Za;return this.Za=u,a.length!==0||h?{snapshot:new Zr(this.query,e.tu,s,a,e.mutatedKeys,u===0,h,!1,!!r&&r.resumeToken.approximateByteSize()>0),au:c}:{au:c}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({tu:this.tu,iu:new ca,mutatedKeys:this.mutatedKeys,Cs:!1},!1)):{au:[]}}uu(e){return!this.Ya.has(e)&&!!this.tu.has(e)&&!this.tu.get(e).hasLocalMutations}ou(e){e&&(e.addedDocuments.forEach((t=>this.Ya=this.Ya.add(t))),e.modifiedDocuments.forEach((t=>{})),e.removedDocuments.forEach((t=>this.Ya=this.Ya.delete(t))),this.current=e.current)}_u(){if(!this.current)return[];let e=this.Xa;this.Xa=we(),this.tu.forEach((r=>{this.uu(r.key)&&(this.Xa=this.Xa.add(r.key))}));let t=[];return e.forEach((r=>{this.Xa.has(r)||t.push(new la(r))})),this.Xa.forEach((r=>{e.has(r)||t.push(new ua(r))})),t}cu(e){this.Ya=e.Qs,this.Xa=we();let t=this.ru(e.documents);return this.applyChanges(t,!0)}lu(){return Zr.fromInitialDocuments(this.query,this.tu,this.mutatedKeys,this.Za===0,this.hasCachedResults)}},Dh="SyncEngine",$l=class{constructor(e,t,r){this.query=e,this.targetId=t,this.view=r}},Kl=class{constructor(e){this.key=e,this.hu=!1}},Wl=class{constructor(e,t,r,i,s,a){this.localStore=e,this.remoteStore=t,this.eventManager=r,this.sharedClientState=i,this.currentUser=s,this.maxConcurrentLimboResolutions=a,this.Pu={},this.Tu=new sn((c=>tg(c)),Ea),this.Iu=new Map,this.Eu=new Set,this.du=new qe(se.comparator),this.Au=new Map,this.Ru=new ys,this.Vu={},this.mu=new Map,this.fu=_s.cr(),this.onlineState="Unknown",this.gu=void 0}get isPrimaryClient(){return this.gu===!0}};async function UE(n,e,t=!0){let r=Fg(n),i,s=r.Tu.get(e);return s?(r.sharedClientState.addLocalQueryTarget(s.targetId),i=s.view.lu()):i=await xg(r,e,t,!0),i}async function BE(n,e){let t=Fg(n);await xg(t,e,!0,!1)}async function xg(n,e,t,r){let i=await TE(n.localStore,zt(e)),s=i.targetId,a=n.sharedClientState.addLocalQueryTarget(s,t),c;return r&&(c=await qE(n,e,s,a==="current",i.resumeToken)),n.isPrimaryClient&&t&&Rg(n.remoteStore,i),c}async function qE(n,e,t,r,i){n.pu=(_,E,A)=>(async function(D,P,U,R){let V=P.view.ru(U);V.Cs&&(V=await om(D.localStore,P.query,!1).then((({documents:p})=>P.view.ru(p,V))));let C=R&&R.targetChanges.get(P.targetId),x=R&&R.targetMismatches.get(P.targetId)!=null,I=P.view.applyChanges(V,D.isPrimaryClient,C,x);return fm(D,P.targetId,I.au),I.snapshot})(n,_,E,A);let s=await om(n.localStore,e,!0),a=new Gl(e,s.Qs),c=a.ru(s.documents),u=ms.createSynthesizedTargetChangeForCurrentChange(t,r&&n.onlineState!=="Offline",i),h=a.applyChanges(c,n.isPrimaryClient,u);fm(n,t,h.au);let g=new $l(e,t,a);return n.Tu.set(e,g),n.Iu.has(t)?n.Iu.get(t).push(e):n.Iu.set(t,[e]),h.snapshot}async function jE(n,e,t){let r=ce(n),i=r.Tu.get(e),s=r.Iu.get(i.targetId);if(s.length>1)return r.Iu.set(i.targetId,s.filter((a=>!Ea(a,e)))),void r.Tu.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(i.targetId),r.sharedClientState.isActiveQueryTarget(i.targetId)||await Rl(r.localStore,i.targetId,!1).then((()=>{r.sharedClientState.clearQueryState(i.targetId),t&&Th(r.remoteStore,i.targetId),Hl(r,i.targetId)})).catch(si)):(Hl(r,i.targetId),await Rl(r.localStore,i.targetId,!0))}async function zE(n,e){let t=ce(n),r=t.Tu.get(e),i=t.Iu.get(r.targetId);t.isPrimaryClient&&i.length===1&&(t.sharedClientState.removeLocalQueryTarget(r.targetId),Th(t.remoteStore,r.targetId))}async function GE(n,e,t){let r=YE(n);try{let i=await(function(a,c){let u=ce(a),h=Se.now(),g=c.reduce(((A,S)=>A.add(S.key)),we()),_,E;return u.persistence.runTransaction("Locally write mutations","readwrite",(A=>{let S=on(),D=we();return u.Ns.getEntries(A,g).next((P=>{S=P,S.forEach(((U,R)=>{R.isValidDocument()||(D=D.add(U))}))})).next((()=>u.localDocuments.getOverlayedDocuments(A,S))).next((P=>{_=P;let U=[];for(let R of c){let V=Hv(R,_.get(R.key).overlayedDocument);V!=null&&U.push(new $t(R.key,V,Wm(V.value.mapValue),pt.exists(!0)))}return u.mutationQueue.addMutationBatch(A,h,U,c)})).next((P=>{E=P;let U=P.applyToLocalDocumentSet(_,D);return u.documentOverlayCache.saveOverlays(A,P.batchId,U)}))})).then((()=>({batchId:E.batchId,changes:ig(_)})))})(r.localStore,e);r.sharedClientState.addPendingMutation(i.batchId),(function(a,c,u){let h=a.Vu[a.currentUser.toKey()];h||(h=new qe(ye)),h=h.insert(c,u),a.Vu[a.currentUser.toKey()]=h})(r,i.batchId,t),await Ps(r,i.changes),await Sa(r.remoteStore)}catch(i){let s=Rh(i,"Failed to persist write");t.reject(s)}}async function Og(n,e){let t=ce(n);try{let r=await IE(t.localStore,e);e.targetChanges.forEach(((i,s)=>{let a=t.Au.get(s);a&&(ve(i.addedDocuments.size+i.modifiedDocuments.size+i.removedDocuments.size<=1,22616),i.addedDocuments.size>0?a.hu=!0:i.modifiedDocuments.size>0?ve(a.hu,14607):i.removedDocuments.size>0&&(ve(a.hu,42227),a.hu=!1))})),await Ps(t,r,e)}catch(r){await si(r)}}function dm(n,e,t){let r=ce(n);if(r.isPrimaryClient&&t===0||!r.isPrimaryClient&&t===1){let i=[];r.Tu.forEach(((s,a)=>{let c=a.view.va(e);c.snapshot&&i.push(c.snapshot)})),(function(a,c){let u=ce(a);u.onlineState=c;let h=!1;u.queries.forEach(((g,_)=>{for(let E of _.Sa)E.va(c)&&(h=!0)})),h&&Ch(u)})(r.eventManager,e),i.length&&r.Pu.H_(i),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function $E(n,e,t){let r=ce(n);r.sharedClientState.updateQueryState(e,"rejected",t);let i=r.Au.get(e),s=i&&i.key;if(s){let a=new qe(se.comparator);a=a.insert(s,wt.newNoDocument(s,le.min()));let c=we().add(s),u=new Ho(le.min(),new Map,new qe(ye),a,c);await Og(r,u),r.du=r.du.remove(s),r.Au.delete(e),Nh(r)}else await Rl(r.localStore,e,!1).then((()=>Hl(r,e,t))).catch(si)}async function KE(n,e){let t=ce(n),r=e.batch.batchId;try{let i=await wE(t.localStore,e);Mg(t,r,null),Vg(t,r),t.sharedClientState.updateMutationState(r,"acknowledged"),await Ps(t,i)}catch(i){await si(i)}}async function WE(n,e,t){let r=ce(n);try{let i=await(function(a,c){let u=ce(a);return u.persistence.runTransaction("Reject batch","readwrite-primary",(h=>{let g;return u.mutationQueue.lookupMutationBatch(h,c).next((_=>(ve(_!==null,37113),g=_.keys(),u.mutationQueue.removeMutationBatch(h,_)))).next((()=>u.mutationQueue.performConsistencyCheck(h))).next((()=>u.documentOverlayCache.removeOverlaysForBatchId(h,g,c))).next((()=>u.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(h,g))).next((()=>u.localDocuments.getDocuments(h,g)))}))})(r.localStore,e);Mg(r,e,t),Vg(r,e),r.sharedClientState.updateMutationState(e,"rejected",t),await Ps(r,i)}catch(i){await si(i)}}function Vg(n,e){(n.mu.get(e)||[]).forEach((t=>{t.resolve()})),n.mu.delete(e)}function Mg(n,e,t){let r=ce(n),i=r.Vu[r.currentUser.toKey()];if(i){let s=i.get(e);s&&(t?s.reject(t):s.resolve(),i=i.remove(e)),r.Vu[r.currentUser.toKey()]=i}}function Hl(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(let r of n.Iu.get(e))n.Tu.delete(r),t&&n.Pu.yu(r,t);n.Iu.delete(e),n.isPrimaryClient&&n.Ru.jr(e).forEach((r=>{n.Ru.containsKey(r)||Lg(n,r)}))}function Lg(n,e){n.Eu.delete(e.path.canonicalString());let t=n.du.get(e);t!==null&&(Th(n.remoteStore,t),n.du=n.du.remove(e),n.Au.delete(t),Nh(n))}function fm(n,e,t){for(let r of t)r instanceof ua?(n.Ru.addReference(r.key,e),HE(n,r)):r instanceof la?(Y(Dh,"Document no longer in limbo: "+r.key),n.Ru.removeReference(r.key,e),n.Ru.containsKey(r.key)||Lg(n,r.key)):ie(19791,{wu:r})}function HE(n,e){let t=e.key,r=t.path.canonicalString();n.du.get(t)||n.Eu.has(r)||(Y(Dh,"New document in limbo: "+t),n.Eu.add(r),Nh(n))}function Nh(n){for(;n.Eu.size>0&&n.du.size<n.maxConcurrentLimboResolutions;){let e=n.Eu.values().next().value;n.Eu.delete(e);let t=new se(Ne.fromString(e)),r=n.fu.next();n.Au.set(r,new Kl(t)),n.du=n.du.insert(t,r),Rg(n.remoteStore,new gs(zt(va(t.path)),r,"TargetPurposeLimboResolution",zr.ce))}}async function Ps(n,e,t){let r=ce(n),i=[],s=[],a=[];r.Tu.isEmpty()||(r.Tu.forEach(((c,u)=>{a.push(r.pu(u,e,t).then((h=>{if((h||t)&&r.isPrimaryClient){let g=h?!h.fromCache:t?.targetChanges.get(u.targetId)?.current;r.sharedClientState.updateQueryState(u.targetId,g?"current":"not-current")}if(h){i.push(h);let g=Tl.As(u.targetId,h);s.push(g)}})))})),await Promise.all(a),r.Pu.H_(i),await(async function(u,h){let g=ce(u);try{await g.persistence.runTransaction("notifyLocalViewChanges","readwrite",(_=>j.forEach(h,(E=>j.forEach(E.Es,(A=>g.persistence.referenceDelegate.addReference(_,E.targetId,A))).next((()=>j.forEach(E.ds,(A=>g.persistence.referenceDelegate.removeReference(_,E.targetId,A)))))))))}catch(_){if(!oi(_))throw _;Y(Eh,"Failed to update sequence numbers: "+_)}for(let _ of h){let E=_.targetId;if(!_.fromCache){let A=g.Ms.get(E),S=A.snapshotVersion,D=A.withLastLimboFreeSnapshotVersion(S);g.Ms=g.Ms.insert(E,D)}}})(r.localStore,s))}async function QE(n,e){let t=ce(n);if(!t.currentUser.isEqual(e)){Y(Dh,"User change. New user:",e.toKey());let r=await Ag(t.localStore,e);t.currentUser=e,(function(s,a){s.mu.forEach((c=>{c.forEach((u=>{u.reject(new Q(q.CANCELLED,a))}))})),s.mu.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await Ps(t,r.Ls)}}function JE(n,e){let t=ce(n),r=t.Au.get(e);if(r&&r.hu)return we().add(r.key);{let i=we(),s=t.Iu.get(e);if(!s)return i;for(let a of s){let c=t.Tu.get(a);i=i.unionWith(c.view.nu)}return i}}function Fg(n){let e=ce(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=Og.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=JE.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=$E.bind(null,e),e.Pu.H_=LE.bind(null,e.eventManager),e.Pu.yu=FE.bind(null,e.eventManager),e}function YE(n){let e=ce(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=KE.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=WE.bind(null,e),e}var ei=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=ba(e.databaseInfo.databaseId),this.sharedClientState=this.Du(e),this.persistence=this.Cu(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Fu(e,this.localStore),this.indexBackfillerScheduler=this.Mu(e,this.localStore)}Fu(e,t){return null}Mu(e,t){return null}vu(e){return yE(this.persistence,new Al,e.initialUser,this.serializer)}Cu(e){return new ta(El.mi,this.serializer)}Du(e){return new Pl}async terminate(){this.gcScheduler?.stop(),this.indexBackfillerScheduler?.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};ei.provider={build:()=>new ei};var Ql=class extends ei{constructor(e){super(),this.cacheSizeBytes=e}Fu(e,t){ve(this.persistence.referenceDelegate instanceof na,46915);let r=this.persistence.referenceDelegate.garbageCollector;return new ul(r,e.asyncQueue,t)}Cu(e){let t=this.cacheSizeBytes!==void 0?Pt.withCacheSize(this.cacheSizeBytes):Pt.DEFAULT;return new ta((r=>na.mi(r,t)),this.serializer)}};var vs=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>dm(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=QE.bind(null,this.syncEngine),await ME(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new jl})()}createDatastore(e){let t=ba(e.databaseInfo.databaseId),r=(function(s){return new xl(s)})(e.databaseInfo);return(function(s,a,c,u){return new Ll(s,a,c,u)})(e.authCredentials,e.appCheckCredentials,r,t)}createRemoteStore(e){return(function(r,i,s,a,c){return new Ul(r,i,s,a,c)})(this.localStore,this.datastore,e.asyncQueue,(t=>dm(this.syncEngine,t,0)),(function(){return ia.v()?new ia:new kl})())}createSyncEngine(e,t){return(function(i,s,a,c,u,h,g){let _=new Wl(i,s,a,c,u,h);return g&&(_.gu=!0),_})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){await(async function(t){let r=ce(t);Y(dr,"RemoteStore shutting down."),r.Ea.add(5),await Rs(r),r.Aa.shutdown(),r.Ra.set("Unknown")})(this.remoteStore),this.datastore?.terminate(),this.eventManager?.terminate()}};vs.provider={build:()=>new vs};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var Es=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Ou(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Ou(this.observer.error,e):tn("Uncaught Error in snapshot listener:",e.toString()))}Nu(){this.muted=!0}Ou(e,t){setTimeout((()=>{this.muted||e(t)}),0)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var Jl=class{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new Q(q.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;let t=await(async function(i,s){let a=ce(i),c={documents:s.map((_=>Zo(a.serializer,_)))},u=await a.Ho("BatchGetDocuments",a.serializer.databaseId,Ne.emptyPath(),c,s.length),h=new Map;u.forEach((_=>{let E=rE(a.serializer,_);h.set(E.key.toString(),E)}));let g=[];return s.forEach((_=>{let E=h.get(_.toString());ve(!!E,55234,{key:_}),g.push(E)})),g})(this.datastore,e);return t.forEach((r=>this.recordVersion(r))),t}set(e,t){this.write(t.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,t){try{this.write(t.toMutation(e,this.preconditionForUpdate(e)))}catch(r){this.lastTransactionError=r}this.writtenDocs.add(e.toString())}delete(e){this.write(new Xr(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;let e=this.readVersions;this.mutations.forEach((t=>{e.delete(t.key.toString())})),e.forEach(((t,r)=>{let i=se.fromPath(r);this.mutations.push(new Wo(i,this.precondition(i)))})),await(async function(r,i){let s=ce(r),a={writes:i.map((c=>wg(s.serializer,c)))};await s.Go("Commit",s.serializer.databaseId,Ne.emptyPath(),a)})(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let t;if(e.isFoundDocument())t=e.version;else{if(!e.isNoDocument())throw ie(50498,{Gu:e.constructor.name});t=le.min()}let r=this.readVersions.get(e.key.toString());if(r){if(!t.isEqual(r))throw new Q(q.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),t)}precondition(e){let t=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&t?t.isEqual(le.min())?pt.exists(!1):pt.updateTime(t):pt.none()}preconditionForUpdate(e){let t=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&t){if(t.isEqual(le.min()))throw new Q(q.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return pt.updateTime(t)}return pt.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}};/**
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
 */var Yl=class{constructor(e,t,r,i,s){this.asyncQueue=e,this.datastore=t,this.options=r,this.updateFunction=i,this.deferred=s,this.zu=r.maxAttempts,this.M_=new ws(this.asyncQueue,"transaction_retry")}ju(){this.zu-=1,this.Ju()}Ju(){this.M_.p_((async()=>{let e=new Jl(this.datastore),t=this.Hu(e);t&&t.then((r=>{this.asyncQueue.enqueueAndForget((()=>e.commit().then((()=>{this.deferred.resolve(r)})).catch((i=>{this.Yu(i)}))))})).catch((r=>{this.Yu(r)}))}))}Hu(e){try{let t=this.updateFunction(e);return!Ss(t)&&t.catch&&t.then?t:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(t){return this.deferred.reject(t),null}}Yu(e){this.zu>0&&this.Zu(e)?(this.zu-=1,this.asyncQueue.enqueueAndForget((()=>(this.Ju(),Promise.resolve())))):this.deferred.reject(e)}Zu(e){if(e?.name==="FirebaseError"){let t=e.code;return t==="aborted"||t==="failed-precondition"||t==="already-exists"||!fg(t)}return!1}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Nn="FirestoreClient",Xl=class{constructor(e,t,r,i,s){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=r,this.databaseInfo=i,this.user=et.UNAUTHENTICATED,this.clientId=ls.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=s,this.authCredentials.start(r,(async a=>{Y(Nn,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a})),this.appCheckCredentials.start(r,(a=>(Y(Nn,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new mt;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let r=Rh(t,"Failed to shutdown persistence");e.reject(r)}})),e.promise}};async function Eu(n,e){n.asyncQueue.verifyOperationInProgress(),Y(Nn,"Initializing OfflineComponentProvider");let t=n.configuration;await e.initialize(t);let r=t.initialUser;n.setCredentialChangeListener((async i=>{r.isEqual(i)||(await Ag(e.localStore,i),r=i)})),e.persistence.setDatabaseDeletedListener((()=>n.terminate())),n._offlineComponents=e}async function pm(n,e){n.asyncQueue.verifyOperationInProgress();let t=await XE(n);Y(Nn,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener((r=>um(e.remoteStore,r))),n.setAppCheckTokenChangeListener(((r,i)=>um(e.remoteStore,i))),n._onlineComponents=e}async function XE(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){Y(Nn,"Using user provided OfflineComponentProvider");try{await Eu(n,n._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!(function(i){return i.name==="FirebaseError"?i.code===q.FAILED_PRECONDITION||i.code===q.UNIMPLEMENTED:!(typeof DOMException<"u"&&i instanceof DOMException)||i.code===22||i.code===20||i.code===11})(t))throw t;qr("Error using user provided cache. Falling back to memory cache: "+t),await Eu(n,new ei)}}else Y(Nn,"Using default OfflineComponentProvider"),await Eu(n,new Ql(void 0));return n._offlineComponents}async function xh(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(Y(Nn,"Using user provided OnlineComponentProvider"),await pm(n,n._uninitializedComponentsProvider._online)):(Y(Nn,"Using default OnlineComponentProvider"),await pm(n,new vs))),n._onlineComponents}function ZE(n){return xh(n).then((e=>e.syncEngine))}function Ug(n){return xh(n).then((e=>e.datastore))}async function ha(n){let e=await xh(n),t=e.eventManager;return t.onListen=UE.bind(null,e.syncEngine),t.onUnlisten=jE.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=BE.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=zE.bind(null,e.syncEngine),t}function eT(n,e,t={}){let r=new mt;return n.asyncQueue.enqueueAndForget((async()=>(function(s,a,c,u,h){let g=new Es({next:E=>{g.Nu(),a.enqueueAndForget((()=>kh(s,_)));let A=E.docs.has(c);!A&&E.fromCache?h.reject(new Q(q.UNAVAILABLE,"Failed to get document because the client is offline.")):A&&E.fromCache&&u&&u.source==="server"?h.reject(new Q(q.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):h.resolve(E)},error:E=>h.reject(E)}),_=new Is(va(c.path),g,{includeMetadataChanges:!0,qa:!0});return Ph(s,_)})(await ha(n),n.asyncQueue,e,t,r))),r.promise}function tT(n,e,t={}){let r=new mt;return n.asyncQueue.enqueueAndForget((async()=>(function(s,a,c,u,h){let g=new Es({next:E=>{g.Nu(),a.enqueueAndForget((()=>kh(s,_))),E.fromCache&&u.source==="server"?h.reject(new Q(q.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):h.resolve(E)},error:E=>h.reject(E)}),_=new Is(c,g,{includeMetadataChanges:!0,qa:!0});return Ph(s,_)})(await ha(n),n.asyncQueue,e,t,r))),r.promise}function nT(n,e,t){let r=new mt;return n.asyncQueue.enqueueAndForget((async()=>{try{let i=await Ug(n);r.resolve((async function(a,c,u){let h=ce(a),{request:g,gt:_,parent:E}=aE(h.serializer,Vv(c),u);h.connection.$o||delete g.parent;let A=(await h.Ho("RunAggregationQuery",h.serializer.databaseId,E,g,1)).filter((D=>!!D.result));ve(A.length===1,64727);let S=A[0].result?.aggregateFields;return Object.keys(S).reduce(((D,P)=>(D[_[P]]=S[P],D)),{})})(i,e,t))}catch(i){r.reject(i)}})),r.promise}/**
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
 */function Bg(n){let e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mm=new Map;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qg="firestore.googleapis.com",gm=!0,da=class{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new Q(q.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=qg,this.ssl=gm}else this.host=e.host,this.ssl=e.ssl??gm;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=bg;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<mE)throw new Q(q.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}hv("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Bg(e.experimentalLongPollingOptions??{}),(function(r){if(r.timeoutSeconds!==void 0){if(isNaN(r.timeoutSeconds))throw new Q(q.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (must not be NaN)`);if(r.timeoutSeconds<5)throw new Q(q.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (minimum allowed value is 5)`);if(r.timeoutSeconds>30)throw new Q(q.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(r,i){return r.timeoutSeconds===i.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}},ti=class{constructor(e,t,r,i){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new da({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new Q(q.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new Q(q.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new da(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(r){if(!r)return new Tu;switch(r.type){case"firstParty":return new Ru(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new Q(q.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){let r=mm.get(t);r&&(Y("ComponentProvider","Removing Datastore"),mm.delete(t),r.terminate())})(this),Promise.resolve()}};function rT(n,e,t,r={}){n=_t(n,ti);let i=Kn(e),s=n._getSettings(),a={...s,emulatorOptions:n._getEmulatorOptions()},c=`${e}:${t}`;i&&(mc(`https://${c}`),gc("Firestore",!0)),s.host!==qg&&s.host!==c&&qr("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");let u={...s,host:c,ssl:i,emulatorOptions:r};if(!Qt(u,a)&&(n._setSettings(u),r.mockUserToken)){let h,g;if(typeof r.mockUserToken=="string")h=r.mockUserToken,g=et.MOCK_USER;else{h=Ef(r.mockUserToken,n._app?.options.projectId);let _=r.mockUserToken.sub||r.mockUserToken.user_id;if(!_)throw new Q(q.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");g=new et(_)}n._authCredentials=new bu(new Fo(h,g))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fr=class n{constructor(e,t,r){this.converter=t,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new n(this.firestore,e,this._query)}},Je=class n{constructor(e,t,r){this.converter=t,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new An(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new n(this.firestore,e,this._key)}toJSON(){return{type:n._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,r){if(As(t,n._jsonSchema))return new n(e,r||null,new se(Ne.fromString(t.referencePath)))}};Je._jsonSchemaVersion="firestore/documentReference/1.0",Je._jsonSchema={type:He("string",Je._jsonSchemaVersion),referencePath:He("string")};var An=class n extends fr{constructor(e,t,r){super(e,t,va(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new Je(this.firestore,null,new se(e))}withConverter(e){return new n(this.firestore,e,this._path)}};function It(n,e,...t){if(n=Ge(n),Tm("collection","path",e),n instanceof ti){let r=Ne.fromString(e,...t);return Vp(r),new An(n,null,r)}{if(!(n instanceof Je||n instanceof An))throw new Q(q.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(Ne.fromString(e,...t));return Vp(r),new An(n.firestore,null,r)}}function an(n,e,...t){if(n=Ge(n),arguments.length===1&&(e=ls.newId()),Tm("doc","path",e),n instanceof ti){let r=Ne.fromString(e,...t);return Op(r),new Je(n,null,new se(r))}{if(!(n instanceof Je||n instanceof An))throw new Q(q.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(Ne.fromString(e,...t));return Op(r),new Je(n.firestore,n instanceof An?n.converter:null,new se(r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _m="AsyncQueue",fa=class{constructor(e=Promise.resolve()){this.Xu=[],this.ec=!1,this.tc=[],this.nc=null,this.rc=!1,this.sc=!1,this.oc=[],this.M_=new ws(this,"async_queue_retry"),this._c=()=>{let r=vu();r&&Y(_m,"Visibility state changed to "+r.visibilityState),this.M_.w_()},this.ac=e;let t=vu();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this._c)}get isShuttingDown(){return this.ec}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.uc(),this.cc(e)}enterRestrictedMode(e){if(!this.ec){this.ec=!0,this.sc=e||!1;let t=vu();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this._c)}}enqueue(e){if(this.uc(),this.ec)return new Promise((()=>{}));let t=new mt;return this.cc((()=>this.ec&&this.sc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise))).then((()=>t.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Xu.push(e),this.lc())))}async lc(){if(this.Xu.length!==0){try{await this.Xu[0](),this.Xu.shift(),this.M_.reset()}catch(e){if(!oi(e))throw e;Y(_m,"Operation failed with retryable error: "+e)}this.Xu.length>0&&this.M_.p_((()=>this.lc()))}}cc(e){let t=this.ac.then((()=>(this.rc=!0,e().catch((r=>{throw this.nc=r,this.rc=!1,tn("INTERNAL UNHANDLED ERROR: ",ym(r)),r})).then((r=>(this.rc=!1,r))))));return this.ac=t,t}enqueueAfterDelay(e,t,r){this.uc(),this.oc.indexOf(e)>-1&&(t=0);let i=Bl.createAndSchedule(this,e,t,r,(s=>this.hc(s)));return this.tc.push(i),i}uc(){this.nc&&ie(47125,{Pc:ym(this.nc)})}verifyOperationInProgress(){}async Tc(){let e;do e=this.ac,await e;while(e!==this.ac)}Ic(e){for(let t of this.tc)if(t.timerId===e)return!0;return!1}Ec(e){return this.Tc().then((()=>{this.tc.sort(((t,r)=>t.targetTimeMs-r.targetTimeMs));for(let t of this.tc)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Tc()}))}dc(e){this.oc.push(e)}hc(e){let t=this.tc.indexOf(e);this.tc.splice(t,1)}};function ym(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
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
 */function wm(n){return(function(t,r){if(typeof t!="object"||t===null)return!1;let i=t;for(let s of r)if(s in i&&typeof i[s]=="function")return!0;return!1})(n,["next","error","complete"])}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vt=class extends ti{constructor(e,t,r,i){super(e,t,r,i),this.type="firestore",this._queue=new fa,this._persistenceKey=i?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new fa(e),this._firestoreClient=void 0,await e}}};function jg(n,e){let t=typeof n=="object"?n:xc(),r=typeof n=="string"?n:e||zo,i=ro(t,"firestore").getImmediate({identifier:r});if(!i._initialized){let s=If("firestore");s&&rT(i,...s)}return i}function ci(n){if(n._terminated)throw new Q(q.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||iT(n),n._firestoreClient}function iT(n){let e=n._freezeSettings(),t=(function(i,s,a,c){return new Nu(i,s,a,c.host,c.ssl,c.experimentalForceLongPolling,c.experimentalAutoDetectLongPolling,Bg(c.experimentalLongPollingOptions),c.useFetchStreams,c.isUsingEmulator)})(n._databaseId,n._app?.options.appId||"",n._persistenceKey,e);n._componentsProvider||e.localCache?._offlineComponentProvider&&e.localCache?._onlineComponentProvider&&(n._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),n._firestoreClient=new Xl(n._authCredentials,n._appCheckCredentials,n._queue,t,n._componentsProvider&&(function(i){let s=i?._online.build();return{_offline:i?._offline.build(s),_online:s}})(n._componentsProvider))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var Zl=class{constructor(e="count",t){this._internalFieldPath=t,this.type="AggregateField",this.aggregateType=e}},eh=class{constructor(e,t,r){this._userDataWriter=t,this._data=r,this.type="AggregateQuerySnapshot",this.query=e}data(){return this._userDataWriter.convertObjectMap(this._data)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var en=class n{constructor(e){this._byteString=e}static fromBase64String(e){try{return new n(st.fromBase64String(e))}catch(t){throw new Q(q.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new n(st.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:n._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(As(e,n._jsonSchema))return n.fromBase64String(e.bytes)}};en._jsonSchemaVersion="firestore/bytes/1.0",en._jsonSchema={type:He("string",en._jsonSchemaVersion),bytes:He("string")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ni=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new Q(q.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new gt(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var pr=class{constructor(e){this._methodName=e}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Sn=class n{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new Q(q.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new Q(q.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return ye(this._lat,e._lat)||ye(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:n._jsonSchemaVersion}}static fromJSON(e){if(As(e,n._jsonSchema))return new n(e.latitude,e.longitude)}};Sn._jsonSchemaVersion="firestore/geoPoint/1.0",Sn._jsonSchema={type:He("string",Sn._jsonSchemaVersion),latitude:He("number"),longitude:He("number")};/**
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
 */var Rn=class n{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(r,i){if(r.length!==i.length)return!1;for(let s=0;s<r.length;++s)if(r[s]!==i[s])return!1;return!0})(this._values,e._values)}toJSON(){return{type:n._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(As(e,n._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((t=>typeof t=="number")))return new n(e.vectorValues);throw new Q(q.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};Rn._jsonSchemaVersion="firestore/vectorValue/1.0",Rn._jsonSchema={type:He("string",Rn._jsonSchemaVersion),vectorValues:He("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var sT=/^__.*__$/,th=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return this.fieldMask!==null?new $t(e,this.data,this.fieldMask,t,this.fieldTransforms):new hr(e,this.data,t,this.fieldTransforms)}},pa=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return new $t(e,this.data,this.fieldMask,t,this.fieldTransforms)}};function zg(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw ie(40011,{Ac:n})}}var ma=class n{constructor(e,t,r,i,s,a){this.settings=e,this.databaseId=t,this.serializer=r,this.ignoreUndefinedProperties=i,s===void 0&&this.Rc(),this.fieldTransforms=s||[],this.fieldMask=a||[]}get path(){return this.settings.path}get Ac(){return this.settings.Ac}Vc(e){return new n({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}mc(e){let t=this.path?.child(e),r=this.Vc({path:t,fc:!1});return r.gc(e),r}yc(e){let t=this.path?.child(e),r=this.Vc({path:t,fc:!1});return r.Rc(),r}wc(e){return this.Vc({path:void 0,fc:!0})}Sc(e){return ga(e,this.settings.methodName,this.settings.bc||!1,this.path,this.settings.Dc)}contains(e){return this.fieldMask.find((t=>e.isPrefixOf(t)))!==void 0||this.fieldTransforms.find((t=>e.isPrefixOf(t.field)))!==void 0}Rc(){if(this.path)for(let e=0;e<this.path.length;e++)this.gc(this.path.get(e))}gc(e){if(e.length===0)throw this.Sc("Document fields must not be empty");if(zg(this.Ac)&&sT.test(e))throw this.Sc('Document fields cannot begin and end with "__"')}},nh=class{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||ba(e)}Cc(e,t,r,i=!1){return new ma({Ac:e,methodName:t,Dc:r,path:gt.emptyPath(),fc:!1,bc:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function Oh(n){let e=n._freezeSettings(),t=ba(n._databaseId);return new nh(n._databaseId,!!e.ignoreUndefinedProperties,t)}function Gg(n,e,t,r,i,s={}){let a=n.Cc(s.merge||s.mergeFields?2:0,e,t,i);Vh("Data must be an object, but it was:",a,r);let c=$g(r,a),u,h;if(s.merge)u=new kt(a.fieldMask),h=a.fieldTransforms;else if(s.mergeFields){let g=[];for(let _ of s.mergeFields){let E=sh(e,_,t);if(!a.contains(E))throw new Q(q.INVALID_ARGUMENT,`Field '${E}' is specified in your field mask but missing from your input data.`);Wg(g,E)||g.push(E)}u=new kt(g),h=a.fieldTransforms.filter((_=>u.covers(_.field)))}else u=null,h=a.fieldTransforms;return new th(new lt(c),u,h)}var Ts=class n extends pr{_toFieldTransform(e){if(e.Ac!==2)throw e.Ac===1?e.Sc(`${this._methodName}() can only appear at the top level of your update data`):e.Sc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof n}};function oT(n,e,t){return new ma({Ac:3,Dc:e.settings.Dc,methodName:n._methodName,fc:t},e.databaseId,e.serializer,e.ignoreUndefinedProperties)}var rh=class n extends pr{_toFieldTransform(e){return new Ko(e.path,new ur)}isEqual(e){return e instanceof n}};var ih=class n extends pr{constructor(e,t){super(e),this.vc=t}_toFieldTransform(e){let t=oT(this,e,!0),r=this.vc.map((s=>ui(s,t))),i=new Cn(r);return new Ko(e.path,i)}isEqual(e){return e instanceof n&&Qt(this.vc,e.vc)}};function aT(n,e,t,r){let i=n.Cc(1,e,t);Vh("Data must be an object, but it was:",i,r);let s=[],a=lt.empty();xn(r,((u,h)=>{let g=Mh(e,u,t);h=Ge(h);let _=i.yc(g);if(h instanceof Ts)s.push(g);else{let E=ui(h,_);E!=null&&(s.push(g),a.set(g,E))}}));let c=new kt(s);return new pa(a,c,i.fieldTransforms)}function cT(n,e,t,r,i,s){let a=n.Cc(1,e,t),c=[sh(e,r,t)],u=[i];if(s.length%2!=0)throw new Q(q.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let E=0;E<s.length;E+=2)c.push(sh(e,s[E])),u.push(s[E+1]);let h=[],g=lt.empty();for(let E=c.length-1;E>=0;--E)if(!Wg(h,c[E])){let A=c[E],S=u[E];S=Ge(S);let D=a.yc(A);if(S instanceof Ts)h.push(A);else{let P=ui(S,D);P!=null&&(h.push(A),g.set(A,P))}}let _=new kt(h);return new pa(g,_,a.fieldTransforms)}function uT(n,e,t,r=!1){return ui(t,n.Cc(r?4:3,e))}function ui(n,e){if(Kg(n=Ge(n)))return Vh("Unsupported field value:",e,n),$g(n,e);if(n instanceof pr)return(function(r,i){if(!zg(i.Ac))throw i.Sc(`${r._methodName}() can only be used with update() and set()`);if(!i.path)throw i.Sc(`${r._methodName}() is not currently supported inside arrays`);let s=r._toFieldTransform(i);s&&i.fieldTransforms.push(s)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.fc&&e.Ac!==4)throw e.Sc("Nested arrays are not supported");return(function(r,i){let s=[],a=0;for(let c of r){let u=ui(c,i.wc(a));u==null&&(u={nullValue:"NULL_VALUE"}),s.push(u),a++}return{arrayValue:{values:s}}})(n,e)}return(function(r,i){if((r=Ge(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return zv(i.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){let s=Se.fromDate(r);return{timestampValue:Xo(i.serializer,s)}}if(r instanceof Se){let s=new Se(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:Xo(i.serializer,s)}}if(r instanceof Sn)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof en)return{bytesValue:mg(i.serializer,r._byteString)};if(r instanceof Je){let s=i.databaseId,a=r.firestore._databaseId;if(!a.isEqual(s))throw i.Sc(`Document reference is for database ${a.projectId}/${a.database} but should be for database ${s.projectId}/${s.database}`);return{referenceValue:vh(r.firestore._databaseId||i.databaseId,r._key.path)}}if(r instanceof Rn)return(function(a,c){return{mapValue:{fields:{[mh]:{stringValue:gh},[Gr]:{arrayValue:{values:a.toArray().map((h=>{if(typeof h!="number")throw c.Sc("VectorValues must only contain numeric values.");return Ih(c.serializer,h)}))}}}}}})(r,i);throw i.Sc(`Unsupported field value: ${wa(r)}`)})(n,e)}function $g(n,e){let t={};return Um(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):xn(n,((r,i)=>{let s=ui(i,e.mc(r));s!=null&&(t[r]=s)})),{mapValue:{fields:t}}}function Kg(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof Se||n instanceof Sn||n instanceof en||n instanceof Je||n instanceof pr||n instanceof Rn)}function Vh(n,e,t){if(!Kg(t)||!bm(t)){let r=wa(t);throw r==="an object"?e.Sc(n+" a custom object"):e.Sc(n+" "+r)}}function sh(n,e,t){if((e=Ge(e))instanceof ni)return e._internalPath;if(typeof e=="string")return Mh(n,e);throw ga("Field path arguments must be of type string or ",n,!1,void 0,t)}var lT=new RegExp("[~\\*/\\[\\]]");function Mh(n,e,t){if(e.search(lT)>=0)throw ga(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new ni(...e.split("."))._internalPath}catch{throw ga(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function ga(n,e,t,r,i){let s=r&&!r.isEmpty(),a=i!==void 0,c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let u="";return(s||a)&&(u+=" (found",s&&(u+=` in field ${r}`),a&&(u+=` in document ${i}`),u+=")"),new Q(q.INVALID_ARGUMENT,c+n+u)}function Wg(n,e){return n.some((t=>t.isEqual(e)))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ri=class{constructor(e,t,r,i,s){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=i,this._converter=s}get id(){return this._key.path.lastSegment()}get ref(){return new Je(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new oh(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){let t=this._document.data.field(Lh("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},oh=class extends ri{data(){return super.data()}};function Lh(n,e){return typeof e=="string"?Mh(n,e):e instanceof ni?e._internalPath:e._delegate._internalPath}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hT(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new Q(q.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var bs=class{},ah=class extends bs{};function On(n,e,...t){let r=[];e instanceof bs&&r.push(e),r=r.concat(t),(function(s){let a=s.filter((u=>u instanceof ch)).length,c=s.filter((u=>u instanceof _a)).length;if(a>1||a>0&&c>0)throw new Q(q.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(r);for(let i of r)n=i._apply(n);return n}var _a=class n extends ah{constructor(e,t,r){super(),this._field=e,this._op=t,this._value=r,this.type="where"}static _create(e,t,r){return new n(e,t,r)}_apply(e){let t=this._parse(e);return Hg(e._query,t),new fr(e.firestore,e.converter,$u(e._query,t))}_parse(e){let t=Oh(e.firestore);return(function(s,a,c,u,h,g,_){let E;if(h.isKeyField()){if(g==="array-contains"||g==="array-contains-any")throw new Q(q.INVALID_ARGUMENT,`Invalid Query. You can't perform '${g}' queries on documentId().`);if(g==="in"||g==="not-in"){vm(_,g);let S=[];for(let D of _)S.push(Im(u,s,D));E={arrayValue:{values:S}}}else E=Im(u,s,_)}else g!=="in"&&g!=="not-in"&&g!=="array-contains-any"||vm(_,g),E=uT(c,a,_,g==="in"||g==="not-in");return We.create(h,g,E)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}};function cn(n,e,t){let r=e,i=Lh("where",n);return _a._create(i,r,t)}var ch=class n extends bs{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new n(e,t)}_parse(e){let t=this._queryConstraints.map((r=>r._parse(e))).filter((r=>r.getFilters().length>0));return t.length===1?t[0]:Ot.create(t,this._getOperator())}_apply(e){let t=this._parse(e);return t.getFilters().length===0?e:((function(i,s){let a=i,c=s.getFlattenedFilters();for(let u of c)Hg(a,u),a=$u(a,u)})(e._query,t),new fr(e.firestore,e.converter,$u(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}};function Im(n,e,t){if(typeof(t=Ge(t))=="string"){if(t==="")throw new Q(q.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!Zm(e)&&t.indexOf("/")!==-1)throw new Q(q.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);let r=e.path.child(Ne.fromString(t));if(!se.isDocumentKey(r))throw new Q(q.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return jp(n,new se(r))}if(t instanceof Je)return jp(n,t._key);throw new Q(q.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${wa(t)}.`)}function vm(n,e){if(!Array.isArray(n)||n.length===0)throw new Q(q.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function Hg(n,e){let t=(function(i,s){for(let a of i)for(let c of a.getFlattenedFilters())if(s.indexOf(c.op)>=0)return c.op;return null})(n.filters,(function(i){switch(i){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new Q(q.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new Q(q.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}var ya=class{convertValue(e,t="none"){switch(kn(e)){case 0:return null;case 1:return e.booleanValue;case 2:return Fe(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(rn(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw ie(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let r={};return xn(e,((i,s)=>{r[i]=this.convertValue(s,t)})),r}convertVectorValue(e){let t=e.fields?.[Gr].arrayValue?.values?.map((r=>Fe(r.doubleValue)));return new Rn(t)}convertGeoPoint(e){return new Sn(Fe(e.latitude),Fe(e.longitude))}convertArray(e,t){return(e.values||[]).map((r=>this.convertValue(r,t)))}convertServerTimestamp(e,t){switch(t){case"previous":let r=Ia(e);return r==null?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp(fs(e));default:return null}}convertTimestamp(e){let t=nn(e);return new Se(t.seconds,t.nanos)}convertDocumentKey(e,t){let r=Ne.fromString(e);ve(Tg(r),9688,{name:e});let i=new Go(r.get(1),r.get(3)),s=new se(r.popFirst(5));return i.isEqual(t)||tn(`Document ${s} contains a document reference within a different database (${i.projectId}/${i.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),s}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Qg(n,e,t){let r;return r=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,r}var uh=class extends ya{constructor(e){super(),this.firestore=e}convertBytes(e){return new en(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new Je(this.firestore,null,t)}};/**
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
 */function dT(){return new Zl("count")}/**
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
 */var bn=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},Pn=class n extends ri{constructor(e,t,r,i,s,a){super(e,t,r,i,a),this._firestore=e,this._firestoreImpl=e,this.metadata=s}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new Br(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let r=this._document.data.field(Lh("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new Q(q.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,t={};return t.type=n._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};Pn._jsonSchemaVersion="firestore/documentSnapshot/1.0",Pn._jsonSchema={type:He("string",Pn._jsonSchemaVersion),bundleSource:He("string","DocumentSnapshot"),bundleName:He("string"),bundle:He("string")};var Br=class extends Pn{data(e={}){return super.data(e)}},sr=class n{constructor(e,t,r,i){this._firestore=e,this._userDataWriter=t,this._snapshot=i,this.metadata=new bn(i.hasPendingWrites,i.fromCache),this.query=r}get docs(){let e=[];return this.forEach((t=>e.push(t))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach((r=>{e.call(t,new Br(this._firestore,this._userDataWriter,r.key,r,new bn(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new Q(q.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(i,s){if(i._snapshot.oldDocs.isEmpty()){let a=0;return i._snapshot.docChanges.map((c=>{let u=new Br(i._firestore,i._userDataWriter,c.doc.key,c.doc,new bn(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter);return c.doc,{type:"added",doc:u,oldIndex:-1,newIndex:a++}}))}{let a=i._snapshot.oldDocs;return i._snapshot.docChanges.filter((c=>s||c.type!==3)).map((c=>{let u=new Br(i._firestore,i._userDataWriter,c.doc.key,c.doc,new bn(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter),h=-1,g=-1;return c.type!==0&&(h=a.indexOf(c.doc.key),a=a.delete(c.doc.key)),c.type!==1&&(a=a.add(c.doc),g=a.indexOf(c.doc.key)),{type:fT(c.type),doc:u,oldIndex:h,newIndex:g}}))}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new Q(q.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=n._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=ls.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let t=[],r=[],i=[];return this.docs.forEach((s=>{s._document!==null&&(t.push(s._document),r.push(this._userDataWriter.convertObjectMap(s._document.data.value.mapValue.fields,"previous")),i.push(s.ref.path))})),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function fT(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return ie(61501,{type:n})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */sr._jsonSchemaVersion="firestore/querySnapshot/1.0",sr._jsonSchema={type:He("string",sr._jsonSchemaVersion),bundleSource:He("string","QuerySnapshot"),bundleName:He("string"),bundle:He("string")};var mr=class extends ya{constructor(e){super(),this.firestore=e}convertBytes(e){return new en(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new Je(this.firestore,null,t)}};function ze(n){n=_t(n,Je);let e=_t(n.firestore,Vt);return eT(ci(e),n._key,{source:"server"}).then((t=>Xg(e,n,t)))}function Kt(n){n=_t(n,fr);let e=_t(n.firestore,Vt),t=ci(e),r=new mr(e);return tT(t,n._query,{source:"server"}).then((i=>new sr(e,r,n,i)))}function Jg(n,e,t){n=_t(n,Je);let r=_t(n.firestore,Vt),i=Qg(n.converter,e,t);return Yg(r,[Gg(Oh(r),"setDoc",n._key,i,n.converter!==null,t).toMutation(n._key,pt.none())])}function Fh(n){return Yg(_t(n.firestore,Vt),[new Xr(n._key,pt.none())])}function Mt(n,...e){n=Ge(n);let t={includeMetadataChanges:!1,source:"default"},r=0;typeof e[r]!="object"||wm(e[r])||(t=e[r++]);let i={includeMetadataChanges:t.includeMetadataChanges,source:t.source};if(wm(e[r])){let u=e[r];e[r]=u.next?.bind(u),e[r+1]=u.error?.bind(u),e[r+2]=u.complete?.bind(u)}let s,a,c;if(n instanceof Je)a=_t(n.firestore,Vt),c=va(n._key.path),s={next:u=>{e[r]&&e[r](Xg(a,n,u))},error:e[r+1],complete:e[r+2]};else{let u=_t(n,fr);a=_t(u.firestore,Vt),c=u._query;let h=new mr(a);s={next:g=>{e[r]&&e[r](new sr(a,h,u,g))},error:e[r+1],complete:e[r+2]},hT(n._query)}return(function(h,g,_,E){let A=new Es(E),S=new Is(g,A,_);return h.asyncQueue.enqueueAndForget((async()=>Ph(await ha(h),S))),()=>{A.Nu(),h.asyncQueue.enqueueAndForget((async()=>kh(await ha(h),S)))}})(ci(a),c,i,s)}function Yg(n,e){return(function(r,i){let s=new mt;return r.asyncQueue.enqueueAndForget((async()=>GE(await ZE(r),i,s))),s.promise})(ci(n),e)}function Xg(n,e,t){let r=t.docs.get(e._key),i=new mr(n);return new Pn(n,i,e._key,r,new bn(t.hasPendingWrites,t.fromCache),e.converter)}function Zg(n){return pT(n,{count:dT()})}function pT(n,e){let t=_t(n.firestore,Vt),r=ci(t),i=Cv(e,((s,a)=>new Yu(a,s.aggregateType,s._internalFieldPath)));return nT(r,n._query,i).then((s=>(function(c,u,h){let g=new mr(c);return new eh(u,g,h)})(t,n,s)))}/**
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
 */var mT={maxAttempts:5};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function is(n,e){if((n=Ge(n)).firestore!==e)throw new Q(q.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var lh=class{constructor(e,t){this._firestore=e,this._transaction=t,this._dataReader=Oh(e)}get(e){let t=is(e,this._firestore),r=new uh(this._firestore);return this._transaction.lookup([t._key]).then((i=>{if(!i||i.length!==1)return ie(24041);let s=i[0];if(s.isFoundDocument())return new ri(this._firestore,r,s.key,s,t.converter);if(s.isNoDocument())return new ri(this._firestore,r,t._key,null,t.converter);throw ie(18433,{doc:s})}))}set(e,t,r){let i=is(e,this._firestore),s=Qg(i.converter,t,r),a=Gg(this._dataReader,"Transaction.set",i._key,s,i.converter!==null,r);return this._transaction.set(i._key,a),this}update(e,t,r,...i){let s=is(e,this._firestore),a;return a=typeof(t=Ge(t))=="string"||t instanceof ni?cT(this._dataReader,"Transaction.update",s._key,t,r,i):aT(this._dataReader,"Transaction.update",s._key,t),this._transaction.update(s._key,a),this}delete(e){let t=is(e,this._firestore);return this._transaction.delete(t._key),this}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var hh=class extends lh{constructor(e,t){super(e,t),this._firestore=e}get(e){let t=is(e,this._firestore),r=new mr(this._firestore);return super.get(e).then((i=>new Pn(this._firestore,r,t._key,i._document,new bn(!1,!1),t.converter)))}};function Te(n,e,t){n=_t(n,Vt);let r={...mT,...t};return(function(s){if(s.maxAttempts<1)throw new Q(q.INVALID_ARGUMENT,"Max attempts must be at least 1")})(r),(function(s,a,c){let u=new mt;return s.asyncQueue.enqueueAndForget((async()=>{let h=await Ug(s);new Yl(s.asyncQueue,h,c,a,u).ju()})),u.promise})(ci(n),(i=>e(new hh(n,i))),r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ra(){return new Ts("deleteField")}function Ct(){return new rh("serverTimestamp")}function e_(...n){return new ih("arrayRemove",n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */(function(e,t=!0){(function(i){ii=i})(Pr),In(new St("firestore",((r,{instanceIdentifier:i,options:s})=>{let a=r.getProvider("app").getImmediate(),c=new Vt(new Au(r.getProvider("auth-internal")),new Pu(a,r.getProvider("app-check-internal")),(function(h,g){if(!Object.prototype.hasOwnProperty.apply(h.options,["projectId"]))throw new Q(q.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Go(h.options.projectId,g)})(a,i),a);return s={useFetchStreams:t,...s},c._setSettings(s),c}),"PUBLIC").setMultipleInstances(!0)),xt(Dp,Np,e),xt(Dp,Np,"esm2020")})();var t_=Nc({projectId:"trnasfer-2982c",authDomain:"trnasfer-2982c.firebaseapp.com",apiKey:"AIzaSyB8Yla5zv0r2i8pVqVVPB7W78feo69i99c",appId:"1:285593725279:web:a89cd45fadb20817416eea"},"transfer-academy"),de=jg(t_),ks=uu(t_,{persistence:du}),Mn=["\uBD80\uD3C9","\uAC15\uB0A8","\uC2E0\uCD0C","\uB178\uC6D0","\uC678\uBD80\uC0DD"],pe=(n,e,t)=>an(de,"academy",n,e,t),ka=n=>new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Seoul"}).format(n),Pe=()=>ka(new Date),Vn=n=>new Date((n?.toMillis()??Date.now())+324e5).toISOString().slice(0,19);function G(n,e){if(!n)throw Error(e)}var Ye=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),e=>e.toString(16).padStart(2,"0")).join("");async function ot(n){let e=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(n));return Array.from(new Uint8Array(e),t=>t.toString(16).padStart(2,"0")).join("")}var vt=n=>String(n||"").normalize("NFC").replace(/\s+/g,"").toLowerCase(),Cs=n=>/^\d{4}$/.test(n||"");function Uh(n){let e=r=>Cs(r.tail)?"n:"+vt(r.name)+":"+r.tail:null,t=new Map;for(let r of n){let i=e(r);i&&t.set(i,(t.get(i)||0)+1)}return n.map(r=>{let i=e(r);return i&&t.get(i)===1?i:r.pin})}function Ds(n,e,t){let r=t?e:n;return new Map(Uh(r).map((i,s)=>[r[s].id,i]))}var Ca=n=>"kiosk|"+n,Dt=(n,e)=>ot(n.link?[n.link,n.date,n.code,e].join(":"):n.room+":"+e),_e=null,Ue=new Map,yr=n=>n.since||(n.events.find(e=>e.category==="\uC218\uAC15\uBC18")?.day||n.created||"").slice(0,10),Ln=(n,e,t,r)=>n.attendance.find(i=>i.date===r&&i.lesson===t&&i.branch===e),Da=(n,e,t,r)=>n.attendance.find(i=>i.date===r&&i.branch===e&&i.lesson!==t&&["\uCD9C\uC11D","\uC9C0\uAC01","\uBCF4\uAC15"].includes(i.state)),Et=(n,e)=>[...Ue.values()].filter(t=>t.branch===n&&t.status==="\uB4F1\uB85D"&&(e===void 0||t.classroom===e)),Pa=[];function Ve(n){return G(Mn.includes(n)&&(_e?.branch===n||_e?.branch==="\uBCF8\uBD80"),"\uB2F4\uB2F9 \uBD84\uC6D0\uC744 \uD655\uC778\uD558\uC138\uC694."),n}function Nt(n){let e=Ue.get(n);return G(e,"\uD559\uC0DD \uBA85\uB2E8\uC744 \uB2E4\uC2DC \uD655\uC778\uD574 \uC8FC\uC138\uC694."),Ve(e.branch),e}function Re(n,e,t){n.events.unshift({category:e,note:t,actor:_e.login,day:Vn(),branch:n.branch})}function gT(){window.dispatchEvent(new Event("academy-changed"))}function _r(n){if(n.code==="permission-denied")sessionStorage.setItem("academy-issue","\uC811\uADFC \uAD8C\uD55C\uC774 \uBCC0\uACBD\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uB85C\uADF8\uC778\uD574 \uC8FC\uC138\uC694."),Ns().then(()=>location.replace("./"));else{let e=document.querySelector("#notice,#feedback");e&&(e.textContent="\uB3D9\uAE30\uD654\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694. "+n.message)}}async function _T(n){await Te(de,async e=>{let t=(await e.get(n)).data();if(!t?.pending)return;let r=n.parent.parent.id,i=pe(r,"students",t.id),s=(await e.get(i)).data(),a=(await e.get(pe(r,"lessons",t.lesson))).data();G(s&&a?.room===t.room,"\uC785\uC2E4\xB7\uC81C\uCD9C \uB0B4\uC5ED\uC758 \uC218\uC5C5\uC744 \uD655\uC778\uD558\uC138\uC694: "+t.name);let c=t.date,u=Ln(s,r,t.classroom,c);if(!t.answers.length&&(!u||u.state==="\uACB0\uC11D"||!u.state)){let g={date:c,lesson:t.classroom,branch:r,state:"\uCD9C\uC11D",arrived:Vn(t.arrived)},_=u?.state;u?(delete u.auto,delete u.reason,Object.assign(u,g)):s.attendance.unshift(g),Re(s,"\uCD9C\uC11D",c+" "+t.classroom+(a.link?" \xB7 \uAD50\uC2E4 \uC778\uC99D":" \xB7 \uAC1C\uC778 \uC785\uC2E4\uBC88\uD638")+(_?" \xB7 \uACB0\uC11D\uC5D0\uC11C \uBCC0\uACBD":""))}let h={pending:!1,answers:[]};if(t.answers.length){let g=a.bank&&JSON.parse(a.bank),_=Kf(t.questions,t.answers,g?{groups:g}:{key:a.key}),E=_.map(P=>P.word),A=Math.round(100*(t.questions.length-E.length)/t.questions.length);t.scores.push(A),g&&A<t.cutoff&&(h.questions=kr(g,t.questions));let S=!!g||A>=t.cutoff;h.review=_.map(P=>({word:P.word,chosen:P.chosen,answer:S?P.answer:null}));let D=Object.fromEntries(_.filter(P=>P.answer).map(P=>[P.word,P.answer]));s.grades.unshift({kind:"\uB370\uC77C\uB9AC",subject:"\uC5B4\uD718",date:c,branch:r,lesson:t.lesson,title:t.classroom+" \uC5B4\uD718 \uB370\uC77C\uB9AC",attempt:t.scores.length,score:A,maximum:100,origin:"\uC790\uB3D9 \uCC44\uC810",submitted:Vn(t.submitted),wrong:E,meanings:D}),Re(s,"\uB370\uC77C\uB9AC",c+" "+t.scores.length+"\uCC28 "+A+"\uC810")}e.set(i,s),e.update(n,{...h,scores:t.scores,canSubmit:!!t.questions.length&&(t.scores.at(-1)??-1)<t.cutoff})})}async function yT(n){return new Promise((e,t)=>{let r=!1,i=It(de,"academy",n,"students");Pa.push(Mt(i,{includeMetadataChanges:!0},a=>{if(!(a.metadata.fromCache||a.metadata.hasPendingWrites)){for(let[c,u]of Ue)u.branch===n&&Ue.delete(c);for(let c of a.docs)Ue.set(c.id,c.data());r&&gT(),r=!0,e()}},a=>r?_r(a):t(a)));let s=On(It(de,"academy",n,"seats"),cn("pending","==",!0));Pa.push(Mt(s,a=>{for(let c of a.docChanges())c.type!=="removed"&&_T(c.doc.ref).catch(_r)},_r))})}async function Ns(){for(;Pa.length;)Pa.pop()();_e=null,Ue.clear(),await hu(ks)}async function n_({login:n,password:e}){await Ns();try{await lu(ks,n.trim().toLowerCase()+"@transfer-ops.invalid",e)}catch(t){throw Error(t.code==="auth/too-many-requests"?"\uC7A0\uC2DC \uD6C4 \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694.":"\uC544\uC774\uB514\uC640 \uC554\uD638\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.")}}async function r_(){if(await ks.authStateReady(),!ks.currentUser)return{staff:null};try{_e=(await ze(an(de,"academyStaff",ks.currentUser.uid))).data(),G(_e?.active,"\uB4F1\uB85D\uB41C \uACC4\uC815\uC744 \uD655\uC778\uD558\uC138\uC694.");let n=_e.branch==="\uBCF8\uBD80"?Mn:[Ve(_e.branch)];return await Promise.all(n.map(yT)),{staff:{login:_e.login,branch:_e.branch},branches:n,dailyBranches:[]}}catch{throw await Ns(),Error("\uBD84\uC6D0 \uB4F1\uB85D\uACFC \uB124\uD2B8\uC6CC\uD06C \uC5F0\uACB0\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.")}}function i_(n){return new URL("../daily/",location.href).href+"#"+_e.dailyKey+"&scope="+n}globalThis.DiaryExams=(()=>{let n=c=>c.replace(/\s/g,"").replace(/\(예정\)$/,"").replace("\uB300\uD559\uAD50","\uB300").replace("\uC5EC\uC790\uB300","\uC5EC\uB300").replace("\uD55C\uAD6D\uC678\uAD6D\uC5B4\uB300","\uD55C\uAD6D\uC678\uB300").replace("\uC11C\uC6B8\uACFC\uD559\uAE30\uC220\uB300","\uC11C\uC6B8\uACFC\uAE30\uB300").replace(/한양대(?:\(?에리카\)?|\(?ERICA\)?)/i,"\uD55C\uC591\uB300(ERICA)");function e(c,u){let h=n(c.school),g=n(u.name),_=h.split("(")[0],E=(h.match(/\((.+)\)/)?.[1]||c.campus).replace("\uCEA0\uD37C\uC2A4","").trim();if(_!==g.split("(")[0])return!1;let A=g.match(/\((.+)\)/)?.[1];return _==="\uD55C\uC591\uB300"?A===(/에리카|ERICA|안산/i.test(E)?"ERICA":"\uC11C\uC6B8"):_==="\uC0C1\uBA85\uB300"?!!E&&A===E:_==="\uD64D\uC775\uB300"&&E==="\uC138\uC885"&&u.tags.includes("\uD544\uAE30")&&u.detail.includes("\uC11C\uC6B8\uCEA0\uD37C\uC2A4")||_==="\uAC74\uAD6D\uB300"&&/글로컬|충주/.test(E)||_==="\uC5F0\uC138\uB300"&&/미래|원주/.test(E)?!1:!A||A===E||!E&&["\uC11C\uC6B8","\uC8FD\uC804"].includes(A)}let t=c=>Number(c.slice(0,2))*60+Number(c.slice(3)),r=c=>String(Math.floor(c/60)).padStart(2,"0")+":"+String(c%60).padStart(2,"0"),i=([c,u])=>r(c)+"\u2013"+r(u);function s(c,u){let h=n(c.name),g=u.department,_=c.detail,E=u.field;if(!c.tags.some(U=>["\uD544\uAE30","\uBA74\uC811","\uC2E4\uAE30"].includes(U)))return;if(!c.tags.includes("\uD544\uAE30")){if(/군위탁편입|군위탁 편입학|군위탁 면접 영상|북한이탈주민 전형만/.test(_)||/^(의학과|약학과|간호학과|체육학과|ICT디자인학부|음악학과|디자인학과|건축학부 건축학전공)( 면접|\n|$)/.test(_)&&!g.includes(_.split(/[\n ]/)[0].replace(/학[과부]$/,""))||h==="\uC138\uC885\uB300"&&_==="\uCCB4\uC721\uD559\uACFC"&&!g.includes("\uCCB4\uC721")||h==="\uC0BC\uC721\uB300"&&/^(미술|체육|음악)/.test(_)&&!g.includes(_.slice(0,2))||h==="\uD55C\uC131\uB300"&&/동양화·서양화·한국무용/.test(_)&&!/동양화|서양화|한국무용/.test(g)||h==="\uC911\uC559\uB300"&&/약학부·우선선발/.test(_)&&!g.includes("\uC57D\uD559")||h==="\uC544\uC8FC\uB300"&&/자동차특성화/.test(_)&&!/의학|간호|약학|기계/.test(g)||h==="\uC131\uADE0\uAD00\uB300"&&/학사 컴퓨터교육/.test(_)&&u.track==="\uD559\uC0AC"&&!g.includes("\uCEF4\uD4E8\uD130\uAD50\uC721")||h==="\uB355\uC131\uC5EC\uB300"&&/동·서양화/.test(_)&&!/동양화|서양화|미술/.test(g)||h==="\uACBD\uD76C\uB300"&&/의·약학/.test(_)&&!/의학|약학/.test(g)||h==="\uACBD\uD76C\uB300"&&/예술/.test(_)&&!/예술|음악|디자인|미술/.test(g))return;if(!_.startsWith("ICT\uB514\uC790\uC778\uD559\uBD80"))return null}if(h==="\uAC00\uD1A8\uB9AD\uB300"&&_.includes("\uC2E0\uD559\uACFC")&&/신학과 제외/.test(_)===g.includes("\uC2E0\uD559\uACFC")||h==="\uC138\uC885\uB300"&&_.includes("\uCC3D\uC758\uC18C\uD504\uD2B8")&&/창의소프트학부 제외/.test(_)===g.includes("\uCC3D\uC758\uC18C\uD504\uD2B8")||h==="\uB2E8\uAD6D\uB300(\uC8FD\uC804)"&&/^(인문|자연)/.test(_)&&["\uC778\uBB38","\uC790\uC5F0"].includes(E)&&!_.startsWith(E)&&!/체육교육/.test(g))return;if(/예정|미실시 가능/.test(c.name+_))return null;if(h==="\uC131\uADE0\uAD00\uB300"&&["\uC778\uBB38","\uC790\uC5F0"].includes(E)){let U=_.match(/인문\s*(\d\d:\d\d)\s*·\s*자연\s*(\d\d:\d\d)\s*·\s*각\s*(\d+)분/);if(U){let R=t(U[E==="\uC778\uBB38"?1:2]);return[R,R+Number(U[3])]}}let A=_.split(`
`).filter(U=>!/^.*(?:입실|서류|제출|출력|도착|공지)/.test(U.split(/\d\d:\d\d/)[0])&&!/도착 마감|제출 시작|수험표 출력/.test(U));if(h==="\uC11C\uAC15\uB300"&&A.some(U=>U.includes("\uD559\uC0AC")))A=A.filter(U=>U.includes(E)&&U.includes(u.track));else if(A.some(U=>U.startsWith("\uC778\uBB38"))&&A.some(U=>U.startsWith("\uC790\uC5F0"))){let U=h==="\uD55C\uC591\uB300(\uC11C\uC6B8)"&&/간호.*야/.test(g)?"\uC778\uBB38":E;A=A.filter(R=>R.startsWith(U))}let S=A.flatMap(U=>[...U.matchAll(/([01]\d:\d\d|2[0-3]:\d\d)\s*[~–-]\s*([01]\d:\d\d|2[0-3]:\d\d)/g)]);if(S.length!==1||/이내|선택|약학전공 제외/.test(_))return null;let[,D,P]=S[0];return t(D)<t(P)?[t(D),t(P)]:null}function a(c,u){let h=u.map(S=>{let[D,P,U,R,V]=S.split("|");return{school:D,campus:P,department:U,field:R,track:V}}),g=new Set,_=[],E=new Map,A=new Map;for(let S of c){let D=h.filter(V=>e(V,S));if(!D.length)continue;let P=[];for(let V of D){g.add(V);let C=s(S,V);C!==void 0&&P.push({range:C,row:V})}if(S.tags.some(V=>["\uD544\uAE30","\uC2E4\uAE30","\uBA74\uC811"].includes(V))&&!P.length&&S.tags.every(V=>["\uD544\uAE30","\uC2E4\uAE30","\uBA74\uC811"].includes(V)))continue;let R={...S,applications:D,tests:P};_.push(R),P.length&&(E.has(S.date)||E.set(S.date,[]),E.get(S.date).push(R))}for(let[S,D]of E){let P=0,U=new Set,R=new Set;for(let[V,C]of D.entries())for(let x of D.slice(V+1))if(C.name!==x.name){U.add(C.name),U.add(x.name);for(let I of C.tests)for(let p of x.tests){let d=I.range,f=p.range,y=2;if(d&&f){let w=Math.max(d[0],f[0]),b=Math.min(d[1],f[1]);y=w<b?3:1,y===3&&R.add(C.name+" \xB7 "+x.name+" "+i([w,b]))}P=Math.max(P,y);for(let w of[C,x])w.level=Math.max(w.level||0,y)}}P&&A.set(S,{level:P,names:[...U],overlaps:[...R]})}return{items:_,warnings:A,missing:h.filter(S=>!g.has(S)),rows:h}}return{plan:a,span:i}})();var li="2027",Na={directory:"diaryDirectory"+li,shares:"diaryShares"+li,views:"diaryViews"+li},s_=()=>new Date(li+"-04-01T00:00:00Z");var o_=new TextEncoder,wT=n=>Array.from(new Uint8Array(n),e=>e.toString(16).padStart(2,"0")).join(""),a_=async n=>wT(await crypto.subtle.digest("SHA-256",o_.encode(n)));async function c_(n){let{choices:e,token:t,calendar:r}=n,{events:i,basis:s}=JSON.parse(r),{items:a,warnings:c,missing:u}=globalThis.DiaryExams.plan(i,e),h=a.map(({date:P,name:U,tags:R,detail:V,tests:C,level:x})=>({date:P,name:U,tags:R,detail:V,level:x,times:[...new Set(C.filter(I=>I.range).map(I=>globalThis.DiaryExams.span(I.range)))]})),g=o_.encode(JSON.stringify({events:h,warnings:[...c],basis:s,missing:[...new Set(u.map(P=>P.school))]})),_=crypto.getRandomValues(new Uint8Array(12)),E=await crypto.subtle.importKey("raw",Uint8Array.from(t.match(/../g),P=>parseInt(P,16)),"AES-GCM",!1,["encrypt"]),A=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:_},E,g)),S=new Uint8Array(12+A.length);S.set(_),S.set(A,12);let D="";for(let P=0;P<S.length;P+=8192)D+=String.fromCharCode(...S.subarray(P,P+8192));return{body:btoa(D),until:s_()}}var xa;function u_(){return G(_e,"\uBD84\uC6D0 \uB85C\uADF8\uC778 \uD6C4 \uC774\uC6A9\uD574 \uC8FC\uC138\uC694."),xa||(xa=Promise.all((_e.branch==="\uBCF8\uBD80"?["\uAC15\uB0A8","\uBD80\uD3C9","\uC2E0\uCD0C","\uB178\uC6D0","\uC678\uBD80\uC0DD","\uC2DC\uC5F0"]:[_e.branch,"\uC2DC\uC5F0"]).map(async n=>{let e=await ze(an(de,Na.directory,n));return G(e.exists(),"\uC9C0\uC6D0 \uBA85\uB2E8\uC774 \uC544\uC9C1 \uC900\uBE44\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4."),Object.entries(e.data().members).map(([t,r])=>({id:t,...r,branch:n}))})).then(n=>n.flat().sort((e,t)=>e.name.localeCompare(t.name,"ko"))).catch(n=>{throw xa=null,n})),xa}var Bh=n=>On(It(de,"cycles",li,"students",n,"applications"),cn("confirmed","==",!0)),qh=n=>[...new Set(n.docs.map(e=>{let t=e.data();return[t.school,t.campus,t.department,t.field,t.track].join("|")}))];function IT(n,e,t){return G(_e&&/^[a-f0-9]{64}$/.test(n),"\uD559\uC0DD\uC744 \uB2E4\uC2DC \uC120\uD0DD\uD574 \uC8FC\uC138\uC694."),Mt(Bh(n),{includeMetadataChanges:!0},r=>{!r.metadata.hasPendingWrites&&!r.metadata.fromCache&&e(qh(r))},t)}async function vT(n,e){G(_e&&n.every(r=>/^[a-f0-9]{64}$/.test(r)),"\uD559\uC0DD\uC744 \uB2E4\uC2DC \uC120\uD0DD\uD574 \uC8FC\uC138\uC694.");let t={};for(let r=0;r<n.length;r+=10)await Promise.all(n.slice(r,r+10).map(async i=>{t[i]=qh(await Kt(Bh(i)))})),e?.(Math.min(r+10,n.length),n.length);return t}async function ET(n,e,t){G((await u_()).some(s=>s.id===n),"\uB2F4\uB2F9 \uD559\uC0DD\uC744 \uD655\uC778\uD558\uC138\uC694.");let r=an(de,Na.shares,n),i=async s=>an(de,Na.views,await a_(s));return Te(de,async s=>{let a=(await s.get(r)).data();if(e==="revoke"){a&&(s.delete(await i(a.token)),s.delete(r));return}let c=qh(await Kt(Bh(n)));G(c.length,"\uC9C0\uC6D0 \uD655\uC815 \uD6C4 \uBC1C\uAE09\uD558\uC138\uC694.");let u=a?.token||Ye(32),h={token:u,choices:c,calendar:JSON.stringify(t)};return s.set(r,h),s.set(await i(u),await c_(h)),new URL("../schedule/#"+u,location.href).href})}var Oa={roster:u_,watch:IT,share:ET,choices:vT};var D_=df(f_());var Gh=3e4,$h=12e4,Ma=new Map;function TT(n,e,t){let r=Ma.get(n);(!r||r.nonce!==e)&&Ma.set(n,{nonce:e,fresh:t,at:Date.now()})}var wr=n=>pe(n,"kiosk","config"),Fn=(n,e)=>pe(n,"kiosk",e),jh=(n,e)=>pe(n,"kiosk","pair-"+e),di=n=>/^[0-9a-f]{32}$/.test(n||""),zh=()=>({date:"",code:"",nonce:Ye(8),prev:"",prev2:""});function bT(n){let e;do e=String(1e5+parseInt(Ye(4),16)%9e5);while(e===n);return e}var hi=new Map;async function Un(n,{fresh:e=!1}={}){Ve(n);let t=hi.get(n);if(!e&&t&&Date.now()-t.at<6e4)return t.value;let r;try{r=(await ze(wr(n))).data()||{enabled:!1}}catch(i){if(i.code!=="permission-denied")throw i;r={enabled:!1,unavailable:!0}}return hi.set(n,{value:r,at:Date.now()}),r}async function m_(n){let e=await Un(n);return e.unavailable?{enabled:!1,unavailable:!0}:{enabled:!!e.enabled}}async function g_(n,e){Ve(n),G(_e.branch===n,"\uC18C\uC18D \uBD84\uC6D0\uC5D0\uC11C \uC124\uC815\uD558\uC138\uC694.");let t=await Te(de,async r=>{let i=(await r.get(wr(n))).data()||{},s=di(i.tablet)?i.tablet:Ye(16);s!==i.tablet&&r.set(Fn(n,s),{...zh(),rotated:Ct()});let a={enabled:!!e,tablet:s,by:_e.login,at:Se.now()};return r.set(wr(n),a),a});return hi.set(n,{value:t,at:Date.now()}),{enabled:t.enabled}}async function __(n){return(await Un(n,{fresh:!0})).enabled?Te(de,async e=>{let t=(await e.get(wr(n))).data()||{};if(!t.enabled)return null;let r=!di(t.tablet),i=r?Ye(16):t.tablet,s=Fn(n,i),a=r?null:(await e.get(s)).data();if(a?.date===Pe()&&a.code)return a.code;let c=bT(a?.code);return e.set(s,{date:Pe(),code:c,nonce:Ye(8),prev:"",prev2:"",rotated:Ct()}),r&&(e.set(wr(n),{...t,tablet:i}),hi.delete(n)),c}):null}async function y_(n,{renew:e=!1}={}){Ve(n),G(_e.branch===n,"\uC18C\uC18D \uBD84\uC6D0 \uACC4\uC815\uC73C\uB85C \uC5F0\uACB0\uD558\uC138\uC694.");let t=await Te(de,async i=>{let s=(await i.get(wr(n))).data();G(s?.enabled,"\uBA3C\uC800 \uC785\uAD6C \uD0DC\uBE14\uB9BF \uC0AC\uC6A9\uC744 \uCF1C\uC138\uC694.");let a=di(s.tablet),c=a?(await i.get(Fn(n,s.tablet))).data():null;if(a&&!e)return c||i.set(Fn(n,s.tablet),{...zh(),rotated:Ct()}),s.tablet;let u=Ye(16);return i.set(Fn(n,u),{...c||zh(),rotated:Ct()}),i.set(wr(n),{...s,tablet:u,by:_e.login,at:Se.now()}),c&&i.delete(Fn(n,s.tablet)),u});hi.delete(n);let r=Ye(16);return await Jg(jh(n,r),{tablet:t,created:Ct()}),AT(n,r).catch(()=>{}),{token:r,ms:$h}}async function AT(n,e){let t=(await Kt(It(de,"academy",n,"kiosk"))).docs,r=Date.now()-6e5;await Promise.all(t.filter(i=>i.id.startsWith("pair-")&&i.id!=="pair-"+e&&(i.data().created?.toMillis?.()??0)<r).map(i=>Fh(i.ref)))}async function w_(n,e){G(Mn.includes(n)&&/^[0-9a-f]{32}$/.test(e||""),"\uC5F0\uACB0 QR\uC744 \uB2E4\uC2DC \uC2A4\uCE94\uD558\uC138\uC694.");let t;try{t=(await ze(jh(n,e))).data()}catch(r){throw r.code==="permission-denied"?Error("\uC5F0\uACB0 QR \uC2DC\uAC04\uC774 \uC9C0\uB0AC\uAC70\uB098 \uC774\uBBF8 \uC0AC\uC6A9\uD55C QR\uC785\uB2C8\uB2E4. \uAD50\uC9C1\uC6D0 \uD654\uBA74\uC5D0\uC11C \uC0C8 \uC5F0\uACB0 QR\uC744 \uB744\uC6CC \uB2E4\uC2DC \uC2A4\uCE94\uD558\uC138\uC694."):r}return G(di(t?.tablet),"\uC5F0\uACB0 QR\uC744 \uB2E4\uC2DC \uC2A4\uCE94\uD558\uC138\uC694."),await Fh(jh(n,e)).catch(()=>{}),t.tablet}function I_(n,e,t=_r,r=null){r||G(_e&&(_e.branch===n||_e.branch==="\uBCF8\uBD80"),"\uB2F4\uB2F9 \uBD84\uC6D0\uC744 \uD655\uC778\uD558\uC138\uC694.");let i=null,s="",a,c="",u=!1,h=()=>{let A=Pe(),S=a===null?{date:A,missing:!0}:a?.date===A&&a.code?{date:A,code:a.code,nonce:a.nonce}:{date:A},D=[S.date,S.code,S.nonce,S.missing].join("|");D!==c&&(c=D,e(S))},g=A=>{if(u||A===s)return;i?.(),s=A,a=void 0;let S=!0;i=Mt(Fn(n,A),{includeMetadataChanges:!0},D=>{D.metadata.fromCache||(a=D.data()||null,a?.nonce&&TT(n,a.nonce,!S),S=!1,h(),!a&&!r&&(hi.delete(n),_()))},D=>{i=null,s="",t(D)})},_=async()=>{if(r)return g(r);try{let A=await Un(n);di(A.tablet)&&g(A.tablet)}catch(A){t(A)}};_();let E=setInterval(()=>{h(),r||_()},6e4);return()=>{u=!0,i?.(),clearInterval(E)}}var Va=new Map;async function v_(n,e=null){let t=n+"|"+(e||""),r=Va.get(t);if(r&&Date.now()-r.at<2e4)return;let i={at:Date.now()};Va.set(t,i);try{if(e)return void await p_(n,e);Ve(n);for(let s of[!1,!0]){let a=(await Un(n,{fresh:s})).tablet;if(!di(a)||await p_(n,a)!=="missing")return}}finally{Va.get(t)===i&&Va.delete(t)}}async function p_(n,e){let t=Fn(n,e),r=null,i=!1;try{await Te(de,async s=>{r=null,i=!1;let a=(await s.get(t)).data();if(!a){i=!0;return}if(a.date!==Pe())return;let c=Ma.get(n);c&&c.fresh&&c.nonce===a.nonce&&Date.now()-c.at<Gh-5e3||(r=Ye(8),s.update(t,{nonce:r,prev:a.nonce,prev2:a.prev||"",rotated:Ct()}))})}catch(s){if(s.code!=="permission-denied")throw s;return await ze(t),"raced"}return r&&Ma.set(n,{nonce:r,fresh:!0,at:Date.now()}),i?"missing":r?"rotated":"skipped"}var RT=14,Kh=async(n,e,t)=>pe(n,"lessons",await ot(e+"|"+t)),fi=(n,e)=>e.kiosk?{...e,link:Ca(n)}:e,un=n=>!!(n?.bank||n?.key?.length);async function E_(n,e,t){for(let r=0;r<n.length;r+=e)await t(n.slice(r,r+e))}var xs=null;async function Wh(n){let e=pe(Ve(n),"plans","clock"),t=()=>ka(new Date(xs.ms+performance.now()-xs.at));return xs&&performance.now()-xs.at<6e5&&t()===Pe()||(await Te(de,async r=>{r.set(e,{at:Ct()})}),xs={ms:(await ze(e)).data().at.toMillis(),at:performance.now()}),t()}async function Hh(n){let e=await Wh(n);G(e===Pe(),"\uC774 PC\uC758 \uB0A0\uC9DC("+Pe()+")\uAC00 \uC2E4\uC81C \uB0A0\uC9DC("+e+")\uC640 \uB2E4\uB985\uB2C8\uB2E4. PC \uC2DC\uACC4\uB97C \uB9DE\uCD98 \uB4A4 \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694.")}var PT=["questions","scores","arrived","submitted","review"],kT=n=>Object.fromEntries(PT.filter(e=>n[e]!==void 0).map(e=>[e,n[e]]));function Qh(n,e,t,{mine:r,old:i,groups:s=[],previous:a=[]}={}){let c=r?.id===n.id?r:null,u={...i?.kept||{},...c?.kept||{}};c&&c.lesson!==t&&(u[c.lesson]=kT(c));let h=c?.lesson===t?c:u[t]||i||null;delete u[t];let g=h?.scores||[],_=e.key?.length?e.questions:h?.questions?.length?h.questions:kr(s,a);return{id:n.id,name:n.name,room:e.room,classroom:e.classroom,date:e.date,lesson:t,cutoff:e.cutoff,link:e.link||"",questions:_,scores:g,arrived:h?.arrived||null,submitted:h?.submitted||null,pending:!1,answers:[],...h?.review?{review:h.review}:{},...Object.keys(u).length?{kept:u}:{},canSubmit:!!_.length&&(g.at(-1)??-1)<e.cutoff}}var La=(n,e)=>!!n&&n.id!==e.id&&!!n.room,Fa=n=>n+" \uD559\uC0DD\uC758 \uC785\uC2E4\xB7\uB2F5\uC548\uC744 \uCC98\uB9AC\uD558\uB294 \uC911\uC785\uB2C8\uB2E4. \uC7A0\uC2DC \uB4A4 \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694.";async function Os(n,e){let t=new Map;for(let i of e){let s=i.branch+"|"+i.classroom;i.classroom&&!t.has(s)&&t.set(s,{ref:await Kh(i.branch,i.classroom,Pe())})}await Promise.all([...t.values()].map(async i=>{i.data=(await n.get(i.ref)).data()}));let r=(await Promise.all(e.map(async i=>{let s=t.get(i.branch+"|"+i.classroom);if(!s?.data)return null;let a=s.data.seatIds?s.data.seatIds[i.id]:await Dt(fi(i.branch,s.data),i.pin);if(!a)return null;let c=pe(i.branch,"seats",a),u=(await n.get(c)).data();return!u||u.id!==i.id||u.lesson!==s.ref.id?null:(G(!u.pending,Fa(i.name)),s.data.opened?{l:s,ref:c,id:i.id}:null)}))).filter(Boolean);return()=>{for(let{l:i,ref:s,id:a}of r)n.update(s,{room:"",canSubmit:!1}),i.data.seatIds&&n.update(i.ref,{["seatIds."+a]:Ra(),byName:e_(a)})}}async function Ua(n,e,t=[]){Ve(n);let r=new Map([...Ue].concat(t.map(a=>[a.id,a]))),i=a=>a?.branch===n&&a.status==="\uB4F1\uB85D",s=await Kh(n,e,Pe());return Te(de,async a=>{let c=(await a.get(s)).data();if(!c?.opened||!c.seatIds)return{added:[],changed:[]};let u=fi(n,c),h=async p=>(await a.get(pe(n,"seats",p))).data(),g=p=>{let d=[...p.values()].filter(i),f=d.filter(y=>y.classroom===e);return{students:f,creds:Ds(f,d,c.kiosk)}},_=g(r),E=(await Promise.all(_.students.map(async p=>c.seatIds[p.id]===await Dt(u,_.creds.get(p.id))?null:p.id))).filter(Boolean);if(!E.length)return{added:[],changed:[]};let A=new Map(r);for(let p of await Promise.all(E.map(d=>a.get(pe(n,"students",d)))))A.set(p.id,p.data());let{students:S,creds:D}=g(A),P=(await Promise.all(S.filter(p=>E.includes(p.id)).map(async p=>{let d=c.seatIds[p.id],f=d&&await h(d),y=f?.id===p.id&&f.lesson===s.id?f:null;if(y?.arrived||y?.pending)return{p,keep:d,old:y};let w=D.get(p.id),b=await Dt(u,w);if(d===b)return null;let T=await h(b);if(La(T,p)&&w!==p.pin){if(w=p.pin,b=await Dt(u,w),d===b)return null;T=await h(b)}return G(!La(T,p),p.name+" \uD559\uC0DD\uC758 \uC624\uB298 \uC790\uB9AC\uB97C \uB9CC\uB4E4\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uCD9C\uC11D\uBD80\uC5D0\uC11C \uC218\uC5C5\uC744 \uB9C8\uAC10\uD558\uACE0 \uB2E4\uC2DC \uC5EC\uC138\uC694."),G(!(T?.id===p.id&&T.pending),Fa(p.name)),{p,have:d,want:b,old:y,mine:T,byName:w.startsWith("n:")}}))).filter(Boolean),U={},R=[],V=[],C=c.bank?JSON.parse(c.bank):[],x=new Set(c.byName||[]),I=[];for(let{p,keep:d,have:f,want:y,old:w,mine:b,byName:T}of P){if(d){w.name!==p.name&&a.update(pe(n,"seats",d),{name:p.name});continue}let $=Qh(p,c,s.id,{mine:b,old:w,groups:C,previous:I});I=$.questions,a.set(pe(n,"seats",y),$),w&&a.update(pe(n,"seats",f),{room:"",canSubmit:!1}),U["seatIds."+p.id]=y,(f?V:R).push(p.name),T?x.add(p.id):x.delete(p.id)}return Object.keys(U).length&&a.update(s,{...U,byName:[...x]}),{added:R,changed:V}})}async function Ir(n,e,t=[]){let r={added:[],changed:[],failed:[]};for(let i of new Set(e))if(i)try{let s=await Ua(n,i,t);r.added.push(...s.added),r.changed.push(...s.changed)}catch(s){r.failed.push(i+" \xB7 "+s.message)}return r}async function Jh(n,e){let t=await Kh(n,e,Pe()),r=On(It(de,"academy",n,"students"),cn("classroom","==",e),cn("status","==","\uB4F1\uB85D"));for(let i=0;i<8;i++){await Ua(n,e);let[s,a]=await Promise.all([Zg(r),ze(t)]),c=Object.keys(a.data()?.seatIds||{}).length;if(s.data().count<=c)return;await new Promise(u=>setTimeout(u,250))}}var CT=(n,e,t,r)=>n.classroom===e?yr(n)<t||!r&&yr(n)===t:n.was?.classroom===e&&n.was.since<t&&t<n.was.on;function T_(n,e,{classroom:t,date:r},i){let s=pe(n,"students",e);return Te(de,async a=>{let c=(await a.get(s)).data();if(c?.status!=="\uB4F1\uB85D"||!CT(c,t,r,i)||Da(c,n,t,r))return null;let u=Ln(c,n,t,r);return(i?u:u?.state)?null:(u?u.state="\uACB0\uC11D":c.attendance.unshift({date:r,lesson:t,branch:n,state:"\uACB0\uC11D",...i?{auto:!0}:{}}),Re(c,"\uACB0\uC11D",r+" "+t+(i?" \xB7 \uBBF8\uC785\uC2E4 \uC790\uB3D9 \uAE30\uB85D":" \xB7 \uCD9C\uACB0 \uC5C6\uB294 \uD559\uC0DD \uC77C\uAD04 \uAE30\uB85D")),a.set(s,c),c)}).then(a=>a?(Ue.set(a.id,a),a.name):null)}async function b_(n,e){let t=pe(n,"lessons",e),r=(await ze(t)).data(),i=Object.keys(r?.seatIds||{}),s={absent:[],waiting:0};if(!r||r.opened)return s;if(i.length){let a=new Map((await Kt(On(It(de,"academy",n,"seats"),cn("lesson","==",e)))).docs.map(h=>[h.id,h.data()])),c=i.filter(h=>a.get(r.seatIds[h])?.arrived),u=i.filter(h=>!c.includes(h));c.length&&u.length&&(un(r)||c.length>=3&&c.length*2>=i.length?await E_(u,5,async h=>{s.absent.push(...(await Promise.all(h.map(g=>T_(n,g,r,!0)))).filter(Boolean))}):s.waiting=u.length)}return r.tally&&await Te(de,async a=>{let c=(await a.get(t)).data();c?.room===r.room&&!c.opened&&a.update(t,{tally:!1})}),s}async function A_(n,e,t){return b_(Ve(n),await ot(e+"|"+t))}async function S_(n){await Hh(Ve(n));let e=It(de,"academy",n,"lessons"),t=new Map;for(let s of["opened","tally"])for(let a of(await Kt(On(e,cn(s,"==",!0)))).docs)a.data().date<Pe()&&t.set(a.id,a);let r=ka(new Date(Date.now()-RT*864e5)),i=[];for(let s of[...t.values()].sort((a,c)=>a.data().date.localeCompare(c.data().date))){let{date:a,classroom:c,room:u}=s.data();await Te(de,async g=>{let _=(await g.get(s.ref)).data();_?.opened&&_.room===u?g.update(s.ref,{opened:!1,tally:!!_.seatIds&&a>=r}):_?.tally&&a<r&&g.update(s.ref,{tally:!1})});let h=a>=r?await b_(n,s.id):{absent:[]};h.absent.length&&i.push({date:a,classroom:c,names:h.absent})}return i}async function R_({branch:n,classroom:e,date:t}){Ve(n),G(e&&/^20\d\d-\d\d-\d\d$/.test(t)&&t<=Pe(),"\uC218\uAC15\uBC18\uACFC \uB0A0\uC9DC\uB97C \uD655\uC778\uD558\uC138\uC694.");let r=[];return await E_(Et(n,e),5,async i=>{r.push(...(await Promise.all(i.map(s=>Ln(s,n,e,t)?.state?null:T_(n,s.id,{date:t,classroom:e},!1)))).filter(Boolean))}),{absent:r,waiting:0}}var ln="",P_=null,Yh=null,pi=null,Vs=null,Xh=null,Zh=[];function N_(n){let e=(0,D_.default)(0,"M");return e.addData(n),e.make(),e.createDataURL(5,20)}var td=n=>n.book+" \xB7 "+n.unit+" "+n.start+"~"+n.end;async function k_(n,e,t,r){let i=!!r,s=i?!!r.kiosk:(await Un(n)).enabled,a=Ds(e,t,s),c=i&&Array.isArray(r.byName)?new Set(r.byName):null;return u=>{let h=!!a.get(u.id)?.startsWith("n:"),g=Cs(u.tail);return{entry:(c?c.has(u.id):h)?"name":"pin",tail:g,dup:g&&!h}}}function DT(n){let e;do e=String(1e5+parseInt(Ye(4),16)%9e5);while(e===n);return e}function ed(n,e){G(n?.format==="eduwill.daily.v1"&&n.groups.includes(e)&&Array.isArray(n.tests),"\uB370\uC77C\uB9AC \uCD9C\uC81C \uD30C\uC77C\uC744 \uD655\uC778\uD558\uC138\uC694.");let t=n.tests.filter(r=>r.group===e);return G(t.length&&t.every(r=>r.day>=n.first&&r.day<=n.last&&r.words.length>0&&r.words.length<=30&&r.words.every(i=>i.length===2&&i.every(s=>typeof s=="string"&&s.trim()))),"\uC2DC\uD5D8\uC9C0\uC758 \uBC18\uACFC \uBB38\uD56D\uC744 \uD655\uC778\uD558\uC138\uC694."),t}function NT(n,e){if(ln===n.path)return Yh.promise;P_?.(),Yh?.resolve(),ln=n.path,Zh=[],Vs=null,pi=null,Xh=null;let t=[],r=Yh={},i=2;return r.promise=new Promise((s,a)=>{r.resolve=s;let c=(u,h)=>{let g=!1;t.push(Mt(u,{includeMetadataChanges:!0},_=>{_.metadata.fromCache||_.metadata.hasPendingWrites||ln!==n.path||(h(_.data()),g?window.dispatchEvent(new Event("academy-changed")):(g=!0,--i||s()))},_=>{g?_r(_):(ln===n.path&&(ln=""),a(_))}))};c(n,u=>pi=u),c(e,u=>Vs=u?JSON.parse(u.tests):null)}),P_=()=>t.forEach(s=>s()),r.promise}var C_=new Map;function xT(n,e,t){Date.now()-(C_.get(t)||0)<1e4||(C_.set(t,Date.now()),setTimeout(()=>Ua(n,e).catch(()=>{}),3e3))}var Ba=async(n,e,t)=>pe(n,"lessons",await ot(e+"|"+t)),x_=async(n,e)=>(await ot("class-v2|"+n+"|"+e)).slice(0,40),O_=n=>G(Number.isInteger(n)&&n>=1&&n<=100,"\uD1B5\uACFC \uAE30\uC900\uC744 \uD655\uC778\uD558\uC138\uC694."),qa="\uB2E4\uB978 PC\uC5D0\uC11C \uC218\uC5C5 \uC0C1\uD0DC\uAC00 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4.";async function V_({branch:n,classroom:e,date:t,sections:r,fixed:i,batch:s,cutoff:a}){await Hh(n);let c=await Ba(n,e,t),u=Ye(20),h=(await ze(c)).data();G(Et(n,e).length,"\uB4F1\uB85D\uC0DD\uACFC \uC218\uC5C5\uC744 \uD655\uC778\uD558\uC138\uC694.");let g=await __(n),_=await x_(n,e),E=un(h)?[]:await Vc(r,i?null:s,_e.dailyKey);await Te(de,async A=>{let S=(await A.get(c)).data();if(S?.room===u&&S.opened)return;G(!S?.opened,qa);let D={opened:!0,tally:!0,until:Se.fromMillis(new Date(t+"T00:00:00+09:00").getTime()+864e5),classroom:e,date:t,room:u,cutoff:un(S)?S.cutoff:a,ranges:un(S)?S.ranges:r.map(td),link:_,code:g||DT(S?.code)};O_(D.cutoff),g&&(D.kiosk=!0),S?.key?.length?Object.assign(D,{questions:S.questions,key:S.key}):(S?.bank||E.length)&&(D.bank=S?.bank||JSON.stringify(E));let P=Et(n,e),U=fi(n,D),R=Ds(P,Et(n),D.kiosk),V=async f=>(await A.get(pe(n,"seats",f))).data(),C=(await Promise.all(P.map(async f=>{let y=R.get(f.id),w=await Dt(U,y),b=S&&(S.seatIds?S.seatIds[f.id]:await Dt(fi(n,S),f.pin)),T=b?await V(b):null,$=b===w?T:D.kiosk?await V(w):null;if(La($,f)&&y!==f.pin&&(y=f.pin,w=await Dt(U,y),$=await V(w)),G(!T?.pending&&!($?.id===f.id&&$.pending),Fa(f.name)),$?.id===f.id&&$.lesson!==c.id){let K=(await A.get(pe(n,"students",f.id))).data();if(K?.status!=="\uB4F1\uB85D"||K.classroom!==e)return null}return{p:f,cred:y,want:w,mine:$,old:T?.lesson===c.id?T:null}}))).filter(Boolean);G(C.length,"\uB4F1\uB85D\uC0DD\uACFC \uC218\uC5C5\uC744 \uD655\uC778\uD558\uC138\uC694.");let x=D.bank?JSON.parse(D.bank):[],I={},p=[],d=[];for(let{p:f,cred:y,want:w,mine:b,old:T}of C){let $=Qh(f,D,c.id,{mine:b,old:T,groups:x,previous:d});d=$.questions,I[f.id]=w,y.startsWith("n:")&&p.push(f.id),A.set(pe(n,"seats",w),$)}A.set(c,{...D,seatIds:I,byName:p})}),await Jh(n,e).catch(()=>{})}async function OT({branch:n,classroom:e,date:t,room:r,sections:i,fixed:s,batch:a,cutoff:c}){O_(c);let u=await Ba(n,e,t),h=await Vc(i,s?null:a,_e.dailyKey),g=JSON.stringify(h);G(h.length,"\uC2DC\uD5D8\uC9C0 \uC5F0\uACB0 \uC0C1\uD0DC\uB97C \uD655\uC778\uD558\uC138\uC694."),await Te(de,async _=>{let E=(await _.get(u)).data();if(E?.room===r&&E.opened&&E.bank===g&&E.cutoff===c)return;G(E?.opened&&E.room===r&&!un(E),qa);let A=E.seatIds||Object.fromEntries(await Promise.all(Et(n,e).map(async P=>[P.id,await Dt(fi(n,E),P.pin)]))),S=await Promise.all(Object.entries(A).map(async([P,U])=>{let R=pe(n,"seats",U);return{id:P,at:R,seat:(await _.get(R)).data()}})),D=[];for(let{id:P,at:U,seat:R}of S){if(R?.id!==P||R.lesson!==u.id)continue;let V=kr(h,D);D=V,_.update(U,{questions:V,cutoff:c,canSubmit:!!V.length&&(R.scores.at(-1)??-1)<c})}_.update(u,{bank:g,cutoff:c,ranges:i.map(td),...E.seatIds?{}:{seatIds:A,byName:[]}})}),await Jh(n,e).catch(()=>{})}async function VT({branch:n,classroom:e,date:t,room:r}){let i=await Ba(n,e,t);await Te(de,async s=>{let a=(await s.get(i)).data();a?.room===r&&!a.opened||(G(a?.opened&&a.room===r,qa),s.update(i,{opened:!1,tally:!!a.seatIds}))})}async function M_({branch:n,classroom:e,plan:t,batch:r}){Ve(n);let i=Pe(),s=await Ba(n,e,i),a=async()=>{let g=(await ze(s)).data();return g?{skipped:!0,manual:!!g.opened&&!g.kiosk}:null},c=await a();if(c)return c;let u=(await ze(pe(n,"plans",s.id))).data(),h=[];try{t?.branch===n&&(h=ed(t,e).filter(g=>g.day===i))}catch{}try{await V_({branch:n,classroom:e,date:i,sections:u?JSON.parse(u.tests):h,fixed:!!u,batch:r,cutoff:80})}catch(g){let _=g.message===qa&&await a();if(_)return _;throw g}return{opened:!0}}async function nd(n,e){let{classroom:t,date:r}=e,i=Ve(e.branch),s=Et(i);if(n==="rooms")return[...new Set(s.map(S=>S.classroom))].sort();let a=s.filter(S=>S.classroom===t);G(t&&r,"\uC218\uAC15\uBC18\uACFC \uB0A0\uC9DC\uB97C \uC120\uD0DD\uD558\uC138\uC694.");let c=await ot(t+"|"+r),u=pe(i,"lessons",c),h=pe(i,"plans",c);if(n==="sync"){G(e.group===t&&e.plan.branch===i,"\uBD84\uC6D0\uACFC \uBC18\uC774 \uC77C\uCE58\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.");let S=ed(e.plan,t);return ln!==u.path?{state:"current"}:(Zh=S.filter(D=>D.day===r),Xh=e.batch,{state:Vs?"manual":"linked"})}if(n==="plan"){let S=ed(e.plan,e.group),D=[...new Set(S.map(U=>U.day))];G(D.length<=200,"\uD55C \uB2EC \uBD84\uB7C9\uC529 \uC5F0\uACB0\uD558\uC138\uC694.");let P=await Promise.all(D.map(async U=>[pe(i,"plans",await ot(t+"|"+U)),U]));return Te(de,async U=>{for(let[R,V]of P)U.set(R,{tests:JSON.stringify(S.filter(C=>C.day===V))})})}if(G(n==="board"||r===Pe(),"\uC624\uB298 \uC218\uC5C5\uC5D0\uC11C \uC9C4\uD589\uD558\uC138\uC694."),n==="pin"){let S=Nt(e.student);G(a.includes(S),"\uBC18\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.");let D=(await k_(i,a,s,ln===u.path&&pi?.opened?pi:null))(S);return{pin:S.pin,tail:S.tail||"",...D}}n==="board"&&await NT(u,h),G(ln===u.path,"\uC120\uD0DD\uD55C \uBC18\uC744 \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694.");let g=pi,_=Vs||Zh,E={branch:i,classroom:t,date:r,sections:_,fixed:!!Vs,batch:Xh,cutoff:e.cutoff,room:g?.room};if(n==="board"){let S=await x_(i,t),D=!!g?.opened&&Pe()===r,P=new URL("student.html",location.href),U=D&&!g.link;P.search=new URLSearchParams(U?{branch:i,room:g.room}:{branch:i,room:S,v:"2"}),D&&g.seatIds&&a.some(C=>!g.seatIds[C.id])&&xT(i,t,u.path);let R=await k_(i,a,s,D?g:null);return{people:a.map(C=>{let x=Ln(C,i,t,r),I=C.grades.filter(d=>d.date===r&&d.kind==="\uB370\uC77C\uB9AC"&&d.subject==="\uC5B4\uD718"&&(d.lesson?d.lesson===c:d.branch===i)).sort((d,f)=>d.attempt-f.attempt).map(d=>100*d.score/d.maximum),p=I.length?I.at(-1)>=(g?.cutoff??80)?"\uD1B5\uACFC":"\uC7AC\uC2DC\uD5D8":un(g)?"\uBBF8\uC751\uC2DC":"\uC2DC\uD5D8 \uC804";return{id:C.id,name:C.name,attendance:x?.state,reason:x?.reason||"",arrived:x?.arrived||"",auto:!!x?.auto,since:yr(C),elsewhere:Da(C,i,t,r)?.lesson||"",state:p,scores:I.map(d=>Math.round(d*10)/10),...R(C)}}),opened:D,today:Pe(),entry:P.href,code:D?g.code:null,legacy:U,kiosk:D&&!!g.kiosk,started:!!g&&g.date===r,published:un(g),ranges:un(g)?g.ranges:_.map(td),cutoff:g?.cutoff}}n==="open"?await V_(E):(G(["publish","close"].includes(n),"\uC694\uCCAD\uC744 \uD655\uC778\uD558\uC138\uC694."),G(E.room,"\uBA3C\uC800 \uCD9C\uC11D\uC744 \uC5F4\uC5B4 \uC8FC\uC138\uC694."),await(n==="publish"?OT:VT)(E));let A=(await ze(u)).data();ln===u.path&&(pi=A)}var Ms=new URLSearchParams(location.search),vr=Ms.get("room"),ja=Ms.get("branch"),mi,rd=!1;function id(n){let e=n.scores.length+1,t=sessionStorage.getItem("attempt:"+vr)===n.room+":"+e;return{id:n.id,name:n.name,day:n.date,classLabel:ja+" "+n.classroom,title:n.questions.length?"\uC5B4\uD718 \uB370\uC77C\uB9AC":"",room:n.link||vr,opened:!0,count:n.questions.length,arrived:Vn(n.arrived),submitted:n.submitted?Vn(n.submitted):null,scores:n.scores,cutoff:n.cutoff,pending:n.pending,review:n.pending?[]:n.review||[],attempt:t&&n.canSubmit&&!n.pending?{id:e,number:e,questions:n.questions}:null}}function MT(n){mi?.(),mi=Mt(n,{includeMetadataChanges:!0},e=>{if(!(e.metadata.fromCache||e.metadata.hasPendingWrites||rd)){if(!e.data()?.arrived){mi?.(),mi=null,window.dispatchEvent(new CustomEvent("academy-closed",{detail:L_}));return}window.dispatchEvent(new CustomEvent("academy-student",{detail:id(e.data())}))}},()=>{mi=null,window.dispatchEvent(new Event("academy-closed"))})}var L_="\uC218\uC5C5 \uBC18\uC774 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4. \uC0C8 \uBC18 \uC218\uC5C5\uC5D0 \uB4E4\uC5B4\uAC00\uB824\uBA74 \uC785\uAD6C QR\uC744 \uB2E4\uC2DC \uC2A4\uCE94\uD558\uAC70\uB098 \uC0C8 \uBC18 \uB9C1\uD06C\uB85C \uC785\uC2E4\uD558\uC138\uC694.";function LT(n,e){return(String(n?.pin||"").startsWith("n:")?"\uC774\uB984\xB7\uC804\uD654\uBC88\uD638 \uB4B7 4\uC790\uB9AC\uB85C \uC624\uB298 \uC218\uC5C5\uC744 \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uD655\uC778\uD558\uACE0, \uB9DE\uAC8C \uC785\uB825\uD588\uB2E4\uBA74 \uC120\uC0DD\uB2D8\uAED8 \uB9D0\uC500\uD574 \uC8FC\uC138\uC694(\uB4B7\uC790\uB9AC \uBBF8\uB4F1\uB85D\xB7\uBC88\uD638 \uBCC0\uACBD \uB4F1).":"\uC785\uC2E4\uBC88\uD638\uC640 \uAD50\uC2E4 \uC778\uC99D\uBC88\uD638\uB97C \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694.")+(e?" \uC624\uB298 \uBC18\uBCC4 QR\uB85C \uCD9C\uC11D\uC744 \uC5F0 \uBC18\uC774\uBA74 \uAD50\uC2E4 \uD654\uBA74\uC758 QR\uC744 \uC2A4\uCE94\uD558\uC138\uC694.":Ms.get("v")==="2"?" \uC785\uAD6C \uD0DC\uBE14\uB9BF\uC744 \uC4F0\uB294 \uBD84\uC6D0\uC740 \uD0DC\uBE14\uB9BF QR\uC744 \uC2A4\uCE94\uD558\uC138\uC694.":"")}async function F_(n,e,t){let r=n==="join",i=r&&Ms.get("v")==="2"&&/^[0-9a-f]{16}$/.test(e?.nonce||"");if(G(Mn.includes(ja)&&(i||/^[0-9a-f]{40}$/.test(vr)),"\uC120\uC0DD\uB2D8\uC774 \uC5F0 \uC624\uB298 \uC785\uC2E4 QR\uC744 \uD655\uC778\uD558\uC138\uC694."),r){let a=Ms.get("v")==="2";a&&G(/^\d{6}$/.test(e.code),"\uAD50\uC2E4\uC5D0 \uD45C\uC2DC\uB41C \uC778\uC99D\uBC88\uD638 6\uC790\uB9AC\uB97C \uC785\uB825\uD558\uC138\uC694.");let c=i?{link:Ca(ja),date:Pe(),code:e.code}:a?{link:vr,date:Pe(),code:e.code}:{room:vr};t=await Dt(c,e.pin.trim().toLowerCase()),sessionStorage.removeItem("attempt:"+vr)}G(/^[a-f0-9]{64}$/.test(t),"\uB2E4\uC2DC \uC785\uC2E4\uD558\uC138\uC694.");let s=pe(ja,"seats",t);rd=!0;try{let a=null;(r||n==="student/submit")&&await Te(de,async u=>{let h=await u.get(s).then(g=>g.data(),g=>{if(g.code==="permission-denied")return null;throw g});if(!h)throw Error(r?LT(e,i):"\uC624\uB298 \uC785\uC2E4\xB7\uC751\uC2DC\uAC00 \uB9C8\uAC10\uB418\uC5C8\uC2B5\uB2C8\uB2E4.");if(r){h.arrived||u.update(s,{arrived:Ct(),pending:!0,.../^[0-9a-f]{16}$/.test(e.nonce||"")?{nonce:e.nonce}:{}}),a=h.arrived?h:{...h,arrived:Se.now(),pending:!0};return}G(!h.pending&&h.canSubmit&&e.attemptId===h.scores.length+1,"\uC774\uBBF8 \uCC98\uB9AC\uD55C \uB2F5\uC548\uC785\uB2C8\uB2E4."),u.update(s,{answers:e.answers,pending:!0,submitted:Ct()}),a={...h,answers:e.answers,pending:!0,submitted:Se.now()}});let c=a||(await ze(s)).data();return G(c?.arrived,L_),n==="student/start"&&(G(!c.pending&&c.canSubmit,"\uC751\uC2DC \uC0C1\uD0DC\uB97C \uD655\uC778\uD558\uC138\uC694."),sessionStorage.setItem("attempt:"+vr,c.room+":"+(c.scores.length+1))),(!mi||r)&&MT(s),r?{token:t,state:id(c)}:id(c)}catch(a){throw a.code==="permission-denied"?Error(r&&e.nonce?"QR \uC720\uD6A8 \uC2DC\uAC04\uC774 \uC9C0\uB0AC\uC2B5\uB2C8\uB2E4. \uC785\uAD6C \uD0DC\uBE14\uB9BF\uC758 QR\uC744 \uD55C \uBC88 \uB354 \uC2A4\uCE94\uD558\uBA74 \uBC29\uAE08 \uC785\uB825\uD55C \uB0B4\uC6A9\uC73C\uB85C \uBC14\uB85C \uC785\uC2E4\uB429\uB2C8\uB2E4.":"\uC785\uC2E4\uBC88\uD638\uB098 \uAD50\uC2E4 \uC778\uC99D\uBC88\uD638\uAC00 \uB2E4\uB974\uAC70\uB098 \uC218\uC5C5\uC774 \uB9C8\uAC10\uB418\uC5C8\uC2B5\uB2C8\uB2E4."):a}finally{rd=!1}}var Q_=df(U_());var FT=n=>{let e=n&&Ue.get(n);return e?new TextEncoder().encode(JSON.stringify(e)).length:0};async function gi(n,e,t=r=>r){let r=[],i=0;for(let s of n){let a=FT(t(s));r.length&&(r.length===10||i+a>3e6)&&(await e(r),r=[],i=0),r.push(s),i+=a}r.length&&await e(r)}var ud=["\uD734\uC6D0","\uD1F4\uC6D0"],hn=n=>String(n??"").trim().normalize("NFC");function za(n){let e=String(n||"").replace(/\D/g,"");return G(!e||e.length>=4,"\uC804\uD654\uBC88\uD638 \uB4B7 4\uC790\uB9AC\uB97C \uD655\uC778\uD558\uC138\uC694."),e.slice(-4)}var q_=n=>n.replace(/\D/g,"").length;function Ga(n){let e=hn(n);return G(e&&e.length<=50,"\uC774\uB984\uC744 50\uC790 \uC774\uB0B4\uB85C \uC785\uB825\uD558\uC138\uC694."),G(q_(e)<4,"\uC774\uB984 \uCE78\uC5D0 \uC804\uD654\uBC88\uD638\uAC00 \uC11E\uC5EC \uC788\uC2B5\uB2C8\uB2E4: "+e.replace(/\d/g,"*")),e}var B_=n=>n.replace(/\s+/g,"").toLowerCase();function $a(n,e,t=new Map){let r=hn(e).replace(/\s+/g," "),i=B_(r);return G(r&&r.length<=60,"\uC218\uAC15\uBC18\uC744 60\uC790 \uC774\uB0B4\uB85C \uC785\uB825\uD558\uC138\uC694."),G(q_(r)<7,"\uC218\uAC15\uBC18 \uCE78\uC5D0 \uC804\uD654\uBC88\uD638\uAC00 \uC11E\uC5EC \uC788\uC2B5\uB2C8\uB2E4: "+r.replace(/\d/g,"*")),t.has(i)||t.set(i,Et(n).find(s=>B_(s.classroom)===i)?.classroom||r),t.get(i)}var ld=(n,e,t,r={})=>({id:n,branch:e,name:t,created:Vn(),track:"\uBBF8\uC815",target:"",intake:"",tail:"",classroom:"",status:"\uC0C1\uB2F4",pin:Ye(6),attendance:[],grades:[],reports:[],applications:[],events:[],...r});function Ka(n,e){let t=Pe(),r=yr(n);n.classroom===e?n.since=n.status==="\uB4F1\uB85D"||n.leave?.date===t?r:t:(n.since=n.was?.classroom===e&&n.was.on===t?n.was.since:t,n.classroom&&(n.was={classroom:n.classroom,since:r,on:t})),Object.assign(n,{classroom:e,status:"\uB4F1\uB85D"}),delete n.leave}var j_=n=>{for(let e of n)Ue.set(e.id,e);return n};async function z_(n,e,t){try{await t()}catch(r){throw e.length?(await Ir(n,e.map(i=>i.classroom),e),Error("\uC55E\uC758 "+e.length+"\uBA85\uC740 \uC800\uC7A5\uD588\uACE0 \uB098\uBA38\uC9C0\uB294 \uC800\uC7A5\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. "+r.message)):r}}var ad=(n,e,t)=>ot(["\uBA85\uBD80",t||vt(n)+":"+e].join("|")),cd=(n,e)=>pe(n,"plans","roster-"+e),hd=async n=>({ref:cd(n.branch,"moved"),keys:await Promise.all([ad(n.name,n.tail||""),...n.placement?[ad("","",n.placement)]:[]])});async function UT(n,e,t){G(Array.isArray(e)&&e.length&&e.length<=500,"\uD55C \uBC88\uC5D0 1\uBA85\uBD80\uD130 500\uBA85\uAE4C\uC9C0 \uB4F1\uB85D\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.");let r=new Map,i=[],s=[...Ue.values()].filter(_=>_.branch===n),a=async _=>{for(let[E,A]of e.entries())try{await _(A,E)}catch(S){throw Error((A.row??E+1)+"\uBC88\uC9F8 \uC904: "+S.message)}};await a((_,E)=>{let A=Ga(_.name),S=za(_.tail),D=$a(n,_.classroom,r),P=_.placement||"";G(!P||/^[a-f0-9]{64}$/.test(P),"\uBC30\uCE58\uC0C1\uB2F4 \uC5F0\uACB0\uC744 \uD655\uC778\uD558\uC138\uC694."),G(!_.id||Ue.get(_.id)?.branch===n,A+" \uD559\uC0DD\uC758 \uC18C\uC18D\uC744 \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694.");let U=!_.id&&!_.fresh&&(s.find(R=>P&&R.placement===P)||s.find(R=>S&&R.tail===S&&vt(R.name)===vt(A)));i[E]={id:_.id||U?.id||"",name:A,tail:S,classroom:D,placement:P}});let c=new Set(i.map(_=>_.id)),u=new Set;await a(async(_,E)=>{let A=i[E];G(A.id||_.fresh||!s.some(S=>vt(S.name)===vt(A.name)&&!c.has(S.id)&&!_.apart?.includes(S.id)),"\uC774\uB984\uC774 \uAC19\uC740 \uD559\uC0DD\uC774 \uC774\uBBF8 \uC788\uC2B5\uB2C8\uB2E4: "+A.name+". \uAC19\uC740 \uD559\uC0DD\uC778\uC9C0 \uC0C8 \uD559\uC0DD\uC778\uC9C0 \uACE8\uB77C \uC8FC\uC138\uC694."),A.slot=A.id?"":_.fresh?await ot(["\uBA85\uBD80",t,_.row??E,vt(A.name)].join("|")):await ad(A.name,A.tail,A.placement),G(!u.has(A.id||A.slot),A.name+" \uD559\uC0DD\uC774 \uBA85\uB2E8\uC5D0 \uB450 \uBC88 \uC788\uC2B5\uB2C8\uB2E4."),u.add(A.id||A.slot)});let h={added:0,moved:0,updated:0,same:0,gone:[]},g=[];return await z_(n,g,()=>gi(i,async _=>{let E=new Map,{rows:A,gone:S}=await Te(de,async D=>{let P=_.some(y=>!y.id),U=cd(n,Pe()),[R,V]=P?(await Promise.all([D.get(U),D.get(cd(n,"moved"))])).map(y=>y.data()?.ids||{}):[{},{}],C=await Promise.all(_.map(async y=>{let w=y.id||R[y.slot];return w?(await D.get(pe(n,"students",w))).data():null})),x=_.map((y,w)=>C[w]&&(y.id||vt(C[w].name)===vt(y.name)&&(!y.tail||!C[w].tail||C[w].tail===y.tail))?C[w]:null),I=await Os(D,x.filter((y,w)=>y?.status==="\uB4F1\uB85D"&&y.classroom!==_[w].classroom)),p=[],d=[],f={};return _.forEach((y,w)=>{if(!x[w]&&(y.id||V[y.slot])){d.push(y.name);return}let b=!x[w],T=x[w]||ld("S"+Ye(6).toUpperCase(),n,y.name),$=T.status==="\uB4F1\uB85D"?T.classroom:"",K=[];b&&(Re(T,"\uC2E0\uADDC\uB4F1\uB85D","\uBA85\uB2E8\uC73C\uB85C \uB4F1\uB85D"),f[y.slot]=T.id),y.tail&&T.tail!==y.tail&&(T.tail=y.tail,K.push("\uC804\uD654\uBC88\uD638 \uB4B7\uC790\uB9AC \uB4F1\uB85D")),y.placement&&T.placement!==y.placement&&(T.placement=y.placement,K.push("\uBC30\uCE58\uC0C1\uB2F4 \uBA85\uB2E8 \uC5F0\uACB0"));let ae=$!==y.classroom;if(ae){let Ie=$||(ud.includes(T.status)?T.status:"");Ka(T,y.classroom),Re(T,"\uC218\uAC15\uBC18",(Ie?Ie+" \u2192 ":"")+y.classroom)}K.length&&!b&&Re(T,"\uC815\uBCF4 \uC218\uC815",K.join(" \xB7 "));let X=b?"added":ae?"moved":K.length?"updated":"same";X!=="same"?(D.set(pe(n,"students",T.id),T),E.set(y,X)):E.has(y)||E.set(y,X),p.push(T)}),Object.keys(f).length&&D.set(U,{ids:{...R,...f}}),I(),{rows:p,gone:d}});for(let D of E.values())h[D]++;h.gone.push(...S),g.push(...j_(A))},_=>_.id)),{...h,today:await Ir(n,g.map(_=>_.classroom),g)}}async function G_(n,e,t,r){Ve(n),G(Array.isArray(e)&&e.length&&e.length<=500&&new Set(e).size===e.length,"\uD559\uC0DD\uC744 \uD55C \uBA85 \uC774\uC0C1 \uACE0\uB974\uC138\uC694.");for(let a of e)G(Nt(a).branch===n,"\uD55C \uBD84\uC6D0\uC758 \uD559\uC0DD\uB9CC \uD568\uAED8 \uBC14\uAFC0 \uC218 \uC788\uC2B5\uB2C8\uB2E4.");let i=[],s=new Set;return await z_(n,i,()=>gi(e,async a=>{let c=await Te(de,async u=>{let h=a.map(E=>pe(n,"students",E)),g=(await Promise.all(h.map(E=>u.get(E)))).map(E=>E.data());G(g.every(Boolean),"\uD559\uC0DD \uC18C\uC18D\uC774 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4. \uBA85\uB2E8\uC744 \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694.");let _=await Os(u,g.filter(E=>E.status==="\uB4F1\uB85D"&&t(E)));return g.forEach((E,A)=>{r(E)!==!1&&(u.set(h[A],E),s.add(E.id))}),_(),g});i.push(...j_(c))})),{rows:i,count:s.size}}async function dd(n,e,t){let r=$a(n,t),{rows:i,count:s}=await G_(n,e,a=>a.classroom!==r,a=>{if(a.status==="\uB4F1\uB85D"&&a.classroom===r)return!1;let c=a.status==="\uB4F1\uB85D"?a.classroom:ud.includes(a.status)?a.status:"";Ka(a,r),Re(a,"\uC218\uAC15\uBC18",(c?c+" \u2192 ":"")+r)});return{count:s,today:await Ir(n,[r],i)}}async function BT(n,e,t,r){G(ud.includes(t),"\uD734\uC6D0 \uB610\uB294 \uD1F4\uC6D0\uC744 \uACE0\uB974\uC138\uC694.");let i=hn(r).slice(0,200),{count:s}=await G_(n,e,()=>!0,a=>{if(a.status===t)return!1;a.status=t,a.leave={state:t,date:Pe(),reason:i},Re(a,t,[a.classroom,i].filter(Boolean).join(" \xB7 ")||t)});return{count:s}}async function $_(n){return Ve(n),(await Oa.roster()).filter(e=>e.branch===n).map(({id:e,name:t,tail:r})=>({id:e,name:t,tail:/^\d{4}$/.test(r||"")?r:""}))}async function fd(n,e){if(n==="roster-directory")return $_(e.branch);let t=Ve(e.branch);if(n==="roster-save")return UT(t,e.rows,e.request);if(n==="roster-move")return dd(t,e.ids,e.classroom);if(n==="roster-leave")return BT(t,e.ids,e.state,e.reason);throw Error("\uC694\uCCAD\uC744 \uD655\uC778\uD558\uC138\uC694.")}function K_(n,e){let t=Ga(e.name),r=hn(e.target).slice(0,200),i=e.track,s=[n.name,n.track,n.target||""];G(["\uBBF8\uC815","\uC77C\uBC18","\uD559\uC0AC"].includes(i),"\uC9C0\uC6D0 \uC804\uD615\uC744 \uD655\uC778\uD558\uC138\uC694.");let a=[[s[0],t,"\uC774\uB984"],[s[1],i,"\uC804\uD615"],[s[2],r,"\uD76C\uB9DD \uB300\uD559"]].filter(([c,u])=>c!==u).map(([c,u,h])=>h+" "+(c||"\uC5C6\uC74C")+" \u2192 "+(u||"\uC5C6\uC74C"));G(a.length,"\uBC14\uB010 \uB0B4\uC6A9\uC774 \uC5C6\uC2B5\uB2C8\uB2E4."),Object.assign(n,{name:t,track:i,target:r}),Re(n,"\uC815\uBCF4 \uC218\uC815",a.join(" \xB7 "))}async function W_(n,e){if(e){let t=(await $_(n.branch)).find(i=>i.id===e);G(t,"\uBC30\uCE58\uC0C1\uB2F4 \uBA85\uB2E8\uC5D0\uC11C \uD559\uC0DD\uC744 \uB2E4\uC2DC \uACE0\uB974\uC138\uC694.");let r=[...Ue.values()].find(i=>i.branch===n.branch&&i.placement===e&&i.id!==n.id);G(!r,"\uC774\uBBF8 "+(r?.name||"\uB2E4\uB978 \uD559\uC0DD")+"("+(r?.id||"")+")\uC5D0\uAC8C \uC5F0\uACB0\uB41C \uBC30\uCE58\uC0C1\uB2F4 \uAE30\uB85D\uC785\uB2C8\uB2E4."),n.placement=e,Re(n,"\uC815\uBCF4 \uC218\uC815","\uBC30\uCE58\uC0C1\uB2F4 \uBA85\uB2E8 \uC5F0\uACB0"+(t.tail?" \xB7 \uB05D "+t.tail:""))}else delete n.placement,Re(n,"\uC815\uBCF4 \uC218\uC815","\uBC30\uCE58\uC0C1\uB2F4 \uC5F0\uACB0 \uD574\uC81C")}var Wa=["\uD569\uACA9","\uCD94\uAC00\uD569\uACA9","\uC608\uBE44","\uBD88\uD569\uACA9"],Wt=n=>String(n??"").normalize("NFC").replace(/\s/g,""),md=n=>Wt(n).replace(/대학교$/,"\uB300").replace(/여자대$/,"\uC5EC\uB300"),Tt=(n,e)=>{if(!n)throw Error(e)};function gd(n,e){Tt(!n||["\uD569\uACA9","\uBD88\uD569\uACA9"].includes(n),"1\uCC28 \uACB0\uACFC\uB97C \uD655\uC778\uD558\uC138\uC694."),Tt(!(n==="\uBD88\uD569\uACA9"&&["\uC608\uBE44","\uD569\uACA9","\uCD94\uAC00\uD569\uACA9"].includes(e)),"1\uCC28 \uBD88\uD569\uACA9\uACFC \uCD5C\uC885 \uACB0\uACFC\uAC00 \uCDA9\uB3CC\uD569\uB2C8\uB2E4. \uC6D0\uC11C\xB7\uACB0\uACFC\uC5D0\uC11C \uD655\uC778\uD558\uC138\uC694.")}var pd=n=>JSON.stringify([n.year,md(n.school),Wt(n.department),n.track,Wt(n.campus),Wt(n.field)]);function H_(n,{year:e,branch:t,school:r,stage:i,text:s}){r=r.trim().normalize("NFC"),["\uC774\uD654","\uC774\uD654\uC5EC\uB300"].includes(r)&&(r="\uC774\uD654\uC5EC\uC790\uB300\uD559\uAD50");let a=s.split(/\r?\n/).filter(c=>c.trim());return Tt(Number.isInteger(e)&&e>=2e3&&e<=2100&&r&&r.length<=80,"\uD559\uB144\uB3C4\uC640 \uB300\uD559\uC744 \uD655\uC778\uD558\uC138\uC694."),Tt(["1\uCC28","\uCD5C\uC885"].includes(i)&&a.length&&a.length<=200,"\uACB0\uACFC\uB97C 1~200\uD589\uC529 \uBD99\uC5EC\uB123\uC5B4 \uC8FC\uC138\uC694."),a.map((c,u)=>{let h=c.split("	").map(R=>R.trim().normalize("NFC")),[g,_,E,A="",S=""]=h,D=u+1+"\uD589 \xB7 ";Tt(h.length>=3&&h.length<=5&&g&&_&&_.length<=120&&S.length<=50,D+"\uD559\uC0DD\uBA85, \uBAA8\uC9D1\uB2E8\uC704, \uACB0\uACFC\uB97C \uD0ED\uC73C\uB85C \uAD6C\uBD84\uD558\uC138\uC694."),Tt(["","\uBBF8\uD655\uC778","\uC77C\uBC18","\uD559\uC0AC"].includes(A),D+"\uC804\uD615\uC740 \uC77C\uBC18, \uD559\uC0AC \uB610\uB294 \uBBF8\uD655\uC778\uC73C\uB85C \uC785\uB825\uD558\uC138\uC694."),Tt((i==="1\uCC28"?["\uD569\uACA9","\uBD88\uD569\uACA9"]:Wa).includes(E),D+i+" \uACB0\uACFC\uB97C \uD655\uC778\uD558\uC138\uC694.");let P=n.filter(R=>R.branch===t&&(R.id===g||Wt(R.name)===Wt(g))),U=[];for(let R of P){let V={student:R.id,name:R.name,branch:R.branch,classroom:R.classroom},C=R.applications.filter(x=>x.year===e&&md(x.school)===md(r)&&Wt(x.department)===Wt(_)&&(!S||Wt(x.campus)===Wt(S)));for(let x of A==="\uC77C\uBC18"||A==="\uD559\uC0AC"?[A]:["\uC77C\uBC18","\uD559\uC0AC"]){let I=C.filter(p=>p.track===x);for(let p of I){if(p.state==="\uCDE8\uC18C")continue;let{campus:d,school:f,field:y,department:w,revision:b,state:T,firstResult:$=""}=p;U.push({...V,year:e,campus:d,school:f,field:y,department:w,revision:b,state:T,firstResult:$,track:x})}!I.length&&!C.length&&U.push({...V,year:e,school:r,campus:S,department:_,track:x,field:"",revision:0})}}return{name:g,department:_,result:E,choices:U,ambiguous:P.length>1,issue:P.length?U.length?"":"\uC804\uD615 \uB610\uB294 \uCDE8\uC18C \uC6D0\uC11C \uD655\uC778":"\uD559\uC0DD \uBBF8\uB4F1\uB85D \xB7 \uBD84\uC6D0 \uD655\uC778"}})}function _d(n,e,t,r){Tt(["1\uCC28","\uCD5C\uC885"].includes(e)&&t.length&&t.length<=200,"\uC785\uB825 \uB2E8\uACC4\uC640 \uAC74\uC218\uB97C \uD655\uC778\uD558\uC138\uC694.");let i=new Map,s=new Set,a=0;for(let c of t){let{student:u,branch:h,year:g,school:_,campus:E,department:A,track:S,field:D,revision:P,result:U}=c,R=n.get(u);Tt(R&&R.id===u&&R.branch===h&&R.name===c.name&&R.classroom===c.classroom,"\uD559\uC0DD \uB610\uB294 \uC18C\uC18D\uC774 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uB300\uC870\uD558\uC138\uC694."),Tt(Number.isInteger(g)&&g>=2e3&&g<=2100&&_&&A&&["\uC77C\uBC18","\uD559\uC0AC"].includes(S)&&(e==="1\uCC28"?["\uD569\uACA9","\uBD88\uD569\uACA9"]:Wa).includes(U),"\uBAA8\uC9D1\uB2E8\uC704\uC640 \uACB0\uACFC\uB97C \uD655\uC778\uD558\uC138\uC694.");let V=u+pd(c),C=_+" "+A+" "+S;if(Tt(!i.has(V)||i.get(V)===U,C+" \xB7 \uAC19\uC740 \uC6D0\uC11C\uC5D0 \uB2E4\uB978 \uACB0\uACFC\uAC00 \uC788\uC2B5\uB2C8\uB2E4."),i.has(V))continue;i.set(V,U);let x=R.applications.filter(d=>pd(d)===pd(c)),I=x[0];Tt(x.length<=1&&(I?I.revision===P&&I.state!=="\uCDE8\uC18C":P===0),C+" \xB7 \uC6D0\uC11C\uAC00 \uBCC0\uACBD\uB418\uC5C8\uAC70\uB098 \uC911\uBCF5\uB429\uB2C8\uB2E4. \uB2E4\uC2DC \uB300\uC870\uD558\uC138\uC694."),I||(I={year:g,school:_,campus:E,department:A,track:S,field:D,student:u,revision:0,state:"\uC811\uC218 \uC644\uB8CC",band:"\uC9C1\uC811 \uB4F1\uB85D"},R.applications.unshift(I));let p=e==="1\uCC28"?I.firstResult:Wa.includes(I.state)?I.state:"";p!==U&&(Tt(!p||e==="\uCD5C\uC885"&&p==="\uC608\uBE44",C+" \xB7 \uAE30\uC874 \uACB0\uACFC\uC640 \uB2E4\uB985\uB2C8\uB2E4. \uC6D0\uC11C\xB7\uACB0\uACFC\uC5D0\uC11C \uC815\uC815\uD558\uC138\uC694."),e==="1\uCC28"?(I.firstResult=U,Wa.includes(I.state)||(I.state="\uC811\uC218 \uC644\uB8CC")):I.state=U,gd(I.firstResult,I.state),I.revision++,a++,s.add(u),r(R,"\uC804\uD615 \uACB0\uACFC",g+" "+C+" \xB7 "+e+" "+U))}return{changed:s,saved:a}}var Ha=n=>pe(Nt(n).branch,"students",n),qT=["\uCD9C\uC11D","\uC9C0\uAC01","\uACB0\uC11D","\uBCF4\uAC15"],jT=["\uD1B5\uBCF4","\uBCD1\uACB0","\uACF5\uACB0","\uAC1C\uC778\uC0AC\uC815","\uC785\uC2DC","\uAE30\uD0C0"],zT=["kind","title","subject","date","attempt","school","year"],J_=(n,e)=>zT.every(t=>String(n[t]??"")===String(e[t]??"")),Ls=n=>n===""||n==null?null:Number(n);function Y_(n){let e=Ls(n.score),t=Ls(n.maximum),r=Ls(n.percentile),i=Ls(n.population);return G(e!==null&&e>=0&&t>0&&e<=t&&(r===null||r>=0&&r<=100)&&(i===null||Number.isInteger(i)&&i>=1),"\uC810\uC218, \uB9CC\uC810, \uBC31\uBD84\uC704\uC640 \uC751\uC2DC\uC778\uC6D0\uC744 \uD655\uC778\uD558\uC138\uC694."),{score:e,maximum:t,percentile:r,population:i}}function X_(n,e){let t=Ls(e.attempt)||1,r=hn(e.title);G(n.status==="\uB4F1\uB85D"&&r&&["\uB370\uC77C\uB9AC","\uC8FC\uAC04","\uC6D4\uAC04","\uAE30\uCD9C"].includes(e.kind)&&["\uC5B4\uD718","\uC601\uC5B4","\uC218\uD559"].includes(e.subject)&&/^20\d\d-\d\d-\d\d$/.test(e.date)&&Number.isInteger(t)&&t>0,"\uB4F1\uB85D \uC0C1\uD0DC\uC640 \uC751\uC2DC\uC77C, \uC2DC\uD5D8\uBA85, \uCC28\uC218\uB97C \uD655\uC778\uD558\uC138\uC694.");let{score:i,maximum:s,percentile:a,population:c}=Y_(e),u=e.kind==="\uAE30\uCD9C",h=u?hn(e.school):"",g=u?e.year:"";G(!u||h&&/^20\d\d$/.test(g),"\uAE30\uCD9C \uB300\uD559\uACFC \uD559\uB144\uB3C4\uB97C \uD655\uC778\uD558\uC138\uC694.");let _={kind:e.kind,title:r,subject:e.subject,date:e.date,attempt:t,school:h,year:g,score:i,maximum:s,percentile:a,population:c,origin:e.origin||"\uC9C1\uC811 \uC785\uB825",branch:n.branch},E=n.grades.find(A=>J_(A,_));return E?(G(["score","maximum","percentile","population"].every(A=>(E[A]??null)===_[A]),"\uAC19\uC740 \uC2DC\uD5D8\xB7\uCC28\uC218\uC5D0 \uB2E4\uB978 \uC810\uC218\uAC00 \uC774\uBBF8 \uC788\uC2B5\uB2C8\uB2E4. \uC798\uBABB \uC785\uB825\uD55C \uC810\uC218\uB77C\uBA74 \uC131\uC801\uD45C\uC5D0\uC11C [\uACE0\uCE58\uAE30]\uB97C \uB204\uB974\uC138\uC694."),0):(n.grades.unshift(_),Re(n,"\uC131\uC801",e.date+" "+r+" "+i+"/"+s),1)}function GT(n,e){let t=n.grades.findIndex(c=>c.origin!=="\uC790\uB3D9 \uCC44\uC810"&&J_(c,e)),r=n.grades[t],i=r&&r.score+"/"+r.maximum;G(r&&i===e.was,"\uC131\uC801 \uAE30\uB85D\uC774 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4. \uD559\uC0DD\uC744 \uB2E4\uC2DC \uC5F4\uC5B4 \uD655\uC778\uD558\uC138\uC694.");let s=r.date+" "+r.title+" "+(r.attempt||1)+"\uCC28 "+i;if(e.remove){n.grades.splice(t,1),Re(n,"\uC131\uC801 \uC0AD\uC81C",s);return}let a=Y_(e);G(["score","maximum","percentile","population"].some(c=>(r[c]??null)!==a[c]),"\uBC14\uB010 \uB0B4\uC6A9\uC774 \uC5C6\uC2B5\uB2C8\uB2E4."),Object.assign(r,a),Re(n,"\uC131\uC801 \uC815\uC815",s+" \u2192 "+a.score+"/"+a.maximum)}function $T(n,e){let t=hn(e.lesson),r=e.reason||"";G(n.status==="\uB4F1\uB85D"&&t&&/^20\d\d-\d\d-\d\d$/.test(e.date)&&(!e.state||qT.includes(e.state))&&(!r||e.state==="\uACB0\uC11D"&&jT.includes(r)),"\uC218\uC5C5\uACFC \uCD9C\uACB0\uC744 \uD655\uC778\uD558\uC138\uC694."),G(e.date<=Pe()||!e.state||e.state==="\uACB0\uC11D","\uC55E\uB0A0\uC740 \uBBF8\uB9AC \uC5F0\uB77D\uBC1B\uC740 \uACB0\uC11D\uB9CC \uC801\uC744 \uC218 \uC788\uC2B5\uB2C8\uB2E4.");let i=Ln(n,n.branch,t,e.date);if(!e.state){if(!i?.state)return;Re(n,"\uCD9C\uACB0",e.date+" "+t+" \uAE30\uB85D \uC9C0\uC6C0("+i.state+")"),i.state="",delete i.auto,delete i.reason,delete i.arrived;return}let s=i||{date:e.date,lesson:t,branch:n.branch};s.state=e.state,delete s.auto,delete s.reason,r&&(s.reason=r),i||n.attendance.unshift(s),Re(n,"\uCD9C\uACB0",e.date+" "+t+" "+e.state+(r?"("+r+")":""))}async function KT({branch:n,classroom:e,text:t}){Ve(n);let r=Et(n,e);G(r.length,"\uBC18 \uBA85\uB2E8\uC744 \uD655\uC778\uD558\uC138\uC694.");let i=String(t||"").split(/\r?\n/).map(D=>D.trim()).filter(Boolean);G(i.length&&i.length<=200,"\uD55C \uC904\uC5D0 \uD55C \uBA85\uC529, 200\uC904 \uC774\uD558\uB85C \uBD99\uC5EC \uB123\uC73C\uC138\uC694.");let s=new Map,a=[],c=[],u=[];for(let D of i){let P=D.replace(/\D/g,""),U=vt(D.replace(/[0-9+()\-.,\t]/g," "));if(!U||P.length<4){u.push(D.slice(0,20));continue}let R=r.filter(V=>vt(V.name)===U);R.length?R.length>1?c.push(U):s.set(R[0].id,P.slice(-4)):a.push(U)}let h=[];await gi([...s.keys()],async D=>{let P=await Te(de,async U=>{let V=(await Promise.all(D.map(C=>U.get(pe(n,"students",C))))).map(C=>C.data()).filter(C=>C&&C.classroom===e);for(let C of V){let x=s.get(C.id);C.tail!==x&&(C.tail=x,Re(C,"\uC785\uC2E4 \uD655\uC778","\uC804\uD654\uBC88\uD638 \uB4B7\uC790\uB9AC \uB4F1\uB85D"),U.set(pe(n,"students",C.id),C))}return V});for(let U of P)Ue.set(U.id,U),h.push(U)});let g=await Ir(n,[e],h),_=Et(n),E=(await Un(n)).enabled?_:_.filter(D=>D.classroom===e),A=Uh(E),S=E.filter((D,P)=>D.classroom===e&&Cs(D.tail)&&!A[P].startsWith("n:")).map(D=>D.name);return{saved:h.length,missing:a,ambiguous:c,invalid:u,dup:S,today:g}}async function WT(n){let e=Q_.default.parse(n.replace(/^\uFEFF/,""),{skipEmptyLines:"greedy"}),[t,...r]=e.data;G(!e.errors.length&&t?.join(",")==="\uD559\uC0DD\uBC88\uD638,\uD3C9\uAC00\uAD6C\uBD84,\uC751\uC2DC\uC77C,\uC2DC\uD5D8\uBA85,\uACFC\uBAA9,\uCC28\uC218,\uD559\uAD50,\uAE30\uCD9C\uB144\uB3C4,\uC6D0\uC810\uC218,\uB9CC\uC810,\uBC31\uBD84\uC704,\uC751\uC2DC\uC778\uC6D0"&&r.length,"\uACF5\uD1B5 \uC131\uC801\uD45C CSV \uC591\uC2DD\uC744 \uD655\uC778\uD558\uC138\uC694.");let i=[...new Set(r.map(u=>u[0]))];G(i.length<=200,"200\uBA85 \uC774\uD558\uC529 \uB098\uB204\uC5B4 \uC8FC\uC138\uC694.");let s=(u,[,h,g,_,E,A,S,D,P,U,R,V])=>X_(u,{kind:h,date:g,title:_,subject:E,attempt:A,school:S,year:D,score:P,maximum:U,percentile:R,population:V,origin:"\uC131\uC801\uD45C"}),a=new Map(i.map(u=>[u,{...Nt(u),grades:[...Nt(u).grades],events:[]}]));for(let[u,h]of r.entries())try{s(a.get(h[0]),h)}catch(g){throw Error(u+2+"\uBC88\uC9F8 \uC904: "+g.message)}let c=0;return await gi(i,async u=>{let h=0;await Te(de,async g=>{let _=await Promise.all(u.map(S=>g.get(Ha(S)))),E=new Map(_.map(S=>[S.id,S.data()])),A=0;for(let S of r)E.has(S[0])&&(A+=s(E.get(S[0]),S));if(A)for(let S of _)g.set(S.ref,E.get(S.id));h=Math.max(h,A)}),c+=h}),{saved:c,total:r.length}}async function HT({stage:n,items:e}){G(Array.isArray(e)&&e.length&&e.length<=200,"\uACB0\uACFC\uB97C 1~200\uD589\uC529 \uC120\uD0DD\uD574 \uC8FC\uC138\uC694.");let t=[...new Set(e.map(s=>s.student))],r=s=>e.filter(a=>s.includes(a.student));_d(new Map(t.map(s=>[s,{...Nt(s),applications:structuredClone(Nt(s).applications)}])),n,e,()=>{});let i=0;return await gi(t,async s=>{let a=await Te(de,async c=>{let u=await Promise.all(s.map(E=>c.get(Ha(E)))),h=new Map(u.map(E=>[E.id,E.data()])),{changed:g,saved:_}=_d(h,n,r(s),Re);for(let E of u)g.has(E.id)&&c.set(E.ref,h.get(E.id));return{updates:[...g].map(E=>h.get(E)),saved:_}});for(let c of a.updates)Ue.set(c.id,c);i+=a.saved}),{saved:i}}async function Z_(n,e){if(n==="outcome-preview")return Ve(e.branch),H_([...Ue.values()],e);if(n==="outcome-save")return HT(e);if(n==="students")return[...Ue.values()].sort((i,s)=>i.name.localeCompare(s.name,"ko"));if(n==="student"&&!e.action){let i=(await ze(Ha(e.id))).data();return G(i,"\uD559\uC0DD \uC18C\uC18D\uC744 \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694."),Ue.set(e.id,i),i}if(n==="import")return WT(e.csv);if(n==="tails")return KT(e);if(n.startsWith("roster-"))return fd(n,e);if(n==="intake"){let i=Ve(e.branch),s="S"+(await ot(e.request)).slice(0,12).toUpperCase(),a=Ga(e.name),c=pe(i,"students",s),u=ld(s,i,a,{track:e.track,target:e.target,intake:e.note,tail:za(e.tail)});Re(u,"\uC2E0\uADDC\uC0C1\uB2F4",e.note||"\uC811\uC218");let h=await Te(de,async g=>{let _=await g.get(c);return _.exists()?_.data():(g.set(c,u),u)});return Ue.set(s,h),{id:s}}let t=Ha(e.student);if(e.action==="enroll")return dd(Nt(e.student).branch,[e.student],e.classroom);if(e.action==="leave")return fd("roster-leave",{branch:Nt(e.student).branch,ids:[e.student],state:e.state,reason:e.reason});let r=await Te(de,async i=>{let s=(await i.get(t)).data();G(s,"\uD559\uC0DD \uC18C\uC18D\uC774 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4.");let a=s.branch,c=()=>{};if(n==="grade")X_(s,e);else if(n==="regrade")GT(s,e);else if(n==="application"){let u={...e,year:Number(e.year)},h=s.applications.find(g=>["school","campus","department","track","field","year"].every(_=>g[_]===u[_]));G((h?.revision||0)===u.revision,"\uB2E4\uB978 PC\uC5D0\uC11C \uC6D0\uC11C \uC815\uBCF4\uB97C \uBCC0\uACBD\uD588\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694."),u.firstResult&&["\uC0C1\uB2F4 \uCD94\uCC9C","\uC9C0\uC6D0 \uD655\uC815"].includes(u.state)&&(u.state="\uC811\uC218 \uC644\uB8CC"),gd(u.firstResult??h?.firstResult,u.state),delete u.report,delete u.from,Object.assign(u,{revision:u.revision+1,band:h?.band||(e.from==="placement"?"\uBC30\uCE58\uC0C1\uB2F4":"\uC9C1\uC811 \uB4F1\uB85D")}),h?Object.assign(h,u):s.applications.unshift(u),Re(s,"\uC9C0\uC6D0",u.school+" "+u.department+(u.firstResult?" \xB7 1\uCC28 "+u.firstResult:"")+" \xB7 "+u.state)}else if(e.action==="attendance")$T(s,e);else if(e.action==="profile")K_(s,e);else if(e.action==="link")await W_(s,e.placement);else if(e.action==="tail")s.tail=za(e.tail),Re(s,"\uC785\uC2E4 \uD655\uC778",s.tail?"\uC804\uD654\uBC88\uD638 \uB4B7\uC790\uB9AC \uB4F1\uB85D":"\uC804\uD654\uBC88\uD638 \uB4B7\uC790\uB9AC \uC0AD\uC81C");else if(e.action==="note")Re(s,"\uC0C1\uB2F4",e.note);else if(e.action==="transfer"){G(_e.branch==="\uBCF8\uBD80"&&Ve(e.branch)!==a,"\uBCF8\uBD80\uC5D0\uC11C \uB2E4\uB978 \uBD84\uC6D0\uC73C\uB85C \uC774\uAD00\uD574 \uC8FC\uC138\uC694.");let u=pe(e.branch,"students",s.id),h=hn(e.classroom)?$a(e.branch,e.classroom):"";G(!(await i.get(u)).exists(),"\uC774\uAD00\uD560 \uD559\uC0DD\uBC88\uD638\uB97C \uD655\uC778\uD558\uC138\uC694.");let g=s.status==="\uB4F1\uB85D"?await Os(i,[s]):()=>{},_=await hd(s);Re(s,"\uBD84\uC6D0 \uC774\uAD00",e.branch+" \xB7 "+e.note),s.placement&&(delete s.placement,Re(s,"\uC815\uBCF4 \uC218\uC815","\uBC30\uCE58\uC0C1\uB2F4 \uC5F0\uACB0 \uD574\uC81C(\uBD84\uC6D0 \uC774\uAD00)")),s.branch=e.branch,s.pin=Ye(6),i.delete(t);let E=await hd(s);s.classroom="",delete s.was,delete s.since,h?Ka(s,h):(s.status="\uC0C1\uB2F4",delete s.leave),Re(s,"\uC218\uAC15\uBC18",h||"\uBBF8\uBC30\uC815"),c=()=>{g(),i.set(_.ref,{ids:Object.fromEntries(_.keys.map(A=>[A,e.branch]))},{merge:!0}),i.set(E.ref,{ids:Object.fromEntries(E.keys.map(A=>[A,Ra()]))},{merge:!0})}}else throw Error("\uC694\uCCAD\uC744 \uD655\uC778\uD558\uC138\uC694.");return i.set(pe(s.branch,"students",s.id),s),c(),s});if(Ue.set(r.id,r),["profile","tail","transfer"].includes(e.action)&&r.status==="\uB4F1\uB85D")return{today:await Ir(r.branch,[r.classroom],[r])}}var Qa=new Map;async function yd(n){let e=await fetch("https://jjsjb88-alt.github.io/transfer-rates-dashboard/"+n);if(!e.ok)throw Error("\uACBD\uC7C1\uB960 \uC790\uB8CC \uC694\uCCAD \uC2E4\uD328");return e.text()}async function QT(n){if(n==="data.js"){let i=await yd("data.js?v=20261217-pools");return JSON.parse(i.slice(i.indexOf("=")+1).trim().replace(/;$/,""))}let t=[...(await yd("")).matchAll(/<script src="(data-2027[\w-]*\.js(?:\?[\w=-]+)?)"/g)].map(i=>i[1]);if(t[0]?.split("?")[0]!==n)throw Error("\uBAA8\uC9D1\uD45C \uD655\uC778 \uD544\uC694");let r={schools:{},records:[]};for(let i of await Promise.all(t.map(yd))){let s=i.indexOf('{"schools":'),{schools:a,records:c}=JSON.parse(i.slice(s,i.indexOf("};",s)+1));if(!c.length||c.some(u=>!a[u.school]))throw Error("\uBAA8\uC9D1\uB2E8\uC704 \uBD88\uC77C\uCE58");r.records=r.records.filter(u=>!a[u.school]).concat(c),Object.assign(r.schools,a)}return r}async function JT({year:n,q:e,track:t,directory:r}){let i=n==="2027"?"data-2027.js":"data.js";Qa.has(i)||Qa.set(i,QT(i).catch(()=>{throw Qa.delete(i),Error("\uACBD\uC7C1\uB960 \uC790\uB8CC\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.")}));let s=await Qa.get(i);if(n==="2027"&&!e&&r){let u=[...new Set(s.records.filter(h=>h.track===(t==="\uC77C\uBC18"?"general":"bachelor")).map(h=>h.school))];return{schools:u,totals:Object.fromEntries(u.map(h=>[h,s.schools[h]?.totals]))}}let a=e.replaceAll("\uB300\uD559\uAD50","\uB300").replaceAll("\uC2DD\uC601","\uC2DD\uD488\uC601\uC591").trim().split(/\s+/),c=[];for(let u of s.records){if(u.track!==(t==="\uC77C\uBC18"?"general":"bachelor"))continue;let h=admissionLabels.describe(u.school,u.major,n,t),g=[u.school,u.major,u.division,u.field,h.name,...h.tags].join(" ");if(!a.every(C=>g.includes(C)))continue;let _=n==="2027",E=_?s.schools[u.school]:null,A=_?[u.seats,u.apps,u.rate]:u["y"+n.slice(2)];if(!A)continue;let[S,D,P]=A,U=n==="2026"?s.notices?.[u.notice]:null,R="y"+n.slice(2),V=_?u.seatText||u.kind&&u.kind+" "+S+"\uBA85":u[R+"Text"]||(u.pool?.[R]?"\uACF5\uB3D9 \uCD94\uC815 \xB7 "+S+"\uBA85":u.check?.includes(R)?"\uC120\uBC1C \uBC29\uC2DD \uBBF8\uD655\uC778":"");c.push({school:u.school,major:u.major,seats:S,seatText:V,apps:D,rate:P,asof:E?.asOf||"",guide:E?.guide||U?.source||"",note:_?u.note||E?.note:U?.text})}return{year:n,track:t,total:c.length,rows:c.slice(0,100)}}async function YT(n){let e=["\uC785\uC2DC\uC815\uBCF4","\uAE30\uCD9C\uBD84\uC11D","\uBB38\uC81C\xB7\uD574\uC124","\uC218\uC5C5\uC790\uB8CC","\uBAA8\uC758\uACE0\uC0AC","\uBC30\uCE58\uC0C1\uB2F4","\uBD84\uC6D0\uC6B4\uC601"],t=It(de,"academyLibrary");if(n.title){G(!n.bytes&&/^https:\/\//i.test(n.url),"\uD30C\uC77C\uC740 \uC0AC\uB0B4 \uB4DC\uB77C\uC774\uBE0C\uC5D0 \uC62C\uB9AC\uACE0 https \uB9C1\uD06C\uB97C \uB4F1\uB85D\uD558\uC138\uC694.");let r=an(t,await ot(n.url));return Te(de,async i=>(await i.get(r)).exists()?{saved:!1}:(i.set(r,{title:n.title,year:n.year,category:n.category,url:n.url,branch:_e.branch}),{saved:!0}))}return{groups:e,tools:[],rows:(await Kt(t)).docs.map(r=>r.data()).filter(r=>/^https:\/\//.test(r.url))}}async function XT(n,e,t){let[r,i]=n.replace(/^\/api\//,"").split("?"),s=e??Object.fromEntries(new URLSearchParams(i));if(r==="session")return r_();if(r==="login")return n_(s);if(r==="logout")return Ns();if(r==="join"||r.startsWith("student/"))return F_(r,e,t);if(G(_e,"\uBA3C\uC800 \uB85C\uADF8\uC778\uD558\uC138\uC694."),r==="kiosk-config")return s.enabled===void 0?m_(s.branch):g_(s.branch,s.enabled);if(r==="kiosk-pair")return y_(s.branch,{renew:s.renew===!0});if(r==="diary"){let a=await fetch("./diary.enc",{cache:"no-cache"});if(!a.ok)throw Error("\uC77C\uC815 \uC790\uB8CC\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.");return Oc(await a.text(),_e.dailyKey)}return r==="daily-settings"?{key:_e.dailyKey}:r==="class/close"?(await nd("close",s),A_(s.branch,s.classroom,s.date)):r==="class/absent"?R_(s):r==="class/sweep"?S_(s.branch):r==="class/auto"?M_(s):r==="class/day"?{day:await Wh(s.branch)}:r.startsWith("class/")?nd(r.slice(6),s):r==="materials"?s.tools?{tools:[]}:YT(s):r==="admissions"?JT(s):Z_(r,s)}window.Academy={api:XT,qr:N_,diary:Oa,kiosk:{watch:I_,rotate:v_,claim:w_,every:Gh,pairMs:$h},generator:n=>i_(n||new URLSearchParams({branch:_e.branch==="\uBCF8\uBD80"?Mn[0]:_e.branch}))};window.addEventListener("pageshow",n=>{n.persisted&&location.reload()});})();
