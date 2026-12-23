(()=>{var C_=Object.create;var df=Object.defineProperty;var N_=Object.getOwnPropertyDescriptor;var D_=Object.getOwnPropertyNames;var x_=Object.getPrototypeOf,O_=Object.prototype.hasOwnProperty;var ff=(n,e)=>()=>(e||n((e={exports:{}}).exports,e),e.exports);var V_=(n,e,t,r)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of D_(e))!O_.call(n,i)&&i!==t&&df(n,i,{get:()=>e[i],enumerable:!(r=N_(e,i))||r.enumerable});return n};var pf=(n,e,t)=>(t=n!=null?C_(x_(n)):{},V_(e||!n||!n.__esModule?df(t,"default",{value:n,enumerable:!0}):t,n));var fy=ff((hy,dy)=>{var ly=(function(){var n=function(P,O){var D=236,x=17,I=P,m=t[O],d=null,f=0,w=null,_=[],v={},T=function(B,V){f=I*4+17,d=(function(N){for(var U=new Array(N),F=0;F<N;F+=1){U[F]=new Array(N);for(var G=0;G<N;G+=1)U[F][G]=null}return U})(f),$(0,0),$(f-7,0),$(0,f-7),J(),re(),ne(B,V),I>=7&&Ie(B),w==null&&(w=Le(I,m,_)),se(w,V)},$=function(B,V){for(var N=-1;N<=7;N+=1)if(!(B+N<=-1||f<=B+N))for(var U=-1;U<=7;U+=1)V+U<=-1||f<=V+U||(0<=N&&N<=6&&(U==0||U==6)||0<=U&&U<=6&&(N==0||N==6)||2<=N&&N<=4&&2<=U&&U<=4?d[B+N][V+U]=!0:d[B+N][V+U]=!1)},j=function(){for(var B=0,V=0,N=0;N<8;N+=1){T(!0,N);var U=i.getLostPoint(v);(N==0||B>U)&&(B=U,V=N)}return V},re=function(){for(var B=8;B<f-8;B+=1)d[B][6]==null&&(d[B][6]=B%2==0);for(var V=8;V<f-8;V+=1)d[6][V]==null&&(d[6][V]=V%2==0)},J=function(){for(var B=i.getPatternPosition(I),V=0;V<B.length;V+=1)for(var N=0;N<B.length;N+=1){var U=B[V],F=B[N];if(d[U][F]==null)for(var G=-2;G<=2;G+=1)for(var Y=-2;Y<=2;Y+=1)G==-2||G==2||Y==-2||Y==2||G==0&&Y==0?d[U+G][F+Y]=!0:d[U+G][F+Y]=!1}},Ie=function(B){for(var V=i.getBCHTypeNumber(I),N=0;N<18;N+=1){var U=!B&&(V>>N&1)==1;d[Math.floor(N/3)][N%3+f-8-3]=U}for(var N=0;N<18;N+=1){var U=!B&&(V>>N&1)==1;d[N%3+f-8-3][Math.floor(N/3)]=U}},ne=function(B,V){for(var N=m<<3|V,U=i.getBCHTypeInfo(N),F=0;F<15;F+=1){var G=!B&&(U>>F&1)==1;F<6?d[F][8]=G:F<8?d[F+1][8]=G:d[f-15+F][8]=G}for(var F=0;F<15;F+=1){var G=!B&&(U>>F&1)==1;F<8?d[8][f-F-1]=G:F<9?d[8][15-F-1+1]=G:d[8][15-F-1]=G}d[f-8][8]=!B},se=function(B,V){for(var N=-1,U=f-1,F=7,G=0,Y=i.getMaskFunction(V),H=f-1;H>0;H-=2)for(H==6&&(H-=1);;){for(var ie=0;ie<2;ie+=1)if(d[U][H-ie]==null){var te=!1;G<B.length&&(te=(B[G]>>>F&1)==1);var ee=Y(U,H-ie);ee&&(te=!te),d[U][H-ie]=te,F-=1,F==-1&&(G+=1,F=7)}if(U+=N,U<0||f<=U){U-=N,N=-N;break}}},Z=function(B,V){for(var N=0,U=0,F=0,G=new Array(V.length),Y=new Array(V.length),H=0;H<V.length;H+=1){var ie=V[H].dataCount,te=V[H].totalCount-ie;U=Math.max(U,ie),F=Math.max(F,te),G[H]=new Array(ie);for(var ee=0;ee<G[H].length;ee+=1)G[H][ee]=255&B.getBuffer()[ee+N];N+=ie;var de=i.getErrorCorrectPolynomial(te),pe=a(G[H],de.getLength()-1),Ne=pe.mod(de);Y[H]=new Array(de.getLength()-1);for(var ee=0;ee<Y[H].length;ee+=1){var dt=ee+Ne.getLength()-Y[H].length;Y[H][ee]=dt>=0?Ne.getAt(dt):0}}for(var Ae=0,ee=0;ee<V.length;ee+=1)Ae+=V[ee].totalCount;for(var Oe=new Array(Ae),De=0,ee=0;ee<U;ee+=1)for(var H=0;H<V.length;H+=1)ee<G[H].length&&(Oe[De]=G[H][ee],De+=1);for(var ee=0;ee<F;ee+=1)for(var H=0;H<V.length;H+=1)ee<Y[H].length&&(Oe[De]=Y[H][ee],De+=1);return Oe},Le=function(B,V,N){for(var U=c.getRSBlocks(B,V),F=u(),G=0;G<N.length;G+=1){var Y=N[G];F.put(Y.getMode(),4),F.put(Y.getLength(),i.getLengthInBits(Y.getMode(),B)),Y.write(F)}for(var H=0,G=0;G<U.length;G+=1)H+=U[G].dataCount;if(F.getLengthInBits()>H*8)throw"code length overflow. ("+F.getLengthInBits()+">"+H*8+")";for(F.getLengthInBits()+4<=H*8&&F.put(0,4);F.getLengthInBits()%8!=0;)F.putBit(!1);for(;!(F.getLengthInBits()>=H*8||(F.put(D,8),F.getLengthInBits()>=H*8));)F.put(x,8);return Z(F,U)};v.addData=function(B,V){V=V||"Byte";var N=null;switch(V){case"Numeric":N=h(B);break;case"Alphanumeric":N=g(B);break;case"Byte":N=y(B);break;case"Kanji":N=b(B);break;default:throw"mode:"+V}_.push(N),w=null},v.isDark=function(B,V){if(B<0||f<=B||V<0||f<=V)throw B+","+V;return d[B][V]},v.getModuleCount=function(){return f},v.make=function(){if(I<1){for(var B=1;B<40;B++){for(var V=c.getRSBlocks(B,m),N=u(),U=0;U<_.length;U++){var F=_[U];N.put(F.getMode(),4),N.put(F.getLength(),i.getLengthInBits(F.getMode(),B)),F.write(N)}for(var G=0,U=0;U<V.length;U++)G+=V[U].dataCount;if(N.getLengthInBits()<=G*8)break}I=B}T(!1,j())},v.createTableTag=function(B,V){B=B||2,V=typeof V>"u"?B*4:V;var N="";N+='<table style="',N+=" border-width: 0px; border-style: none;",N+=" border-collapse: collapse;",N+=" padding: 0px; margin: "+V+"px;",N+='">',N+="<tbody>";for(var U=0;U<v.getModuleCount();U+=1){N+="<tr>";for(var F=0;F<v.getModuleCount();F+=1)N+='<td style="',N+=" border-width: 0px; border-style: none;",N+=" border-collapse: collapse;",N+=" padding: 0px; margin: 0px;",N+=" width: "+B+"px;",N+=" height: "+B+"px;",N+=" background-color: ",N+=v.isDark(U,F)?"#000000":"#ffffff",N+=";",N+='"/>';N+="</tr>"}return N+="</tbody>",N+="</table>",N},v.createSvgTag=function(B,V,N,U){var F={};typeof arguments[0]=="object"&&(F=arguments[0],B=F.cellSize,V=F.margin,N=F.alt,U=F.title),B=B||2,V=typeof V>"u"?B*4:V,N=typeof N=="string"?{text:N}:N||{},N.text=N.text||null,N.id=N.text?N.id||"qrcode-description":null,U=typeof U=="string"?{text:U}:U||{},U.text=U.text||null,U.id=U.text?U.id||"qrcode-title":null;var G=v.getModuleCount()*B+V*2,Y,H,ie,te,ee="",de;for(de="l"+B+",0 0,"+B+" -"+B+",0 0,-"+B+"z ",ee+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',ee+=F.scalable?"":' width="'+G+'px" height="'+G+'px"',ee+=' viewBox="0 0 '+G+" "+G+'" ',ee+=' preserveAspectRatio="xMinYMin meet"',ee+=U.text||N.text?' role="img" aria-labelledby="'+be([U.id,N.id].join(" ").trim())+'"':"",ee+=">",ee+=U.text?'<title id="'+be(U.id)+'">'+be(U.text)+"</title>":"",ee+=N.text?'<description id="'+be(N.id)+'">'+be(N.text)+"</description>":"",ee+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',ee+='<path d="',ie=0;ie<v.getModuleCount();ie+=1)for(te=ie*B+V,Y=0;Y<v.getModuleCount();Y+=1)v.isDark(ie,Y)&&(H=Y*B+V,ee+="M"+H+","+te+de);return ee+='" stroke="transparent" fill="black"/>',ee+="</svg>",ee},v.createDataURL=function(B,V){B=B||2,V=typeof V>"u"?B*4:V;var N=v.getModuleCount()*B+V*2,U=V,F=N-V;return L(N,N,function(G,Y){if(U<=G&&G<F&&U<=Y&&Y<F){var H=Math.floor((G-U)/B),ie=Math.floor((Y-U)/B);return v.isDark(ie,H)?0:1}else return 1})},v.createImgTag=function(B,V,N){B=B||2,V=typeof V>"u"?B*4:V;var U=v.getModuleCount()*B+V*2,F="";return F+="<img",F+=' src="',F+=v.createDataURL(B,V),F+='"',F+=' width="',F+=U,F+='"',F+=' height="',F+=U,F+='"',N&&(F+=' alt="',F+=be(N),F+='"'),F+="/>",F};var be=function(B){for(var V="",N=0;N<B.length;N+=1){var U=B.charAt(N);switch(U){case"<":V+="&lt;";break;case">":V+="&gt;";break;case"&":V+="&amp;";break;case'"':V+="&quot;";break;default:V+=U;break}}return V},Fe=function(B){var V=1;B=typeof B>"u"?V*2:B;var N=v.getModuleCount()*V+B*2,U=B,F=N-B,G,Y,H,ie,te,ee={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},de={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},pe="";for(G=0;G<N;G+=2){for(H=Math.floor((G-U)/V),ie=Math.floor((G+1-U)/V),Y=0;Y<N;Y+=1)te="\u2588",U<=Y&&Y<F&&U<=G&&G<F&&v.isDark(H,Math.floor((Y-U)/V))&&(te=" "),U<=Y&&Y<F&&U<=G+1&&G+1<F&&v.isDark(ie,Math.floor((Y-U)/V))?te+=" ":te+="\u2588",pe+=B<1&&G+1>=F?de[te]:ee[te];pe+=`
`}return N%2&&B>0?pe.substring(0,pe.length-N-1)+Array(N+1).join("\u2580"):pe.substring(0,pe.length-1)};return v.createASCII=function(B,V){if(B=B||1,B<2)return Fe(V);B-=1,V=typeof V>"u"?B*2:V;var N=v.getModuleCount()*B+V*2,U=V,F=N-V,G,Y,H,ie,te=Array(B+1).join("\u2588\u2588"),ee=Array(B+1).join("  "),de="",pe="";for(G=0;G<N;G+=1){for(H=Math.floor((G-U)/B),pe="",Y=0;Y<N;Y+=1)ie=1,U<=Y&&Y<F&&U<=G&&G<F&&v.isDark(H,Math.floor((Y-U)/B))&&(ie=0),pe+=ie?te:ee;for(H=0;H<B;H+=1)de+=pe+`
`}return de.substring(0,de.length-1)},v.renderTo2dContext=function(B,V){V=V||2;for(var N=v.getModuleCount(),U=0;U<N;U++)for(var F=0;F<N;F++)B.fillStyle=v.isDark(U,F)?"black":"white",B.fillRect(U*V,F*V,V,V)},v};n.stringToBytesFuncs={default:function(P){for(var O=[],D=0;D<P.length;D+=1){var x=P.charCodeAt(D);O.push(x&255)}return O}},n.stringToBytes=n.stringToBytesFuncs.default,n.createStringToBytes=function(P,O){var D=(function(){for(var I=R(P),m=function(){var re=I.read();if(re==-1)throw"eof";return re},d=0,f={};;){var w=I.read();if(w==-1)break;var _=m(),v=m(),T=m(),$=String.fromCharCode(w<<8|_),j=v<<8|T;f[$]=j,d+=1}if(d!=O)throw d+" != "+O;return f})(),x=63;return function(I){for(var m=[],d=0;d<I.length;d+=1){var f=I.charCodeAt(d);if(f<128)m.push(f);else{var w=D[I.charAt(d)];typeof w=="number"?(w&255)==w?m.push(w):(m.push(w>>>8),m.push(w&255)):m.push(x)}}return m}};var e={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},t={L:1,M:0,Q:3,H:2},r={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},i=(function(){var P=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],O=1335,D=7973,x=21522,I={},m=function(d){for(var f=0;d!=0;)f+=1,d>>>=1;return f};return I.getBCHTypeInfo=function(d){for(var f=d<<10;m(f)-m(O)>=0;)f^=O<<m(f)-m(O);return(d<<10|f)^x},I.getBCHTypeNumber=function(d){for(var f=d<<12;m(f)-m(D)>=0;)f^=D<<m(f)-m(D);return d<<12|f},I.getPatternPosition=function(d){return P[d-1]},I.getMaskFunction=function(d){switch(d){case r.PATTERN000:return function(f,w){return(f+w)%2==0};case r.PATTERN001:return function(f,w){return f%2==0};case r.PATTERN010:return function(f,w){return w%3==0};case r.PATTERN011:return function(f,w){return(f+w)%3==0};case r.PATTERN100:return function(f,w){return(Math.floor(f/2)+Math.floor(w/3))%2==0};case r.PATTERN101:return function(f,w){return f*w%2+f*w%3==0};case r.PATTERN110:return function(f,w){return(f*w%2+f*w%3)%2==0};case r.PATTERN111:return function(f,w){return(f*w%3+(f+w)%2)%2==0};default:throw"bad maskPattern:"+d}},I.getErrorCorrectPolynomial=function(d){for(var f=a([1],0),w=0;w<d;w+=1)f=f.multiply(a([1,s.gexp(w)],0));return f},I.getLengthInBits=function(d,f){if(1<=f&&f<10)switch(d){case e.MODE_NUMBER:return 10;case e.MODE_ALPHA_NUM:return 9;case e.MODE_8BIT_BYTE:return 8;case e.MODE_KANJI:return 8;default:throw"mode:"+d}else if(f<27)switch(d){case e.MODE_NUMBER:return 12;case e.MODE_ALPHA_NUM:return 11;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 10;default:throw"mode:"+d}else if(f<41)switch(d){case e.MODE_NUMBER:return 14;case e.MODE_ALPHA_NUM:return 13;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 12;default:throw"mode:"+d}else throw"type:"+f},I.getLostPoint=function(d){for(var f=d.getModuleCount(),w=0,_=0;_<f;_+=1)for(var v=0;v<f;v+=1){for(var T=0,$=d.isDark(_,v),j=-1;j<=1;j+=1)if(!(_+j<0||f<=_+j))for(var re=-1;re<=1;re+=1)v+re<0||f<=v+re||j==0&&re==0||$==d.isDark(_+j,v+re)&&(T+=1);T>5&&(w+=3+T-5)}for(var _=0;_<f-1;_+=1)for(var v=0;v<f-1;v+=1){var J=0;d.isDark(_,v)&&(J+=1),d.isDark(_+1,v)&&(J+=1),d.isDark(_,v+1)&&(J+=1),d.isDark(_+1,v+1)&&(J+=1),(J==0||J==4)&&(w+=3)}for(var _=0;_<f;_+=1)for(var v=0;v<f-6;v+=1)d.isDark(_,v)&&!d.isDark(_,v+1)&&d.isDark(_,v+2)&&d.isDark(_,v+3)&&d.isDark(_,v+4)&&!d.isDark(_,v+5)&&d.isDark(_,v+6)&&(w+=40);for(var v=0;v<f;v+=1)for(var _=0;_<f-6;_+=1)d.isDark(_,v)&&!d.isDark(_+1,v)&&d.isDark(_+2,v)&&d.isDark(_+3,v)&&d.isDark(_+4,v)&&!d.isDark(_+5,v)&&d.isDark(_+6,v)&&(w+=40);for(var Ie=0,v=0;v<f;v+=1)for(var _=0;_<f;_+=1)d.isDark(_,v)&&(Ie+=1);var ne=Math.abs(100*Ie/f/f-50)/5;return w+=ne*10,w},I})(),s=(function(){for(var P=new Array(256),O=new Array(256),D=0;D<8;D+=1)P[D]=1<<D;for(var D=8;D<256;D+=1)P[D]=P[D-4]^P[D-5]^P[D-6]^P[D-8];for(var D=0;D<255;D+=1)O[P[D]]=D;var x={};return x.glog=function(I){if(I<1)throw"glog("+I+")";return O[I]},x.gexp=function(I){for(;I<0;)I+=255;for(;I>=256;)I-=255;return P[I]},x})();function a(P,O){if(typeof P.length>"u")throw P.length+"/"+O;var D=(function(){for(var I=0;I<P.length&&P[I]==0;)I+=1;for(var m=new Array(P.length-I+O),d=0;d<P.length-I;d+=1)m[d]=P[d+I];return m})(),x={};return x.getAt=function(I){return D[I]},x.getLength=function(){return D.length},x.multiply=function(I){for(var m=new Array(x.getLength()+I.getLength()-1),d=0;d<x.getLength();d+=1)for(var f=0;f<I.getLength();f+=1)m[d+f]^=s.gexp(s.glog(x.getAt(d))+s.glog(I.getAt(f)));return a(m,0)},x.mod=function(I){if(x.getLength()-I.getLength()<0)return x;for(var m=s.glog(x.getAt(0))-s.glog(I.getAt(0)),d=new Array(x.getLength()),f=0;f<x.getLength();f+=1)d[f]=x.getAt(f);for(var f=0;f<I.getLength();f+=1)d[f]^=s.gexp(s.glog(I.getAt(f))+m);return a(d,0).mod(I)},x}var c=(function(){var P=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],O=function(I,m){var d={};return d.totalCount=I,d.dataCount=m,d},D={},x=function(I,m){switch(m){case t.L:return P[(I-1)*4+0];case t.M:return P[(I-1)*4+1];case t.Q:return P[(I-1)*4+2];case t.H:return P[(I-1)*4+3];default:return}};return D.getRSBlocks=function(I,m){var d=x(I,m);if(typeof d>"u")throw"bad rs block @ typeNumber:"+I+"/errorCorrectionLevel:"+m;for(var f=d.length/3,w=[],_=0;_<f;_+=1)for(var v=d[_*3+0],T=d[_*3+1],$=d[_*3+2],j=0;j<v;j+=1)w.push(O(T,$));return w},D})(),u=function(){var P=[],O=0,D={};return D.getBuffer=function(){return P},D.getAt=function(x){var I=Math.floor(x/8);return(P[I]>>>7-x%8&1)==1},D.put=function(x,I){for(var m=0;m<I;m+=1)D.putBit((x>>>I-m-1&1)==1)},D.getLengthInBits=function(){return O},D.putBit=function(x){var I=Math.floor(O/8);P.length<=I&&P.push(0),x&&(P[I]|=128>>>O%8),O+=1},D},h=function(P){var O=e.MODE_NUMBER,D=P,x={};x.getMode=function(){return O},x.getLength=function(d){return D.length},x.write=function(d){for(var f=D,w=0;w+2<f.length;)d.put(I(f.substring(w,w+3)),10),w+=3;w<f.length&&(f.length-w==1?d.put(I(f.substring(w,w+1)),4):f.length-w==2&&d.put(I(f.substring(w,w+2)),7))};var I=function(d){for(var f=0,w=0;w<d.length;w+=1)f=f*10+m(d.charAt(w));return f},m=function(d){if("0"<=d&&d<="9")return d.charCodeAt(0)-48;throw"illegal char :"+d};return x},g=function(P){var O=e.MODE_ALPHA_NUM,D=P,x={};x.getMode=function(){return O},x.getLength=function(m){return D.length},x.write=function(m){for(var d=D,f=0;f+1<d.length;)m.put(I(d.charAt(f))*45+I(d.charAt(f+1)),11),f+=2;f<d.length&&m.put(I(d.charAt(f)),6)};var I=function(m){if("0"<=m&&m<="9")return m.charCodeAt(0)-48;if("A"<=m&&m<="Z")return m.charCodeAt(0)-65+10;switch(m){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+m}};return x},y=function(P){var O=e.MODE_8BIT_BYTE,D=P,x=n.stringToBytes(P),I={};return I.getMode=function(){return O},I.getLength=function(m){return x.length},I.write=function(m){for(var d=0;d<x.length;d+=1)m.put(x[d],8)},I},b=function(P){var O=e.MODE_KANJI,D=P,x=n.stringToBytesFuncs.SJIS;if(!x)throw"sjis not supported.";(function(d,f){var w=x(d);if(w.length!=2||(w[0]<<8|w[1])!=f)throw"sjis not supported."})("\u53CB",38726);var I=x(P),m={};return m.getMode=function(){return O},m.getLength=function(d){return~~(I.length/2)},m.write=function(d){for(var f=I,w=0;w+1<f.length;){var _=(255&f[w])<<8|255&f[w+1];if(33088<=_&&_<=40956)_-=33088;else if(57408<=_&&_<=60351)_-=49472;else throw"illegal char at "+(w+1)+"/"+_;_=(_>>>8&255)*192+(_&255),d.put(_,13),w+=2}if(w<f.length)throw"illegal char at "+(w+1)},m},A=function(){var P=[],O={};return O.writeByte=function(D){P.push(D&255)},O.writeShort=function(D){O.writeByte(D),O.writeByte(D>>>8)},O.writeBytes=function(D,x,I){x=x||0,I=I||D.length;for(var m=0;m<I;m+=1)O.writeByte(D[m+x])},O.writeString=function(D){for(var x=0;x<D.length;x+=1)O.writeByte(D.charCodeAt(x))},O.toByteArray=function(){return P},O.toString=function(){var D="";D+="[";for(var x=0;x<P.length;x+=1)x>0&&(D+=","),D+=P[x];return D+="]",D},O},S=function(){var P=0,O=0,D=0,x="",I={},m=function(f){x+=String.fromCharCode(d(f&63))},d=function(f){if(!(f<0)){if(f<26)return 65+f;if(f<52)return 97+(f-26);if(f<62)return 48+(f-52);if(f==62)return 43;if(f==63)return 47}throw"n:"+f};return I.writeByte=function(f){for(P=P<<8|f&255,O+=8,D+=1;O>=6;)m(P>>>O-6),O-=6},I.flush=function(){if(O>0&&(m(P<<6-O),P=0,O=0),D%3!=0)for(var f=3-D%3,w=0;w<f;w+=1)x+="="},I.toString=function(){return x},I},R=function(P){var O=P,D=0,x=0,I=0,m={};m.read=function(){for(;I<8;){if(D>=O.length){if(I==0)return-1;throw"unexpected end of file./"+I}var f=O.charAt(D);if(D+=1,f=="=")return I=0,-1;if(f.match(/^\s$/))continue;x=x<<6|d(f.charCodeAt(0)),I+=6}var w=x>>>I-8&255;return I-=8,w};var d=function(f){if(65<=f&&f<=90)return f-65;if(97<=f&&f<=122)return f-97+26;if(48<=f&&f<=57)return f-48+52;if(f==43)return 62;if(f==47)return 63;throw"c:"+f};return m},k=function(P,O){var D=P,x=O,I=new Array(P*O),m={};m.setPixel=function(_,v,T){I[v*D+_]=T},m.write=function(_){_.writeString("GIF87a"),_.writeShort(D),_.writeShort(x),_.writeByte(128),_.writeByte(0),_.writeByte(0),_.writeByte(0),_.writeByte(0),_.writeByte(0),_.writeByte(255),_.writeByte(255),_.writeByte(255),_.writeString(","),_.writeShort(0),_.writeShort(0),_.writeShort(D),_.writeShort(x),_.writeByte(0);var v=2,T=f(v);_.writeByte(v);for(var $=0;T.length-$>255;)_.writeByte(255),_.writeBytes(T,$,255),$+=255;_.writeByte(T.length-$),_.writeBytes(T,$,T.length-$),_.writeByte(0),_.writeString(";")};var d=function(_){var v=_,T=0,$=0,j={};return j.write=function(re,J){if(re>>>J)throw"length over";for(;T+J>=8;)v.writeByte(255&(re<<T|$)),J-=8-T,re>>>=8-T,$=0,T=0;$=re<<T|$,T=T+J},j.flush=function(){T>0&&v.writeByte($)},j},f=function(_){for(var v=1<<_,T=(1<<_)+1,$=_+1,j=w(),re=0;re<v;re+=1)j.add(String.fromCharCode(re));j.add(String.fromCharCode(v)),j.add(String.fromCharCode(T));var J=A(),Ie=d(J);Ie.write(v,$);var ne=0,se=String.fromCharCode(I[ne]);for(ne+=1;ne<I.length;){var Z=String.fromCharCode(I[ne]);ne+=1,j.contains(se+Z)?se=se+Z:(Ie.write(j.indexOf(se),$),j.size()<4095&&(j.size()==1<<$&&($+=1),j.add(se+Z)),se=Z)}return Ie.write(j.indexOf(se),$),Ie.write(T,$),Ie.flush(),J.toByteArray()},w=function(){var _={},v=0,T={};return T.add=function($){if(T.contains($))throw"dup key:"+$;_[$]=v,v+=1},T.size=function(){return v},T.indexOf=function($){return _[$]},T.contains=function($){return typeof _[$]<"u"},T};return m},L=function(P,O,D){for(var x=k(P,O),I=0;I<O;I+=1)for(var m=0;m<P;m+=1)x.setPixel(m,I,D(m,I));var d=A();x.write(d);for(var f=S(),w=d.toByteArray(),_=0;_<w.length;_+=1)f.writeByte(w[_]);return f.flush(),"data:image/gif;base64,"+f};return n})();(function(){ly.stringToBytesFuncs["UTF-8"]=function(n){function e(t){for(var r=[],i=0;i<t.length;i++){var s=t.charCodeAt(i);s<128?r.push(s):s<2048?r.push(192|s>>6,128|s&63):s<55296||s>=57344?r.push(224|s>>12,128|s>>6&63,128|s&63):(i++,s=65536+((s&1023)<<10|t.charCodeAt(i)&1023),r.push(240|s>>18,128|s>>12&63,128|s>>6&63,128|s&63))}return r}return e(n)}})();(function(n){typeof define=="function"&&define.amd?define([],n):typeof hy=="object"&&(dy.exports=n())})(function(){return ly})});var jy=ff((ld,hd)=>{/* @license
Papa Parse
v5.5.3
https://github.com/mholt/PapaParse
License: MIT
*/((n,e)=>{typeof define=="function"&&define.amd?define([],e):typeof hd=="object"&&typeof ld<"u"?hd.exports=e():n.Papa=e()})(ld,function n(){var e=typeof self<"u"?self:typeof window<"u"?window:e!==void 0?e:{},t,r=!e.document&&!!e.postMessage,i=e.IS_PAPA_WORKER||!1,s={},a=0,c={};function u(I){this._handle=null,this._finished=!1,this._completed=!1,this._halted=!1,this._input=null,this._baseIndex=0,this._partialLine="",this._rowCount=0,this._start=0,this._nextChunk=null,this.isFirstChunk=!0,this._completeResults={data:[],errors:[],meta:{}},function(m){var d=O(m);d.chunkSize=parseInt(d.chunkSize),m.step||m.chunk||(d.chunkSize=null),this._handle=new A(d),(this._handle.streamer=this)._config=d}.call(this,I),this.parseChunk=function(m,d){var f=parseInt(this._config.skipFirstNLines)||0;if(this.isFirstChunk&&0<f){let _=this._config.newline;_||(w=this._config.quoteChar||'"',_=this._handle.guessLineEndings(m,w)),m=[...m.split(_).slice(f)].join(_)}this.isFirstChunk&&x(this._config.beforeFirstChunk)&&(w=this._config.beforeFirstChunk(m))!==void 0&&(m=w),this.isFirstChunk=!1,this._halted=!1;var f=this._partialLine+m,w=(this._partialLine="",this._handle.parse(f,this._baseIndex,!this._finished));if(!this._handle.paused()&&!this._handle.aborted()){if(m=w.meta.cursor,f=(this._finished||(this._partialLine=f.substring(m-this._baseIndex),this._baseIndex=m),w&&w.data&&(this._rowCount+=w.data.length),this._finished||this._config.preview&&this._rowCount>=this._config.preview),i)e.postMessage({results:w,workerId:c.WORKER_ID,finished:f});else if(x(this._config.chunk)&&!d){if(this._config.chunk(w,this._handle),this._handle.paused()||this._handle.aborted())return void(this._halted=!0);this._completeResults=w=void 0}return this._config.step||this._config.chunk||(this._completeResults.data=this._completeResults.data.concat(w.data),this._completeResults.errors=this._completeResults.errors.concat(w.errors),this._completeResults.meta=w.meta),this._completed||!f||!x(this._config.complete)||w&&w.meta.aborted||(this._config.complete(this._completeResults,this._input),this._completed=!0),f||w&&w.meta.paused||this._nextChunk(),w}this._halted=!0},this._sendError=function(m){x(this._config.error)?this._config.error(m):i&&this._config.error&&e.postMessage({workerId:c.WORKER_ID,error:m,finished:!1})}}function h(I){var m;(I=I||{}).chunkSize||(I.chunkSize=c.RemoteChunkSize),u.call(this,I),this._nextChunk=r?function(){this._readChunk(),this._chunkLoaded()}:function(){this._readChunk()},this.stream=function(d){this._input=d,this._nextChunk()},this._readChunk=function(){if(this._finished)this._chunkLoaded();else{if(m=new XMLHttpRequest,this._config.withCredentials&&(m.withCredentials=this._config.withCredentials),r||(m.onload=D(this._chunkLoaded,this),m.onerror=D(this._chunkError,this)),m.open(this._config.downloadRequestBody?"POST":"GET",this._input,!r),this._config.downloadRequestHeaders){var d,f=this._config.downloadRequestHeaders;for(d in f)m.setRequestHeader(d,f[d])}var w;this._config.chunkSize&&(w=this._start+this._config.chunkSize-1,m.setRequestHeader("Range","bytes="+this._start+"-"+w));try{m.send(this._config.downloadRequestBody)}catch(_){this._chunkError(_.message)}r&&m.status===0&&this._chunkError()}},this._chunkLoaded=function(){m.readyState===4&&(m.status<200||400<=m.status?this._chunkError():(this._start+=this._config.chunkSize||m.responseText.length,this._finished=!this._config.chunkSize||this._start>=(d=>(d=d.getResponseHeader("Content-Range"))!==null?parseInt(d.substring(d.lastIndexOf("/")+1)):-1)(m),this.parseChunk(m.responseText)))},this._chunkError=function(d){d=m.statusText||d,this._sendError(new Error(d))}}function g(I){(I=I||{}).chunkSize||(I.chunkSize=c.LocalChunkSize),u.call(this,I);var m,d,f=typeof FileReader<"u";this.stream=function(w){this._input=w,d=w.slice||w.webkitSlice||w.mozSlice,f?((m=new FileReader).onload=D(this._chunkLoaded,this),m.onerror=D(this._chunkError,this)):m=new FileReaderSync,this._nextChunk()},this._nextChunk=function(){this._finished||this._config.preview&&!(this._rowCount<this._config.preview)||this._readChunk()},this._readChunk=function(){var w=this._input,_=(this._config.chunkSize&&(_=Math.min(this._start+this._config.chunkSize,this._input.size),w=d.call(w,this._start,_)),m.readAsText(w,this._config.encoding));f||this._chunkLoaded({target:{result:_}})},this._chunkLoaded=function(w){this._start+=this._config.chunkSize,this._finished=!this._config.chunkSize||this._start>=this._input.size,this.parseChunk(w.target.result)},this._chunkError=function(){this._sendError(m.error)}}function y(I){var m;u.call(this,I=I||{}),this.stream=function(d){return m=d,this._nextChunk()},this._nextChunk=function(){var d,f;if(!this._finished)return d=this._config.chunkSize,m=d?(f=m.substring(0,d),m.substring(d)):(f=m,""),this._finished=!m,this.parseChunk(f)}}function b(I){u.call(this,I=I||{});var m=[],d=!0,f=!1;this.pause=function(){u.prototype.pause.apply(this,arguments),this._input.pause()},this.resume=function(){u.prototype.resume.apply(this,arguments),this._input.resume()},this.stream=function(w){this._input=w,this._input.on("data",this._streamData),this._input.on("end",this._streamEnd),this._input.on("error",this._streamError)},this._checkIsFinished=function(){f&&m.length===1&&(this._finished=!0)},this._nextChunk=function(){this._checkIsFinished(),m.length?this.parseChunk(m.shift()):d=!0},this._streamData=D(function(w){try{m.push(typeof w=="string"?w:w.toString(this._config.encoding)),d&&(d=!1,this._checkIsFinished(),this.parseChunk(m.shift()))}catch(_){this._streamError(_)}},this),this._streamError=D(function(w){this._streamCleanUp(),this._sendError(w)},this),this._streamEnd=D(function(){this._streamCleanUp(),f=!0,this._streamData("")},this),this._streamCleanUp=D(function(){this._input.removeListener("data",this._streamData),this._input.removeListener("end",this._streamEnd),this._input.removeListener("error",this._streamError)},this)}function A(I){var m,d,f,w,_=Math.pow(2,53),v=-_,T=/^\s*-?(\d+\.?|\.\d+|\d+\.\d+)([eE][-+]?\d+)?\s*$/,$=/^((\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d\.\d+([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z)))$/,j=this,re=0,J=0,Ie=!1,ne=!1,se=[],Z={data:[],errors:[],meta:{}};function Le(V){return I.skipEmptyLines==="greedy"?V.join("").trim()==="":V.length===1&&V[0].length===0}function be(){if(Z&&f&&(B("Delimiter","UndetectableDelimiter","Unable to auto-detect delimiting character; defaulted to '"+c.DefaultDelimiter+"'"),f=!1),I.skipEmptyLines&&(Z.data=Z.data.filter(function(G){return!Le(G)})),Fe()){let G=function(Y,H){x(I.transformHeader)&&(Y=I.transformHeader(Y,H)),se.push(Y)};var F=G;if(Z)if(Array.isArray(Z.data[0])){for(var V=0;Fe()&&V<Z.data.length;V++)Z.data[V].forEach(G);Z.data.splice(0,1)}else Z.data.forEach(G)}function N(G,Y){for(var H=I.header?{}:[],ie=0;ie<G.length;ie++){var te=ie,ee=G[ie],ee=((de,pe)=>(Ne=>(I.dynamicTypingFunction&&I.dynamicTyping[Ne]===void 0&&(I.dynamicTyping[Ne]=I.dynamicTypingFunction(Ne)),(I.dynamicTyping[Ne]||I.dynamicTyping)===!0))(de)?pe==="true"||pe==="TRUE"||pe!=="false"&&pe!=="FALSE"&&((Ne=>{if(T.test(Ne)&&(Ne=parseFloat(Ne),v<Ne&&Ne<_))return 1})(pe)?parseFloat(pe):$.test(pe)?new Date(pe):pe===""?null:pe):pe)(te=I.header?ie>=se.length?"__parsed_extra":se[ie]:te,ee=I.transform?I.transform(ee,te):ee);te==="__parsed_extra"?(H[te]=H[te]||[],H[te].push(ee)):H[te]=ee}return I.header&&(ie>se.length?B("FieldMismatch","TooManyFields","Too many fields: expected "+se.length+" fields but parsed "+ie,J+Y):ie<se.length&&B("FieldMismatch","TooFewFields","Too few fields: expected "+se.length+" fields but parsed "+ie,J+Y)),H}var U;Z&&(I.header||I.dynamicTyping||I.transform)&&(U=1,!Z.data.length||Array.isArray(Z.data[0])?(Z.data=Z.data.map(N),U=Z.data.length):Z.data=N(Z.data,0),I.header&&Z.meta&&(Z.meta.fields=se),J+=U)}function Fe(){return I.header&&se.length===0}function B(V,N,U,F){V={type:V,code:N,message:U},F!==void 0&&(V.row=F),Z.errors.push(V)}x(I.step)&&(w=I.step,I.step=function(V){Z=V,Fe()?be():(be(),Z.data.length!==0&&(re+=V.data.length,I.preview&&re>I.preview?d.abort():(Z.data=Z.data[0],w(Z,j))))}),this.parse=function(V,N,U){var F=I.quoteChar||'"',F=(I.newline||(I.newline=this.guessLineEndings(V,F)),f=!1,I.delimiter?x(I.delimiter)&&(I.delimiter=I.delimiter(V),Z.meta.delimiter=I.delimiter):((F=((G,Y,H,ie,te)=>{var ee,de,pe,Ne;te=te||[",","	","|",";",c.RECORD_SEP,c.UNIT_SEP];for(var dt=0;dt<te.length;dt++){for(var Ae,Oe=te[dt],De=0,Tt=0,je=0,nt=(pe=void 0,new R({comments:ie,delimiter:Oe,newline:Y,preview:10}).parse(G)),ot=0;ot<nt.data.length;ot++)H&&Le(nt.data[ot])?je++:(Ae=nt.data[ot].length,Tt+=Ae,pe===void 0?pe=Ae:0<Ae&&(De+=Math.abs(Ae-pe),pe=Ae));0<nt.data.length&&(Tt/=nt.data.length-je),(de===void 0||De<=de)&&(Ne===void 0||Ne<Tt)&&1.99<Tt&&(de=De,ee=Oe,Ne=Tt)}return{successful:!!(I.delimiter=ee),bestDelimiter:ee}})(V,I.newline,I.skipEmptyLines,I.comments,I.delimitersToGuess)).successful?I.delimiter=F.bestDelimiter:(f=!0,I.delimiter=c.DefaultDelimiter),Z.meta.delimiter=I.delimiter),O(I));return I.preview&&I.header&&F.preview++,m=V,d=new R(F),Z=d.parse(m,N,U),be(),Ie?{meta:{paused:!0}}:Z||{meta:{paused:!1}}},this.paused=function(){return Ie},this.pause=function(){Ie=!0,d.abort(),m=x(I.chunk)?"":m.substring(d.getCharIndex())},this.resume=function(){j.streamer._halted?(Ie=!1,j.streamer.parseChunk(m,!0)):setTimeout(j.resume,3)},this.aborted=function(){return ne},this.abort=function(){ne=!0,d.abort(),Z.meta.aborted=!0,x(I.complete)&&I.complete(Z),m=""},this.guessLineEndings=function(G,F){G=G.substring(0,1048576);var F=new RegExp(S(F)+"([^]*?)"+S(F),"gm"),U=(G=G.replace(F,"")).split("\r"),F=G.split(`
`),G=1<F.length&&F[0].length<U[0].length;if(U.length===1||G)return`
`;for(var Y=0,H=0;H<U.length;H++)U[H][0]===`
`&&Y++;return Y>=U.length/2?`\r
`:"\r"}}function S(I){return I.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function R(I){var m=(I=I||{}).delimiter,d=I.newline,f=I.comments,w=I.step,_=I.preview,v=I.fastMode,T=null,$=!1,j=I.quoteChar==null?'"':I.quoteChar,re=j;if(I.escapeChar!==void 0&&(re=I.escapeChar),(typeof m!="string"||-1<c.BAD_DELIMITERS.indexOf(m))&&(m=","),f===m)throw new Error("Comment character same as delimiter");f===!0?f="#":(typeof f!="string"||-1<c.BAD_DELIMITERS.indexOf(f))&&(f=!1),d!==`
`&&d!=="\r"&&d!==`\r
`&&(d=`
`);var J=0,Ie=!1;this.parse=function(ne,se,Z){if(typeof ne!="string")throw new Error("Input must be a string");var Le=ne.length,be=m.length,Fe=d.length,B=f.length,V=x(w),N=[],U=[],F=[],G=J=0;if(!ne)return De();if(v||v!==!1&&ne.indexOf(j)===-1){for(var Y=ne.split(d),H=0;H<Y.length;H++){if(F=Y[H],J+=F.length,H!==Y.length-1)J+=d.length;else if(Z)return De();if(!f||F.substring(0,B)!==f){if(V){if(N=[],Ne(F.split(m)),Tt(),Ie)return De()}else Ne(F.split(m));if(_&&_<=H)return N=N.slice(0,_),De(!0)}}return De()}for(var ie=ne.indexOf(m,J),te=ne.indexOf(d,J),ee=new RegExp(S(re)+S(j),"g"),de=ne.indexOf(j,J);;)if(ne[J]===j)for(de=J,J++;;){if((de=ne.indexOf(j,de+1))===-1)return Z||U.push({type:"Quotes",code:"MissingQuotes",message:"Quoted field unterminated",row:N.length,index:J}),Ae();if(de===Le-1)return Ae(ne.substring(J,de).replace(ee,j));if(j===re&&ne[de+1]===re)de++;else if(j===re||de===0||ne[de-1]!==re){ie!==-1&&ie<de+1&&(ie=ne.indexOf(m,de+1));var pe=dt((te=te!==-1&&te<de+1?ne.indexOf(d,de+1):te)===-1?ie:Math.min(ie,te));if(ne.substr(de+1+pe,be)===m){F.push(ne.substring(J,de).replace(ee,j)),ne[J=de+1+pe+be]!==j&&(de=ne.indexOf(j,J)),ie=ne.indexOf(m,J),te=ne.indexOf(d,J);break}if(pe=dt(te),ne.substring(de+1+pe,de+1+pe+Fe)===d){if(F.push(ne.substring(J,de).replace(ee,j)),Oe(de+1+pe+Fe),ie=ne.indexOf(m,J),de=ne.indexOf(j,J),V&&(Tt(),Ie))return De();if(_&&N.length>=_)return De(!0);break}U.push({type:"Quotes",code:"InvalidQuotes",message:"Trailing quote on quoted field is malformed",row:N.length,index:J}),de++}}else if(f&&F.length===0&&ne.substring(J,J+B)===f){if(te===-1)return De();J=te+Fe,te=ne.indexOf(d,J),ie=ne.indexOf(m,J)}else if(ie!==-1&&(ie<te||te===-1))F.push(ne.substring(J,ie)),J=ie+be,ie=ne.indexOf(m,J);else{if(te===-1)break;if(F.push(ne.substring(J,te)),Oe(te+Fe),V&&(Tt(),Ie))return De();if(_&&N.length>=_)return De(!0)}return Ae();function Ne(je){N.push(je),G=J}function dt(je){var nt=0;return nt=je!==-1&&(je=ne.substring(de+1,je))&&je.trim()===""?je.length:nt}function Ae(je){return Z||(je===void 0&&(je=ne.substring(J)),F.push(je),J=Le,Ne(F),V&&Tt()),De()}function Oe(je){J=je,Ne(F),F=[],te=ne.indexOf(d,J)}function De(je){if(I.header&&!se&&N.length&&!$){var nt=N[0],ot=Object.create(null),Sr=new Set(nt);let wi=!1;for(let Ft=0;Ft<nt.length;Ft++){let bt=nt[Ft];if(ot[bt=x(I.transformHeader)?I.transformHeader(bt,Ft):bt]){let Gn,Ii=ot[bt];for(;Gn=bt+"_"+Ii,Ii++,Sr.has(Gn););Sr.add(Gn),nt[Ft]=Gn,ot[bt]++,wi=!0,(T=T===null?{}:T)[Gn]=bt}else ot[bt]=1,nt[Ft]=bt;Sr.add(bt)}wi&&console.warn("Duplicate headers found and renamed."),$=!0}return{data:N,errors:U,meta:{delimiter:m,linebreak:d,aborted:Ie,truncated:!!je,cursor:G+(se||0),renamedHeaders:T}}}function Tt(){w(De()),N=[],U=[]}},this.abort=function(){Ie=!0},this.getCharIndex=function(){return J}}function k(I){var m=I.data,d=s[m.workerId],f=!1;if(m.error)d.userError(m.error,m.file);else if(m.results&&m.results.data){var w={abort:function(){f=!0,L(m.workerId,{data:[],errors:[],meta:{aborted:!0}})},pause:P,resume:P};if(x(d.userStep)){for(var _=0;_<m.results.data.length&&(d.userStep({data:m.results.data[_],errors:m.results.errors,meta:m.results.meta},w),!f);_++);delete m.results}else x(d.userChunk)&&(d.userChunk(m.results,w,m.file),delete m.results)}m.finished&&!f&&L(m.workerId,m.results)}function L(I,m){var d=s[I];x(d.userComplete)&&d.userComplete(m),d.terminate(),delete s[I]}function P(){throw new Error("Not implemented.")}function O(I){if(typeof I!="object"||I===null)return I;var m,d=Array.isArray(I)?[]:{};for(m in I)d[m]=O(I[m]);return d}function D(I,m){return function(){I.apply(m,arguments)}}function x(I){return typeof I=="function"}return c.parse=function(I,m){var d=(m=m||{}).dynamicTyping||!1;if(x(d)&&(m.dynamicTypingFunction=d,d={}),m.dynamicTyping=d,m.transform=!!x(m.transform)&&m.transform,!m.worker||!c.WORKERS_SUPPORTED)return d=null,c.NODE_STREAM_INPUT,typeof I=="string"?(I=(f=>f.charCodeAt(0)!==65279?f:f.slice(1))(I),d=new(m.download?h:y)(m)):I.readable===!0&&x(I.read)&&x(I.on)?d=new b(m):(e.File&&I instanceof File||I instanceof Object)&&(d=new g(m)),d.stream(I);(d=(()=>{var f;return!!c.WORKERS_SUPPORTED&&(f=(()=>{var w=e.URL||e.webkitURL||null,_=n.toString();return c.BLOB_URL||(c.BLOB_URL=w.createObjectURL(new Blob(["var global = (function() { if (typeof self !== 'undefined') { return self; } if (typeof window !== 'undefined') { return window; } if (typeof global !== 'undefined') { return global; } return {}; })(); global.IS_PAPA_WORKER=true; ","(",_,")();"],{type:"text/javascript"})))})(),(f=new e.Worker(f)).onmessage=k,f.id=a++,s[f.id]=f)})()).userStep=m.step,d.userChunk=m.chunk,d.userComplete=m.complete,d.userError=m.error,m.step=x(m.step),m.chunk=x(m.chunk),m.complete=x(m.complete),m.error=x(m.error),delete m.worker,d.postMessage({input:I,config:m,workerId:d.id})},c.unparse=function(I,m){var d=!1,f=!0,w=",",_=`\r
`,v='"',T=v+v,$=!1,j=null,re=!1,J=((()=>{if(typeof m=="object"){if(typeof m.delimiter!="string"||c.BAD_DELIMITERS.filter(function(se){return m.delimiter.indexOf(se)!==-1}).length||(w=m.delimiter),typeof m.quotes!="boolean"&&typeof m.quotes!="function"&&!Array.isArray(m.quotes)||(d=m.quotes),typeof m.skipEmptyLines!="boolean"&&typeof m.skipEmptyLines!="string"||($=m.skipEmptyLines),typeof m.newline=="string"&&(_=m.newline),typeof m.quoteChar=="string"&&(v=m.quoteChar),typeof m.header=="boolean"&&(f=m.header),Array.isArray(m.columns)){if(m.columns.length===0)throw new Error("Option columns is empty");j=m.columns}m.escapeChar!==void 0&&(T=m.escapeChar+v),m.escapeFormulae instanceof RegExp?re=m.escapeFormulae:typeof m.escapeFormulae=="boolean"&&m.escapeFormulae&&(re=/^[=+\-@\t\r].*$/)}})(),new RegExp(S(v),"g"));if(typeof I=="string"&&(I=JSON.parse(I)),Array.isArray(I)){if(!I.length||Array.isArray(I[0]))return Ie(null,I,$);if(typeof I[0]=="object")return Ie(j||Object.keys(I[0]),I,$)}else if(typeof I=="object")return typeof I.data=="string"&&(I.data=JSON.parse(I.data)),Array.isArray(I.data)&&(I.fields||(I.fields=I.meta&&I.meta.fields||j),I.fields||(I.fields=Array.isArray(I.data[0])?I.fields:typeof I.data[0]=="object"?Object.keys(I.data[0]):[]),Array.isArray(I.data[0])||typeof I.data[0]=="object"||(I.data=[I.data])),Ie(I.fields||[],I.data||[],$);throw new Error("Unable to serialize unrecognized input");function Ie(se,Z,Le){var be="",Fe=(typeof se=="string"&&(se=JSON.parse(se)),typeof Z=="string"&&(Z=JSON.parse(Z)),Array.isArray(se)&&0<se.length),B=!Array.isArray(Z[0]);if(Fe&&f){for(var V=0;V<se.length;V++)0<V&&(be+=w),be+=ne(se[V],V);0<Z.length&&(be+=_)}for(var N=0;N<Z.length;N++){var U=(Fe?se:Z[N]).length,F=!1,G=Fe?Object.keys(Z[N]).length===0:Z[N].length===0;if(Le&&!Fe&&(F=Le==="greedy"?Z[N].join("").trim()==="":Z[N].length===1&&Z[N][0].length===0),Le==="greedy"&&Fe){for(var Y=[],H=0;H<U;H++){var ie=B?se[H]:H;Y.push(Z[N][ie])}F=Y.join("").trim()===""}if(!F){for(var te=0;te<U;te++){0<te&&!G&&(be+=w);var ee=Fe&&B?se[te]:te;be+=ne(Z[N][ee],te)}N<Z.length-1&&(!Le||0<U&&!G)&&(be+=_)}}return be}function ne(se,Z){var Le,be;return se==null?"":se.constructor===Date?JSON.stringify(se).slice(1,25):(be=!1,re&&typeof se=="string"&&re.test(se)&&(se="'"+se,be=!0),Le=se.toString().replace(J,T),(be=be||d===!0||typeof d=="function"&&d(se,Z)||Array.isArray(d)&&d[Z]||((Fe,B)=>{for(var V=0;V<B.length;V++)if(-1<Fe.indexOf(B[V]))return!0;return!1})(Le,c.BAD_DELIMITERS)||-1<Le.indexOf(w)||Le.charAt(0)===" "||Le.charAt(Le.length-1)===" ")?v+Le+v:Le)}},c.RECORD_SEP="",c.UNIT_SEP="",c.BYTE_ORDER_MARK="\uFEFF",c.BAD_DELIMITERS=["\r",`
`,'"',c.BYTE_ORDER_MARK],c.WORKERS_SUPPORTED=!r&&!!e.Worker,c.NODE_STREAM_INPUT=1,c.LocalChunkSize=10485760,c.RemoteChunkSize=5242880,c.DefaultDelimiter=",",c.Parser=R,c.ParserHandle=A,c.NetworkStreamer=h,c.FileStreamer=g,c.StringStreamer=y,c.ReadableStreamStreamer=b,e.jQuery&&((t=e.jQuery).fn.parse=function(I){var m=I.config||{},d=[];return this.each(function(_){if(!(t(this).prop("tagName").toUpperCase()==="INPUT"&&t(this).attr("type").toLowerCase()==="file"&&e.FileReader)||!this.files||this.files.length===0)return!0;for(var v=0;v<this.files.length;v++)d.push({file:this.files[v],inputElem:this,instanceConfig:t.extend({},m)})}),f(),this;function f(){if(d.length===0)x(I.complete)&&I.complete();else{var _,v,T,$,j=d[0];if(x(I.before)){var re=I.before(j.file,j.inputElem);if(typeof re=="object"){if(re.action==="abort")return _="AbortError",v=j.file,T=j.inputElem,$=re.reason,void(x(I.error)&&I.error({name:_},v,T,$));if(re.action==="skip")return void w();typeof re.config=="object"&&(j.instanceConfig=t.extend(j.instanceConfig,re.config))}else if(re==="skip")return void w()}var J=j.instanceConfig.complete;j.instanceConfig.complete=function(Ie){x(J)&&J(Ie,j.file,j.inputElem),w()},c.parse(j.file,j.instanceConfig)}}function w(){d.splice(0,1),f()}}),i&&(e.onmessage=function(I){I=I.data,c.WORKER_ID===void 0&&I&&(c.WORKER_ID=I.workerId),typeof I.input=="string"?e.postMessage({workerId:c.WORKER_ID,results:c.parse(I.input,I.config),finished:!0}):(e.File&&I.input instanceof File||I.input instanceof Object)&&(I=c.parse(I.input,I.config))&&e.postMessage({workerId:c.WORKER_ID,results:I,finished:!0})}),(h.prototype=Object.create(u.prototype)).constructor=h,(g.prototype=Object.create(u.prototype)).constructor=g,(y.prototype=Object.create(y.prototype)).constructor=y,(b.prototype=Object.create(u.prototype)).constructor=b,c})});/**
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
 */var mf=()=>{};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var _f=function(n){let e=[],t=0;for(let r=0;r<n.length;r++){let i=n.charCodeAt(r);i<128?e[t++]=i:i<2048?(e[t++]=i>>6|192,e[t++]=i&63|128):(i&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(i=65536+((i&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=i>>18|240,e[t++]=i>>12&63|128,e[t++]=i>>6&63|128,e[t++]=i&63|128):(e[t++]=i>>12|224,e[t++]=i>>6&63|128,e[t++]=i&63|128)}return e},M_=function(n){let e=[],t=0,r=0;for(;t<n.length;){let i=n[t++];if(i<128)e[r++]=String.fromCharCode(i);else if(i>191&&i<224){let s=n[t++];e[r++]=String.fromCharCode((i&31)<<6|s&63)}else if(i>239&&i<365){let s=n[t++],a=n[t++],c=n[t++],u=((i&7)<<18|(s&63)<<12|(a&63)<<6|c&63)-65536;e[r++]=String.fromCharCode(55296+(u>>10)),e[r++]=String.fromCharCode(56320+(u&1023))}else{let s=n[t++],a=n[t++];e[r++]=String.fromCharCode((i&15)<<12|(s&63)<<6|a&63)}}return e.join("")},wf={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<n.length;i+=3){let s=n[i],a=i+1<n.length,c=a?n[i+1]:0,u=i+2<n.length,h=u?n[i+2]:0,g=s>>2,y=(s&3)<<4|c>>4,b=(c&15)<<2|h>>6,A=h&63;u||(A=64,a||(b=64)),r.push(t[g],t[y],t[b],t[A])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(_f(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):M_(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<n.length;){let s=t[n.charAt(i++)],c=i<n.length?t[n.charAt(i)]:0;++i;let h=i<n.length?t[n.charAt(i)]:64;++i;let y=i<n.length?t[n.charAt(i)]:64;if(++i,s==null||c==null||h==null||y==null)throw new _c;let b=s<<2|c>>4;if(r.push(b),h!==64){let A=c<<4&240|h>>2;if(r.push(A),y!==64){let S=h<<6&192|y;r.push(S)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}},_c=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},L_=function(n){let e=_f(n);return wf.encodeByteArray(e,!0)},Li=function(n){return L_(n).replace(/\./g,"")},to=function(n){try{return wf.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */function If(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */var F_=()=>If().__FIREBASE_DEFAULTS__,U_=()=>{if(typeof process>"u"||typeof process.env>"u")return;let n=process.env.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},B_=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=n&&to(n[1]);return e&&JSON.parse(e)},no=()=>{try{return mf()||F_()||U_()||B_()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},vf=n=>no()?.emulatorHosts?.[n],Ef=n=>{let e=vf(n);if(!e)return;let t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);let r=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),r]:[e.substring(0,t),r]},Ic=()=>no()?.config,Tf=n=>no()?.[`_${n}`];/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var eo=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,r))}}};/**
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
 */function Jn(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function vc(n){return(await fetch(n,{credentials:"include"})).ok}/**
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
 */function bf(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},r=e||"demo-project",i=n.iat||0,s=n.sub||n.user_id;if(!s)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let a={iss:`https://securetoken.google.com/${r}`,aud:r,iat:i,exp:i+3600,auth_time:i,sub:s,user_id:s,firebase:{sign_in_provider:"custom",identities:{}},...n};return[Li(JSON.stringify(t)),Li(JSON.stringify(a)),""].join(".")}var Mi={};function q_(){let n={prod:[],emulator:[]};for(let e of Object.keys(Mi))Mi[e]?n.emulator.push(e):n.prod.push(e);return n}function j_(n){let e=document.getElementById(n),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",n),t=!0),{created:t,element:e}}var gf=!1;function Ec(n,e){if(typeof window>"u"||typeof document>"u"||!Jn(window.location.host)||Mi[n]===e||Mi[n]||gf)return;Mi[n]=e;function t(b){return`__firebase__banner__${b}`}let r="__firebase__banner",s=q_().prod.length>0;function a(){let b=document.getElementById(r);b&&b.remove()}function c(b){b.style.display="flex",b.style.background="#7faaf0",b.style.position="fixed",b.style.bottom="5px",b.style.left="5px",b.style.padding=".5em",b.style.borderRadius="5px",b.style.alignItems="center"}function u(b,A){b.setAttribute("width","24"),b.setAttribute("id",A),b.setAttribute("height","24"),b.setAttribute("viewBox","0 0 24 24"),b.setAttribute("fill","none"),b.style.marginLeft="-6px"}function h(){let b=document.createElement("span");return b.style.cursor="pointer",b.style.marginLeft="16px",b.style.fontSize="24px",b.innerHTML=" &times;",b.onclick=()=>{gf=!0,a()},b}function g(b,A){b.setAttribute("id",A),b.innerText="Learn more",b.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",b.setAttribute("target","__blank"),b.style.paddingLeft="5px",b.style.textDecoration="underline"}function y(){let b=j_(r),A=t("text"),S=document.getElementById(A)||document.createElement("span"),R=t("learnmore"),k=document.getElementById(R)||document.createElement("a"),L=t("preprendIcon"),P=document.getElementById(L)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(b.created){let O=b.element;c(O),g(k,R);let D=h();u(P,L),O.append(P,S,k,D),document.body.appendChild(O)}s?(S.innerText="Preview backend disconnected.",P.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(P.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,S.innerText="Preview backend running in this workspace."),S.setAttribute("id",A)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",y):y()}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function rt(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Af(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(rt())}function z_(){let n=no()?.forceEnvironment;if(n==="node")return!0;if(n==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function Sf(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Rf(){let n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function Pf(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function kf(){let n=rt();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function Cf(){return!z_()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function Tc(){try{return typeof indexedDB=="object"}catch{return!1}}function Nf(){return new Promise((n,e)=>{try{let t=!0,r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),t||self.indexedDB.deleteDatabase(r),n(!0)},i.onupgradeneeded=()=>{t=!1},i.onerror=()=>{e(i.error?.message||"")}}catch(t){e(t)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var G_="FirebaseError",pt=class n extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=G_,Object.setPrototypeOf(this,n.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Jt.prototype.create)}},Jt=class{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){let r=t[0]||{},i=`${this.service}/${e}`,s=this.errors[e],a=s?$_(s,r):"Error",c=`${this.serviceName}: ${a} (${i}).`;return new pt(i,c,r)}};function $_(n,e){return n.replace(K_,(t,r)=>{let i=e[r];return i!=null?String(i):`<${r}?>`})}var K_=/\{\$([^}]+)}/g;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */function Yt(n,e){if(n===e)return!0;let t=Object.keys(n),r=Object.keys(e);for(let i of t){if(!r.includes(i))return!1;let s=n[i],a=e[i];if(yf(s)&&yf(a)){if(!Yt(s,a))return!1}else if(s!==a)return!1}for(let i of r)if(!t.includes(i))return!1;return!0}function yf(n){return n!==null&&typeof n=="object"}/**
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
 */function ro(n){let e=[];for(let[t,r]of Object.entries(n))Array.isArray(r)?r.forEach(i=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function Cr(n){let e={};return n.replace(/^\?/,"").split("&").forEach(r=>{if(r){let[i,s]=r.split("=");e[decodeURIComponent(i)]=decodeURIComponent(s)}}),e}function Nr(n){let e=n.indexOf("?");if(!e)return"";let t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Df(n,e){let t=new wc(n,e);return t.subscribe.bind(t)}var wc=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,r){let i;if(e===void 0&&t===void 0&&r===void 0)throw new Error("Missing Observer.");W_(e,["next","error","complete"])?i=e:i={next:e,error:t,complete:r},i.next===void 0&&(i.next=yc),i.error===void 0&&(i.error=yc),i.complete===void 0&&(i.complete=yc);let s=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),s}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function W_(n,e){if(typeof n!="object"||n===null)return!1;for(let t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function yc(){}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var u0=14400*1e3;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var bc=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let r=new eo;if(this.instancesDeferred.set(t,r),this.isInitialized(t)||this.shouldAutoInitialize())try{let i=this.getOrInitializeService({instanceIdentifier:t});i&&r.resolve(i)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){let t=this.normalizeInstanceIdentifier(e?.identifier),r=e?.optional??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(i){if(r)return null;throw i}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(Q_(e))try{this.getOrInitializeService({instanceIdentifier:Yn})}catch{}for(let[t,r]of this.instancesDeferred.entries()){let i=this.normalizeInstanceIdentifier(t);try{let s=this.getOrInitializeService({instanceIdentifier:i});r.resolve(s)}catch{}}}}clearInstance(e=Yn){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Yn){return this.instances.has(e)}getOptions(e=Yn){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let i=this.getOrInitializeService({instanceIdentifier:r,options:t});for(let[s,a]of this.instancesDeferred.entries()){let c=this.normalizeInstanceIdentifier(s);r===c&&a.resolve(i)}return i}onInit(e,t){let r=this.normalizeInstanceIdentifier(t),i=this.onInitCallbacks.get(r)??new Set;i.add(e),this.onInitCallbacks.set(r,i);let s=this.instances.get(r);return s&&e(s,r),()=>{i.delete(e)}}invokeOnInitCallbacks(e,t){let r=this.onInitCallbacks.get(t);if(r)for(let i of r)try{i(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:H_(e),options:t}),this.instances.set(e,r),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=Yn){return this.component?this.component.multipleInstances?e:Yn:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function H_(n){return n===Yn?void 0:n}function Q_(n){return n.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var io=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new bc(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var J_=[],ye;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(ye||(ye={}));var Y_={debug:ye.DEBUG,verbose:ye.VERBOSE,info:ye.INFO,warn:ye.WARN,error:ye.ERROR,silent:ye.SILENT},X_=ye.INFO,Z_={[ye.DEBUG]:"log",[ye.VERBOSE]:"log",[ye.INFO]:"info",[ye.WARN]:"warn",[ye.ERROR]:"error"},ew=(n,e,...t)=>{if(e<n.logLevel)return;let r=new Date().toISOString(),i=Z_[e];if(i)console[i](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},En=class{constructor(e){this.name=e,this._logLevel=X_,this._logHandler=ew,this._userLogHandler=null,J_.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in ye))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?Y_[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,ye.DEBUG,...e),this._logHandler(this,ye.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,ye.VERBOSE,...e),this._logHandler(this,ye.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,ye.INFO,...e),this._logHandler(this,ye.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,ye.WARN,...e),this._logHandler(this,ye.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,ye.ERROR,...e),this._logHandler(this,ye.ERROR,...e)}};var tw=(n,e)=>e.some(t=>n instanceof t),xf,Of;function nw(){return xf||(xf=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function rw(){return Of||(Of=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var Vf=new WeakMap,Sc=new WeakMap,Mf=new WeakMap,Ac=new WeakMap,Pc=new WeakMap;function iw(n){let e=new Promise((t,r)=>{let i=()=>{n.removeEventListener("success",s),n.removeEventListener("error",a)},s=()=>{t(qt(n.result)),i()},a=()=>{r(n.error),i()};n.addEventListener("success",s),n.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&Vf.set(t,n)}).catch(()=>{}),Pc.set(e,n),e}function sw(n){if(Sc.has(n))return;let e=new Promise((t,r)=>{let i=()=>{n.removeEventListener("complete",s),n.removeEventListener("error",a),n.removeEventListener("abort",a)},s=()=>{t(),i()},a=()=>{r(n.error||new DOMException("AbortError","AbortError")),i()};n.addEventListener("complete",s),n.addEventListener("error",a),n.addEventListener("abort",a)});Sc.set(n,e)}var Rc={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return Sc.get(n);if(e==="objectStoreNames")return n.objectStoreNames||Mf.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return qt(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function Lf(n){Rc=n(Rc)}function ow(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let r=n.call(so(this),e,...t);return Mf.set(r,e.sort?e.sort():[e]),qt(r)}:rw().includes(n)?function(...e){return n.apply(so(this),e),qt(Vf.get(this))}:function(...e){return qt(n.apply(so(this),e))}}function aw(n){return typeof n=="function"?ow(n):(n instanceof IDBTransaction&&sw(n),tw(n,nw())?new Proxy(n,Rc):n)}function qt(n){if(n instanceof IDBRequest)return iw(n);if(Ac.has(n))return Ac.get(n);let e=aw(n);return e!==n&&(Ac.set(n,e),Pc.set(e,n)),e}var so=n=>Pc.get(n);function Uf(n,e,{blocked:t,upgrade:r,blocking:i,terminated:s}={}){let a=indexedDB.open(n,e),c=qt(a);return r&&a.addEventListener("upgradeneeded",u=>{r(qt(a.result),u.oldVersion,u.newVersion,qt(a.transaction),u)}),t&&a.addEventListener("blocked",u=>t(u.oldVersion,u.newVersion,u)),c.then(u=>{s&&u.addEventListener("close",()=>s()),i&&u.addEventListener("versionchange",h=>i(h.oldVersion,h.newVersion,h))}).catch(()=>{}),c}var cw=["get","getKey","getAll","getAllKeys","count"],uw=["put","add","delete","clear"],kc=new Map;function Ff(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(kc.get(e))return kc.get(e);let t=e.replace(/FromIndex$/,""),r=e!==t,i=uw.includes(t);if(!(t in(r?IDBIndex:IDBObjectStore).prototype)||!(i||cw.includes(t)))return;let s=async function(a,...c){let u=this.transaction(a,i?"readwrite":"readonly"),h=u.store;return r&&(h=h.index(c.shift())),(await Promise.all([h[t](...c),i&&u.done]))[0]};return kc.set(e,s),s}Lf(n=>({...n,get:(e,t,r)=>Ff(e,t)||n.get(e,t,r),has:(e,t)=>!!Ff(e,t)||n.has(e,t)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Nc=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(lw(t)){let r=t.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(t=>t).join(" ")}};function lw(n){return n.getComponent()?.type==="VERSION"}var Dc="@firebase/app",Bf="0.14.6";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xt=new En("@firebase/app"),hw="@firebase/app-compat",dw="@firebase/analytics-compat",fw="@firebase/analytics",pw="@firebase/app-check-compat",mw="@firebase/app-check",gw="@firebase/auth",yw="@firebase/auth-compat",_w="@firebase/database",ww="@firebase/data-connect",Iw="@firebase/database-compat",vw="@firebase/functions",Ew="@firebase/functions-compat",Tw="@firebase/installations",bw="@firebase/installations-compat",Aw="@firebase/messaging",Sw="@firebase/messaging-compat",Rw="@firebase/performance",Pw="@firebase/performance-compat",kw="@firebase/remote-config",Cw="@firebase/remote-config-compat",Nw="@firebase/storage",Dw="@firebase/storage-compat",xw="@firebase/firestore",Ow="@firebase/ai",Vw="@firebase/firestore-compat",Mw="firebase",Lw="12.6.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xc="[DEFAULT]",Fw={[Dc]:"fire-core",[hw]:"fire-core-compat",[fw]:"fire-analytics",[dw]:"fire-analytics-compat",[mw]:"fire-app-check",[pw]:"fire-app-check-compat",[gw]:"fire-auth",[yw]:"fire-auth-compat",[_w]:"fire-rtdb",[ww]:"fire-data-connect",[Iw]:"fire-rtdb-compat",[vw]:"fire-fn",[Ew]:"fire-fn-compat",[Tw]:"fire-iid",[bw]:"fire-iid-compat",[Aw]:"fire-fcm",[Sw]:"fire-fcm-compat",[Rw]:"fire-perf",[Pw]:"fire-perf-compat",[kw]:"fire-rc",[Cw]:"fire-rc-compat",[Nw]:"fire-gcs",[Dw]:"fire-gcs-compat",[xw]:"fire-fst",[Vw]:"fire-fst-compat",[Ow]:"fire-vertex","fire-js":"fire-js",[Mw]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var oo=new Map,Uw=new Map,Oc=new Map;function qf(n,e){try{n.container.addComponent(e)}catch(t){Xt.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function bn(n){let e=n.name;if(Oc.has(e))return Xt.debug(`There were multiple attempts to register component ${e}.`),!1;Oc.set(e,n);for(let t of oo.values())qf(t,n);for(let t of Uw.values())qf(t,n);return!0}function ao(n,e){let t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function St(n){return n==null?!1:n.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Bw={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Tn=new Jt("app","Firebase",Bw);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vc=class{constructor(e,t,r){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new At("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Tn.create("app-deleted",{appName:this._name})}};/**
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
 */var Dr=Lw;function Fc(n,e={}){let t=n;typeof e!="object"&&(e={name:e});let r={name:xc,automaticDataCollectionEnabled:!0,...e},i=r.name;if(typeof i!="string"||!i)throw Tn.create("bad-app-name",{appName:String(i)});if(t||(t=Ic()),!t)throw Tn.create("no-options");let s=oo.get(i);if(s){if(Yt(t,s.options)&&Yt(r,s.config))return s;throw Tn.create("duplicate-app",{appName:i})}let a=new io(i);for(let u of Oc.values())a.addComponent(u);let c=new Vc(t,r,a);return oo.set(i,c),c}function Uc(n=xc){let e=oo.get(n);if(!e&&n===xc&&Ic())return Fc();if(!e)throw Tn.create("no-app",{appName:n});return e}function Ot(n,e,t){let r=Fw[n]??n;t&&(r+=`-${t}`);let i=r.match(/\s|\//),s=e.match(/\s|\//);if(i||s){let a=[`Unable to register library "${r}" with version "${e}":`];i&&a.push(`library name "${r}" contains illegal characters (whitespace or "/")`),i&&s&&a.push("and"),s&&a.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Xt.warn(a.join(" "));return}bn(new At(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}/**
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
 */var qw="firebase-heartbeat-database",jw=1,Fi="firebase-heartbeat-store",Cc=null;function $f(){return Cc||(Cc=Uf(qw,jw,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(Fi)}catch(t){console.warn(t)}}}}).catch(n=>{throw Tn.create("idb-open",{originalErrorMessage:n.message})})),Cc}async function zw(n){try{let t=(await $f()).transaction(Fi),r=await t.objectStore(Fi).get(Kf(n));return await t.done,r}catch(e){if(e instanceof pt)Xt.warn(e.message);else{let t=Tn.create("idb-get",{originalErrorMessage:e?.message});Xt.warn(t.message)}}}async function jf(n,e){try{let r=(await $f()).transaction(Fi,"readwrite");await r.objectStore(Fi).put(e,Kf(n)),await r.done}catch(t){if(t instanceof pt)Xt.warn(t.message);else{let r=Tn.create("idb-set",{originalErrorMessage:t?.message});Xt.warn(r.message)}}}function Kf(n){return`${n.name}!${n.options.appId}`}/**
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
 */var Gw=1024,$w=30,Mc=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new Lc(t),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){try{let t=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),r=zf();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===r||this._heartbeatsCache.heartbeats.some(i=>i.date===r))return;if(this._heartbeatsCache.heartbeats.push({date:r,agent:t}),this._heartbeatsCache.heartbeats.length>$w){let i=Ww(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(i,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){Xt.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";let e=zf(),{heartbeatsToSend:t,unsentEntries:r}=Kw(this._heartbeatsCache.heartbeats),i=Li(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,r.length>0?(this._heartbeatsCache.heartbeats=r,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(e){return Xt.warn(e),""}}};function zf(){return new Date().toISOString().substring(0,10)}function Kw(n,e=Gw){let t=[],r=n.slice();for(let i of n){let s=t.find(a=>a.agent===i.agent);if(s){if(s.dates.push(i.date),Gf(t)>e){s.dates.pop();break}}else if(t.push({agent:i.agent,dates:[i.date]}),Gf(t)>e){t.pop();break}r=r.slice(1)}return{heartbeatsToSend:t,unsentEntries:r}}var Lc=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Tc()?Nf().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await zw(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){let r=await this.read();return jf(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){let r=await this.read();return jf(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}};function Gf(n){return Li(JSON.stringify({version:2,heartbeats:n})).length}function Ww(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let r=1;r<n.length;r++)n[r].date<t&&(t=n[r].date,e=r);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Hw(n){bn(new At("platform-logger",e=>new Nc(e),"PRIVATE")),bn(new At("heartbeat",e=>new Mc(e),"PRIVATE")),Ot(Dc,Bf,n),Ot(Dc,Bf,"esm2020"),Ot("fire-js","")}Hw("");var Qw="firebase",Jw="12.6.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Ot(Qw,Jw,"app");var co;async function Yw(n){if(co)return co;let e=await fetch(new URL("../daily/index.html",location.href),{referrerPolicy:"no-referrer"}),t=(await e.text()).match(/<script id="word-data"[^>]*>([^<]+)<\/script>/)?.[1];if(!e.ok||!t)throw Error("\uB370\uC77C\uB9AC \uAD50\uC7AC\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694.");return co=await Bc(t,n),co}async function Bc(n,e){let t=a=>Uint8Array.from(atob(a),c=>c.charCodeAt(0)),r=await crypto.subtle.importKey("raw",t(e.replace(/-/g,"+").replace(/_/g,"/")),"AES-GCM",!1,["decrypt"]),i=t(n),s=await crypto.subtle.decrypt({name:"AES-GCM",iv:i.slice(0,12)},r,i.slice(12));return JSON.parse(new TextDecoder().decode(s))}function Xw(n,e,t){let r=e?.classes[0].subjects.find(h=>h.bookName===n.book&&h.unit===(n.baseUnit||n.unit)),i=e?.editions?.find(h=>h.name===n.book&&(h.editionId||h.updatedAt||h.fileName)===r?.edition),s=t[r?.bookKey||n.book],a=i?.db||(!r||s?.source===r.edition)&&s?.db,c={words:n.words,count:n.words.length};if(!a)return c;let u=[];for(let[h,g]of n.ranges||[[n.start,n.end]]){if(!Number.isInteger(h)||!Number.isInteger(g)||h<1||g<h||g-h>1e3)return c;for(let y=h;y<=g;y++){if(!Array.isArray(a[y]))return c;u.push(...a[y])}}return n.words.every(([h,g])=>u.some(y=>y[0]===h&&y[1]===g))?{...c,words:u}:c}async function qc(n,e,t){if(!n.length)return[];let r=await Yw(t);return n.map(i=>Xw(i,e,r))}function Ui(n){let e=Array.from(n);for(let t=e.length-1;t>0;t--){let r=Math.floor(Math.random()*(t+1));[e[t],e[r]]=[e[r],e[t]]}return e}var Bi=n=>n.trim().toLowerCase();function Wf(n){let e=new Map;for(let{words:t}of n)for(let[r,i]of t){let s=Bi(r);e.has(s)||e.set(s,new Set),e.get(s).add(i)}return e}function xr(n,e=[]){let t=Wf(n),r=[];for(let{words:s,count:a}of n){let c=new Set(s.map(y=>y[1])),u=new Map(Ui(s).map(y=>[Bi(y[0]),y])),h=Ui(u.values()),g=h.slice(0,a);if(h.length>a&&g.every(([y])=>e.some(b=>b.word===y))){let y=h.slice(a).find(([b])=>!e.some(A=>A.word===b));y&&(g[0]=y)}for(let[y,b]of g){let A=Ui(c).filter(S=>!t.get(Bi(y)).has(S));if(!A.length)throw Error("\uAC1D\uAD00\uC2DD \uBCF4\uAE30\uB97C \uB9CC\uB4E4 \uC218 \uC788\uB3C4\uB85D \uB2E4\uB978 \uB73B\uC774 \uC788\uB294 \uBC94\uC704\uB97C \uC120\uD0DD\uD558\uC138\uC694.");r.push({word:y,choices:Ui([b,...A.slice(0,3)])})}}let i=Ui(r);return i.length>1&&i.every((s,a)=>s.word===e[a]?.word)&&i.push(i.shift()),i}function Hf(n,e,{groups:t,key:r}={}){let i=t&&Wf(t),s=[];return n.forEach((a,c)=>{let u=Number.isInteger(e[c])?a.choices[e[c]]??null:null,h=i?a.choices.find(y=>i.get(Bi(a.word))?.has(y))??null:a.choices[r?.[c]]??null;(i?u!==null&&!!i.get(Bi(a.word))?.has(u):Number.isInteger(e[c])&&e[c]===r?.[c])||s.push({word:a.word,chosen:u,answer:h})}),s}/**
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
 */function up(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var lp=up,hp=new Jt("auth","Firebase",up());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fo=new En("@firebase/auth");function Zw(n,...e){fo.logLevel<=ye.WARN&&fo.warn(`Auth (${Dr}): ${n}`,...e)}function lo(n,...e){fo.logLevel<=ye.ERROR&&fo.error(`Auth (${Dr}): ${n}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Zt(n,...e){throw du(n,...e)}function Or(n,...e){return du(n,...e)}function dp(n,e,t){let r={...lp(),[e]:t};return new Jt("auth","Firebase",r).create(e,{appName:n.name})}function Zn(n){return dp(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function du(n,...e){if(typeof n!="string"){let t=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=n.name),n._errorFactory.create(t,...r)}return hp.create(n,...e)}function ce(n,e,...t){if(!n)throw du(e,...t)}function jt(n){let e="INTERNAL ASSERTION FAILED: "+n;throw lo(e),new Error(e)}function er(n,e){n||jt(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function eI(){return Qf()==="http:"||Qf()==="https:"}function Qf(){return typeof self<"u"&&self.location?.protocol||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function tI(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(eI()||Rf()||"connection"in navigator)?navigator.onLine:!0}function nI(){if(typeof navigator>"u")return null;let n=navigator;return n.languages&&n.languages[0]||n.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var tr=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,er(t>e,"Short delay should be less than long delay!"),this.isMobile=Af()||Pf()}get(){return tI()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function rI(n,e){er(n.emulator,"Emulator should always be set here");let{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var po=class{static initialize(e,t,r){this.fetchImpl=e,t&&(this.headersImpl=t),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;jt("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;jt("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;jt("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var iI={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var sI=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],oI=new tr(3e4,6e4);function Xe(n,e){return n.tenantId&&!e.tenantId?{...e,tenantId:n.tenantId}:e}async function ct(n,e,t,r,i={}){return fp(n,i,async()=>{let s={},a={};r&&(e==="GET"?a=r:s={body:JSON.stringify(r)});let c=ro({key:n.config.apiKey,...a}).slice(1),u=await n._getAdditionalHeaders();u["Content-Type"]="application/json",n.languageCode&&(u["X-Firebase-Locale"]=n.languageCode);let h={method:e,headers:u,...s};return Sf()||(h.referrerPolicy="no-referrer"),n.emulatorConfig&&Jn(n.emulatorConfig.host)&&(h.credentials="include"),po.fetch()(await pp(n,n.config.apiHost,t,c),h)})}async function fp(n,e,t){n._canInitEmulator=!1;let r={...iI,...e};try{let i=new Wc(n),s=await Promise.race([t(),i.promise]);i.clearNetworkTimeout();let a=await s.json();if("needConfirmation"in a)throw ji(n,"account-exists-with-different-credential",a);if(s.ok&&!("errorMessage"in a))return a;{let c=s.ok?a.errorMessage:a.error.message,[u,h]=c.split(" : ");if(u==="FEDERATED_USER_ID_ALREADY_LINKED")throw ji(n,"credential-already-in-use",a);if(u==="EMAIL_EXISTS")throw ji(n,"email-already-in-use",a);if(u==="USER_DISABLED")throw ji(n,"user-disabled",a);let g=r[u]||u.toLowerCase().replace(/[_\s]+/g,"-");if(h)throw dp(n,g,h);Zt(n,g)}}catch(i){if(i instanceof pt)throw i;Zt(n,"network-request-failed",{message:String(i)})}}async function or(n,e,t,r,i={}){let s=await ct(n,e,t,r,i);return"mfaPendingCredential"in s&&Zt(n,"multi-factor-auth-required",{_serverResponse:s}),s}async function pp(n,e,t,r){let i=`${e}${t}?${r}`,s=n,a=s.config.emulator?rI(n.config,i):`${n.config.apiScheme}://${i}`;return sI.includes(t)&&(await s._persistenceManagerAvailable,s._getPersistenceType()==="COOKIE")?s._getPersistence()._getFinalTarget(a).toString():a}function aI(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var Wc=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,r)=>{this.timer=setTimeout(()=>r(Or(this.auth,"network-request-failed")),oI.get())})}};function ji(n,e,t){let r={appName:n.name};t.email&&(r.email=t.email),t.phoneNumber&&(r.phoneNumber=t.phoneNumber);let i=Or(n,e,r);return i.customData._tokenResponse=t,i}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Jf(n){return n!==void 0&&n.enterprise!==void 0}var mo=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return aI(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function mp(n,e){return ct(n,"GET","/v2/recaptchaConfig",Xe(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function cI(n,e){return ct(n,"POST","/v1/accounts:delete",e)}async function go(n,e){return ct(n,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function zi(n){if(n)try{let e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function gp(n,e=!1){let t=ze(n),r=await t.getIdToken(e),i=fu(r);ce(i&&i.exp&&i.auth_time&&i.iat,t.auth,"internal-error");let s=typeof i.firebase=="object"?i.firebase:void 0,a=s?.sign_in_provider;return{claims:i,token:r,authTime:zi(jc(i.auth_time)),issuedAtTime:zi(jc(i.iat)),expirationTime:zi(jc(i.exp)),signInProvider:a||null,signInSecondFactor:s?.sign_in_second_factor||null}}function jc(n){return Number(n)*1e3}function fu(n){let[e,t,r]=n.split(".");if(e===void 0||t===void 0||r===void 0)return lo("JWT malformed, contained fewer than 3 sections"),null;try{let i=to(t);return i?JSON.parse(i):(lo("Failed to decode base64 JWT payload"),null)}catch(i){return lo("Caught error parsing JWT payload as JSON",i?.toString()),null}}function Yf(n){let e=fu(n);return ce(e,"internal-error"),ce(typeof e.exp<"u","internal-error"),ce(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Wi(n,e,t=!1){if(t)return e;try{return await e}catch(r){throw r instanceof pt&&uI(r)&&n.auth.currentUser===n&&await n.auth.signOut(),r}}function uI({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Hc=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){if(e){let t=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),t}else{this.errorBackoff=3e4;let r=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,r)}}schedule(e=!1){if(!this.isRunning)return;let t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){e?.code==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Hi=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=zi(this.lastLoginAt),this.creationTime=zi(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function yo(n){let e=n.auth,t=await n.getIdToken(),r=await Wi(n,go(e,{idToken:t}));ce(r?.users.length,e,"internal-error");let i=r.users[0];n._notifyReloadListener(i);let s=i.providerUserInfo?.length?_p(i.providerUserInfo):[],a=lI(n.providerData,s),c=n.isAnonymous,u=!(n.email&&i.passwordHash)&&!a?.length,h=c?u:!1,g={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:a,metadata:new Hi(i.createdAt,i.lastLoginAt),isAnonymous:h};Object.assign(n,g)}async function yp(n){let e=ze(n);await yo(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function lI(n,e){return[...n.filter(r=>!e.some(i=>i.providerId===r.providerId)),...e]}function _p(n){return n.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function hI(n,e){let t=await fp(n,{},async()=>{let r=ro({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:s}=n.config,a=await pp(n,i,"/v1/token",`key=${s}`),c=await n._getAdditionalHeaders();c["Content-Type"]="application/x-www-form-urlencoded";let u={method:"POST",headers:c,body:r};return n.emulatorConfig&&Jn(n.emulatorConfig.host)&&(u.credentials="include"),po.fetch()(a,u)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function dI(n,e){return ct(n,"POST","/v2/accounts:revokeToken",Xe(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Gi=class n{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){ce(e.idToken,"internal-error"),ce(typeof e.idToken<"u","internal-error"),ce(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Yf(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){ce(e.length!==0,"internal-error");let t=Yf(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(ce(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:r,refreshToken:i,expiresIn:s}=await hI(e,t);this.updateTokensAndExpiration(r,i,Number(s))}updateTokensAndExpiration(e,t,r){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,t){let{refreshToken:r,accessToken:i,expirationTime:s}=t,a=new n;return r&&(ce(typeof r=="string","internal-error",{appName:e}),a.refreshToken=r),i&&(ce(typeof i=="string","internal-error",{appName:e}),a.accessToken=i),s&&(ce(typeof s=="number","internal-error",{appName:e}),a.expirationTime=s),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new n,this.toJSON())}_performRefresh(){return jt("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function An(n,e){ce(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}var Sn=class n{constructor({uid:e,auth:t,stsTokenManager:r,...i}){this.providerId="firebase",this.proactiveRefresh=new Hc(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new Hi(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){let t=await Wi(this,this.stsTokenManager.getToken(this.auth,e));return ce(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return gp(this,e)}reload(){return yp(this)}_assign(e){this!==e&&(ce(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){let t=new n({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){ce(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),t&&await yo(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(St(this.auth.app))return Promise.reject(Zn(this.auth));let e=await this.getIdToken();return await Wi(this,cI(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){let r=t.displayName??void 0,i=t.email??void 0,s=t.phoneNumber??void 0,a=t.photoURL??void 0,c=t.tenantId??void 0,u=t._redirectEventId??void 0,h=t.createdAt??void 0,g=t.lastLoginAt??void 0,{uid:y,emailVerified:b,isAnonymous:A,providerData:S,stsTokenManager:R}=t;ce(y&&R,e,"internal-error");let k=Gi.fromJSON(this.name,R);ce(typeof y=="string",e,"internal-error"),An(r,e.name),An(i,e.name),ce(typeof b=="boolean",e,"internal-error"),ce(typeof A=="boolean",e,"internal-error"),An(s,e.name),An(a,e.name),An(c,e.name),An(u,e.name),An(h,e.name),An(g,e.name);let L=new n({uid:y,auth:e,email:i,emailVerified:b,displayName:r,isAnonymous:A,photoURL:a,phoneNumber:s,tenantId:c,stsTokenManager:k,createdAt:h,lastLoginAt:g});return S&&Array.isArray(S)&&(L.providerData=S.map(P=>({...P}))),u&&(L._redirectEventId=u),L}static async _fromIdTokenResponse(e,t,r=!1){let i=new Gi;i.updateFromServerResponse(t);let s=new n({uid:t.localId,auth:e,stsTokenManager:i,isAnonymous:r});return await yo(s),s}static async _fromGetAccountInfoResponse(e,t,r){let i=t.users[0];ce(i.localId!==void 0,"internal-error");let s=i.providerUserInfo!==void 0?_p(i.providerUserInfo):[],a=!(i.email&&i.passwordHash)&&!s?.length,c=new Gi;c.updateFromIdToken(r);let u=new n({uid:i.localId,auth:e,stsTokenManager:c,isAnonymous:a}),h={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:s,metadata:new Hi(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!s?.length};return Object.assign(u,h),u}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xf=new Map;function Xn(n){er(n instanceof Function,"Expected a class definition");let e=Xf.get(n);return e?(er(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,Xf.set(n,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _o=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};_o.type="NONE";var Qc=_o;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function zc(n,e,t){return`firebase:${n}:${e}:${t}`}var wo=class n{constructor(e,t,r){this.persistence=e,this.auth=t,this.userKey=r;let{config:i,name:s}=this.auth;this.fullUserKey=zc(this.userKey,i.apiKey,s),this.fullPersistenceKey=zc("persistence",i.apiKey,s),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await go(this.auth,{idToken:e}).catch(()=>{});return t?Sn._fromGetAccountInfoResponse(this.auth,t,e):null}return Sn._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,r="authUser"){if(!t.length)return new n(Xn(Qc),e,r);let i=(await Promise.all(t.map(async h=>{if(await h._isAvailable())return h}))).filter(h=>h),s=i[0]||Xn(Qc),a=zc(r,e.config.apiKey,e.name),c=null;for(let h of t)try{let g=await h._get(a);if(g){let y;if(typeof g=="string"){let b=await go(e,{idToken:g}).catch(()=>{});if(!b)break;y=await Sn._fromGetAccountInfoResponse(e,b,g)}else y=Sn._fromJSON(e,g);h!==s&&(c=y),s=h;break}}catch{}let u=i.filter(h=>h._shouldAllowMigration);return!s._shouldAllowMigration||!u.length?new n(s,e,r):(s=u[0],c&&await s._set(a,c.toJSON()),await Promise.all(t.map(async h=>{if(h!==s)try{await h._remove(a)}catch{}})),new n(s,e,r))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Zf(n){let e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(wp(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(fI(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(vp(e))return"Blackberry";if(Ep(e))return"Webos";if(pI(e))return"Safari";if((e.includes("chrome/")||mI(e))&&!e.includes("edge/"))return"Chrome";if(Ip(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=n.match(t);if(r?.length===2)return r[1]}return"Other"}function fI(n=rt()){return/firefox\//i.test(n)}function pI(n=rt()){let e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function mI(n=rt()){return/crios\//i.test(n)}function wp(n=rt()){return/iemobile/i.test(n)}function Ip(n=rt()){return/android/i.test(n)}function vp(n=rt()){return/blackberry/i.test(n)}function Ep(n=rt()){return/webos/i.test(n)}function gI(n=rt()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function yI(){return kf()&&document.documentMode===10}function _I(n=rt()){return gI(n)||Ip(n)||Ep(n)||vp(n)||/windows phone/i.test(n)||wp(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Tp(n,e=[]){let t;switch(n){case"Browser":t=Zf(rt());break;case"Worker":t=`${Zf(rt())}-${n}`;break;default:t=n}let r=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Dr}/${r}`}/**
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
 */var Jc=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let r=s=>new Promise((a,c)=>{try{let u=e(s);a(u)}catch(u){c(u)}});r.onAbort=t,this.queue.push(r);let i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let r of this.queue)await r(e),r.onAbort&&t.push(r.onAbort)}catch(r){t.reverse();for(let i of t)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r?.message})}}};/**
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
 */async function wI(n,e={}){return ct(n,"GET","/v2/passwordPolicy",Xe(n,e))}/**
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
 */var II=6,Yc=class{constructor(e){let t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??II,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join("")??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){let t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){let r=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;r&&(t.meetsMinPasswordLength=e.length>=r),i&&(t.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let r;for(let i=0;i<e.length;i++)r=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(t,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,t,r,i,s){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=s))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xc=class{constructor(e,t,r,i){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=r,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Io(this),this.idTokenSubscription=new Io(this),this.beforeStateQueue=new Jc(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=hp,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise(s=>this._resolvePersistenceManagerAvailable=s)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=Xn(t)),this._initializationPromise=this.queue(async()=>{if(!this._deleted&&(this.persistenceManager=await wo.create(this,e),this._resolvePersistenceManagerAvailable?.(),!this._deleted)){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=this.currentUser?.uid||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{let t=await go(this,{idToken:e}),r=await Sn._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(r)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if(St(this.app)){let s=this.app.settings.authIdToken;return s?new Promise(a=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(s).then(a,a))}):this.directlySetCurrentUser(null)}let t=await this.assertedPersistence.getCurrentUser(),r=t,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let s=this.redirectUser?._redirectEventId,a=r?._redirectEventId,c=await this.tryRedirectSignIn(e);(!s||s===a)&&c?.user&&(r=c.user,i=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(r)}catch(s){r=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(s))}return r?this.reloadAndSetCurrentUserOrClear(r):this.directlySetCurrentUser(null)}return ce(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r):this.reloadAndSetCurrentUserOrClear(r)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await yo(e)}catch(t){if(t?.code!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=nI()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(St(this.app))return Promise.reject(Zn(this));let t=e?ze(e):null;return t&&ce(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&ce(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return St(this.app)?Promise.reject(Zn(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return St(this.app)?Promise.reject(Zn(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Xn(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await wI(this),t=new Yc(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new Jt("auth","Firebase",e())}onAuthStateChanged(e,t,r){return this.registerStateListener(this.authStateSubscription,e,t,r)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,r){return this.registerStateListener(this.idTokenSubscription,e,t,r)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let r=this.onAuthStateChanged(()=>{r(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(r.tenantId=this.tenantId),await dI(this,r)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,t){let r=await this.getOrInitRedirectPersistenceManager(t);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&Xn(e)||this._popupRedirectResolver;ce(t,this,"argument-error"),this.redirectPersistenceManager=await wo.create(this,[Xn(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);let e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,r,i){if(this._deleted)return()=>{};let s=typeof t=="function"?t:t.next.bind(t),a=!1,c=this._isInitialized?Promise.resolve():this._initializationPromise;if(ce(c,this,"internal-error"),c.then(()=>{a||s(this.currentUser)}),typeof t=="function"){let u=e.addObserver(t,r,i);return()=>{a=!0,u()}}else{let u=e.addObserver(t);return()=>{a=!0,u()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return ce(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=Tp(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){let e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);let t=await this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader();t&&(e["X-Firebase-Client"]=t);let r=await this._getAppCheckToken();return r&&(e["X-Firebase-AppCheck"]=r),e}async _getAppCheckToken(){if(St(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let e=await this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken();return e?.error&&Zw(`Error while retrieving App Check token: ${e.error}`),e?.token}};function Lr(n){return ze(n)}var Io=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=Df(t=>this.observer=t)}get next(){return ce(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var pu={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function vI(n){pu=n}function EI(n){return pu.loadJS(n)}function TI(){return pu.recaptchaEnterpriseScript}function bI(n){return`__${n}${Math.floor(Math.random()*1e6)}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zc=class{constructor(){this.enterprise=new eu}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},eu=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};var AI="recaptcha-enterprise",$i="NO_RECAPTCHA",vo=class{constructor(e){this.type=AI,this.auth=Lr(e)}async verify(e="verify",t=!1){async function r(s){if(!t){if(s.tenantId==null&&s._agentRecaptchaConfig!=null)return s._agentRecaptchaConfig.siteKey;if(s.tenantId!=null&&s._tenantRecaptchaConfigs[s.tenantId]!==void 0)return s._tenantRecaptchaConfigs[s.tenantId].siteKey}return new Promise(async(a,c)=>{mp(s,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(u=>{if(u.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{let h=new mo(u);return s.tenantId==null?s._agentRecaptchaConfig=h:s._tenantRecaptchaConfigs[s.tenantId]=h,a(h.siteKey)}}).catch(u=>{c(u)})})}function i(s,a,c){let u=window.grecaptcha;Jf(u)?u.enterprise.ready(()=>{u.enterprise.execute(s,{action:e}).then(h=>{a(h)}).catch(()=>{a($i)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new Zc().execute("siteKey",{action:"verify"}):new Promise((s,a)=>{r(this.auth).then(c=>{if(!t&&Jf(window.grecaptcha))i(c,s,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let u=TI();u.length!==0&&(u+=c),EI(u).then(()=>{i(c,s,a)}).catch(h=>{a(h)})}}).catch(c=>{a(c)})})}};async function qi(n,e,t,r=!1,i=!1){let s=new vo(n),a;if(i)a=$i;else try{a=await s.verify(t)}catch{a=await s.verify(t,!0)}let c={...e};if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in c){let u=c.phoneEnrollmentInfo.phoneNumber,h=c.phoneEnrollmentInfo.recaptchaToken;Object.assign(c,{phoneEnrollmentInfo:{phoneNumber:u,recaptchaToken:h,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in c){let u=c.phoneSignInInfo.recaptchaToken;Object.assign(c,{phoneSignInInfo:{recaptchaToken:u,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return c}return r?Object.assign(c,{captchaResp:a}):Object.assign(c,{captchaResponse:a}),Object.assign(c,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(c,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),c}async function Ki(n,e,t,r,i){if(i==="EMAIL_PASSWORD_PROVIDER")if(n._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let s=await qi(n,e,t,t==="getOobCode");return r(n,s)}else return r(n,e).catch(async s=>{if(s.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let a=await qi(n,e,t,t==="getOobCode");return r(n,a)}else return Promise.reject(s)});else if(i==="PHONE_PROVIDER")if(n._getRecaptchaConfig()?.isProviderEnabled("PHONE_PROVIDER")){let s=await qi(n,e,t);return r(n,s).catch(async a=>{if(n._getRecaptchaConfig()?.getProviderEnforcementState("PHONE_PROVIDER")==="AUDIT"&&(a.code==="auth/missing-recaptcha-token"||a.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let c=await qi(n,e,t,!1,!0);return r(n,c)}return Promise.reject(a)})}else{let s=await qi(n,e,t,!1,!0);return r(n,s)}else return Promise.reject(i+" provider is not supported.")}async function SI(n){let e=Lr(n),t=await mp(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),r=new mo(t);e.tenantId==null?e._agentRecaptchaConfig=r:e._tenantRecaptchaConfigs[e.tenantId]=r,r.isAnyProviderEnabled()&&new vo(e).verify()}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function mu(n,e){let t=ao(n,"auth");if(t.isInitialized()){let i=t.getImmediate(),s=t.getOptions();if(Yt(s,e??{}))return i;Zt(i,"already-initialized")}return t.initialize({options:e})}function RI(n,e){let t=e?.persistence||[],r=(Array.isArray(t)?t:[t]).map(Xn);e?.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(r,e?.popupRedirectResolver)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var nr=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return jt("not implemented")}_getIdTokenResponse(e){return jt("not implemented")}_linkToIdToken(e,t){return jt("not implemented")}_getReauthenticationResolver(e){return jt("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function PI(n,e){return ct(n,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function kI(n,e){return or(n,"POST","/v1/accounts:signInWithPassword",Xe(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function CI(n,e){return or(n,"POST","/v1/accounts:signInWithEmailLink",Xe(n,e))}async function NI(n,e){return or(n,"POST","/v1/accounts:signInWithEmailLink",Xe(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qi=class n extends nr{constructor(e,t,r,i=null){super("password",r),this._email=e,this._password=t,this._tenantId=i}static _fromEmailAndPassword(e,t){return new n(e,t,"password")}static _fromEmailAndCode(e,t,r=null){return new n(e,t,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Ki(e,t,"signInWithPassword",kI,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return CI(e,{email:this._email,oobCode:this._password});default:Zt(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let r={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Ki(e,r,"signUpPassword",PI,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return NI(e,{idToken:t,email:this._email,oobCode:this._password});default:Zt(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Vr(n,e){return or(n,"POST","/v1/accounts:signInWithIdp",Xe(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var DI="http://localhost",rr=class n extends nr{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new n(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):Zt("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:i,...s}=t;if(!r||!i)return null;let a=new n(r,i);return a.idToken=s.idToken||void 0,a.accessToken=s.accessToken||void 0,a.secret=s.secret,a.nonce=s.nonce,a.pendingToken=s.pendingToken||null,a}_getIdTokenResponse(e){let t=this.buildRequest();return Vr(e,t)}_linkToIdToken(e,t){let r=this.buildRequest();return r.idToken=t,Vr(e,r)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,Vr(e,t)}buildRequest(){let e={requestUri:DI,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=ro(t)}return e}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ep(n,e){return ct(n,"POST","/v1/accounts:sendVerificationCode",Xe(n,e))}async function xI(n,e){return or(n,"POST","/v1/accounts:signInWithPhoneNumber",Xe(n,e))}async function OI(n,e){let t=await or(n,"POST","/v1/accounts:signInWithPhoneNumber",Xe(n,e));if(t.temporaryProof)throw ji(n,"account-exists-with-different-credential",t);return t}var VI={USER_NOT_FOUND:"user-not-found"};async function MI(n,e){let t={...e,operation:"REAUTH"};return or(n,"POST","/v1/accounts:signInWithPhoneNumber",Xe(n,t),VI)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ji=class n extends nr{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new n({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new n({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return xI(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return OI(e,{idToken:t,...this._makeVerificationRequest()})}_getReauthenticationResolver(e){return MI(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:r,verificationCode:i}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:r,code:i}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:r,phoneNumber:i,temporaryProof:s}=e;return!r&&!t&&!i&&!s?null:new n({verificationId:t,verificationCode:r,phoneNumber:i,temporaryProof:s})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function LI(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function FI(n){let e=Cr(Nr(n)).link,t=e?Cr(Nr(e)).deep_link_id:null,r=Cr(Nr(n)).deep_link_id;return(r?Cr(Nr(r)).link:null)||r||t||e||n}var Eo=class n{constructor(e){let t=Cr(Nr(e)),r=t.apiKey??null,i=t.oobCode??null,s=LI(t.mode??null);ce(r&&i&&s,"argument-error"),this.apiKey=r,this.operation=s,this.code=i,this.continueUrl=t.continueUrl??null,this.languageCode=t.lang??null,this.tenantId=t.tenantId??null}static parseLink(e){let t=FI(e);try{return new n(t)}catch{return null}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ir=class n{constructor(){this.providerId=n.PROVIDER_ID}static credential(e,t){return Qi._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let r=Eo.parseLink(t);return ce(r,"argument-error"),Qi._fromEmailAndCode(e,r.code,r.tenantId)}};ir.PROVIDER_ID="password";ir.EMAIL_PASSWORD_SIGN_IN_METHOD="password";ir.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var tu=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Mr=class extends tu{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yi=class n extends Mr{constructor(){super("facebook.com")}static credential(e){return rr._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};Yi.FACEBOOK_SIGN_IN_METHOD="facebook.com";Yi.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xi=class n extends Mr{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return rr._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:r}=e;if(!t&&!r)return null;try{return n.credential(t,r)}catch{return null}}};Xi.GOOGLE_SIGN_IN_METHOD="google.com";Xi.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zi=class n extends Mr{constructor(){super("github.com")}static credential(e){return rr._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};Zi.GITHUB_SIGN_IN_METHOD="github.com";Zi.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var es=class n extends Mr{constructor(){super("twitter.com")}static credential(e,t){return rr._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:r}=e;if(!t||!r)return null;try{return n.credential(t,r)}catch{return null}}};es.TWITTER_SIGN_IN_METHOD="twitter.com";es.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var ts=class n{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,r,i=!1){let s=await Sn._fromIdTokenResponse(e,r,i),a=tp(r);return new n({user:s,providerId:a,_tokenResponse:r,operationType:t})}static async _forOperation(e,t,r){await e._updateTokensIfNecessary(r,!0);let i=tp(r);return new n({user:e,providerId:i,_tokenResponse:r,operationType:t})}};function tp(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var nu=class n extends pt{constructor(e,t,r,i){super(t.code,t.message),this.operationType=r,this.user=i,Object.setPrototypeOf(this,n.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,t,r,i){return new n(e,t,r,i)}};function bp(n,e,t,r){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(s=>{throw s.code==="auth/multi-factor-auth-required"?nu._fromErrorAndOperation(n,s,e,r):s})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */async function UI(n,e,t=!1){let r=await Wi(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return ts._forOperation(n,"link",r)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function BI(n,e,t=!1){let{auth:r}=n;if(St(r.app))return Promise.reject(Zn(r));let i="reauthenticate";try{let s=await Wi(n,bp(r,i,e,n),t);ce(s.idToken,r,"internal-error");let a=fu(s.idToken);ce(a,r,"internal-error");let{sub:c}=a;return ce(n.uid===c,r,"user-mismatch"),ts._forOperation(n,i,s)}catch(s){throw s?.code==="auth/user-not-found"&&Zt(r,"user-mismatch"),s}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ap(n,e,t=!1){if(St(n.app))return Promise.reject(Zn(n));let r="signIn",i=await bp(n,r,e),s=await ts._fromIdTokenResponse(n,r,i);return t||await n._updateCurrentUser(s.user),s}async function Sp(n,e){return Ap(Lr(n),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */async function qI(n){let e=Lr(n);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}function gu(n,e,t){return St(n.app)?Promise.reject(Zn(n)):Sp(ze(n),ir.credential(e,t)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&qI(n),r})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */function yu(n){return ze(n).signOut()}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */function np(n,e){return ct(n,"POST","/v2/accounts/mfaEnrollment:start",Xe(n,e))}function jI(n,e){return ct(n,"POST","/v2/accounts/mfaEnrollment:finalize",Xe(n,e))}function zI(n,e){return ct(n,"POST","/v2/accounts/mfaEnrollment:start",Xe(n,e))}function GI(n,e){return ct(n,"POST","/v2/accounts/mfaEnrollment:finalize",Xe(n,e))}var To="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bo=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(To,"1"),this.storage.removeItem(To),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $I=1e3,KI=10,ru=class extends bo{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=_I(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let r=this.storage.getItem(t),i=this.localCache[t];r!==i&&e(t,i,r)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,c,u)=>{this.notifyListeners(a,u)});return}let r=e.key;t?this.detachListener():this.stopPolling();let i=()=>{let a=this.storage.getItem(r);!t&&this.localCache[r]===a||this.notifyListeners(r,a)},s=this.storage.getItem(r);yI()&&s!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,KI):i()}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let i of Array.from(r))i(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:r}),!0)})},$I)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};ru.type="LOCAL";/**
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
 */var WI=1e3;function Gc(n){let e=n.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),t=RegExp(`${e}=([^;]+)`);return document.cookie.match(t)?.[1]??null}function $c(n){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${n.split(":")[3]}`}var iu=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:navigator.cookieEnabled??!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=$c(e);return window.cookieStore?(await window.cookieStore.get(t))?.value:Gc(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let r=$c(e);document.cookie=`${r}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let r=$c(e);if(window.cookieStore){let c=(h=>{let g=h.changed.find(b=>b.name===r);g&&t(g.value),h.deleted.find(b=>b.name===r)&&t(null)}),u=()=>window.cookieStore.removeEventListener("change",c);return this.listenerUnsubscribes.set(t,u),window.cookieStore.addEventListener("change",c)}let i=Gc(r),s=setInterval(()=>{let c=Gc(r);c!==i&&(t(c),i=c)},WI),a=()=>clearInterval(s);this.listenerUnsubscribes.set(t,a)}_removeListener(e,t){let r=this.listenerUnsubscribes.get(t);r&&(r(),this.listenerUnsubscribes.delete(t))}};iu.type="COOKIE";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ao=class extends bo{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};Ao.type="SESSION";var _u=Ao;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function HI(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var So=class n{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(i=>i.isListeningto(e));if(t)return t;let r=new n(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:r,eventType:i,data:s}=t.data,a=this.handlersMap[i];if(!a?.size)return;t.ports[0].postMessage({status:"ack",eventId:r,eventType:i});let c=Array.from(a).map(async h=>h(t.origin,s)),u=await HI(c);t.ports[0].postMessage({status:"done",eventId:r,eventType:i,response:u})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};So.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Rp(n="",e=10){let t="";for(let r=0;r<e;r++)t+=Math.floor(Math.random()*10);return n+t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var su=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,r=50){let i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let s,a;return new Promise((c,u)=>{let h=Rp("",20);i.port1.start();let g=setTimeout(()=>{u(new Error("unsupported_event"))},r);a={messageChannel:i,onMessage(y){let b=y;if(b.data.eventId===h)switch(b.data.status){case"ack":clearTimeout(g),s=setTimeout(()=>{u(new Error("timeout"))},3e3);break;case"done":clearTimeout(s),c(b.data.response);break;default:clearTimeout(g),clearTimeout(s),u(new Error("invalid_response"));break}}},this.handlers.add(a),i.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:h,data:t},[i.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function rp(){return window}/**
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
 */function Pp(){return typeof rp().WorkerGlobalScope<"u"&&typeof rp().importScripts=="function"}async function QI(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function JI(){return navigator?.serviceWorker?.controller||null}function YI(){return Pp()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var kp="firebaseLocalStorageDb",XI=1,Ro="firebaseLocalStorage",Cp="fbase_key",sr=class{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}};function xo(n,e){return n.transaction([Ro],e?"readwrite":"readonly").objectStore(Ro)}function ZI(){let n=indexedDB.deleteDatabase(kp);return new sr(n).toPromise()}function ou(){let n=indexedDB.open(kp,XI);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{let r=n.result;try{r.createObjectStore(Ro,{keyPath:Cp})}catch(i){t(i)}}),n.addEventListener("success",async()=>{let r=n.result;r.objectStoreNames.contains(Ro)?e(r):(r.close(),await ZI(),e(await ou()))})})}async function ip(n,e,t){let r=xo(n,!0).put({[Cp]:e,value:t});return new sr(r).toPromise()}async function ev(n,e){let t=xo(n,!1).get(e),r=await new sr(t).toPromise();return r===void 0?null:r.value}function sp(n,e){let t=xo(n,!0).delete(e);return new sr(t).toPromise()}var tv=800,nv=3,au=class{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await ou(),this.db)}async _withRetries(e){let t=0;for(;;)try{let r=await this._openDb();return await e(r)}catch(r){if(t++>nv)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return Pp()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=So._getInstance(YI()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await QI(),!this.activeServiceWorker)return;this.sender=new su(this.activeServiceWorker);let e=await this.sender._send("ping",{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||JI()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;let e=await ou();return await ip(e,To,"1"),await sp(e,To),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(r=>ip(r,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){let t=await this._withRetries(r=>ev(r,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>sp(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){let e=await this._withRetries(i=>{let s=xo(i,!1).getAll();return new sr(s).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];let t=[],r=new Set;if(e.length!==0)for(let{fbase_key:i,value:s}of e)r.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(s)&&(this.notifyListeners(i,s),t.push(i));for(let i of Object.keys(this.localCache))this.localCache[i]&&!r.has(i)&&(this.notifyListeners(i,null),t.push(i));return t}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let i of Array.from(r))i(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),tv)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}};au.type="LOCAL";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function op(n,e){return ct(n,"POST","/v2/accounts/mfaSignIn:start",Xe(n,e))}function rv(n,e){return ct(n,"POST","/v2/accounts/mfaSignIn:finalize",Xe(n,e))}function iv(n,e){return ct(n,"POST","/v2/accounts/mfaSignIn:finalize",Xe(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var L0=bI("rcb"),F0=new tr(3e4,6e4);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ho="recaptcha";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function sv(n,e,t){if(!n._getRecaptchaConfig())try{await SI(n)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let r;if(typeof e=="string"?r={phoneNumber:e}:r=e,"session"in r){let i=r.session;if("phoneNumber"in r){ce(i.type==="enroll",n,"internal-error");let s={idToken:i.credential,phoneEnrollmentInfo:{phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await Ki(n,s,"mfaSmsEnrollment",async(h,g)=>{if(g.phoneEnrollmentInfo.captchaResponse===$i){ce(t?.type===ho,h,"argument-error");let y=await Kc(h,g,t);return np(h,y)}return np(h,g)},"PHONE_PROVIDER").catch(h=>Promise.reject(h))).phoneSessionInfo.sessionInfo}else{ce(i.type==="signin",n,"internal-error");let s=r.multiFactorHint?.uid||r.multiFactorUid;ce(s,n,"missing-multi-factor-info");let a={mfaPendingCredential:i.credential,mfaEnrollmentId:s,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await Ki(n,a,"mfaSmsSignIn",async(g,y)=>{if(y.phoneSignInInfo.captchaResponse===$i){ce(t?.type===ho,g,"argument-error");let b=await Kc(g,y,t);return op(g,b)}return op(g,y)},"PHONE_PROVIDER").catch(g=>Promise.reject(g))).phoneResponseInfo.sessionInfo}}else{let i={phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await Ki(n,i,"sendVerificationCode",async(u,h)=>{if(h.captchaResponse===$i){ce(t?.type===ho,u,"argument-error");let g=await Kc(u,h,t);return ep(u,g)}return ep(u,h)},"PHONE_PROVIDER").catch(u=>Promise.reject(u))).sessionInfo}}finally{t?._reset()}}async function Kc(n,e,t){ce(t.type===ho,n,"argument-error");let r=await t.verify();ce(typeof r=="string",n,"argument-error");let i={...e};if("phoneEnrollmentInfo"in i){let s=i.phoneEnrollmentInfo.phoneNumber,a=i.phoneEnrollmentInfo.captchaResponse,c=i.phoneEnrollmentInfo.clientType,u=i.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(i,{phoneEnrollmentInfo:{phoneNumber:s,recaptchaToken:r,captchaResponse:a,clientType:c,recaptchaVersion:u}}),i}else if("phoneSignInInfo"in i){let s=i.phoneSignInInfo.captchaResponse,a=i.phoneSignInInfo.clientType,c=i.phoneSignInInfo.recaptchaVersion;return Object.assign(i,{phoneSignInInfo:{recaptchaToken:r,captchaResponse:s,clientType:a,recaptchaVersion:c}}),i}else return Object.assign(i,{recaptchaToken:r}),i}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ns=class n{constructor(e){this.providerId=n.PROVIDER_ID,this.auth=Lr(e)}verifyPhoneNumber(e,t){return sv(this.auth,e,ze(t))}static credential(e,t){return Ji._fromVerification(e,t)}static credentialFromResult(e){let t=e;return n.credentialFromTaggedObject(t)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:r}=e;return t&&r?Ji._fromTokenResponse(t,r):null}};ns.PROVIDER_ID="phone";ns.PHONE_SIGN_IN_METHOD="phone";/**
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
 */var rs=class extends nr{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Vr(e,this._buildIdpRequest())}_linkToIdToken(e,t){return Vr(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return Vr(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function ov(n){return Ap(n.auth,new rs(n),n.bypassAuthState)}function av(n){let{auth:e,user:t}=n;return ce(t,e,"internal-error"),BI(t,new rs(n),n.bypassAuthState)}async function cv(n){let{auth:e,user:t}=n;return ce(t,e,"internal-error"),UI(t,new rs(n),n.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var cu=class{constructor(e,t,r,i,s=!1){this.auth=e,this.resolver=r,this.user=i,this.bypassAuthState=s,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){let{urlResponse:t,sessionId:r,postBody:i,tenantId:s,error:a,type:c}=e;if(a){this.reject(a);return}let u={auth:this.auth,requestUri:t,sessionId:r,tenantId:s||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(u))}catch(h){this.reject(h)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return ov;case"linkViaPopup":case"linkViaRedirect":return cv;case"reauthViaPopup":case"reauthViaRedirect":return av;default:Zt(this.auth,"internal-error")}}resolve(e){er(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){er(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var uv=new tr(2e3,1e4);var uu=class n extends cu{constructor(e,t,r,i,s){super(e,t,i,s),this.provider=r,this.authWindow=null,this.pollId=null,n.currentPopupAction&&n.currentPopupAction.cancel(),n.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return ce(e,this.auth,"internal-error"),e}async onExecution(){er(this.filter.length===1,"Popup operations only handle one event");let e=Rp();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(Or(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(Or(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,n.currentPopupAction=null}pollUserCancellation(){let e=()=>{if(this.authWindow?.window?.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Or(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,uv.get())};e()}};uu.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var U0=600*1e3;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var B0=new tr(3e4,6e4);/**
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
 */var q0=new tr(5e3,15e3);/**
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
 */var j0=encodeURIComponent("fac");/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Po=class{constructor(e){this.factorId=e}_process(e,t,r){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,r);case"signin":return this._finalizeSignIn(e,t.credential);default:return jt("unexpected MultiFactorSessionType")}}},lu=class n extends Po{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new n(e)}_finalizeEnroll(e,t,r){return jI(e,{idToken:t,displayName:r,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return rv(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},ko=class{constructor(){}static assertion(e){return lu._fromCredential(e)}};ko.FACTOR_ID="phone";var Co=class{static assertionForEnrollment(e,t){return No._fromSecret(e,t)}static assertionForSignIn(e,t){return No._fromEnrollmentId(e,t)}static async generateSecret(e){let t=e;ce(typeof t.user?.auth<"u","internal-error");let r=await zI(t.user.auth,{idToken:t.credential,totpEnrollmentInfo:{}});return Do._fromStartTotpMfaEnrollmentResponse(r,t.user.auth)}};Co.FACTOR_ID="totp";var No=class n extends Po{constructor(e,t,r){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=r}static _fromSecret(e,t){return new n(t,void 0,e)}static _fromEnrollmentId(e,t){return new n(t,e)}async _finalizeEnroll(e,t,r){return ce(typeof this.secret<"u",e,"argument-error"),GI(e,{idToken:t,displayName:r,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){ce(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let r={verificationCode:this.otp};return iv(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:r})}},Do=class n{constructor(e,t,r,i,s,a,c){this.sessionInfo=a,this.auth=c,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=r,this.codeIntervalSeconds=i,this.enrollmentCompletionDeadline=s}static _fromStartTotpMfaEnrollmentResponse(e,t){return new n(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){let r=!1;return(uo(e)||uo(t))&&(r=!0),r&&(uo(e)&&(e=this.auth.currentUser?.email||"unknownuser"),uo(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function uo(n){return typeof n>"u"||n?.length===0}var ap="@firebase/auth",cp="1.11.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var hu=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(r=>{e(r?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){ce(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function lv(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function hv(n){bn(new At("auth",(e,{options:t})=>{let r=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),s=e.getProvider("app-check-internal"),{apiKey:a,authDomain:c}=r.options;ce(a&&!a.includes(":"),"invalid-api-key",{appName:r.name});let u={apiKey:a,authDomain:c,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Tp(n)},h=new Xc(r,i,s,u);return RI(h,t),h},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider("auth-internal").initialize()})),bn(new At("auth-internal",e=>{let t=Lr(e.getProvider("auth").getImmediate());return(r=>new hu(r))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),Ot(ap,cp,lv(n)),Ot(ap,cp,"esm2020")}/**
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
 */var dv=300,z0=Tf("authIdTokenMaxAge")||dv;function fv(){return document.getElementsByTagName("head")?.[0]??document}vI({loadJS(n){return new Promise((e,t)=>{let r=document.createElement("script");r.setAttribute("src",n),r.onload=e,r.onerror=i=>{let s=Or("internal-error");s.customData=i,t(s)},r.type="text/javascript",r.charset="UTF-8",fv().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});hv("Browser");var Np=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},Dp={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var en,wu;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(m,d){function f(){}f.prototype=d.prototype,m.F=d.prototype,m.prototype=new f,m.prototype.constructor=m,m.D=function(w,_,v){for(var T=Array(arguments.length-2),$=2;$<arguments.length;$++)T[$-2]=arguments[$];return d.prototype[_].apply(w,T)}}function t(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(r,t),r.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(m,d,f){f||(f=0);let w=Array(16);if(typeof d=="string")for(var _=0;_<16;++_)w[_]=d.charCodeAt(f++)|d.charCodeAt(f++)<<8|d.charCodeAt(f++)<<16|d.charCodeAt(f++)<<24;else for(_=0;_<16;++_)w[_]=d[f++]|d[f++]<<8|d[f++]<<16|d[f++]<<24;d=m.g[0],f=m.g[1],_=m.g[2];let v=m.g[3],T;T=d+(v^f&(_^v))+w[0]+3614090360&4294967295,d=f+(T<<7&4294967295|T>>>25),T=v+(_^d&(f^_))+w[1]+3905402710&4294967295,v=d+(T<<12&4294967295|T>>>20),T=_+(f^v&(d^f))+w[2]+606105819&4294967295,_=v+(T<<17&4294967295|T>>>15),T=f+(d^_&(v^d))+w[3]+3250441966&4294967295,f=_+(T<<22&4294967295|T>>>10),T=d+(v^f&(_^v))+w[4]+4118548399&4294967295,d=f+(T<<7&4294967295|T>>>25),T=v+(_^d&(f^_))+w[5]+1200080426&4294967295,v=d+(T<<12&4294967295|T>>>20),T=_+(f^v&(d^f))+w[6]+2821735955&4294967295,_=v+(T<<17&4294967295|T>>>15),T=f+(d^_&(v^d))+w[7]+4249261313&4294967295,f=_+(T<<22&4294967295|T>>>10),T=d+(v^f&(_^v))+w[8]+1770035416&4294967295,d=f+(T<<7&4294967295|T>>>25),T=v+(_^d&(f^_))+w[9]+2336552879&4294967295,v=d+(T<<12&4294967295|T>>>20),T=_+(f^v&(d^f))+w[10]+4294925233&4294967295,_=v+(T<<17&4294967295|T>>>15),T=f+(d^_&(v^d))+w[11]+2304563134&4294967295,f=_+(T<<22&4294967295|T>>>10),T=d+(v^f&(_^v))+w[12]+1804603682&4294967295,d=f+(T<<7&4294967295|T>>>25),T=v+(_^d&(f^_))+w[13]+4254626195&4294967295,v=d+(T<<12&4294967295|T>>>20),T=_+(f^v&(d^f))+w[14]+2792965006&4294967295,_=v+(T<<17&4294967295|T>>>15),T=f+(d^_&(v^d))+w[15]+1236535329&4294967295,f=_+(T<<22&4294967295|T>>>10),T=d+(_^v&(f^_))+w[1]+4129170786&4294967295,d=f+(T<<5&4294967295|T>>>27),T=v+(f^_&(d^f))+w[6]+3225465664&4294967295,v=d+(T<<9&4294967295|T>>>23),T=_+(d^f&(v^d))+w[11]+643717713&4294967295,_=v+(T<<14&4294967295|T>>>18),T=f+(v^d&(_^v))+w[0]+3921069994&4294967295,f=_+(T<<20&4294967295|T>>>12),T=d+(_^v&(f^_))+w[5]+3593408605&4294967295,d=f+(T<<5&4294967295|T>>>27),T=v+(f^_&(d^f))+w[10]+38016083&4294967295,v=d+(T<<9&4294967295|T>>>23),T=_+(d^f&(v^d))+w[15]+3634488961&4294967295,_=v+(T<<14&4294967295|T>>>18),T=f+(v^d&(_^v))+w[4]+3889429448&4294967295,f=_+(T<<20&4294967295|T>>>12),T=d+(_^v&(f^_))+w[9]+568446438&4294967295,d=f+(T<<5&4294967295|T>>>27),T=v+(f^_&(d^f))+w[14]+3275163606&4294967295,v=d+(T<<9&4294967295|T>>>23),T=_+(d^f&(v^d))+w[3]+4107603335&4294967295,_=v+(T<<14&4294967295|T>>>18),T=f+(v^d&(_^v))+w[8]+1163531501&4294967295,f=_+(T<<20&4294967295|T>>>12),T=d+(_^v&(f^_))+w[13]+2850285829&4294967295,d=f+(T<<5&4294967295|T>>>27),T=v+(f^_&(d^f))+w[2]+4243563512&4294967295,v=d+(T<<9&4294967295|T>>>23),T=_+(d^f&(v^d))+w[7]+1735328473&4294967295,_=v+(T<<14&4294967295|T>>>18),T=f+(v^d&(_^v))+w[12]+2368359562&4294967295,f=_+(T<<20&4294967295|T>>>12),T=d+(f^_^v)+w[5]+4294588738&4294967295,d=f+(T<<4&4294967295|T>>>28),T=v+(d^f^_)+w[8]+2272392833&4294967295,v=d+(T<<11&4294967295|T>>>21),T=_+(v^d^f)+w[11]+1839030562&4294967295,_=v+(T<<16&4294967295|T>>>16),T=f+(_^v^d)+w[14]+4259657740&4294967295,f=_+(T<<23&4294967295|T>>>9),T=d+(f^_^v)+w[1]+2763975236&4294967295,d=f+(T<<4&4294967295|T>>>28),T=v+(d^f^_)+w[4]+1272893353&4294967295,v=d+(T<<11&4294967295|T>>>21),T=_+(v^d^f)+w[7]+4139469664&4294967295,_=v+(T<<16&4294967295|T>>>16),T=f+(_^v^d)+w[10]+3200236656&4294967295,f=_+(T<<23&4294967295|T>>>9),T=d+(f^_^v)+w[13]+681279174&4294967295,d=f+(T<<4&4294967295|T>>>28),T=v+(d^f^_)+w[0]+3936430074&4294967295,v=d+(T<<11&4294967295|T>>>21),T=_+(v^d^f)+w[3]+3572445317&4294967295,_=v+(T<<16&4294967295|T>>>16),T=f+(_^v^d)+w[6]+76029189&4294967295,f=_+(T<<23&4294967295|T>>>9),T=d+(f^_^v)+w[9]+3654602809&4294967295,d=f+(T<<4&4294967295|T>>>28),T=v+(d^f^_)+w[12]+3873151461&4294967295,v=d+(T<<11&4294967295|T>>>21),T=_+(v^d^f)+w[15]+530742520&4294967295,_=v+(T<<16&4294967295|T>>>16),T=f+(_^v^d)+w[2]+3299628645&4294967295,f=_+(T<<23&4294967295|T>>>9),T=d+(_^(f|~v))+w[0]+4096336452&4294967295,d=f+(T<<6&4294967295|T>>>26),T=v+(f^(d|~_))+w[7]+1126891415&4294967295,v=d+(T<<10&4294967295|T>>>22),T=_+(d^(v|~f))+w[14]+2878612391&4294967295,_=v+(T<<15&4294967295|T>>>17),T=f+(v^(_|~d))+w[5]+4237533241&4294967295,f=_+(T<<21&4294967295|T>>>11),T=d+(_^(f|~v))+w[12]+1700485571&4294967295,d=f+(T<<6&4294967295|T>>>26),T=v+(f^(d|~_))+w[3]+2399980690&4294967295,v=d+(T<<10&4294967295|T>>>22),T=_+(d^(v|~f))+w[10]+4293915773&4294967295,_=v+(T<<15&4294967295|T>>>17),T=f+(v^(_|~d))+w[1]+2240044497&4294967295,f=_+(T<<21&4294967295|T>>>11),T=d+(_^(f|~v))+w[8]+1873313359&4294967295,d=f+(T<<6&4294967295|T>>>26),T=v+(f^(d|~_))+w[15]+4264355552&4294967295,v=d+(T<<10&4294967295|T>>>22),T=_+(d^(v|~f))+w[6]+2734768916&4294967295,_=v+(T<<15&4294967295|T>>>17),T=f+(v^(_|~d))+w[13]+1309151649&4294967295,f=_+(T<<21&4294967295|T>>>11),T=d+(_^(f|~v))+w[4]+4149444226&4294967295,d=f+(T<<6&4294967295|T>>>26),T=v+(f^(d|~_))+w[11]+3174756917&4294967295,v=d+(T<<10&4294967295|T>>>22),T=_+(d^(v|~f))+w[2]+718787259&4294967295,_=v+(T<<15&4294967295|T>>>17),T=f+(v^(_|~d))+w[9]+3951481745&4294967295,m.g[0]=m.g[0]+d&4294967295,m.g[1]=m.g[1]+(_+(T<<21&4294967295|T>>>11))&4294967295,m.g[2]=m.g[2]+_&4294967295,m.g[3]=m.g[3]+v&4294967295}r.prototype.v=function(m,d){d===void 0&&(d=m.length);let f=d-this.blockSize,w=this.C,_=this.h,v=0;for(;v<d;){if(_==0)for(;v<=f;)i(this,m,v),v+=this.blockSize;if(typeof m=="string"){for(;v<d;)if(w[_++]=m.charCodeAt(v++),_==this.blockSize){i(this,w),_=0;break}}else for(;v<d;)if(w[_++]=m[v++],_==this.blockSize){i(this,w),_=0;break}}this.h=_,this.o+=d},r.prototype.A=function(){var m=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);m[0]=128;for(var d=1;d<m.length-8;++d)m[d]=0;d=this.o*8;for(var f=m.length-8;f<m.length;++f)m[f]=d&255,d/=256;for(this.v(m),m=Array(16),d=0,f=0;f<4;++f)for(let w=0;w<32;w+=8)m[d++]=this.g[f]>>>w&255;return m};function s(m,d){var f=c;return Object.prototype.hasOwnProperty.call(f,m)?f[m]:f[m]=d(m)}function a(m,d){this.h=d;let f=[],w=!0;for(let _=m.length-1;_>=0;_--){let v=m[_]|0;w&&v==d||(f[_]=v,w=!1)}this.g=f}var c={};function u(m){return-128<=m&&m<128?s(m,function(d){return new a([d|0],d<0?-1:0)}):new a([m|0],m<0?-1:0)}function h(m){if(isNaN(m)||!isFinite(m))return y;if(m<0)return k(h(-m));let d=[],f=1;for(let w=0;m>=f;w++)d[w]=m/f|0,f*=4294967296;return new a(d,0)}function g(m,d){if(m.length==0)throw Error("number format error: empty string");if(d=d||10,d<2||36<d)throw Error("radix out of range: "+d);if(m.charAt(0)=="-")return k(g(m.substring(1),d));if(m.indexOf("-")>=0)throw Error('number format error: interior "-" character');let f=h(Math.pow(d,8)),w=y;for(let v=0;v<m.length;v+=8){var _=Math.min(8,m.length-v);let T=parseInt(m.substring(v,v+_),d);_<8?(_=h(Math.pow(d,_)),w=w.j(_).add(h(T))):(w=w.j(f),w=w.add(h(T)))}return w}var y=u(0),b=u(1),A=u(16777216);n=a.prototype,n.m=function(){if(R(this))return-k(this).m();let m=0,d=1;for(let f=0;f<this.g.length;f++){let w=this.i(f);m+=(w>=0?w:4294967296+w)*d,d*=4294967296}return m},n.toString=function(m){if(m=m||10,m<2||36<m)throw Error("radix out of range: "+m);if(S(this))return"0";if(R(this))return"-"+k(this).toString(m);let d=h(Math.pow(m,6));var f=this;let w="";for(;;){let _=D(f,d).g;f=L(f,_.j(d));let v=((f.g.length>0?f.g[0]:f.h)>>>0).toString(m);if(f=_,S(f))return v+w;for(;v.length<6;)v="0"+v;w=v+w}},n.i=function(m){return m<0?0:m<this.g.length?this.g[m]:this.h};function S(m){if(m.h!=0)return!1;for(let d=0;d<m.g.length;d++)if(m.g[d]!=0)return!1;return!0}function R(m){return m.h==-1}n.l=function(m){return m=L(this,m),R(m)?-1:S(m)?0:1};function k(m){let d=m.g.length,f=[];for(let w=0;w<d;w++)f[w]=~m.g[w];return new a(f,~m.h).add(b)}n.abs=function(){return R(this)?k(this):this},n.add=function(m){let d=Math.max(this.g.length,m.g.length),f=[],w=0;for(let _=0;_<=d;_++){let v=w+(this.i(_)&65535)+(m.i(_)&65535),T=(v>>>16)+(this.i(_)>>>16)+(m.i(_)>>>16);w=T>>>16,v&=65535,T&=65535,f[_]=T<<16|v}return new a(f,f[f.length-1]&-2147483648?-1:0)};function L(m,d){return m.add(k(d))}n.j=function(m){if(S(this)||S(m))return y;if(R(this))return R(m)?k(this).j(k(m)):k(k(this).j(m));if(R(m))return k(this.j(k(m)));if(this.l(A)<0&&m.l(A)<0)return h(this.m()*m.m());let d=this.g.length+m.g.length,f=[];for(var w=0;w<2*d;w++)f[w]=0;for(w=0;w<this.g.length;w++)for(let _=0;_<m.g.length;_++){let v=this.i(w)>>>16,T=this.i(w)&65535,$=m.i(_)>>>16,j=m.i(_)&65535;f[2*w+2*_]+=T*j,P(f,2*w+2*_),f[2*w+2*_+1]+=v*j,P(f,2*w+2*_+1),f[2*w+2*_+1]+=T*$,P(f,2*w+2*_+1),f[2*w+2*_+2]+=v*$,P(f,2*w+2*_+2)}for(m=0;m<d;m++)f[m]=f[2*m+1]<<16|f[2*m];for(m=d;m<2*d;m++)f[m]=0;return new a(f,0)};function P(m,d){for(;(m[d]&65535)!=m[d];)m[d+1]+=m[d]>>>16,m[d]&=65535,d++}function O(m,d){this.g=m,this.h=d}function D(m,d){if(S(d))throw Error("division by zero");if(S(m))return new O(y,y);if(R(m))return d=D(k(m),d),new O(k(d.g),k(d.h));if(R(d))return d=D(m,k(d)),new O(k(d.g),d.h);if(m.g.length>30){if(R(m)||R(d))throw Error("slowDivide_ only works with positive integers.");for(var f=b,w=d;w.l(m)<=0;)f=x(f),w=x(w);var _=I(f,1),v=I(w,1);for(w=I(w,2),f=I(f,2);!S(w);){var T=v.add(w);T.l(m)<=0&&(_=_.add(f),v=T),w=I(w,1),f=I(f,1)}return d=L(m,_.j(d)),new O(_,d)}for(_=y;m.l(d)>=0;){for(f=Math.max(1,Math.floor(m.m()/d.m())),w=Math.ceil(Math.log(f)/Math.LN2),w=w<=48?1:Math.pow(2,w-48),v=h(f),T=v.j(d);R(T)||T.l(m)>0;)f-=w,v=h(f),T=v.j(d);S(v)&&(v=b),_=_.add(v),m=L(m,T)}return new O(_,m)}n.B=function(m){return D(this,m).h},n.and=function(m){let d=Math.max(this.g.length,m.g.length),f=[];for(let w=0;w<d;w++)f[w]=this.i(w)&m.i(w);return new a(f,this.h&m.h)},n.or=function(m){let d=Math.max(this.g.length,m.g.length),f=[];for(let w=0;w<d;w++)f[w]=this.i(w)|m.i(w);return new a(f,this.h|m.h)},n.xor=function(m){let d=Math.max(this.g.length,m.g.length),f=[];for(let w=0;w<d;w++)f[w]=this.i(w)^m.i(w);return new a(f,this.h^m.h)};function x(m){let d=m.g.length+1,f=[];for(let w=0;w<d;w++)f[w]=m.i(w)<<1|m.i(w-1)>>>31;return new a(f,m.h)}function I(m,d){let f=d>>5;d%=32;let w=m.g.length-f,_=[];for(let v=0;v<w;v++)_[v]=d>0?m.i(v+f)>>>d|m.i(v+f+1)<<32-d:m.i(v+f);return new a(_,m.h)}r.prototype.digest=r.prototype.A,r.prototype.reset=r.prototype.u,r.prototype.update=r.prototype.v,wu=Dp.Md5=r,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.B,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=h,a.fromString=g,en=Dp.Integer=a}).apply(typeof Np<"u"?Np:typeof self<"u"?self:typeof window<"u"?window:{});var Oo=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},tn={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Iu,pv,Fr,vu,is,Vo,Eu,Tu,bu;(function(){var n,e=Object.defineProperty;function t(o){o=[typeof globalThis=="object"&&globalThis,o,typeof window=="object"&&window,typeof self=="object"&&self,typeof Oo=="object"&&Oo];for(var l=0;l<o.length;++l){var p=o[l];if(p&&p.Math==Math)return p}throw Error("Cannot find global object")}var r=t(this);function i(o,l){if(l)e:{var p=r;o=o.split(".");for(var E=0;E<o.length-1;E++){var C=o[E];if(!(C in p))break e;p=p[C]}o=o[o.length-1],E=p[o],l=l(E),l!=E&&l!=null&&e(p,o,{configurable:!0,writable:!0,value:l})}}i("Symbol.dispose",function(o){return o||Symbol("Symbol.dispose")}),i("Array.prototype.values",function(o){return o||function(){return this[Symbol.iterator]()}}),i("Object.entries",function(o){return o||function(l){var p=[],E;for(E in l)Object.prototype.hasOwnProperty.call(l,E)&&p.push([E,l[E]]);return p}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var s=s||{},a=this||self;function c(o){var l=typeof o;return l=="object"&&o!=null||l=="function"}function u(o,l,p){return o.call.apply(o.bind,arguments)}function h(o,l,p){return h=u,h.apply(null,arguments)}function g(o,l){var p=Array.prototype.slice.call(arguments,1);return function(){var E=p.slice();return E.push.apply(E,arguments),o.apply(this,E)}}function y(o,l){function p(){}p.prototype=l.prototype,o.Z=l.prototype,o.prototype=new p,o.prototype.constructor=o,o.Ob=function(E,C,M){for(var W=Array(arguments.length-2),me=2;me<arguments.length;me++)W[me-2]=arguments[me];return l.prototype[C].apply(E,W)}}var b=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?o=>o&&AsyncContext.Snapshot.wrap(o):o=>o;function A(o){let l=o.length;if(l>0){let p=Array(l);for(let E=0;E<l;E++)p[E]=o[E];return p}return[]}function S(o,l){for(let E=1;E<arguments.length;E++){let C=arguments[E];var p=typeof C;if(p=p!="object"?p:C?Array.isArray(C)?"array":p:"null",p=="array"||p=="object"&&typeof C.length=="number"){p=o.length||0;let M=C.length||0;o.length=p+M;for(let W=0;W<M;W++)o[p+W]=C[W]}else o.push(C)}}class R{constructor(l,p){this.i=l,this.j=p,this.h=0,this.g=null}get(){let l;return this.h>0?(this.h--,l=this.g,this.g=l.next,l.next=null):l=this.i(),l}}function k(o){a.setTimeout(()=>{throw o},0)}function L(){var o=m;let l=null;return o.g&&(l=o.g,o.g=o.g.next,o.g||(o.h=null),l.next=null),l}class P{constructor(){this.h=this.g=null}add(l,p){let E=O.get();E.set(l,p),this.h?this.h.next=E:this.g=E,this.h=E}}var O=new R(()=>new D,o=>o.reset());class D{constructor(){this.next=this.g=this.h=null}set(l,p){this.h=l,this.g=p,this.next=null}reset(){this.next=this.g=this.h=null}}let x,I=!1,m=new P,d=()=>{let o=Promise.resolve(void 0);x=()=>{o.then(f)}};function f(){for(var o;o=L();){try{o.h.call(o.g)}catch(p){k(p)}var l=O;l.j(o),l.h<100&&(l.h++,o.next=l.g,l.g=o)}I=!1}function w(){this.u=this.u,this.C=this.C}w.prototype.u=!1,w.prototype.dispose=function(){this.u||(this.u=!0,this.N())},w.prototype[Symbol.dispose]=function(){this.dispose()},w.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function _(o,l){this.type=o,this.g=this.target=l,this.defaultPrevented=!1}_.prototype.h=function(){this.defaultPrevented=!0};var v=(function(){if(!a.addEventListener||!Object.defineProperty)return!1;var o=!1,l=Object.defineProperty({},"passive",{get:function(){o=!0}});try{let p=()=>{};a.addEventListener("test",p,l),a.removeEventListener("test",p,l)}catch{}return o})();function T(o){return/^[\s\xa0]*$/.test(o)}function $(o,l){_.call(this,o?o.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,o&&this.init(o,l)}y($,_),$.prototype.init=function(o,l){let p=this.type=o.type,E=o.changedTouches&&o.changedTouches.length?o.changedTouches[0]:null;this.target=o.target||o.srcElement,this.g=l,l=o.relatedTarget,l||(p=="mouseover"?l=o.fromElement:p=="mouseout"&&(l=o.toElement)),this.relatedTarget=l,E?(this.clientX=E.clientX!==void 0?E.clientX:E.pageX,this.clientY=E.clientY!==void 0?E.clientY:E.pageY,this.screenX=E.screenX||0,this.screenY=E.screenY||0):(this.clientX=o.clientX!==void 0?o.clientX:o.pageX,this.clientY=o.clientY!==void 0?o.clientY:o.pageY,this.screenX=o.screenX||0,this.screenY=o.screenY||0),this.button=o.button,this.key=o.key||"",this.ctrlKey=o.ctrlKey,this.altKey=o.altKey,this.shiftKey=o.shiftKey,this.metaKey=o.metaKey,this.pointerId=o.pointerId||0,this.pointerType=o.pointerType,this.state=o.state,this.i=o,o.defaultPrevented&&$.Z.h.call(this)},$.prototype.h=function(){$.Z.h.call(this);let o=this.i;o.preventDefault?o.preventDefault():o.returnValue=!1};var j="closure_listenable_"+(Math.random()*1e6|0),re=0;function J(o,l,p,E,C){this.listener=o,this.proxy=null,this.src=l,this.type=p,this.capture=!!E,this.ha=C,this.key=++re,this.da=this.fa=!1}function Ie(o){o.da=!0,o.listener=null,o.proxy=null,o.src=null,o.ha=null}function ne(o,l,p){for(let E in o)l.call(p,o[E],E,o)}function se(o,l){for(let p in o)l.call(void 0,o[p],p,o)}function Z(o){let l={};for(let p in o)l[p]=o[p];return l}let Le="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function be(o,l){let p,E;for(let C=1;C<arguments.length;C++){E=arguments[C];for(p in E)o[p]=E[p];for(let M=0;M<Le.length;M++)p=Le[M],Object.prototype.hasOwnProperty.call(E,p)&&(o[p]=E[p])}}function Fe(o){this.src=o,this.g={},this.h=0}Fe.prototype.add=function(o,l,p,E,C){let M=o.toString();o=this.g[M],o||(o=this.g[M]=[],this.h++);let W=V(o,l,E,C);return W>-1?(l=o[W],p||(l.fa=!1)):(l=new J(l,this.src,M,!!E,C),l.fa=p,o.push(l)),l};function B(o,l){let p=l.type;if(p in o.g){var E=o.g[p],C=Array.prototype.indexOf.call(E,l,void 0),M;(M=C>=0)&&Array.prototype.splice.call(E,C,1),M&&(Ie(l),o.g[p].length==0&&(delete o.g[p],o.h--))}}function V(o,l,p,E){for(let C=0;C<o.length;++C){let M=o[C];if(!M.da&&M.listener==l&&M.capture==!!p&&M.ha==E)return C}return-1}var N="closure_lm_"+(Math.random()*1e6|0),U={};function F(o,l,p,E,C){if(E&&E.once)return H(o,l,p,E,C);if(Array.isArray(l)){for(let M=0;M<l.length;M++)F(o,l[M],p,E,C);return null}return p=dt(p),o&&o[j]?o.J(l,p,c(E)?!!E.capture:!!E,C):G(o,l,p,!1,E,C)}function G(o,l,p,E,C,M){if(!l)throw Error("Invalid event type");let W=c(C)?!!C.capture:!!C,me=pe(o);if(me||(o[N]=me=new Fe(o)),p=me.add(l,p,E,W,M),p.proxy)return p;if(E=Y(),p.proxy=E,E.src=o,E.listener=p,o.addEventListener)v||(C=W),C===void 0&&(C=!1),o.addEventListener(l.toString(),E,C);else if(o.attachEvent)o.attachEvent(ee(l.toString()),E);else if(o.addListener&&o.removeListener)o.addListener(E);else throw Error("addEventListener and attachEvent are unavailable.");return p}function Y(){function o(p){return l.call(o.src,o.listener,p)}let l=de;return o}function H(o,l,p,E,C){if(Array.isArray(l)){for(let M=0;M<l.length;M++)H(o,l[M],p,E,C);return null}return p=dt(p),o&&o[j]?o.K(l,p,c(E)?!!E.capture:!!E,C):G(o,l,p,!0,E,C)}function ie(o,l,p,E,C){if(Array.isArray(l))for(var M=0;M<l.length;M++)ie(o,l[M],p,E,C);else E=c(E)?!!E.capture:!!E,p=dt(p),o&&o[j]?(o=o.i,M=String(l).toString(),M in o.g&&(l=o.g[M],p=V(l,p,E,C),p>-1&&(Ie(l[p]),Array.prototype.splice.call(l,p,1),l.length==0&&(delete o.g[M],o.h--)))):o&&(o=pe(o))&&(l=o.g[l.toString()],o=-1,l&&(o=V(l,p,E,C)),(p=o>-1?l[o]:null)&&te(p))}function te(o){if(typeof o!="number"&&o&&!o.da){var l=o.src;if(l&&l[j])B(l.i,o);else{var p=o.type,E=o.proxy;l.removeEventListener?l.removeEventListener(p,E,o.capture):l.detachEvent?l.detachEvent(ee(p),E):l.addListener&&l.removeListener&&l.removeListener(E),(p=pe(l))?(B(p,o),p.h==0&&(p.src=null,l[N]=null)):Ie(o)}}}function ee(o){return o in U?U[o]:U[o]="on"+o}function de(o,l){if(o.da)o=!0;else{l=new $(l,this);let p=o.listener,E=o.ha||o.src;o.fa&&te(o),o=p.call(E,l)}return o}function pe(o){return o=o[N],o instanceof Fe?o:null}var Ne="__closure_events_fn_"+(Math.random()*1e9>>>0);function dt(o){return typeof o=="function"?o:(o[Ne]||(o[Ne]=function(l){return o.handleEvent(l)}),o[Ne])}function Ae(){w.call(this),this.i=new Fe(this),this.M=this,this.G=null}y(Ae,w),Ae.prototype[j]=!0,Ae.prototype.removeEventListener=function(o,l,p,E){ie(this,o,l,p,E)};function Oe(o,l){var p,E=o.G;if(E)for(p=[];E;E=E.G)p.push(E);if(o=o.M,E=l.type||l,typeof l=="string")l=new _(l,o);else if(l instanceof _)l.target=l.target||o;else{var C=l;l=new _(E,o),be(l,C)}C=!0;let M,W;if(p)for(W=p.length-1;W>=0;W--)M=l.g=p[W],C=De(M,E,!0,l)&&C;if(M=l.g=o,C=De(M,E,!0,l)&&C,C=De(M,E,!1,l)&&C,p)for(W=0;W<p.length;W++)M=l.g=p[W],C=De(M,E,!1,l)&&C}Ae.prototype.N=function(){if(Ae.Z.N.call(this),this.i){var o=this.i;for(let l in o.g){let p=o.g[l];for(let E=0;E<p.length;E++)Ie(p[E]);delete o.g[l],o.h--}}this.G=null},Ae.prototype.J=function(o,l,p,E){return this.i.add(String(o),l,!1,p,E)},Ae.prototype.K=function(o,l,p,E){return this.i.add(String(o),l,!0,p,E)};function De(o,l,p,E){if(l=o.i.g[String(l)],!l)return!0;l=l.concat();let C=!0;for(let M=0;M<l.length;++M){let W=l[M];if(W&&!W.da&&W.capture==p){let me=W.listener,He=W.ha||W.src;W.fa&&B(o.i,W),C=me.call(He,E)!==!1&&C}}return C&&!E.defaultPrevented}function Tt(o,l){if(typeof o!="function")if(o&&typeof o.handleEvent=="function")o=h(o.handleEvent,o);else throw Error("Invalid listener argument");return Number(l)>2147483647?-1:a.setTimeout(o,l||0)}function je(o){o.g=Tt(()=>{o.g=null,o.i&&(o.i=!1,je(o))},o.l);let l=o.h;o.h=null,o.m.apply(null,l)}class nt extends w{constructor(l,p){super(),this.m=l,this.l=p,this.h=null,this.i=!1,this.g=null}j(l){this.h=arguments,this.g?this.i=!0:je(this)}N(){super.N(),this.g&&(a.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function ot(o){w.call(this),this.h=o,this.g={}}y(ot,w);var Sr=[];function wi(o){ne(o.g,function(l,p){this.g.hasOwnProperty(p)&&te(l)},o),o.g={}}ot.prototype.N=function(){ot.Z.N.call(this),wi(this)},ot.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var Ft=a.JSON.stringify,bt=a.JSON.parse,Gn=class{stringify(o){return a.JSON.stringify(o,void 0)}parse(o){return a.JSON.parse(o,void 0)}};function Ii(){}function vd(){}var vi={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function nc(){_.call(this,"d")}y(nc,_);function rc(){_.call(this,"c")}y(rc,_);var $n={},Ed=null;function js(){return Ed=Ed||new Ae}$n.Ia="serverreachability";function Td(o){_.call(this,$n.Ia,o)}y(Td,_);function Ei(o){let l=js();Oe(l,new Td(l))}$n.STAT_EVENT="statevent";function bd(o,l){_.call(this,$n.STAT_EVENT,o),this.stat=l}y(bd,_);function at(o){let l=js();Oe(l,new bd(l,o))}$n.Ja="timingevent";function Ad(o,l){_.call(this,$n.Ja,o),this.size=l}y(Ad,_);function Ti(o,l){if(typeof o!="function")throw Error("Fn must not be null and must be a function");return a.setTimeout(function(){o()},l)}function bi(){this.g=!0}bi.prototype.ua=function(){this.g=!1};function c_(o,l,p,E,C,M){o.info(function(){if(o.g)if(M){var W="",me=M.split("&");for(let ke=0;ke<me.length;ke++){var He=me[ke].split("=");if(He.length>1){let Ye=He[0];He=He[1];let Bt=Ye.split("_");W=Bt.length>=2&&Bt[1]=="type"?W+(Ye+"="+He+"&"):W+(Ye+"=redacted&")}}}else W=null;else W=M;return"XMLHTTP REQ ("+E+") [attempt "+C+"]: "+l+`
`+p+`
`+W})}function u_(o,l,p,E,C,M,W){o.info(function(){return"XMLHTTP RESP ("+E+") [ attempt "+C+"]: "+l+`
`+p+`
`+M+" "+W})}function Rr(o,l,p,E){o.info(function(){return"XMLHTTP TEXT ("+l+"): "+h_(o,p)+(E?" "+E:"")})}function l_(o,l){o.info(function(){return"TIMEOUT: "+l})}bi.prototype.info=function(){};function h_(o,l){if(!o.g)return l;if(!l)return null;try{let M=JSON.parse(l);if(M){for(o=0;o<M.length;o++)if(Array.isArray(M[o])){var p=M[o];if(!(p.length<2)){var E=p[1];if(Array.isArray(E)&&!(E.length<1)){var C=E[0];if(C!="noop"&&C!="stop"&&C!="close")for(let W=1;W<E.length;W++)E[W]=""}}}}return Ft(M)}catch{return l}}var zs={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},Sd={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},Rd;function ic(){}y(ic,Ii),ic.prototype.g=function(){return new XMLHttpRequest},Rd=new ic;function Ai(o){return encodeURIComponent(String(o))}function d_(o){var l=1;o=o.split(":");let p=[];for(;l>0&&o.length;)p.push(o.shift()),l--;return o.length&&p.push(o.join(":")),p}function gn(o,l,p,E){this.j=o,this.i=l,this.l=p,this.S=E||1,this.V=new ot(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new Pd}function Pd(){this.i=null,this.g="",this.h=!1}var kd={},sc={};function oc(o,l,p){o.M=1,o.A=$s(Ut(l)),o.u=p,o.R=!0,Cd(o,null)}function Cd(o,l){o.F=Date.now(),Gs(o),o.B=Ut(o.A);var p=o.B,E=o.S;Array.isArray(E)||(E=[String(E)]),zd(p.i,"t",E),o.C=0,p=o.j.L,o.h=new Pd,o.g=cf(o.j,p?l:null,!o.u),o.P>0&&(o.O=new nt(h(o.Y,o,o.g),o.P)),l=o.V,p=o.g,E=o.ba;var C="readystatechange";Array.isArray(C)||(C&&(Sr[0]=C.toString()),C=Sr);for(let M=0;M<C.length;M++){let W=F(p,C[M],E||l.handleEvent,!1,l.h||l);if(!W)break;l.g[W.key]=W}l=o.J?Z(o.J):{},o.u?(o.v||(o.v="POST"),l["Content-Type"]="application/x-www-form-urlencoded",o.g.ea(o.B,o.v,o.u,l)):(o.v="GET",o.g.ea(o.B,o.v,null,l)),Ei(),c_(o.i,o.v,o.B,o.l,o.S,o.u)}gn.prototype.ba=function(o){o=o.target;let l=this.O;l&&wn(o)==3?l.j():this.Y(o)},gn.prototype.Y=function(o){try{if(o==this.g)e:{let me=wn(this.g),He=this.g.ya(),ke=this.g.ca();if(!(me<3)&&(me!=3||this.g&&(this.h.h||this.g.la()||Jd(this.g)))){this.K||me!=4||He==7||(He==8||ke<=0?Ei(3):Ei(2)),ac(this);var l=this.g.ca();this.X=l;var p=f_(this);if(this.o=l==200,u_(this.i,this.v,this.B,this.l,this.S,me,l),this.o){if(this.U&&!this.L){t:{if(this.g){var E,C=this.g;if((E=C.g?C.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!T(E)){var M=E;break t}}M=null}if(o=M)Rr(this.i,this.l,o,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,cc(this,o);else{this.o=!1,this.m=3,at(12),Kn(this),Si(this);break e}}if(this.R){o=!0;let Ye;for(;!this.K&&this.C<p.length;)if(Ye=p_(this,p),Ye==sc){me==4&&(this.m=4,at(14),o=!1),Rr(this.i,this.l,null,"[Incomplete Response]");break}else if(Ye==kd){this.m=4,at(15),Rr(this.i,this.l,p,"[Invalid Chunk]"),o=!1;break}else Rr(this.i,this.l,Ye,null),cc(this,Ye);if(Nd(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),me!=4||p.length!=0||this.h.h||(this.m=1,at(16),o=!1),this.o=this.o&&o,!o)Rr(this.i,this.l,p,"[Invalid Chunked Response]"),Kn(this),Si(this);else if(p.length>0&&!this.W){this.W=!0;var W=this.j;W.g==this&&W.aa&&!W.P&&(W.j.info("Great, no buffering proxy detected. Bytes received: "+p.length),mc(W),W.P=!0,at(11))}}else Rr(this.i,this.l,p,null),cc(this,p);me==4&&Kn(this),this.o&&!this.K&&(me==4?rf(this.j,this):(this.o=!1,Gs(this)))}else P_(this.g),l==400&&p.indexOf("Unknown SID")>0?(this.m=3,at(12)):(this.m=0,at(13)),Kn(this),Si(this)}}}catch{}finally{}};function f_(o){if(!Nd(o))return o.g.la();let l=Jd(o.g);if(l==="")return"";let p="",E=l.length,C=wn(o.g)==4;if(!o.h.i){if(typeof TextDecoder>"u")return Kn(o),Si(o),"";o.h.i=new a.TextDecoder}for(let M=0;M<E;M++)o.h.h=!0,p+=o.h.i.decode(l[M],{stream:!(C&&M==E-1)});return l.length=0,o.h.g+=p,o.C=0,o.h.g}function Nd(o){return o.g?o.v=="GET"&&o.M!=2&&o.j.Aa:!1}function p_(o,l){var p=o.C,E=l.indexOf(`
`,p);return E==-1?sc:(p=Number(l.substring(p,E)),isNaN(p)?kd:(E+=1,E+p>l.length?sc:(l=l.slice(E,E+p),o.C=E+p,l)))}gn.prototype.cancel=function(){this.K=!0,Kn(this)};function Gs(o){o.T=Date.now()+o.H,Dd(o,o.H)}function Dd(o,l){if(o.D!=null)throw Error("WatchDog timer not null");o.D=Ti(h(o.aa,o),l)}function ac(o){o.D&&(a.clearTimeout(o.D),o.D=null)}gn.prototype.aa=function(){this.D=null;let o=Date.now();o-this.T>=0?(l_(this.i,this.B),this.M!=2&&(Ei(),at(17)),Kn(this),this.m=2,Si(this)):Dd(this,this.T-o)};function Si(o){o.j.I==0||o.K||rf(o.j,o)}function Kn(o){ac(o);var l=o.O;l&&typeof l.dispose=="function"&&l.dispose(),o.O=null,wi(o.V),o.g&&(l=o.g,o.g=null,l.abort(),l.dispose())}function cc(o,l){try{var p=o.j;if(p.I!=0&&(p.g==o||uc(p.h,o))){if(!o.L&&uc(p.h,o)&&p.I==3){try{var E=p.Ba.g.parse(l)}catch{E=null}if(Array.isArray(E)&&E.length==3){var C=E;if(C[0]==0){e:if(!p.v){if(p.g)if(p.g.F+3e3<o.F)Ys(p),Qs(p);else break e;pc(p),at(18)}}else p.xa=C[1],0<p.xa-p.K&&C[2]<37500&&p.F&&p.A==0&&!p.C&&(p.C=Ti(h(p.Va,p),6e3));Vd(p.h)<=1&&p.ta&&(p.ta=void 0)}else Hn(p,11)}else if((o.L||p.g==o)&&Ys(p),!T(l))for(C=p.Ba.g.parse(l),l=0;l<C.length;l++){let ke=C[l],Ye=ke[0];if(!(Ye<=p.K))if(p.K=Ye,ke=ke[1],p.I==2)if(ke[0]=="c"){p.M=ke[1],p.ba=ke[2];let Bt=ke[3];Bt!=null&&(p.ka=Bt,p.j.info("VER="+p.ka));let Qn=ke[4];Qn!=null&&(p.za=Qn,p.j.info("SVER="+p.za));let In=ke[5];In!=null&&typeof In=="number"&&In>0&&(E=1.5*In,p.O=E,p.j.info("backChannelRequestTimeoutMs_="+E)),E=p;let vn=o.g;if(vn){let Zs=vn.g?vn.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Zs){var M=E.h;M.g||Zs.indexOf("spdy")==-1&&Zs.indexOf("quic")==-1&&Zs.indexOf("h2")==-1||(M.j=M.l,M.g=new Set,M.h&&(lc(M,M.h),M.h=null))}if(E.G){let gc=vn.g?vn.g.getResponseHeader("X-HTTP-Session-Id"):null;gc&&(E.wa=gc,Ve(E.J,E.G,gc))}}p.I=3,p.l&&p.l.ra(),p.aa&&(p.T=Date.now()-o.F,p.j.info("Handshake RTT: "+p.T+"ms")),E=p;var W=o;if(E.na=af(E,E.L?E.ba:null,E.W),W.L){Md(E.h,W);var me=W,He=E.O;He&&(me.H=He),me.D&&(ac(me),Gs(me)),E.g=W}else tf(E);p.i.length>0&&Js(p)}else ke[0]!="stop"&&ke[0]!="close"||Hn(p,7);else p.I==3&&(ke[0]=="stop"||ke[0]=="close"?ke[0]=="stop"?Hn(p,7):fc(p):ke[0]!="noop"&&p.l&&p.l.qa(ke),p.A=0)}}Ei(4)}catch{}}var m_=class{constructor(o,l){this.g=o,this.map=l}};function xd(o){this.l=o||10,a.PerformanceNavigationTiming?(o=a.performance.getEntriesByType("navigation"),o=o.length>0&&(o[0].nextHopProtocol=="hq"||o[0].nextHopProtocol=="h2")):o=!!(a.chrome&&a.chrome.loadTimes&&a.chrome.loadTimes()&&a.chrome.loadTimes().wasFetchedViaSpdy),this.j=o?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function Od(o){return o.h?!0:o.g?o.g.size>=o.j:!1}function Vd(o){return o.h?1:o.g?o.g.size:0}function uc(o,l){return o.h?o.h==l:o.g?o.g.has(l):!1}function lc(o,l){o.g?o.g.add(l):o.h=l}function Md(o,l){o.h&&o.h==l?o.h=null:o.g&&o.g.has(l)&&o.g.delete(l)}xd.prototype.cancel=function(){if(this.i=Ld(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let o of this.g.values())o.cancel();this.g.clear()}};function Ld(o){if(o.h!=null)return o.i.concat(o.h.G);if(o.g!=null&&o.g.size!==0){let l=o.i;for(let p of o.g.values())l=l.concat(p.G);return l}return A(o.i)}var Fd=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function g_(o,l){if(o){o=o.split("&");for(let p=0;p<o.length;p++){let E=o[p].indexOf("="),C,M=null;E>=0?(C=o[p].substring(0,E),M=o[p].substring(E+1)):C=o[p],l(C,M?decodeURIComponent(M.replace(/\+/g," ")):"")}}}function yn(o){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let l;o instanceof yn?(this.l=o.l,Ri(this,o.j),this.o=o.o,this.g=o.g,Pi(this,o.u),this.h=o.h,hc(this,Gd(o.i)),this.m=o.m):o&&(l=String(o).match(Fd))?(this.l=!1,Ri(this,l[1]||"",!0),this.o=ki(l[2]||""),this.g=ki(l[3]||"",!0),Pi(this,l[4]),this.h=ki(l[5]||"",!0),hc(this,l[6]||"",!0),this.m=ki(l[7]||"")):(this.l=!1,this.i=new Ni(null,this.l))}yn.prototype.toString=function(){let o=[];var l=this.j;l&&o.push(Ci(l,Ud,!0),":");var p=this.g;return(p||l=="file")&&(o.push("//"),(l=this.o)&&o.push(Ci(l,Ud,!0),"@"),o.push(Ai(p).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),p=this.u,p!=null&&o.push(":",String(p))),(p=this.h)&&(this.g&&p.charAt(0)!="/"&&o.push("/"),o.push(Ci(p,p.charAt(0)=="/"?w_:__,!0))),(p=this.i.toString())&&o.push("?",p),(p=this.m)&&o.push("#",Ci(p,v_)),o.join("")},yn.prototype.resolve=function(o){let l=Ut(this),p=!!o.j;p?Ri(l,o.j):p=!!o.o,p?l.o=o.o:p=!!o.g,p?l.g=o.g:p=o.u!=null;var E=o.h;if(p)Pi(l,o.u);else if(p=!!o.h){if(E.charAt(0)!="/")if(this.g&&!this.h)E="/"+E;else{var C=l.h.lastIndexOf("/");C!=-1&&(E=l.h.slice(0,C+1)+E)}if(C=E,C==".."||C==".")E="";else if(C.indexOf("./")!=-1||C.indexOf("/.")!=-1){E=C.lastIndexOf("/",0)==0,C=C.split("/");let M=[];for(let W=0;W<C.length;){let me=C[W++];me=="."?E&&W==C.length&&M.push(""):me==".."?((M.length>1||M.length==1&&M[0]!="")&&M.pop(),E&&W==C.length&&M.push("")):(M.push(me),E=!0)}E=M.join("/")}else E=C}return p?l.h=E:p=o.i.toString()!=="",p?hc(l,Gd(o.i)):p=!!o.m,p&&(l.m=o.m),l};function Ut(o){return new yn(o)}function Ri(o,l,p){o.j=p?ki(l,!0):l,o.j&&(o.j=o.j.replace(/:$/,""))}function Pi(o,l){if(l){if(l=Number(l),isNaN(l)||l<0)throw Error("Bad port number "+l);o.u=l}else o.u=null}function hc(o,l,p){l instanceof Ni?(o.i=l,E_(o.i,o.l)):(p||(l=Ci(l,I_)),o.i=new Ni(l,o.l))}function Ve(o,l,p){o.i.set(l,p)}function $s(o){return Ve(o,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),o}function ki(o,l){return o?l?decodeURI(o.replace(/%25/g,"%2525")):decodeURIComponent(o):""}function Ci(o,l,p){return typeof o=="string"?(o=encodeURI(o).replace(l,y_),p&&(o=o.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),o):null}function y_(o){return o=o.charCodeAt(0),"%"+(o>>4&15).toString(16)+(o&15).toString(16)}var Ud=/[#\/\?@]/g,__=/[#\?:]/g,w_=/[#\?]/g,I_=/[#\?@]/g,v_=/#/g;function Ni(o,l){this.h=this.g=null,this.i=o||null,this.j=!!l}function Wn(o){o.g||(o.g=new Map,o.h=0,o.i&&g_(o.i,function(l,p){o.add(decodeURIComponent(l.replace(/\+/g," ")),p)}))}n=Ni.prototype,n.add=function(o,l){Wn(this),this.i=null,o=Pr(this,o);let p=this.g.get(o);return p||this.g.set(o,p=[]),p.push(l),this.h+=1,this};function Bd(o,l){Wn(o),l=Pr(o,l),o.g.has(l)&&(o.i=null,o.h-=o.g.get(l).length,o.g.delete(l))}function qd(o,l){return Wn(o),l=Pr(o,l),o.g.has(l)}n.forEach=function(o,l){Wn(this),this.g.forEach(function(p,E){p.forEach(function(C){o.call(l,C,E,this)},this)},this)};function jd(o,l){Wn(o);let p=[];if(typeof l=="string")qd(o,l)&&(p=p.concat(o.g.get(Pr(o,l))));else for(o=Array.from(o.g.values()),l=0;l<o.length;l++)p=p.concat(o[l]);return p}n.set=function(o,l){return Wn(this),this.i=null,o=Pr(this,o),qd(this,o)&&(this.h-=this.g.get(o).length),this.g.set(o,[l]),this.h+=1,this},n.get=function(o,l){return o?(o=jd(this,o),o.length>0?String(o[0]):l):l};function zd(o,l,p){Bd(o,l),p.length>0&&(o.i=null,o.g.set(Pr(o,l),A(p)),o.h+=p.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";let o=[],l=Array.from(this.g.keys());for(let E=0;E<l.length;E++){var p=l[E];let C=Ai(p);p=jd(this,p);for(let M=0;M<p.length;M++){let W=C;p[M]!==""&&(W+="="+Ai(p[M])),o.push(W)}}return this.i=o.join("&")};function Gd(o){let l=new Ni;return l.i=o.i,o.g&&(l.g=new Map(o.g),l.h=o.h),l}function Pr(o,l){return l=String(l),o.j&&(l=l.toLowerCase()),l}function E_(o,l){l&&!o.j&&(Wn(o),o.i=null,o.g.forEach(function(p,E){let C=E.toLowerCase();E!=C&&(Bd(this,E),zd(this,C,p))},o)),o.j=l}function T_(o,l){let p=new bi;if(a.Image){let E=new Image;E.onload=g(_n,p,"TestLoadImage: loaded",!0,l,E),E.onerror=g(_n,p,"TestLoadImage: error",!1,l,E),E.onabort=g(_n,p,"TestLoadImage: abort",!1,l,E),E.ontimeout=g(_n,p,"TestLoadImage: timeout",!1,l,E),a.setTimeout(function(){E.ontimeout&&E.ontimeout()},1e4),E.src=o}else l(!1)}function b_(o,l){let p=new bi,E=new AbortController,C=setTimeout(()=>{E.abort(),_n(p,"TestPingServer: timeout",!1,l)},1e4);fetch(o,{signal:E.signal}).then(M=>{clearTimeout(C),M.ok?_n(p,"TestPingServer: ok",!0,l):_n(p,"TestPingServer: server error",!1,l)}).catch(()=>{clearTimeout(C),_n(p,"TestPingServer: error",!1,l)})}function _n(o,l,p,E,C){try{C&&(C.onload=null,C.onerror=null,C.onabort=null,C.ontimeout=null),E(p)}catch{}}function A_(){this.g=new Gn}function Ks(o){this.i=o.Sb||null,this.h=o.ab||!1}y(Ks,Ii),Ks.prototype.g=function(){return new Ws(this.i,this.h)};function Ws(o,l){Ae.call(this),this.H=o,this.o=l,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}y(Ws,Ae),n=Ws.prototype,n.open=function(o,l){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=o,this.D=l,this.readyState=1,xi(this)},n.send=function(o){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;let l={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};o&&(l.body=o),(this.H||a).fetch(new Request(this.D,l)).then(this.Pa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,Di(this)),this.readyState=0},n.Pa=function(o){if(this.g&&(this.l=o,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=o.headers,this.readyState=2,xi(this)),this.g&&(this.readyState=3,xi(this),this.g)))if(this.responseType==="arraybuffer")o.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof a.ReadableStream<"u"&&"body"in o){if(this.j=o.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;$d(this)}else o.text().then(this.Oa.bind(this),this.ga.bind(this))};function $d(o){o.j.read().then(o.Ma.bind(o)).catch(o.ga.bind(o))}n.Ma=function(o){if(this.g){if(this.o&&o.value)this.response.push(o.value);else if(!this.o){var l=o.value?o.value:new Uint8Array(0);(l=this.B.decode(l,{stream:!o.done}))&&(this.response=this.responseText+=l)}o.done?Di(this):xi(this),this.readyState==3&&$d(this)}},n.Oa=function(o){this.g&&(this.response=this.responseText=o,Di(this))},n.Na=function(o){this.g&&(this.response=o,Di(this))},n.ga=function(){this.g&&Di(this)};function Di(o){o.readyState=4,o.l=null,o.j=null,o.B=null,xi(o)}n.setRequestHeader=function(o,l){this.A.append(o,l)},n.getResponseHeader=function(o){return this.h&&this.h.get(o.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";let o=[],l=this.h.entries();for(var p=l.next();!p.done;)p=p.value,o.push(p[0]+": "+p[1]),p=l.next();return o.join(`\r
`)};function xi(o){o.onreadystatechange&&o.onreadystatechange.call(o)}Object.defineProperty(Ws.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(o){this.m=o?"include":"same-origin"}});function Kd(o){let l="";return ne(o,function(p,E){l+=E,l+=":",l+=p,l+=`\r
`}),l}function dc(o,l,p){e:{for(E in p){var E=!1;break e}E=!0}E||(p=Kd(p),typeof o=="string"?p!=null&&Ai(p):Ve(o,l,p))}function Be(o){Ae.call(this),this.headers=new Map,this.L=o||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}y(Be,Ae);var S_=/^https?$/i,R_=["POST","PUT"];n=Be.prototype,n.Fa=function(o){this.H=o},n.ea=function(o,l,p,E){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+o);l=l?l.toUpperCase():"GET",this.D=o,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():Rd.g(),this.g.onreadystatechange=b(h(this.Ca,this));try{this.B=!0,this.g.open(l,String(o),!0),this.B=!1}catch(M){Wd(this,M);return}if(o=p||"",p=new Map(this.headers),E)if(Object.getPrototypeOf(E)===Object.prototype)for(var C in E)p.set(C,E[C]);else if(typeof E.keys=="function"&&typeof E.get=="function")for(let M of E.keys())p.set(M,E.get(M));else throw Error("Unknown input type for opt_headers: "+String(E));E=Array.from(p.keys()).find(M=>M.toLowerCase()=="content-type"),C=a.FormData&&o instanceof a.FormData,!(Array.prototype.indexOf.call(R_,l,void 0)>=0)||E||C||p.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[M,W]of p)this.g.setRequestHeader(M,W);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(o),this.v=!1}catch(M){Wd(this,M)}};function Wd(o,l){o.h=!1,o.g&&(o.j=!0,o.g.abort(),o.j=!1),o.l=l,o.o=5,Hd(o),Hs(o)}function Hd(o){o.A||(o.A=!0,Oe(o,"complete"),Oe(o,"error"))}n.abort=function(o){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=o||7,Oe(this,"complete"),Oe(this,"abort"),Hs(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Hs(this,!0)),Be.Z.N.call(this)},n.Ca=function(){this.u||(this.B||this.v||this.j?Qd(this):this.Xa())},n.Xa=function(){Qd(this)};function Qd(o){if(o.h&&typeof s<"u"){if(o.v&&wn(o)==4)setTimeout(o.Ca.bind(o),0);else if(Oe(o,"readystatechange"),wn(o)==4){o.h=!1;try{let M=o.ca();e:switch(M){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var l=!0;break e;default:l=!1}var p;if(!(p=l)){var E;if(E=M===0){let W=String(o.D).match(Fd)[1]||null;!W&&a.self&&a.self.location&&(W=a.self.location.protocol.slice(0,-1)),E=!S_.test(W?W.toLowerCase():"")}p=E}if(p)Oe(o,"complete"),Oe(o,"success");else{o.o=6;try{var C=wn(o)>2?o.g.statusText:""}catch{C=""}o.l=C+" ["+o.ca()+"]",Hd(o)}}finally{Hs(o)}}}}function Hs(o,l){if(o.g){o.m&&(clearTimeout(o.m),o.m=null);let p=o.g;o.g=null,l||Oe(o,"ready");try{p.onreadystatechange=null}catch{}}}n.isActive=function(){return!!this.g};function wn(o){return o.g?o.g.readyState:0}n.ca=function(){try{return wn(this)>2?this.g.status:-1}catch{return-1}},n.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.La=function(o){if(this.g){var l=this.g.responseText;return o&&l.indexOf(o)==0&&(l=l.substring(o.length)),bt(l)}};function Jd(o){try{if(!o.g)return null;if("response"in o.g)return o.g.response;switch(o.F){case"":case"text":return o.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in o.g)return o.g.mozResponseArrayBuffer}return null}catch{return null}}function P_(o){let l={};o=(o.g&&wn(o)>=2&&o.g.getAllResponseHeaders()||"").split(`\r
`);for(let E=0;E<o.length;E++){if(T(o[E]))continue;var p=d_(o[E]);let C=p[0];if(p=p[1],typeof p!="string")continue;p=p.trim();let M=l[C]||[];l[C]=M,M.push(p)}se(l,function(E){return E.join(", ")})}n.ya=function(){return this.o},n.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function Oi(o,l,p){return p&&p.internalChannelParams&&p.internalChannelParams[o]||l}function Yd(o){this.za=0,this.i=[],this.j=new bi,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=Oi("failFast",!1,o),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=Oi("baseRetryDelayMs",5e3,o),this.Za=Oi("retryDelaySeedMs",1e4,o),this.Ta=Oi("forwardChannelMaxRetries",2,o),this.va=Oi("forwardChannelRequestTimeoutMs",2e4,o),this.ma=o&&o.xmlHttpFactory||void 0,this.Ua=o&&o.Rb||void 0,this.Aa=o&&o.useFetchStreams||!1,this.O=void 0,this.L=o&&o.supportsCrossDomainXhr||!1,this.M="",this.h=new xd(o&&o.concurrentRequestLimit),this.Ba=new A_,this.S=o&&o.fastHandshake||!1,this.R=o&&o.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=o&&o.Pb||!1,o&&o.ua&&this.j.ua(),o&&o.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&o&&o.detectBufferingProxy||!1,this.ia=void 0,o&&o.longPollingTimeout&&o.longPollingTimeout>0&&(this.ia=o.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}n=Yd.prototype,n.ka=8,n.I=1,n.connect=function(o,l,p,E){at(0),this.W=o,this.H=l||{},p&&E!==void 0&&(this.H.OSID=p,this.H.OAID=E),this.F=this.X,this.J=af(this,null,this.W),Js(this)};function fc(o){if(Xd(o),o.I==3){var l=o.V++,p=Ut(o.J);if(Ve(p,"SID",o.M),Ve(p,"RID",l),Ve(p,"TYPE","terminate"),Vi(o,p),l=new gn(o,o.j,l),l.M=2,l.A=$s(Ut(p)),p=!1,a.navigator&&a.navigator.sendBeacon)try{p=a.navigator.sendBeacon(l.A.toString(),"")}catch{}!p&&a.Image&&(new Image().src=l.A,p=!0),p||(l.g=cf(l.j,null),l.g.ea(l.A)),l.F=Date.now(),Gs(l)}of(o)}function Qs(o){o.g&&(mc(o),o.g.cancel(),o.g=null)}function Xd(o){Qs(o),o.v&&(a.clearTimeout(o.v),o.v=null),Ys(o),o.h.cancel(),o.m&&(typeof o.m=="number"&&a.clearTimeout(o.m),o.m=null)}function Js(o){if(!Od(o.h)&&!o.m){o.m=!0;var l=o.Ea;x||d(),I||(x(),I=!0),m.add(l,o),o.D=0}}function k_(o,l){return Vd(o.h)>=o.h.j-(o.m?1:0)?!1:o.m?(o.i=l.G.concat(o.i),!0):o.I==1||o.I==2||o.D>=(o.Sa?0:o.Ta)?!1:(o.m=Ti(h(o.Ea,o,l),sf(o,o.D)),o.D++,!0)}n.Ea=function(o){if(this.m)if(this.m=null,this.I==1){if(!o){this.V=Math.floor(Math.random()*1e5),o=this.V++;let C=new gn(this,this.j,o),M=this.o;if(this.U&&(M?(M=Z(M),be(M,this.U)):M=this.U),this.u!==null||this.R||(C.J=M,M=null),this.S)e:{for(var l=0,p=0;p<this.i.length;p++){t:{var E=this.i[p];if("__data__"in E.map&&(E=E.map.__data__,typeof E=="string")){E=E.length;break t}E=void 0}if(E===void 0)break;if(l+=E,l>4096){l=p;break e}if(l===4096||p===this.i.length-1){l=p+1;break e}}l=1e3}else l=1e3;l=ef(this,C,l),p=Ut(this.J),Ve(p,"RID",o),Ve(p,"CVER",22),this.G&&Ve(p,"X-HTTP-Session-Id",this.G),Vi(this,p),M&&(this.R?l="headers="+Ai(Kd(M))+"&"+l:this.u&&dc(p,this.u,M)),lc(this.h,C),this.Ra&&Ve(p,"TYPE","init"),this.S?(Ve(p,"$req",l),Ve(p,"SID","null"),C.U=!0,oc(C,p,null)):oc(C,p,l),this.I=2}}else this.I==3&&(o?Zd(this,o):this.i.length==0||Od(this.h)||Zd(this))};function Zd(o,l){var p;l?p=l.l:p=o.V++;let E=Ut(o.J);Ve(E,"SID",o.M),Ve(E,"RID",p),Ve(E,"AID",o.K),Vi(o,E),o.u&&o.o&&dc(E,o.u,o.o),p=new gn(o,o.j,p,o.D+1),o.u===null&&(p.J=o.o),l&&(o.i=l.G.concat(o.i)),l=ef(o,p,1e3),p.H=Math.round(o.va*.5)+Math.round(o.va*.5*Math.random()),lc(o.h,p),oc(p,E,l)}function Vi(o,l){o.H&&ne(o.H,function(p,E){Ve(l,E,p)}),o.l&&ne({},function(p,E){Ve(l,E,p)})}function ef(o,l,p){p=Math.min(o.i.length,p);let E=o.l?h(o.l.Ka,o.l,o):null;e:{var C=o.i;let me=-1;for(;;){let He=["count="+p];me==-1?p>0?(me=C[0].g,He.push("ofs="+me)):me=0:He.push("ofs="+me);let ke=!0;for(let Ye=0;Ye<p;Ye++){var M=C[Ye].g;let Bt=C[Ye].map;if(M-=me,M<0)me=Math.max(0,C[Ye].g-100),ke=!1;else try{M="req"+M+"_"||"";try{var W=Bt instanceof Map?Bt:Object.entries(Bt);for(let[Qn,In]of W){let vn=In;c(In)&&(vn=Ft(In)),He.push(M+Qn+"="+encodeURIComponent(vn))}}catch(Qn){throw He.push(M+"type="+encodeURIComponent("_badmap")),Qn}}catch{E&&E(Bt)}}if(ke){W=He.join("&");break e}}W=void 0}return o=o.i.splice(0,p),l.G=o,W}function tf(o){if(!o.g&&!o.v){o.Y=1;var l=o.Da;x||d(),I||(x(),I=!0),m.add(l,o),o.A=0}}function pc(o){return o.g||o.v||o.A>=3?!1:(o.Y++,o.v=Ti(h(o.Da,o),sf(o,o.A)),o.A++,!0)}n.Da=function(){if(this.v=null,nf(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var o=4*this.T;this.j.info("BP detection timer enabled: "+o),this.B=Ti(h(this.Wa,this),o)}},n.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,at(10),Qs(this),nf(this))};function mc(o){o.B!=null&&(a.clearTimeout(o.B),o.B=null)}function nf(o){o.g=new gn(o,o.j,"rpc",o.Y),o.u===null&&(o.g.J=o.o),o.g.P=0;var l=Ut(o.na);Ve(l,"RID","rpc"),Ve(l,"SID",o.M),Ve(l,"AID",o.K),Ve(l,"CI",o.F?"0":"1"),!o.F&&o.ia&&Ve(l,"TO",o.ia),Ve(l,"TYPE","xmlhttp"),Vi(o,l),o.u&&o.o&&dc(l,o.u,o.o),o.O&&(o.g.H=o.O);var p=o.g;o=o.ba,p.M=1,p.A=$s(Ut(l)),p.u=null,p.R=!0,Cd(p,o)}n.Va=function(){this.C!=null&&(this.C=null,Qs(this),pc(this),at(19))};function Ys(o){o.C!=null&&(a.clearTimeout(o.C),o.C=null)}function rf(o,l){var p=null;if(o.g==l){Ys(o),mc(o),o.g=null;var E=2}else if(uc(o.h,l))p=l.G,Md(o.h,l),E=1;else return;if(o.I!=0){if(l.o)if(E==1){p=l.u?l.u.length:0,l=Date.now()-l.F;var C=o.D;E=js(),Oe(E,new Ad(E,p)),Js(o)}else tf(o);else if(C=l.m,C==3||C==0&&l.X>0||!(E==1&&k_(o,l)||E==2&&pc(o)))switch(p&&p.length>0&&(l=o.h,l.i=l.i.concat(p)),C){case 1:Hn(o,5);break;case 4:Hn(o,10);break;case 3:Hn(o,6);break;default:Hn(o,2)}}}function sf(o,l){let p=o.Qa+Math.floor(Math.random()*o.Za);return o.isActive()||(p*=2),p*l}function Hn(o,l){if(o.j.info("Error code "+l),l==2){var p=h(o.bb,o),E=o.Ua;let C=!E;E=new yn(E||"//www.google.com/images/cleardot.gif"),a.location&&a.location.protocol=="http"||Ri(E,"https"),$s(E),C?T_(E.toString(),p):b_(E.toString(),p)}else at(2);o.I=0,o.l&&o.l.pa(l),of(o),Xd(o)}n.bb=function(o){o?(this.j.info("Successfully pinged google.com"),at(2)):(this.j.info("Failed to ping google.com"),at(1))};function of(o){if(o.I=0,o.ja=[],o.l){let l=Ld(o.h);(l.length!=0||o.i.length!=0)&&(S(o.ja,l),S(o.ja,o.i),o.h.i.length=0,A(o.i),o.i.length=0),o.l.oa()}}function af(o,l,p){var E=p instanceof yn?Ut(p):new yn(p);if(E.g!="")l&&(E.g=l+"."+E.g),Pi(E,E.u);else{var C=a.location;E=C.protocol,l=l?l+"."+C.hostname:C.hostname,C=+C.port;let M=new yn(null);E&&Ri(M,E),l&&(M.g=l),C&&Pi(M,C),p&&(M.h=p),E=M}return p=o.G,l=o.wa,p&&l&&Ve(E,p,l),Ve(E,"VER",o.ka),Vi(o,E),E}function cf(o,l,p){if(l&&!o.L)throw Error("Can't create secondary domain capable XhrIo object.");return l=o.Aa&&!o.ma?new Be(new Ks({ab:p})):new Be(o.ma),l.Fa(o.L),l}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function uf(){}n=uf.prototype,n.ra=function(){},n.qa=function(){},n.pa=function(){},n.oa=function(){},n.isActive=function(){return!0},n.Ka=function(){};function Xs(){}Xs.prototype.g=function(o,l){return new ft(o,l)};function ft(o,l){Ae.call(this),this.g=new Yd(l),this.l=o,this.h=l&&l.messageUrlParams||null,o=l&&l.messageHeaders||null,l&&l.clientProtocolHeaderRequired&&(o?o["X-Client-Protocol"]="webchannel":o={"X-Client-Protocol":"webchannel"}),this.g.o=o,o=l&&l.initMessageHeaders||null,l&&l.messageContentType&&(o?o["X-WebChannel-Content-Type"]=l.messageContentType:o={"X-WebChannel-Content-Type":l.messageContentType}),l&&l.sa&&(o?o["X-WebChannel-Client-Profile"]=l.sa:o={"X-WebChannel-Client-Profile":l.sa}),this.g.U=o,(o=l&&l.Qb)&&!T(o)&&(this.g.u=o),this.A=l&&l.supportsCrossDomainXhr||!1,this.v=l&&l.sendRawJson||!1,(l=l&&l.httpSessionIdParam)&&!T(l)&&(this.g.G=l,o=this.h,o!==null&&l in o&&(o=this.h,l in o&&delete o[l])),this.j=new kr(this)}y(ft,Ae),ft.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},ft.prototype.close=function(){fc(this.g)},ft.prototype.o=function(o){var l=this.g;if(typeof o=="string"){var p={};p.__data__=o,o=p}else this.v&&(p={},p.__data__=Ft(o),o=p);l.i.push(new m_(l.Ya++,o)),l.I==3&&Js(l)},ft.prototype.N=function(){this.g.l=null,delete this.j,fc(this.g),delete this.g,ft.Z.N.call(this)};function lf(o){nc.call(this),o.__headers__&&(this.headers=o.__headers__,this.statusCode=o.__status__,delete o.__headers__,delete o.__status__);var l=o.__sm__;if(l){e:{for(let p in l){o=p;break e}o=void 0}(this.i=o)&&(o=this.i,l=l!==null&&o in l?l[o]:void 0),this.data=l}else this.data=o}y(lf,nc);function hf(){rc.call(this),this.status=1}y(hf,rc);function kr(o){this.g=o}y(kr,uf),kr.prototype.ra=function(){Oe(this.g,"a")},kr.prototype.qa=function(o){Oe(this.g,new lf(o))},kr.prototype.pa=function(o){Oe(this.g,new hf)},kr.prototype.oa=function(){Oe(this.g,"b")},Xs.prototype.createWebChannel=Xs.prototype.g,ft.prototype.send=ft.prototype.o,ft.prototype.open=ft.prototype.m,ft.prototype.close=ft.prototype.close,bu=tn.createWebChannelTransport=function(){return new Xs},Tu=tn.getStatEventTarget=function(){return js()},Eu=tn.Event=$n,Vo=tn.Stat={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},zs.NO_ERROR=0,zs.TIMEOUT=8,zs.HTTP_ERROR=6,is=tn.ErrorCode=zs,Sd.COMPLETE="complete",vu=tn.EventType=Sd,vd.EventType=vi,vi.OPEN="a",vi.CLOSE="b",vi.ERROR="c",vi.MESSAGE="d",Ae.prototype.listen=Ae.prototype.J,Fr=tn.WebChannel=vd,pv=tn.FetchXmlHttpFactory=Ks,Be.prototype.listenOnce=Be.prototype.K,Be.prototype.getLastError=Be.prototype.Ha,Be.prototype.getLastErrorCode=Be.prototype.ya,Be.prototype.getStatus=Be.prototype.ca,Be.prototype.getResponseJson=Be.prototype.La,Be.prototype.getResponseText=Be.prototype.la,Be.prototype.send=Be.prototype.ea,Be.prototype.setWithCredentials=Be.prototype.Fa,Iu=tn.XhrIo=Be}).apply(typeof Oo<"u"?Oo:typeof self<"u"?self:typeof window<"u"?window:{});var xp="@firebase/firestore",Op="4.9.2";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var li="12.3.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var lr=new En("@firebase/firestore");function Ur(){return lr.logLevel}function X(n,...e){if(lr.logLevel<=ye.DEBUG){let t=e.map(mh);lr.debug(`Firestore (${li}): ${n}`,...t)}}function rn(n,...e){if(lr.logLevel<=ye.ERROR){let t=e.map(mh);lr.error(`Firestore (${li}): ${n}`,...t)}}function Kr(n,...e){if(lr.logLevel<=ye.WARN){let t=e.map(mh);lr.warn(`Firestore (${li}): ${n}`,...t)}}function mh(n){if(typeof n=="string")return n;try{/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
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
 */function oe(n,e,t){let r="Unexpected state";typeof e=="string"?r=e:t=e,bm(n,r,t)}function bm(n,e,t){let r=`FIRESTORE (${li}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{r+=" CONTEXT: "+JSON.stringify(t)}catch{r+=" CONTEXT: "+t}throw rn(r),new Error(r)}function Ee(n,e,t,r){let i="Unexpected state";typeof t=="string"?i=t:r=t,n||bm(e,i,r)}function he(n,e){return n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var q={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},Q=class extends pt{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var jo=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},ku=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(Ze.UNAUTHENTICATED)))}shutdown(){}},Cu=class{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable((()=>t(this.token.user)))}shutdown(){this.changeListener=null}},Nu=class{constructor(e){this.t=e,this.currentUser=Ze.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){Ee(this.o===void 0,42304);let r=this.i,i=u=>this.i!==r?(r=this.i,t(u)):Promise.resolve(),s=new kt;this.o=()=>{this.i++,this.currentUser=this.u(),s.resolve(),s=new kt,e.enqueueRetryable((()=>i(this.currentUser)))};let a=()=>{let u=s;e.enqueueRetryable((async()=>{await u.promise,await i(this.currentUser)}))},c=u=>{X("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.o&&(this.auth.addAuthTokenListener(this.o),a())};this.t.onInit((u=>c(u))),setTimeout((()=>{if(!this.auth){let u=this.t.getImmediate({optional:!0});u?c(u):(X("FirebaseAuthCredentialsProvider","Auth not yet detected"),s.resolve(),s=new kt)}}),0),a()}getToken(){let e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then((r=>this.i!==e?(X("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(Ee(typeof r.accessToken=="string",31837,{l:r}),new jo(r.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){let e=this.auth&&this.auth.getUid();return Ee(e===null||typeof e=="string",2055,{h:e}),new Ze(e)}},Du=class{constructor(e,t,r){this.P=e,this.T=t,this.I=r,this.type="FirstParty",this.user=Ze.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);let e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}},xu=class{constructor(e,t,r){this.P=e,this.T=t,this.I=r}getToken(){return Promise.resolve(new Du(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable((()=>t(Ze.FIRST_PARTY)))}shutdown(){}invalidateToken(){}},zo=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},Ou=class{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,St(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){Ee(this.o===void 0,3512);let r=s=>{s.error!=null&&X("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${s.error.message}`);let a=s.token!==this.m;return this.m=s.token,X("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(s.token):Promise.resolve()};this.o=s=>{e.enqueueRetryable((()=>r(s)))};let i=s=>{X("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=s,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit((s=>i(s))),setTimeout((()=>{if(!this.appCheck){let s=this.V.getImmediate({optional:!0});s?i(s):X("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.p)return Promise.resolve(new zo(this.p));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((t=>t?(Ee(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new zo(t.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function mv(n){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let r=0;r<n;r++)t[r]=Math.floor(256*Math.random());return t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ds=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),r="";for(;r.length<20;){let i=mv(40);for(let s=0;s<i.length;++s)r.length<20&&i[s]<t&&(r+=e.charAt(i[s]%62))}return r}};function _e(n,e){return n<e?-1:n>e?1:0}function Vu(n,e){let t=Math.min(n.length,e.length);for(let r=0;r<t;r++){let i=n.charAt(r),s=e.charAt(r);if(i!==s)return Au(i)===Au(s)?_e(i,s):Au(i)?1:-1}return _e(n.length,e.length)}var gv=55296,yv=57343;function Au(n){let e=n.charCodeAt(0);return e>=gv&&e<=yv}function Wr(n,e,t){return n.length===e.length&&n.every(((r,i)=>t(r,e[i])))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vp="__name__",Go=class n{constructor(e,t,r){t===void 0?t=0:t>e.length&&oe(637,{offset:t,range:e.length}),r===void 0?r=e.length-t:r>e.length-t&&oe(1746,{length:r,range:e.length-t}),this.segments=e,this.offset=t,this.len=r}get length(){return this.len}isEqual(e){return n.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof n?e.forEach((r=>{t.push(r)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,r=this.limit();t<r;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let r=Math.min(e.length,t.length);for(let i=0;i<r;i++){let s=n.compareSegments(e.get(i),t.get(i));if(s!==0)return s}return _e(e.length,t.length)}static compareSegments(e,t){let r=n.isNumericId(e),i=n.isNumericId(t);return r&&!i?-1:!r&&i?1:r&&i?n.extractNumericId(e).compare(n.extractNumericId(t)):Vu(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return en.fromString(e.substring(4,e.length-2))}},xe=class n extends Go{construct(e,t,r){return new n(e,t,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let r of e){if(r.indexOf("//")>=0)throw new Q(q.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);t.push(...r.split("/").filter((i=>i.length>0)))}return new n(t)}static emptyPath(){return new n([])}},_v=/^[_a-zA-Z][_a-zA-Z0-9]*$/,gt=class n extends Go{construct(e,t,r){return new n(e,t,r)}static isValidIdentifier(e){return _v.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),n.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Vp}static keyField(){return new n([Vp])}static fromServerFormat(e){let t=[],r="",i=0,s=()=>{if(r.length===0)throw new Q(q.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(r),r=""},a=!1;for(;i<e.length;){let c=e[i];if(c==="\\"){if(i+1===e.length)throw new Q(q.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let u=e[i+1];if(u!=="\\"&&u!=="."&&u!=="`")throw new Q(q.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=u,i+=2}else c==="`"?(a=!a,i++):c!=="."||a?(r+=c,i++):(s(),i++)}if(s(),a)throw new Q(q.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new n(t)}static emptyPath(){return new n([])}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ae=class n{constructor(e){this.path=e}static fromPath(e){return new n(xe.fromString(e))}static fromName(e){return new n(xe.fromString(e).popFirst(5))}static empty(){return new n(xe.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&xe.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return xe.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new n(new xe(e.slice()))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Am(n,e,t){if(!t)throw new Q(q.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function wv(n,e,t,r){if(e===!0&&r===!0)throw new Q(q.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function Mp(n){if(!ae.isDocumentKey(n))throw new Q(q.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function Lp(n){if(ae.isDocumentKey(n))throw new Q(q.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function Sm(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function Ta(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{let e=(function(r){return r.constructor?r.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":oe(12329,{type:typeof n})}function Ct(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new Q(q.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=Ta(n);throw new Q(q.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}/**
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
 */function We(n,e){let t={typeString:n};return e&&(t.value=e),t}function Rs(n,e){if(!Sm(n))throw new Q(q.INVALID_ARGUMENT,"JSON must be an object");let t;for(let r in e)if(e[r]){let i=e[r].typeString,s="value"in e[r]?{value:e[r].value}:void 0;if(!(r in n)){t=`JSON missing required field: '${r}'`;break}let a=n[r];if(i&&typeof a!==i){t=`JSON field '${r}' must be a ${i}.`;break}if(s!==void 0&&a!==s.value){t=`Expected '${r}' field to equal '${s.value}'`;break}}if(t)throw new Q(q.INVALID_ARGUMENT,t);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fp=-62135596800,Up=1e6,Se=class n{static now(){return n.fromMillis(Date.now())}static fromDate(e){return n.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),r=Math.floor((e-1e3*t)*Up);return new n(t,r)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new Q(q.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new Q(q.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<Fp)throw new Q(q.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new Q(q.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Up}_compareTo(e){return this.seconds===e.seconds?_e(this.nanoseconds,e.nanoseconds):_e(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:n._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Rs(e,n._jsonSchema))return new n(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-Fp;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};Se._jsonSchemaVersion="firestore/timestamp/1.0",Se._jsonSchema={type:We("string",Se._jsonSchemaVersion),seconds:We("number"),nanoseconds:We("number")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ue=class n{static fromTimestamp(e){return new n(e)}static min(){return new n(new Se(0,0))}static max(){return new n(new Se(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};/**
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
 */var fs=-1,Mu=class{constructor(e,t,r,i){this.indexId=e,this.collectionGroup=t,this.fields=r,this.indexState=i}};Mu.UNKNOWN_ID=-1;function Iv(n,e){let t=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,i=ue.fromTimestamp(r===1e9?new Se(t+1,0):new Se(t,r));return new hr(i,ae.empty(),e)}function vv(n){return new hr(n.readTime,n.key,fs)}var hr=class n{constructor(e,t,r){this.readTime=e,this.documentKey=t,this.largestBatchId=r}static min(){return new n(ue.min(),ae.empty(),fs)}static max(){return new n(ue.max(),ae.empty(),fs)}};function Ev(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=ae.comparator(n.documentKey,e.documentKey),t!==0?t:_e(n.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Tv="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",Lu=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function hi(n){if(n.code!==q.FAILED_PRECONDITION||n.message!==Tv)throw n;X("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var z=class n{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)}),(t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)}))}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&oe(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new n(((r,i)=>{this.nextCallback=s=>{this.wrapSuccess(e,s).next(r,i)},this.catchCallback=s=>{this.wrapFailure(t,s).next(r,i)}}))}toPromise(){return new Promise(((e,t)=>{this.next(e,t)}))}wrapUserFunction(e){try{let t=e();return t instanceof n?t:n.resolve(t)}catch(t){return n.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction((()=>e(t))):n.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction((()=>e(t))):n.reject(t)}static resolve(e){return new n(((t,r)=>{t(e)}))}static reject(e){return new n(((t,r)=>{r(e)}))}static waitFor(e){return new n(((t,r)=>{let i=0,s=0,a=!1;e.forEach((c=>{++i,c.next((()=>{++s,a&&s===i&&t()}),(u=>r(u)))})),a=!0,s===i&&t()}))}static or(e){let t=n.resolve(!1);for(let r of e)t=t.next((i=>i?n.resolve(i):r()));return t}static forEach(e,t){let r=[];return e.forEach(((i,s)=>{r.push(t.call(this,i,s))})),this.waitFor(r)}static mapArray(e,t){return new n(((r,i)=>{let s=e.length,a=new Array(s),c=0;for(let u=0;u<s;u++){let h=u;t(e[h]).next((g=>{a[h]=g,++c,c===s&&r(a)}),(g=>i(g)))}}))}static doWhile(e,t){return new n(((r,i)=>{let s=()=>{e()===!0?t().next((()=>{s()}),i):r()};s()}))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bv(n){let e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function di(n){return n.name==="IndexedDbTransactionError"}/**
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
 */var Hr=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=r=>this.ae(r),this.ue=r=>t.writeSequenceNumber(r))}ae(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.ue&&this.ue(e),e}};Hr.ce=-1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gh=-1;function Ps(n){return n==null}function ps(n){return n===0&&1/n==-1/0}function Av(n){return typeof n=="number"&&Number.isInteger(n)&&!ps(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Rm="";function Sv(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=Bp(e)),e=Rv(n.get(t),e);return Bp(e)}function Rv(n,e){let t=e,r=n.length;for(let i=0;i<r;i++){let s=n.charAt(i);switch(s){case"\0":t+="";break;case Rm:t+="";break;default:t+=s}}return t}function Bp(n){return n+Rm+""}/**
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
 */var Pv="remoteDocuments",Pm="owner";var km="mutationQueues";var Cm="mutations";/**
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
 */var Nm="documentMutations",kv="remoteDocumentsV14";var Dm="remoteDocumentGlobal";var xm="targets";var Om="targetDocuments";var Vm="targetGlobal",Mm="collectionParents";var Lm="clientMetadata";var Fm="bundles";var Um="namedQueries";var Cv="indexConfiguration";var Nv="indexState";var Dv="indexEntries";var Bm="documentOverlays";var xv="globals";var Ov=[km,Cm,Nm,Pv,xm,Pm,Vm,Om,Lm,Dm,Mm,Fm,Um],wA=[...Ov,Bm],Vv=[km,Cm,Nm,kv,xm,Pm,Vm,Om,Lm,Dm,Mm,Fm,Um,Bm],Mv=Vv,Lv=[...Mv,Cv,Nv,Dv];var IA=[...Lv,xv];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */function qp(n){let e=0;for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function Mn(n,e){for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function qm(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qe=class n{constructor(e,t){this.comparator=e,this.root=t||zt.EMPTY}insert(e,t){return new n(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,zt.BLACK,null,null))}remove(e){return new n(this.comparator,this.root.remove(e,this.comparator).copy(null,null,zt.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let r=this.comparator(e,t.key);if(r===0)return t.value;r<0?t=t.left:r>0&&(t=t.right)}return null}indexOf(e){let t=0,r=this.root;for(;!r.isEmpty();){let i=this.comparator(e,r.key);if(i===0)return t+r.left.size;i<0?r=r.left:(t+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((t,r)=>(e(t,r),!1)))}toString(){let e=[];return this.inorderTraversal(((t,r)=>(e.push(`${t}:${r}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new zr(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new zr(this.root,e,this.comparator,!1)}getReverseIterator(){return new zr(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new zr(this.root,e,this.comparator,!0)}},zr=class{constructor(e,t,r,i){this.isReverse=i,this.nodeStack=[];let s=1;for(;!e.isEmpty();)if(s=t?r(e.key,t):1,t&&i&&(s*=-1),s<0)e=this.isReverse?e.left:e.right;else{if(s===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},zt=class n{constructor(e,t,r,i,s){this.key=e,this.value=t,this.color=r??n.RED,this.left=i??n.EMPTY,this.right=s??n.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,r,i,s){return new n(e??this.key,t??this.value,r??this.color,i??this.left,s??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,r){let i=this,s=r(e,i.key);return i=s<0?i.copy(null,null,null,i.left.insert(e,t,r),null):s===0?i.copy(null,t,null,null,null):i.copy(null,null,null,null,i.right.insert(e,t,r)),i.fixUp()}removeMin(){if(this.left.isEmpty())return n.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let r,i=this;if(t(e,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(e,t),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),t(e,i.key)===0){if(i.right.isEmpty())return n.EMPTY;r=i.right.min(),i=i.copy(r.key,r.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(e,t))}return i.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,n.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,n.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw oe(43730,{key:this.key,value:this.value});if(this.right.isRed())throw oe(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw oe(27949);return e+(this.isRed()?0:1)}};zt.EMPTY=null,zt.RED=!0,zt.BLACK=!1;zt.EMPTY=new class{constructor(){this.size=0}get key(){throw oe(57766)}get value(){throw oe(16141)}get color(){throw oe(16727)}get left(){throw oe(29726)}get right(){throw oe(36894)}copy(e,t,r,i,s){return this}insert(e,t,r){return new zt(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var et=class n{constructor(e){this.comparator=e,this.data=new qe(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((t,r)=>(e(t),!1)))}forEachInRange(e,t){let r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){let i=r.getNext();if(this.comparator(i.key,e[1])>=0)return;t(i.key)}}forEachWhile(e,t){let r;for(r=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new $o(this.data.getIterator())}getIteratorFrom(e){return new $o(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach((r=>{t=t.add(r)})),t}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.data.getIterator(),r=e.data.getIterator();for(;t.hasNext();){let i=t.getNext().key,s=r.getNext().key;if(this.comparator(i,s)!==0)return!1}return!0}toArray(){let e=[];return this.forEach((t=>{e.push(t)})),e}toString(){let e=[];return this.forEach((t=>e.push(t))),"SortedSet("+e.toString()+")"}copy(e){let t=new n(this.comparator);return t.data=e,t}},$o=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Pt=class n{constructor(e){this.fields=e,e.sort(gt.comparator)}static empty(){return new n([])}unionWith(e){let t=new et(gt.comparator);for(let r of this.fields)t=t.add(r);for(let r of e)t=t.add(r);return new n(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Wr(this.fields,e.fields,((t,r)=>t.isEqual(r)))}};/**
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
 */var Ko=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var st=class n{constructor(e){this.binaryString=e}static fromBase64String(e){let t=(function(i){try{return atob(i)}catch(s){throw typeof DOMException<"u"&&s instanceof DOMException?new Ko("Invalid base64 string: "+s):s}})(e);return new n(t)}static fromUint8Array(e){let t=(function(i){let s="";for(let a=0;a<i.length;++a)s+=String.fromCharCode(i[a]);return s})(e);return new n(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){let r=new Uint8Array(t.length);for(let i=0;i<t.length;i++)r[i]=t.charCodeAt(i);return r})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return _e(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};st.EMPTY_BYTE_STRING=new st("");var Fv=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function sn(n){if(Ee(!!n,39018),typeof n=="string"){let e=0,t=Fv.exec(n);if(Ee(!!t,46558,{timestamp:n}),t[1]){let i=t[1];i=(i+"000000000").substr(0,9),e=Number(i)}let r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:Ue(n.seconds),nanos:Ue(n.nanos)}}function Ue(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function on(n){return typeof n=="string"?st.fromBase64String(n):st.fromUint8Array(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jm="server_timestamp",zm="__type__",Gm="__previous_value__",$m="__local_write_time__";function yh(n){return(n?.mapValue?.fields||{})[zm]?.stringValue===jm}function ba(n){let e=n.mapValue.fields[Gm];return yh(e)?ba(e):e}function ms(n){let e=sn(n.mapValue.fields[$m].timestampValue);return new Se(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fu=class{constructor(e,t,r,i,s,a,c,u,h,g){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=i,this.ssl=s,this.forceLongPolling=a,this.autoDetectLongPolling=c,this.longPollingOptions=u,this.useFetchStreams=h,this.isUsingEmulator=g}},Wo="(default)",Ho=class n{constructor(e,t){this.projectId=e,this.database=t||Wo}static empty(){return new n("","")}get isDefaultDatabase(){return this.database===Wo}isEqual(e){return e instanceof n&&e.projectId===this.projectId&&e.database===this.database}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _h="__type__",Km="__max__",Mo={mapValue:{fields:{__type__:{stringValue:Km}}}},wh="__vector__",Qr="value";function Dn(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?yh(n)?4:Hm(n)?9007199254740991:Wm(n)?10:11:oe(28295,{value:n})}function $t(n,e){if(n===e)return!0;let t=Dn(n);if(t!==Dn(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return ms(n).isEqual(ms(e));case 3:return(function(i,s){if(typeof i.timestampValue=="string"&&typeof s.timestampValue=="string"&&i.timestampValue.length===s.timestampValue.length)return i.timestampValue===s.timestampValue;let a=sn(i.timestampValue),c=sn(s.timestampValue);return a.seconds===c.seconds&&a.nanos===c.nanos})(n,e);case 5:return n.stringValue===e.stringValue;case 6:return(function(i,s){return on(i.bytesValue).isEqual(on(s.bytesValue))})(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return(function(i,s){return Ue(i.geoPointValue.latitude)===Ue(s.geoPointValue.latitude)&&Ue(i.geoPointValue.longitude)===Ue(s.geoPointValue.longitude)})(n,e);case 2:return(function(i,s){if("integerValue"in i&&"integerValue"in s)return Ue(i.integerValue)===Ue(s.integerValue);if("doubleValue"in i&&"doubleValue"in s){let a=Ue(i.doubleValue),c=Ue(s.doubleValue);return a===c?ps(a)===ps(c):isNaN(a)&&isNaN(c)}return!1})(n,e);case 9:return Wr(n.arrayValue.values||[],e.arrayValue.values||[],$t);case 10:case 11:return(function(i,s){let a=i.mapValue.fields||{},c=s.mapValue.fields||{};if(qp(a)!==qp(c))return!1;for(let u in a)if(a.hasOwnProperty(u)&&(c[u]===void 0||!$t(a[u],c[u])))return!1;return!0})(n,e);default:return oe(52216,{left:n})}}function gs(n,e){return(n.values||[]).find((t=>$t(t,e)))!==void 0}function Jr(n,e){if(n===e)return 0;let t=Dn(n),r=Dn(e);if(t!==r)return _e(t,r);switch(t){case 0:case 9007199254740991:return 0;case 1:return _e(n.booleanValue,e.booleanValue);case 2:return(function(s,a){let c=Ue(s.integerValue||s.doubleValue),u=Ue(a.integerValue||a.doubleValue);return c<u?-1:c>u?1:c===u?0:isNaN(c)?isNaN(u)?0:-1:1})(n,e);case 3:return jp(n.timestampValue,e.timestampValue);case 4:return jp(ms(n),ms(e));case 5:return Vu(n.stringValue,e.stringValue);case 6:return(function(s,a){let c=on(s),u=on(a);return c.compareTo(u)})(n.bytesValue,e.bytesValue);case 7:return(function(s,a){let c=s.split("/"),u=a.split("/");for(let h=0;h<c.length&&h<u.length;h++){let g=_e(c[h],u[h]);if(g!==0)return g}return _e(c.length,u.length)})(n.referenceValue,e.referenceValue);case 8:return(function(s,a){let c=_e(Ue(s.latitude),Ue(a.latitude));return c!==0?c:_e(Ue(s.longitude),Ue(a.longitude))})(n.geoPointValue,e.geoPointValue);case 9:return zp(n.arrayValue,e.arrayValue);case 10:return(function(s,a){let c=s.fields||{},u=a.fields||{},h=c[Qr]?.arrayValue,g=u[Qr]?.arrayValue,y=_e(h?.values?.length||0,g?.values?.length||0);return y!==0?y:zp(h,g)})(n.mapValue,e.mapValue);case 11:return(function(s,a){if(s===Mo.mapValue&&a===Mo.mapValue)return 0;if(s===Mo.mapValue)return 1;if(a===Mo.mapValue)return-1;let c=s.fields||{},u=Object.keys(c),h=a.fields||{},g=Object.keys(h);u.sort(),g.sort();for(let y=0;y<u.length&&y<g.length;++y){let b=Vu(u[y],g[y]);if(b!==0)return b;let A=Jr(c[u[y]],h[g[y]]);if(A!==0)return A}return _e(u.length,g.length)})(n.mapValue,e.mapValue);default:throw oe(23264,{he:t})}}function jp(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return _e(n,e);let t=sn(n),r=sn(e),i=_e(t.seconds,r.seconds);return i!==0?i:_e(t.nanos,r.nanos)}function zp(n,e){let t=n.values||[],r=e.values||[];for(let i=0;i<t.length&&i<r.length;++i){let s=Jr(t[i],r[i]);if(s)return s}return _e(t.length,r.length)}function Yr(n){return Uu(n)}function Uu(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(t){let r=sn(t);return`time(${r.seconds},${r.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(t){return on(t).toBase64()})(n.bytesValue):"referenceValue"in n?(function(t){return ae.fromName(t).toString()})(n.referenceValue):"geoPointValue"in n?(function(t){return`geo(${t.latitude},${t.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(t){let r="[",i=!0;for(let s of t.values||[])i?i=!1:r+=",",r+=Uu(s);return r+"]"})(n.arrayValue):"mapValue"in n?(function(t){let r=Object.keys(t.fields||{}).sort(),i="{",s=!0;for(let a of r)s?s=!1:i+=",",i+=`${a}:${Uu(t.fields[a])}`;return i+"}"})(n.mapValue):oe(61005,{value:n})}function Uo(n){switch(Dn(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:let e=ba(n);return e?16+Uo(e):16;case 5:return 2*n.stringValue.length;case 6:return on(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return(function(r){return(r.values||[]).reduce(((i,s)=>i+Uo(s)),0)})(n.arrayValue);case 10:case 11:return(function(r){let i=0;return Mn(r.fields,((s,a)=>{i+=s.length+Uo(a)})),i})(n.mapValue);default:throw oe(13486,{value:n})}}function Gp(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function Bu(n){return!!n&&"integerValue"in n}function Ih(n){return!!n&&"arrayValue"in n}function $p(n){return!!n&&"nullValue"in n}function Kp(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function Bo(n){return!!n&&"mapValue"in n}function Wm(n){return(n?.mapValue?.fields||{})[_h]?.stringValue===wh}function as(n){if(n.geoPointValue)return{geoPointValue:{...n.geoPointValue}};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:{...n.timestampValue}};if(n.mapValue){let e={mapValue:{fields:{}}};return Mn(n.mapValue.fields,((t,r)=>e.mapValue.fields[t]=as(r))),e}if(n.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=as(n.arrayValue.values[t]);return e}return{...n}}function Hm(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===Km}var EA={mapValue:{fields:{[_h]:{stringValue:wh},[Qr]:{arrayValue:{}}}}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ut=class n{constructor(e){this.value=e}static empty(){return new n({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let r=0;r<e.length-1;++r)if(t=(t.mapValue.fields||{})[e.get(r)],!Bo(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=as(t)}setAll(e){let t=gt.emptyPath(),r={},i=[];e.forEach(((a,c)=>{if(!t.isImmediateParentOf(c)){let u=this.getFieldsMap(t);this.applyChanges(u,r,i),r={},i=[],t=c.popLast()}a?r[c.lastSegment()]=as(a):i.push(c.lastSegment())}));let s=this.getFieldsMap(t);this.applyChanges(s,r,i)}delete(e){let t=this.field(e.popLast());Bo(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return $t(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let r=0;r<e.length;++r){let i=t.mapValue.fields[e.get(r)];Bo(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},t.mapValue.fields[e.get(r)]=i),t=i}return t.mapValue.fields}applyChanges(e,t,r){Mn(t,((i,s)=>e[i]=s));for(let i of r)delete e[i]}clone(){return new n(as(this.value))}};function Qm(n){let e=[];return Mn(n.fields,((t,r)=>{let i=new gt([t]);if(Bo(r)){let s=Qm(r.mapValue).fields;if(s.length===0)e.push(i);else for(let a of s)e.push(i.child(a))}else e.push(i)})),new Pt(e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _t=class n{constructor(e,t,r,i,s,a,c){this.key=e,this.documentType=t,this.version=r,this.readTime=i,this.createTime=s,this.data=a,this.documentState=c}static newInvalidDocument(e){return new n(e,0,ue.min(),ue.min(),ue.min(),ut.empty(),0)}static newFoundDocument(e,t,r,i){return new n(e,1,t,ue.min(),r,i,0)}static newNoDocument(e,t){return new n(e,2,t,ue.min(),ue.min(),ut.empty(),0)}static newUnknownDocument(e,t){return new n(e,3,t,ue.min(),ue.min(),ut.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(ue.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=ut.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=ut.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=ue.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof n&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new n(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};/**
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
 */var Xr=class{constructor(e,t){this.position=e,this.inclusive=t}};function Wp(n,e,t){let r=0;for(let i=0;i<n.position.length;i++){let s=e[i],a=n.position[i];if(s.field.isKeyField()?r=ae.comparator(ae.fromName(a.referenceValue),t.key):r=Jr(a,t.data.field(s.field)),s.dir==="desc"&&(r*=-1),r!==0)break}return r}function Hp(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!$t(n.position[t],e.position[t]))return!1;return!0}/**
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
 */var Zr=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function Uv(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}/**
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
 */var Qo=class{},Ke=class n extends Qo{constructor(e,t,r){super(),this.field=e,this.op=t,this.value=r}static create(e,t,r){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,r):new ju(e,t,r):t==="array-contains"?new $u(e,r):t==="in"?new Ku(e,r):t==="not-in"?new Wu(e,r):t==="array-contains-any"?new Hu(e,r):new n(e,t,r)}static createKeyFieldInFilter(e,t,r){return t==="in"?new zu(e,r):new Gu(e,r)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(Jr(t,this.value)):t!==null&&Dn(this.value)===Dn(t)&&this.matchesComparison(Jr(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return oe(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},Vt=class n extends Qo{constructor(e,t){super(),this.filters=e,this.op=t,this.Pe=null}static create(e,t){return new n(e,t)}matches(e){return Jm(this)?this.filters.find((t=>!t.matches(e)))===void 0:this.filters.find((t=>t.matches(e)))!==void 0}getFlattenedFilters(){return this.Pe!==null||(this.Pe=this.filters.reduce(((e,t)=>e.concat(t.getFlattenedFilters())),[])),this.Pe}getFilters(){return Object.assign([],this.filters)}};function Jm(n){return n.op==="and"}function Ym(n){return Bv(n)&&Jm(n)}function Bv(n){for(let e of n.filters)if(e instanceof Vt)return!1;return!0}function qu(n){if(n instanceof Ke)return n.field.canonicalString()+n.op.toString()+Yr(n.value);if(Ym(n))return n.filters.map((e=>qu(e))).join(",");{let e=n.filters.map((t=>qu(t))).join(",");return`${n.op}(${e})`}}function Xm(n,e){return n instanceof Ke?(function(r,i){return i instanceof Ke&&r.op===i.op&&r.field.isEqual(i.field)&&$t(r.value,i.value)})(n,e):n instanceof Vt?(function(r,i){return i instanceof Vt&&r.op===i.op&&r.filters.length===i.filters.length?r.filters.reduce(((s,a,c)=>s&&Xm(a,i.filters[c])),!0):!1})(n,e):void oe(19439)}function Zm(n){return n instanceof Ke?(function(t){return`${t.field.canonicalString()} ${t.op} ${Yr(t.value)}`})(n):n instanceof Vt?(function(t){return t.op.toString()+" {"+t.getFilters().map(Zm).join(" ,")+"}"})(n):"Filter"}var ju=class extends Ke{constructor(e,t,r){super(e,t,r),this.key=ae.fromName(r.referenceValue)}matches(e){let t=ae.comparator(e.key,this.key);return this.matchesComparison(t)}},zu=class extends Ke{constructor(e,t){super(e,"in",t),this.keys=eg("in",t)}matches(e){return this.keys.some((t=>t.isEqual(e.key)))}},Gu=class extends Ke{constructor(e,t){super(e,"not-in",t),this.keys=eg("not-in",t)}matches(e){return!this.keys.some((t=>t.isEqual(e.key)))}};function eg(n,e){return(e.arrayValue?.values||[]).map((t=>ae.fromName(t.referenceValue)))}var $u=class extends Ke{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return Ih(t)&&gs(t.arrayValue,this.value)}},Ku=class extends Ke{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&gs(this.value.arrayValue,t)}},Wu=class extends Ke{constructor(e,t){super(e,"not-in",t)}matches(e){if(gs(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!gs(this.value.arrayValue,t)}},Hu=class extends Ke{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!Ih(t)||!t.arrayValue.values)&&t.arrayValue.values.some((r=>gs(this.value.arrayValue,r)))}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qu=class{constructor(e,t=null,r=[],i=[],s=null,a=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=i,this.limit=s,this.startAt=a,this.endAt=c,this.Te=null}};function Qp(n,e=null,t=[],r=[],i=null,s=null,a=null){return new Qu(n,e,t,r,i,s,a)}function vh(n){let e=he(n);if(e.Te===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map((r=>qu(r))).join(","),t+="|ob:",t+=e.orderBy.map((r=>(function(s){return s.field.canonicalString()+s.dir})(r))).join(","),Ps(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map((r=>Yr(r))).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map((r=>Yr(r))).join(",")),e.Te=t}return e.Te}function Eh(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!Uv(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!Xm(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!Hp(n.startAt,e.startAt)&&Hp(n.endAt,e.endAt)}function Ju(n){return ae.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dr=class{constructor(e,t=null,r=[],i=[],s=null,a="F",c=null,u=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=i,this.limit=s,this.limitType=a,this.startAt=c,this.endAt=u,this.Ie=null,this.Ee=null,this.de=null,this.startAt,this.endAt}};function qv(n,e,t,r,i,s,a,c){return new dr(n,e,t,r,i,s,a,c)}function Aa(n){return new dr(n)}function Jp(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function tg(n){return n.collectionGroup!==null}function cs(n){let e=he(n);if(e.Ie===null){e.Ie=[];let t=new Set;for(let s of e.explicitOrderBy)e.Ie.push(s),t.add(s.field.canonicalString());let r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let c=new et(gt.comparator);return a.filters.forEach((u=>{u.getFlattenedFilters().forEach((h=>{h.isInequality()&&(c=c.add(h.field))}))})),c})(e).forEach((s=>{t.has(s.canonicalString())||s.isKeyField()||e.Ie.push(new Zr(s,r))})),t.has(gt.keyField().canonicalString())||e.Ie.push(new Zr(gt.keyField(),r))}return e.Ie}function Gt(n){let e=he(n);return e.Ee||(e.Ee=jv(e,cs(n))),e.Ee}function jv(n,e){if(n.limitType==="F")return Qp(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map((i=>{let s=i.dir==="desc"?"asc":"desc";return new Zr(i.field,s)}));let t=n.endAt?new Xr(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new Xr(n.startAt.position,n.startAt.inclusive):null;return Qp(n.path,n.collectionGroup,e,n.filters,n.limit,t,r)}}function Yu(n,e){let t=n.filters.concat([e]);return new dr(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function Xu(n,e,t){return new dr(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function Sa(n,e){return Eh(Gt(n),Gt(e))&&n.limitType===e.limitType}function ng(n){return`${vh(Gt(n))}|lt:${n.limitType}`}function Br(n){return`Query(target=${(function(t){let r=t.path.canonicalString();return t.collectionGroup!==null&&(r+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(r+=`, filters: [${t.filters.map((i=>Zm(i))).join(", ")}]`),Ps(t.limit)||(r+=", limit: "+t.limit),t.orderBy.length>0&&(r+=`, orderBy: [${t.orderBy.map((i=>(function(a){return`${a.field.canonicalString()} (${a.dir})`})(i))).join(", ")}]`),t.startAt&&(r+=", startAt: ",r+=t.startAt.inclusive?"b:":"a:",r+=t.startAt.position.map((i=>Yr(i))).join(",")),t.endAt&&(r+=", endAt: ",r+=t.endAt.inclusive?"a:":"b:",r+=t.endAt.position.map((i=>Yr(i))).join(",")),`Target(${r})`})(Gt(n))}; limitType=${n.limitType})`}function Ra(n,e){return e.isFoundDocument()&&(function(r,i){let s=i.key.path;return r.collectionGroup!==null?i.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(s):ae.isDocumentKey(r.path)?r.path.isEqual(s):r.path.isImmediateParentOf(s)})(n,e)&&(function(r,i){for(let s of cs(r))if(!s.field.isKeyField()&&i.data.field(s.field)===null)return!1;return!0})(n,e)&&(function(r,i){for(let s of r.filters)if(!s.matches(i))return!1;return!0})(n,e)&&(function(r,i){return!(r.startAt&&!(function(a,c,u){let h=Wp(a,c,u);return a.inclusive?h<=0:h<0})(r.startAt,cs(r),i)||r.endAt&&!(function(a,c,u){let h=Wp(a,c,u);return a.inclusive?h>=0:h>0})(r.endAt,cs(r),i))})(n,e)}function zv(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function rg(n){return(e,t)=>{let r=!1;for(let i of cs(n)){let s=Gv(i,e,t);if(s!==0)return s;r=r||i.field.isKeyField()}return 0}}function Gv(n,e,t){let r=n.field.isKeyField()?ae.comparator(e.key,t.key):(function(s,a,c){let u=a.data.field(s),h=c.data.field(s);return u!==null&&h!==null?Jr(u,h):oe(42886)})(n.field,e,t);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return oe(19790,{direction:n.dir})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var an=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r!==void 0){for(let[i,s]of r)if(this.equalsFn(i,e))return s}}has(e){return this.get(e)!==void 0}set(e,t){let r=this.mapKeyFn(e),i=this.inner[r];if(i===void 0)return this.inner[r]=[[e,t]],void this.innerSize++;for(let s=0;s<i.length;s++)if(this.equalsFn(i[s][0],e))return void(i[s]=[e,t]);i.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r===void 0)return!1;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return r.length===1?delete this.inner[t]:r.splice(i,1),this.innerSize--,!0;return!1}forEach(e){Mn(this.inner,((t,r)=>{for(let[i,s]of r)e(i,s)}))}isEmpty(){return qm(this.inner)}size(){return this.innerSize}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $v=new qe(ae.comparator);function cn(){return $v}var ig=new qe(ae.comparator);function ss(...n){let e=ig;for(let t of n)e=e.insert(t.key,t);return e}function sg(n){let e=ig;return n.forEach(((t,r)=>e=e.insert(t,r.overlayedDocument))),e}function ar(){return us()}function og(){return us()}function us(){return new an((n=>n.toString()),((n,e)=>n.isEqual(e)))}var Kv=new qe(ae.comparator),Wv=new et(ae.comparator);function we(...n){let e=Wv;for(let t of n)e=e.add(t);return e}var Hv=new et(_e);function Qv(){return Hv}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Th(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:ps(e)?"-0":e}}function ag(n){return{integerValue:""+n}}function Jv(n,e){return Av(e)?ag(e):Th(n,e)}/**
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
 */var ei=class{constructor(){this._=void 0}};function Yv(n,e,t){return n instanceof fr?(function(i,s){let a={fields:{[zm]:{stringValue:jm},[$m]:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return s&&yh(s)&&(s=ba(s)),s&&(a.fields[Gm]=s),{mapValue:a}})(t,e):n instanceof pr?ug(n,e):n instanceof xn?lg(n,e):(function(i,s){let a=cg(i,s),c=Yp(a)+Yp(i.Ae);return Bu(a)&&Bu(i.Ae)?ag(c):Th(i.serializer,c)})(n,e)}function Xv(n,e,t){return n instanceof pr?ug(n,e):n instanceof xn?lg(n,e):t}function cg(n,e){return n instanceof ti?(function(r){return Bu(r)||(function(s){return!!s&&"doubleValue"in s})(r)})(e)?e:{integerValue:0}:null}var fr=class extends ei{},pr=class extends ei{constructor(e){super(),this.elements=e}};function ug(n,e){let t=hg(e);for(let r of n.elements)t.some((i=>$t(i,r)))||t.push(r);return{arrayValue:{values:t}}}var xn=class extends ei{constructor(e){super(),this.elements=e}};function lg(n,e){let t=hg(e);for(let r of n.elements)t=t.filter((i=>!$t(i,r)));return{arrayValue:{values:t}}}var ti=class extends ei{constructor(e,t){super(),this.serializer=e,this.Ae=t}};function Yp(n){return Ue(n.integerValue||n.doubleValue)}function hg(n){return Ih(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Jo=class{constructor(e,t){this.field=e,this.transform=t}};function Zv(n,e){return n.field.isEqual(e.field)&&(function(r,i){return r instanceof pr&&i instanceof pr||r instanceof xn&&i instanceof xn?Wr(r.elements,i.elements,$t):r instanceof ti&&i instanceof ti?$t(r.Ae,i.Ae):r instanceof fr&&i instanceof fr})(n.transform,e.transform)}var Zu=class{constructor(e,t){this.version=e,this.transformResults=t}},mt=class n{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new n}static exists(e){return new n(void 0,e)}static updateTime(e){return new n(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function qo(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}var ni=class{};function dg(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new ri(n.key,mt.none()):new mr(n.key,n.data,mt.none());{let t=n.data,r=ut.empty(),i=new et(gt.comparator);for(let s of e.fields)if(!i.has(s)){let a=t.field(s);a===null&&s.length>1&&(s=s.popLast(),a=t.field(s)),a===null?r.delete(s):r.set(s,a),i=i.add(s)}return new Kt(n.key,r,new Pt(i.toArray()),mt.none())}}function eE(n,e,t){n instanceof mr?(function(i,s,a){let c=i.value.clone(),u=Zp(i.fieldTransforms,s,a.transformResults);c.setAll(u),s.convertToFoundDocument(a.version,c).setHasCommittedMutations()})(n,e,t):n instanceof Kt?(function(i,s,a){if(!qo(i.precondition,s))return void s.convertToUnknownDocument(a.version);let c=Zp(i.fieldTransforms,s,a.transformResults),u=s.data;u.setAll(fg(i)),u.setAll(c),s.convertToFoundDocument(a.version,u).setHasCommittedMutations()})(n,e,t):(function(i,s,a){s.convertToNoDocument(a.version).setHasCommittedMutations()})(0,e,t)}function ls(n,e,t,r){return n instanceof mr?(function(s,a,c,u){if(!qo(s.precondition,a))return c;let h=s.value.clone(),g=em(s.fieldTransforms,u,a);return h.setAll(g),a.convertToFoundDocument(a.version,h).setHasLocalMutations(),null})(n,e,t,r):n instanceof Kt?(function(s,a,c,u){if(!qo(s.precondition,a))return c;let h=em(s.fieldTransforms,u,a),g=a.data;return g.setAll(fg(s)),g.setAll(h),a.convertToFoundDocument(a.version,g).setHasLocalMutations(),c===null?null:c.unionWith(s.fieldMask.fields).unionWith(s.fieldTransforms.map((y=>y.field)))})(n,e,t,r):(function(s,a,c){return qo(s.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):c})(n,e,t)}function tE(n,e){let t=null;for(let r of n.fieldTransforms){let i=e.data.field(r.field),s=cg(r.transform,i||null);s!=null&&(t===null&&(t=ut.empty()),t.set(r.field,s))}return t||null}function Xp(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!(function(r,i){return r===void 0&&i===void 0||!(!r||!i)&&Wr(r,i,((s,a)=>Zv(s,a)))})(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}var mr=class extends ni{constructor(e,t,r,i=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}},Kt=class extends ni{constructor(e,t,r,i,s=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=i,this.fieldTransforms=s,this.type=1}getFieldMask(){return this.fieldMask}};function fg(n){let e=new Map;return n.fieldMask.fields.forEach((t=>{if(!t.isEmpty()){let r=n.data.field(t);e.set(t,r)}})),e}function Zp(n,e,t){let r=new Map;Ee(n.length===t.length,32656,{Re:t.length,Ve:n.length});for(let i=0;i<t.length;i++){let s=n[i],a=s.transform,c=e.data.field(s.field);r.set(s.field,Xv(a,c,t[i]))}return r}function em(n,e,t){let r=new Map;for(let i of n){let s=i.transform,a=t.data.field(i.field);r.set(i.field,Yv(s,a,e))}return r}var ri=class extends ni{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},Yo=class extends ni{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var el=class{constructor(e,t,r,i){this.batchId=e,this.localWriteTime=t,this.baseMutations=r,this.mutations=i}applyToRemoteDocument(e,t){let r=t.mutationResults;for(let i=0;i<this.mutations.length;i++){let s=this.mutations[i];s.key.isEqual(e.key)&&eE(s,e,r[i])}}applyToLocalView(e,t){for(let r of this.baseMutations)r.key.isEqual(e.key)&&(t=ls(r,e,t,this.localWriteTime));for(let r of this.mutations)r.key.isEqual(e.key)&&(t=ls(r,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let r=og();return this.mutations.forEach((i=>{let s=e.get(i.key),a=s.overlayedDocument,c=this.applyToLocalView(a,s.mutatedFields);c=t.has(i.key)?null:c;let u=dg(a,c);u!==null&&r.set(i.key,u),a.isValidDocument()||a.convertToNoDocument(ue.min())})),r}keys(){return this.mutations.reduce(((e,t)=>e.add(t.key)),we())}isEqual(e){return this.batchId===e.batchId&&Wr(this.mutations,e.mutations,((t,r)=>Xp(t,r)))&&Wr(this.baseMutations,e.baseMutations,((t,r)=>Xp(t,r)))}},tl=class n{constructor(e,t,r,i){this.batch=e,this.commitVersion=t,this.mutationResults=r,this.docVersions=i}static from(e,t,r){Ee(e.mutations.length===r.length,58842,{me:e.mutations.length,fe:r.length});let i=(function(){return Kv})(),s=e.mutations;for(let a=0;a<s.length;a++)i=i.insert(s[a].key,r[a].version);return new n(e,t,r,i)}};/**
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
 */var nl=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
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
 */var rl=class{constructor(e,t){this.count=e,this.unchangedNames=t}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ge,ve;function pg(n){switch(n){case q.OK:return oe(64938);case q.CANCELLED:case q.UNKNOWN:case q.DEADLINE_EXCEEDED:case q.RESOURCE_EXHAUSTED:case q.INTERNAL:case q.UNAVAILABLE:case q.UNAUTHENTICATED:return!1;case q.INVALID_ARGUMENT:case q.NOT_FOUND:case q.ALREADY_EXISTS:case q.PERMISSION_DENIED:case q.FAILED_PRECONDITION:case q.ABORTED:case q.OUT_OF_RANGE:case q.UNIMPLEMENTED:case q.DATA_LOSS:return!0;default:return oe(15467,{code:n})}}function mg(n){if(n===void 0)return rn("GRPC error has no .code"),q.UNKNOWN;switch(n){case Ge.OK:return q.OK;case Ge.CANCELLED:return q.CANCELLED;case Ge.UNKNOWN:return q.UNKNOWN;case Ge.DEADLINE_EXCEEDED:return q.DEADLINE_EXCEEDED;case Ge.RESOURCE_EXHAUSTED:return q.RESOURCE_EXHAUSTED;case Ge.INTERNAL:return q.INTERNAL;case Ge.UNAVAILABLE:return q.UNAVAILABLE;case Ge.UNAUTHENTICATED:return q.UNAUTHENTICATED;case Ge.INVALID_ARGUMENT:return q.INVALID_ARGUMENT;case Ge.NOT_FOUND:return q.NOT_FOUND;case Ge.ALREADY_EXISTS:return q.ALREADY_EXISTS;case Ge.PERMISSION_DENIED:return q.PERMISSION_DENIED;case Ge.FAILED_PRECONDITION:return q.FAILED_PRECONDITION;case Ge.ABORTED:return q.ABORTED;case Ge.OUT_OF_RANGE:return q.OUT_OF_RANGE;case Ge.UNIMPLEMENTED:return q.UNIMPLEMENTED;case Ge.DATA_LOSS:return q.DATA_LOSS;default:return oe(39323,{code:n})}}(ve=Ge||(Ge={}))[ve.OK=0]="OK",ve[ve.CANCELLED=1]="CANCELLED",ve[ve.UNKNOWN=2]="UNKNOWN",ve[ve.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",ve[ve.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",ve[ve.NOT_FOUND=5]="NOT_FOUND",ve[ve.ALREADY_EXISTS=6]="ALREADY_EXISTS",ve[ve.PERMISSION_DENIED=7]="PERMISSION_DENIED",ve[ve.UNAUTHENTICATED=16]="UNAUTHENTICATED",ve[ve.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",ve[ve.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",ve[ve.ABORTED=10]="ABORTED",ve[ve.OUT_OF_RANGE=11]="OUT_OF_RANGE",ve[ve.UNIMPLEMENTED=12]="UNIMPLEMENTED",ve[ve.INTERNAL=13]="INTERNAL",ve[ve.UNAVAILABLE=14]="UNAVAILABLE",ve[ve.DATA_LOSS=15]="DATA_LOSS";/**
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
 */var nE=null;/**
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
 */function rE(){return new TextEncoder}/**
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
 */var iE=new en([4294967295,4294967295],0);function tm(n){let e=rE().encode(n),t=new wu;return t.update(e),new Uint8Array(t.digest())}function nm(n){let e=new DataView(n.buffer),t=e.getUint32(0,!0),r=e.getUint32(4,!0),i=e.getUint32(8,!0),s=e.getUint32(12,!0);return[new en([t,r],0),new en([i,s],0)]}var il=class n{constructor(e,t,r){if(this.bitmap=e,this.padding=t,this.hashCount=r,t<0||t>=8)throw new cr(`Invalid padding: ${t}`);if(r<0)throw new cr(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new cr(`Invalid hash count: ${r}`);if(e.length===0&&t!==0)throw new cr(`Invalid padding when bitmap length is 0: ${t}`);this.ge=8*e.length-t,this.pe=en.fromNumber(this.ge)}ye(e,t,r){let i=e.add(t.multiply(en.fromNumber(r)));return i.compare(iE)===1&&(i=new en([i.getBits(0),i.getBits(1)],0)),i.modulo(this.pe).toNumber()}we(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.ge===0)return!1;let t=tm(e),[r,i]=nm(t);for(let s=0;s<this.hashCount;s++){let a=this.ye(r,i,s);if(!this.we(a))return!1}return!0}static create(e,t,r){let i=e%8==0?0:8-e%8,s=new Uint8Array(Math.ceil(e/8)),a=new n(s,i,t);return r.forEach((c=>a.insert(c))),a}insert(e){if(this.ge===0)return;let t=tm(e),[r,i]=nm(t);for(let s=0;s<this.hashCount;s++){let a=this.ye(r,i,s);this.Se(a)}}Se(e){let t=Math.floor(e/8),r=e%8;this.bitmap[t]|=1<<r}},cr=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xo=class n{constructor(e,t,r,i,s){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=r,this.documentUpdates=i,this.resolvedLimboDocuments=s}static createSynthesizedRemoteEventForCurrentChange(e,t,r){let i=new Map;return i.set(e,ys.createSynthesizedTargetChangeForCurrentChange(e,t,r)),new n(ue.min(),i,new qe(_e),cn(),we())}},ys=class n{constructor(e,t,r,i,s){this.resumeToken=e,this.current=t,this.addedDocuments=r,this.modifiedDocuments=i,this.removedDocuments=s}static createSynthesizedTargetChangeForCurrentChange(e,t,r){return new n(r,t,we(),we(),we())}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Gr=class{constructor(e,t,r,i){this.be=e,this.removedTargetIds=t,this.key=r,this.De=i}},Zo=class{constructor(e,t){this.targetId=e,this.Ce=t}},ea=class{constructor(e,t,r=st.EMPTY_BYTE_STRING,i=null){this.state=e,this.targetIds=t,this.resumeToken=r,this.cause=i}},ta=class{constructor(){this.ve=0,this.Fe=rm(),this.Me=st.EMPTY_BYTE_STRING,this.xe=!1,this.Oe=!0}get current(){return this.xe}get resumeToken(){return this.Me}get Ne(){return this.ve!==0}get Be(){return this.Oe}Le(e){e.approximateByteSize()>0&&(this.Oe=!0,this.Me=e)}ke(){let e=we(),t=we(),r=we();return this.Fe.forEach(((i,s)=>{switch(s){case 0:e=e.add(i);break;case 2:t=t.add(i);break;case 1:r=r.add(i);break;default:oe(38017,{changeType:s})}})),new ys(this.Me,this.xe,e,t,r)}qe(){this.Oe=!1,this.Fe=rm()}Qe(e,t){this.Oe=!0,this.Fe=this.Fe.insert(e,t)}$e(e){this.Oe=!0,this.Fe=this.Fe.remove(e)}Ue(){this.ve+=1}Ke(){this.ve-=1,Ee(this.ve>=0,3241,{ve:this.ve})}We(){this.Oe=!0,this.xe=!0}},sl=class{constructor(e){this.Ge=e,this.ze=new Map,this.je=cn(),this.Je=Lo(),this.He=Lo(),this.Ye=new qe(_e)}Ze(e){for(let t of e.be)e.De&&e.De.isFoundDocument()?this.Xe(t,e.De):this.et(t,e.key,e.De);for(let t of e.removedTargetIds)this.et(t,e.key,e.De)}tt(e){this.forEachTarget(e,(t=>{let r=this.nt(t);switch(e.state){case 0:this.rt(t)&&r.Le(e.resumeToken);break;case 1:r.Ke(),r.Ne||r.qe(),r.Le(e.resumeToken);break;case 2:r.Ke(),r.Ne||this.removeTarget(t);break;case 3:this.rt(t)&&(r.We(),r.Le(e.resumeToken));break;case 4:this.rt(t)&&(this.it(t),r.Le(e.resumeToken));break;default:oe(56790,{state:e.state})}}))}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.ze.forEach(((r,i)=>{this.rt(i)&&t(i)}))}st(e){let t=e.targetId,r=e.Ce.count,i=this.ot(t);if(i){let s=i.target;if(Ju(s))if(r===0){let a=new ae(s.path);this.et(t,a,_t.newNoDocument(a,ue.min()))}else Ee(r===1,20013,{expectedCount:r});else{let a=this._t(t);if(a!==r){let c=this.ut(e),u=c?this.ct(c,e,a):1;if(u!==0){this.it(t);let h=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Ye=this.Ye.insert(t,h)}nE?.lt((function(g,y,b,A,S){let R={localCacheCount:g,existenceFilterCount:y.count,databaseId:b.database,projectId:b.projectId},k=y.unchangedNames;return k&&(R.bloomFilter={applied:S===0,hashCount:k?.hashCount??0,bitmapLength:k?.bits?.bitmap?.length??0,padding:k?.bits?.padding??0,mightContain:L=>A?.mightContain(L)??!1}),R})(a,e.Ce,this.Ge.ht(),c,u))}}}}ut(e){let t=e.Ce.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:r="",padding:i=0},hashCount:s=0}=t,a,c;try{a=on(r).toUint8Array()}catch(u){if(u instanceof Ko)return Kr("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{c=new il(a,i,s)}catch(u){return Kr(u instanceof cr?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return c.ge===0?null:c}ct(e,t,r){return t.Ce.count===r-this.Pt(e,t.targetId)?0:2}Pt(e,t){let r=this.Ge.getRemoteKeysForTarget(t),i=0;return r.forEach((s=>{let a=this.Ge.ht(),c=`projects/${a.projectId}/databases/${a.database}/documents/${s.path.canonicalString()}`;e.mightContain(c)||(this.et(t,s,null),i++)})),i}Tt(e){let t=new Map;this.ze.forEach(((s,a)=>{let c=this.ot(a);if(c){if(s.current&&Ju(c.target)){let u=new ae(c.target.path);this.It(u).has(a)||this.Et(a,u)||this.et(a,u,_t.newNoDocument(u,e))}s.Be&&(t.set(a,s.ke()),s.qe())}}));let r=we();this.He.forEach(((s,a)=>{let c=!0;a.forEachWhile((u=>{let h=this.ot(u);return!h||h.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)})),c&&(r=r.add(s))})),this.je.forEach(((s,a)=>a.setReadTime(e)));let i=new Xo(e,t,this.Ye,this.je,r);return this.je=cn(),this.Je=Lo(),this.He=Lo(),this.Ye=new qe(_e),i}Xe(e,t){if(!this.rt(e))return;let r=this.Et(e,t.key)?2:0;this.nt(e).Qe(t.key,r),this.je=this.je.insert(t.key,t),this.Je=this.Je.insert(t.key,this.It(t.key).add(e)),this.He=this.He.insert(t.key,this.dt(t.key).add(e))}et(e,t,r){if(!this.rt(e))return;let i=this.nt(e);this.Et(e,t)?i.Qe(t,1):i.$e(t),this.He=this.He.insert(t,this.dt(t).delete(e)),this.He=this.He.insert(t,this.dt(t).add(e)),r&&(this.je=this.je.insert(t,r))}removeTarget(e){this.ze.delete(e)}_t(e){let t=this.nt(e).ke();return this.Ge.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}Ue(e){this.nt(e).Ue()}nt(e){let t=this.ze.get(e);return t||(t=new ta,this.ze.set(e,t)),t}dt(e){let t=this.He.get(e);return t||(t=new et(_e),this.He=this.He.insert(e,t)),t}It(e){let t=this.Je.get(e);return t||(t=new et(_e),this.Je=this.Je.insert(e,t)),t}rt(e){let t=this.ot(e)!==null;return t||X("WatchChangeAggregator","Detected inactive target",e),t}ot(e){let t=this.ze.get(e);return t&&t.Ne?null:this.Ge.At(e)}it(e){this.ze.set(e,new ta),this.Ge.getRemoteKeysForTarget(e).forEach((t=>{this.et(e,t,null)}))}Et(e,t){return this.Ge.getRemoteKeysForTarget(e).has(t)}};function Lo(){return new qe(ae.comparator)}function rm(){return new qe(ae.comparator)}var sE={asc:"ASCENDING",desc:"DESCENDING"},oE={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},aE={and:"AND",or:"OR"},ol=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function al(n,e){return n.useProto3Json||Ps(e)?e:{value:e}}function na(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function gg(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function cE(n,e){return na(n,e.toTimestamp())}function yt(n){return Ee(!!n,49232),ue.fromTimestamp((function(t){let r=sn(t);return new Se(r.seconds,r.nanos)})(n))}function bh(n,e){return cl(n,e).canonicalString()}function cl(n,e){let t=(function(i){return new xe(["projects",i.projectId,"databases",i.database])})(n).child("documents");return e===void 0?t:t.child(e)}function yg(n){let e=xe.fromString(n);return Ee(Tg(e),10190,{key:e.toString()}),e}function ra(n,e){return bh(n.databaseId,e.path)}function hs(n,e){let t=yg(e);if(t.get(1)!==n.databaseId.projectId)throw new Q(q.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new Q(q.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new ae(wg(t))}function _g(n,e){return bh(n.databaseId,e)}function uE(n){let e=yg(n);return e.length===4?xe.emptyPath():wg(e)}function ul(n){return new xe(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function wg(n){return Ee(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function im(n,e,t){return{name:ra(n,e),fields:t.value.mapValue.fields}}function lE(n,e){return"found"in e?(function(r,i){Ee(!!i.found,43571),i.found.name,i.found.updateTime;let s=hs(r,i.found.name),a=yt(i.found.updateTime),c=i.found.createTime?yt(i.found.createTime):ue.min(),u=new ut({mapValue:{fields:i.found.fields}});return _t.newFoundDocument(s,a,c,u)})(n,e):"missing"in e?(function(r,i){Ee(!!i.missing,3894),Ee(!!i.readTime,22933);let s=hs(r,i.missing),a=yt(i.readTime);return _t.newNoDocument(s,a)})(n,e):oe(7234,{result:e})}function hE(n,e){let t;if("targetChange"in e){e.targetChange;let r=(function(h){return h==="NO_CHANGE"?0:h==="ADD"?1:h==="REMOVE"?2:h==="CURRENT"?3:h==="RESET"?4:oe(39313,{state:h})})(e.targetChange.targetChangeType||"NO_CHANGE"),i=e.targetChange.targetIds||[],s=(function(h,g){return h.useProto3Json?(Ee(g===void 0||typeof g=="string",58123),st.fromBase64String(g||"")):(Ee(g===void 0||g instanceof Buffer||g instanceof Uint8Array,16193),st.fromUint8Array(g||new Uint8Array))})(n,e.targetChange.resumeToken),a=e.targetChange.cause,c=a&&(function(h){let g=h.code===void 0?q.UNKNOWN:mg(h.code);return new Q(g,h.message||"")})(a);t=new ea(r,i,s,c||null)}else if("documentChange"in e){e.documentChange;let r=e.documentChange;r.document,r.document.name,r.document.updateTime;let i=hs(n,r.document.name),s=yt(r.document.updateTime),a=r.document.createTime?yt(r.document.createTime):ue.min(),c=new ut({mapValue:{fields:r.document.fields}}),u=_t.newFoundDocument(i,s,a,c),h=r.targetIds||[],g=r.removedTargetIds||[];t=new Gr(h,g,u.key,u)}else if("documentDelete"in e){e.documentDelete;let r=e.documentDelete;r.document;let i=hs(n,r.document),s=r.readTime?yt(r.readTime):ue.min(),a=_t.newNoDocument(i,s),c=r.removedTargetIds||[];t=new Gr([],c,a.key,a)}else if("documentRemove"in e){e.documentRemove;let r=e.documentRemove;r.document;let i=hs(n,r.document),s=r.removedTargetIds||[];t=new Gr([],s,i,null)}else{if(!("filter"in e))return oe(11601,{Rt:e});{e.filter;let r=e.filter;r.targetId;let{count:i=0,unchangedNames:s}=r,a=new rl(i,s),c=r.targetId;t=new Zo(c,a)}}return t}function Ig(n,e){let t;if(e instanceof mr)t={update:im(n,e.key,e.value)};else if(e instanceof ri)t={delete:ra(n,e.key)};else if(e instanceof Kt)t={update:im(n,e.key,e.data),updateMask:IE(e.fieldMask)};else{if(!(e instanceof Yo))return oe(16599,{Vt:e.type});t={verify:ra(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map((r=>(function(s,a){let c=a.transform;if(c instanceof fr)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof pr)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof xn)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof ti)return{fieldPath:a.field.canonicalString(),increment:c.Ae};throw oe(20930,{transform:a.transform})})(0,r)))),e.precondition.isNone||(t.currentDocument=(function(i,s){return s.updateTime!==void 0?{updateTime:cE(i,s.updateTime)}:s.exists!==void 0?{exists:s.exists}:oe(27497)})(n,e.precondition)),t}function dE(n,e){return n&&n.length>0?(Ee(e!==void 0,14353),n.map((t=>(function(i,s){let a=i.updateTime?yt(i.updateTime):yt(s);return a.isEqual(ue.min())&&(a=yt(s)),new Zu(a,i.transformResults||[])})(t,e)))):[]}function fE(n,e){return{documents:[_g(n,e.path)]}}function pE(n,e){let t={structuredQuery:{}},r=e.path,i;e.collectionGroup!==null?(i=r,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(i=r.popLast(),t.structuredQuery.from=[{collectionId:r.lastSegment()}]),t.parent=_g(n,i);let s=(function(h){if(h.length!==0)return Eg(Vt.create(h,"and"))})(e.filters);s&&(t.structuredQuery.where=s);let a=(function(h){if(h.length!==0)return h.map((g=>(function(b){return{field:qr(b.field),direction:yE(b.dir)}})(g)))})(e.orderBy);a&&(t.structuredQuery.orderBy=a);let c=al(n,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=(function(h){return{before:h.inclusive,values:h.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(h){return{before:!h.inclusive,values:h.position}})(e.endAt)),{ft:t,parent:i}}function mE(n){let e=uE(n.parent),t=n.structuredQuery,r=t.from?t.from.length:0,i=null;if(r>0){Ee(r===1,65062);let g=t.from[0];g.allDescendants?i=g.collectionId:e=e.child(g.collectionId)}let s=[];t.where&&(s=(function(y){let b=vg(y);return b instanceof Vt&&Ym(b)?b.getFilters():[b]})(t.where));let a=[];t.orderBy&&(a=(function(y){return y.map((b=>(function(S){return new Zr(jr(S.field),(function(k){switch(k){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(S.direction))})(b)))})(t.orderBy));let c=null;t.limit&&(c=(function(y){let b;return b=typeof y=="object"?y.value:y,Ps(b)?null:b})(t.limit));let u=null;t.startAt&&(u=(function(y){let b=!!y.before,A=y.values||[];return new Xr(A,b)})(t.startAt));let h=null;return t.endAt&&(h=(function(y){let b=!y.before,A=y.values||[];return new Xr(A,b)})(t.endAt)),qv(e,i,a,s,c,"F",u,h)}function gE(n,e){let t=(function(i){switch(i){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return oe(28987,{purpose:i})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function vg(n){return n.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":let r=jr(t.unaryFilter.field);return Ke.create(r,"==",{doubleValue:NaN});case"IS_NULL":let i=jr(t.unaryFilter.field);return Ke.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let s=jr(t.unaryFilter.field);return Ke.create(s,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let a=jr(t.unaryFilter.field);return Ke.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return oe(61313);default:return oe(60726)}})(n):n.fieldFilter!==void 0?(function(t){return Ke.create(jr(t.fieldFilter.field),(function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return oe(58110);default:return oe(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(t){return Vt.create(t.compositeFilter.filters.map((r=>vg(r))),(function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return oe(1026)}})(t.compositeFilter.op))})(n):oe(30097,{filter:n})}function yE(n){return sE[n]}function _E(n){return oE[n]}function wE(n){return aE[n]}function qr(n){return{fieldPath:n.canonicalString()}}function jr(n){return gt.fromServerFormat(n.fieldPath)}function Eg(n){return n instanceof Ke?(function(t){if(t.op==="=="){if(Kp(t.value))return{unaryFilter:{field:qr(t.field),op:"IS_NAN"}};if($p(t.value))return{unaryFilter:{field:qr(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(Kp(t.value))return{unaryFilter:{field:qr(t.field),op:"IS_NOT_NAN"}};if($p(t.value))return{unaryFilter:{field:qr(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:qr(t.field),op:_E(t.op),value:t.value}}})(n):n instanceof Vt?(function(t){let r=t.getFilters().map((i=>Eg(i)));return r.length===1?r[0]:{compositeFilter:{op:wE(t.op),filters:r}}})(n):oe(54877,{filter:n})}function IE(n){let e=[];return n.fields.forEach((t=>e.push(t.canonicalString()))),{fieldPaths:e}}function Tg(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _s=class n{constructor(e,t,r,i,s=ue.min(),a=ue.min(),c=st.EMPTY_BYTE_STRING,u=null){this.target=e,this.targetId=t,this.purpose=r,this.sequenceNumber=i,this.snapshotVersion=s,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=c,this.expectedCount=u}withSequenceNumber(e){return new n(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ll=class{constructor(e){this.yt=e}};function vE(n){let e=mE({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?Xu(e,e.limit,"L"):e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var ia=class{constructor(){}Dt(e,t){this.Ct(e,t),t.vt()}Ct(e,t){if("nullValue"in e)this.Ft(t,5);else if("booleanValue"in e)this.Ft(t,10),t.Mt(e.booleanValue?1:0);else if("integerValue"in e)this.Ft(t,15),t.Mt(Ue(e.integerValue));else if("doubleValue"in e){let r=Ue(e.doubleValue);isNaN(r)?this.Ft(t,13):(this.Ft(t,15),ps(r)?t.Mt(0):t.Mt(r))}else if("timestampValue"in e){let r=e.timestampValue;this.Ft(t,20),typeof r=="string"&&(r=sn(r)),t.xt(`${r.seconds||""}`),t.Mt(r.nanos||0)}else if("stringValue"in e)this.Ot(e.stringValue,t),this.Nt(t);else if("bytesValue"in e)this.Ft(t,30),t.Bt(on(e.bytesValue)),this.Nt(t);else if("referenceValue"in e)this.Lt(e.referenceValue,t);else if("geoPointValue"in e){let r=e.geoPointValue;this.Ft(t,45),t.Mt(r.latitude||0),t.Mt(r.longitude||0)}else"mapValue"in e?Hm(e)?this.Ft(t,Number.MAX_SAFE_INTEGER):Wm(e)?this.kt(e.mapValue,t):(this.qt(e.mapValue,t),this.Nt(t)):"arrayValue"in e?(this.Qt(e.arrayValue,t),this.Nt(t)):oe(19022,{$t:e})}Ot(e,t){this.Ft(t,25),this.Ut(e,t)}Ut(e,t){t.xt(e)}qt(e,t){let r=e.fields||{};this.Ft(t,55);for(let i of Object.keys(r))this.Ot(i,t),this.Ct(r[i],t)}kt(e,t){let r=e.fields||{};this.Ft(t,53);let i=Qr,s=r[i].arrayValue?.values?.length||0;this.Ft(t,15),t.Mt(Ue(s)),this.Ot(i,t),this.Ct(r[i],t)}Qt(e,t){let r=e.values||[];this.Ft(t,50);for(let i of r)this.Ct(i,t)}Lt(e,t){this.Ft(t,37),ae.fromName(e).path.forEach((r=>{this.Ft(t,60),this.Ut(r,t)}))}Ft(e,t){e.Mt(t)}Nt(e){e.Mt(2)}};ia.Kt=new ia;/**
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
 */var hl=class{constructor(){this.Cn=new dl}addToCollectionParentIndex(e,t){return this.Cn.add(t),z.resolve()}getCollectionParents(e,t){return z.resolve(this.Cn.getEntries(t))}addFieldIndex(e,t){return z.resolve()}deleteFieldIndex(e,t){return z.resolve()}deleteAllFieldIndexes(e){return z.resolve()}createTargetIndexes(e,t){return z.resolve()}getDocumentsMatchingTarget(e,t){return z.resolve(null)}getIndexType(e,t){return z.resolve(0)}getFieldIndexes(e,t){return z.resolve([])}getNextCollectionGroupToUpdate(e){return z.resolve(null)}getMinOffset(e,t){return z.resolve(hr.min())}getMinOffsetFromCollectionGroup(e,t){return z.resolve(hr.min())}updateCollectionGroup(e,t,r){return z.resolve()}updateIndexEntries(e,t){return z.resolve()}},dl=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),r=e.popLast(),i=this.index[t]||new et(xe.comparator),s=!i.has(r);return this.index[t]=i.add(r),s}has(e){let t=e.lastSegment(),r=e.popLast(),i=this.index[t];return i&&i.has(r)}getEntries(e){return(this.index[e]||new et(xe.comparator)).toArray()}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var TA=new Uint8Array(0);/**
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
 */var sm={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},bg=41943040,Rt=class n{static withCacheSize(e){return new n(e,n.DEFAULT_COLLECTION_PERCENTILE,n.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=r}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */Rt.DEFAULT_COLLECTION_PERCENTILE=10,Rt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,Rt.DEFAULT=new Rt(bg,Rt.DEFAULT_COLLECTION_PERCENTILE,Rt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),Rt.DISABLED=new Rt(-1,0,0);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ws=class n{constructor(e){this.ar=e}next(){return this.ar+=2,this.ar}static ur(){return new n(0)}static cr(){return new n(-1)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var om="LruGarbageCollector",EE=1048576;function am([n,e],[t,r]){let i=_e(n,t);return i===0?_e(e,r):i}var fl=class{constructor(e){this.Ir=e,this.buffer=new et(am),this.Er=0}dr(){return++this.Er}Ar(e){let t=[e,this.dr()];if(this.buffer.size<this.Ir)this.buffer=this.buffer.add(t);else{let r=this.buffer.last();am(t,r)<0&&(this.buffer=this.buffer.delete(r).add(t))}}get maxValue(){return this.buffer.last()[0]}},pl=class{constructor(e,t,r){this.garbageCollector=e,this.asyncQueue=t,this.localStore=r,this.Rr=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Vr(6e4)}stop(){this.Rr&&(this.Rr.cancel(),this.Rr=null)}get started(){return this.Rr!==null}Vr(e){X(om,`Garbage collection scheduled in ${e}ms`),this.Rr=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.Rr=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){di(t)?X(om,"Ignoring IndexedDB error during garbage collection: ",t):await hi(t)}await this.Vr(3e5)}))}},ml=class{constructor(e,t){this.mr=e,this.params=t}calculateTargetCount(e,t){return this.mr.gr(e).next((r=>Math.floor(t/100*r)))}nthSequenceNumber(e,t){if(t===0)return z.resolve(Hr.ce);let r=new fl(t);return this.mr.forEachTarget(e,(i=>r.Ar(i.sequenceNumber))).next((()=>this.mr.pr(e,(i=>r.Ar(i))))).next((()=>r.maxValue))}removeTargets(e,t,r){return this.mr.removeTargets(e,t,r)}removeOrphanedDocuments(e,t){return this.mr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(X("LruGarbageCollector","Garbage collection skipped; disabled"),z.resolve(sm)):this.getCacheSize(e).next((r=>r<this.params.cacheSizeCollectionThreshold?(X("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),sm):this.yr(e,t)))}getCacheSize(e){return this.mr.getCacheSize(e)}yr(e,t){let r,i,s,a,c,u,h,g=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((y=>(y>this.params.maximumSequenceNumbersToCollect?(X("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${y}`),i=this.params.maximumSequenceNumbersToCollect):i=y,a=Date.now(),this.nthSequenceNumber(e,i)))).next((y=>(r=y,c=Date.now(),this.removeTargets(e,r,t)))).next((y=>(s=y,u=Date.now(),this.removeOrphanedDocuments(e,r)))).next((y=>(h=Date.now(),Ur()<=ye.DEBUG&&X("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-g}ms
	Determined least recently used ${i} in `+(c-a)+`ms
	Removed ${s} targets in `+(u-c)+`ms
	Removed ${y} documents in `+(h-u)+`ms
Total Duration: ${h-g}ms`),z.resolve({didRun:!0,sequenceNumbersCollected:i,targetsRemoved:s,documentsRemoved:y}))))}};function TE(n,e){return new ml(n,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var gl=class{constructor(){this.changes=new an((e=>e.toString()),((e,t)=>e.isEqual(t))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,_t.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let r=this.changes.get(t);return r!==void 0?z.resolve(r):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var yl=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _l=class{constructor(e,t,r,i){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=r,this.indexManager=i}getDocument(e,t){let r=null;return this.documentOverlayCache.getOverlay(e,t).next((i=>(r=i,this.remoteDocumentCache.getEntry(e,t)))).next((i=>(r!==null&&ls(r.mutation,i,Pt.empty(),Se.now()),i)))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.getLocalViewOfDocuments(e,r,we()).next((()=>r))))}getLocalViewOfDocuments(e,t,r=we()){let i=ar();return this.populateOverlays(e,i,t).next((()=>this.computeViews(e,t,i,r).next((s=>{let a=ss();return s.forEach(((c,u)=>{a=a.insert(c,u.overlayedDocument)})),a}))))}getOverlayedDocuments(e,t){let r=ar();return this.populateOverlays(e,r,t).next((()=>this.computeViews(e,t,r,we())))}populateOverlays(e,t,r){let i=[];return r.forEach((s=>{t.has(s)||i.push(s)})),this.documentOverlayCache.getOverlays(e,i).next((s=>{s.forEach(((a,c)=>{t.set(a,c)}))}))}computeViews(e,t,r,i){let s=cn(),a=us(),c=(function(){return us()})();return t.forEach(((u,h)=>{let g=r.get(h.key);i.has(h.key)&&(g===void 0||g.mutation instanceof Kt)?s=s.insert(h.key,h):g!==void 0?(a.set(h.key,g.mutation.getFieldMask()),ls(g.mutation,h,g.mutation.getFieldMask(),Se.now())):a.set(h.key,Pt.empty())})),this.recalculateAndSaveOverlays(e,s).next((u=>(u.forEach(((h,g)=>a.set(h,g))),t.forEach(((h,g)=>c.set(h,new yl(g,a.get(h)??null)))),c)))}recalculateAndSaveOverlays(e,t){let r=us(),i=new qe(((a,c)=>a-c)),s=we();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next((a=>{for(let c of a)c.keys().forEach((u=>{let h=t.get(u);if(h===null)return;let g=r.get(u)||Pt.empty();g=c.applyToLocalView(h,g),r.set(u,g);let y=(i.get(c.batchId)||we()).add(u);i=i.insert(c.batchId,y)}))})).next((()=>{let a=[],c=i.getReverseIterator();for(;c.hasNext();){let u=c.getNext(),h=u.key,g=u.value,y=og();g.forEach((b=>{if(!s.has(b)){let A=dg(t.get(b),r.get(b));A!==null&&y.set(b,A),s=s.add(b)}})),a.push(this.documentOverlayCache.saveOverlays(e,h,y))}return z.waitFor(a)})).next((()=>r))}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.recalculateAndSaveOverlays(e,r)))}getDocumentsMatchingQuery(e,t,r,i){return(function(a){return ae.isDocumentKey(a.path)&&a.collectionGroup===null&&a.filters.length===0})(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):tg(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,r,i):this.getDocumentsMatchingCollectionQuery(e,t,r,i)}getNextDocuments(e,t,r,i){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,r,i).next((s=>{let a=i-s.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,r.largestBatchId,i-s.size):z.resolve(ar()),c=fs,u=s;return a.next((h=>z.forEach(h,((g,y)=>(c<y.largestBatchId&&(c=y.largestBatchId),s.get(g)?z.resolve():this.remoteDocumentCache.getEntry(e,g).next((b=>{u=u.insert(g,b)}))))).next((()=>this.populateOverlays(e,h,s))).next((()=>this.computeViews(e,u,h,we()))).next((g=>({batchId:c,changes:sg(g)})))))}))}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new ae(t)).next((r=>{let i=ss();return r.isFoundDocument()&&(i=i.insert(r.key,r)),i}))}getDocumentsMatchingCollectionGroupQuery(e,t,r,i){let s=t.collectionGroup,a=ss();return this.indexManager.getCollectionParents(e,s).next((c=>z.forEach(c,(u=>{let h=(function(y,b){return new dr(b,null,y.explicitOrderBy.slice(),y.filters.slice(),y.limit,y.limitType,y.startAt,y.endAt)})(t,u.child(s));return this.getDocumentsMatchingCollectionQuery(e,h,r,i).next((g=>{g.forEach(((y,b)=>{a=a.insert(y,b)}))}))})).next((()=>a))))}getDocumentsMatchingCollectionQuery(e,t,r,i){let s;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,r.largestBatchId).next((a=>(s=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,s,i)))).next((a=>{s.forEach(((u,h)=>{let g=h.getKey();a.get(g)===null&&(a=a.insert(g,_t.newInvalidDocument(g)))}));let c=ss();return a.forEach(((u,h)=>{let g=s.get(u);g!==void 0&&ls(g.mutation,h,Pt.empty(),Se.now()),Ra(t,h)&&(c=c.insert(u,h))})),c}))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wl=class{constructor(e){this.serializer=e,this.Lr=new Map,this.kr=new Map}getBundleMetadata(e,t){return z.resolve(this.Lr.get(t))}saveBundleMetadata(e,t){return this.Lr.set(t.id,(function(i){return{id:i.id,version:i.version,createTime:yt(i.createTime)}})(t)),z.resolve()}getNamedQuery(e,t){return z.resolve(this.kr.get(t))}saveNamedQuery(e,t){return this.kr.set(t.name,(function(i){return{name:i.name,query:vE(i.bundledQuery),readTime:yt(i.readTime)}})(t)),z.resolve()}};/**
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
 */var Il=class{constructor(){this.overlays=new qe(ae.comparator),this.qr=new Map}getOverlay(e,t){return z.resolve(this.overlays.get(t))}getOverlays(e,t){let r=ar();return z.forEach(t,(i=>this.getOverlay(e,i).next((s=>{s!==null&&r.set(i,s)})))).next((()=>r))}saveOverlays(e,t,r){return r.forEach(((i,s)=>{this.St(e,t,s)})),z.resolve()}removeOverlaysForBatchId(e,t,r){let i=this.qr.get(r);return i!==void 0&&(i.forEach((s=>this.overlays=this.overlays.remove(s))),this.qr.delete(r)),z.resolve()}getOverlaysForCollection(e,t,r){let i=ar(),s=t.length+1,a=new ae(t.child("")),c=this.overlays.getIteratorFrom(a);for(;c.hasNext();){let u=c.getNext().value,h=u.getKey();if(!t.isPrefixOf(h.path))break;h.path.length===s&&u.largestBatchId>r&&i.set(u.getKey(),u)}return z.resolve(i)}getOverlaysForCollectionGroup(e,t,r,i){let s=new qe(((h,g)=>h-g)),a=this.overlays.getIterator();for(;a.hasNext();){let h=a.getNext().value;if(h.getKey().getCollectionGroup()===t&&h.largestBatchId>r){let g=s.get(h.largestBatchId);g===null&&(g=ar(),s=s.insert(h.largestBatchId,g)),g.set(h.getKey(),h)}}let c=ar(),u=s.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach(((h,g)=>c.set(h,g))),!(c.size()>=i)););return z.resolve(c)}St(e,t,r){let i=this.overlays.get(r.key);if(i!==null){let a=this.qr.get(i.largestBatchId).delete(r.key);this.qr.set(i.largestBatchId,a)}this.overlays=this.overlays.insert(r.key,new nl(t,r));let s=this.qr.get(t);s===void 0&&(s=we(),this.qr.set(t,s)),this.qr.set(t,s.add(r.key))}};/**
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
 */var vl=class{constructor(){this.sessionToken=st.EMPTY_BYTE_STRING}getSessionToken(e){return z.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,z.resolve()}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Is=class{constructor(){this.Qr=new et($e.$r),this.Ur=new et($e.Kr)}isEmpty(){return this.Qr.isEmpty()}addReference(e,t){let r=new $e(e,t);this.Qr=this.Qr.add(r),this.Ur=this.Ur.add(r)}Wr(e,t){e.forEach((r=>this.addReference(r,t)))}removeReference(e,t){this.Gr(new $e(e,t))}zr(e,t){e.forEach((r=>this.removeReference(r,t)))}jr(e){let t=new ae(new xe([])),r=new $e(t,e),i=new $e(t,e+1),s=[];return this.Ur.forEachInRange([r,i],(a=>{this.Gr(a),s.push(a.key)})),s}Jr(){this.Qr.forEach((e=>this.Gr(e)))}Gr(e){this.Qr=this.Qr.delete(e),this.Ur=this.Ur.delete(e)}Hr(e){let t=new ae(new xe([])),r=new $e(t,e),i=new $e(t,e+1),s=we();return this.Ur.forEachInRange([r,i],(a=>{s=s.add(a.key)})),s}containsKey(e){let t=new $e(e,0),r=this.Qr.firstAfterOrEqual(t);return r!==null&&e.isEqual(r.key)}},$e=class{constructor(e,t){this.key=e,this.Yr=t}static $r(e,t){return ae.comparator(e.key,t.key)||_e(e.Yr,t.Yr)}static Kr(e,t){return _e(e.Yr,t.Yr)||ae.comparator(e.key,t.key)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var El=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.tr=1,this.Zr=new et($e.$r)}checkEmpty(e){return z.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,r,i){let s=this.tr;this.tr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let a=new el(s,t,r,i);this.mutationQueue.push(a);for(let c of i)this.Zr=this.Zr.add(new $e(c.key,s)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return z.resolve(a)}lookupMutationBatch(e,t){return z.resolve(this.Xr(t))}getNextMutationBatchAfterBatchId(e,t){let r=t+1,i=this.ei(r),s=i<0?0:i;return z.resolve(this.mutationQueue.length>s?this.mutationQueue[s]:null)}getHighestUnacknowledgedBatchId(){return z.resolve(this.mutationQueue.length===0?gh:this.tr-1)}getAllMutationBatches(e){return z.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let r=new $e(t,0),i=new $e(t,Number.POSITIVE_INFINITY),s=[];return this.Zr.forEachInRange([r,i],(a=>{let c=this.Xr(a.Yr);s.push(c)})),z.resolve(s)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new et(_e);return t.forEach((i=>{let s=new $e(i,0),a=new $e(i,Number.POSITIVE_INFINITY);this.Zr.forEachInRange([s,a],(c=>{r=r.add(c.Yr)}))})),z.resolve(this.ti(r))}getAllMutationBatchesAffectingQuery(e,t){let r=t.path,i=r.length+1,s=r;ae.isDocumentKey(s)||(s=s.child(""));let a=new $e(new ae(s),0),c=new et(_e);return this.Zr.forEachWhile((u=>{let h=u.key.path;return!!r.isPrefixOf(h)&&(h.length===i&&(c=c.add(u.Yr)),!0)}),a),z.resolve(this.ti(c))}ti(e){let t=[];return e.forEach((r=>{let i=this.Xr(r);i!==null&&t.push(i)})),t}removeMutationBatch(e,t){Ee(this.ni(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.Zr;return z.forEach(t.mutations,(i=>{let s=new $e(i.key,t.batchId);return r=r.delete(s),this.referenceDelegate.markPotentiallyOrphaned(e,i.key)})).next((()=>{this.Zr=r}))}ir(e){}containsKey(e,t){let r=new $e(t,0),i=this.Zr.firstAfterOrEqual(r);return z.resolve(t.isEqual(i&&i.key))}performConsistencyCheck(e){return this.mutationQueue.length,z.resolve()}ni(e,t){return this.ei(e)}ei(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Xr(e){let t=this.ei(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Tl=class{constructor(e){this.ri=e,this.docs=(function(){return new qe(ae.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let r=t.key,i=this.docs.get(r),s=i?i.size:0,a=this.ri(t);return this.docs=this.docs.insert(r,{document:t.mutableCopy(),size:a}),this.size+=a-s,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let r=this.docs.get(t);return z.resolve(r?r.document.mutableCopy():_t.newInvalidDocument(t))}getEntries(e,t){let r=cn();return t.forEach((i=>{let s=this.docs.get(i);r=r.insert(i,s?s.document.mutableCopy():_t.newInvalidDocument(i))})),z.resolve(r)}getDocumentsMatchingQuery(e,t,r,i){let s=cn(),a=t.path,c=new ae(a.child("__id-9223372036854775808__")),u=this.docs.getIteratorFrom(c);for(;u.hasNext();){let{key:h,value:{document:g}}=u.getNext();if(!a.isPrefixOf(h.path))break;h.path.length>a.length+1||Ev(vv(g),r)<=0||(i.has(g.key)||Ra(t,g))&&(s=s.insert(g.key,g.mutableCopy()))}return z.resolve(s)}getAllFromCollectionGroup(e,t,r,i){oe(9500)}ii(e,t){return z.forEach(this.docs,(r=>t(r)))}newChangeBuffer(e){return new bl(this)}getSize(e){return z.resolve(this.size)}},bl=class extends gl{constructor(e){super(),this.Nr=e}applyChanges(e){let t=[];return this.changes.forEach(((r,i)=>{i.isValidDocument()?t.push(this.Nr.addEntry(e,i)):this.Nr.removeEntry(r)})),z.waitFor(t)}getFromCache(e,t){return this.Nr.getEntry(e,t)}getAllFromCache(e,t){return this.Nr.getEntries(e,t)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Al=class{constructor(e){this.persistence=e,this.si=new an((t=>vh(t)),Eh),this.lastRemoteSnapshotVersion=ue.min(),this.highestTargetId=0,this.oi=0,this._i=new Is,this.targetCount=0,this.ai=ws.ur()}forEachTarget(e,t){return this.si.forEach(((r,i)=>t(i))),z.resolve()}getLastRemoteSnapshotVersion(e){return z.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return z.resolve(this.oi)}allocateTargetId(e){return this.highestTargetId=this.ai.next(),z.resolve(this.highestTargetId)}setTargetsMetadata(e,t,r){return r&&(this.lastRemoteSnapshotVersion=r),t>this.oi&&(this.oi=t),z.resolve()}Pr(e){this.si.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this.ai=new ws(t),this.highestTargetId=t),e.sequenceNumber>this.oi&&(this.oi=e.sequenceNumber)}addTargetData(e,t){return this.Pr(t),this.targetCount+=1,z.resolve()}updateTargetData(e,t){return this.Pr(t),z.resolve()}removeTargetData(e,t){return this.si.delete(t.target),this._i.jr(t.targetId),this.targetCount-=1,z.resolve()}removeTargets(e,t,r){let i=0,s=[];return this.si.forEach(((a,c)=>{c.sequenceNumber<=t&&r.get(c.targetId)===null&&(this.si.delete(a),s.push(this.removeMatchingKeysForTargetId(e,c.targetId)),i++)})),z.waitFor(s).next((()=>i))}getTargetCount(e){return z.resolve(this.targetCount)}getTargetData(e,t){let r=this.si.get(t)||null;return z.resolve(r)}addMatchingKeys(e,t,r){return this._i.Wr(t,r),z.resolve()}removeMatchingKeys(e,t,r){this._i.zr(t,r);let i=this.persistence.referenceDelegate,s=[];return i&&t.forEach((a=>{s.push(i.markPotentiallyOrphaned(e,a))})),z.waitFor(s)}removeMatchingKeysForTargetId(e,t){return this._i.jr(t),z.resolve()}getMatchingKeysForTargetId(e,t){let r=this._i.Hr(t);return z.resolve(r)}containsKey(e,t){return z.resolve(this._i.containsKey(t))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var sa=class{constructor(e,t){this.ui={},this.overlays={},this.ci=new Hr(0),this.li=!1,this.li=!0,this.hi=new vl,this.referenceDelegate=e(this),this.Pi=new Al(this),this.indexManager=new hl,this.remoteDocumentCache=(function(i){return new Tl(i)})((r=>this.referenceDelegate.Ti(r))),this.serializer=new ll(t),this.Ii=new wl(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.li=!1,Promise.resolve()}get started(){return this.li}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new Il,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let r=this.ui[e.toKey()];return r||(r=new El(t,this.referenceDelegate),this.ui[e.toKey()]=r),r}getGlobalsCache(){return this.hi}getTargetCache(){return this.Pi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ii}runTransaction(e,t,r){X("MemoryPersistence","Starting transaction:",e);let i=new Sl(this.ci.next());return this.referenceDelegate.Ei(),r(i).next((s=>this.referenceDelegate.di(i).next((()=>s)))).toPromise().then((s=>(i.raiseOnCommittedEvent(),s)))}Ai(e,t){return z.or(Object.values(this.ui).map((r=>()=>r.containsKey(e,t))))}},Sl=class extends Lu{constructor(e){super(),this.currentSequenceNumber=e}},Rl=class n{constructor(e){this.persistence=e,this.Ri=new Is,this.Vi=null}static mi(e){return new n(e)}get fi(){if(this.Vi)return this.Vi;throw oe(60996)}addReference(e,t,r){return this.Ri.addReference(r,t),this.fi.delete(r.toString()),z.resolve()}removeReference(e,t,r){return this.Ri.removeReference(r,t),this.fi.add(r.toString()),z.resolve()}markPotentiallyOrphaned(e,t){return this.fi.add(t.toString()),z.resolve()}removeTarget(e,t){this.Ri.jr(t.targetId).forEach((i=>this.fi.add(i.toString())));let r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,t.targetId).next((i=>{i.forEach((s=>this.fi.add(s.toString())))})).next((()=>r.removeTargetData(e,t)))}Ei(){this.Vi=new Set}di(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return z.forEach(this.fi,(r=>{let i=ae.fromPath(r);return this.gi(e,i).next((s=>{s||t.removeEntry(i,ue.min())}))})).next((()=>(this.Vi=null,t.apply(e))))}updateLimboDocument(e,t){return this.gi(e,t).next((r=>{r?this.fi.delete(t.toString()):this.fi.add(t.toString())}))}Ti(e){return 0}gi(e,t){return z.or([()=>z.resolve(this.Ri.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ai(e,t)])}},oa=class n{constructor(e,t){this.persistence=e,this.pi=new an((r=>Sv(r.path)),((r,i)=>r.isEqual(i))),this.garbageCollector=TE(this,t)}static mi(e,t){return new n(e,t)}Ei(){}di(e){return z.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}gr(e){let t=this.wr(e);return this.persistence.getTargetCache().getTargetCount(e).next((r=>t.next((i=>r+i))))}wr(e){let t=0;return this.pr(e,(r=>{t++})).next((()=>t))}pr(e,t){return z.forEach(this.pi,((r,i)=>this.br(e,r,i).next((s=>s?z.resolve():t(i)))))}removeTargets(e,t,r){return this.persistence.getTargetCache().removeTargets(e,t,r)}removeOrphanedDocuments(e,t){let r=0,i=this.persistence.getRemoteDocumentCache(),s=i.newChangeBuffer();return i.ii(e,(a=>this.br(e,a,t).next((c=>{c||(r++,s.removeEntry(a,ue.min()))})))).next((()=>s.apply(e))).next((()=>r))}markPotentiallyOrphaned(e,t){return this.pi.set(t,e.currentSequenceNumber),z.resolve()}removeTarget(e,t){let r=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,t,r){return this.pi.set(r,e.currentSequenceNumber),z.resolve()}removeReference(e,t,r){return this.pi.set(r,e.currentSequenceNumber),z.resolve()}updateLimboDocument(e,t){return this.pi.set(t,e.currentSequenceNumber),z.resolve()}Ti(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=Uo(e.data.value)),t}br(e,t,r){return z.or([()=>this.persistence.Ai(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{let i=this.pi.get(t);return z.resolve(i!==void 0&&i>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var Pl=class n{constructor(e,t,r,i){this.targetId=e,this.fromCache=t,this.Es=r,this.ds=i}static As(e,t){let r=we(),i=we();for(let s of t.docChanges)switch(s.type){case 0:r=r.add(s.doc.key);break;case 1:i=i.add(s.doc.key)}return new n(e,t.fromCache,r,i)}};/**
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
 */var kl=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Cl=class{constructor(){this.Rs=!1,this.Vs=!1,this.fs=100,this.gs=(function(){return Cf()?8:bv(rt())>0?6:4})()}initialize(e,t){this.ps=e,this.indexManager=t,this.Rs=!0}getDocumentsMatchingQuery(e,t,r,i){let s={result:null};return this.ys(e,t).next((a=>{s.result=a})).next((()=>{if(!s.result)return this.ws(e,t,i,r).next((a=>{s.result=a}))})).next((()=>{if(s.result)return;let a=new kl;return this.Ss(e,t,a).next((c=>{if(s.result=c,this.Vs)return this.bs(e,t,a,c.size)}))})).next((()=>s.result))}bs(e,t,r,i){return r.documentReadCount<this.fs?(Ur()<=ye.DEBUG&&X("QueryEngine","SDK will not create cache indexes for query:",Br(t),"since it only creates cache indexes for collection contains","more than or equal to",this.fs,"documents"),z.resolve()):(Ur()<=ye.DEBUG&&X("QueryEngine","Query:",Br(t),"scans",r.documentReadCount,"local documents and returns",i,"documents as results."),r.documentReadCount>this.gs*i?(Ur()<=ye.DEBUG&&X("QueryEngine","The SDK decides to create cache indexes for query:",Br(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Gt(t))):z.resolve())}ys(e,t){if(Jp(t))return z.resolve(null);let r=Gt(t);return this.indexManager.getIndexType(e,r).next((i=>i===0?null:(t.limit!==null&&i===1&&(t=Xu(t,null,"F"),r=Gt(t)),this.indexManager.getDocumentsMatchingTarget(e,r).next((s=>{let a=we(...s);return this.ps.getDocuments(e,a).next((c=>this.indexManager.getMinOffset(e,r).next((u=>{let h=this.Ds(t,c);return this.Cs(t,h,a,u.readTime)?this.ys(e,Xu(t,null,"F")):this.vs(e,h,t,u)}))))})))))}ws(e,t,r,i){return Jp(t)||i.isEqual(ue.min())?z.resolve(null):this.ps.getDocuments(e,r).next((s=>{let a=this.Ds(t,s);return this.Cs(t,a,r,i)?z.resolve(null):(Ur()<=ye.DEBUG&&X("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),Br(t)),this.vs(e,a,t,Iv(i,fs)).next((c=>c)))}))}Ds(e,t){let r=new et(rg(e));return t.forEach(((i,s)=>{Ra(e,s)&&(r=r.add(s))})),r}Cs(e,t,r,i){if(e.limit===null)return!1;if(r.size!==t.size)return!0;let s=e.limitType==="F"?t.last():t.first();return!!s&&(s.hasPendingWrites||s.version.compareTo(i)>0)}Ss(e,t,r){return Ur()<=ye.DEBUG&&X("QueryEngine","Using full collection scan to execute query:",Br(t)),this.ps.getDocumentsMatchingQuery(e,t,hr.min(),r)}vs(e,t,r,i){return this.ps.getDocumentsMatchingQuery(e,r,i).next((s=>(t.forEach((a=>{s=s.insert(a.key,a)})),s)))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ah="LocalStore",bE=3e8,Nl=class{constructor(e,t,r,i){this.persistence=e,this.Fs=t,this.serializer=i,this.Ms=new qe(_e),this.xs=new an((s=>vh(s)),Eh),this.Os=new Map,this.Ns=e.getRemoteDocumentCache(),this.Pi=e.getTargetCache(),this.Ii=e.getBundleCache(),this.Bs(r)}Bs(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new _l(this.Ns,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Ns.setIndexManager(this.indexManager),this.Fs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(t=>e.collect(t,this.Ms)))}};function AE(n,e,t,r){return new Nl(n,e,t,r)}async function Ag(n,e){let t=he(n);return await t.persistence.runTransaction("Handle user change","readonly",(r=>{let i;return t.mutationQueue.getAllMutationBatches(r).next((s=>(i=s,t.Bs(e),t.mutationQueue.getAllMutationBatches(r)))).next((s=>{let a=[],c=[],u=we();for(let h of i){a.push(h.batchId);for(let g of h.mutations)u=u.add(g.key)}for(let h of s){c.push(h.batchId);for(let g of h.mutations)u=u.add(g.key)}return t.localDocuments.getDocuments(r,u).next((h=>({Ls:h,removedBatchIds:a,addedBatchIds:c})))}))}))}function SE(n,e){let t=he(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",(r=>{let i=e.batch.keys(),s=t.Ns.newChangeBuffer({trackRemovals:!0});return(function(c,u,h,g){let y=h.batch,b=y.keys(),A=z.resolve();return b.forEach((S=>{A=A.next((()=>g.getEntry(u,S))).next((R=>{let k=h.docVersions.get(S);Ee(k!==null,48541),R.version.compareTo(k)<0&&(y.applyToRemoteDocument(R,h),R.isValidDocument()&&(R.setReadTime(h.commitVersion),g.addEntry(R)))}))})),A.next((()=>c.mutationQueue.removeMutationBatch(u,y)))})(t,r,e,s).next((()=>s.apply(r))).next((()=>t.mutationQueue.performConsistencyCheck(r))).next((()=>t.documentOverlayCache.removeOverlaysForBatchId(r,i,e.batch.batchId))).next((()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,(function(c){let u=we();for(let h=0;h<c.mutationResults.length;++h)c.mutationResults[h].transformResults.length>0&&(u=u.add(c.batch.mutations[h].key));return u})(e)))).next((()=>t.localDocuments.getDocuments(r,i)))}))}function Sg(n){let e=he(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(t=>e.Pi.getLastRemoteSnapshotVersion(t)))}function RE(n,e){let t=he(n),r=e.snapshotVersion,i=t.Ms;return t.persistence.runTransaction("Apply remote event","readwrite-primary",(s=>{let a=t.Ns.newChangeBuffer({trackRemovals:!0});i=t.Ms;let c=[];e.targetChanges.forEach(((g,y)=>{let b=i.get(y);if(!b)return;c.push(t.Pi.removeMatchingKeys(s,g.removedDocuments,y).next((()=>t.Pi.addMatchingKeys(s,g.addedDocuments,y))));let A=b.withSequenceNumber(s.currentSequenceNumber);e.targetMismatches.get(y)!==null?A=A.withResumeToken(st.EMPTY_BYTE_STRING,ue.min()).withLastLimboFreeSnapshotVersion(ue.min()):g.resumeToken.approximateByteSize()>0&&(A=A.withResumeToken(g.resumeToken,r)),i=i.insert(y,A),(function(R,k,L){return R.resumeToken.approximateByteSize()===0||k.snapshotVersion.toMicroseconds()-R.snapshotVersion.toMicroseconds()>=bE?!0:L.addedDocuments.size+L.modifiedDocuments.size+L.removedDocuments.size>0})(b,A,g)&&c.push(t.Pi.updateTargetData(s,A))}));let u=cn(),h=we();if(e.documentUpdates.forEach((g=>{e.resolvedLimboDocuments.has(g)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(s,g))})),c.push(PE(s,a,e.documentUpdates).next((g=>{u=g.ks,h=g.qs}))),!r.isEqual(ue.min())){let g=t.Pi.getLastRemoteSnapshotVersion(s).next((y=>t.Pi.setTargetsMetadata(s,s.currentSequenceNumber,r)));c.push(g)}return z.waitFor(c).next((()=>a.apply(s))).next((()=>t.localDocuments.getLocalViewOfDocuments(s,u,h))).next((()=>u))})).then((s=>(t.Ms=i,s)))}function PE(n,e,t){let r=we(),i=we();return t.forEach((s=>r=r.add(s))),e.getEntries(n,r).next((s=>{let a=cn();return t.forEach(((c,u)=>{let h=s.get(c);u.isFoundDocument()!==h.isFoundDocument()&&(i=i.add(c)),u.isNoDocument()&&u.version.isEqual(ue.min())?(e.removeEntry(c,u.readTime),a=a.insert(c,u)):!h.isValidDocument()||u.version.compareTo(h.version)>0||u.version.compareTo(h.version)===0&&h.hasPendingWrites?(e.addEntry(u),a=a.insert(c,u)):X(Ah,"Ignoring outdated watch update for ",c,". Current version:",h.version," Watch version:",u.version)})),{ks:a,qs:i}}))}function kE(n,e){let t=he(n);return t.persistence.runTransaction("Get next mutation batch","readonly",(r=>(e===void 0&&(e=gh),t.mutationQueue.getNextMutationBatchAfterBatchId(r,e))))}function CE(n,e){let t=he(n);return t.persistence.runTransaction("Allocate target","readwrite",(r=>{let i;return t.Pi.getTargetData(r,e).next((s=>s?(i=s,z.resolve(i)):t.Pi.allocateTargetId(r).next((a=>(i=new _s(e,a,"TargetPurposeListen",r.currentSequenceNumber),t.Pi.addTargetData(r,i).next((()=>i)))))))})).then((r=>{let i=t.Ms.get(r.targetId);return(i===null||r.snapshotVersion.compareTo(i.snapshotVersion)>0)&&(t.Ms=t.Ms.insert(r.targetId,r),t.xs.set(e,r.targetId)),r}))}async function Dl(n,e,t){let r=he(n),i=r.Ms.get(e),s=t?"readwrite":"readwrite-primary";try{t||await r.persistence.runTransaction("Release target",s,(a=>r.persistence.referenceDelegate.removeTarget(a,i)))}catch(a){if(!di(a))throw a;X(Ah,`Failed to update sequence numbers for target ${e}: ${a}`)}r.Ms=r.Ms.remove(e),r.xs.delete(i.target)}function cm(n,e,t){let r=he(n),i=ue.min(),s=we();return r.persistence.runTransaction("Execute query","readwrite",(a=>(function(u,h,g){let y=he(u),b=y.xs.get(g);return b!==void 0?z.resolve(y.Ms.get(b)):y.Pi.getTargetData(h,g)})(r,a,Gt(e)).next((c=>{if(c)return i=c.lastLimboFreeSnapshotVersion,r.Pi.getMatchingKeysForTargetId(a,c.targetId).next((u=>{s=u}))})).next((()=>r.Fs.getDocumentsMatchingQuery(a,e,t?i:ue.min(),t?s:we()))).next((c=>(NE(r,zv(e),c),{documents:c,Qs:s})))))}function NE(n,e,t){let r=n.Os.get(e)||ue.min();t.forEach(((i,s)=>{s.readTime.compareTo(r)>0&&(r=s.readTime)})),n.Os.set(e,r)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var aa=class{constructor(){this.activeTargetIds=Qv()}zs(e){this.activeTargetIds=this.activeTargetIds.add(e)}js(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Gs(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}};var xl=class{constructor(){this.Mo=new aa,this.xo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,r){}addLocalQueryTarget(e,t=!0){return t&&this.Mo.zs(e),this.xo[e]||"not-current"}updateQueryState(e,t,r){this.xo[e]=t}removeLocalQueryTarget(e){this.Mo.js(e)}isLocalQueryTarget(e){return this.Mo.activeTargetIds.has(e)}clearQueryState(e){delete this.xo[e]}getAllActiveQueryTargets(){return this.Mo.activeTargetIds}isActiveQueryTarget(e){return this.Mo.activeTargetIds.has(e)}start(){return this.Mo=new aa,Promise.resolve()}handleUserChange(e,t,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ol=class{Oo(e){}shutdown(){}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var um="ConnectivityMonitor",ca=class{constructor(){this.No=()=>this.Bo(),this.Lo=()=>this.ko(),this.qo=[],this.Qo()}Oo(e){this.qo.push(e)}shutdown(){window.removeEventListener("online",this.No),window.removeEventListener("offline",this.Lo)}Qo(){window.addEventListener("online",this.No),window.addEventListener("offline",this.Lo)}Bo(){X(um,"Network connectivity changed: AVAILABLE");for(let e of this.qo)e(0)}ko(){X(um,"Network connectivity changed: UNAVAILABLE");for(let e of this.qo)e(1)}static v(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};/**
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
 */var Fo=null;function Vl(){return Fo===null?Fo=(function(){return 268435456+Math.round(2147483648*Math.random())})():Fo++,"0x"+Fo.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Su="RestConnection",DE={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"},Ml=class{get $o(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.Uo=t+"://"+e.host,this.Ko=`projects/${r}/databases/${i}`,this.Wo=this.databaseId.database===Wo?`project_id=${r}`:`project_id=${r}&database_id=${i}`}Go(e,t,r,i,s){let a=Vl(),c=this.zo(e,t.toUriEncodedString());X(Su,`Sending RPC '${e}' ${a}:`,c,r);let u={"google-cloud-resource-prefix":this.Ko,"x-goog-request-params":this.Wo};this.jo(u,i,s);let{host:h}=new URL(c),g=Jn(h);return this.Jo(e,c,u,r,g).then((y=>(X(Su,`Received RPC '${e}' ${a}: `,y),y)),(y=>{throw Kr(Su,`RPC '${e}' ${a} failed with error: `,y,"url: ",c,"request:",r),y}))}Ho(e,t,r,i,s,a){return this.Go(e,t,r,i,s)}jo(e,t,r){e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+li})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach(((i,s)=>e[s]=i)),r&&r.headers.forEach(((i,s)=>e[s]=i))}zo(e,t){let r=DE[e];return`${this.Uo}/v1/${t}:${r}`}terminate(){}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ll=class{constructor(e){this.Yo=e.Yo,this.Zo=e.Zo}Xo(e){this.e_=e}t_(e){this.n_=e}r_(e){this.i_=e}onMessage(e){this.s_=e}close(){this.Zo()}send(e){this.Yo(e)}o_(){this.e_()}__(){this.n_()}a_(e){this.i_(e)}u_(e){this.s_(e)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var it="WebChannelConnection",Fl=class extends Ml{constructor(e){super(e),this.c_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}Jo(e,t,r,i,s){let a=Vl();return new Promise(((c,u)=>{let h=new Iu;h.setWithCredentials(!0),h.listenOnce(vu.COMPLETE,(()=>{try{switch(h.getLastErrorCode()){case is.NO_ERROR:let y=h.getResponseJson();X(it,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(y)),c(y);break;case is.TIMEOUT:X(it,`RPC '${e}' ${a} timed out`),u(new Q(q.DEADLINE_EXCEEDED,"Request time out"));break;case is.HTTP_ERROR:let b=h.getStatus();if(X(it,`RPC '${e}' ${a} failed with status:`,b,"response text:",h.getResponseText()),b>0){let A=h.getResponseJson();Array.isArray(A)&&(A=A[0]);let S=A?.error;if(S&&S.status&&S.message){let R=(function(L){let P=L.toLowerCase().replace(/_/g,"-");return Object.values(q).indexOf(P)>=0?P:q.UNKNOWN})(S.status);u(new Q(R,S.message))}else u(new Q(q.UNKNOWN,"Server responded with status "+h.getStatus()))}else u(new Q(q.UNAVAILABLE,"Connection failed."));break;default:oe(9055,{l_:e,streamId:a,h_:h.getLastErrorCode(),P_:h.getLastError()})}}finally{X(it,`RPC '${e}' ${a} completed.`)}}));let g=JSON.stringify(i);X(it,`RPC '${e}' ${a} sending request:`,i),h.send(t,"POST",g,r,15)}))}T_(e,t,r){let i=Vl(),s=[this.Uo,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=bu(),c=Tu(),u={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},h=this.longPollingOptions.timeoutSeconds;h!==void 0&&(u.longPollingTimeout=Math.round(1e3*h)),this.useFetchStreams&&(u.useFetchStreams=!0),this.jo(u.initMessageHeaders,t,r),u.encodeInitMessageHeaders=!0;let g=s.join("");X(it,`Creating RPC '${e}' stream ${i}: ${g}`,u);let y=a.createWebChannel(g,u);this.I_(y);let b=!1,A=!1,S=new Ll({Yo:k=>{A?X(it,`Not sending because RPC '${e}' stream ${i} is closed:`,k):(b||(X(it,`Opening RPC '${e}' stream ${i} transport.`),y.open(),b=!0),X(it,`RPC '${e}' stream ${i} sending:`,k),y.send(k))},Zo:()=>y.close()}),R=(k,L,P)=>{k.listen(L,(O=>{try{P(O)}catch(D){setTimeout((()=>{throw D}),0)}}))};return R(y,Fr.EventType.OPEN,(()=>{A||(X(it,`RPC '${e}' stream ${i} transport opened.`),S.o_())})),R(y,Fr.EventType.CLOSE,(()=>{A||(A=!0,X(it,`RPC '${e}' stream ${i} transport closed`),S.a_(),this.E_(y))})),R(y,Fr.EventType.ERROR,(k=>{A||(A=!0,Kr(it,`RPC '${e}' stream ${i} transport errored. Name:`,k.name,"Message:",k.message),S.a_(new Q(q.UNAVAILABLE,"The operation could not be completed")))})),R(y,Fr.EventType.MESSAGE,(k=>{if(!A){let L=k.data[0];Ee(!!L,16349);let P=L,O=P?.error||P[0]?.error;if(O){X(it,`RPC '${e}' stream ${i} received error:`,O);let D=O.status,x=(function(d){let f=Ge[d];if(f!==void 0)return mg(f)})(D),I=O.message;x===void 0&&(x=q.INTERNAL,I="Unknown error status: "+D+" with message "+O.message),A=!0,S.a_(new Q(x,I)),y.close()}else X(it,`RPC '${e}' stream ${i} received:`,L),S.u_(L)}})),R(c,Eu.STAT_EVENT,(k=>{k.stat===Vo.PROXY?X(it,`RPC '${e}' stream ${i} detected buffering proxy`):k.stat===Vo.NOPROXY&&X(it,`RPC '${e}' stream ${i} detected no buffering proxy`)})),setTimeout((()=>{S.__()}),0),S}terminate(){this.c_.forEach((e=>e.close())),this.c_=[]}I_(e){this.c_.push(e)}E_(e){this.c_=this.c_.filter((t=>t===e))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */function Ru(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Pa(n){return new ol(n,!0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vs=class{constructor(e,t,r=1e3,i=1.5,s=6e4){this.Mi=e,this.timerId=t,this.d_=r,this.A_=i,this.R_=s,this.V_=0,this.m_=null,this.f_=Date.now(),this.reset()}reset(){this.V_=0}g_(){this.V_=this.R_}p_(e){this.cancel();let t=Math.floor(this.V_+this.y_()),r=Math.max(0,Date.now()-this.f_),i=Math.max(0,t-r);i>0&&X("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.V_} ms, delay with jitter: ${t} ms, last attempt: ${r} ms ago)`),this.m_=this.Mi.enqueueAfterDelay(this.timerId,i,(()=>(this.f_=Date.now(),e()))),this.V_*=this.A_,this.V_<this.d_&&(this.V_=this.d_),this.V_>this.R_&&(this.V_=this.R_)}w_(){this.m_!==null&&(this.m_.skipDelay(),this.m_=null)}cancel(){this.m_!==null&&(this.m_.cancel(),this.m_=null)}y_(){return(Math.random()-.5)*this.V_}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var lm="PersistentStream",ua=class{constructor(e,t,r,i,s,a,c,u){this.Mi=e,this.S_=r,this.b_=i,this.connection=s,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=c,this.listener=u,this.state=0,this.D_=0,this.C_=null,this.v_=null,this.stream=null,this.F_=0,this.M_=new vs(e,t)}x_(){return this.state===1||this.state===5||this.O_()}O_(){return this.state===2||this.state===3}start(){this.F_=0,this.state!==4?this.auth():this.N_()}async stop(){this.x_()&&await this.close(0)}B_(){this.state=0,this.M_.reset()}L_(){this.O_()&&this.C_===null&&(this.C_=this.Mi.enqueueAfterDelay(this.S_,6e4,(()=>this.k_())))}q_(e){this.Q_(),this.stream.send(e)}async k_(){if(this.O_())return this.close(0)}Q_(){this.C_&&(this.C_.cancel(),this.C_=null)}U_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.Q_(),this.U_(),this.M_.cancel(),this.D_++,e!==4?this.M_.reset():t&&t.code===q.RESOURCE_EXHAUSTED?(rn(t.toString()),rn("Using maximum backoff delay to prevent overloading the backend."),this.M_.g_()):t&&t.code===q.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.K_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.r_(t)}K_(){}auth(){this.state=1;let e=this.W_(this.D_),t=this.D_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([r,i])=>{this.D_===t&&this.G_(r,i)}),(r=>{e((()=>{let i=new Q(q.UNKNOWN,"Fetching auth token failed: "+r.message);return this.z_(i)}))}))}G_(e,t){let r=this.W_(this.D_);this.stream=this.j_(e,t),this.stream.Xo((()=>{r((()=>this.listener.Xo()))})),this.stream.t_((()=>{r((()=>(this.state=2,this.v_=this.Mi.enqueueAfterDelay(this.b_,1e4,(()=>(this.O_()&&(this.state=3),Promise.resolve()))),this.listener.t_())))})),this.stream.r_((i=>{r((()=>this.z_(i)))})),this.stream.onMessage((i=>{r((()=>++this.F_==1?this.J_(i):this.onNext(i)))}))}N_(){this.state=5,this.M_.p_((async()=>{this.state=0,this.start()}))}z_(e){return X(lm,`close with error: ${e}`),this.stream=null,this.close(4,e)}W_(e){return t=>{this.Mi.enqueueAndForget((()=>this.D_===e?t():(X(lm,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}},Ul=class extends ua{constructor(e,t,r,i,s,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,r,i,a),this.serializer=s}j_(e,t){return this.connection.T_("Listen",e,t)}J_(e){return this.onNext(e)}onNext(e){this.M_.reset();let t=hE(this.serializer,e),r=(function(s){if(!("targetChange"in s))return ue.min();let a=s.targetChange;return a.targetIds&&a.targetIds.length?ue.min():a.readTime?yt(a.readTime):ue.min()})(e);return this.listener.H_(t,r)}Y_(e){let t={};t.database=ul(this.serializer),t.addTarget=(function(s,a){let c,u=a.target;if(c=Ju(u)?{documents:fE(s,u)}:{query:pE(s,u).ft},c.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){c.resumeToken=gg(s,a.resumeToken);let h=al(s,a.expectedCount);h!==null&&(c.expectedCount=h)}else if(a.snapshotVersion.compareTo(ue.min())>0){c.readTime=na(s,a.snapshotVersion.toTimestamp());let h=al(s,a.expectedCount);h!==null&&(c.expectedCount=h)}return c})(this.serializer,e);let r=gE(this.serializer,e);r&&(t.labels=r),this.q_(t)}Z_(e){let t={};t.database=ul(this.serializer),t.removeTarget=e,this.q_(t)}},Bl=class extends ua{constructor(e,t,r,i,s,a){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,r,i,a),this.serializer=s}get X_(){return this.F_>0}start(){this.lastStreamToken=void 0,super.start()}K_(){this.X_&&this.ea([])}j_(e,t){return this.connection.T_("Write",e,t)}J_(e){return Ee(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,Ee(!e.writeResults||e.writeResults.length===0,55816),this.listener.ta()}onNext(e){Ee(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.M_.reset();let t=dE(e.writeResults,e.commitTime),r=yt(e.commitTime);return this.listener.na(r,t)}ra(){let e={};e.database=ul(this.serializer),this.q_(e)}ea(e){let t={streamToken:this.lastStreamToken,writes:e.map((r=>Ig(this.serializer,r)))};this.q_(t)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ql=class{},jl=class extends ql{constructor(e,t,r,i){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=i,this.ia=!1}sa(){if(this.ia)throw new Q(q.FAILED_PRECONDITION,"The client has already been terminated.")}Go(e,t,r,i){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([s,a])=>this.connection.Go(e,cl(t,r),i,s,a))).catch((s=>{throw s.name==="FirebaseError"?(s.code===q.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),s):new Q(q.UNKNOWN,s.toString())}))}Ho(e,t,r,i,s){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([a,c])=>this.connection.Ho(e,cl(t,r),i,a,c,s))).catch((a=>{throw a.name==="FirebaseError"?(a.code===q.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new Q(q.UNKNOWN,a.toString())}))}terminate(){this.ia=!0,this.connection.terminate()}},zl=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.oa=0,this._a=null,this.aa=!0}ua(){this.oa===0&&(this.ca("Unknown"),this._a=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this._a=null,this.la("Backend didn't respond within 10 seconds."),this.ca("Offline"),Promise.resolve()))))}ha(e){this.state==="Online"?this.ca("Unknown"):(this.oa++,this.oa>=1&&(this.Pa(),this.la(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ca("Offline")))}set(e){this.Pa(),this.oa=0,e==="Online"&&(this.aa=!1),this.ca(e)}ca(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}la(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.aa?(rn(t),this.aa=!1):X("OnlineStateTracker",t)}Pa(){this._a!==null&&(this._a.cancel(),this._a=null)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gr="RemoteStore",Gl=class{constructor(e,t,r,i,s){this.localStore=e,this.datastore=t,this.asyncQueue=r,this.remoteSyncer={},this.Ta=[],this.Ia=new Map,this.Ea=new Set,this.da=[],this.Aa=s,this.Aa.Oo((a=>{r.enqueueAndForget((async()=>{wr(this)&&(X(gr,"Restarting streams for network reachability change."),await(async function(u){let h=he(u);h.Ea.add(4),await ks(h),h.Ra.set("Unknown"),h.Ea.delete(4),await ka(h)})(this))}))})),this.Ra=new zl(r,i)}};async function ka(n){if(wr(n))for(let e of n.da)await e(!0)}async function ks(n){for(let e of n.da)await e(!1)}function Rg(n,e){let t=he(n);t.Ia.has(e.targetId)||(t.Ia.set(e.targetId,e),kh(t)?Ph(t):fi(t).O_()&&Rh(t,e))}function Sh(n,e){let t=he(n),r=fi(t);t.Ia.delete(e),r.O_()&&Pg(t,e),t.Ia.size===0&&(r.O_()?r.L_():wr(t)&&t.Ra.set("Unknown"))}function Rh(n,e){if(n.Va.Ue(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(ue.min())>0){let t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}fi(n).Y_(e)}function Pg(n,e){n.Va.Ue(e),fi(n).Z_(e)}function Ph(n){n.Va=new sl({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),At:e=>n.Ia.get(e)||null,ht:()=>n.datastore.serializer.databaseId}),fi(n).start(),n.Ra.ua()}function kh(n){return wr(n)&&!fi(n).x_()&&n.Ia.size>0}function wr(n){return he(n).Ea.size===0}function kg(n){n.Va=void 0}async function xE(n){n.Ra.set("Online")}async function OE(n){n.Ia.forEach(((e,t)=>{Rh(n,e)}))}async function VE(n,e){kg(n),kh(n)?(n.Ra.ha(e),Ph(n)):n.Ra.set("Unknown")}async function ME(n,e,t){if(n.Ra.set("Online"),e instanceof ea&&e.state===2&&e.cause)try{await(async function(i,s){let a=s.cause;for(let c of s.targetIds)i.Ia.has(c)&&(await i.remoteSyncer.rejectListen(c,a),i.Ia.delete(c),i.Va.removeTarget(c))})(n,e)}catch(r){X(gr,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await la(n,r)}else if(e instanceof Gr?n.Va.Ze(e):e instanceof Zo?n.Va.st(e):n.Va.tt(e),!t.isEqual(ue.min()))try{let r=await Sg(n.localStore);t.compareTo(r)>=0&&await(function(s,a){let c=s.Va.Tt(a);return c.targetChanges.forEach(((u,h)=>{if(u.resumeToken.approximateByteSize()>0){let g=s.Ia.get(h);g&&s.Ia.set(h,g.withResumeToken(u.resumeToken,a))}})),c.targetMismatches.forEach(((u,h)=>{let g=s.Ia.get(u);if(!g)return;s.Ia.set(u,g.withResumeToken(st.EMPTY_BYTE_STRING,g.snapshotVersion)),Pg(s,u);let y=new _s(g.target,u,h,g.sequenceNumber);Rh(s,y)})),s.remoteSyncer.applyRemoteEvent(c)})(n,t)}catch(r){X(gr,"Failed to raise snapshot:",r),await la(n,r)}}async function la(n,e,t){if(!di(e))throw e;n.Ea.add(1),await ks(n),n.Ra.set("Offline"),t||(t=()=>Sg(n.localStore)),n.asyncQueue.enqueueRetryable((async()=>{X(gr,"Retrying IndexedDB access"),await t(),n.Ea.delete(1),await ka(n)}))}function Cg(n,e){return e().catch((t=>la(n,t,e)))}async function Ca(n){let e=he(n),t=On(e),r=e.Ta.length>0?e.Ta[e.Ta.length-1].batchId:gh;for(;LE(e);)try{let i=await kE(e.localStore,r);if(i===null){e.Ta.length===0&&t.L_();break}r=i.batchId,FE(e,i)}catch(i){await la(e,i)}Ng(e)&&Dg(e)}function LE(n){return wr(n)&&n.Ta.length<10}function FE(n,e){n.Ta.push(e);let t=On(n);t.O_()&&t.X_&&t.ea(e.mutations)}function Ng(n){return wr(n)&&!On(n).x_()&&n.Ta.length>0}function Dg(n){On(n).start()}async function UE(n){On(n).ra()}async function BE(n){let e=On(n);for(let t of n.Ta)e.ea(t.mutations)}async function qE(n,e,t){let r=n.Ta.shift(),i=tl.from(r,e,t);await Cg(n,(()=>n.remoteSyncer.applySuccessfulWrite(i))),await Ca(n)}async function jE(n,e){e&&On(n).X_&&await(async function(r,i){if((function(a){return pg(a)&&a!==q.ABORTED})(i.code)){let s=r.Ta.shift();On(r).B_(),await Cg(r,(()=>r.remoteSyncer.rejectFailedWrite(s.batchId,i))),await Ca(r)}})(n,e),Ng(n)&&Dg(n)}async function hm(n,e){let t=he(n);t.asyncQueue.verifyOperationInProgress(),X(gr,"RemoteStore received new credentials");let r=wr(t);t.Ea.add(3),await ks(t),r&&t.Ra.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ea.delete(3),await ka(t)}async function zE(n,e){let t=he(n);e?(t.Ea.delete(2),await ka(t)):e||(t.Ea.add(2),await ks(t),t.Ra.set("Unknown"))}function fi(n){return n.ma||(n.ma=(function(t,r,i){let s=he(t);return s.sa(),new Ul(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)})(n.datastore,n.asyncQueue,{Xo:xE.bind(null,n),t_:OE.bind(null,n),r_:VE.bind(null,n),H_:ME.bind(null,n)}),n.da.push((async e=>{e?(n.ma.B_(),kh(n)?Ph(n):n.Ra.set("Unknown")):(await n.ma.stop(),kg(n))}))),n.ma}function On(n){return n.fa||(n.fa=(function(t,r,i){let s=he(t);return s.sa(),new Bl(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)})(n.datastore,n.asyncQueue,{Xo:()=>Promise.resolve(),t_:UE.bind(null,n),r_:jE.bind(null,n),ta:BE.bind(null,n),na:qE.bind(null,n)}),n.da.push((async e=>{e?(n.fa.B_(),await Ca(n)):(await n.fa.stop(),n.Ta.length>0&&(X(gr,`Stopping write stream with ${n.Ta.length} pending writes`),n.Ta=[]))}))),n.fa}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $l=class n{constructor(e,t,r,i,s){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=r,this.op=i,this.removalCallback=s,this.deferred=new kt,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((a=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,t,r,i,s){let a=Date.now()+r,c=new n(e,t,a,i,s);return c.start(r),c}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new Q(q.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function Ch(n,e){if(rn("AsyncQueue",`${e}: ${n}`),di(n))return new Q(q.UNAVAILABLE,`${e}: ${n}`);throw n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ha=class n{static emptySet(e){return new n(e.comparator)}constructor(e){this.comparator=e?(t,r)=>e(t,r)||ae.comparator(t.key,r.key):(t,r)=>ae.comparator(t.key,r.key),this.keyedMap=ss(),this.sortedSet=new qe(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((t,r)=>(e(t),!1)))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;t.hasNext();){let i=t.getNext().key,s=r.getNext().key;if(!i.isEqual(s))return!1}return!0}toString(){let e=[];return this.forEach((t=>{e.push(t.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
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
 */var da=class{constructor(){this.ga=new qe(ae.comparator)}track(e){let t=e.doc.key,r=this.ga.get(t);r?e.type!==0&&r.type===3?this.ga=this.ga.insert(t,e):e.type===3&&r.type!==1?this.ga=this.ga.insert(t,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.ga=this.ga.insert(t,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.ga=this.ga.insert(t,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.ga=this.ga.remove(t):e.type===1&&r.type===2?this.ga=this.ga.insert(t,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.ga=this.ga.insert(t,{type:2,doc:e.doc}):oe(63341,{Rt:e,pa:r}):this.ga=this.ga.insert(t,e)}ya(){let e=[];return this.ga.inorderTraversal(((t,r)=>{e.push(r)})),e}},ii=class n{constructor(e,t,r,i,s,a,c,u,h){this.query=e,this.docs=t,this.oldDocs=r,this.docChanges=i,this.mutatedKeys=s,this.fromCache=a,this.syncStateChanged=c,this.excludesMetadataChanges=u,this.hasCachedResults=h}static fromInitialDocuments(e,t,r,i,s){let a=[];return t.forEach((c=>{a.push({type:0,doc:c})})),new n(e,t,ha.emptySet(t),a,r,i,!0,!1,s)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Sa(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,r=e.docChanges;if(t.length!==r.length)return!1;for(let i=0;i<t.length;i++)if(t[i].type!==r[i].type||!t[i].doc.isEqual(r[i].doc))return!1;return!0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Kl=class{constructor(){this.wa=void 0,this.Sa=[]}ba(){return this.Sa.some((e=>e.Da()))}},Wl=class{constructor(){this.queries=dm(),this.onlineState="Unknown",this.Ca=new Set}terminate(){(function(t,r){let i=he(t),s=i.queries;i.queries=dm(),s.forEach(((a,c)=>{for(let u of c.Sa)u.onError(r)}))})(this,new Q(q.ABORTED,"Firestore shutting down"))}};function dm(){return new an((n=>ng(n)),Sa)}async function Nh(n,e){let t=he(n),r=3,i=e.query,s=t.queries.get(i);s?!s.ba()&&e.Da()&&(r=2):(s=new Kl,r=e.Da()?0:1);try{switch(r){case 0:s.wa=await t.onListen(i,!0);break;case 1:s.wa=await t.onListen(i,!1);break;case 2:await t.onFirstRemoteStoreListen(i)}}catch(a){let c=Ch(a,`Initialization of query '${Br(e.query)}' failed`);return void e.onError(c)}t.queries.set(i,s),s.Sa.push(e),e.va(t.onlineState),s.wa&&e.Fa(s.wa)&&xh(t)}async function Dh(n,e){let t=he(n),r=e.query,i=3,s=t.queries.get(r);if(s){let a=s.Sa.indexOf(e);a>=0&&(s.Sa.splice(a,1),s.Sa.length===0?i=e.Da()?0:1:!s.ba()&&e.Da()&&(i=2))}switch(i){case 0:return t.queries.delete(r),t.onUnlisten(r,!0);case 1:return t.queries.delete(r),t.onUnlisten(r,!1);case 2:return t.onLastRemoteStoreUnlisten(r);default:return}}function GE(n,e){let t=he(n),r=!1;for(let i of e){let s=i.query,a=t.queries.get(s);if(a){for(let c of a.Sa)c.Fa(i)&&(r=!0);a.wa=i}}r&&xh(t)}function $E(n,e,t){let r=he(n),i=r.queries.get(e);if(i)for(let s of i.Sa)s.onError(t);r.queries.delete(e)}function xh(n){n.Ca.forEach((e=>{e.next()}))}var Hl,fm;(fm=Hl||(Hl={})).Ma="default",fm.Cache="cache";var Es=class{constructor(e,t,r){this.query=e,this.xa=t,this.Oa=!1,this.Na=null,this.onlineState="Unknown",this.options=r||{}}Fa(e){if(!this.options.includeMetadataChanges){let r=[];for(let i of e.docChanges)i.type!==3&&r.push(i);e=new ii(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.Oa?this.Ba(e)&&(this.xa.next(e),t=!0):this.La(e,this.onlineState)&&(this.ka(e),t=!0),this.Na=e,t}onError(e){this.xa.error(e)}va(e){this.onlineState=e;let t=!1;return this.Na&&!this.Oa&&this.La(this.Na,e)&&(this.ka(this.Na),t=!0),t}La(e,t){if(!e.fromCache||!this.Da())return!0;let r=t!=="Offline";return(!this.options.qa||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Ba(e){if(e.docChanges.length>0)return!0;let t=this.Na&&this.Na.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}ka(e){e=ii.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.Oa=!0,this.xa.next(e)}Da(){return this.options.source!==Hl.Cache}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var fa=class{constructor(e){this.key=e}},pa=class{constructor(e){this.key=e}},Ql=class{constructor(e,t){this.query=e,this.Ya=t,this.Za=null,this.hasCachedResults=!1,this.current=!1,this.Xa=we(),this.mutatedKeys=we(),this.eu=rg(e),this.tu=new ha(this.eu)}get nu(){return this.Ya}ru(e,t){let r=t?t.iu:new da,i=t?t.tu:this.tu,s=t?t.mutatedKeys:this.mutatedKeys,a=i,c=!1,u=this.query.limitType==="F"&&i.size===this.query.limit?i.last():null,h=this.query.limitType==="L"&&i.size===this.query.limit?i.first():null;if(e.inorderTraversal(((g,y)=>{let b=i.get(g),A=Ra(this.query,y)?y:null,S=!!b&&this.mutatedKeys.has(b.key),R=!!A&&(A.hasLocalMutations||this.mutatedKeys.has(A.key)&&A.hasCommittedMutations),k=!1;b&&A?b.data.isEqual(A.data)?S!==R&&(r.track({type:3,doc:A}),k=!0):this.su(b,A)||(r.track({type:2,doc:A}),k=!0,(u&&this.eu(A,u)>0||h&&this.eu(A,h)<0)&&(c=!0)):!b&&A?(r.track({type:0,doc:A}),k=!0):b&&!A&&(r.track({type:1,doc:b}),k=!0,(u||h)&&(c=!0)),k&&(A?(a=a.add(A),s=R?s.add(g):s.delete(g)):(a=a.delete(g),s=s.delete(g)))})),this.query.limit!==null)for(;a.size>this.query.limit;){let g=this.query.limitType==="F"?a.last():a.first();a=a.delete(g.key),s=s.delete(g.key),r.track({type:1,doc:g})}return{tu:a,iu:r,Cs:c,mutatedKeys:s}}su(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,r,i){let s=this.tu;this.tu=e.tu,this.mutatedKeys=e.mutatedKeys;let a=e.iu.ya();a.sort(((g,y)=>(function(A,S){let R=k=>{switch(k){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return oe(20277,{Rt:k})}};return R(A)-R(S)})(g.type,y.type)||this.eu(g.doc,y.doc))),this.ou(r),i=i??!1;let c=t&&!i?this._u():[],u=this.Xa.size===0&&this.current&&!i?1:0,h=u!==this.Za;return this.Za=u,a.length!==0||h?{snapshot:new ii(this.query,e.tu,s,a,e.mutatedKeys,u===0,h,!1,!!r&&r.resumeToken.approximateByteSize()>0),au:c}:{au:c}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({tu:this.tu,iu:new da,mutatedKeys:this.mutatedKeys,Cs:!1},!1)):{au:[]}}uu(e){return!this.Ya.has(e)&&!!this.tu.has(e)&&!this.tu.get(e).hasLocalMutations}ou(e){e&&(e.addedDocuments.forEach((t=>this.Ya=this.Ya.add(t))),e.modifiedDocuments.forEach((t=>{})),e.removedDocuments.forEach((t=>this.Ya=this.Ya.delete(t))),this.current=e.current)}_u(){if(!this.current)return[];let e=this.Xa;this.Xa=we(),this.tu.forEach((r=>{this.uu(r.key)&&(this.Xa=this.Xa.add(r.key))}));let t=[];return e.forEach((r=>{this.Xa.has(r)||t.push(new pa(r))})),this.Xa.forEach((r=>{e.has(r)||t.push(new fa(r))})),t}cu(e){this.Ya=e.Qs,this.Xa=we();let t=this.ru(e.documents);return this.applyChanges(t,!0)}lu(){return ii.fromInitialDocuments(this.query,this.tu,this.mutatedKeys,this.Za===0,this.hasCachedResults)}},Oh="SyncEngine",Jl=class{constructor(e,t,r){this.query=e,this.targetId=t,this.view=r}},Yl=class{constructor(e){this.key=e,this.hu=!1}},Xl=class{constructor(e,t,r,i,s,a){this.localStore=e,this.remoteStore=t,this.eventManager=r,this.sharedClientState=i,this.currentUser=s,this.maxConcurrentLimboResolutions=a,this.Pu={},this.Tu=new an((c=>ng(c)),Sa),this.Iu=new Map,this.Eu=new Set,this.du=new qe(ae.comparator),this.Au=new Map,this.Ru=new Is,this.Vu={},this.mu=new Map,this.fu=ws.cr(),this.onlineState="Unknown",this.gu=void 0}get isPrimaryClient(){return this.gu===!0}};async function KE(n,e,t=!0){let r=Fg(n),i,s=r.Tu.get(e);return s?(r.sharedClientState.addLocalQueryTarget(s.targetId),i=s.view.lu()):i=await xg(r,e,t,!0),i}async function WE(n,e){let t=Fg(n);await xg(t,e,!0,!1)}async function xg(n,e,t,r){let i=await CE(n.localStore,Gt(e)),s=i.targetId,a=n.sharedClientState.addLocalQueryTarget(s,t),c;return r&&(c=await HE(n,e,s,a==="current",i.resumeToken)),n.isPrimaryClient&&t&&Rg(n.remoteStore,i),c}async function HE(n,e,t,r,i){n.pu=(y,b,A)=>(async function(R,k,L,P){let O=k.view.ru(L);O.Cs&&(O=await cm(R.localStore,k.query,!1).then((({documents:m})=>k.view.ru(m,O))));let D=P&&P.targetChanges.get(k.targetId),x=P&&P.targetMismatches.get(k.targetId)!=null,I=k.view.applyChanges(O,R.isPrimaryClient,D,x);return mm(R,k.targetId,I.au),I.snapshot})(n,y,b,A);let s=await cm(n.localStore,e,!0),a=new Ql(e,s.Qs),c=a.ru(s.documents),u=ys.createSynthesizedTargetChangeForCurrentChange(t,r&&n.onlineState!=="Offline",i),h=a.applyChanges(c,n.isPrimaryClient,u);mm(n,t,h.au);let g=new Jl(e,t,a);return n.Tu.set(e,g),n.Iu.has(t)?n.Iu.get(t).push(e):n.Iu.set(t,[e]),h.snapshot}async function QE(n,e,t){let r=he(n),i=r.Tu.get(e),s=r.Iu.get(i.targetId);if(s.length>1)return r.Iu.set(i.targetId,s.filter((a=>!Sa(a,e)))),void r.Tu.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(i.targetId),r.sharedClientState.isActiveQueryTarget(i.targetId)||await Dl(r.localStore,i.targetId,!1).then((()=>{r.sharedClientState.clearQueryState(i.targetId),t&&Sh(r.remoteStore,i.targetId),Zl(r,i.targetId)})).catch(hi)):(Zl(r,i.targetId),await Dl(r.localStore,i.targetId,!0))}async function JE(n,e){let t=he(n),r=t.Tu.get(e),i=t.Iu.get(r.targetId);t.isPrimaryClient&&i.length===1&&(t.sharedClientState.removeLocalQueryTarget(r.targetId),Sh(t.remoteStore,r.targetId))}async function YE(n,e,t){let r=iT(n);try{let i=await(function(a,c){let u=he(a),h=Se.now(),g=c.reduce(((A,S)=>A.add(S.key)),we()),y,b;return u.persistence.runTransaction("Locally write mutations","readwrite",(A=>{let S=cn(),R=we();return u.Ns.getEntries(A,g).next((k=>{S=k,S.forEach(((L,P)=>{P.isValidDocument()||(R=R.add(L))}))})).next((()=>u.localDocuments.getOverlayedDocuments(A,S))).next((k=>{y=k;let L=[];for(let P of c){let O=tE(P,y.get(P.key).overlayedDocument);O!=null&&L.push(new Kt(P.key,O,Qm(O.value.mapValue),mt.exists(!0)))}return u.mutationQueue.addMutationBatch(A,h,L,c)})).next((k=>{b=k;let L=k.applyToLocalDocumentSet(y,R);return u.documentOverlayCache.saveOverlays(A,k.batchId,L)}))})).then((()=>({batchId:b.batchId,changes:sg(y)})))})(r.localStore,e);r.sharedClientState.addPendingMutation(i.batchId),(function(a,c,u){let h=a.Vu[a.currentUser.toKey()];h||(h=new qe(_e)),h=h.insert(c,u),a.Vu[a.currentUser.toKey()]=h})(r,i.batchId,t),await Cs(r,i.changes),await Ca(r.remoteStore)}catch(i){let s=Ch(i,"Failed to persist write");t.reject(s)}}async function Og(n,e){let t=he(n);try{let r=await RE(t.localStore,e);e.targetChanges.forEach(((i,s)=>{let a=t.Au.get(s);a&&(Ee(i.addedDocuments.size+i.modifiedDocuments.size+i.removedDocuments.size<=1,22616),i.addedDocuments.size>0?a.hu=!0:i.modifiedDocuments.size>0?Ee(a.hu,14607):i.removedDocuments.size>0&&(Ee(a.hu,42227),a.hu=!1))})),await Cs(t,r,e)}catch(r){await hi(r)}}function pm(n,e,t){let r=he(n);if(r.isPrimaryClient&&t===0||!r.isPrimaryClient&&t===1){let i=[];r.Tu.forEach(((s,a)=>{let c=a.view.va(e);c.snapshot&&i.push(c.snapshot)})),(function(a,c){let u=he(a);u.onlineState=c;let h=!1;u.queries.forEach(((g,y)=>{for(let b of y.Sa)b.va(c)&&(h=!0)})),h&&xh(u)})(r.eventManager,e),i.length&&r.Pu.H_(i),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function XE(n,e,t){let r=he(n);r.sharedClientState.updateQueryState(e,"rejected",t);let i=r.Au.get(e),s=i&&i.key;if(s){let a=new qe(ae.comparator);a=a.insert(s,_t.newNoDocument(s,ue.min()));let c=we().add(s),u=new Xo(ue.min(),new Map,new qe(_e),a,c);await Og(r,u),r.du=r.du.remove(s),r.Au.delete(e),Vh(r)}else await Dl(r.localStore,e,!1).then((()=>Zl(r,e,t))).catch(hi)}async function ZE(n,e){let t=he(n),r=e.batch.batchId;try{let i=await SE(t.localStore,e);Mg(t,r,null),Vg(t,r),t.sharedClientState.updateMutationState(r,"acknowledged"),await Cs(t,i)}catch(i){await hi(i)}}async function eT(n,e,t){let r=he(n);try{let i=await(function(a,c){let u=he(a);return u.persistence.runTransaction("Reject batch","readwrite-primary",(h=>{let g;return u.mutationQueue.lookupMutationBatch(h,c).next((y=>(Ee(y!==null,37113),g=y.keys(),u.mutationQueue.removeMutationBatch(h,y)))).next((()=>u.mutationQueue.performConsistencyCheck(h))).next((()=>u.documentOverlayCache.removeOverlaysForBatchId(h,g,c))).next((()=>u.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(h,g))).next((()=>u.localDocuments.getDocuments(h,g)))}))})(r.localStore,e);Mg(r,e,t),Vg(r,e),r.sharedClientState.updateMutationState(e,"rejected",t),await Cs(r,i)}catch(i){await hi(i)}}function Vg(n,e){(n.mu.get(e)||[]).forEach((t=>{t.resolve()})),n.mu.delete(e)}function Mg(n,e,t){let r=he(n),i=r.Vu[r.currentUser.toKey()];if(i){let s=i.get(e);s&&(t?s.reject(t):s.resolve(),i=i.remove(e)),r.Vu[r.currentUser.toKey()]=i}}function Zl(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(let r of n.Iu.get(e))n.Tu.delete(r),t&&n.Pu.yu(r,t);n.Iu.delete(e),n.isPrimaryClient&&n.Ru.jr(e).forEach((r=>{n.Ru.containsKey(r)||Lg(n,r)}))}function Lg(n,e){n.Eu.delete(e.path.canonicalString());let t=n.du.get(e);t!==null&&(Sh(n.remoteStore,t),n.du=n.du.remove(e),n.Au.delete(t),Vh(n))}function mm(n,e,t){for(let r of t)r instanceof fa?(n.Ru.addReference(r.key,e),tT(n,r)):r instanceof pa?(X(Oh,"Document no longer in limbo: "+r.key),n.Ru.removeReference(r.key,e),n.Ru.containsKey(r.key)||Lg(n,r.key)):oe(19791,{wu:r})}function tT(n,e){let t=e.key,r=t.path.canonicalString();n.du.get(t)||n.Eu.has(r)||(X(Oh,"New document in limbo: "+t),n.Eu.add(r),Vh(n))}function Vh(n){for(;n.Eu.size>0&&n.du.size<n.maxConcurrentLimboResolutions;){let e=n.Eu.values().next().value;n.Eu.delete(e);let t=new ae(xe.fromString(e)),r=n.fu.next();n.Au.set(r,new Yl(t)),n.du=n.du.insert(t,r),Rg(n.remoteStore,new _s(Gt(Aa(t.path)),r,"TargetPurposeLimboResolution",Hr.ce))}}async function Cs(n,e,t){let r=he(n),i=[],s=[],a=[];r.Tu.isEmpty()||(r.Tu.forEach(((c,u)=>{a.push(r.pu(u,e,t).then((h=>{if((h||t)&&r.isPrimaryClient){let g=h?!h.fromCache:t?.targetChanges.get(u.targetId)?.current;r.sharedClientState.updateQueryState(u.targetId,g?"current":"not-current")}if(h){i.push(h);let g=Pl.As(u.targetId,h);s.push(g)}})))})),await Promise.all(a),r.Pu.H_(i),await(async function(u,h){let g=he(u);try{await g.persistence.runTransaction("notifyLocalViewChanges","readwrite",(y=>z.forEach(h,(b=>z.forEach(b.Es,(A=>g.persistence.referenceDelegate.addReference(y,b.targetId,A))).next((()=>z.forEach(b.ds,(A=>g.persistence.referenceDelegate.removeReference(y,b.targetId,A)))))))))}catch(y){if(!di(y))throw y;X(Ah,"Failed to update sequence numbers: "+y)}for(let y of h){let b=y.targetId;if(!y.fromCache){let A=g.Ms.get(b),S=A.snapshotVersion,R=A.withLastLimboFreeSnapshotVersion(S);g.Ms=g.Ms.insert(b,R)}}})(r.localStore,s))}async function nT(n,e){let t=he(n);if(!t.currentUser.isEqual(e)){X(Oh,"User change. New user:",e.toKey());let r=await Ag(t.localStore,e);t.currentUser=e,(function(s,a){s.mu.forEach((c=>{c.forEach((u=>{u.reject(new Q(q.CANCELLED,a))}))})),s.mu.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await Cs(t,r.Ls)}}function rT(n,e){let t=he(n),r=t.Au.get(e);if(r&&r.hu)return we().add(r.key);{let i=we(),s=t.Iu.get(e);if(!s)return i;for(let a of s){let c=t.Tu.get(a);i=i.unionWith(c.view.nu)}return i}}function Fg(n){let e=he(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=Og.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=rT.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=XE.bind(null,e),e.Pu.H_=GE.bind(null,e.eventManager),e.Pu.yu=$E.bind(null,e.eventManager),e}function iT(n){let e=he(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=ZE.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=eT.bind(null,e),e}var si=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Pa(e.databaseInfo.databaseId),this.sharedClientState=this.Du(e),this.persistence=this.Cu(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Fu(e,this.localStore),this.indexBackfillerScheduler=this.Mu(e,this.localStore)}Fu(e,t){return null}Mu(e,t){return null}vu(e){return AE(this.persistence,new Cl,e.initialUser,this.serializer)}Cu(e){return new sa(Rl.mi,this.serializer)}Du(e){return new xl}async terminate(){this.gcScheduler?.stop(),this.indexBackfillerScheduler?.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};si.provider={build:()=>new si};var eh=class extends si{constructor(e){super(),this.cacheSizeBytes=e}Fu(e,t){Ee(this.persistence.referenceDelegate instanceof oa,46915);let r=this.persistence.referenceDelegate.garbageCollector;return new pl(r,e.asyncQueue,t)}Cu(e){let t=this.cacheSizeBytes!==void 0?Rt.withCacheSize(this.cacheSizeBytes):Rt.DEFAULT;return new sa((r=>oa.mi(r,t)),this.serializer)}};var Ts=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>pm(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=nT.bind(null,this.syncEngine),await zE(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new Wl})()}createDatastore(e){let t=Pa(e.databaseInfo.databaseId),r=(function(s){return new Fl(s)})(e.databaseInfo);return(function(s,a,c,u){return new jl(s,a,c,u)})(e.authCredentials,e.appCheckCredentials,r,t)}createRemoteStore(e){return(function(r,i,s,a,c){return new Gl(r,i,s,a,c)})(this.localStore,this.datastore,e.asyncQueue,(t=>pm(this.syncEngine,t,0)),(function(){return ca.v()?new ca:new Ol})())}createSyncEngine(e,t){return(function(i,s,a,c,u,h,g){let y=new Xl(i,s,a,c,u,h);return g&&(y.gu=!0),y})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){await(async function(t){let r=he(t);X(gr,"RemoteStore shutting down."),r.Ea.add(5),await ks(r),r.Aa.shutdown(),r.Ra.set("Unknown")})(this.remoteStore),this.datastore?.terminate(),this.eventManager?.terminate()}};Ts.provider={build:()=>new Ts};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var bs=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Ou(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Ou(this.observer.error,e):rn("Uncaught Error in snapshot listener:",e.toString()))}Nu(){this.muted=!0}Ou(e,t){setTimeout((()=>{this.muted||e(t)}),0)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var th=class{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new Q(q.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;let t=await(async function(i,s){let a=he(i),c={documents:s.map((y=>ra(a.serializer,y)))},u=await a.Ho("BatchGetDocuments",a.serializer.databaseId,xe.emptyPath(),c,s.length),h=new Map;u.forEach((y=>{let b=lE(a.serializer,y);h.set(b.key.toString(),b)}));let g=[];return s.forEach((y=>{let b=h.get(y.toString());Ee(!!b,55234,{key:y}),g.push(b)})),g})(this.datastore,e);return t.forEach((r=>this.recordVersion(r))),t}set(e,t){this.write(t.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,t){try{this.write(t.toMutation(e,this.preconditionForUpdate(e)))}catch(r){this.lastTransactionError=r}this.writtenDocs.add(e.toString())}delete(e){this.write(new ri(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;let e=this.readVersions;this.mutations.forEach((t=>{e.delete(t.key.toString())})),e.forEach(((t,r)=>{let i=ae.fromPath(r);this.mutations.push(new Yo(i,this.precondition(i)))})),await(async function(r,i){let s=he(r),a={writes:i.map((c=>Ig(s.serializer,c)))};await s.Go("Commit",s.serializer.databaseId,xe.emptyPath(),a)})(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let t;if(e.isFoundDocument())t=e.version;else{if(!e.isNoDocument())throw oe(50498,{Gu:e.constructor.name});t=ue.min()}let r=this.readVersions.get(e.key.toString());if(r){if(!t.isEqual(r))throw new Q(q.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),t)}precondition(e){let t=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&t?t.isEqual(ue.min())?mt.exists(!1):mt.updateTime(t):mt.none()}preconditionForUpdate(e){let t=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&t){if(t.isEqual(ue.min()))throw new Q(q.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return mt.updateTime(t)}return mt.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var nh=class{constructor(e,t,r,i,s){this.asyncQueue=e,this.datastore=t,this.options=r,this.updateFunction=i,this.deferred=s,this.zu=r.maxAttempts,this.M_=new vs(this.asyncQueue,"transaction_retry")}ju(){this.zu-=1,this.Ju()}Ju(){this.M_.p_((async()=>{let e=new th(this.datastore),t=this.Hu(e);t&&t.then((r=>{this.asyncQueue.enqueueAndForget((()=>e.commit().then((()=>{this.deferred.resolve(r)})).catch((i=>{this.Yu(i)}))))})).catch((r=>{this.Yu(r)}))}))}Hu(e){try{let t=this.updateFunction(e);return!Ps(t)&&t.catch&&t.then?t:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(t){return this.deferred.reject(t),null}}Yu(e){this.zu>0&&this.Zu(e)?(this.zu-=1,this.asyncQueue.enqueueAndForget((()=>(this.Ju(),Promise.resolve())))):this.deferred.reject(e)}Zu(e){if(e?.name==="FirebaseError"){let t=e.code;return t==="aborted"||t==="failed-precondition"||t==="already-exists"||!pg(t)}return!1}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vn="FirestoreClient",rh=class{constructor(e,t,r,i,s){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=r,this.databaseInfo=i,this.user=Ze.UNAUTHENTICATED,this.clientId=ds.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=s,this.authCredentials.start(r,(async a=>{X(Vn,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a})),this.appCheckCredentials.start(r,(a=>(X(Vn,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new kt;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let r=Ch(t,"Failed to shutdown persistence");e.reject(r)}})),e.promise}};async function Pu(n,e){n.asyncQueue.verifyOperationInProgress(),X(Vn,"Initializing OfflineComponentProvider");let t=n.configuration;await e.initialize(t);let r=t.initialUser;n.setCredentialChangeListener((async i=>{r.isEqual(i)||(await Ag(e.localStore,i),r=i)})),e.persistence.setDatabaseDeletedListener((()=>n.terminate())),n._offlineComponents=e}async function gm(n,e){n.asyncQueue.verifyOperationInProgress();let t=await sT(n);X(Vn,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener((r=>hm(e.remoteStore,r))),n.setAppCheckTokenChangeListener(((r,i)=>hm(e.remoteStore,i))),n._onlineComponents=e}async function sT(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){X(Vn,"Using user provided OfflineComponentProvider");try{await Pu(n,n._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!(function(i){return i.name==="FirebaseError"?i.code===q.FAILED_PRECONDITION||i.code===q.UNIMPLEMENTED:!(typeof DOMException<"u"&&i instanceof DOMException)||i.code===22||i.code===20||i.code===11})(t))throw t;Kr("Error using user provided cache. Falling back to memory cache: "+t),await Pu(n,new si)}}else X(Vn,"Using default OfflineComponentProvider"),await Pu(n,new eh(void 0));return n._offlineComponents}async function Mh(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(X(Vn,"Using user provided OnlineComponentProvider"),await gm(n,n._uninitializedComponentsProvider._online)):(X(Vn,"Using default OnlineComponentProvider"),await gm(n,new Ts))),n._onlineComponents}function oT(n){return Mh(n).then((e=>e.syncEngine))}function aT(n){return Mh(n).then((e=>e.datastore))}async function ma(n){let e=await Mh(n),t=e.eventManager;return t.onListen=KE.bind(null,e.syncEngine),t.onUnlisten=QE.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=WE.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=JE.bind(null,e.syncEngine),t}function cT(n,e,t={}){let r=new kt;return n.asyncQueue.enqueueAndForget((async()=>(function(s,a,c,u,h){let g=new bs({next:b=>{g.Nu(),a.enqueueAndForget((()=>Dh(s,y)));let A=b.docs.has(c);!A&&b.fromCache?h.reject(new Q(q.UNAVAILABLE,"Failed to get document because the client is offline.")):A&&b.fromCache&&u&&u.source==="server"?h.reject(new Q(q.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):h.resolve(b)},error:b=>h.reject(b)}),y=new Es(Aa(c.path),g,{includeMetadataChanges:!0,qa:!0});return Nh(s,y)})(await ma(n),n.asyncQueue,e,t,r))),r.promise}function uT(n,e,t={}){let r=new kt;return n.asyncQueue.enqueueAndForget((async()=>(function(s,a,c,u,h){let g=new bs({next:b=>{g.Nu(),a.enqueueAndForget((()=>Dh(s,y))),b.fromCache&&u.source==="server"?h.reject(new Q(q.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):h.resolve(b)},error:b=>h.reject(b)}),y=new Es(c,g,{includeMetadataChanges:!0,qa:!0});return Nh(s,y)})(await ma(n),n.asyncQueue,e,t,r))),r.promise}/**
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
 */function Ug(n){let e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ym=new Map;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Bg="firestore.googleapis.com",_m=!0,ga=class{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new Q(q.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=Bg,this.ssl=_m}else this.host=e.host,this.ssl=e.ssl??_m;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=bg;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<EE)throw new Q(q.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}wv("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Ug(e.experimentalLongPollingOptions??{}),(function(r){if(r.timeoutSeconds!==void 0){if(isNaN(r.timeoutSeconds))throw new Q(q.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (must not be NaN)`);if(r.timeoutSeconds<5)throw new Q(q.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (minimum allowed value is 5)`);if(r.timeoutSeconds>30)throw new Q(q.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(r,i){return r.timeoutSeconds===i.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}},oi=class{constructor(e,t,r,i){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new ga({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new Q(q.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new Q(q.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new ga(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(r){if(!r)return new ku;switch(r.type){case"firstParty":return new xu(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new Q(q.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){let r=ym.get(t);r&&(X("ComponentProvider","Removing Datastore"),ym.delete(t),r.terminate())})(this),Promise.resolve()}};function lT(n,e,t,r={}){n=Ct(n,oi);let i=Jn(e),s=n._getSettings(),a={...s,emulatorOptions:n._getEmulatorOptions()},c=`${e}:${t}`;i&&(vc(`https://${c}`),Ec("Firestore",!0)),s.host!==Bg&&s.host!==c&&Kr("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");let u={...s,host:c,ssl:i,emulatorOptions:r};if(!Yt(u,a)&&(n._setSettings(u),r.mockUserToken)){let h,g;if(typeof r.mockUserToken=="string")h=r.mockUserToken,g=Ze.MOCK_USER;else{h=bf(r.mockUserToken,n._app?.options.projectId);let y=r.mockUserToken.sub||r.mockUserToken.user_id;if(!y)throw new Q(q.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");g=new Ze(y)}n._authCredentials=new Cu(new jo(h,g))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var yr=class n{constructor(e,t,r){this.converter=t,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new n(this.firestore,e,this._query)}},Qe=class n{constructor(e,t,r){this.converter=t,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Pn(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new n(this.firestore,e,this._key)}toJSON(){return{type:n._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,r){if(Rs(t,n._jsonSchema))return new n(e,r||null,new ae(xe.fromString(t.referencePath)))}};Qe._jsonSchemaVersion="firestore/documentReference/1.0",Qe._jsonSchema={type:We("string",Qe._jsonSchemaVersion),referencePath:We("string")};var Pn=class n extends yr{constructor(e,t,r){super(e,t,Aa(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new Qe(this.firestore,null,new ae(e))}withConverter(e){return new n(this.firestore,e,this._path)}};function lt(n,e,...t){if(n=ze(n),Am("collection","path",e),n instanceof oi){let r=xe.fromString(e,...t);return Lp(r),new Pn(n,null,r)}{if(!(n instanceof Qe||n instanceof Pn))throw new Q(q.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(xe.fromString(e,...t));return Lp(r),new Pn(n.firestore,null,r)}}function un(n,e,...t){if(n=ze(n),arguments.length===1&&(e=ds.newId()),Am("doc","path",e),n instanceof oi){let r=xe.fromString(e,...t);return Mp(r),new Qe(n,null,new ae(r))}{if(!(n instanceof Qe||n instanceof Pn))throw new Q(q.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(xe.fromString(e,...t));return Mp(r),new Qe(n.firestore,n instanceof Pn?n.converter:null,new ae(r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wm="AsyncQueue",ya=class{constructor(e=Promise.resolve()){this.Xu=[],this.ec=!1,this.tc=[],this.nc=null,this.rc=!1,this.sc=!1,this.oc=[],this.M_=new vs(this,"async_queue_retry"),this._c=()=>{let r=Ru();r&&X(wm,"Visibility state changed to "+r.visibilityState),this.M_.w_()},this.ac=e;let t=Ru();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this._c)}get isShuttingDown(){return this.ec}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.uc(),this.cc(e)}enterRestrictedMode(e){if(!this.ec){this.ec=!0,this.sc=e||!1;let t=Ru();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this._c)}}enqueue(e){if(this.uc(),this.ec)return new Promise((()=>{}));let t=new kt;return this.cc((()=>this.ec&&this.sc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise))).then((()=>t.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Xu.push(e),this.lc())))}async lc(){if(this.Xu.length!==0){try{await this.Xu[0](),this.Xu.shift(),this.M_.reset()}catch(e){if(!di(e))throw e;X(wm,"Operation failed with retryable error: "+e)}this.Xu.length>0&&this.M_.p_((()=>this.lc()))}}cc(e){let t=this.ac.then((()=>(this.rc=!0,e().catch((r=>{throw this.nc=r,this.rc=!1,rn("INTERNAL UNHANDLED ERROR: ",Im(r)),r})).then((r=>(this.rc=!1,r))))));return this.ac=t,t}enqueueAfterDelay(e,t,r){this.uc(),this.oc.indexOf(e)>-1&&(t=0);let i=$l.createAndSchedule(this,e,t,r,(s=>this.hc(s)));return this.tc.push(i),i}uc(){this.nc&&oe(47125,{Pc:Im(this.nc)})}verifyOperationInProgress(){}async Tc(){let e;do e=this.ac,await e;while(e!==this.ac)}Ic(e){for(let t of this.tc)if(t.timerId===e)return!0;return!1}Ec(e){return this.Tc().then((()=>{this.tc.sort(((t,r)=>t.targetTimeMs-r.targetTimeMs));for(let t of this.tc)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Tc()}))}dc(e){this.oc.push(e)}hc(e){let t=this.tc.indexOf(e);this.tc.splice(t,1)}};function Im(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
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
 */function vm(n){return(function(t,r){if(typeof t!="object"||t===null)return!1;let i=t;for(let s of r)if(s in i&&typeof i[s]=="function")return!0;return!1})(n,["next","error","complete"])}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Wt=class extends oi{constructor(e,t,r,i){super(e,t,r,i),this.type="firestore",this._queue=new ya,this._persistenceKey=i?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new ya(e),this._firestoreClient=void 0,await e}}};function qg(n,e){let t=typeof n=="object"?n:Uc(),r=typeof n=="string"?n:e||Wo,i=ao(t,"firestore").getImmediate({identifier:r});if(!i._initialized){let s=Ef("firestore");s&&lT(i,...s)}return i}function Ns(n){if(n._terminated)throw new Q(q.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||hT(n),n._firestoreClient}function hT(n){let e=n._freezeSettings(),t=(function(i,s,a,c){return new Fu(i,s,a,c.host,c.ssl,c.experimentalForceLongPolling,c.experimentalAutoDetectLongPolling,Ug(c.experimentalLongPollingOptions),c.useFetchStreams,c.isUsingEmulator)})(n._databaseId,n._app?.options.appId||"",n._persistenceKey,e);n._componentsProvider||e.localCache?._offlineComponentProvider&&e.localCache?._onlineComponentProvider&&(n._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),n._firestoreClient=new rh(n._authCredentials,n._appCheckCredentials,n._queue,t,n._componentsProvider&&(function(i){let s=i?._online.build();return{_offline:i?._offline.build(s),_online:s}})(n._componentsProvider))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var nn=class n{constructor(e){this._byteString=e}static fromBase64String(e){try{return new n(st.fromBase64String(e))}catch(t){throw new Q(q.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new n(st.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:n._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(Rs(e,n._jsonSchema))return n.fromBase64String(e.bytes)}};nn._jsonSchemaVersion="firestore/bytes/1.0",nn._jsonSchema={type:We("string",nn._jsonSchemaVersion),bytes:We("string")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ai=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new Q(q.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new gt(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var kn=class n{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new Q(q.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new Q(q.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return _e(this._lat,e._lat)||_e(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:n._jsonSchemaVersion}}static fromJSON(e){if(Rs(e,n._jsonSchema))return new n(e.latitude,e.longitude)}};kn._jsonSchemaVersion="firestore/geoPoint/1.0",kn._jsonSchema={type:We("string",kn._jsonSchemaVersion),latitude:We("number"),longitude:We("number")};/**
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
 */var Cn=class n{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(r,i){if(r.length!==i.length)return!1;for(let s=0;s<r.length;++s)if(r[s]!==i[s])return!1;return!0})(this._values,e._values)}toJSON(){return{type:n._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Rs(e,n._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((t=>typeof t=="number")))return new n(e.vectorValues);throw new Q(q.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};Cn._jsonSchemaVersion="firestore/vectorValue/1.0",Cn._jsonSchema={type:We("string",Cn._jsonSchemaVersion),vectorValues:We("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dT=/^__.*__$/,ih=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return this.fieldMask!==null?new Kt(e,this.data,this.fieldMask,t,this.fieldTransforms):new mr(e,this.data,t,this.fieldTransforms)}},_a=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return new Kt(e,this.data,this.fieldMask,t,this.fieldTransforms)}};function jg(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw oe(40011,{Ac:n})}}var wa=class n{constructor(e,t,r,i,s,a){this.settings=e,this.databaseId=t,this.serializer=r,this.ignoreUndefinedProperties=i,s===void 0&&this.Rc(),this.fieldTransforms=s||[],this.fieldMask=a||[]}get path(){return this.settings.path}get Ac(){return this.settings.Ac}Vc(e){return new n({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}mc(e){let t=this.path?.child(e),r=this.Vc({path:t,fc:!1});return r.gc(e),r}yc(e){let t=this.path?.child(e),r=this.Vc({path:t,fc:!1});return r.Rc(),r}wc(e){return this.Vc({path:void 0,fc:!0})}Sc(e){return Ia(e,this.settings.methodName,this.settings.bc||!1,this.path,this.settings.Dc)}contains(e){return this.fieldMask.find((t=>e.isPrefixOf(t)))!==void 0||this.fieldTransforms.find((t=>e.isPrefixOf(t.field)))!==void 0}Rc(){if(this.path)for(let e=0;e<this.path.length;e++)this.gc(this.path.get(e))}gc(e){if(e.length===0)throw this.Sc("Document fields must not be empty");if(jg(this.Ac)&&dT.test(e))throw this.Sc('Document fields cannot begin and end with "__"')}},sh=class{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||Pa(e)}Cc(e,t,r,i=!1){return new wa({Ac:e,methodName:t,Dc:r,path:gt.emptyPath(),fc:!1,bc:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function Lh(n){let e=n._freezeSettings(),t=Pa(n._databaseId);return new sh(n._databaseId,!!e.ignoreUndefinedProperties,t)}function zg(n,e,t,r,i,s={}){let a=n.Cc(s.merge||s.mergeFields?2:0,e,t,i);Fh("Data must be an object, but it was:",a,r);let c=Gg(r,a),u,h;if(s.merge)u=new Pt(a.fieldMask),h=a.fieldTransforms;else if(s.mergeFields){let g=[];for(let y of s.mergeFields){let b=ch(e,y,t);if(!a.contains(b))throw new Q(q.INVALID_ARGUMENT,`Field '${b}' is specified in your field mask but missing from your input data.`);Kg(g,b)||g.push(b)}u=new Pt(g),h=a.fieldTransforms.filter((y=>u.covers(y.field)))}else u=null,h=a.fieldTransforms;return new ih(new ut(c),u,h)}var As=class n extends _r{_toFieldTransform(e){if(e.Ac!==2)throw e.Ac===1?e.Sc(`${this._methodName}() can only appear at the top level of your update data`):e.Sc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof n}};function fT(n,e,t){return new wa({Ac:3,Dc:e.settings.Dc,methodName:n._methodName,fc:t},e.databaseId,e.serializer,e.ignoreUndefinedProperties)}var oh=class n extends _r{_toFieldTransform(e){return new Jo(e.path,new fr)}isEqual(e){return e instanceof n}};var ah=class n extends _r{constructor(e,t){super(e),this.vc=t}_toFieldTransform(e){let t=fT(this,e,!0),r=this.vc.map((s=>pi(s,t))),i=new xn(r);return new Jo(e.path,i)}isEqual(e){return e instanceof n&&Yt(this.vc,e.vc)}};function pT(n,e,t,r){let i=n.Cc(1,e,t);Fh("Data must be an object, but it was:",i,r);let s=[],a=ut.empty();Mn(r,((u,h)=>{let g=Uh(e,u,t);h=ze(h);let y=i.yc(g);if(h instanceof As)s.push(g);else{let b=pi(h,y);b!=null&&(s.push(g),a.set(g,b))}}));let c=new Pt(s);return new _a(a,c,i.fieldTransforms)}function mT(n,e,t,r,i,s){let a=n.Cc(1,e,t),c=[ch(e,r,t)],u=[i];if(s.length%2!=0)throw new Q(q.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let b=0;b<s.length;b+=2)c.push(ch(e,s[b])),u.push(s[b+1]);let h=[],g=ut.empty();for(let b=c.length-1;b>=0;--b)if(!Kg(h,c[b])){let A=c[b],S=u[b];S=ze(S);let R=a.yc(A);if(S instanceof As)h.push(A);else{let k=pi(S,R);k!=null&&(h.push(A),g.set(A,k))}}let y=new Pt(h);return new _a(g,y,a.fieldTransforms)}function gT(n,e,t,r=!1){return pi(t,n.Cc(r?4:3,e))}function pi(n,e){if($g(n=ze(n)))return Fh("Unsupported field value:",e,n),Gg(n,e);if(n instanceof _r)return(function(r,i){if(!jg(i.Ac))throw i.Sc(`${r._methodName}() can only be used with update() and set()`);if(!i.path)throw i.Sc(`${r._methodName}() is not currently supported inside arrays`);let s=r._toFieldTransform(i);s&&i.fieldTransforms.push(s)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.fc&&e.Ac!==4)throw e.Sc("Nested arrays are not supported");return(function(r,i){let s=[],a=0;for(let c of r){let u=pi(c,i.wc(a));u==null&&(u={nullValue:"NULL_VALUE"}),s.push(u),a++}return{arrayValue:{values:s}}})(n,e)}return(function(r,i){if((r=ze(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return Jv(i.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){let s=Se.fromDate(r);return{timestampValue:na(i.serializer,s)}}if(r instanceof Se){let s=new Se(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:na(i.serializer,s)}}if(r instanceof kn)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof nn)return{bytesValue:gg(i.serializer,r._byteString)};if(r instanceof Qe){let s=i.databaseId,a=r.firestore._databaseId;if(!a.isEqual(s))throw i.Sc(`Document reference is for database ${a.projectId}/${a.database} but should be for database ${s.projectId}/${s.database}`);return{referenceValue:bh(r.firestore._databaseId||i.databaseId,r._key.path)}}if(r instanceof Cn)return(function(a,c){return{mapValue:{fields:{[_h]:{stringValue:wh},[Qr]:{arrayValue:{values:a.toArray().map((h=>{if(typeof h!="number")throw c.Sc("VectorValues must only contain numeric values.");return Th(c.serializer,h)}))}}}}}})(r,i);throw i.Sc(`Unsupported field value: ${Ta(r)}`)})(n,e)}function Gg(n,e){let t={};return qm(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Mn(n,((r,i)=>{let s=pi(i,e.mc(r));s!=null&&(t[r]=s)})),{mapValue:{fields:t}}}function $g(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof Se||n instanceof kn||n instanceof nn||n instanceof Qe||n instanceof _r||n instanceof Cn)}function Fh(n,e,t){if(!$g(t)||!Sm(t)){let r=Ta(t);throw r==="an object"?e.Sc(n+" a custom object"):e.Sc(n+" "+r)}}function ch(n,e,t){if((e=ze(e))instanceof ai)return e._internalPath;if(typeof e=="string")return Uh(n,e);throw Ia("Field path arguments must be of type string or ",n,!1,void 0,t)}var yT=new RegExp("[~\\*/\\[\\]]");function Uh(n,e,t){if(e.search(yT)>=0)throw Ia(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new ai(...e.split("."))._internalPath}catch{throw Ia(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function Ia(n,e,t,r,i){let s=r&&!r.isEmpty(),a=i!==void 0,c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let u="";return(s||a)&&(u+=" (found",s&&(u+=` in field ${r}`),a&&(u+=` in document ${i}`),u+=")"),new Q(q.INVALID_ARGUMENT,c+n+u)}function Kg(n,e){return n.some((t=>t.isEqual(e)))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ci=class{constructor(e,t,r,i,s){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=i,this._converter=s}get id(){return this._key.path.lastSegment()}get ref(){return new Qe(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new uh(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){let t=this._document.data.field(Bh("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},uh=class extends ci{data(){return super.data()}};function Bh(n,e){return typeof e=="string"?Uh(n,e):e instanceof ai?e._internalPath:e._delegate._internalPath}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _T(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new Q(q.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var Ss=class{},lh=class extends Ss{};function ln(n,e,...t){let r=[];e instanceof Ss&&r.push(e),r=r.concat(t),(function(s){let a=s.filter((u=>u instanceof hh)).length,c=s.filter((u=>u instanceof va)).length;if(a>1||a>0&&c>0)throw new Q(q.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(r);for(let i of r)n=i._apply(n);return n}var va=class n extends lh{constructor(e,t,r){super(),this._field=e,this._op=t,this._value=r,this.type="where"}static _create(e,t,r){return new n(e,t,r)}_apply(e){let t=this._parse(e);return Wg(e._query,t),new yr(e.firestore,e.converter,Yu(e._query,t))}_parse(e){let t=Lh(e.firestore);return(function(s,a,c,u,h,g,y){let b;if(h.isKeyField()){if(g==="array-contains"||g==="array-contains-any")throw new Q(q.INVALID_ARGUMENT,`Invalid Query. You can't perform '${g}' queries on documentId().`);if(g==="in"||g==="not-in"){Tm(y,g);let S=[];for(let R of y)S.push(Em(u,s,R));b={arrayValue:{values:S}}}else b=Em(u,s,y)}else g!=="in"&&g!=="not-in"&&g!=="array-contains-any"||Tm(y,g),b=gT(c,a,y,g==="in"||g==="not-in");return Ke.create(h,g,b)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}};function hn(n,e,t){let r=e,i=Bh("where",n);return va._create(i,r,t)}var hh=class n extends Ss{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new n(e,t)}_parse(e){let t=this._queryConstraints.map((r=>r._parse(e))).filter((r=>r.getFilters().length>0));return t.length===1?t[0]:Vt.create(t,this._getOperator())}_apply(e){let t=this._parse(e);return t.getFilters().length===0?e:((function(i,s){let a=i,c=s.getFlattenedFilters();for(let u of c)Wg(a,u),a=Yu(a,u)})(e._query,t),new yr(e.firestore,e.converter,Yu(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}};function Em(n,e,t){if(typeof(t=ze(t))=="string"){if(t==="")throw new Q(q.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!tg(e)&&t.indexOf("/")!==-1)throw new Q(q.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);let r=e.path.child(xe.fromString(t));if(!ae.isDocumentKey(r))throw new Q(q.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return Gp(n,new ae(r))}if(t instanceof Qe)return Gp(n,t._key);throw new Q(q.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Ta(t)}.`)}function Tm(n,e){if(!Array.isArray(n)||n.length===0)throw new Q(q.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function Wg(n,e){let t=(function(i,s){for(let a of i)for(let c of a.getFlattenedFilters())if(s.indexOf(c.op)>=0)return c.op;return null})(n.filters,(function(i){switch(i){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new Q(q.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new Q(q.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}var Ea=class{convertValue(e,t="none"){switch(Dn(e)){case 0:return null;case 1:return e.booleanValue;case 2:return Ue(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(on(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw oe(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let r={};return Mn(e,((i,s)=>{r[i]=this.convertValue(s,t)})),r}convertVectorValue(e){let t=e.fields?.[Qr].arrayValue?.values?.map((r=>Ue(r.doubleValue)));return new Cn(t)}convertGeoPoint(e){return new kn(Ue(e.latitude),Ue(e.longitude))}convertArray(e,t){return(e.values||[]).map((r=>this.convertValue(r,t)))}convertServerTimestamp(e,t){switch(t){case"previous":let r=ba(e);return r==null?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp(ms(e));default:return null}}convertTimestamp(e){let t=sn(e);return new Se(t.seconds,t.nanos)}convertDocumentKey(e,t){let r=xe.fromString(e);Ee(Tg(r),9688,{name:e});let i=new Ho(r.get(1),r.get(3)),s=new ae(r.popFirst(5));return i.isEqual(t)||rn(`Document ${s} contains a document reference within a different database (${i.projectId}/${i.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),s}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Hg(n,e,t){let r;return r=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,r}var dh=class extends Ea{constructor(e){super(),this.firestore=e}convertBytes(e){return new nn(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new Qe(this.firestore,null,t)}};/**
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
 */var Rn=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},Nn=class n extends ci{constructor(e,t,r,i,s,a){super(e,t,r,i,a),this._firestore=e,this._firestoreImpl=e,this.metadata=s}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new $r(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let r=this._document.data.field(Bh("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new Q(q.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,t={};return t.type=n._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};Nn._jsonSchemaVersion="firestore/documentSnapshot/1.0",Nn._jsonSchema={type:We("string",Nn._jsonSchemaVersion),bundleSource:We("string","DocumentSnapshot"),bundleName:We("string"),bundle:We("string")};var $r=class extends Nn{data(e={}){return super.data(e)}},ur=class n{constructor(e,t,r,i){this._firestore=e,this._userDataWriter=t,this._snapshot=i,this.metadata=new Rn(i.hasPendingWrites,i.fromCache),this.query=r}get docs(){let e=[];return this.forEach((t=>e.push(t))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach((r=>{e.call(t,new $r(this._firestore,this._userDataWriter,r.key,r,new Rn(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new Q(q.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(i,s){if(i._snapshot.oldDocs.isEmpty()){let a=0;return i._snapshot.docChanges.map((c=>{let u=new $r(i._firestore,i._userDataWriter,c.doc.key,c.doc,new Rn(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter);return c.doc,{type:"added",doc:u,oldIndex:-1,newIndex:a++}}))}{let a=i._snapshot.oldDocs;return i._snapshot.docChanges.filter((c=>s||c.type!==3)).map((c=>{let u=new $r(i._firestore,i._userDataWriter,c.doc.key,c.doc,new Rn(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter),h=-1,g=-1;return c.type!==0&&(h=a.indexOf(c.doc.key),a=a.delete(c.doc.key)),c.type!==1&&(a=a.add(c.doc),g=a.indexOf(c.doc.key)),{type:wT(c.type),doc:u,oldIndex:h,newIndex:g}}))}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new Q(q.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=n._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=ds.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let t=[],r=[],i=[];return this.docs.forEach((s=>{s._document!==null&&(t.push(s._document),r.push(this._userDataWriter.convertObjectMap(s._document.data.value.mapValue.fields,"previous")),i.push(s.ref.path))})),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function wT(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return oe(61501,{type:n})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ur._jsonSchemaVersion="firestore/querySnapshot/1.0",ur._jsonSchema={type:We("string",ur._jsonSchemaVersion),bundleSource:We("string","QuerySnapshot"),bundleName:We("string"),bundle:We("string")};var ui=class extends Ea{constructor(e){super(),this.firestore=e}convertBytes(e){return new nn(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new Qe(this.firestore,null,t)}};function wt(n){n=Ct(n,Qe);let e=Ct(n.firestore,Wt);return cT(Ns(e),n._key,{source:"server"}).then((t=>Yg(e,n,t)))}function Nt(n){n=Ct(n,yr);let e=Ct(n.firestore,Wt),t=Ns(e),r=new ui(e);return uT(t,n._query,{source:"server"}).then((i=>new ur(e,r,n,i)))}function Qg(n,e,t){n=Ct(n,Qe);let r=Ct(n.firestore,Wt),i=Hg(n.converter,e,t);return Jg(r,[zg(Lh(r),"setDoc",n._key,i,n.converter!==null,t).toMutation(n._key,mt.none())])}function qh(n){return Jg(Ct(n.firestore,Wt),[new ri(n._key,mt.none())])}function Mt(n,...e){n=ze(n);let t={includeMetadataChanges:!1,source:"default"},r=0;typeof e[r]!="object"||vm(e[r])||(t=e[r++]);let i={includeMetadataChanges:t.includeMetadataChanges,source:t.source};if(vm(e[r])){let u=e[r];e[r]=u.next?.bind(u),e[r+1]=u.error?.bind(u),e[r+2]=u.complete?.bind(u)}let s,a,c;if(n instanceof Qe)a=Ct(n.firestore,Wt),c=Aa(n._key.path),s={next:u=>{e[r]&&e[r](Yg(a,n,u))},error:e[r+1],complete:e[r+2]};else{let u=Ct(n,yr);a=Ct(u.firestore,Wt),c=u._query;let h=new ui(a);s={next:g=>{e[r]&&e[r](new ur(a,h,u,g))},error:e[r+1],complete:e[r+2]},_T(n._query)}return(function(h,g,y,b){let A=new bs(b),S=new Es(g,A,y);return h.asyncQueue.enqueueAndForget((async()=>Nh(await ma(h),S))),()=>{A.Nu(),h.asyncQueue.enqueueAndForget((async()=>Dh(await ma(h),S)))}})(Ns(a),c,i,s)}function Jg(n,e){return(function(r,i){let s=new kt;return r.asyncQueue.enqueueAndForget((async()=>YE(await oT(r),i,s))),s.promise})(Ns(n),e)}function Yg(n,e,t){let r=t.docs.get(e._key),i=new ui(n);return new Nn(n,i,e._key,r,new Rn(t.hasPendingWrites,t.fromCache),e.converter)}/**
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
 */var IT={maxAttempts:5};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function os(n,e){if((n=ze(n)).firestore!==e)throw new Q(q.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fh=class{constructor(e,t){this._firestore=e,this._transaction=t,this._dataReader=Lh(e)}get(e){let t=os(e,this._firestore),r=new dh(this._firestore);return this._transaction.lookup([t._key]).then((i=>{if(!i||i.length!==1)return oe(24041);let s=i[0];if(s.isFoundDocument())return new ci(this._firestore,r,s.key,s,t.converter);if(s.isNoDocument())return new ci(this._firestore,r,t._key,null,t.converter);throw oe(18433,{doc:s})}))}set(e,t,r){let i=os(e,this._firestore),s=Hg(i.converter,t,r),a=zg(this._dataReader,"Transaction.set",i._key,s,i.converter!==null,r);return this._transaction.set(i._key,a),this}update(e,t,r,...i){let s=os(e,this._firestore),a;return a=typeof(t=ze(t))=="string"||t instanceof ai?mT(this._dataReader,"Transaction.update",s._key,t,r,i):pT(this._dataReader,"Transaction.update",s._key,t),this._transaction.update(s._key,a),this}delete(e){let t=os(e,this._firestore);return this._transaction.delete(t._key),this}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ph=class extends fh{constructor(e,t){super(e,t),this._firestore=e}get(e){let t=os(e,this._firestore),r=new ui(this._firestore);return super.get(e).then((i=>new Nn(this._firestore,r,t._key,i._document,new Rn(!1,!1),t.converter)))}};function Te(n,e,t){n=Ct(n,Wt);let r={...IT,...t};return(function(s){if(s.maxAttempts<1)throw new Q(q.INVALID_ARGUMENT,"Max attempts must be at least 1")})(r),(function(s,a,c){let u=new kt;return s.asyncQueue.enqueueAndForget((async()=>{let h=await aT(s);new nh(s.asyncQueue,h,c,a,u).ju()})),u.promise})(Ns(n),(i=>e(new ph(n,i))),r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function jh(){return new As("deleteField")}function Dt(){return new oh("serverTimestamp")}function Xg(...n){return new ah("arrayRemove",n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */(function(e,t=!0){(function(i){li=i})(Dr),bn(new At("firestore",((r,{instanceIdentifier:i,options:s})=>{let a=r.getProvider("app").getImmediate(),c=new Wt(new Nu(r.getProvider("auth-internal")),new Ou(a,r.getProvider("app-check-internal")),(function(h,g){if(!Object.prototype.hasOwnProperty.apply(h.options,["projectId"]))throw new Q(q.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Ho(h.options.projectId,g)})(a,i),a);return s={useFetchStreams:t,...s},c._setSettings(s),c}),"PUBLIC").setMultipleInstances(!0)),Ot(xp,Op,e),Ot(xp,Op,"esm2020")})();var Zg=Fc({projectId:"trnasfer-2982c",authDomain:"trnasfer-2982c.firebaseapp.com",apiKey:"AIzaSyB8Yla5zv0r2i8pVqVVPB7W78feo69i99c",appId:"1:285593725279:web:a89cd45fadb20817416eea"},"transfer-academy"),le=qg(Zg),Ds=mu(Zg,{persistence:_u}),dn=n=>Te(le,async e=>(await e.get(n)).data()),Fn=["\uBD80\uD3C9","\uAC15\uB0A8","\uC2E0\uCD0C","\uB178\uC6D0","\uC678\uBD80\uC0DD"],fe=(n,e,t)=>un(le,"academy",n,e,t),xa=n=>new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Seoul"}).format(n),Pe=()=>xa(new Date),Ln=n=>new Date((n?.toMillis()??Date.now())+324e5).toISOString().slice(0,19);function K(n,e){if(!n)throw Error(e)}var Je=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),e=>e.toString(16).padStart(2,"0")).join("");async function tt(n){let e=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(n));return Array.from(new Uint8Array(e),t=>t.toString(16).padStart(2,"0")).join("")}var ht=n=>String(n||"").normalize("NFC").replace(/\s+/g,"").toLowerCase(),xs=n=>/^\d{4}$/.test(n||"");function zh(n){let e=r=>xs(r.tail)?"n:"+ht(r.name)+":"+r.tail:null,t=new Map;for(let r of n){let i=e(r);i&&t.set(i,(t.get(i)||0)+1)}return n.map(r=>{let i=e(r);return i&&t.get(i)===1?i:r.pin})}function Os(n,e,t){let r=t?e:n;return new Map(zh(r).map((i,s)=>[r[s].id,i]))}var Oa=n=>"kiosk|"+n,xt=(n,e)=>tt(n.link?[n.link,n.date,n.code,e].join(":"):n.room+":"+e),ge=null,Me=new Map,vr=n=>n.since||(n.events.find(e=>e.category==="\uC218\uAC15\uBC18")?.day||n.created||"").slice(0,10),fn=(n,e,t,r)=>n.attendance.find(i=>i.date===r&&i.lesson===t&&i.branch===e),Va=(n,e,t,r)=>n.attendance.find(i=>i.date===r&&i.branch===e&&i.lesson!==t&&["\uCD9C\uC11D","\uC9C0\uAC01","\uBCF4\uAC15"].includes(i.state));function Gh(n,e,t,r){for(let i of n.attendance)i.date!==r||i.branch!==e||i.lesson===t||i.state!=="\uACB0\uC11D"||!i.auto||(i.state="",delete i.auto,Re(n,"\uCD9C\uACB0",r+" "+i.lesson+" \uC790\uB3D9 \uACB0\uC11D \uC9C0\uC6C0 \xB7 \uAC19\uC740 \uB0A0 "+t+" \uCD9C\uC11D"))}var Na=n=>Array.isArray(n)?n.map(Na):n&&typeof n=="object"?Object.fromEntries(Object.keys(n).sort().map(e=>[e,Na(n[e])])):n,$h=(n,e)=>JSON.stringify(Na(n))===JSON.stringify(Na(e)),It=(n,e)=>[...Me.values()].filter(t=>t.branch===n&&t.status==="\uB4F1\uB85D"&&(e===void 0||t.classroom===e)),Da=[];function Ce(n){return K(Fn.includes(n)&&(ge?.branch===n||ge?.branch==="\uBCF8\uBD80"),"\uB2F4\uB2F9 \uBD84\uC6D0\uC744 \uD655\uC778\uD558\uC138\uC694."),n}function vt(n){let e=Me.get(n);return K(e,"\uD559\uC0DD \uBA85\uB2E8\uC744 \uB2E4\uC2DC \uD655\uC778\uD574 \uC8FC\uC138\uC694."),Ce(e.branch),e}function Re(n,e,t){n.events.unshift({category:e,note:t,actor:ge.login,day:Ln(),branch:n.branch})}function vT(){window.dispatchEvent(new Event("academy-changed"))}function Ir(n){if(n.code==="permission-denied")sessionStorage.setItem("academy-issue","\uC811\uADFC \uAD8C\uD55C\uC774 \uBCC0\uACBD\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uB85C\uADF8\uC778\uD574 \uC8FC\uC138\uC694."),Vs().then(()=>location.replace("./"));else{let e=document.querySelector("#notice,#feedback");e&&(e.textContent="\uB3D9\uAE30\uD654\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694. "+n.message)}}async function ET(n){await Te(le,async e=>{let t=(await e.get(n)).data();if(!t?.pending)return;let r=n.parent.parent.id,i=fe(r,"students",t.id),s=(await e.get(i)).data(),a=(await e.get(fe(r,"lessons",t.lesson))).data();K(s&&a?.room===t.room,"\uC785\uC2E4\xB7\uC81C\uCD9C \uB0B4\uC5ED\uC758 \uC218\uC5C5\uC744 \uD655\uC778\uD558\uC138\uC694: "+t.name);let c=t.date,u=fn(s,r,t.classroom,c);if(!t.answers.length&&(!u||u.state==="\uACB0\uC11D"||!u.state)){let g={date:c,lesson:t.classroom,branch:r,state:"\uCD9C\uC11D",arrived:Ln(t.arrived)},y=u?.state;u?(delete u.auto,delete u.reason,Object.assign(u,g)):s.attendance.unshift(g),Re(s,"\uCD9C\uC11D",c+" "+t.classroom+(a.link?" \xB7 \uAD50\uC2E4 \uC778\uC99D":" \xB7 \uAC1C\uC778 \uC785\uC2E4\uBC88\uD638")+(y?" \xB7 \uACB0\uC11D\uC5D0\uC11C \uBCC0\uACBD":"")),Gh(s,r,t.classroom,c)}let h={pending:!1,answers:[]};if(t.answers.length){let g=a.bank&&JSON.parse(a.bank),y=Hf(t.questions,t.answers,g?{groups:g}:{key:a.key}),b=y.map(k=>k.word),A=Math.round(100*(t.questions.length-b.length)/t.questions.length);t.scores.push(A),g&&A<t.cutoff&&(h.questions=xr(g,t.questions));let S=!!g||A>=t.cutoff;h.review=y.map(k=>({word:k.word,chosen:k.chosen,answer:S?k.answer:null}));let R=Object.fromEntries(y.filter(k=>k.answer).map(k=>[k.word,k.answer]));s.grades.unshift({kind:"\uB370\uC77C\uB9AC",subject:"\uC5B4\uD718",date:c,branch:r,lesson:t.lesson,title:t.classroom+" \uC5B4\uD718 \uB370\uC77C\uB9AC",attempt:t.scores.length,score:A,maximum:100,origin:"\uC790\uB3D9 \uCC44\uC810",submitted:Ln(t.submitted),wrong:b,meanings:R}),Re(s,"\uB370\uC77C\uB9AC",c+" "+t.scores.length+"\uCC28 "+A+"\uC810")}e.set(i,s),e.update(n,{...h,scores:t.scores,canSubmit:!!t.questions.length&&(t.scores.at(-1)??-1)<t.cutoff})})}var ey=[],ty=n=>{ey.push(n)};function TT(n,e){let t=new Map([...Me].filter(([,i])=>i.branch===n)),r=new Set;for(let i of new Set([...e.keys(),...t.keys()])){let s=e.get(i),a=t.get(i);if(["status","classroom","name","tail"].some(c=>(s?.[c]||"")!==(a?.[c]||"")))for(let c of[s,a])c?.status==="\uB4F1\uB85D"&&c.classroom&&r.add(c.classroom)}for(let i of r)for(let s of ey)s(n,i)}async function bT(n){return new Promise((e,t)=>{let r=!1,i=lt(le,"academy",n,"students");Da.push(Mt(i,{includeMetadataChanges:!0},a=>{if(a.metadata.fromCache||a.metadata.hasPendingWrites)return;let c=new Map([...Me].filter(([,u])=>u.branch===n));for(let u of c.keys())Me.delete(u);for(let u of a.docs)Me.set(u.id,u.data());r&&(vT(),TT(n,c)),r=!0,e()},a=>r?Ir(a):t(a)));let s=ln(lt(le,"academy",n,"seats"),hn("pending","==",!0));Da.push(Mt(s,a=>{for(let c of a.docChanges())c.type!=="removed"&&ET(c.doc.ref).catch(Ir)},Ir))})}async function Vs(){for(;Da.length;)Da.pop()();ge=null,Me.clear(),await yu(Ds)}async function ny({login:n,password:e}){await Vs();try{await gu(Ds,n.trim().toLowerCase()+"@transfer-ops.invalid",e)}catch(t){throw Error(t.code==="auth/too-many-requests"?"\uC7A0\uC2DC \uD6C4 \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694.":"\uC544\uC774\uB514\uC640 \uC554\uD638\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.")}}async function ry(){if(await Ds.authStateReady(),!Ds.currentUser)return{staff:null};try{ge=(await wt(un(le,"academyStaff",Ds.currentUser.uid))).data(),K(ge?.active,"\uB4F1\uB85D\uB41C \uACC4\uC815\uC744 \uD655\uC778\uD558\uC138\uC694.");let n=ge.branch==="\uBCF8\uBD80"?Fn:[Ce(ge.branch)];return await Promise.all(n.map(bT)),{staff:{login:ge.login,branch:ge.branch},branches:n,dailyBranches:[]}}catch{throw await Vs(),Error("\uBD84\uC6D0 \uB4F1\uB85D\uACFC \uB124\uD2B8\uC6CC\uD06C \uC5F0\uACB0\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.")}}function iy(n){return new URL("../daily/",location.href).href+"#"+ge.dailyKey+"&scope="+n}globalThis.DiaryExams=(()=>{let n=c=>c.replace(/\s/g,"").replace(/\(예정\)$/,"").replace("\uB300\uD559\uAD50","\uB300").replace("\uC5EC\uC790\uB300","\uC5EC\uB300").replace("\uD55C\uAD6D\uC678\uAD6D\uC5B4\uB300","\uD55C\uAD6D\uC678\uB300").replace("\uC11C\uC6B8\uACFC\uD559\uAE30\uC220\uB300","\uC11C\uC6B8\uACFC\uAE30\uB300").replace(/한양대(?:\(?에리카\)?|\(?ERICA\)?)/i,"\uD55C\uC591\uB300(ERICA)");function e(c,u){let h=n(c.school),g=n(u.name),y=h.split("(")[0],b=(h.match(/\((.+)\)/)?.[1]||c.campus).replace("\uCEA0\uD37C\uC2A4","").trim();if(y!==g.split("(")[0])return!1;let A=g.match(/\((.+)\)/)?.[1];return y==="\uD55C\uC591\uB300"?A===(/에리카|ERICA|안산/i.test(b)?"ERICA":"\uC11C\uC6B8"):y==="\uC0C1\uBA85\uB300"?!!b&&A===b:y==="\uD64D\uC775\uB300"&&b==="\uC138\uC885"&&u.tags.includes("\uD544\uAE30")&&u.detail.includes("\uC11C\uC6B8\uCEA0\uD37C\uC2A4")||y==="\uAC74\uAD6D\uB300"&&/글로컬|충주/.test(b)||y==="\uC5F0\uC138\uB300"&&/미래|원주/.test(b)?!1:!A||A===b||!b&&["\uC11C\uC6B8","\uC8FD\uC804"].includes(A)}let t=c=>Number(c.slice(0,2))*60+Number(c.slice(3)),r=c=>String(Math.floor(c/60)).padStart(2,"0")+":"+String(c%60).padStart(2,"0"),i=([c,u])=>r(c)+"\u2013"+r(u);function s(c,u){let h=n(c.name),g=u.department,y=c.detail,b=u.field;if(!c.tags.some(L=>["\uD544\uAE30","\uBA74\uC811","\uC2E4\uAE30"].includes(L)))return;if(!c.tags.includes("\uD544\uAE30")){if(/군위탁편입|군위탁 편입학|군위탁 면접 영상|북한이탈주민 전형만/.test(y)||/^(의학과|약학과|간호학과|체육학과|ICT디자인학부|음악학과|디자인학과|건축학부 건축학전공)( 면접|\n|$)/.test(y)&&!g.includes(y.split(/[\n ]/)[0].replace(/학[과부]$/,""))||h==="\uC138\uC885\uB300"&&y==="\uCCB4\uC721\uD559\uACFC"&&!g.includes("\uCCB4\uC721")||h==="\uC0BC\uC721\uB300"&&/^(미술|체육|음악)/.test(y)&&!g.includes(y.slice(0,2))||h==="\uD55C\uC131\uB300"&&/동양화·서양화·한국무용/.test(y)&&!/동양화|서양화|한국무용/.test(g)||h==="\uC911\uC559\uB300"&&/약학부·우선선발/.test(y)&&!g.includes("\uC57D\uD559")||h==="\uC544\uC8FC\uB300"&&/자동차특성화/.test(y)&&!/의학|간호|약학|기계/.test(g)||h==="\uC131\uADE0\uAD00\uB300"&&/학사 컴퓨터교육/.test(y)&&u.track==="\uD559\uC0AC"&&!g.includes("\uCEF4\uD4E8\uD130\uAD50\uC721")||h==="\uB355\uC131\uC5EC\uB300"&&/동·서양화/.test(y)&&!/동양화|서양화|미술/.test(g)||h==="\uACBD\uD76C\uB300"&&/의·약학/.test(y)&&!/의학|약학/.test(g)||h==="\uACBD\uD76C\uB300"&&/예술/.test(y)&&!/예술|음악|디자인|미술/.test(g))return;if(!y.startsWith("ICT\uB514\uC790\uC778\uD559\uBD80"))return null}if(h==="\uAC00\uD1A8\uB9AD\uB300"&&y.includes("\uC2E0\uD559\uACFC")&&/신학과 제외/.test(y)===g.includes("\uC2E0\uD559\uACFC")||h==="\uC138\uC885\uB300"&&y.includes("\uCC3D\uC758\uC18C\uD504\uD2B8")&&/창의소프트학부 제외/.test(y)===g.includes("\uCC3D\uC758\uC18C\uD504\uD2B8")||h==="\uB2E8\uAD6D\uB300(\uC8FD\uC804)"&&/^(인문|자연)/.test(y)&&["\uC778\uBB38","\uC790\uC5F0"].includes(b)&&!y.startsWith(b)&&!/체육교육/.test(g))return;if(/예정|미실시 가능/.test(c.name+y))return null;if(h==="\uC131\uADE0\uAD00\uB300"&&["\uC778\uBB38","\uC790\uC5F0"].includes(b)){let L=y.match(/인문\s*(\d\d:\d\d)\s*·\s*자연\s*(\d\d:\d\d)\s*·\s*각\s*(\d+)분/);if(L){let P=t(L[b==="\uC778\uBB38"?1:2]);return[P,P+Number(L[3])]}}let A=y.split(`
`).filter(L=>!/^.*(?:입실|서류|제출|출력|도착|공지)/.test(L.split(/\d\d:\d\d/)[0])&&!/도착 마감|제출 시작|수험표 출력/.test(L));if(h==="\uC11C\uAC15\uB300"&&A.some(L=>L.includes("\uD559\uC0AC")))A=A.filter(L=>L.includes(b)&&L.includes(u.track));else if(A.some(L=>L.startsWith("\uC778\uBB38"))&&A.some(L=>L.startsWith("\uC790\uC5F0"))){let L=h==="\uD55C\uC591\uB300(\uC11C\uC6B8)"&&/간호.*야/.test(g)?"\uC778\uBB38":b;A=A.filter(P=>P.startsWith(L))}let S=A.flatMap(L=>[...L.matchAll(/([01]\d:\d\d|2[0-3]:\d\d)\s*[~–-]\s*([01]\d:\d\d|2[0-3]:\d\d)/g)]);if(S.length!==1||/이내|선택|약학전공 제외/.test(y))return null;let[,R,k]=S[0];return t(R)<t(k)?[t(R),t(k)]:null}function a(c,u){let h=u.map(S=>{let[R,k,L,P,O]=S.split("|");return{school:R,campus:k,department:L,field:P,track:O}}),g=new Set,y=[],b=new Map,A=new Map;for(let S of c){let R=h.filter(O=>e(O,S));if(!R.length)continue;let k=[];for(let O of R){g.add(O);let D=s(S,O);D!==void 0&&k.push({range:D,row:O})}if(S.tags.some(O=>["\uD544\uAE30","\uC2E4\uAE30","\uBA74\uC811"].includes(O))&&!k.length&&S.tags.every(O=>["\uD544\uAE30","\uC2E4\uAE30","\uBA74\uC811"].includes(O)))continue;let P={...S,applications:R,tests:k};y.push(P),k.length&&(b.has(S.date)||b.set(S.date,[]),b.get(S.date).push(P))}for(let[S,R]of b){let k=0,L=new Set,P=new Set;for(let[O,D]of R.entries())for(let x of R.slice(O+1))if(D.name!==x.name){L.add(D.name),L.add(x.name);for(let I of D.tests)for(let m of x.tests){let d=I.range,f=m.range,w=2;if(d&&f){let _=Math.max(d[0],f[0]),v=Math.min(d[1],f[1]);w=_<v?3:1,w===3&&P.add(D.name+" \xB7 "+x.name+" "+i([_,v]))}k=Math.max(k,w);for(let _ of[D,x])_.level=Math.max(_.level||0,w)}}k&&A.set(S,{level:k,names:[...L],overlaps:[...P]})}return{items:y,warnings:A,missing:h.filter(S=>!g.has(S)),rows:h}}return{plan:a,span:i}})();var mi="2027",Ma={directory:"diaryDirectory"+mi,shares:"diaryShares"+mi,views:"diaryViews"+mi},sy=()=>new Date(mi+"-04-01T00:00:00Z");var oy=new TextEncoder,AT=n=>Array.from(new Uint8Array(n),e=>e.toString(16).padStart(2,"0")).join(""),ay=async n=>AT(await crypto.subtle.digest("SHA-256",oy.encode(n)));async function cy(n){let{choices:e,token:t,calendar:r}=n,{events:i,basis:s}=JSON.parse(r),{items:a,warnings:c,missing:u}=globalThis.DiaryExams.plan(i,e),h=a.map(({date:k,name:L,tags:P,detail:O,tests:D,level:x})=>({date:k,name:L,tags:P,detail:O,level:x,times:[...new Set(D.filter(I=>I.range).map(I=>globalThis.DiaryExams.span(I.range)))]})),g=oy.encode(JSON.stringify({events:h,warnings:[...c],basis:s,missing:[...new Set(u.map(k=>k.school))]})),y=crypto.getRandomValues(new Uint8Array(12)),b=await crypto.subtle.importKey("raw",Uint8Array.from(t.match(/../g),k=>parseInt(k,16)),"AES-GCM",!1,["encrypt"]),A=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:y},b,g)),S=new Uint8Array(12+A.length);S.set(y),S.set(A,12);let R="";for(let k=0;k<S.length;k+=8192)R+=String.fromCharCode(...S.subarray(k,k+8192));return{body:btoa(R),until:sy()}}var La;function uy(){return K(ge,"\uBD84\uC6D0 \uB85C\uADF8\uC778 \uD6C4 \uC774\uC6A9\uD574 \uC8FC\uC138\uC694."),La||(La=Promise.all((ge.branch==="\uBCF8\uBD80"?["\uAC15\uB0A8","\uBD80\uD3C9","\uC2E0\uCD0C","\uB178\uC6D0","\uC678\uBD80\uC0DD","\uC2DC\uC5F0"]:[ge.branch,"\uC2DC\uC5F0"]).map(async n=>{let e=await wt(un(le,Ma.directory,n));return K(e.exists(),"\uC9C0\uC6D0 \uBA85\uB2E8\uC774 \uC544\uC9C1 \uC900\uBE44\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4."),Object.entries(e.data().members).map(([t,r])=>({id:t,...r,branch:n}))})).then(n=>n.flat().sort((e,t)=>e.name.localeCompare(t.name,"ko"))).catch(n=>{throw La=null,n})),La}var Kh=n=>ln(lt(le,"cycles",mi,"students",n,"applications"),hn("confirmed","==",!0)),Wh=n=>[...new Set(n.docs.map(e=>{let t=e.data();return[t.school,t.campus,t.department,t.field,t.track].join("|")}))];function ST(n,e,t){return K(ge&&/^[a-f0-9]{64}$/.test(n),"\uD559\uC0DD\uC744 \uB2E4\uC2DC \uC120\uD0DD\uD574 \uC8FC\uC138\uC694."),Mt(Kh(n),{includeMetadataChanges:!0},r=>{!r.metadata.hasPendingWrites&&!r.metadata.fromCache&&e(Wh(r))},t)}async function RT(n,e){K(ge&&n.every(r=>/^[a-f0-9]{64}$/.test(r)),"\uD559\uC0DD\uC744 \uB2E4\uC2DC \uC120\uD0DD\uD574 \uC8FC\uC138\uC694.");let t={};for(let r=0;r<n.length;r+=10)await Promise.all(n.slice(r,r+10).map(async i=>{t[i]=Wh(await Nt(Kh(i)))})),e?.(Math.min(r+10,n.length),n.length);return t}async function PT(n,e,t){K((await uy()).some(s=>s.id===n),"\uB2F4\uB2F9 \uD559\uC0DD\uC744 \uD655\uC778\uD558\uC138\uC694.");let r=un(le,Ma.shares,n),i=async s=>un(le,Ma.views,await ay(s));return Te(le,async s=>{let a=(await s.get(r)).data();if(e==="revoke"){a&&(s.delete(await i(a.token)),s.delete(r));return}let c=Wh(await Nt(Kh(n)));K(c.length,"\uC9C0\uC6D0 \uD655\uC815 \uD6C4 \uBC1C\uAE09\uD558\uC138\uC694.");let u=a?.token||Je(32),h={token:u,choices:c,calendar:JSON.stringify(t)};return s.set(r,h),s.set(await i(u),await cy(h)),new URL("../schedule/#"+u,location.href).href})}var Fa={roster:uy,watch:ST,share:PT,choices:RT};var Oy=pf(fy());var Jh=3e4,Yh=12e4,Ba=new Map;function kT(n,e,t){let r=Ba.get(n);(!r||r.nonce!==e)&&Ba.set(n,{nonce:e,fresh:t,at:Date.now()})}var Er=n=>fe(n,"kiosk","config"),Un=(n,e)=>fe(n,"kiosk",e),Hh=(n,e)=>fe(n,"kiosk","pair-"+e),yi=n=>/^[0-9a-f]{32}$/.test(n||""),Qh=()=>({date:"",code:"",nonce:Je(8),prev:"",prev2:""});function CT(n){let e;do e=String(1e5+parseInt(Je(4),16)%9e5);while(e===n);return e}var gi=new Map;async function Bn(n,{fresh:e=!1}={}){Ce(n);let t=gi.get(n);if(!e&&t&&Date.now()-t.at<6e4)return t.value;let r;try{r=(await wt(Er(n))).data()||{enabled:!1}}catch(i){if(i.code!=="permission-denied")throw i;r={enabled:!1,unavailable:!0}}return gi.set(n,{value:r,at:Date.now()}),r}async function my(n){let e=await Bn(n);return e.unavailable?{enabled:!1,unavailable:!0}:{enabled:!!e.enabled}}async function gy(n,e){Ce(n),K(ge.branch===n,"\uC18C\uC18D \uBD84\uC6D0\uC5D0\uC11C \uC124\uC815\uD558\uC138\uC694.");let t=await Te(le,async r=>{let i=(await r.get(Er(n))).data()||{},s=yi(i.tablet)?i.tablet:Je(16);s!==i.tablet&&r.set(Un(n,s),{...Qh(),rotated:Dt()});let a={enabled:!!e,tablet:s,by:ge.login,at:Se.now()};return r.set(Er(n),a),a});return gi.set(n,{value:t,at:Date.now()}),{enabled:t.enabled}}async function yy(n){return(await Bn(n,{fresh:!0})).enabled?Te(le,async e=>{let t=(await e.get(Er(n))).data()||{};if(!t.enabled)return null;let r=!yi(t.tablet),i=r?Je(16):t.tablet,s=Un(n,i),a=r?null:(await e.get(s)).data();if(a?.date===Pe()&&a.code)return a.code;let c=CT(a?.code);return e.set(s,{date:Pe(),code:c,nonce:Je(8),prev:"",prev2:"",rotated:Dt()}),r&&(e.set(Er(n),{...t,tablet:i}),gi.delete(n)),c}):null}async function _y(n,{renew:e=!1}={}){Ce(n),K(ge.branch===n,"\uC18C\uC18D \uBD84\uC6D0 \uACC4\uC815\uC73C\uB85C \uC5F0\uACB0\uD558\uC138\uC694.");let t=await Te(le,async i=>{let s=(await i.get(Er(n))).data();K(s?.enabled,"\uBA3C\uC800 \uC785\uAD6C \uD0DC\uBE14\uB9BF \uC0AC\uC6A9\uC744 \uCF1C\uC138\uC694.");let a=yi(s.tablet),c=a?(await i.get(Un(n,s.tablet))).data():null;if(a&&!e)return c||i.set(Un(n,s.tablet),{...Qh(),rotated:Dt()}),s.tablet;let u=Je(16);return i.set(Un(n,u),{...c||Qh(),rotated:Dt()}),i.set(Er(n),{...s,tablet:u,by:ge.login,at:Se.now()}),c&&i.delete(Un(n,s.tablet)),u});gi.delete(n);let r=Je(16);return await Qg(Hh(n,r),{tablet:t,created:Dt()}),NT(n,r).catch(()=>{}),{token:r,ms:Yh}}async function NT(n,e){let t=(await Nt(lt(le,"academy",n,"kiosk"))).docs,r=Date.now()-6e5;await Promise.all(t.filter(i=>i.id.startsWith("pair-")&&i.id!=="pair-"+e&&(i.data().created?.toMillis?.()??0)<r).map(i=>qh(i.ref)))}async function wy(n,e){K(Fn.includes(n)&&/^[0-9a-f]{32}$/.test(e||""),"\uC5F0\uACB0 QR\uC744 \uB2E4\uC2DC \uC2A4\uCE94\uD558\uC138\uC694.");let t;try{t=(await wt(Hh(n,e))).data()}catch(r){throw r.code==="permission-denied"?Error("\uC5F0\uACB0 QR \uC2DC\uAC04\uC774 \uC9C0\uB0AC\uAC70\uB098 \uC774\uBBF8 \uC0AC\uC6A9\uD55C QR\uC785\uB2C8\uB2E4. \uAD50\uC9C1\uC6D0 \uD654\uBA74\uC5D0\uC11C \uC0C8 \uC5F0\uACB0 QR\uC744 \uB744\uC6CC \uB2E4\uC2DC \uC2A4\uCE94\uD558\uC138\uC694."):r}return K(yi(t?.tablet),"\uC5F0\uACB0 QR\uC744 \uB2E4\uC2DC \uC2A4\uCE94\uD558\uC138\uC694."),await qh(Hh(n,e)).catch(()=>{}),t.tablet}function Iy(n,e,t=Ir,r=null){r||K(ge&&(ge.branch===n||ge.branch==="\uBCF8\uBD80"),"\uB2F4\uB2F9 \uBD84\uC6D0\uC744 \uD655\uC778\uD558\uC138\uC694.");let i=null,s="",a,c="",u=!1,h=()=>{let A=Pe(),S=a===null?{date:A,missing:!0}:a?.date===A&&a.code?{date:A,code:a.code,nonce:a.nonce}:{date:A},R=[S.date,S.code,S.nonce,S.missing].join("|");R!==c&&(c=R,e(S))},g=A=>{if(u||A===s)return;i?.(),s=A,a=void 0;let S=!0;i=Mt(Un(n,A),{includeMetadataChanges:!0},R=>{R.metadata.fromCache||(a=R.data()||null,a?.nonce&&kT(n,a.nonce,!S),S=!1,h(),!a&&!r&&(gi.delete(n),y()))},R=>{i=null,s="",t(R)})},y=async()=>{if(r)return g(r);try{let A=await Bn(n);yi(A.tablet)&&g(A.tablet)}catch(A){t(A)}};y();let b=setInterval(()=>{h(),r||y()},6e4);return()=>{u=!0,i?.(),clearInterval(b)}}var Ua=new Map;async function vy(n,e=null){let t=n+"|"+(e||""),r=Ua.get(t);if(r&&Date.now()-r.at<2e4)return;let i={at:Date.now()};Ua.set(t,i);try{if(e)return void await py(n,e);Ce(n);for(let s of[!1,!0]){let a=(await Bn(n,{fresh:s})).tablet;if(!yi(a)||await py(n,a)!=="missing")return}}finally{Ua.get(t)===i&&Ua.delete(t)}}async function py(n,e){let t=Un(n,e),r=null,i=!1;try{await Te(le,async s=>{r=null,i=!1;let a=(await s.get(t)).data();if(!a){i=!0;return}if(a.date!==Pe())return;let c=Ba.get(n);c&&c.fresh&&c.nonce===a.nonce&&Date.now()-c.at<Jh-5e3||(r=Je(8),s.update(t,{nonce:r,prev:a.nonce,prev2:a.prev||"",rotated:Dt()}))})}catch(s){if(s.code!=="permission-denied")throw s;return await wt(t),"raced"}return r&&Ba.set(n,{nonce:r,fresh:!0,at:Date.now()}),i?"missing":r?"rotated":"skipped"}var xT=14,Ey=async(n,e,t)=>fe(n,"lessons",await tt(e+"|"+t)),Tr=(n,e)=>e.kiosk?{...e,link:Oa(n)}:e,Ht=n=>!!(n?.bank||n?.key?.length);async function Ty(n,e,t){for(let r=0;r<n.length;r+=e)await t(n.slice(r,r+e))}var Ms=null;async function Zh(n){let e=fe(Ce(n),"plans","clock"),t=()=>xa(new Date(Ms.ms+performance.now()-Ms.at));return Ms&&performance.now()-Ms.at<6e5&&t()===Pe()||(await Te(le,async r=>{r.set(e,{at:Dt()})}),Ms={ms:(await dn(e)).at.toMillis(),at:performance.now()}),t()}async function qn(n){let e=await Zh(n);K(e===Pe(),"\uC774 PC\uC758 \uB0A0\uC9DC("+Pe()+")\uAC00 \uC2E4\uC81C \uB0A0\uC9DC("+e+")\uC640 \uB2E4\uB985\uB2C8\uB2E4. PC \uC2DC\uACC4\uB97C \uB9DE\uCD98 \uB4A4 \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694.")}var OT=["questions","scores","arrived","submitted","review"],VT=n=>Object.fromEntries(OT.filter(e=>n[e]!==void 0).map(e=>[e,n[e]]));function MT(n,e,t){let r=fn(n,n.branch,e.classroom,e.date),i=r?.arrived&&["\uCD9C\uC11D","\uC9C0\uAC01","\uBCF4\uAC15"].includes(r.state),s=n.grades.filter(a=>a.lesson===t&&a.origin==="\uC790\uB3D9 \uCC44\uC810").sort((a,c)=>a.attempt-c.attempt).map(a=>a.score);return i||s.length?{scores:s,arrived:i?Se.fromMillis(Date.parse(r.arrived+"+09:00")):null}:null}function ed(n,e,t,{mine:r,old:i,groups:s=[],previous:a=[]}={}){let c=r?.id===n.id?r:null,u={...i?.kept||{},...c?.kept||{}};c&&c.lesson!==t&&(u[c.lesson]=VT(c));let h=c?.lesson===t?c:u[t]||i||MT(n,e,t);delete u[t];let g=h?.scores||[],y=e.key?.length?e.questions:h?.questions?.length?h.questions:xr(s,a);return{id:n.id,name:n.name,room:e.room,classroom:e.classroom,date:e.date,lesson:t,cutoff:e.cutoff,link:e.link||"",questions:y,scores:g,arrived:h?.arrived||null,submitted:h?.submitted||null,pending:!1,answers:[],...h?.review?{review:h.review}:{},...Object.keys(u).length?{kept:u}:{},canSubmit:!!y.length&&(g.at(-1)??-1)<e.cutoff}}var qa=(n,e)=>!!n&&n.id!==e.id&&!!n.room,ja=n=>n+" \uD559\uC0DD\uC758 \uC785\uC2E4\xB7\uB2F5\uC548\uC744 \uCC98\uB9AC\uD558\uB294 \uC911\uC785\uB2C8\uB2E4. \uC7A0\uC2DC \uB4A4 \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694.";async function Ls(n,e){let t=new Map;for(let i of e){let s=i.branch+"|"+i.classroom;i.classroom&&!t.has(s)&&t.set(s,{ref:await Ey(i.branch,i.classroom,Pe())})}await Promise.all([...t.values()].map(async i=>{i.data=(await n.get(i.ref)).data()}));let r=(await Promise.all(e.map(async i=>{let s=t.get(i.branch+"|"+i.classroom);if(!s?.data)return null;let a=s.data.seatIds?s.data.seatIds[i.id]:await xt(Tr(i.branch,s.data),i.pin);if(!a)return null;let c=fe(i.branch,"seats",a),u=(await n.get(c)).data();return!u||u.id!==i.id||u.lesson!==s.ref.id?null:(K(!u.pending,ja(i.name)),s.data.opened?{l:s,ref:c,id:i.id}:null)}))).filter(Boolean);return()=>{for(let{l:i,ref:s,id:a}of r)n.update(s,{room:"",canSubmit:!1}),i.data.seatIds&&n.update(i.ref,{["seatIds."+a]:jh(),byName:Xg(a)})}}function by(n,e,t,r){let i=[...r.values()].filter(a=>a?.branch===n&&a.status==="\uB4F1\uB85D"),s=i.filter(a=>a.classroom===e);return{students:s,creds:Os(s,i,t.kiosk)}}async function za(n,e,t,r=Me){let{students:i,creds:s}=by(n,e,t,r),a=Tr(n,t),c=new Set(i.map(h=>h.id));return[...(await Promise.all(i.map(async h=>t.seatIds[h.id]===await xt(a,s.get(h.id))?null:h.id))).filter(Boolean),...Object.keys(t.seatIds).filter(h=>!c.has(h))]}async function jn(n,e,t=[],r=!1){let i=new Map([...Me].concat(t.map(h=>[h.id,h]))),s=await Ey(Ce(n),e,Pe()),a={added:[],changed:[]},c=await dn(s);if(!c?.opened||!c.seatIds)return a;let u=new Set(await za(n,e,c,i));if(r){let h=await Nt(ln(lt(le,"academy",n,"seats"),hn("lesson","==",s.id))).catch(y=>{if(y.code!=="unavailable")throw y;return null}),g=new Map(h?.docs.map(y=>[y.id,y.data()]));if(h)for(let[y,b]of Object.entries(c.seatIds)){let A=g.get(b);(A?.id!==y||A.room!==c.room)&&u.add(y)}}return u.size?Te(le,async h=>{let g=(await h.get(s)).data(),y=[],b=[];if(!g?.opened||!g.seatIds)return{added:y,changed:b};let A=new Map(i);for(let d of await Promise.all([...u].map(f=>h.get(fe(n,"students",f)))))A.set(d.id,d.data());let{students:S,creds:R}=by(n,e,g,A),k=new Set(S.map(d=>d.id)),L=Tr(n,g),P=async d=>(await h.get(fe(n,"seats",d))).data(),O=(await Promise.all([...u].map(async d=>{let f=A.get(d),w=g.seatIds[d],_=w&&await P(w),v=_?.id===d&&_.lesson===s.id?_:null,T=!!v&&v.room===g.room;if(!k.has(d))return w&&!v?.pending?{leave:d,shut:T?w:""}:null;if(T&&(v.arrived||v.pending))return{p:f,keep:w,old:v};let $=R.get(d),j=await xt(L,$);if(w===j&&T)return null;let re=w===j?_:await P(j);if(qa(re,f)&&$!==f.pin){if($=f.pin,j=await xt(L,$),w===j&&T)return null;re=w===j?_:await P(j)}return K(!qa(re,f),f.name+" \uD559\uC0DD\uC758 \uC624\uB298 \uC790\uB9AC\uB97C \uB9CC\uB4E4\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uCD9C\uC11D\uBD80\uC5D0\uC11C \uC218\uC5C5\uC744 \uB9C8\uAC10\uD558\uACE0 \uB2E4\uC2DC \uC5EC\uC138\uC694."),K(!v?.pending&&!(re?.id===d&&re.pending),ja(f.name)),{p:f,have:w,want:j,old:v,mine:re,byName:$.startsWith("n:")}}))).filter(Boolean),D={},x=g.bank?JSON.parse(g.bank):[],I=new Set(g.byName||[]),m=[];for(let{leave:d,shut:f,p:w,keep:_,have:v,want:T,old:$,mine:j,byName:re}of O){if(d){D["seatIds."+d]=jh(),I.delete(d),f&&h.update(fe(n,"seats",f),{room:"",canSubmit:!1});continue}if(_){$.name!==w.name&&h.update(fe(n,"seats",_),{name:w.name});continue}let J=ed(w,g,s.id,{mine:j,old:$,groups:x,previous:m});m=J.questions,h.set(fe(n,"seats",T),J),$&&v!==T&&h.update(fe(n,"seats",v),{room:"",canSubmit:!1}),D["seatIds."+w.id]=T,(v?b:y).push(w.name),re?I.add(w.id):I.delete(w.id)}return Object.keys(D).length&&h.update(s,{...D,byName:[...I]}),{added:y,changed:b}}):a}async function br(n,e,t=[],r=[]){let i={added:[],changed:[],failed:[]},s=new Set(e);for(let a of new Set([...s,...r]))if(a)try{let c=await jn(n,a,t,s.has(a));s.has(a)&&(i.added.push(...c.added),i.changed.push(...c.changed))}catch(c){s.has(a)&&i.failed.push(a+" \xB7 "+c.message)}return i}var Xh=new Map;ty((n,e)=>{if(ge?.branch===n){let t=n+"|"+e;clearTimeout(Xh.get(t)),Xh.set(t,setTimeout(()=>{Xh.delete(t),jn(n,e).catch(()=>{})},1500+Math.random()*1e3))}});async function Ay(n){let e=await Nt(ln(lt(le,"academy",Ce(n),"lessons"),hn("date","==",Pe())));for(let t of e.docs){let r=t.data();r.opened&&r.seatIds&&(await za(n,r.classroom,r)).length&&await jn(n,r.classroom).catch(()=>{})}}var LT=(n,e,t,r)=>n.classroom===e?vr(n)<t||!r&&vr(n)===t:!!n.past?.some(i=>i.classroom===e&&i.since<t&&t<i.on);function Sy(n,e,{classroom:t,date:r},i){let s=fe(n,"students",e);return Te(le,async a=>{let c=(await a.get(s)).data();if(c?.status!=="\uB4F1\uB85D"||!LT(c,t,r,i)||Va(c,n,t,r))return null;let u=fn(c,n,t,r);return(i?u:u?.state)?null:(u?u.state="\uACB0\uC11D":c.attendance.unshift({date:r,lesson:t,branch:n,state:"\uACB0\uC11D",...i?{auto:!0}:{}}),Re(c,"\uACB0\uC11D",r+" "+t+(i?" \xB7 \uBBF8\uC785\uC2E4 \uC790\uB3D9 \uAE30\uB85D":" \xB7 \uCD9C\uACB0 \uC5C6\uB294 \uD559\uC0DD \uC77C\uAD04 \uAE30\uB85D")),a.set(s,c),c)}).then(a=>a?(Me.set(a.id,a),a.name):null)}async function Ry(n,e){let t=fe(n,"lessons",e),r=await dn(t),i=Object.keys(r?.seatIds||{}),s={absent:[],waiting:0};if(!r||r.opened)return s;if(i.length){let a=new Map((await Nt(ln(lt(le,"academy",n,"seats"),hn("lesson","==",e)))).docs.map(h=>[h.id,h.data()])),c=i.filter(h=>a.get(r.seatIds[h])?.arrived),u=i.filter(h=>!c.includes(h));c.length&&u.length&&(Ht(r)||c.length>=3&&c.length*2>=i.length?await Ty(u,5,async h=>{s.absent.push(...(await Promise.all(h.map(g=>Sy(n,g,r,!0)))).filter(Boolean))}):s.waiting=u.length)}return r.tally&&await Te(le,async a=>{let c=(await a.get(t)).data();c?.room===r.room&&!c.opened&&a.update(t,{tally:!1})}),s}async function Py(n,e,t){return Ry(Ce(n),await tt(e+"|"+t))}async function ky(n){await qn(Ce(n));let e=lt(le,"academy",n,"lessons"),t=new Map;for(let s of["opened","tally"])for(let a of(await Nt(ln(e,hn(s,"==",!0)))).docs)a.data().date<Pe()&&t.set(a.id,a);let r=xa(new Date(Date.now()-xT*864e5)),i=[];for(let s of[...t.values()].sort((a,c)=>a.data().date.localeCompare(c.data().date))){let{date:a,classroom:c,room:u}=s.data();await Te(le,async g=>{let y=(await g.get(s.ref)).data();y?.opened&&y.room===u?g.update(s.ref,{opened:!1,tally:!!y.seatIds&&a>=r}):y?.tally&&a<r&&g.update(s.ref,{tally:!1})});let h=a>=r?await Ry(n,s.id):{absent:[]};h.absent.length&&i.push({date:a,classroom:c,names:h.absent})}return i}async function Cy({branch:n,classroom:e,date:t}){Ce(n),K(e&&/^20\d\d-\d\d-\d\d$/.test(t)&&t<=Pe(),"\uC218\uAC15\uBC18\uACFC \uB0A0\uC9DC\uB97C \uD655\uC778\uD558\uC138\uC694.");let r=[];return await Ty(It(n,e),5,async i=>{r.push(...(await Promise.all(i.map(s=>fn(s,n,e,t)?.state?null:Sy(n,s.id,{date:t,classroom:e},!1)))).filter(Boolean))}),{absent:r,waiting:0}}var Lt="",Ny=null,td=null,pn=null,Fs=null,rd=null,id=[];function Vy(n){let e=(0,Oy.default)(0,"M");return e.addData(n),e.make(),e.createDataURL(5,20)}var od=n=>n.book+" \xB7 "+n.unit+" "+n.start+"~"+n.end;async function Dy(n,e,t,r){let i=!!r,s=i?!!r.kiosk:(await Bn(n)).enabled,a=Os(e,t,s),c=i&&Array.isArray(r.byName)?new Set(r.byName):null;return u=>{let h=!!a.get(u.id)?.startsWith("n:"),g=xs(u.tail);return{entry:(c?c.has(u.id):h)?"name":"pin",tail:g,dup:g&&!h}}}function FT(n){let e;do e=String(1e5+parseInt(Je(4),16)%9e5);while(e===n);return e}function sd(n,e){K(n?.format==="eduwill.daily.v1"&&n.groups.includes(e)&&Array.isArray(n.tests),"\uB370\uC77C\uB9AC \uCD9C\uC81C \uD30C\uC77C\uC744 \uD655\uC778\uD558\uC138\uC694.");let t=n.tests.filter(r=>r.group===e);return K(t.length&&t.every(r=>r.day>=n.first&&r.day<=n.last&&r.words.length>0&&r.words.length<=30&&r.words.every(i=>i.length===2&&i.every(s=>typeof s=="string"&&s.trim()))),"\uC2DC\uD5D8\uC9C0\uC758 \uBC18\uACFC \uBB38\uD56D\uC744 \uD655\uC778\uD558\uC138\uC694."),t}function UT(n,e){if(Lt===n.path)return td.promise;Ny?.(),td?.resolve(),Lt=n.path,id=[],Fs=null,pn=null,rd=null;let t=[],r=td={},i=2;return r.promise=new Promise((s,a)=>{r.resolve=s;let c=(u,h)=>{let g=!1;t.push(Mt(u,{includeMetadataChanges:!0},y=>{y.metadata.fromCache||y.metadata.hasPendingWrites||Lt!==n.path||(h(y.data()),g?window.dispatchEvent(new Event("academy-changed")):(g=!0,--i||s()))},y=>{g?Ir(y):(Lt===n.path&&(Lt=""),a(y))}))};c(n,u=>pn=u),c(e,u=>Fs=u?JSON.parse(u.tests):null)}),Ny=()=>t.forEach(s=>s()),r.promise}async function nd(n,e){let t=Date.now()+2e3;for(;Lt===n.path&&!e(pn)&&Date.now()<t;)await new Promise(i=>setTimeout(i,50));if(Lt!==n.path||e(pn))return;let r=await dn(n);Lt===n.path&&!e(pn)&&(pn=r)}var xy=new Map;async function BT(n,e,t,r){let i=xy.get(t)||{at:0,deep:0,ids:""},s=Date.now(),a=(await za(n,e,r)).sort().join(),c=s-i.deep>3e5;!c&&(!a||s-i.at<(a===i.ids?3e5:1e4))||(xy.set(t,{at:s,deep:c?s:i.deep,ids:a}),setTimeout(()=>jn(n,e,[],c).catch(()=>{}),3e3))}var Ga=async(n,e,t)=>fe(n,"lessons",await tt(e+"|"+t)),My=async(n,e)=>(await tt("class-v2|"+n+"|"+e)).slice(0,40),Ly=n=>K(Number.isInteger(n)&&n>=1&&n<=100,"\uD1B5\uACFC \uAE30\uC900\uC744 \uD655\uC778\uD558\uC138\uC694."),$a="\uB2E4\uB978 PC\uC5D0\uC11C \uC218\uC5C5 \uC0C1\uD0DC\uAC00 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4.";async function Fy({branch:n,classroom:e,date:t,sections:r,fixed:i,batch:s,cutoff:a}){await qn(n);let c=await Ga(n,e,t),u=Je(20),h=await dn(c);K(It(n,e).length,"\uB4F1\uB85D\uC0DD\uACFC \uC218\uC5C5\uC744 \uD655\uC778\uD558\uC138\uC694.");let g=await yy(n),y=await My(n,e),b=Ht(h)?[]:await qc(r,i?null:s,ge.dailyKey);return await Te(le,async A=>{let S=(await A.get(c)).data();if(S?.room===u&&S.opened)return;K(!S?.opened,$a);let R={opened:!0,tally:!0,until:Se.fromMillis(new Date(t+"T00:00:00+09:00").getTime()+864e5),classroom:e,date:t,room:u,cutoff:Ht(S)?S.cutoff:a,ranges:Ht(S)?S.ranges:r.map(od),link:y,code:g||FT(S?.code)};Ly(R.cutoff),g&&(R.kiosk=!0),S?.key?.length?Object.assign(R,{questions:S.questions,key:S.key}):(S?.bank||b.length)&&(R.bank=S?.bank||JSON.stringify(b));let k=It(n,e),L=Tr(n,R),P=Os(k,It(n),R.kiosk),O=async f=>(await A.get(fe(n,"seats",f))).data(),D=(await Promise.all(k.map(async f=>{let w=P.get(f.id),_=await xt(L,w),v=S&&(S.seatIds?S.seatIds[f.id]:await xt(Tr(n,S),f.pin)),T=v?await O(v):null,$=v===_?T:R.kiosk?await O(_):null;if(qa($,f)&&w!==f.pin&&(w=f.pin,_=await xt(L,w),$=await O(_)),K(!T?.pending&&!($?.id===f.id&&$.pending),ja(f.name)),$?.id===f.id&&$.lesson!==c.id){let j=(await A.get(fe(n,"students",f.id))).data();if(j?.status!=="\uB4F1\uB85D"||j.classroom!==e)return null}return{p:f,cred:w,want:_,mine:$,old:T?.lesson===c.id?T:null}}))).filter(Boolean);K(D.length,"\uB4F1\uB85D\uC0DD\uACFC \uC218\uC5C5\uC744 \uD655\uC778\uD558\uC138\uC694.");let x=R.bank?JSON.parse(R.bank):[],I={},m=[],d=[];for(let{p:f,cred:w,want:_,mine:v,old:T}of D){let $=ed(f,R,c.id,{mine:v,old:T,groups:x,previous:d});d=$.questions,I[f.id]=_,w.startsWith("n:")&&m.push(f.id),A.set(fe(n,"seats",_),$)}A.set(c,{...R,seatIds:I,byName:m})}),await jn(n,e).catch(()=>{}),u}async function qT({branch:n,classroom:e,date:t,room:r,sections:i,fixed:s,batch:a,cutoff:c}){Ly(c);let u=await Ga(n,e,t),h=await qc(i,s?null:a,ge.dailyKey),g=JSON.stringify(h);K(h.length,"\uC2DC\uD5D8\uC9C0 \uC5F0\uACB0 \uC0C1\uD0DC\uB97C \uD655\uC778\uD558\uC138\uC694."),await Te(le,async y=>{let b=(await y.get(u)).data();if(b?.room===r&&b.opened&&b.bank===g&&b.cutoff===c)return;K(b?.opened&&b.room===r&&!Ht(b),$a);let A=b.seatIds||Object.fromEntries(await Promise.all(It(n,e).map(async k=>[k.id,await xt(Tr(n,b),k.pin)]))),S=await Promise.all(Object.entries(A).map(async([k,L])=>{let P=fe(n,"seats",L);return{id:k,at:P,seat:(await y.get(P)).data()}})),R=[];for(let{id:k,at:L,seat:P}of S){if(P?.id!==k||P.lesson!==u.id)continue;let O=xr(h,R);R=O,y.update(L,{questions:O,cutoff:c,canSubmit:!!O.length&&(P.scores.at(-1)??-1)<c})}y.update(u,{bank:g,cutoff:c,ranges:i.map(od),...b.seatIds?{}:{seatIds:A,byName:[]}})}),await jn(n,e).catch(()=>{})}async function jT({branch:n,classroom:e,date:t,room:r}){let i=await Ga(n,e,t);await Te(le,async s=>{let a=(await s.get(i)).data();a?.room===r&&!a.opened||(K(a?.opened&&a.room===r,$a),s.update(i,{opened:!1,tally:!!a.seatIds}))})}async function Uy({branch:n,classroom:e,plan:t,batch:r}){Ce(n);let i=Pe(),s=await Ga(n,e,i),a=async()=>{let g=await dn(s);return g?.opened&&await jn(n,e).catch(()=>{}),g?{skipped:!0,manual:!!g.opened&&!g.kiosk}:null},c=await a();if(c)return c;let u=await dn(fe(n,"plans",s.id)),h=[];try{t?.branch===n&&(h=sd(t,e).filter(g=>g.day===i))}catch{}try{await Fy({branch:n,classroom:e,date:i,sections:u?JSON.parse(u.tests):h,fixed:!!u,batch:r,cutoff:80})}catch(g){let y=g.message===$a&&await a();if(y)return y;throw g}return{opened:!0}}async function ad(n,e){let{classroom:t,date:r}=e,i=Ce(e.branch),s=It(i);if(n==="rooms")return[...new Set(s.map(A=>A.classroom))].sort();let a=s.filter(A=>A.classroom===t);K(t&&r,"\uC218\uAC15\uBC18\uACFC \uB0A0\uC9DC\uB97C \uC120\uD0DD\uD558\uC138\uC694.");let c=await tt(t+"|"+r),u=fe(i,"lessons",c),h=fe(i,"plans",c);if(n==="sync"){K(e.group===t&&e.plan.branch===i,"\uBD84\uC6D0\uACFC \uBC18\uC774 \uC77C\uCE58\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.");let A=sd(e.plan,t);return Lt!==u.path?{state:"current"}:(id=A.filter(S=>S.day===r),rd=e.batch,{state:Fs?"manual":"linked"})}if(n==="plan"){let A=sd(e.plan,e.group),S=[...new Set(A.map(k=>k.day))];K(S.length<=200,"\uD55C \uB2EC \uBD84\uB7C9\uC529 \uC5F0\uACB0\uD558\uC138\uC694.");let R=await Promise.all(S.map(async k=>[fe(i,"plans",await tt(t+"|"+k)),k]));return Te(le,async k=>{for(let[L,P]of R)k.set(L,{tests:JSON.stringify(A.filter(O=>O.day===P))})})}if(K(n==="board"||r===Pe(),"\uC624\uB298 \uC218\uC5C5\uC5D0\uC11C \uC9C4\uD589\uD558\uC138\uC694."),n==="pin"){let A=vt(e.student);K(a.includes(A),"\uBC18\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.");let S=(await Dy(i,a,s,Lt===u.path&&pn?.opened?pn:null))(A);return{pin:A.pin,tail:A.tail||"",...S}}n==="board"&&await UT(u,h),K(Lt===u.path,"\uC120\uD0DD\uD55C \uBC18\uC744 \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694.");let g=pn,y=Fs||id,b={branch:i,classroom:t,date:r,sections:y,fixed:!!Fs,batch:rd,cutoff:e.cutoff,room:g?.room};if(n==="board"){let A=await My(i,t),S=!!g?.opened&&Pe()===r,R=new URL("student.html",location.href),k=S&&!g.link;R.search=new URLSearchParams(k?{branch:i,room:g.room}:{branch:i,room:A,v:"2"}),S&&g.seatIds&&await BT(i,t,u.path,g);let L=await Dy(i,a,s,S?g:null);return{people:a.map(O=>{let D=fn(O,i,t,r),x=O.grades.filter(m=>m.date===r&&m.kind==="\uB370\uC77C\uB9AC"&&m.subject==="\uC5B4\uD718"&&(m.lesson?m.lesson===c:m.branch===i)).sort((m,d)=>m.attempt-d.attempt).map(m=>100*m.score/m.maximum),I=x.length?x.at(-1)>=(g?.cutoff??80)?"\uD1B5\uACFC":"\uC7AC\uC2DC\uD5D8":Ht(g)?"\uBBF8\uC751\uC2DC":"\uC2DC\uD5D8 \uC804";return{id:O.id,name:O.name,attendance:D?.state,reason:D?.reason||"",arrived:D?.arrived||"",auto:!!D?.auto,since:vr(O),elsewhere:Va(O,i,t,r)?.lesson||"",state:I,scores:x.map(m=>Math.round(m*10)/10),...L(O)}}),opened:S,today:Pe(),entry:R.href,code:S?g.code:null,legacy:k,kiosk:S&&!!g.kiosk,started:!!g&&g.date===r,published:Ht(g),ranges:Ht(g)?g.ranges:y.map(od),cutoff:g?.cutoff}}if(n==="open"){let A=await Fy(b);return nd(u,S=>!!S?.opened&&S.room===A)}return K(["publish","close"].includes(n),"\uC694\uCCAD\uC744 \uD655\uC778\uD558\uC138\uC694."),K(b.room,"\uBA3C\uC800 \uCD9C\uC11D\uC744 \uC5F4\uC5B4 \uC8FC\uC138\uC694."),n==="publish"?(await qT(b),nd(u,Ht)):(await jT(b),nd(u,A=>!!A&&!A.opened))}var Bs=new URLSearchParams(location.search),Ar=Bs.get("room"),Ka=Bs.get("branch"),zn,Us=!1;function cd(n){let e=n.scores.length+1,t=sessionStorage.getItem("attempt:"+Ar)===n.room+":"+e;return{id:n.id,name:n.name,day:n.date,classLabel:Ka+" "+n.classroom,title:n.questions.length?"\uC5B4\uD718 \uB370\uC77C\uB9AC":"",room:n.link||Ar,opened:!0,count:n.questions.length,arrived:Ln(n.arrived),submitted:n.submitted?Ln(n.submitted):null,scores:n.scores,cutoff:n.cutoff,pending:n.pending,review:n.pending?[]:n.review||[],attempt:t&&n.canSubmit&&!n.pending?{id:e,number:e,questions:n.questions}:null}}function By(n){zn?.(),zn=Mt(n,{includeMetadataChanges:!0},e=>{if(!(e.metadata.fromCache||e.metadata.hasPendingWrites||Us)){if(!e.data()?.arrived){zn?.(),zn=null,window.dispatchEvent(new CustomEvent("academy-closed",{detail:ud}));return}window.dispatchEvent(new CustomEvent("academy-student",{detail:cd(e.data())}))}},()=>{zn=null,setTimeout(async()=>{if(zn||Us)return;let e=await wt(n).then(t=>t.data(),()=>null);zn||Us||(e?.arrived?By(n):window.dispatchEvent(new CustomEvent("academy-closed",{detail:e?ud:""})))},1500)})}var ud="\uC218\uC5C5 \uBC18\uC774 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4. \uC0C8 \uBC18 \uC218\uC5C5\uC5D0 \uB4E4\uC5B4\uAC00\uB824\uBA74 \uC785\uAD6C QR\uC744 \uB2E4\uC2DC \uC2A4\uCE94\uD558\uAC70\uB098 \uC0C8 \uBC18 \uB9C1\uD06C\uB85C \uC785\uC2E4\uD558\uC138\uC694.";function zT(n,e){return(String(n?.pin||"").startsWith("n:")?"\uC774\uB984\xB7\uC804\uD654\uBC88\uD638 \uB4B7 4\uC790\uB9AC\uB85C \uC624\uB298 \uC218\uC5C5\uC744 \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uD655\uC778\uD558\uACE0, \uB9DE\uAC8C \uC785\uB825\uD588\uB2E4\uBA74 \uC120\uC0DD\uB2D8\uAED8 \uB9D0\uC500\uD574 \uC8FC\uC138\uC694(\uB4B7\uC790\uB9AC \uBBF8\uB4F1\uB85D\xB7\uBC88\uD638 \uBCC0\uACBD \uB4F1).":"\uC785\uC2E4\uBC88\uD638\uC640 \uAD50\uC2E4 \uC778\uC99D\uBC88\uD638\uB97C \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694.")+(e?" \uC624\uB298 \uBC18\uBCC4 QR\uB85C \uCD9C\uC11D\uC744 \uC5F0 \uBC18\uC774\uBA74 \uAD50\uC2E4 \uD654\uBA74\uC758 QR\uC744 \uC2A4\uCE94\uD558\uC138\uC694.":Bs.get("v")==="2"?" \uC785\uAD6C \uD0DC\uBE14\uB9BF\uC744 \uC4F0\uB294 \uBD84\uC6D0\uC740 \uD0DC\uBE14\uB9BF QR\uC744 \uC2A4\uCE94\uD558\uC138\uC694.":"")}async function qy(n,e,t){let r=n==="join",i=r&&Bs.get("v")==="2"&&/^[0-9a-f]{16}$/.test(e?.nonce||"");if(K(Fn.includes(Ka)&&(i||/^[0-9a-f]{40}$/.test(Ar)),"\uC120\uC0DD\uB2D8\uC774 \uC5F0 \uC624\uB298 \uC785\uC2E4 QR\uC744 \uD655\uC778\uD558\uC138\uC694."),r){let a=Bs.get("v")==="2";a&&K(/^\d{6}$/.test(e.code),"\uAD50\uC2E4\uC5D0 \uD45C\uC2DC\uB41C \uC778\uC99D\uBC88\uD638 6\uC790\uB9AC\uB97C \uC785\uB825\uD558\uC138\uC694.");let c=i?{link:Oa(Ka),date:Pe(),code:e.code}:a?{link:Ar,date:Pe(),code:e.code}:{room:Ar};t=await xt(c,e.pin.trim().toLowerCase()),sessionStorage.removeItem("attempt:"+Ar)}K(/^[a-f0-9]{64}$/.test(t),"\uB2E4\uC2DC \uC785\uC2E4\uD558\uC138\uC694.");let s=fe(Ka,"seats",t);Us=!0;try{let a=null;(r||n==="student/submit")&&await Te(le,async u=>{let h=await u.get(s).then(g=>g.data(),g=>{if(g.code==="permission-denied")return null;throw g});if(!h)throw Error(r?zT(e,i):"\uC624\uB298 \uC785\uC2E4\xB7\uC751\uC2DC\uAC00 \uB9C8\uAC10\uB418\uC5C8\uC2B5\uB2C8\uB2E4.");if(r){h.arrived||u.update(s,{arrived:Dt(),pending:!0,.../^[0-9a-f]{16}$/.test(e.nonce||"")?{nonce:e.nonce}:{}}),a=h.arrived?h:{...h,arrived:Se.now(),pending:!0};return}K(!h.pending&&h.canSubmit&&e.attemptId===h.scores.length+1,"\uC774\uBBF8 \uCC98\uB9AC\uD55C \uB2F5\uC548\uC785\uB2C8\uB2E4."),u.update(s,{answers:e.answers,pending:!0,submitted:Dt()}),a={...h,answers:e.answers,pending:!0,submitted:Se.now()}});let c=a||(await wt(s)).data();return K(c?.arrived,ud),n==="student/start"&&(K(!c.pending&&c.canSubmit,"\uC751\uC2DC \uC0C1\uD0DC\uB97C \uD655\uC778\uD558\uC138\uC694."),sessionStorage.setItem("attempt:"+Ar,c.room+":"+(c.scores.length+1))),(!zn||r)&&By(s),r?{token:t,state:cd(c)}:cd(c)}catch(a){throw a.code==="permission-denied"?Error(r&&e.nonce?"QR \uC720\uD6A8 \uC2DC\uAC04\uC774 \uC9C0\uB0AC\uC2B5\uB2C8\uB2E4. \uC785\uAD6C \uD0DC\uBE14\uB9BF\uC758 QR\uC744 \uD55C \uBC88 \uB354 \uC2A4\uCE94\uD558\uBA74 \uBC29\uAE08 \uC785\uB825\uD55C \uB0B4\uC6A9\uC73C\uB85C \uBC14\uB85C \uC785\uC2E4\uB429\uB2C8\uB2E4.":"\uC785\uC2E4\uBC88\uD638\uB098 \uAD50\uC2E4 \uC778\uC99D\uBC88\uD638\uAC00 \uB2E4\uB974\uAC70\uB098 \uC218\uC5C5\uC774 \uB9C8\uAC10\uB418\uC5C8\uC2B5\uB2C8\uB2E4."):a}finally{Us=!1}}var r_=pf(jy());var GT=n=>{let e=n&&Me.get(n);return e?new TextEncoder().encode(JSON.stringify(e)).length:0};async function _i(n,e,t=r=>r){let r=[],i=0;for(let s of n){let a=GT(t(s));r.length&&(r.length===10||i+a>3e6)&&(await e(r),r=[],i=0),r.push(s),i+=a}r.length&&await e(r)}var dd=["\uD734\uC6D0","\uD1F4\uC6D0"],mn=n=>String(n??"").trim().normalize("NFC");function Qa(n){let e=String(n||"").replace(/\D/g,"");return K(!e||e.length>=4,"\uC804\uD654\uBC88\uD638 \uB4B7 4\uC790\uB9AC\uB97C \uD655\uC778\uD558\uC138\uC694."),e.slice(-4)}var $y=n=>(n.normalize("NFKC").match(/\p{Nd}/gu)||[]).length,Ky=n=>n.replace(/\p{Nd}/gu,"*");function Ja(n){let e=mn(n);return K(e&&e.length<=50,"\uC774\uB984\uC744 50\uC790 \uC774\uB0B4\uB85C \uC785\uB825\uD558\uC138\uC694."),K($y(e)<4,"\uC774\uB984 \uCE78\uC5D0 \uC804\uD654\uBC88\uD638\uAC00 \uC11E\uC5EC \uC788\uC2B5\uB2C8\uB2E4: "+Ky(e)),e}var zy=n=>n.replace(/\s+/g,"").toLowerCase();function Ya(n,e,t=new Map){let r=mn(e).replace(/\s+/g," "),i=zy(r);return K(r&&r.length<=60,"\uC218\uAC15\uBC18\uC744 60\uC790 \uC774\uB0B4\uB85C \uC785\uB825\uD558\uC138\uC694."),K($y(r)<7,"\uC218\uAC15\uBC18 \uCE78\uC5D0 \uC804\uD654\uBC88\uD638\uAC00 \uC11E\uC5EC \uC788\uC2B5\uB2C8\uB2E4: "+Ky(r)),t.has(i)||t.set(i,It(n).find(s=>zy(s.classroom)===i)?.classroom||r),t.get(i)}var fd=(n,e,t,r={})=>({id:n,branch:e,name:t,created:Ln(),track:"\uBBF8\uC815",target:"",intake:"",tail:"",classroom:"",status:"\uC0C1\uB2F4",pin:Je(6),attendance:[],grades:[],reports:[],applications:[],events:[],...r});function Xa(n,e){let t=Pe(),r=vr(n),i=n.past||[];if(n.classroom===e)n.since=n.status==="\uB4F1\uB85D"||n.leave?.date===t?r:t;else{let s=i.find(a=>a.classroom===e&&a.on===t);n.classroom&&r<t&&i.unshift({classroom:n.classroom,since:r,on:t}),n.since=s?s.since:t,n.past=i.filter(a=>a!==s).slice(0,5)}Object.assign(n,{classroom:e,status:"\uB4F1\uB85D"}),delete n.leave}var Wy=n=>{for(let e of n)Me.set(e.id,e);return n};async function Hy(n,e,t){try{await t()}catch(r){throw e.length?(await br(n,e.map(i=>i.classroom),e),Error("\uC55E\uC758 "+e.length+"\uBA85\uC740 \uC800\uC7A5\uD588\uACE0 \uB098\uBA38\uC9C0\uB294 \uC800\uC7A5\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. "+r.message)):r}}var Wa=(n,e)=>tt("\uBA85\uBD80|"+ht(n)+":"+e),Qy=n=>tt("\uBA85\uBD80|"+n),$T=(n,e,t)=>Promise.all([Wa(n,e),...t?[Qy(t)]:[]]),Ha=(n,e)=>fe(n,"plans","roster-"+e);async function Jy(n,e){let t=Ha(e.branch,"moved"),r=await Promise.all([Wa(e.name,""),Wa(e.name,e.tail||"*"),...e.placement?[Qy(e.placement)]:[]]);return()=>n.set(t,{ids:Object.fromEntries(r.map(i=>[i,e.id]))},{merge:!0})}async function Yy(n,e,t){let r=Ha(e,"moved"),i=(await n.get(r)).data()?.ids||{},s=Object.entries(i).filter(([,a])=>a!==t);return()=>{s.length<Object.keys(i).length&&n.set(r,{ids:Object.fromEntries(s)})}}var Gy=new Map;async function KT(n,e,t){K(Array.isArray(e)&&e.length&&e.length<=500,"\uD55C \uBC88\uC5D0 1\uBA85\uBD80\uD130 500\uBA85\uAE4C\uC9C0 \uB4F1\uB85D\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.");let r=new Map,i=[],s=[...Me.values()].filter(A=>A.branch===n),a=t&&Gy.get(t)||new Map,c=async A=>{for(let[S,R]of e.entries())try{await A(R,S)}catch(k){throw Error((R.row??S+1)+"\uBC88\uC9F8 \uC904: "+k.message)}};await c((A,S)=>{let R=Ja(A.name),k=Qa(A.tail),L=Ya(n,A.classroom,r),P=A.placement||"",O=(A.row??S)+"|"+ht(R);K(!P||/^[a-f0-9]{64}$/.test(P),"\uBC30\uCE58\uC0C1\uB2F4 \uC5F0\uACB0\uC744 \uD655\uC778\uD558\uC138\uC694."),K(!A.id||Me.get(A.id)?.branch===n,R+" \uD559\uC0DD\uC758 \uC18C\uC18D\uC744 \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694.");let D=!A.id&&!A.fresh&&(s.find(x=>P&&x.placement===P)||s.find(x=>k&&x.tail===k&&ht(x.name)===ht(R)));i[S]={id:A.id||!A.fresh&&a.get(O)||D?.id||"",name:R,tail:k,classroom:L,placement:P,line:O}});let u=new Set(i.map(A=>A.id)),h=new Set;await c(async(A,S)=>{let R=i[S],k=L=>ht(L.name)===ht(R.name);K(R.id||A.fresh||!s.some(L=>k(L)&&!u.has(L.id)&&!A.apart?.includes(L.id)),"\uC774\uB984\uC774 \uAC19\uC740 \uD559\uC0DD\uC774 \uC774\uBBF8 \uC788\uC2B5\uB2C8\uB2E4: "+R.name+". \uAC19\uC740 \uD559\uC0DD\uC778\uC9C0 \uC0C8 \uD559\uC0DD\uC778\uC9C0 \uACE8\uB77C \uC8FC\uC138\uC694."),K(R.id||A.fresh||R.tail||R.placement||!i.some(L=>L!==R&&k(L)),"\uC774\uB984\uC774 \uAC19\uC740 \uC904\uC774 \uB610 \uC788\uC2B5\uB2C8\uB2E4: "+R.name+". \uB4B7\uC790\uB9AC\uB97C \uB123\uC5B4 \uAD6C\uBCC4\uD558\uC138\uC694."),R.id||(R.slots=A.fresh?[await tt(["\uBA85\uBD80",t,A.row??S,ht(R.name)].join("|"))]:await $T(R.name,R.tail,R.placement)),!R.id&&!A.fresh&&(R.gone=[...R.slots,...R.tail?[await Wa(R.name,"*")]:[]]),K(!h.has(R.id||R.slots[0]),R.name+" \uD559\uC0DD\uC774 \uBA85\uB2E8\uC5D0 \uB450 \uBC88 \uC788\uC2B5\uB2C8\uB2E4."),h.add(R.id||R.slots[0])});let g={added:0,moved:0,updated:0,same:0,gone:[]},y=[],b=new Set;return t&&Gy.set(t,a),await Hy(n,y,()=>_i(i,async A=>{let S=new Map,{pairs:R,gone:k}=await Te(le,async L=>{let P=A.some(v=>!v.id),O=Ha(n,Pe()),[D,x]=P?(await Promise.all([L.get(O),L.get(Ha(n,"moved"))])).map(v=>v.data()?.ids||{}):[{},{}],I=await Promise.all(A.map(async v=>{let T=v.id||v.slots.map($=>D[$]).find(Boolean);return T?(await L.get(fe(n,"students",T))).data():null})),m=A.map((v,T)=>I[T]&&(v.id||ht(I[T].name)===ht(v.name)&&(!v.tail||!I[T].tail||I[T].tail===v.tail))?I[T]:null),d=await Ls(L,m.filter((v,T)=>v?.status==="\uB4F1\uB85D"&&v.classroom!==A[T].classroom)),f=[],w=[],_={};return A.forEach((v,T)=>{if(!m[T]&&(v.id||v.gone?.some(se=>x[se]))){w.push(v.name);return}let $=!m[T],j=m[T]||fd("S"+Je(6).toUpperCase(),n,v.name),re=j.status==="\uB4F1\uB85D"?j.classroom:"",J=[];if($){Re(j,"\uC2E0\uADDC\uB4F1\uB85D","\uBA85\uB2E8\uC73C\uB85C \uB4F1\uB85D");for(let se of v.slots)_[se]=j.id}v.tail&&j.tail!==v.tail&&(j.tail=v.tail,J.push("\uC804\uD654\uBC88\uD638 \uB4B7\uC790\uB9AC \uB4F1\uB85D")),v.placement&&j.placement!==v.placement&&(j.placement=v.placement,J.push("\uBC30\uCE58\uC0C1\uB2F4 \uBA85\uB2E8 \uC5F0\uACB0"));let Ie=re!==v.classroom;if(Ie){let se=re||(dd.includes(j.status)?j.status:"");Xa(j,v.classroom),Re(j,"\uC218\uAC15\uBC18",(se?se+" \u2192 ":"")+v.classroom),b.add(re)}J.length&&!$&&Re(j,"\uC815\uBCF4 \uC218\uC815",J.join(" \xB7 "));let ne=$?"added":Ie?"moved":J.length?"updated":"same";ne!=="same"?(L.set(fe(n,"students",j.id),j),S.set(v,ne)):S.has(v)||S.set(v,ne),f.push([v.line,j])}),Object.keys(_).length&&L.set(O,{ids:{...D,..._}}),d(),{pairs:f,gone:w}});for(let L of S.values())g[L]++;for(let[L,P]of R)a.set(L,P.id);g.gone.push(...k),y.push(...Wy(R.map(([,L])=>L)))},A=>A.id)),{...g,today:await br(n,y.map(A=>A.classroom),y,b)}}async function Xy(n,e,t,r){Ce(n),K(Array.isArray(e)&&e.length&&e.length<=500&&new Set(e).size===e.length,"\uD559\uC0DD\uC744 \uD55C \uBA85 \uC774\uC0C1 \uACE0\uB974\uC138\uC694.");for(let c of e)K(vt(c).branch===n,"\uD55C \uBD84\uC6D0\uC758 \uD559\uC0DD\uB9CC \uD568\uAED8 \uBC14\uAFC0 \uC218 \uC788\uC2B5\uB2C8\uB2E4.");let i=[],s=new Set,a=new Set;return await Hy(n,i,()=>_i(e,async c=>{let u=await Te(le,async h=>{let g=c.map(S=>fe(n,"students",S)),y=(await Promise.all(g.map(S=>h.get(S)))).map(S=>S.data());K(y.every(Boolean),"\uD559\uC0DD \uC18C\uC18D\uC774 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4. \uBA85\uB2E8\uC744 \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694.");let b=y.filter(S=>S.status==="\uB4F1\uB85D"&&t(S)),A=await Ls(h,b);for(let S of b)a.add(S.classroom);return y.forEach((S,R)=>{r(S)!==!1&&(h.set(g[R],S),s.add(S.id))}),A(),y});i.push(...Wy(u))})),{rows:i,count:s.size,left:a}}async function pd(n,e,t){await qn(Ce(n));let r=Ya(n,t),{rows:i,count:s,left:a}=await Xy(n,e,c=>c.classroom!==r,c=>{if(c.status==="\uB4F1\uB85D"&&c.classroom===r)return!1;let u=c.status==="\uB4F1\uB85D"?c.classroom:dd.includes(c.status)?c.status:"";Xa(c,r),Re(c,"\uC218\uAC15\uBC18",(u?u+" \u2192 ":"")+r)});return{count:s,today:await br(n,[r],i,a)}}async function WT(n,e,t,r){K(dd.includes(t),"\uD734\uC6D0 \uB610\uB294 \uD1F4\uC6D0\uC744 \uACE0\uB974\uC138\uC694.");let i=mn(r).slice(0,200),{count:s}=await Xy(n,e,()=>!0,a=>{if(a.status===t)return!1;a.status=t,a.leave={state:t,date:Pe(),reason:i},Re(a,t,[a.classroom,i].filter(Boolean).join(" \xB7 ")||t)});return{count:s}}async function Zy(n){return Ce(n),(await Fa.roster()).filter(e=>e.branch===n).map(({id:e,name:t,tail:r})=>({id:e,name:t,tail:/^\d{4}$/.test(r||"")?r:""}))}async function md(n,e){if(n==="roster-directory")return Zy(e.branch);let t=Ce(e.branch);if(await qn(t),n==="roster-save")return KT(t,e.rows,e.request);if(n==="roster-move")return pd(t,e.ids,e.classroom);if(n==="roster-leave")return WT(t,e.ids,e.state,e.reason);throw Error("\uC694\uCCAD\uC744 \uD655\uC778\uD558\uC138\uC694.")}function e_(n,e){let t=Ja(e.name),r=mn(e.target).slice(0,200),i=e.track,s=[n.name,n.track,n.target||""];K(["\uBBF8\uC815","\uC77C\uBC18","\uD559\uC0AC"].includes(i),"\uC9C0\uC6D0 \uC804\uD615\uC744 \uD655\uC778\uD558\uC138\uC694.");let a=[[s[0],t,"\uC774\uB984"],[s[1],i,"\uC804\uD615"],[s[2],r,"\uD76C\uB9DD \uB300\uD559"]].filter(([c,u])=>c!==u).map(([c,u,h])=>h+" "+(c||"\uC5C6\uC74C")+" \u2192 "+(u||"\uC5C6\uC74C"));a.length&&(Object.assign(n,{name:t,track:i,target:r}),Re(n,"\uC815\uBCF4 \uC218\uC815",a.join(" \xB7 ")))}async function t_(n,e){if(e){let t=(await Zy(n.branch)).find(i=>i.id===e);K(t,"\uBC30\uCE58\uC0C1\uB2F4 \uBA85\uB2E8\uC5D0\uC11C \uD559\uC0DD\uC744 \uB2E4\uC2DC \uACE0\uB974\uC138\uC694.");let r=[...Me.values()].find(i=>i.branch===n.branch&&i.placement===e&&i.id!==n.id);K(!r,"\uC774\uBBF8 "+(r?.name||"\uB2E4\uB978 \uD559\uC0DD")+"("+(r?.id||"")+")\uC5D0\uAC8C \uC5F0\uACB0\uB41C \uBC30\uCE58\uC0C1\uB2F4 \uAE30\uB85D\uC785\uB2C8\uB2E4."),n.placement=e,Re(n,"\uC815\uBCF4 \uC218\uC815","\uBC30\uCE58\uC0C1\uB2F4 \uBA85\uB2E8 \uC5F0\uACB0"+(t.tail?" \xB7 \uB05D "+t.tail:""))}else delete n.placement,Re(n,"\uC815\uBCF4 \uC218\uC815","\uBC30\uCE58\uC0C1\uB2F4 \uC5F0\uACB0 \uD574\uC81C")}var Za=["\uD569\uACA9","\uCD94\uAC00\uD569\uACA9","\uC608\uBE44","\uBD88\uD569\uACA9"],Qt=n=>String(n??"").normalize("NFC").replace(/\s/g,""),yd=n=>Qt(n).replace(/대학교$/,"\uB300").replace(/여자대$/,"\uC5EC\uB300"),Et=(n,e)=>{if(!n)throw Error(e)};function _d(n,e){Et(!n||["\uD569\uACA9","\uBD88\uD569\uACA9"].includes(n),"1\uCC28 \uACB0\uACFC\uB97C \uD655\uC778\uD558\uC138\uC694."),Et(!(n==="\uBD88\uD569\uACA9"&&["\uC608\uBE44","\uD569\uACA9","\uCD94\uAC00\uD569\uACA9"].includes(e)),"1\uCC28 \uBD88\uD569\uACA9\uACFC \uCD5C\uC885 \uACB0\uACFC\uAC00 \uCDA9\uB3CC\uD569\uB2C8\uB2E4. \uC6D0\uC11C\xB7\uACB0\uACFC\uC5D0\uC11C \uD655\uC778\uD558\uC138\uC694.")}var gd=n=>JSON.stringify([n.year,yd(n.school),Qt(n.department),n.track,Qt(n.campus),Qt(n.field)]);function n_(n,{year:e,branch:t,school:r,stage:i,text:s}){r=r.trim().normalize("NFC"),["\uC774\uD654","\uC774\uD654\uC5EC\uB300"].includes(r)&&(r="\uC774\uD654\uC5EC\uC790\uB300\uD559\uAD50");let a=s.split(/\r?\n/).filter(c=>c.trim());return Et(Number.isInteger(e)&&e>=2e3&&e<=2100&&r&&r.length<=80,"\uD559\uB144\uB3C4\uC640 \uB300\uD559\uC744 \uD655\uC778\uD558\uC138\uC694."),Et(["1\uCC28","\uCD5C\uC885"].includes(i)&&a.length&&a.length<=200,"\uACB0\uACFC\uB97C 1~200\uD589\uC529 \uBD99\uC5EC\uB123\uC5B4 \uC8FC\uC138\uC694."),a.map((c,u)=>{let h=c.split("	").map(P=>P.trim().normalize("NFC")),[g,y,b,A="",S=""]=h,R=u+1+"\uD589 \xB7 ";Et(h.length>=3&&h.length<=5&&g&&y&&y.length<=120&&S.length<=50,R+"\uD559\uC0DD\uBA85, \uBAA8\uC9D1\uB2E8\uC704, \uACB0\uACFC\uB97C \uD0ED\uC73C\uB85C \uAD6C\uBD84\uD558\uC138\uC694."),Et(["","\uBBF8\uD655\uC778","\uC77C\uBC18","\uD559\uC0AC"].includes(A),R+"\uC804\uD615\uC740 \uC77C\uBC18, \uD559\uC0AC \uB610\uB294 \uBBF8\uD655\uC778\uC73C\uB85C \uC785\uB825\uD558\uC138\uC694."),Et((i==="1\uCC28"?["\uD569\uACA9","\uBD88\uD569\uACA9"]:Za).includes(b),R+i+" \uACB0\uACFC\uB97C \uD655\uC778\uD558\uC138\uC694.");let k=n.filter(P=>P.branch===t&&(P.id===g||Qt(P.name)===Qt(g))),L=[];for(let P of k){let O={student:P.id,name:P.name,branch:P.branch,classroom:P.classroom},D=P.applications.filter(x=>x.year===e&&yd(x.school)===yd(r)&&Qt(x.department)===Qt(y)&&(!S||Qt(x.campus)===Qt(S)));for(let x of A==="\uC77C\uBC18"||A==="\uD559\uC0AC"?[A]:["\uC77C\uBC18","\uD559\uC0AC"]){let I=D.filter(m=>m.track===x);for(let m of I){if(m.state==="\uCDE8\uC18C")continue;let{campus:d,school:f,field:w,department:_,revision:v,state:T,firstResult:$=""}=m;L.push({...O,year:e,campus:d,school:f,field:w,department:_,revision:v,state:T,firstResult:$,track:x})}!I.length&&!D.length&&L.push({...O,year:e,school:r,campus:S,department:y,track:x,field:"",revision:0})}}return{name:g,department:y,result:b,choices:L,ambiguous:k.length>1,issue:k.length?L.length?"":"\uC804\uD615 \uB610\uB294 \uCDE8\uC18C \uC6D0\uC11C \uD655\uC778":"\uD559\uC0DD \uBBF8\uB4F1\uB85D \xB7 \uBD84\uC6D0 \uD655\uC778"}})}function wd(n,e,t,r){Et(["1\uCC28","\uCD5C\uC885"].includes(e)&&t.length&&t.length<=200,"\uC785\uB825 \uB2E8\uACC4\uC640 \uAC74\uC218\uB97C \uD655\uC778\uD558\uC138\uC694.");let i=new Map,s=new Set,a=0;for(let c of t){let{student:u,branch:h,year:g,school:y,campus:b,department:A,track:S,field:R,revision:k,result:L}=c,P=n.get(u);Et(P&&P.id===u&&P.branch===h&&P.name===c.name&&P.classroom===c.classroom,"\uD559\uC0DD \uB610\uB294 \uC18C\uC18D\uC774 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uB300\uC870\uD558\uC138\uC694."),Et(Number.isInteger(g)&&g>=2e3&&g<=2100&&y&&A&&["\uC77C\uBC18","\uD559\uC0AC"].includes(S)&&(e==="1\uCC28"?["\uD569\uACA9","\uBD88\uD569\uACA9"]:Za).includes(L),"\uBAA8\uC9D1\uB2E8\uC704\uC640 \uACB0\uACFC\uB97C \uD655\uC778\uD558\uC138\uC694.");let O=u+gd(c),D=y+" "+A+" "+S;if(Et(!i.has(O)||i.get(O)===L,D+" \xB7 \uAC19\uC740 \uC6D0\uC11C\uC5D0 \uB2E4\uB978 \uACB0\uACFC\uAC00 \uC788\uC2B5\uB2C8\uB2E4."),i.has(O))continue;i.set(O,L);let x=P.applications.filter(d=>gd(d)===gd(c)),I=x[0];Et(x.length<=1&&(I?I.revision===k&&I.state!=="\uCDE8\uC18C":k===0),D+" \xB7 \uC6D0\uC11C\uAC00 \uBCC0\uACBD\uB418\uC5C8\uAC70\uB098 \uC911\uBCF5\uB429\uB2C8\uB2E4. \uB2E4\uC2DC \uB300\uC870\uD558\uC138\uC694."),I||(I={year:g,school:y,campus:b,department:A,track:S,field:R,student:u,revision:0,state:"\uC811\uC218 \uC644\uB8CC",band:"\uC9C1\uC811 \uB4F1\uB85D"},P.applications.unshift(I));let m=e==="1\uCC28"?I.firstResult:Za.includes(I.state)?I.state:"";m!==L&&(Et(!m||e==="\uCD5C\uC885"&&m==="\uC608\uBE44",D+" \xB7 \uAE30\uC874 \uACB0\uACFC\uC640 \uB2E4\uB985\uB2C8\uB2E4. \uC6D0\uC11C\xB7\uACB0\uACFC\uC5D0\uC11C \uC815\uC815\uD558\uC138\uC694."),e==="1\uCC28"?(I.firstResult=L,Za.includes(I.state)||(I.state="\uC811\uC218 \uC644\uB8CC")):I.state=L,_d(I.firstResult,I.state),I.revision++,a++,s.add(u),r(P,"\uC804\uD615 \uACB0\uACFC",g+" "+D+" \xB7 "+e+" "+L))}return{changed:s,saved:a}}var ec=n=>fe(vt(n).branch,"students",n),HT=["\uCD9C\uC11D","\uC9C0\uAC01","\uACB0\uC11D","\uBCF4\uAC15"],QT=["\uD1B5\uBCF4","\uBCD1\uACB0","\uACF5\uACB0","\uAC1C\uC778\uC0AC\uC815","\uC785\uC2DC","\uAE30\uD0C0"],JT=["kind","title","subject","date","attempt","school","year"],i_=(n,e)=>JT.every(t=>String(n[t]??"")===String(e[t]??"")),qs=n=>n===""||n==null?null:Number(n);function s_(n){let e=qs(n.score),t=qs(n.maximum),r=qs(n.percentile),i=qs(n.population);return K(e!==null&&e>=0&&t>0&&e<=t&&(r===null||r>=0&&r<=100)&&(i===null||Number.isInteger(i)&&i>=1),"\uC810\uC218, \uB9CC\uC810, \uBC31\uBD84\uC704\uC640 \uC751\uC2DC\uC778\uC6D0\uC744 \uD655\uC778\uD558\uC138\uC694."),{score:e,maximum:t,percentile:r,population:i}}function o_(n,e){let t=qs(e.attempt)||1,r=mn(e.title);K(n.status==="\uB4F1\uB85D"&&r&&["\uB370\uC77C\uB9AC","\uC8FC\uAC04","\uC6D4\uAC04","\uAE30\uCD9C"].includes(e.kind)&&["\uC5B4\uD718","\uC601\uC5B4","\uC218\uD559"].includes(e.subject)&&/^20\d\d-\d\d-\d\d$/.test(e.date)&&Number.isInteger(t)&&t>0,"\uB4F1\uB85D \uC0C1\uD0DC\uC640 \uC751\uC2DC\uC77C, \uC2DC\uD5D8\uBA85, \uCC28\uC218\uB97C \uD655\uC778\uD558\uC138\uC694.");let{score:i,maximum:s,percentile:a,population:c}=s_(e),u=e.kind==="\uAE30\uCD9C",h=u?mn(e.school):"",g=u?e.year:"";K(!u||h&&/^20\d\d$/.test(g),"\uAE30\uCD9C \uB300\uD559\uACFC \uD559\uB144\uB3C4\uB97C \uD655\uC778\uD558\uC138\uC694.");let y={kind:e.kind,title:r,subject:e.subject,date:e.date,attempt:t,school:h,year:g,score:i,maximum:s,percentile:a,population:c,origin:e.origin||"\uC9C1\uC811 \uC785\uB825",branch:n.branch},b=n.grades.find(A=>i_(A,y));return b?(K(["score","maximum","percentile","population"].every(A=>(b[A]??null)===y[A]),"\uAC19\uC740 \uC2DC\uD5D8\xB7\uCC28\uC218\uC5D0 \uB2E4\uB978 \uC810\uC218\uAC00 \uC774\uBBF8 \uC788\uC2B5\uB2C8\uB2E4. \uC798\uBABB \uC785\uB825\uD55C \uC810\uC218\uB77C\uBA74 \uC131\uC801\uD45C\uC5D0\uC11C [\uACE0\uCE58\uAE30]\uB97C \uB204\uB974\uC138\uC694."),0):(n.grades.unshift(y),Re(n,"\uC131\uC801",e.date+" "+r+" "+i+"/"+s),1)}function YT(n,e){let t=n.grades.findIndex(c=>c.origin!=="\uC790\uB3D9 \uCC44\uC810"&&i_(c,e)),r=n.grades[t],i=r&&r.score+"/"+r.maximum;K(r&&i===e.was,"\uC131\uC801 \uAE30\uB85D\uC774 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4. \uD559\uC0DD\uC744 \uB2E4\uC2DC \uC5F4\uC5B4 \uD655\uC778\uD558\uC138\uC694.");let s=r.date+" "+r.title+" "+(r.attempt||1)+"\uCC28 "+i;if(e.remove){n.grades.splice(t,1),Re(n,"\uC131\uC801 \uC0AD\uC81C",s);return}let a=s_(e);K(["score","maximum","percentile","population"].some(c=>(r[c]??null)!==a[c]),"\uBC14\uB010 \uB0B4\uC6A9\uC774 \uC5C6\uC2B5\uB2C8\uB2E4."),Object.assign(r,a),Re(n,"\uC131\uC801 \uC815\uC815",s+" \u2192 "+a.score+"/"+a.maximum)}function XT(n,e){let t=mn(e.lesson),r=e.state&&e.reason||"";K(n.status==="\uB4F1\uB85D"&&t&&/^20\d\d-\d\d-\d\d$/.test(e.date)&&(!e.state||HT.includes(e.state))&&(!r||e.state==="\uACB0\uC11D"&&QT.includes(r)),"\uC218\uC5C5\uACFC \uCD9C\uACB0\uC744 \uD655\uC778\uD558\uC138\uC694."),K(e.date<=Pe()||!e.state||e.state==="\uACB0\uC11D","\uC55E\uB0A0\uC740 \uBBF8\uB9AC \uC5F0\uB77D\uBC1B\uC740 \uACB0\uC11D\uB9CC \uC801\uC744 \uC218 \uC788\uC2B5\uB2C8\uB2E4.");let i=fn(n,n.branch,t,e.date);if(!e.state){if(!i?.state)return;Re(n,"\uCD9C\uACB0",e.date+" "+t+" \uAE30\uB85D \uC9C0\uC6C0("+i.state+")"),i.state="",delete i.auto,delete i.reason,delete i.arrived;return}let s=i||{date:e.date,lesson:t,branch:n.branch};s.state=e.state,delete s.auto,delete s.reason,r&&(s.reason=r),i||n.attendance.unshift(s),Re(n,"\uCD9C\uACB0",e.date+" "+t+" "+e.state+(r?"("+r+")":"")),e.state!=="\uACB0\uC11D"&&Gh(n,n.branch,t,e.date)}async function ZT({branch:n,classroom:e,text:t}){Ce(n);let r=It(n,e);K(r.length,"\uBC18 \uBA85\uB2E8\uC744 \uD655\uC778\uD558\uC138\uC694.");let i=String(t||"").split(/\r?\n/).map(R=>R.trim()).filter(Boolean);K(i.length&&i.length<=200,"\uD55C \uC904\uC5D0 \uD55C \uBA85\uC529, 200\uC904 \uC774\uD558\uB85C \uBD99\uC5EC \uB123\uC73C\uC138\uC694.");let s=new Map,a=[],c=[],u=[];for(let R of i){let k=R.replace(/\D/g,""),L=ht(R.replace(/[0-9+()\-.,\t]/g," "));if(!L||k.length<4){u.push(R.slice(0,20));continue}let P=r.filter(O=>ht(O.name)===L);P.length?P.length>1?c.push(L):s.set(P[0].id,k.slice(-4)):a.push(L)}let h=[];await _i([...s.keys()],async R=>{let k=await Te(le,async L=>{let O=(await Promise.all(R.map(D=>L.get(fe(n,"students",D))))).map(D=>D.data()).filter(D=>D&&D.classroom===e);for(let D of O){let x=s.get(D.id);D.tail!==x&&(D.tail=x,Re(D,"\uC785\uC2E4 \uD655\uC778","\uC804\uD654\uBC88\uD638 \uB4B7\uC790\uB9AC \uB4F1\uB85D"),L.set(fe(n,"students",D.id),D))}return O});for(let L of k)Me.set(L.id,L),h.push(L)});let g=await br(n,[e],h),y=It(n),b=(await Bn(n)).enabled?y:y.filter(R=>R.classroom===e),A=zh(b),S=b.filter((R,k)=>R.classroom===e&&xs(R.tail)&&!A[k].startsWith("n:")).map(R=>R.name);return{saved:h.length,missing:a,ambiguous:c,invalid:u,dup:S,today:g}}async function e0(n){let e=r_.default.parse(n.replace(/^\uFEFF/,""),{skipEmptyLines:"greedy"}),[t,...r]=e.data;K(!e.errors.length&&t?.join(",")==="\uD559\uC0DD\uBC88\uD638,\uD3C9\uAC00\uAD6C\uBD84,\uC751\uC2DC\uC77C,\uC2DC\uD5D8\uBA85,\uACFC\uBAA9,\uCC28\uC218,\uD559\uAD50,\uAE30\uCD9C\uB144\uB3C4,\uC6D0\uC810\uC218,\uB9CC\uC810,\uBC31\uBD84\uC704,\uC751\uC2DC\uC778\uC6D0"&&r.length,"\uACF5\uD1B5 \uC131\uC801\uD45C CSV \uC591\uC2DD\uC744 \uD655\uC778\uD558\uC138\uC694.");let i=[...new Set(r.map(u=>u[0]))];K(i.length<=200,"200\uBA85 \uC774\uD558\uC529 \uB098\uB204\uC5B4 \uC8FC\uC138\uC694.");let s=(u,[,h,g,y,b,A,S,R,k,L,P,O])=>o_(u,{kind:h,date:g,title:y,subject:b,attempt:A,school:S,year:R,score:k,maximum:L,percentile:P,population:O,origin:"\uC131\uC801\uD45C"}),a=new Map(i.map(u=>[u,{...vt(u),grades:[...vt(u).grades],events:[]}]));for(let[u,h]of r.entries())try{s(a.get(h[0]),h)}catch(g){throw Error(u+2+"\uBC88\uC9F8 \uC904: "+g.message)}let c=0;return await _i(i,async u=>{let h=0;await Te(le,async g=>{let y=await Promise.all(u.map(S=>g.get(ec(S)))),b=new Map(y.map(S=>[S.id,S.data()])),A=0;for(let S of r)b.has(S[0])&&(A+=s(b.get(S[0]),S));if(A)for(let S of y)g.set(S.ref,b.get(S.id));h=Math.max(h,A)}),c+=h}),{saved:c,total:r.length}}async function t0({stage:n,items:e}){K(Array.isArray(e)&&e.length&&e.length<=200,"\uACB0\uACFC\uB97C 1~200\uD589\uC529 \uC120\uD0DD\uD574 \uC8FC\uC138\uC694.");let t=[...new Set(e.map(s=>s.student))],r=s=>e.filter(a=>s.includes(a.student));wd(new Map(t.map(s=>[s,{...vt(s),applications:structuredClone(vt(s).applications)}])),n,e,()=>{});let i=0;return await _i(t,async s=>{let a=null,c=await Te(le,async u=>{let h=await Promise.all(s.map(A=>u.get(ec(A)))),g=new Map(h.map(A=>[A.id,A.data()]));if(a?.updates.every(A=>$h(g.get(A.id),A)))return a;let{changed:y,saved:b}=wd(g,n,r(s),Re);for(let A of h)y.has(A.id)&&u.set(A.ref,g.get(A.id));return a={updates:[...y].map(A=>g.get(A)),saved:b}});for(let u of c.updates)Me.set(u.id,u);i+=c.saved}),{saved:i}}async function a_(n,e){if(n==="outcome-preview")return Ce(e.branch),n_([...Me.values()],e);if(n==="outcome-save")return t0(e);if(n==="students")return[...Me.values()].sort((s,a)=>s.name.localeCompare(a.name,"ko"));if(n==="student"&&!e.action){let s=(await wt(ec(e.id))).data();return K(s,"\uD559\uC0DD \uC18C\uC18D\uC744 \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694."),Me.set(e.id,s),s}if(n==="import")return e0(e.csv);if(n==="tails")return ZT(e);if(n.startsWith("roster-"))return md(n,e);if(n==="intake"){let s=Ce(e.branch),a="S"+(await tt(e.request)).slice(0,12).toUpperCase(),c=Ja(e.name),u=fe(s,"students",a),h=fd(a,s,c,{track:e.track,target:e.target,intake:e.note,tail:Qa(e.tail)});Re(h,"\uC2E0\uADDC\uC0C1\uB2F4",e.note||"\uC811\uC218");let g=await Te(le,async y=>{let b=await y.get(u);return b.exists()?b.data():(y.set(u,h),h)});return Me.set(a,g),{id:a}}let t=ec(e.student);if(e.action==="enroll")return pd(vt(e.student).branch,[e.student],e.classroom);if(e.action==="leave")return md("roster-leave",{branch:vt(e.student).branch,ids:[e.student],state:e.state,reason:e.reason});["profile","tail","transfer"].includes(e.action)&&await qn(vt(e.student).branch);let r=null,i=await Te(le,async s=>{let a=(await s.get(t)).data();if(r){let h=a?.branch===r.branch?a:(await s.get(fe(r.branch,"students",r.id))).data();if(h&&$h(h,r))return h}K(a,"\uD559\uC0DD \uC18C\uC18D\uC774 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4.");let c=a.branch,u=()=>{};if(n==="grade")o_(a,e);else if(n==="regrade")YT(a,e);else if(n==="application"){let h={...e,year:Number(e.year)},g=a.applications.find(y=>["school","campus","department","track","field","year"].every(b=>y[b]===h[b]));K((g?.revision||0)===h.revision,"\uB2E4\uB978 PC\uC5D0\uC11C \uC6D0\uC11C \uC815\uBCF4\uB97C \uBCC0\uACBD\uD588\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694."),h.firstResult&&["\uC0C1\uB2F4 \uCD94\uCC9C","\uC9C0\uC6D0 \uD655\uC815"].includes(h.state)&&(h.state="\uC811\uC218 \uC644\uB8CC"),_d(h.firstResult??g?.firstResult,h.state),delete h.report,delete h.from,Object.assign(h,{revision:h.revision+1,band:g?.band||(e.from==="placement"?"\uBC30\uCE58\uC0C1\uB2F4":"\uC9C1\uC811 \uB4F1\uB85D")}),g?Object.assign(g,h):a.applications.unshift(h),Re(a,"\uC9C0\uC6D0",h.school+" "+h.department+(h.firstResult?" \xB7 1\uCC28 "+h.firstResult:"")+" \xB7 "+h.state)}else if(e.action==="attendance")XT(a,e);else if(e.action==="profile")e_(a,e);else if(e.action==="link")await t_(a,e.placement);else if(e.action==="tail")a.tail=Qa(e.tail),Re(a,"\uC785\uC2E4 \uD655\uC778",a.tail?"\uC804\uD654\uBC88\uD638 \uB4B7\uC790\uB9AC \uB4F1\uB85D":"\uC804\uD654\uBC88\uD638 \uB4B7\uC790\uB9AC \uC0AD\uC81C");else if(e.action==="note")Re(a,"\uC0C1\uB2F4",e.note);else if(e.action==="transfer"){K(ge.branch==="\uBCF8\uBD80"&&Ce(e.branch)!==c,"\uBCF8\uBD80\uC5D0\uC11C \uB2E4\uB978 \uBD84\uC6D0\uC73C\uB85C \uC774\uAD00\uD574 \uC8FC\uC138\uC694.");let h=fe(e.branch,"students",a.id),g=mn(e.classroom)?Ya(e.branch,e.classroom):"";K(!(await s.get(h)).exists(),"\uC774\uAD00\uD560 \uD559\uC0DD\uBC88\uD638\uB97C \uD655\uC778\uD558\uC138\uC694.");let y=a.status==="\uB4F1\uB85D"?await Ls(s,[a]):()=>{},b=await Jy(s,a),A=await Yy(s,e.branch,a.id);Re(a,"\uBD84\uC6D0 \uC774\uAD00",e.branch+" \xB7 "+e.note),a.placement&&(delete a.placement,Re(a,"\uC815\uBCF4 \uC218\uC815","\uBC30\uCE58\uC0C1\uB2F4 \uC5F0\uACB0 \uD574\uC81C(\uBD84\uC6D0 \uC774\uAD00)")),a.branch=e.branch,a.pin=Je(6),a.classroom="",delete a.past,delete a.since,g?Xa(a,g):(a.status="\uC0C1\uB2F4",delete a.leave),Re(a,"\uC218\uAC15\uBC18",g||"\uBBF8\uBC30\uC815"),u=()=>{s.delete(t),y(),b(),A()}}else throw Error("\uC694\uCCAD\uC744 \uD655\uC778\uD558\uC138\uC694.");return s.set(fe(a.branch,"students",a.id),a),u(),r=structuredClone(a)});if(Me.set(i.id,i),["profile","tail","transfer"].includes(e.action)&&i.status==="\uB4F1\uB85D")return{today:await br(i.branch,[i.classroom],[i])}}var tc=new Map;async function Id(n){let e=await fetch("https://jjsjb88-alt.github.io/transfer-rates-dashboard/"+n);if(!e.ok)throw Error("\uACBD\uC7C1\uB960 \uC790\uB8CC \uC694\uCCAD \uC2E4\uD328");return e.text()}async function n0(n){if(n==="data.js"){let i=await Id("data.js?v=20261217-pools");return JSON.parse(i.slice(i.indexOf("=")+1).trim().replace(/;$/,""))}let t=[...(await Id("")).matchAll(/<script src="(data-2027[\w-]*\.js(?:\?[\w=-]+)?)"/g)].map(i=>i[1]);if(t[0]?.split("?")[0]!==n)throw Error("\uBAA8\uC9D1\uD45C \uD655\uC778 \uD544\uC694");let r={schools:{},records:[]};for(let i of await Promise.all(t.map(Id))){let s=i.indexOf('{"schools":'),{schools:a,records:c}=JSON.parse(i.slice(s,i.indexOf("};",s)+1));if(!c.length||c.some(u=>!a[u.school]))throw Error("\uBAA8\uC9D1\uB2E8\uC704 \uBD88\uC77C\uCE58");r.records=r.records.filter(u=>!a[u.school]).concat(c),Object.assign(r.schools,a)}return r}async function r0({year:n,q:e,track:t,directory:r}){let i=n==="2027"?"data-2027.js":"data.js";tc.has(i)||tc.set(i,n0(i).catch(()=>{throw tc.delete(i),Error("\uACBD\uC7C1\uB960 \uC790\uB8CC\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.")}));let s=await tc.get(i);if(n==="2027"&&!e&&r){let u=[...new Set(s.records.filter(h=>h.track===(t==="\uC77C\uBC18"?"general":"bachelor")).map(h=>h.school))];return{schools:u,totals:Object.fromEntries(u.map(h=>[h,s.schools[h]?.totals]))}}let a=e.replaceAll("\uB300\uD559\uAD50","\uB300").replaceAll("\uC2DD\uC601","\uC2DD\uD488\uC601\uC591").trim().split(/\s+/),c=[];for(let u of s.records){if(u.track!==(t==="\uC77C\uBC18"?"general":"bachelor"))continue;let h=admissionLabels.describe(u.school,u.major,n,t),g=[u.school,u.major,u.division,u.field,h.name,...h.tags].join(" ");if(!a.every(D=>g.includes(D)))continue;let y=n==="2027",b=y?s.schools[u.school]:null,A=y?[u.seats,u.apps,u.rate]:u["y"+n.slice(2)];if(!A)continue;let[S,R,k]=A,L=n==="2026"?s.notices?.[u.notice]:null,P="y"+n.slice(2),O=y?u.seatText||u.kind&&u.kind+" "+S+"\uBA85":u[P+"Text"]||(u.pool?.[P]?"\uACF5\uB3D9 \uCD94\uC815 \xB7 "+S+"\uBA85":u.check?.includes(P)?"\uC120\uBC1C \uBC29\uC2DD \uBBF8\uD655\uC778":"");c.push({school:u.school,major:u.major,seats:S,seatText:O,apps:R,rate:k,asof:b?.asOf||"",guide:b?.guide||L?.source||"",note:y?u.note||b?.note:L?.text})}return{year:n,track:t,total:c.length,rows:c.slice(0,100)}}async function i0(n){let e=["\uC785\uC2DC\uC815\uBCF4","\uAE30\uCD9C\uBD84\uC11D","\uBB38\uC81C\xB7\uD574\uC124","\uC218\uC5C5\uC790\uB8CC","\uBAA8\uC758\uACE0\uC0AC","\uBC30\uCE58\uC0C1\uB2F4","\uBD84\uC6D0\uC6B4\uC601"],t=lt(le,"academyLibrary");if(n.title){K(!n.bytes&&/^https:\/\//i.test(n.url),"\uD30C\uC77C\uC740 \uC0AC\uB0B4 \uB4DC\uB77C\uC774\uBE0C\uC5D0 \uC62C\uB9AC\uACE0 https \uB9C1\uD06C\uB97C \uB4F1\uB85D\uD558\uC138\uC694.");let r=un(t,await tt(n.url));return Te(le,async i=>(await i.get(r)).exists()?{saved:!1}:(i.set(r,{title:n.title,year:n.year,category:n.category,url:n.url,branch:ge.branch}),{saved:!0}))}return{groups:e,tools:[],rows:(await Nt(t)).docs.map(r=>r.data()).filter(r=>/^https:\/\//.test(r.url))}}async function s0(n,e,t){let[r,i]=n.replace(/^\/api\//,"").split("?"),s=e??Object.fromEntries(new URLSearchParams(i));if(r==="session")return ry();if(r==="login")return ny(s);if(r==="logout")return Vs();if(r==="join"||r.startsWith("student/"))return qy(r,e,t);if(K(ge,"\uBA3C\uC800 \uB85C\uADF8\uC778\uD558\uC138\uC694."),r==="kiosk-config")return s.enabled===void 0?my(s.branch):gy(s.branch,s.enabled);if(r==="kiosk-pair")return _y(s.branch,{renew:s.renew===!0});if(r==="diary"){let a=await fetch("./diary.enc",{cache:"no-cache"});if(!a.ok)throw Error("\uC77C\uC815 \uC790\uB8CC\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.");return Bc(await a.text(),ge.dailyKey)}return r==="daily-settings"?{key:ge.dailyKey}:r==="class/close"?(await ad("close",s),Py(s.branch,s.classroom,s.date)):r==="class/absent"?Cy(s):r==="class/sweep"?ky(s.branch):r==="class/auto"?Uy(s):r==="class/settle"?Ay(s.branch):r==="class/day"?{day:await Zh(s.branch)}:r.startsWith("class/")?ad(r.slice(6),s):r==="materials"?s.tools?{tools:[]}:i0(s):r==="admissions"?r0(s):a_(r,s)}window.Academy={api:s0,qr:Vy,diary:Fa,kiosk:{watch:Iy,rotate:vy,claim:wy,every:Jh,pairMs:Yh},generator:n=>iy(n||new URLSearchParams({branch:ge.branch==="\uBCF8\uBD80"?Fn[0]:ge.branch}))};window.addEventListener("pageshow",n=>{n.persisted&&location.reload()});})();
