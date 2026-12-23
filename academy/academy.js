(()=>{var Y_=Object.create;var vf=Object.defineProperty;var X_=Object.getOwnPropertyDescriptor;var Z_=Object.getOwnPropertyNames;var ew=Object.getPrototypeOf,tw=Object.prototype.hasOwnProperty;var Ic=(n,e)=>()=>(e||n((e={exports:{}}).exports,e),e.exports);var nw=(n,e,t,r)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of Z_(e))!tw.call(n,i)&&i!==t&&vf(n,i,{get:()=>e[i],enumerable:!(r=X_(e,i))||r.enumerable});return n};var vc=(n,e,t)=>(t=n!=null?Y_(ew(n)):{},nw(e||!n||!n.__esModule?vf(t,"default",{value:n,enumerable:!0}):t,n));var vy=Ic((wy,Iy)=>{var _y=(function(){var n=function(k,V){var x=236,M=17,I=k,m=t[V],d=null,f=0,w=null,_=[],v={},T=function(j,L){f=I*4+17,d=(function(O){for(var q=new Array(O),B=0;B<O;B+=1){q[B]=new Array(O);for(var J=0;J<O;J+=1)q[B][J]=null}return q})(f),R(0,0),R(f-7,0),R(0,f-7),$(),H(),K(j,L),I>=7&&re(j),w==null&&(w=Ee(I,m,_)),ee(w,L)},R=function(j,L){for(var O=-1;O<=7;O+=1)if(!(j+O<=-1||f<=j+O))for(var q=-1;q<=7;q+=1)L+q<=-1||f<=L+q||(0<=O&&O<=6&&(q==0||q==6)||0<=q&&q<=6&&(O==0||O==6)||2<=O&&O<=4&&2<=q&&q<=4?d[j+O][L+q]=!0:d[j+O][L+q]=!1)},D=function(){for(var j=0,L=0,O=0;O<8;O+=1){T(!0,O);var q=i.getLostPoint(v);(O==0||j>q)&&(j=q,L=O)}return L},H=function(){for(var j=8;j<f-8;j+=1)d[j][6]==null&&(d[j][6]=j%2==0);for(var L=8;L<f-8;L+=1)d[6][L]==null&&(d[6][L]=L%2==0)},$=function(){for(var j=i.getPatternPosition(I),L=0;L<j.length;L+=1)for(var O=0;O<j.length;O+=1){var q=j[L],B=j[O];if(d[q][B]==null)for(var J=-2;J<=2;J+=1)for(var te=-2;te<=2;te+=1)J==-2||J==2||te==-2||te==2||J==0&&te==0?d[q+J][B+te]=!0:d[q+J][B+te]=!1}},re=function(j){for(var L=i.getBCHTypeNumber(I),O=0;O<18;O+=1){var q=!j&&(L>>O&1)==1;d[Math.floor(O/3)][O%3+f-8-3]=q}for(var O=0;O<18;O+=1){var q=!j&&(L>>O&1)==1;d[O%3+f-8-3][Math.floor(O/3)]=q}},K=function(j,L){for(var O=m<<3|L,q=i.getBCHTypeInfo(O),B=0;B<15;B+=1){var J=!j&&(q>>B&1)==1;B<6?d[B][8]=J:B<8?d[B+1][8]=J:d[f-15+B][8]=J}for(var B=0;B<15;B+=1){var J=!j&&(q>>B&1)==1;B<8?d[8][f-B-1]=J:B<9?d[8][15-B-1+1]=J:d[8][15-B-1]=J}d[f-8][8]=!j},ee=function(j,L){for(var O=-1,q=f-1,B=7,J=0,te=i.getMaskFunction(L),X=f-1;X>0;X-=2)for(X==6&&(X-=1);;){for(var oe=0;oe<2;oe+=1)if(d[q][X-oe]==null){var se=!1;J<j.length&&(se=(j[J]>>>B&1)==1);var ie=te(q,X-oe);ie&&(se=!se),d[q][X-oe]=se,B-=1,B==-1&&(J+=1,B=7)}if(q+=O,q<0||f<=q){q-=O,O=-O;break}}},Q=function(j,L){for(var O=0,q=0,B=0,J=new Array(L.length),te=new Array(L.length),X=0;X<L.length;X+=1){var oe=L[X].dataCount,se=L[X].totalCount-oe;q=Math.max(q,oe),B=Math.max(B,se),J[X]=new Array(oe);for(var ie=0;ie<J[X].length;ie+=1)J[X][ie]=255&j.getBuffer()[ie+O];O+=oe;var fe=i.getErrorCorrectPolynomial(se),me=a(J[X],fe.getLength()-1),xe=me.mod(fe);te[X]=new Array(fe.getLength()-1);for(var ie=0;ie<te[X].length;ie+=1){var dt=ie+xe.getLength()-te[X].length;te[X][ie]=dt>=0?xe.getAt(dt):0}}for(var Pe=0,ie=0;ie<L.length;ie+=1)Pe+=L[ie].totalCount;for(var Me=new Array(Pe),Oe=0,ie=0;ie<q;ie+=1)for(var X=0;X<L.length;X+=1)ie<J[X].length&&(Me[Oe]=J[X][ie],Oe+=1);for(var ie=0;ie<B;ie+=1)for(var X=0;X<L.length;X+=1)ie<te[X].length&&(Me[Oe]=te[X][ie],Oe+=1);return Me},Ee=function(j,L,O){for(var q=c.getRSBlocks(j,L),B=u(),J=0;J<O.length;J+=1){var te=O[J];B.put(te.getMode(),4),B.put(te.getLength(),i.getLengthInBits(te.getMode(),j)),te.write(B)}for(var X=0,J=0;J<q.length;J+=1)X+=q[J].dataCount;if(B.getLengthInBits()>X*8)throw"code length overflow. ("+B.getLengthInBits()+">"+X*8+")";for(B.getLengthInBits()+4<=X*8&&B.put(0,4);B.getLengthInBits()%8!=0;)B.putBit(!1);for(;!(B.getLengthInBits()>=X*8||(B.put(x,8),B.getLengthInBits()>=X*8));)B.put(M,8);return Q(B,q)};v.addData=function(j,L){L=L||"Byte";var O=null;switch(L){case"Numeric":O=l(j);break;case"Alphanumeric":O=g(j);break;case"Byte":O=y(j);break;case"Kanji":O=b(j);break;default:throw"mode:"+L}_.push(O),w=null},v.isDark=function(j,L){if(j<0||f<=j||L<0||f<=L)throw j+","+L;return d[j][L]},v.getModuleCount=function(){return f},v.make=function(){if(I<1){for(var j=1;j<40;j++){for(var L=c.getRSBlocks(j,m),O=u(),q=0;q<_.length;q++){var B=_[q];O.put(B.getMode(),4),O.put(B.getLength(),i.getLengthInBits(B.getMode(),j)),B.write(O)}for(var J=0,q=0;q<L.length;q++)J+=L[q].dataCount;if(O.getLengthInBits()<=J*8)break}I=j}T(!1,D())},v.createTableTag=function(j,L){j=j||2,L=typeof L>"u"?j*4:L;var O="";O+='<table style="',O+=" border-width: 0px; border-style: none;",O+=" border-collapse: collapse;",O+=" padding: 0px; margin: "+L+"px;",O+='">',O+="<tbody>";for(var q=0;q<v.getModuleCount();q+=1){O+="<tr>";for(var B=0;B<v.getModuleCount();B+=1)O+='<td style="',O+=" border-width: 0px; border-style: none;",O+=" border-collapse: collapse;",O+=" padding: 0px; margin: 0px;",O+=" width: "+j+"px;",O+=" height: "+j+"px;",O+=" background-color: ",O+=v.isDark(q,B)?"#000000":"#ffffff",O+=";",O+='"/>';O+="</tr>"}return O+="</tbody>",O+="</table>",O},v.createSvgTag=function(j,L,O,q){var B={};typeof arguments[0]=="object"&&(B=arguments[0],j=B.cellSize,L=B.margin,O=B.alt,q=B.title),j=j||2,L=typeof L>"u"?j*4:L,O=typeof O=="string"?{text:O}:O||{},O.text=O.text||null,O.id=O.text?O.id||"qrcode-description":null,q=typeof q=="string"?{text:q}:q||{},q.text=q.text||null,q.id=q.text?q.id||"qrcode-title":null;var J=v.getModuleCount()*j+L*2,te,X,oe,se,ie="",fe;for(fe="l"+j+",0 0,"+j+" -"+j+",0 0,-"+j+"z ",ie+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',ie+=B.scalable?"":' width="'+J+'px" height="'+J+'px"',ie+=' viewBox="0 0 '+J+" "+J+'" ',ie+=' preserveAspectRatio="xMinYMin meet"',ie+=q.text||O.text?' role="img" aria-labelledby="'+ge([q.id,O.id].join(" ").trim())+'"':"",ie+=">",ie+=q.text?'<title id="'+ge(q.id)+'">'+ge(q.text)+"</title>":"",ie+=O.text?'<description id="'+ge(O.id)+'">'+ge(O.text)+"</description>":"",ie+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',ie+='<path d="',oe=0;oe<v.getModuleCount();oe+=1)for(se=oe*j+L,te=0;te<v.getModuleCount();te+=1)v.isDark(oe,te)&&(X=te*j+L,ie+="M"+X+","+se+fe);return ie+='" stroke="transparent" fill="black"/>',ie+="</svg>",ie},v.createDataURL=function(j,L){j=j||2,L=typeof L>"u"?j*4:L;var O=v.getModuleCount()*j+L*2,q=L,B=O-L;return F(O,O,function(J,te){if(q<=J&&J<B&&q<=te&&te<B){var X=Math.floor((J-q)/j),oe=Math.floor((te-q)/j);return v.isDark(oe,X)?0:1}else return 1})},v.createImgTag=function(j,L,O){j=j||2,L=typeof L>"u"?j*4:L;var q=v.getModuleCount()*j+L*2,B="";return B+="<img",B+=' src="',B+=v.createDataURL(j,L),B+='"',B+=' width="',B+=q,B+='"',B+=' height="',B+=q,B+='"',O&&(B+=' alt="',B+=ge(O),B+='"'),B+="/>",B};var ge=function(j){for(var L="",O=0;O<j.length;O+=1){var q=j.charAt(O);switch(q){case"<":L+="&lt;";break;case">":L+="&gt;";break;case"&":L+="&amp;";break;case'"':L+="&quot;";break;default:L+=q;break}}return L},Ce=function(j){var L=1;j=typeof j>"u"?L*2:j;var O=v.getModuleCount()*L+j*2,q=j,B=O-j,J,te,X,oe,se,ie={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},fe={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},me="";for(J=0;J<O;J+=2){for(X=Math.floor((J-q)/L),oe=Math.floor((J+1-q)/L),te=0;te<O;te+=1)se="\u2588",q<=te&&te<B&&q<=J&&J<B&&v.isDark(X,Math.floor((te-q)/L))&&(se=" "),q<=te&&te<B&&q<=J+1&&J+1<B&&v.isDark(oe,Math.floor((te-q)/L))?se+=" ":se+="\u2588",me+=j<1&&J+1>=B?fe[se]:ie[se];me+=`
`}return O%2&&j>0?me.substring(0,me.length-O-1)+Array(O+1).join("\u2580"):me.substring(0,me.length-1)};return v.createASCII=function(j,L){if(j=j||1,j<2)return Ce(L);j-=1,L=typeof L>"u"?j*2:L;var O=v.getModuleCount()*j+L*2,q=L,B=O-L,J,te,X,oe,se=Array(j+1).join("\u2588\u2588"),ie=Array(j+1).join("  "),fe="",me="";for(J=0;J<O;J+=1){for(X=Math.floor((J-q)/j),me="",te=0;te<O;te+=1)oe=1,q<=te&&te<B&&q<=J&&J<B&&v.isDark(X,Math.floor((te-q)/j))&&(oe=0),me+=oe?se:ie;for(X=0;X<j;X+=1)fe+=me+`
`}return fe.substring(0,fe.length-1)},v.renderTo2dContext=function(j,L){L=L||2;for(var O=v.getModuleCount(),q=0;q<O;q++)for(var B=0;B<O;B++)j.fillStyle=v.isDark(q,B)?"black":"white",j.fillRect(q*L,B*L,L,L)},v};n.stringToBytesFuncs={default:function(k){for(var V=[],x=0;x<k.length;x+=1){var M=k.charCodeAt(x);V.push(M&255)}return V}},n.stringToBytes=n.stringToBytesFuncs.default,n.createStringToBytes=function(k,V){var x=(function(){for(var I=P(k),m=function(){var H=I.read();if(H==-1)throw"eof";return H},d=0,f={};;){var w=I.read();if(w==-1)break;var _=m(),v=m(),T=m(),R=String.fromCharCode(w<<8|_),D=v<<8|T;f[R]=D,d+=1}if(d!=V)throw d+" != "+V;return f})(),M=63;return function(I){for(var m=[],d=0;d<I.length;d+=1){var f=I.charCodeAt(d);if(f<128)m.push(f);else{var w=x[I.charAt(d)];typeof w=="number"?(w&255)==w?m.push(w):(m.push(w>>>8),m.push(w&255)):m.push(M)}}return m}};var e={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},t={L:1,M:0,Q:3,H:2},r={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},i=(function(){var k=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],V=1335,x=7973,M=21522,I={},m=function(d){for(var f=0;d!=0;)f+=1,d>>>=1;return f};return I.getBCHTypeInfo=function(d){for(var f=d<<10;m(f)-m(V)>=0;)f^=V<<m(f)-m(V);return(d<<10|f)^M},I.getBCHTypeNumber=function(d){for(var f=d<<12;m(f)-m(x)>=0;)f^=x<<m(f)-m(x);return d<<12|f},I.getPatternPosition=function(d){return k[d-1]},I.getMaskFunction=function(d){switch(d){case r.PATTERN000:return function(f,w){return(f+w)%2==0};case r.PATTERN001:return function(f,w){return f%2==0};case r.PATTERN010:return function(f,w){return w%3==0};case r.PATTERN011:return function(f,w){return(f+w)%3==0};case r.PATTERN100:return function(f,w){return(Math.floor(f/2)+Math.floor(w/3))%2==0};case r.PATTERN101:return function(f,w){return f*w%2+f*w%3==0};case r.PATTERN110:return function(f,w){return(f*w%2+f*w%3)%2==0};case r.PATTERN111:return function(f,w){return(f*w%3+(f+w)%2)%2==0};default:throw"bad maskPattern:"+d}},I.getErrorCorrectPolynomial=function(d){for(var f=a([1],0),w=0;w<d;w+=1)f=f.multiply(a([1,s.gexp(w)],0));return f},I.getLengthInBits=function(d,f){if(1<=f&&f<10)switch(d){case e.MODE_NUMBER:return 10;case e.MODE_ALPHA_NUM:return 9;case e.MODE_8BIT_BYTE:return 8;case e.MODE_KANJI:return 8;default:throw"mode:"+d}else if(f<27)switch(d){case e.MODE_NUMBER:return 12;case e.MODE_ALPHA_NUM:return 11;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 10;default:throw"mode:"+d}else if(f<41)switch(d){case e.MODE_NUMBER:return 14;case e.MODE_ALPHA_NUM:return 13;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 12;default:throw"mode:"+d}else throw"type:"+f},I.getLostPoint=function(d){for(var f=d.getModuleCount(),w=0,_=0;_<f;_+=1)for(var v=0;v<f;v+=1){for(var T=0,R=d.isDark(_,v),D=-1;D<=1;D+=1)if(!(_+D<0||f<=_+D))for(var H=-1;H<=1;H+=1)v+H<0||f<=v+H||D==0&&H==0||R==d.isDark(_+D,v+H)&&(T+=1);T>5&&(w+=3+T-5)}for(var _=0;_<f-1;_+=1)for(var v=0;v<f-1;v+=1){var $=0;d.isDark(_,v)&&($+=1),d.isDark(_+1,v)&&($+=1),d.isDark(_,v+1)&&($+=1),d.isDark(_+1,v+1)&&($+=1),($==0||$==4)&&(w+=3)}for(var _=0;_<f;_+=1)for(var v=0;v<f-6;v+=1)d.isDark(_,v)&&!d.isDark(_,v+1)&&d.isDark(_,v+2)&&d.isDark(_,v+3)&&d.isDark(_,v+4)&&!d.isDark(_,v+5)&&d.isDark(_,v+6)&&(w+=40);for(var v=0;v<f;v+=1)for(var _=0;_<f-6;_+=1)d.isDark(_,v)&&!d.isDark(_+1,v)&&d.isDark(_+2,v)&&d.isDark(_+3,v)&&d.isDark(_+4,v)&&!d.isDark(_+5,v)&&d.isDark(_+6,v)&&(w+=40);for(var re=0,v=0;v<f;v+=1)for(var _=0;_<f;_+=1)d.isDark(_,v)&&(re+=1);var K=Math.abs(100*re/f/f-50)/5;return w+=K*10,w},I})(),s=(function(){for(var k=new Array(256),V=new Array(256),x=0;x<8;x+=1)k[x]=1<<x;for(var x=8;x<256;x+=1)k[x]=k[x-4]^k[x-5]^k[x-6]^k[x-8];for(var x=0;x<255;x+=1)V[k[x]]=x;var M={};return M.glog=function(I){if(I<1)throw"glog("+I+")";return V[I]},M.gexp=function(I){for(;I<0;)I+=255;for(;I>=256;)I-=255;return k[I]},M})();function a(k,V){if(typeof k.length>"u")throw k.length+"/"+V;var x=(function(){for(var I=0;I<k.length&&k[I]==0;)I+=1;for(var m=new Array(k.length-I+V),d=0;d<k.length-I;d+=1)m[d]=k[d+I];return m})(),M={};return M.getAt=function(I){return x[I]},M.getLength=function(){return x.length},M.multiply=function(I){for(var m=new Array(M.getLength()+I.getLength()-1),d=0;d<M.getLength();d+=1)for(var f=0;f<I.getLength();f+=1)m[d+f]^=s.gexp(s.glog(M.getAt(d))+s.glog(I.getAt(f)));return a(m,0)},M.mod=function(I){if(M.getLength()-I.getLength()<0)return M;for(var m=s.glog(M.getAt(0))-s.glog(I.getAt(0)),d=new Array(M.getLength()),f=0;f<M.getLength();f+=1)d[f]=M.getAt(f);for(var f=0;f<I.getLength();f+=1)d[f]^=s.gexp(s.glog(I.getAt(f))+m);return a(d,0).mod(I)},M}var c=(function(){var k=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],V=function(I,m){var d={};return d.totalCount=I,d.dataCount=m,d},x={},M=function(I,m){switch(m){case t.L:return k[(I-1)*4+0];case t.M:return k[(I-1)*4+1];case t.Q:return k[(I-1)*4+2];case t.H:return k[(I-1)*4+3];default:return}};return x.getRSBlocks=function(I,m){var d=M(I,m);if(typeof d>"u")throw"bad rs block @ typeNumber:"+I+"/errorCorrectionLevel:"+m;for(var f=d.length/3,w=[],_=0;_<f;_+=1)for(var v=d[_*3+0],T=d[_*3+1],R=d[_*3+2],D=0;D<v;D+=1)w.push(V(T,R));return w},x})(),u=function(){var k=[],V=0,x={};return x.getBuffer=function(){return k},x.getAt=function(M){var I=Math.floor(M/8);return(k[I]>>>7-M%8&1)==1},x.put=function(M,I){for(var m=0;m<I;m+=1)x.putBit((M>>>I-m-1&1)==1)},x.getLengthInBits=function(){return V},x.putBit=function(M){var I=Math.floor(V/8);k.length<=I&&k.push(0),M&&(k[I]|=128>>>V%8),V+=1},x},l=function(k){var V=e.MODE_NUMBER,x=k,M={};M.getMode=function(){return V},M.getLength=function(d){return x.length},M.write=function(d){for(var f=x,w=0;w+2<f.length;)d.put(I(f.substring(w,w+3)),10),w+=3;w<f.length&&(f.length-w==1?d.put(I(f.substring(w,w+1)),4):f.length-w==2&&d.put(I(f.substring(w,w+2)),7))};var I=function(d){for(var f=0,w=0;w<d.length;w+=1)f=f*10+m(d.charAt(w));return f},m=function(d){if("0"<=d&&d<="9")return d.charCodeAt(0)-48;throw"illegal char :"+d};return M},g=function(k){var V=e.MODE_ALPHA_NUM,x=k,M={};M.getMode=function(){return V},M.getLength=function(m){return x.length},M.write=function(m){for(var d=x,f=0;f+1<d.length;)m.put(I(d.charAt(f))*45+I(d.charAt(f+1)),11),f+=2;f<d.length&&m.put(I(d.charAt(f)),6)};var I=function(m){if("0"<=m&&m<="9")return m.charCodeAt(0)-48;if("A"<=m&&m<="Z")return m.charCodeAt(0)-65+10;switch(m){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+m}};return M},y=function(k){var V=e.MODE_8BIT_BYTE,x=k,M=n.stringToBytes(k),I={};return I.getMode=function(){return V},I.getLength=function(m){return M.length},I.write=function(m){for(var d=0;d<M.length;d+=1)m.put(M[d],8)},I},b=function(k){var V=e.MODE_KANJI,x=k,M=n.stringToBytesFuncs.SJIS;if(!M)throw"sjis not supported.";(function(d,f){var w=M(d);if(w.length!=2||(w[0]<<8|w[1])!=f)throw"sjis not supported."})("\u53CB",38726);var I=M(k),m={};return m.getMode=function(){return V},m.getLength=function(d){return~~(I.length/2)},m.write=function(d){for(var f=I,w=0;w+1<f.length;){var _=(255&f[w])<<8|255&f[w+1];if(33088<=_&&_<=40956)_-=33088;else if(57408<=_&&_<=60351)_-=49472;else throw"illegal char at "+(w+1)+"/"+_;_=(_>>>8&255)*192+(_&255),d.put(_,13),w+=2}if(w<f.length)throw"illegal char at "+(w+1)},m},A=function(){var k=[],V={};return V.writeByte=function(x){k.push(x&255)},V.writeShort=function(x){V.writeByte(x),V.writeByte(x>>>8)},V.writeBytes=function(x,M,I){M=M||0,I=I||x.length;for(var m=0;m<I;m+=1)V.writeByte(x[m+M])},V.writeString=function(x){for(var M=0;M<x.length;M+=1)V.writeByte(x.charCodeAt(M))},V.toByteArray=function(){return k},V.toString=function(){var x="";x+="[";for(var M=0;M<k.length;M+=1)M>0&&(x+=","),x+=k[M];return x+="]",x},V},S=function(){var k=0,V=0,x=0,M="",I={},m=function(f){M+=String.fromCharCode(d(f&63))},d=function(f){if(!(f<0)){if(f<26)return 65+f;if(f<52)return 97+(f-26);if(f<62)return 48+(f-52);if(f==62)return 43;if(f==63)return 47}throw"n:"+f};return I.writeByte=function(f){for(k=k<<8|f&255,V+=8,x+=1;V>=6;)m(k>>>V-6),V-=6},I.flush=function(){if(V>0&&(m(k<<6-V),k=0,V=0),x%3!=0)for(var f=3-x%3,w=0;w<f;w+=1)M+="="},I.toString=function(){return M},I},P=function(k){var V=k,x=0,M=0,I=0,m={};m.read=function(){for(;I<8;){if(x>=V.length){if(I==0)return-1;throw"unexpected end of file./"+I}var f=V.charAt(x);if(x+=1,f=="=")return I=0,-1;if(f.match(/^\s$/))continue;M=M<<6|d(f.charCodeAt(0)),I+=6}var w=M>>>I-8&255;return I-=8,w};var d=function(f){if(65<=f&&f<=90)return f-65;if(97<=f&&f<=122)return f-97+26;if(48<=f&&f<=57)return f-48+52;if(f==43)return 62;if(f==47)return 63;throw"c:"+f};return m},C=function(k,V){var x=k,M=V,I=new Array(k*V),m={};m.setPixel=function(_,v,T){I[v*x+_]=T},m.write=function(_){_.writeString("GIF87a"),_.writeShort(x),_.writeShort(M),_.writeByte(128),_.writeByte(0),_.writeByte(0),_.writeByte(0),_.writeByte(0),_.writeByte(0),_.writeByte(255),_.writeByte(255),_.writeByte(255),_.writeString(","),_.writeShort(0),_.writeShort(0),_.writeShort(x),_.writeShort(M),_.writeByte(0);var v=2,T=f(v);_.writeByte(v);for(var R=0;T.length-R>255;)_.writeByte(255),_.writeBytes(T,R,255),R+=255;_.writeByte(T.length-R),_.writeBytes(T,R,T.length-R),_.writeByte(0),_.writeString(";")};var d=function(_){var v=_,T=0,R=0,D={};return D.write=function(H,$){if(H>>>$)throw"length over";for(;T+$>=8;)v.writeByte(255&(H<<T|R)),$-=8-T,H>>>=8-T,R=0,T=0;R=H<<T|R,T=T+$},D.flush=function(){T>0&&v.writeByte(R)},D},f=function(_){for(var v=1<<_,T=(1<<_)+1,R=_+1,D=w(),H=0;H<v;H+=1)D.add(String.fromCharCode(H));D.add(String.fromCharCode(v)),D.add(String.fromCharCode(T));var $=A(),re=d($);re.write(v,R);var K=0,ee=String.fromCharCode(I[K]);for(K+=1;K<I.length;){var Q=String.fromCharCode(I[K]);K+=1,D.contains(ee+Q)?ee=ee+Q:(re.write(D.indexOf(ee),R),D.size()<4095&&(D.size()==1<<R&&(R+=1),D.add(ee+Q)),ee=Q)}return re.write(D.indexOf(ee),R),re.write(T,R),re.flush(),$.toByteArray()},w=function(){var _={},v=0,T={};return T.add=function(R){if(T.contains(R))throw"dup key:"+R;_[R]=v,v+=1},T.size=function(){return v},T.indexOf=function(R){return _[R]},T.contains=function(R){return typeof _[R]<"u"},T};return m},F=function(k,V,x){for(var M=C(k,V),I=0;I<V;I+=1)for(var m=0;m<k;m+=1)M.setPixel(m,I,x(m,I));var d=A();M.write(d);for(var f=S(),w=d.toByteArray(),_=0;_<w.length;_+=1)f.writeByte(w[_]);return f.flush(),"data:image/gif;base64,"+f};return n})();(function(){_y.stringToBytesFuncs["UTF-8"]=function(n){function e(t){for(var r=[],i=0;i<t.length;i++){var s=t.charCodeAt(i);s<128?r.push(s):s<2048?r.push(192|s>>6,128|s&63):s<55296||s>=57344?r.push(224|s>>12,128|s>>6&63,128|s&63):(i++,s=65536+((s&1023)<<10|t.charCodeAt(i)&1023),r.push(240|s>>18,128|s>>12&63,128|s>>6&63,128|s&63))}return r}return e(n)}})();(function(n){typeof define=="function"&&define.amd?define([],n):typeof wy=="object"&&(Iy.exports=n())})(function(){return _y})});var Jy=Ic((gd,yd)=>{/* @license
Papa Parse
v5.5.3
https://github.com/mholt/PapaParse
License: MIT
*/((n,e)=>{typeof define=="function"&&define.amd?define([],e):typeof yd=="object"&&typeof gd<"u"?yd.exports=e():n.Papa=e()})(gd,function n(){var e=typeof self<"u"?self:typeof window<"u"?window:e!==void 0?e:{},t,r=!e.document&&!!e.postMessage,i=e.IS_PAPA_WORKER||!1,s={},a=0,c={};function u(I){this._handle=null,this._finished=!1,this._completed=!1,this._halted=!1,this._input=null,this._baseIndex=0,this._partialLine="",this._rowCount=0,this._start=0,this._nextChunk=null,this.isFirstChunk=!0,this._completeResults={data:[],errors:[],meta:{}},function(m){var d=V(m);d.chunkSize=parseInt(d.chunkSize),m.step||m.chunk||(d.chunkSize=null),this._handle=new A(d),(this._handle.streamer=this)._config=d}.call(this,I),this.parseChunk=function(m,d){var f=parseInt(this._config.skipFirstNLines)||0;if(this.isFirstChunk&&0<f){let _=this._config.newline;_||(w=this._config.quoteChar||'"',_=this._handle.guessLineEndings(m,w)),m=[...m.split(_).slice(f)].join(_)}this.isFirstChunk&&M(this._config.beforeFirstChunk)&&(w=this._config.beforeFirstChunk(m))!==void 0&&(m=w),this.isFirstChunk=!1,this._halted=!1;var f=this._partialLine+m,w=(this._partialLine="",this._handle.parse(f,this._baseIndex,!this._finished));if(!this._handle.paused()&&!this._handle.aborted()){if(m=w.meta.cursor,f=(this._finished||(this._partialLine=f.substring(m-this._baseIndex),this._baseIndex=m),w&&w.data&&(this._rowCount+=w.data.length),this._finished||this._config.preview&&this._rowCount>=this._config.preview),i)e.postMessage({results:w,workerId:c.WORKER_ID,finished:f});else if(M(this._config.chunk)&&!d){if(this._config.chunk(w,this._handle),this._handle.paused()||this._handle.aborted())return void(this._halted=!0);this._completeResults=w=void 0}return this._config.step||this._config.chunk||(this._completeResults.data=this._completeResults.data.concat(w.data),this._completeResults.errors=this._completeResults.errors.concat(w.errors),this._completeResults.meta=w.meta),this._completed||!f||!M(this._config.complete)||w&&w.meta.aborted||(this._config.complete(this._completeResults,this._input),this._completed=!0),f||w&&w.meta.paused||this._nextChunk(),w}this._halted=!0},this._sendError=function(m){M(this._config.error)?this._config.error(m):i&&this._config.error&&e.postMessage({workerId:c.WORKER_ID,error:m,finished:!1})}}function l(I){var m;(I=I||{}).chunkSize||(I.chunkSize=c.RemoteChunkSize),u.call(this,I),this._nextChunk=r?function(){this._readChunk(),this._chunkLoaded()}:function(){this._readChunk()},this.stream=function(d){this._input=d,this._nextChunk()},this._readChunk=function(){if(this._finished)this._chunkLoaded();else{if(m=new XMLHttpRequest,this._config.withCredentials&&(m.withCredentials=this._config.withCredentials),r||(m.onload=x(this._chunkLoaded,this),m.onerror=x(this._chunkError,this)),m.open(this._config.downloadRequestBody?"POST":"GET",this._input,!r),this._config.downloadRequestHeaders){var d,f=this._config.downloadRequestHeaders;for(d in f)m.setRequestHeader(d,f[d])}var w;this._config.chunkSize&&(w=this._start+this._config.chunkSize-1,m.setRequestHeader("Range","bytes="+this._start+"-"+w));try{m.send(this._config.downloadRequestBody)}catch(_){this._chunkError(_.message)}r&&m.status===0&&this._chunkError()}},this._chunkLoaded=function(){m.readyState===4&&(m.status<200||400<=m.status?this._chunkError():(this._start+=this._config.chunkSize||m.responseText.length,this._finished=!this._config.chunkSize||this._start>=(d=>(d=d.getResponseHeader("Content-Range"))!==null?parseInt(d.substring(d.lastIndexOf("/")+1)):-1)(m),this.parseChunk(m.responseText)))},this._chunkError=function(d){d=m.statusText||d,this._sendError(new Error(d))}}function g(I){(I=I||{}).chunkSize||(I.chunkSize=c.LocalChunkSize),u.call(this,I);var m,d,f=typeof FileReader<"u";this.stream=function(w){this._input=w,d=w.slice||w.webkitSlice||w.mozSlice,f?((m=new FileReader).onload=x(this._chunkLoaded,this),m.onerror=x(this._chunkError,this)):m=new FileReaderSync,this._nextChunk()},this._nextChunk=function(){this._finished||this._config.preview&&!(this._rowCount<this._config.preview)||this._readChunk()},this._readChunk=function(){var w=this._input,_=(this._config.chunkSize&&(_=Math.min(this._start+this._config.chunkSize,this._input.size),w=d.call(w,this._start,_)),m.readAsText(w,this._config.encoding));f||this._chunkLoaded({target:{result:_}})},this._chunkLoaded=function(w){this._start+=this._config.chunkSize,this._finished=!this._config.chunkSize||this._start>=this._input.size,this.parseChunk(w.target.result)},this._chunkError=function(){this._sendError(m.error)}}function y(I){var m;u.call(this,I=I||{}),this.stream=function(d){return m=d,this._nextChunk()},this._nextChunk=function(){var d,f;if(!this._finished)return d=this._config.chunkSize,m=d?(f=m.substring(0,d),m.substring(d)):(f=m,""),this._finished=!m,this.parseChunk(f)}}function b(I){u.call(this,I=I||{});var m=[],d=!0,f=!1;this.pause=function(){u.prototype.pause.apply(this,arguments),this._input.pause()},this.resume=function(){u.prototype.resume.apply(this,arguments),this._input.resume()},this.stream=function(w){this._input=w,this._input.on("data",this._streamData),this._input.on("end",this._streamEnd),this._input.on("error",this._streamError)},this._checkIsFinished=function(){f&&m.length===1&&(this._finished=!0)},this._nextChunk=function(){this._checkIsFinished(),m.length?this.parseChunk(m.shift()):d=!0},this._streamData=x(function(w){try{m.push(typeof w=="string"?w:w.toString(this._config.encoding)),d&&(d=!1,this._checkIsFinished(),this.parseChunk(m.shift()))}catch(_){this._streamError(_)}},this),this._streamError=x(function(w){this._streamCleanUp(),this._sendError(w)},this),this._streamEnd=x(function(){this._streamCleanUp(),f=!0,this._streamData("")},this),this._streamCleanUp=x(function(){this._input.removeListener("data",this._streamData),this._input.removeListener("end",this._streamEnd),this._input.removeListener("error",this._streamError)},this)}function A(I){var m,d,f,w,_=Math.pow(2,53),v=-_,T=/^\s*-?(\d+\.?|\.\d+|\d+\.\d+)([eE][-+]?\d+)?\s*$/,R=/^((\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d\.\d+([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z)))$/,D=this,H=0,$=0,re=!1,K=!1,ee=[],Q={data:[],errors:[],meta:{}};function Ee(L){return I.skipEmptyLines==="greedy"?L.join("").trim()==="":L.length===1&&L[0].length===0}function ge(){if(Q&&f&&(j("Delimiter","UndetectableDelimiter","Unable to auto-detect delimiting character; defaulted to '"+c.DefaultDelimiter+"'"),f=!1),I.skipEmptyLines&&(Q.data=Q.data.filter(function(J){return!Ee(J)})),Ce()){let J=function(te,X){M(I.transformHeader)&&(te=I.transformHeader(te,X)),ee.push(te)};var B=J;if(Q)if(Array.isArray(Q.data[0])){for(var L=0;Ce()&&L<Q.data.length;L++)Q.data[L].forEach(J);Q.data.splice(0,1)}else Q.data.forEach(J)}function O(J,te){for(var X=I.header?{}:[],oe=0;oe<J.length;oe++){var se=oe,ie=J[oe],ie=((fe,me)=>(xe=>(I.dynamicTypingFunction&&I.dynamicTyping[xe]===void 0&&(I.dynamicTyping[xe]=I.dynamicTypingFunction(xe)),(I.dynamicTyping[xe]||I.dynamicTyping)===!0))(fe)?me==="true"||me==="TRUE"||me!=="false"&&me!=="FALSE"&&((xe=>{if(T.test(xe)&&(xe=parseFloat(xe),v<xe&&xe<_))return 1})(me)?parseFloat(me):R.test(me)?new Date(me):me===""?null:me):me)(se=I.header?oe>=ee.length?"__parsed_extra":ee[oe]:se,ie=I.transform?I.transform(ie,se):ie);se==="__parsed_extra"?(X[se]=X[se]||[],X[se].push(ie)):X[se]=ie}return I.header&&(oe>ee.length?j("FieldMismatch","TooManyFields","Too many fields: expected "+ee.length+" fields but parsed "+oe,$+te):oe<ee.length&&j("FieldMismatch","TooFewFields","Too few fields: expected "+ee.length+" fields but parsed "+oe,$+te)),X}var q;Q&&(I.header||I.dynamicTyping||I.transform)&&(q=1,!Q.data.length||Array.isArray(Q.data[0])?(Q.data=Q.data.map(O),q=Q.data.length):Q.data=O(Q.data,0),I.header&&Q.meta&&(Q.meta.fields=ee),$+=q)}function Ce(){return I.header&&ee.length===0}function j(L,O,q,B){L={type:L,code:O,message:q},B!==void 0&&(L.row=B),Q.errors.push(L)}M(I.step)&&(w=I.step,I.step=function(L){Q=L,Ce()?ge():(ge(),Q.data.length!==0&&(H+=L.data.length,I.preview&&H>I.preview?d.abort():(Q.data=Q.data[0],w(Q,D))))}),this.parse=function(L,O,q){var B=I.quoteChar||'"',B=(I.newline||(I.newline=this.guessLineEndings(L,B)),f=!1,I.delimiter?M(I.delimiter)&&(I.delimiter=I.delimiter(L),Q.meta.delimiter=I.delimiter):((B=((J,te,X,oe,se)=>{var ie,fe,me,xe;se=se||[",","	","|",";",c.RECORD_SEP,c.UNIT_SEP];for(var dt=0;dt<se.length;dt++){for(var Pe,Me=se[dt],Oe=0,Tt=0,je=0,nt=(me=void 0,new P({comments:oe,delimiter:Me,newline:te,preview:10}).parse(J)),ot=0;ot<nt.data.length;ot++)X&&Ee(nt.data[ot])?je++:(Pe=nt.data[ot].length,Tt+=Pe,me===void 0?me=Pe:0<Pe&&(Oe+=Math.abs(Pe-me),me=Pe));0<nt.data.length&&(Tt/=nt.data.length-je),(fe===void 0||Oe<=fe)&&(xe===void 0||xe<Tt)&&1.99<Tt&&(fe=Oe,ie=Me,xe=Tt)}return{successful:!!(I.delimiter=ie),bestDelimiter:ie}})(L,I.newline,I.skipEmptyLines,I.comments,I.delimitersToGuess)).successful?I.delimiter=B.bestDelimiter:(f=!0,I.delimiter=c.DefaultDelimiter),Q.meta.delimiter=I.delimiter),V(I));return I.preview&&I.header&&B.preview++,m=L,d=new P(B),Q=d.parse(m,O,q),ge(),re?{meta:{paused:!0}}:Q||{meta:{paused:!1}}},this.paused=function(){return re},this.pause=function(){re=!0,d.abort(),m=M(I.chunk)?"":m.substring(d.getCharIndex())},this.resume=function(){D.streamer._halted?(re=!1,D.streamer.parseChunk(m,!0)):setTimeout(D.resume,3)},this.aborted=function(){return K},this.abort=function(){K=!0,d.abort(),Q.meta.aborted=!0,M(I.complete)&&I.complete(Q),m=""},this.guessLineEndings=function(J,B){J=J.substring(0,1048576);var B=new RegExp(S(B)+"([^]*?)"+S(B),"gm"),q=(J=J.replace(B,"")).split("\r"),B=J.split(`
`),J=1<B.length&&B[0].length<q[0].length;if(q.length===1||J)return`
`;for(var te=0,X=0;X<q.length;X++)q[X][0]===`
`&&te++;return te>=q.length/2?`\r
`:"\r"}}function S(I){return I.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function P(I){var m=(I=I||{}).delimiter,d=I.newline,f=I.comments,w=I.step,_=I.preview,v=I.fastMode,T=null,R=!1,D=I.quoteChar==null?'"':I.quoteChar,H=D;if(I.escapeChar!==void 0&&(H=I.escapeChar),(typeof m!="string"||-1<c.BAD_DELIMITERS.indexOf(m))&&(m=","),f===m)throw new Error("Comment character same as delimiter");f===!0?f="#":(typeof f!="string"||-1<c.BAD_DELIMITERS.indexOf(f))&&(f=!1),d!==`
`&&d!=="\r"&&d!==`\r
`&&(d=`
`);var $=0,re=!1;this.parse=function(K,ee,Q){if(typeof K!="string")throw new Error("Input must be a string");var Ee=K.length,ge=m.length,Ce=d.length,j=f.length,L=M(w),O=[],q=[],B=[],J=$=0;if(!K)return Oe();if(v||v!==!1&&K.indexOf(D)===-1){for(var te=K.split(d),X=0;X<te.length;X++){if(B=te[X],$+=B.length,X!==te.length-1)$+=d.length;else if(Q)return Oe();if(!f||B.substring(0,j)!==f){if(L){if(O=[],xe(B.split(m)),Tt(),re)return Oe()}else xe(B.split(m));if(_&&_<=X)return O=O.slice(0,_),Oe(!0)}}return Oe()}for(var oe=K.indexOf(m,$),se=K.indexOf(d,$),ie=new RegExp(S(H)+S(D),"g"),fe=K.indexOf(D,$);;)if(K[$]===D)for(fe=$,$++;;){if((fe=K.indexOf(D,fe+1))===-1)return Q||q.push({type:"Quotes",code:"MissingQuotes",message:"Quoted field unterminated",row:O.length,index:$}),Pe();if(fe===Ee-1)return Pe(K.substring($,fe).replace(ie,D));if(D===H&&K[fe+1]===H)fe++;else if(D===H||fe===0||K[fe-1]!==H){oe!==-1&&oe<fe+1&&(oe=K.indexOf(m,fe+1));var me=dt((se=se!==-1&&se<fe+1?K.indexOf(d,fe+1):se)===-1?oe:Math.min(oe,se));if(K.substr(fe+1+me,ge)===m){B.push(K.substring($,fe).replace(ie,D)),K[$=fe+1+me+ge]!==D&&(fe=K.indexOf(D,$)),oe=K.indexOf(m,$),se=K.indexOf(d,$);break}if(me=dt(se),K.substring(fe+1+me,fe+1+me+Ce)===d){if(B.push(K.substring($,fe).replace(ie,D)),Me(fe+1+me+Ce),oe=K.indexOf(m,$),fe=K.indexOf(D,$),L&&(Tt(),re))return Oe();if(_&&O.length>=_)return Oe(!0);break}q.push({type:"Quotes",code:"InvalidQuotes",message:"Trailing quote on quoted field is malformed",row:O.length,index:$}),fe++}}else if(f&&B.length===0&&K.substring($,$+j)===f){if(se===-1)return Oe();$=se+Ce,se=K.indexOf(d,$),oe=K.indexOf(m,$)}else if(oe!==-1&&(oe<se||se===-1))B.push(K.substring($,oe)),$=oe+ge,oe=K.indexOf(m,$);else{if(se===-1)break;if(B.push(K.substring($,se)),Me(se+Ce),L&&(Tt(),re))return Oe();if(_&&O.length>=_)return Oe(!0)}return Pe();function xe(je){O.push(je),J=$}function dt(je){var nt=0;return nt=je!==-1&&(je=K.substring(fe+1,je))&&je.trim()===""?je.length:nt}function Pe(je){return Q||(je===void 0&&(je=K.substring($)),B.push(je),$=Ee,xe(B),L&&Tt()),Oe()}function Me(je){$=je,xe(B),B=[],se=K.indexOf(d,$)}function Oe(je){if(I.header&&!ee&&O.length&&!R){var nt=O[0],ot=Object.create(null),Sr=new Set(nt);let Ii=!1;for(let Ft=0;Ft<nt.length;Ft++){let bt=nt[Ft];if(ot[bt=M(I.transformHeader)?I.transformHeader(bt,Ft):bt]){let $n,vi=ot[bt];for(;$n=bt+"_"+vi,vi++,Sr.has($n););Sr.add($n),nt[Ft]=$n,ot[bt]++,Ii=!0,(T=T===null?{}:T)[$n]=bt}else ot[bt]=1,nt[Ft]=bt;Sr.add(bt)}Ii&&console.warn("Duplicate headers found and renamed."),R=!0}return{data:O,errors:q,meta:{delimiter:m,linebreak:d,aborted:re,truncated:!!je,cursor:J+(ee||0),renamedHeaders:T}}}function Tt(){w(Oe()),O=[],q=[]}},this.abort=function(){re=!0},this.getCharIndex=function(){return $}}function C(I){var m=I.data,d=s[m.workerId],f=!1;if(m.error)d.userError(m.error,m.file);else if(m.results&&m.results.data){var w={abort:function(){f=!0,F(m.workerId,{data:[],errors:[],meta:{aborted:!0}})},pause:k,resume:k};if(M(d.userStep)){for(var _=0;_<m.results.data.length&&(d.userStep({data:m.results.data[_],errors:m.results.errors,meta:m.results.meta},w),!f);_++);delete m.results}else M(d.userChunk)&&(d.userChunk(m.results,w,m.file),delete m.results)}m.finished&&!f&&F(m.workerId,m.results)}function F(I,m){var d=s[I];M(d.userComplete)&&d.userComplete(m),d.terminate(),delete s[I]}function k(){throw new Error("Not implemented.")}function V(I){if(typeof I!="object"||I===null)return I;var m,d=Array.isArray(I)?[]:{};for(m in I)d[m]=V(I[m]);return d}function x(I,m){return function(){I.apply(m,arguments)}}function M(I){return typeof I=="function"}return c.parse=function(I,m){var d=(m=m||{}).dynamicTyping||!1;if(M(d)&&(m.dynamicTypingFunction=d,d={}),m.dynamicTyping=d,m.transform=!!M(m.transform)&&m.transform,!m.worker||!c.WORKERS_SUPPORTED)return d=null,c.NODE_STREAM_INPUT,typeof I=="string"?(I=(f=>f.charCodeAt(0)!==65279?f:f.slice(1))(I),d=new(m.download?l:y)(m)):I.readable===!0&&M(I.read)&&M(I.on)?d=new b(m):(e.File&&I instanceof File||I instanceof Object)&&(d=new g(m)),d.stream(I);(d=(()=>{var f;return!!c.WORKERS_SUPPORTED&&(f=(()=>{var w=e.URL||e.webkitURL||null,_=n.toString();return c.BLOB_URL||(c.BLOB_URL=w.createObjectURL(new Blob(["var global = (function() { if (typeof self !== 'undefined') { return self; } if (typeof window !== 'undefined') { return window; } if (typeof global !== 'undefined') { return global; } return {}; })(); global.IS_PAPA_WORKER=true; ","(",_,")();"],{type:"text/javascript"})))})(),(f=new e.Worker(f)).onmessage=C,f.id=a++,s[f.id]=f)})()).userStep=m.step,d.userChunk=m.chunk,d.userComplete=m.complete,d.userError=m.error,m.step=M(m.step),m.chunk=M(m.chunk),m.complete=M(m.complete),m.error=M(m.error),delete m.worker,d.postMessage({input:I,config:m,workerId:d.id})},c.unparse=function(I,m){var d=!1,f=!0,w=",",_=`\r
`,v='"',T=v+v,R=!1,D=null,H=!1,$=((()=>{if(typeof m=="object"){if(typeof m.delimiter!="string"||c.BAD_DELIMITERS.filter(function(ee){return m.delimiter.indexOf(ee)!==-1}).length||(w=m.delimiter),typeof m.quotes!="boolean"&&typeof m.quotes!="function"&&!Array.isArray(m.quotes)||(d=m.quotes),typeof m.skipEmptyLines!="boolean"&&typeof m.skipEmptyLines!="string"||(R=m.skipEmptyLines),typeof m.newline=="string"&&(_=m.newline),typeof m.quoteChar=="string"&&(v=m.quoteChar),typeof m.header=="boolean"&&(f=m.header),Array.isArray(m.columns)){if(m.columns.length===0)throw new Error("Option columns is empty");D=m.columns}m.escapeChar!==void 0&&(T=m.escapeChar+v),m.escapeFormulae instanceof RegExp?H=m.escapeFormulae:typeof m.escapeFormulae=="boolean"&&m.escapeFormulae&&(H=/^[=+\-@\t\r].*$/)}})(),new RegExp(S(v),"g"));if(typeof I=="string"&&(I=JSON.parse(I)),Array.isArray(I)){if(!I.length||Array.isArray(I[0]))return re(null,I,R);if(typeof I[0]=="object")return re(D||Object.keys(I[0]),I,R)}else if(typeof I=="object")return typeof I.data=="string"&&(I.data=JSON.parse(I.data)),Array.isArray(I.data)&&(I.fields||(I.fields=I.meta&&I.meta.fields||D),I.fields||(I.fields=Array.isArray(I.data[0])?I.fields:typeof I.data[0]=="object"?Object.keys(I.data[0]):[]),Array.isArray(I.data[0])||typeof I.data[0]=="object"||(I.data=[I.data])),re(I.fields||[],I.data||[],R);throw new Error("Unable to serialize unrecognized input");function re(ee,Q,Ee){var ge="",Ce=(typeof ee=="string"&&(ee=JSON.parse(ee)),typeof Q=="string"&&(Q=JSON.parse(Q)),Array.isArray(ee)&&0<ee.length),j=!Array.isArray(Q[0]);if(Ce&&f){for(var L=0;L<ee.length;L++)0<L&&(ge+=w),ge+=K(ee[L],L);0<Q.length&&(ge+=_)}for(var O=0;O<Q.length;O++){var q=(Ce?ee:Q[O]).length,B=!1,J=Ce?Object.keys(Q[O]).length===0:Q[O].length===0;if(Ee&&!Ce&&(B=Ee==="greedy"?Q[O].join("").trim()==="":Q[O].length===1&&Q[O][0].length===0),Ee==="greedy"&&Ce){for(var te=[],X=0;X<q;X++){var oe=j?ee[X]:X;te.push(Q[O][oe])}B=te.join("").trim()===""}if(!B){for(var se=0;se<q;se++){0<se&&!J&&(ge+=w);var ie=Ce&&j?ee[se]:se;ge+=K(Q[O][ie],se)}O<Q.length-1&&(!Ee||0<q&&!J)&&(ge+=_)}}return ge}function K(ee,Q){var Ee,ge;return ee==null?"":ee.constructor===Date?JSON.stringify(ee).slice(1,25):(ge=!1,H&&typeof ee=="string"&&H.test(ee)&&(ee="'"+ee,ge=!0),Ee=ee.toString().replace($,T),(ge=ge||d===!0||typeof d=="function"&&d(ee,Q)||Array.isArray(d)&&d[Q]||((Ce,j)=>{for(var L=0;L<j.length;L++)if(-1<Ce.indexOf(j[L]))return!0;return!1})(Ee,c.BAD_DELIMITERS)||-1<Ee.indexOf(w)||Ee.charAt(0)===" "||Ee.charAt(Ee.length-1)===" ")?v+Ee+v:Ee)}},c.RECORD_SEP="",c.UNIT_SEP="",c.BYTE_ORDER_MARK="\uFEFF",c.BAD_DELIMITERS=["\r",`
`,'"',c.BYTE_ORDER_MARK],c.WORKERS_SUPPORTED=!r&&!!e.Worker,c.NODE_STREAM_INPUT=1,c.LocalChunkSize=10485760,c.RemoteChunkSize=5242880,c.DefaultDelimiter=",",c.Parser=P,c.ParserHandle=A,c.NetworkStreamer=l,c.FileStreamer=g,c.StringStreamer=y,c.ReadableStreamStreamer=b,e.jQuery&&((t=e.jQuery).fn.parse=function(I){var m=I.config||{},d=[];return this.each(function(_){if(!(t(this).prop("tagName").toUpperCase()==="INPUT"&&t(this).attr("type").toLowerCase()==="file"&&e.FileReader)||!this.files||this.files.length===0)return!0;for(var v=0;v<this.files.length;v++)d.push({file:this.files[v],inputElem:this,instanceConfig:t.extend({},m)})}),f(),this;function f(){if(d.length===0)M(I.complete)&&I.complete();else{var _,v,T,R,D=d[0];if(M(I.before)){var H=I.before(D.file,D.inputElem);if(typeof H=="object"){if(H.action==="abort")return _="AbortError",v=D.file,T=D.inputElem,R=H.reason,void(M(I.error)&&I.error({name:_},v,T,R));if(H.action==="skip")return void w();typeof H.config=="object"&&(D.instanceConfig=t.extend(D.instanceConfig,H.config))}else if(H==="skip")return void w()}var $=D.instanceConfig.complete;D.instanceConfig.complete=function(re){M($)&&$(re,D.file,D.inputElem),w()},c.parse(D.file,D.instanceConfig)}}function w(){d.splice(0,1),f()}}),i&&(e.onmessage=function(I){I=I.data,c.WORKER_ID===void 0&&I&&(c.WORKER_ID=I.workerId),typeof I.input=="string"?e.postMessage({workerId:c.WORKER_ID,results:c.parse(I.input,I.config),finished:!0}):(e.File&&I.input instanceof File||I.input instanceof Object)&&(I=c.parse(I.input,I.config))&&e.postMessage({workerId:c.WORKER_ID,results:I,finished:!0})}),(l.prototype=Object.create(u.prototype)).constructor=l,(g.prototype=Object.create(u.prototype)).constructor=g,(y.prototype=Object.create(y.prototype)).constructor=y,(b.prototype=Object.create(u.prototype)).constructor=b,c})});var Xy=Ic((Yy,Qa)=>{"use strict";(function(n){let e=["4\uB144\uC81C \uC7AC\uD559\xB7\uC218\uB8CC","4\uB144\uC81C \uC878\uC5C5(\uC608\uC815)","\uC804\uBB38\uB300 \uC7AC\uD559","\uC804\uBB38\uB300 \uC878\uC5C5(\uC608\uC815)","\uD559\uC810\uC740\uD589\uC81C","\uD574\uC678 \uB300\uD559"],t=["\uC0C1\uB2F4 \uC911","\uB4F1\uB85D \uC608\uC815","\uBCF4\uB958","\uBBF8\uB4F1\uB85D"],r={school:"\uC804\uC801\uB300",major:"\uC804\uC801\uB300 \uD559\uACFC",path:"\uD559\uB825",gpa:"\uD3C9\uC810",toeic:"\uD1A0\uC775",english:"\uC218\uB2A5 \uC601\uC5B4",math:"\uC218\uB2A5 \uC218\uD559",other:"\uAE30\uD0C0 \uBCA0\uC774\uC2A4",started:"\uC218\uAC15 \uC2DC\uC791\uC6D4"},i=R=>String(R??"").normalize("NFKC"),s=R=>String(R??"").normalize("NFC").trim().replace(/\s+/g," "),a=(R,D)=>H=>{let $=s(H);if($.length>R)throw Error(D+"\uC740 "+R+"\uC790\uAE4C\uC9C0 \uC801\uC744 \uC218 \uC788\uC2B5\uB2C8\uB2E4.");if(/(^|\D)0\d{1,2}[\s.)\-]*\d{3,4}[\s.\-]*\d{4}(?!\d)|\d{9}/.test(i($)))throw Error(D+" \uCE78\uC5D0 \uC804\uD654\uBC88\uD638\uAC00 \uC11E\uC5EC \uC788\uC2B5\uB2C8\uB2E4.");return $},c=(R,D)=>H=>{let $=i(H).replace(/[\s,]|점|등급/g,"");if(!$)return"";let re=Number($);if(!Number.isInteger(re)||!R(re))throw Error(D);return re},u=R=>{let D=i(R).trim();if(!D)return"";if(!/^20\d\d-(0[1-9]|1[0-2])$/.test(D))throw Error("\uC218\uAC15 \uC2DC\uC791\uC6D4\uC740 2026-03\uCC98\uB7FC \uC801\uC5B4 \uC8FC\uC138\uC694.");return D},l={school:a(80,"\uC804\uC801\uB300"),major:a(80,"\uC804\uC801\uB300 \uD559\uACFC"),other:a(200,"\uAE30\uD0C0 \uBCA0\uC774\uC2A4"),path:R=>{let D=s(R);if(D&&!e.includes(D))throw Error("\uD559\uB825\uC744 \uBAA9\uB85D\uC5D0\uC11C \uACE8\uB77C \uC8FC\uC138\uC694.");return D},gpa:R=>{let D=i(R).replace(/\s/g,"");if(!D)return"";let[,H,,$]=/^(\d{1,3}(\.\d{1,2})?)(?:\/(4\.5|4\.3|4\.0|4|100))?$/.exec(D)||[];if(!H||Number(H)>Number($||100))throw Error("\uD3C9\uC810\uC740 3.8/4.5\uCC98\uB7FC \uC801\uC5B4 \uC8FC\uC138\uC694.");return D},toeic:c(R=>R>=10&&R<=990&&R%5===0,"\uD1A0\uC775\uC740 10~990\uC810, 5\uC810 \uB2E8\uC704\uB85C \uC801\uC5B4 \uC8FC\uC138\uC694."),english:c(R=>R>=1&&R<=9,"\uC218\uB2A5 \uB4F1\uAE09\uC740 1~9\uB85C \uC801\uC5B4 \uC8FC\uC138\uC694."),math:c(R=>R>=1&&R<=9,"\uC218\uB2A5 \uB4F1\uAE09\uC740 1~9\uB85C \uC801\uC5B4 \uC8FC\uC138\uC694."),started:u},g=R=>Object.fromEntries(Object.keys(l).filter(D=>R?.[D]!==void 0).map(D=>[D,l[D](R[D])]));function y(R,D,H){let $=R?.base||{};return Object.entries(g(D)).filter(([re,K])=>($[re]??"")!==K&&(!H||K!==""&&($[re]??"")===""))}function b(R,D,H){let $=y(R,D,H),re={...R.base};for(let[K,ee]of $)ee===""?delete re[K]:re[K]=ee;return Object.keys(re).length?R.base=re:delete R.base,$.map(([K])=>r[K])}function A(R){let D=i(R).trim();if(/^\d\d\.1$/.test(D))return null;if(/^\d{5}(\.\d+)?$/.test(D))return new Date(Math.round((Number(D)-25569)*864e5)).toISOString().slice(0,7);let H=/(?:^|\D)(\d{4}|\d{2})\s*[.\-\/년]\s*(\d{1,2})(?!\d)/.exec(D);return!H||+H[2]<1||+H[2]>12?null:(H[1].length===2?"20"+H[1]:H[1])+"-"+H[2].padStart(2,"0")}function S(R){let D={},H=[],$=(K,ee)=>{try{let Q=l[K](ee);Q!==""&&(D[K]=Q)}catch{H.push(r[K])}},re=K=>/^(없음|무|x|-|0|미확인|모름|해당\s*없음)?$/i.test(i(K).trim());for(let[K,ee]of Object.entries(R||{}))if(!re(ee))if(K==="started"){let Q=A(ee);Q?$("started",Q):H.push(r.started)}else if(K==="csat"){let Q=i(ee),Ee=/영(?:어)?\s*[:\-]?\s*([1-9])(?!\d)/.exec(Q),ge=/수(?:학)?\s*[:\-]?\s*([1-9])(?!\d)/.exec(Q);Ee&&$("english",Ee[1]),ge&&$("math",ge[1]),!Ee&&!ge&&$("other",[R.other&&!re(R.other)?s(R.other):"","\uC218\uB2A5 "+s(ee)].filter(Boolean).join(" \xB7 "))}else if(K==="path"){let Q=s(ee),Ee=e.find(ge=>ge===Q)||(/학점\s*은행|학은제/.test(Q)?"\uD559\uC810\uC740\uD589\uC81C":/전문|2년제|3년제/.test(Q)?/졸/.test(Q)?"\uC804\uBB38\uB300 \uC878\uC5C5(\uC608\uC815)":"\uC804\uBB38\uB300 \uC7AC\uD559":/해외|외국/.test(Q)?"\uD574\uC678 \uB300\uD559":/4년|대졸|학사|대학/.test(Q)?/졸|학사/.test(Q)?"4\uB144\uC81C \uC878\uC5C5(\uC608\uC815)":"4\uB144\uC81C \uC7AC\uD559\xB7\uC218\uB8CC":"");Ee?$("path",Ee):H.push(r.path)}else l[K]&&!(K==="other"&&D.other)&&$(K,ee);return{info:D,bad:H}}let P=R=>[R?.english&&"\uC601\uC5B4 "+R.english,R?.math&&"\uC218\uD559 "+R.math].filter(Boolean).join(" \xB7 "),C=R=>R?[[R.school,R.major].filter(Boolean).join(" "),R.path,R.gpa&&"\uD3C9\uC810 "+R.gpa,R.toeic&&"\uD1A0\uC775 "+R.toeic,P(R)&&"\uC218\uB2A5 "+P(R),R.other].filter(Boolean).join(" \xB7 "):"",F=R=>R.status==="\uC0C1\uB2F4"?R.lead?.state||"\uC0C1\uB2F4 \uC911":"",k=R=>R.status==="\uC0C1\uB2F4"&&F(R)!=="\uBBF8\uB4F1\uB85D",V=(R,D)=>(R.lead?.next||"9999").localeCompare(D.lead?.next||"9999")||(D.created||"").localeCompare(R.created||"")||R.name.localeCompare(D.name,"ko"),x=(R,D)=>R.filter(H=>H.lead?.next&&H.lead.next<=D&&H.lead.state!=="\uBBF8\uB4F1\uB85D").sort(V),M=(R,D)=>{let H=new Date(Date.parse(D+"T00:00:00Z")-5184e6).toISOString().slice(0,10);return R.filter($=>["\uC0C1\uB2F4 \uC911","\uB4F1\uB85D \uC608\uC815"].includes(F($))&&!$.lead?.next&&($.created||"").slice(0,10)>=H).sort(V)},I=["\uBD84\uC6D0","\uD569\uACA9\uC5F0\uB3C4","\uC774\uB984","\uD3F0_\uB124\uC790\uB9AC","\uD1A0\uC775","\uC218\uB2A5","\uAE30\uD0C0","\uC218\uAC15\uAC1C\uC6D4","\uC2DC\uC791\uC6D4","\uC804\uC801\uB300","\uD559\uACFC","\uD569\uACA9\uC21C\uBC88","\uD569\uACA9\uB300\uD559","\uD569\uACA9\uD559\uACFC","\uD569\uACA9\uB300\uD559_\uC6D0\uBB38","\uCD9C\uCC98"],m=R=>R.base?.started||((R.events||[]).some(D=>D.category==="\uC2E0\uADDC\uC0C1\uB2F4")?(R.events.filter(D=>D.category==="\uC218\uAC15\uBC18").at(-1)?.day||"").slice(0,7):"");function d(R,D,H){let $=m(R),re=[D+"-01",H.slice(0,7),R.status==="\uB4F1\uB85D"?"":(R.leave?.date||"").slice(0,7)].filter(Boolean).sort()[0];if(!$)return"";let K=(+re.slice(0,4)-+$.slice(0,4))*12+ +re.slice(5)-+$.slice(5)+1;return K>=1&&K<=36?K:""}function f(R,D=""){let H=s(R),$=/^(.*?대(?:학교)?)\s*\(([^)]+)\)$/.exec(H)||/^(.*?대(?:학교)?)\s(\S+)$/.exec(H),re=s(D)||$?.[2]||"";return($?.[1]||H).replace(/^학은제.*$/,"\uD559\uC810\uC740\uD589\uC81C").replace(/^(서울)?시립대$/,"\uC11C\uC6B8\uC2DC\uB9BD\uB300").replace(/^외대$/,"\uD55C\uAD6D\uC678\uB300").replace(/외대$/,"\uC678\uAD6D\uC5B4\uB300").replace(/과기대$/,"\uACFC\uD559\uAE30\uC220\uB300").replace(/여대$/,"\uC5EC\uC790\uB300").replace(/대$/,"\uB300\uD559\uAD50")+(re?"("+re.replace(/\s*캠퍼스$/,"")+"\uCEA0\uD37C\uC2A4)":"")}function w(R,D,H){let $=[];for(let re of[...R].sort((K,ee)=>K.branch.localeCompare(ee.branch,"ko")||K.name.localeCompare(ee.name,"ko")||K.id.localeCompare(ee.id))){let K=re.base||{};(re.applications||[]).filter(Q=>Q.year===D&&["\uD569\uACA9","\uCD94\uAC00\uD569\uACA9"].includes(Q.state)).reverse().map(Q=>[f(Q.school,Q.campus),Q.department||"\uBBF8\uD655\uC778",Q.school+(Q.campus?" "+Q.campus:"")]).filter((Q,Ee,ge)=>ge.findIndex(Ce=>Ce[0]===Q[0]&&Ce[1]===Q[1])===Ee).forEach(([Q,Ee,ge],Ce)=>$.push([re.branch,D,re.name,re.tail||"",K.toeic||"",P(K),K.other||"\uBBF8\uD655\uC778",d(re,D,H),m(re)?+m(re).slice(5):"",K.school?f(K.school):K.path==="\uD559\uC810\uC740\uD589\uC81C"?K.path:"\uBBF8\uD655\uC778",K.major||"\uBBF8\uD655\uC778",Ce+1,Q,Ee,ge,"\uD559\uC0AC\uC6B4\uC601\uC2E4 "+H]))}return[I,...$]}let _=R=>'"'+String(R??"").replace(/^(\s*[=+@-])/,"'$1").replaceAll('"','""')+'"',T={PATHS:e,STATES:t,LABEL:r,clean:g,changes:y,apply:b,read:S,csat:P,summary:C,stateOf:F,open:k,byNext:V,due:x,undated:M,startOf:m,monthsOf:d,official:f,results:w,csv:R=>"\uFEFF"+R.map(D=>D.map(_).join(",")).join(`\r
`)};typeof Qa=="object"&&Qa.exports?Qa.exports=T:n.ConsultPlan=T})(typeof globalThis=="object"?globalThis:Yy)});/**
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
 */var Ef=()=>{};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var Af=function(n){let e=[],t=0;for(let r=0;r<n.length;r++){let i=n.charCodeAt(r);i<128?e[t++]=i:i<2048?(e[t++]=i>>6|192,e[t++]=i&63|128):(i&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(i=65536+((i&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=i>>18|240,e[t++]=i>>12&63|128,e[t++]=i>>6&63|128,e[t++]=i&63|128):(e[t++]=i>>12|224,e[t++]=i>>6&63|128,e[t++]=i&63|128)}return e},rw=function(n){let e=[],t=0,r=0;for(;t<n.length;){let i=n[t++];if(i<128)e[r++]=String.fromCharCode(i);else if(i>191&&i<224){let s=n[t++];e[r++]=String.fromCharCode((i&31)<<6|s&63)}else if(i>239&&i<365){let s=n[t++],a=n[t++],c=n[t++],u=((i&7)<<18|(s&63)<<12|(a&63)<<6|c&63)-65536;e[r++]=String.fromCharCode(55296+(u>>10)),e[r++]=String.fromCharCode(56320+(u&1023))}else{let s=n[t++],a=n[t++];e[r++]=String.fromCharCode((i&15)<<12|(s&63)<<6|a&63)}}return e.join("")},Sf={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<n.length;i+=3){let s=n[i],a=i+1<n.length,c=a?n[i+1]:0,u=i+2<n.length,l=u?n[i+2]:0,g=s>>2,y=(s&3)<<4|c>>4,b=(c&15)<<2|l>>6,A=l&63;u||(A=64,a||(b=64)),r.push(t[g],t[y],t[b],t[A])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(Af(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):rw(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<n.length;){let s=t[n.charAt(i++)],c=i<n.length?t[n.charAt(i)]:0;++i;let l=i<n.length?t[n.charAt(i)]:64;++i;let y=i<n.length?t[n.charAt(i)]:64;if(++i,s==null||c==null||l==null||y==null)throw new Tc;let b=s<<2|c>>4;if(r.push(b),l!==64){let A=c<<4&240|l>>2;if(r.push(A),y!==64){let S=l<<6&192|y;r.push(S)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}},Tc=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},iw=function(n){let e=Af(n);return Sf.encodeByteArray(e,!0)},Fi=function(n){return iw(n).replace(/\./g,"")},no=function(n){try{return Sf.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */function Rf(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */var sw=()=>Rf().__FIREBASE_DEFAULTS__,ow=()=>{if(typeof process>"u"||typeof process.env>"u")return;let n=process.env.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},aw=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=n&&no(n[1]);return e&&JSON.parse(e)},ro=()=>{try{return Ef()||sw()||ow()||aw()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},Pf=n=>ro()?.emulatorHosts?.[n],kf=n=>{let e=Pf(n);if(!e)return;let t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);let r=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),r]:[e.substring(0,t),r]},Ac=()=>ro()?.config,Cf=n=>ro()?.[`_${n}`];/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var to=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,r))}}};/**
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
 */function Jn(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Sc(n){return(await fetch(n,{credentials:"include"})).ok}/**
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
 */function Nf(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},r=e||"demo-project",i=n.iat||0,s=n.sub||n.user_id;if(!s)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let a={iss:`https://securetoken.google.com/${r}`,aud:r,iat:i,exp:i+3600,auth_time:i,sub:s,user_id:s,firebase:{sign_in_provider:"custom",identities:{}},...n};return[Fi(JSON.stringify(t)),Fi(JSON.stringify(a)),""].join(".")}var Li={};function cw(){let n={prod:[],emulator:[]};for(let e of Object.keys(Li))Li[e]?n.emulator.push(e):n.prod.push(e);return n}function uw(n){let e=document.getElementById(n),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",n),t=!0),{created:t,element:e}}var Tf=!1;function Rc(n,e){if(typeof window>"u"||typeof document>"u"||!Jn(window.location.host)||Li[n]===e||Li[n]||Tf)return;Li[n]=e;function t(b){return`__firebase__banner__${b}`}let r="__firebase__banner",s=cw().prod.length>0;function a(){let b=document.getElementById(r);b&&b.remove()}function c(b){b.style.display="flex",b.style.background="#7faaf0",b.style.position="fixed",b.style.bottom="5px",b.style.left="5px",b.style.padding=".5em",b.style.borderRadius="5px",b.style.alignItems="center"}function u(b,A){b.setAttribute("width","24"),b.setAttribute("id",A),b.setAttribute("height","24"),b.setAttribute("viewBox","0 0 24 24"),b.setAttribute("fill","none"),b.style.marginLeft="-6px"}function l(){let b=document.createElement("span");return b.style.cursor="pointer",b.style.marginLeft="16px",b.style.fontSize="24px",b.innerHTML=" &times;",b.onclick=()=>{Tf=!0,a()},b}function g(b,A){b.setAttribute("id",A),b.innerText="Learn more",b.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",b.setAttribute("target","__blank"),b.style.paddingLeft="5px",b.style.textDecoration="underline"}function y(){let b=uw(r),A=t("text"),S=document.getElementById(A)||document.createElement("span"),P=t("learnmore"),C=document.getElementById(P)||document.createElement("a"),F=t("preprendIcon"),k=document.getElementById(F)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(b.created){let V=b.element;c(V),g(C,P);let x=l();u(k,F),V.append(k,S,C,x),document.body.appendChild(V)}s?(S.innerText="Preview backend disconnected.",k.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(k.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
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
 */function rt(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Df(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(rt())}function lw(){let n=ro()?.forceEnvironment;if(n==="node")return!0;if(n==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function xf(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Of(){let n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function Vf(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Mf(){let n=rt();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function Lf(){return!lw()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function Pc(){try{return typeof indexedDB=="object"}catch{return!1}}function Ff(){return new Promise((n,e)=>{try{let t=!0,r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),t||self.indexedDB.deleteDatabase(r),n(!0)},i.onupgradeneeded=()=>{t=!1},i.onerror=()=>{e(i.error?.message||"")}}catch(t){e(t)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var hw="FirebaseError",pt=class n extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=hw,Object.setPrototypeOf(this,n.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Jt.prototype.create)}},Jt=class{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){let r=t[0]||{},i=`${this.service}/${e}`,s=this.errors[e],a=s?dw(s,r):"Error",c=`${this.serviceName}: ${a} (${i}).`;return new pt(i,c,r)}};function dw(n,e){return n.replace(fw,(t,r)=>{let i=e[r];return i!=null?String(i):`<${r}?>`})}var fw=/\{\$([^}]+)}/g;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */function Yt(n,e){if(n===e)return!0;let t=Object.keys(n),r=Object.keys(e);for(let i of t){if(!r.includes(i))return!1;let s=n[i],a=e[i];if(bf(s)&&bf(a)){if(!Yt(s,a))return!1}else if(s!==a)return!1}for(let i of r)if(!t.includes(i))return!1;return!0}function bf(n){return n!==null&&typeof n=="object"}/**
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
 */function io(n){let e=[];for(let[t,r]of Object.entries(n))Array.isArray(r)?r.forEach(i=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function Cr(n){let e={};return n.replace(/^\?/,"").split("&").forEach(r=>{if(r){let[i,s]=r.split("=");e[decodeURIComponent(i)]=decodeURIComponent(s)}}),e}function Nr(n){let e=n.indexOf("?");if(!e)return"";let t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Uf(n,e){let t=new bc(n,e);return t.subscribe.bind(t)}var bc=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,r){let i;if(e===void 0&&t===void 0&&r===void 0)throw new Error("Missing Observer.");pw(e,["next","error","complete"])?i=e:i={next:e,error:t,complete:r},i.next===void 0&&(i.next=Ec),i.error===void 0&&(i.error=Ec),i.complete===void 0&&(i.complete=Ec);let s=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),s}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function pw(n,e){if(typeof n!="object"||n===null)return!1;for(let t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function Ec(){}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var C0=14400*1e3;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var kc=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let r=new to;if(this.instancesDeferred.set(t,r),this.isInitialized(t)||this.shouldAutoInitialize())try{let i=this.getOrInitializeService({instanceIdentifier:t});i&&r.resolve(i)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){let t=this.normalizeInstanceIdentifier(e?.identifier),r=e?.optional??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(i){if(r)return null;throw i}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(gw(e))try{this.getOrInitializeService({instanceIdentifier:Yn})}catch{}for(let[t,r]of this.instancesDeferred.entries()){let i=this.normalizeInstanceIdentifier(t);try{let s=this.getOrInitializeService({instanceIdentifier:i});r.resolve(s)}catch{}}}}clearInstance(e=Yn){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Yn){return this.instances.has(e)}getOptions(e=Yn){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let i=this.getOrInitializeService({instanceIdentifier:r,options:t});for(let[s,a]of this.instancesDeferred.entries()){let c=this.normalizeInstanceIdentifier(s);r===c&&a.resolve(i)}return i}onInit(e,t){let r=this.normalizeInstanceIdentifier(t),i=this.onInitCallbacks.get(r)??new Set;i.add(e),this.onInitCallbacks.set(r,i);let s=this.instances.get(r);return s&&e(s,r),()=>{i.delete(e)}}invokeOnInitCallbacks(e,t){let r=this.onInitCallbacks.get(t);if(r)for(let i of r)try{i(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:mw(e),options:t}),this.instances.set(e,r),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=Yn){return this.component?this.component.multipleInstances?e:Yn:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function mw(n){return n===Yn?void 0:n}function gw(n){return n.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var so=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new kc(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var yw=[],we;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(we||(we={}));var _w={debug:we.DEBUG,verbose:we.VERBOSE,info:we.INFO,warn:we.WARN,error:we.ERROR,silent:we.SILENT},ww=we.INFO,Iw={[we.DEBUG]:"log",[we.VERBOSE]:"log",[we.INFO]:"info",[we.WARN]:"warn",[we.ERROR]:"error"},vw=(n,e,...t)=>{if(e<n.logLevel)return;let r=new Date().toISOString(),i=Iw[e];if(i)console[i](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},En=class{constructor(e){this.name=e,this._logLevel=ww,this._logHandler=vw,this._userLogHandler=null,yw.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in we))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?_w[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,we.DEBUG,...e),this._logHandler(this,we.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,we.VERBOSE,...e),this._logHandler(this,we.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,we.INFO,...e),this._logHandler(this,we.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,we.WARN,...e),this._logHandler(this,we.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,we.ERROR,...e),this._logHandler(this,we.ERROR,...e)}};var Ew=(n,e)=>e.some(t=>n instanceof t),Bf,qf;function Tw(){return Bf||(Bf=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function bw(){return qf||(qf=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var jf=new WeakMap,Nc=new WeakMap,zf=new WeakMap,Cc=new WeakMap,xc=new WeakMap;function Aw(n){let e=new Promise((t,r)=>{let i=()=>{n.removeEventListener("success",s),n.removeEventListener("error",a)},s=()=>{t(qt(n.result)),i()},a=()=>{r(n.error),i()};n.addEventListener("success",s),n.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&jf.set(t,n)}).catch(()=>{}),xc.set(e,n),e}function Sw(n){if(Nc.has(n))return;let e=new Promise((t,r)=>{let i=()=>{n.removeEventListener("complete",s),n.removeEventListener("error",a),n.removeEventListener("abort",a)},s=()=>{t(),i()},a=()=>{r(n.error||new DOMException("AbortError","AbortError")),i()};n.addEventListener("complete",s),n.addEventListener("error",a),n.addEventListener("abort",a)});Nc.set(n,e)}var Dc={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return Nc.get(n);if(e==="objectStoreNames")return n.objectStoreNames||zf.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return qt(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function $f(n){Dc=n(Dc)}function Rw(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let r=n.call(oo(this),e,...t);return zf.set(r,e.sort?e.sort():[e]),qt(r)}:bw().includes(n)?function(...e){return n.apply(oo(this),e),qt(jf.get(this))}:function(...e){return qt(n.apply(oo(this),e))}}function Pw(n){return typeof n=="function"?Rw(n):(n instanceof IDBTransaction&&Sw(n),Ew(n,Tw())?new Proxy(n,Dc):n)}function qt(n){if(n instanceof IDBRequest)return Aw(n);if(Cc.has(n))return Cc.get(n);let e=Pw(n);return e!==n&&(Cc.set(n,e),xc.set(e,n)),e}var oo=n=>xc.get(n);function Kf(n,e,{blocked:t,upgrade:r,blocking:i,terminated:s}={}){let a=indexedDB.open(n,e),c=qt(a);return r&&a.addEventListener("upgradeneeded",u=>{r(qt(a.result),u.oldVersion,u.newVersion,qt(a.transaction),u)}),t&&a.addEventListener("blocked",u=>t(u.oldVersion,u.newVersion,u)),c.then(u=>{s&&u.addEventListener("close",()=>s()),i&&u.addEventListener("versionchange",l=>i(l.oldVersion,l.newVersion,l))}).catch(()=>{}),c}var kw=["get","getKey","getAll","getAllKeys","count"],Cw=["put","add","delete","clear"],Oc=new Map;function Gf(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(Oc.get(e))return Oc.get(e);let t=e.replace(/FromIndex$/,""),r=e!==t,i=Cw.includes(t);if(!(t in(r?IDBIndex:IDBObjectStore).prototype)||!(i||kw.includes(t)))return;let s=async function(a,...c){let u=this.transaction(a,i?"readwrite":"readonly"),l=u.store;return r&&(l=l.index(c.shift())),(await Promise.all([l[t](...c),i&&u.done]))[0]};return Oc.set(e,s),s}$f(n=>({...n,get:(e,t,r)=>Gf(e,t)||n.get(e,t,r),has:(e,t)=>!!Gf(e,t)||n.has(e,t)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Mc=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(Nw(t)){let r=t.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(t=>t).join(" ")}};function Nw(n){return n.getComponent()?.type==="VERSION"}var Lc="@firebase/app",Wf="0.14.6";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xt=new En("@firebase/app"),Dw="@firebase/app-compat",xw="@firebase/analytics-compat",Ow="@firebase/analytics",Vw="@firebase/app-check-compat",Mw="@firebase/app-check",Lw="@firebase/auth",Fw="@firebase/auth-compat",Uw="@firebase/database",Bw="@firebase/data-connect",qw="@firebase/database-compat",jw="@firebase/functions",zw="@firebase/functions-compat",$w="@firebase/installations",Gw="@firebase/installations-compat",Kw="@firebase/messaging",Ww="@firebase/messaging-compat",Hw="@firebase/performance",Qw="@firebase/performance-compat",Jw="@firebase/remote-config",Yw="@firebase/remote-config-compat",Xw="@firebase/storage",Zw="@firebase/storage-compat",eI="@firebase/firestore",tI="@firebase/ai",nI="@firebase/firestore-compat",rI="firebase",iI="12.6.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fc="[DEFAULT]",sI={[Lc]:"fire-core",[Dw]:"fire-core-compat",[Ow]:"fire-analytics",[xw]:"fire-analytics-compat",[Mw]:"fire-app-check",[Vw]:"fire-app-check-compat",[Lw]:"fire-auth",[Fw]:"fire-auth-compat",[Uw]:"fire-rtdb",[Bw]:"fire-data-connect",[qw]:"fire-rtdb-compat",[jw]:"fire-fn",[zw]:"fire-fn-compat",[$w]:"fire-iid",[Gw]:"fire-iid-compat",[Kw]:"fire-fcm",[Ww]:"fire-fcm-compat",[Hw]:"fire-perf",[Qw]:"fire-perf-compat",[Jw]:"fire-rc",[Yw]:"fire-rc-compat",[Xw]:"fire-gcs",[Zw]:"fire-gcs-compat",[eI]:"fire-fst",[nI]:"fire-fst-compat",[tI]:"fire-vertex","fire-js":"fire-js",[rI]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ao=new Map,oI=new Map,Uc=new Map;function Hf(n,e){try{n.container.addComponent(e)}catch(t){Xt.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function bn(n){let e=n.name;if(Uc.has(e))return Xt.debug(`There were multiple attempts to register component ${e}.`),!1;Uc.set(e,n);for(let t of ao.values())Hf(t,n);for(let t of oI.values())Hf(t,n);return!0}function co(n,e){let t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function St(n){return n==null?!1:n.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var aI={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Tn=new Jt("app","Firebase",aI);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Bc=class{constructor(e,t,r){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new At("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Tn.create("app-deleted",{appName:this._name})}};/**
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
 */var Dr=iI;function zc(n,e={}){let t=n;typeof e!="object"&&(e={name:e});let r={name:Fc,automaticDataCollectionEnabled:!0,...e},i=r.name;if(typeof i!="string"||!i)throw Tn.create("bad-app-name",{appName:String(i)});if(t||(t=Ac()),!t)throw Tn.create("no-options");let s=ao.get(i);if(s){if(Yt(t,s.options)&&Yt(r,s.config))return s;throw Tn.create("duplicate-app",{appName:i})}let a=new so(i);for(let u of Uc.values())a.addComponent(u);let c=new Bc(t,r,a);return ao.set(i,c),c}function $c(n=Fc){let e=ao.get(n);if(!e&&n===Fc&&Ac())return zc();if(!e)throw Tn.create("no-app",{appName:n});return e}function Ot(n,e,t){let r=sI[n]??n;t&&(r+=`-${t}`);let i=r.match(/\s|\//),s=e.match(/\s|\//);if(i||s){let a=[`Unable to register library "${r}" with version "${e}":`];i&&a.push(`library name "${r}" contains illegal characters (whitespace or "/")`),i&&s&&a.push("and"),s&&a.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Xt.warn(a.join(" "));return}bn(new At(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}/**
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
 */var cI="firebase-heartbeat-database",uI=1,Ui="firebase-heartbeat-store",Vc=null;function Xf(){return Vc||(Vc=Kf(cI,uI,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(Ui)}catch(t){console.warn(t)}}}}).catch(n=>{throw Tn.create("idb-open",{originalErrorMessage:n.message})})),Vc}async function lI(n){try{let t=(await Xf()).transaction(Ui),r=await t.objectStore(Ui).get(Zf(n));return await t.done,r}catch(e){if(e instanceof pt)Xt.warn(e.message);else{let t=Tn.create("idb-get",{originalErrorMessage:e?.message});Xt.warn(t.message)}}}async function Qf(n,e){try{let r=(await Xf()).transaction(Ui,"readwrite");await r.objectStore(Ui).put(e,Zf(n)),await r.done}catch(t){if(t instanceof pt)Xt.warn(t.message);else{let r=Tn.create("idb-set",{originalErrorMessage:t?.message});Xt.warn(r.message)}}}function Zf(n){return`${n.name}!${n.options.appId}`}/**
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
 */var hI=1024,dI=30,qc=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new jc(t),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){try{let t=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),r=Jf();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===r||this._heartbeatsCache.heartbeats.some(i=>i.date===r))return;if(this._heartbeatsCache.heartbeats.push({date:r,agent:t}),this._heartbeatsCache.heartbeats.length>dI){let i=pI(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(i,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){Xt.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";let e=Jf(),{heartbeatsToSend:t,unsentEntries:r}=fI(this._heartbeatsCache.heartbeats),i=Fi(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,r.length>0?(this._heartbeatsCache.heartbeats=r,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(e){return Xt.warn(e),""}}};function Jf(){return new Date().toISOString().substring(0,10)}function fI(n,e=hI){let t=[],r=n.slice();for(let i of n){let s=t.find(a=>a.agent===i.agent);if(s){if(s.dates.push(i.date),Yf(t)>e){s.dates.pop();break}}else if(t.push({agent:i.agent,dates:[i.date]}),Yf(t)>e){t.pop();break}r=r.slice(1)}return{heartbeatsToSend:t,unsentEntries:r}}var jc=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Pc()?Ff().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await lI(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){let r=await this.read();return Qf(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){let r=await this.read();return Qf(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}};function Yf(n){return Fi(JSON.stringify({version:2,heartbeats:n})).length}function pI(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let r=1;r<n.length;r++)n[r].date<t&&(t=n[r].date,e=r);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function mI(n){bn(new At("platform-logger",e=>new Mc(e),"PRIVATE")),bn(new At("heartbeat",e=>new qc(e),"PRIVATE")),Ot(Lc,Wf,n),Ot(Lc,Wf,"esm2020"),Ot("fire-js","")}mI("");var gI="firebase",yI="12.6.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Ot(gI,yI,"app");var uo;async function _I(n){if(uo)return uo;let e=await fetch(new URL("../daily/index.html",location.href),{referrerPolicy:"no-referrer"}),t=(await e.text()).match(/<script id="word-data"[^>]*>([^<]+)<\/script>/)?.[1];if(!e.ok||!t)throw Error("\uB370\uC77C\uB9AC \uAD50\uC7AC\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694.");return uo=await Gc(t,n),uo}async function Gc(n,e){let t=a=>Uint8Array.from(atob(a),c=>c.charCodeAt(0)),r=await crypto.subtle.importKey("raw",t(e.replace(/-/g,"+").replace(/_/g,"/")),"AES-GCM",!1,["decrypt"]),i=t(n),s=await crypto.subtle.decrypt({name:"AES-GCM",iv:i.slice(0,12)},r,i.slice(12));return JSON.parse(new TextDecoder().decode(s))}function wI(n,e,t){let r=e?.classes[0].subjects.find(l=>l.bookName===n.book&&l.unit===(n.baseUnit||n.unit)),i=e?.editions?.find(l=>l.name===n.book&&(l.editionId||l.updatedAt||l.fileName)===r?.edition),s=t[r?.bookKey||n.book],a=i?.db||(!r||s?.source===r.edition)&&s?.db,c={words:n.words,count:n.words.length};if(!a)return c;let u=[];for(let[l,g]of n.ranges||[[n.start,n.end]]){if(!Number.isInteger(l)||!Number.isInteger(g)||l<1||g<l||g-l>1e3)return c;for(let y=l;y<=g;y++){if(!Array.isArray(a[y]))return c;u.push(...a[y])}}return n.words.every(([l,g])=>u.some(y=>y[0]===l&&y[1]===g))?{...c,words:u}:c}async function Kc(n,e,t){if(!n.length)return[];let r=await _I(t);return n.map(i=>wI(i,e,r))}function Bi(n){let e=Array.from(n);for(let t=e.length-1;t>0;t--){let r=Math.floor(Math.random()*(t+1));[e[t],e[r]]=[e[r],e[t]]}return e}var qi=n=>n.trim().toLowerCase();function ep(n){let e=new Map;for(let{words:t}of n)for(let[r,i]of t){let s=qi(r);e.has(s)||e.set(s,new Set),e.get(s).add(i)}return e}function xr(n,e=[]){let t=ep(n),r=[];for(let{words:s,count:a}of n){let c=new Set(s.map(y=>y[1])),u=new Map(Bi(s).map(y=>[qi(y[0]),y])),l=Bi(u.values()),g=l.slice(0,a);if(l.length>a&&g.every(([y])=>e.some(b=>b.word===y))){let y=l.slice(a).find(([b])=>!e.some(A=>A.word===b));y&&(g[0]=y)}for(let[y,b]of g){let A=Bi(c).filter(S=>!t.get(qi(y)).has(S));if(!A.length)throw Error("\uAC1D\uAD00\uC2DD \uBCF4\uAE30\uB97C \uB9CC\uB4E4 \uC218 \uC788\uB3C4\uB85D \uB2E4\uB978 \uB73B\uC774 \uC788\uB294 \uBC94\uC704\uB97C \uC120\uD0DD\uD558\uC138\uC694.");r.push({word:y,choices:Bi([b,...A.slice(0,3)])})}}let i=Bi(r);return i.length>1&&i.every((s,a)=>s.word===e[a]?.word)&&i.push(i.shift()),i}function tp(n,e,{groups:t,key:r}={}){let i=t&&ep(t),s=[];return n.forEach((a,c)=>{let u=Number.isInteger(e[c])?a.choices[e[c]]??null:null,l=i?a.choices.find(y=>i.get(qi(a.word))?.has(y))??null:a.choices[r?.[c]]??null;(i?u!==null&&!!i.get(qi(a.word))?.has(u):Number.isInteger(e[c])&&e[c]===r?.[c])||s.push({word:a.word,chosen:u,answer:l})}),s}/**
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
 */function gp(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var yp=gp,_p=new Jt("auth","Firebase",gp());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var po=new En("@firebase/auth");function II(n,...e){po.logLevel<=we.WARN&&po.warn(`Auth (${Dr}): ${n}`,...e)}function ho(n,...e){po.logLevel<=we.ERROR&&po.error(`Auth (${Dr}): ${n}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Zt(n,...e){throw yu(n,...e)}function Or(n,...e){return yu(n,...e)}function wp(n,e,t){let r={...yp(),[e]:t};return new Jt("auth","Firebase",r).create(e,{appName:n.name})}function Zn(n){return wp(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function yu(n,...e){if(typeof n!="string"){let t=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=n.name),n._errorFactory.create(t,...r)}return _p.create(n,...e)}function ue(n,e,...t){if(!n)throw yu(e,...t)}function jt(n){let e="INTERNAL ASSERTION FAILED: "+n;throw ho(e),new Error(e)}function er(n,e){n||jt(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function vI(){return np()==="http:"||np()==="https:"}function np(){return typeof self<"u"&&self.location?.protocol||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function EI(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(vI()||Of()||"connection"in navigator)?navigator.onLine:!0}function TI(){if(typeof navigator>"u")return null;let n=navigator;return n.languages&&n.languages[0]||n.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var tr=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,er(t>e,"Short delay should be less than long delay!"),this.isMobile=Df()||Vf()}get(){return EI()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bI(n,e){er(n.emulator,"Emulator should always be set here");let{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mo=class{static initialize(e,t,r){this.fetchImpl=e,t&&(this.headersImpl=t),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;jt("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;jt("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;jt("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var AI={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var SI=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],RI=new tr(3e4,6e4);function Xe(n,e){return n.tenantId&&!e.tenantId?{...e,tenantId:n.tenantId}:e}async function ct(n,e,t,r,i={}){return Ip(n,i,async()=>{let s={},a={};r&&(e==="GET"?a=r:s={body:JSON.stringify(r)});let c=io({key:n.config.apiKey,...a}).slice(1),u=await n._getAdditionalHeaders();u["Content-Type"]="application/json",n.languageCode&&(u["X-Firebase-Locale"]=n.languageCode);let l={method:e,headers:u,...s};return xf()||(l.referrerPolicy="no-referrer"),n.emulatorConfig&&Jn(n.emulatorConfig.host)&&(l.credentials="include"),mo.fetch()(await vp(n,n.config.apiHost,t,c),l)})}async function Ip(n,e,t){n._canInitEmulator=!1;let r={...AI,...e};try{let i=new Xc(n),s=await Promise.race([t(),i.promise]);i.clearNetworkTimeout();let a=await s.json();if("needConfirmation"in a)throw zi(n,"account-exists-with-different-credential",a);if(s.ok&&!("errorMessage"in a))return a;{let c=s.ok?a.errorMessage:a.error.message,[u,l]=c.split(" : ");if(u==="FEDERATED_USER_ID_ALREADY_LINKED")throw zi(n,"credential-already-in-use",a);if(u==="EMAIL_EXISTS")throw zi(n,"email-already-in-use",a);if(u==="USER_DISABLED")throw zi(n,"user-disabled",a);let g=r[u]||u.toLowerCase().replace(/[_\s]+/g,"-");if(l)throw wp(n,g,l);Zt(n,g)}}catch(i){if(i instanceof pt)throw i;Zt(n,"network-request-failed",{message:String(i)})}}async function or(n,e,t,r,i={}){let s=await ct(n,e,t,r,i);return"mfaPendingCredential"in s&&Zt(n,"multi-factor-auth-required",{_serverResponse:s}),s}async function vp(n,e,t,r){let i=`${e}${t}?${r}`,s=n,a=s.config.emulator?bI(n.config,i):`${n.config.apiScheme}://${i}`;return SI.includes(t)&&(await s._persistenceManagerAvailable,s._getPersistenceType()==="COOKIE")?s._getPersistence()._getFinalTarget(a).toString():a}function PI(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var Xc=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,r)=>{this.timer=setTimeout(()=>r(Or(this.auth,"network-request-failed")),RI.get())})}};function zi(n,e,t){let r={appName:n.name};t.email&&(r.email=t.email),t.phoneNumber&&(r.phoneNumber=t.phoneNumber);let i=Or(n,e,r);return i.customData._tokenResponse=t,i}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function rp(n){return n!==void 0&&n.enterprise!==void 0}var go=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return PI(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ep(n,e){return ct(n,"GET","/v2/recaptchaConfig",Xe(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function kI(n,e){return ct(n,"POST","/v1/accounts:delete",e)}async function yo(n,e){return ct(n,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function $i(n){if(n)try{let e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Tp(n,e=!1){let t=ze(n),r=await t.getIdToken(e),i=_u(r);ue(i&&i.exp&&i.auth_time&&i.iat,t.auth,"internal-error");let s=typeof i.firebase=="object"?i.firebase:void 0,a=s?.sign_in_provider;return{claims:i,token:r,authTime:$i(Wc(i.auth_time)),issuedAtTime:$i(Wc(i.iat)),expirationTime:$i(Wc(i.exp)),signInProvider:a||null,signInSecondFactor:s?.sign_in_second_factor||null}}function Wc(n){return Number(n)*1e3}function _u(n){let[e,t,r]=n.split(".");if(e===void 0||t===void 0||r===void 0)return ho("JWT malformed, contained fewer than 3 sections"),null;try{let i=no(t);return i?JSON.parse(i):(ho("Failed to decode base64 JWT payload"),null)}catch(i){return ho("Caught error parsing JWT payload as JSON",i?.toString()),null}}function ip(n){let e=_u(n);return ue(e,"internal-error"),ue(typeof e.exp<"u","internal-error"),ue(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Hi(n,e,t=!1){if(t)return e;try{return await e}catch(r){throw r instanceof pt&&CI(r)&&n.auth.currentUser===n&&await n.auth.signOut(),r}}function CI({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zc=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){if(e){let t=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),t}else{this.errorBackoff=3e4;let r=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,r)}}schedule(e=!1){if(!this.isRunning)return;let t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){e?.code==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qi=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=$i(this.lastLoginAt),this.creationTime=$i(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function _o(n){let e=n.auth,t=await n.getIdToken(),r=await Hi(n,yo(e,{idToken:t}));ue(r?.users.length,e,"internal-error");let i=r.users[0];n._notifyReloadListener(i);let s=i.providerUserInfo?.length?Ap(i.providerUserInfo):[],a=NI(n.providerData,s),c=n.isAnonymous,u=!(n.email&&i.passwordHash)&&!a?.length,l=c?u:!1,g={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:a,metadata:new Qi(i.createdAt,i.lastLoginAt),isAnonymous:l};Object.assign(n,g)}async function bp(n){let e=ze(n);await _o(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function NI(n,e){return[...n.filter(r=>!e.some(i=>i.providerId===r.providerId)),...e]}function Ap(n){return n.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function DI(n,e){let t=await Ip(n,{},async()=>{let r=io({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:s}=n.config,a=await vp(n,i,"/v1/token",`key=${s}`),c=await n._getAdditionalHeaders();c["Content-Type"]="application/x-www-form-urlencoded";let u={method:"POST",headers:c,body:r};return n.emulatorConfig&&Jn(n.emulatorConfig.host)&&(u.credentials="include"),mo.fetch()(a,u)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function xI(n,e){return ct(n,"POST","/v2/accounts:revokeToken",Xe(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Gi=class n{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){ue(e.idToken,"internal-error"),ue(typeof e.idToken<"u","internal-error"),ue(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):ip(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){ue(e.length!==0,"internal-error");let t=ip(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(ue(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:r,refreshToken:i,expiresIn:s}=await DI(e,t);this.updateTokensAndExpiration(r,i,Number(s))}updateTokensAndExpiration(e,t,r){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,t){let{refreshToken:r,accessToken:i,expirationTime:s}=t,a=new n;return r&&(ue(typeof r=="string","internal-error",{appName:e}),a.refreshToken=r),i&&(ue(typeof i=="string","internal-error",{appName:e}),a.accessToken=i),s&&(ue(typeof s=="number","internal-error",{appName:e}),a.expirationTime=s),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new n,this.toJSON())}_performRefresh(){return jt("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function An(n,e){ue(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}var Sn=class n{constructor({uid:e,auth:t,stsTokenManager:r,...i}){this.providerId="firebase",this.proactiveRefresh=new Zc(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new Qi(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){let t=await Hi(this,this.stsTokenManager.getToken(this.auth,e));return ue(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return Tp(this,e)}reload(){return bp(this)}_assign(e){this!==e&&(ue(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){let t=new n({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){ue(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),t&&await _o(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(St(this.auth.app))return Promise.reject(Zn(this.auth));let e=await this.getIdToken();return await Hi(this,kI(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){let r=t.displayName??void 0,i=t.email??void 0,s=t.phoneNumber??void 0,a=t.photoURL??void 0,c=t.tenantId??void 0,u=t._redirectEventId??void 0,l=t.createdAt??void 0,g=t.lastLoginAt??void 0,{uid:y,emailVerified:b,isAnonymous:A,providerData:S,stsTokenManager:P}=t;ue(y&&P,e,"internal-error");let C=Gi.fromJSON(this.name,P);ue(typeof y=="string",e,"internal-error"),An(r,e.name),An(i,e.name),ue(typeof b=="boolean",e,"internal-error"),ue(typeof A=="boolean",e,"internal-error"),An(s,e.name),An(a,e.name),An(c,e.name),An(u,e.name),An(l,e.name),An(g,e.name);let F=new n({uid:y,auth:e,email:i,emailVerified:b,displayName:r,isAnonymous:A,photoURL:a,phoneNumber:s,tenantId:c,stsTokenManager:C,createdAt:l,lastLoginAt:g});return S&&Array.isArray(S)&&(F.providerData=S.map(k=>({...k}))),u&&(F._redirectEventId=u),F}static async _fromIdTokenResponse(e,t,r=!1){let i=new Gi;i.updateFromServerResponse(t);let s=new n({uid:t.localId,auth:e,stsTokenManager:i,isAnonymous:r});return await _o(s),s}static async _fromGetAccountInfoResponse(e,t,r){let i=t.users[0];ue(i.localId!==void 0,"internal-error");let s=i.providerUserInfo!==void 0?Ap(i.providerUserInfo):[],a=!(i.email&&i.passwordHash)&&!s?.length,c=new Gi;c.updateFromIdToken(r);let u=new n({uid:i.localId,auth:e,stsTokenManager:c,isAnonymous:a}),l={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:s,metadata:new Qi(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!s?.length};return Object.assign(u,l),u}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var sp=new Map;function Xn(n){er(n instanceof Function,"Expected a class definition");let e=sp.get(n);return e?(er(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,sp.set(n,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wo=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};wo.type="NONE";var eu=wo;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Hc(n,e,t){return`firebase:${n}:${e}:${t}`}var Io=class n{constructor(e,t,r){this.persistence=e,this.auth=t,this.userKey=r;let{config:i,name:s}=this.auth;this.fullUserKey=Hc(this.userKey,i.apiKey,s),this.fullPersistenceKey=Hc("persistence",i.apiKey,s),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await yo(this.auth,{idToken:e}).catch(()=>{});return t?Sn._fromGetAccountInfoResponse(this.auth,t,e):null}return Sn._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,r="authUser"){if(!t.length)return new n(Xn(eu),e,r);let i=(await Promise.all(t.map(async l=>{if(await l._isAvailable())return l}))).filter(l=>l),s=i[0]||Xn(eu),a=Hc(r,e.config.apiKey,e.name),c=null;for(let l of t)try{let g=await l._get(a);if(g){let y;if(typeof g=="string"){let b=await yo(e,{idToken:g}).catch(()=>{});if(!b)break;y=await Sn._fromGetAccountInfoResponse(e,b,g)}else y=Sn._fromJSON(e,g);l!==s&&(c=y),s=l;break}}catch{}let u=i.filter(l=>l._shouldAllowMigration);return!s._shouldAllowMigration||!u.length?new n(s,e,r):(s=u[0],c&&await s._set(a,c.toJSON()),await Promise.all(t.map(async l=>{if(l!==s)try{await l._remove(a)}catch{}})),new n(s,e,r))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function op(n){let e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(Sp(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(OI(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(Pp(e))return"Blackberry";if(kp(e))return"Webos";if(VI(e))return"Safari";if((e.includes("chrome/")||MI(e))&&!e.includes("edge/"))return"Chrome";if(Rp(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=n.match(t);if(r?.length===2)return r[1]}return"Other"}function OI(n=rt()){return/firefox\//i.test(n)}function VI(n=rt()){let e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function MI(n=rt()){return/crios\//i.test(n)}function Sp(n=rt()){return/iemobile/i.test(n)}function Rp(n=rt()){return/android/i.test(n)}function Pp(n=rt()){return/blackberry/i.test(n)}function kp(n=rt()){return/webos/i.test(n)}function LI(n=rt()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function FI(){return Mf()&&document.documentMode===10}function UI(n=rt()){return LI(n)||Rp(n)||kp(n)||Pp(n)||/windows phone/i.test(n)||Sp(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Cp(n,e=[]){let t;switch(n){case"Browser":t=op(rt());break;case"Worker":t=`${op(rt())}-${n}`;break;default:t=n}let r=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Dr}/${r}`}/**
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
 */var tu=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let r=s=>new Promise((a,c)=>{try{let u=e(s);a(u)}catch(u){c(u)}});r.onAbort=t,this.queue.push(r);let i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let r of this.queue)await r(e),r.onAbort&&t.push(r.onAbort)}catch(r){t.reverse();for(let i of t)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r?.message})}}};/**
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
 */async function BI(n,e={}){return ct(n,"GET","/v2/passwordPolicy",Xe(n,e))}/**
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
 */var qI=6,nu=class{constructor(e){let t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??qI,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join("")??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){let t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){let r=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;r&&(t.meetsMinPasswordLength=e.length>=r),i&&(t.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let r;for(let i=0;i<e.length;i++)r=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(t,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,t,r,i,s){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=s))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ru=class{constructor(e,t,r,i){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=r,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new vo(this),this.idTokenSubscription=new vo(this),this.beforeStateQueue=new tu(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=_p,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise(s=>this._resolvePersistenceManagerAvailable=s)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=Xn(t)),this._initializationPromise=this.queue(async()=>{if(!this._deleted&&(this.persistenceManager=await Io.create(this,e),this._resolvePersistenceManagerAvailable?.(),!this._deleted)){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=this.currentUser?.uid||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{let t=await yo(this,{idToken:e}),r=await Sn._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(r)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if(St(this.app)){let s=this.app.settings.authIdToken;return s?new Promise(a=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(s).then(a,a))}):this.directlySetCurrentUser(null)}let t=await this.assertedPersistence.getCurrentUser(),r=t,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let s=this.redirectUser?._redirectEventId,a=r?._redirectEventId,c=await this.tryRedirectSignIn(e);(!s||s===a)&&c?.user&&(r=c.user,i=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(r)}catch(s){r=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(s))}return r?this.reloadAndSetCurrentUserOrClear(r):this.directlySetCurrentUser(null)}return ue(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r):this.reloadAndSetCurrentUserOrClear(r)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await _o(e)}catch(t){if(t?.code!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=TI()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(St(this.app))return Promise.reject(Zn(this));let t=e?ze(e):null;return t&&ue(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&ue(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return St(this.app)?Promise.reject(Zn(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return St(this.app)?Promise.reject(Zn(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Xn(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await BI(this),t=new nu(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new Jt("auth","Firebase",e())}onAuthStateChanged(e,t,r){return this.registerStateListener(this.authStateSubscription,e,t,r)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,r){return this.registerStateListener(this.idTokenSubscription,e,t,r)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let r=this.onAuthStateChanged(()=>{r(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(r.tenantId=this.tenantId),await xI(this,r)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,t){let r=await this.getOrInitRedirectPersistenceManager(t);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&Xn(e)||this._popupRedirectResolver;ue(t,this,"argument-error"),this.redirectPersistenceManager=await Io.create(this,[Xn(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);let e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,r,i){if(this._deleted)return()=>{};let s=typeof t=="function"?t:t.next.bind(t),a=!1,c=this._isInitialized?Promise.resolve():this._initializationPromise;if(ue(c,this,"internal-error"),c.then(()=>{a||s(this.currentUser)}),typeof t=="function"){let u=e.addObserver(t,r,i);return()=>{a=!0,u()}}else{let u=e.addObserver(t);return()=>{a=!0,u()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return ue(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=Cp(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){let e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);let t=await this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader();t&&(e["X-Firebase-Client"]=t);let r=await this._getAppCheckToken();return r&&(e["X-Firebase-AppCheck"]=r),e}async _getAppCheckToken(){if(St(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let e=await this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken();return e?.error&&II(`Error while retrieving App Check token: ${e.error}`),e?.token}};function Lr(n){return ze(n)}var vo=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=Uf(t=>this.observer=t)}get next(){return ue(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wu={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function jI(n){wu=n}function zI(n){return wu.loadJS(n)}function $I(){return wu.recaptchaEnterpriseScript}function GI(n){return`__${n}${Math.floor(Math.random()*1e6)}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var iu=class{constructor(){this.enterprise=new su}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},su=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};var KI="recaptcha-enterprise",Ki="NO_RECAPTCHA",Eo=class{constructor(e){this.type=KI,this.auth=Lr(e)}async verify(e="verify",t=!1){async function r(s){if(!t){if(s.tenantId==null&&s._agentRecaptchaConfig!=null)return s._agentRecaptchaConfig.siteKey;if(s.tenantId!=null&&s._tenantRecaptchaConfigs[s.tenantId]!==void 0)return s._tenantRecaptchaConfigs[s.tenantId].siteKey}return new Promise(async(a,c)=>{Ep(s,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(u=>{if(u.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{let l=new go(u);return s.tenantId==null?s._agentRecaptchaConfig=l:s._tenantRecaptchaConfigs[s.tenantId]=l,a(l.siteKey)}}).catch(u=>{c(u)})})}function i(s,a,c){let u=window.grecaptcha;rp(u)?u.enterprise.ready(()=>{u.enterprise.execute(s,{action:e}).then(l=>{a(l)}).catch(()=>{a(Ki)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new iu().execute("siteKey",{action:"verify"}):new Promise((s,a)=>{r(this.auth).then(c=>{if(!t&&rp(window.grecaptcha))i(c,s,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let u=$I();u.length!==0&&(u+=c),zI(u).then(()=>{i(c,s,a)}).catch(l=>{a(l)})}}).catch(c=>{a(c)})})}};async function ji(n,e,t,r=!1,i=!1){let s=new Eo(n),a;if(i)a=Ki;else try{a=await s.verify(t)}catch{a=await s.verify(t,!0)}let c={...e};if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in c){let u=c.phoneEnrollmentInfo.phoneNumber,l=c.phoneEnrollmentInfo.recaptchaToken;Object.assign(c,{phoneEnrollmentInfo:{phoneNumber:u,recaptchaToken:l,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in c){let u=c.phoneSignInInfo.recaptchaToken;Object.assign(c,{phoneSignInInfo:{recaptchaToken:u,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return c}return r?Object.assign(c,{captchaResp:a}):Object.assign(c,{captchaResponse:a}),Object.assign(c,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(c,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),c}async function Wi(n,e,t,r,i){if(i==="EMAIL_PASSWORD_PROVIDER")if(n._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let s=await ji(n,e,t,t==="getOobCode");return r(n,s)}else return r(n,e).catch(async s=>{if(s.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let a=await ji(n,e,t,t==="getOobCode");return r(n,a)}else return Promise.reject(s)});else if(i==="PHONE_PROVIDER")if(n._getRecaptchaConfig()?.isProviderEnabled("PHONE_PROVIDER")){let s=await ji(n,e,t);return r(n,s).catch(async a=>{if(n._getRecaptchaConfig()?.getProviderEnforcementState("PHONE_PROVIDER")==="AUDIT"&&(a.code==="auth/missing-recaptcha-token"||a.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let c=await ji(n,e,t,!1,!0);return r(n,c)}return Promise.reject(a)})}else{let s=await ji(n,e,t,!1,!0);return r(n,s)}else return Promise.reject(i+" provider is not supported.")}async function WI(n){let e=Lr(n),t=await Ep(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),r=new go(t);e.tenantId==null?e._agentRecaptchaConfig=r:e._tenantRecaptchaConfigs[e.tenantId]=r,r.isAnyProviderEnabled()&&new Eo(e).verify()}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Iu(n,e){let t=co(n,"auth");if(t.isInitialized()){let i=t.getImmediate(),s=t.getOptions();if(Yt(s,e??{}))return i;Zt(i,"already-initialized")}return t.initialize({options:e})}function HI(n,e){let t=e?.persistence||[],r=(Array.isArray(t)?t:[t]).map(Xn);e?.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(r,e?.popupRedirectResolver)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */async function QI(n,e){return ct(n,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function JI(n,e){return or(n,"POST","/v1/accounts:signInWithPassword",Xe(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function YI(n,e){return or(n,"POST","/v1/accounts:signInWithEmailLink",Xe(n,e))}async function XI(n,e){return or(n,"POST","/v1/accounts:signInWithEmailLink",Xe(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ji=class n extends nr{constructor(e,t,r,i=null){super("password",r),this._email=e,this._password=t,this._tenantId=i}static _fromEmailAndPassword(e,t){return new n(e,t,"password")}static _fromEmailAndCode(e,t,r=null){return new n(e,t,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Wi(e,t,"signInWithPassword",JI,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return YI(e,{email:this._email,oobCode:this._password});default:Zt(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let r={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Wi(e,r,"signUpPassword",QI,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return XI(e,{idToken:t,email:this._email,oobCode:this._password});default:Zt(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var ZI="http://localhost",rr=class n extends nr{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new n(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):Zt("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:i,...s}=t;if(!r||!i)return null;let a=new n(r,i);return a.idToken=s.idToken||void 0,a.accessToken=s.accessToken||void 0,a.secret=s.secret,a.nonce=s.nonce,a.pendingToken=s.pendingToken||null,a}_getIdTokenResponse(e){let t=this.buildRequest();return Vr(e,t)}_linkToIdToken(e,t){let r=this.buildRequest();return r.idToken=t,Vr(e,r)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,Vr(e,t)}buildRequest(){let e={requestUri:ZI,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=io(t)}return e}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ap(n,e){return ct(n,"POST","/v1/accounts:sendVerificationCode",Xe(n,e))}async function ev(n,e){return or(n,"POST","/v1/accounts:signInWithPhoneNumber",Xe(n,e))}async function tv(n,e){let t=await or(n,"POST","/v1/accounts:signInWithPhoneNumber",Xe(n,e));if(t.temporaryProof)throw zi(n,"account-exists-with-different-credential",t);return t}var nv={USER_NOT_FOUND:"user-not-found"};async function rv(n,e){let t={...e,operation:"REAUTH"};return or(n,"POST","/v1/accounts:signInWithPhoneNumber",Xe(n,t),nv)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yi=class n extends nr{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new n({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new n({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return ev(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return tv(e,{idToken:t,...this._makeVerificationRequest()})}_getReauthenticationResolver(e){return rv(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:r,verificationCode:i}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:r,code:i}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:r,phoneNumber:i,temporaryProof:s}=e;return!r&&!t&&!i&&!s?null:new n({verificationId:t,verificationCode:r,phoneNumber:i,temporaryProof:s})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function iv(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function sv(n){let e=Cr(Nr(n)).link,t=e?Cr(Nr(e)).deep_link_id:null,r=Cr(Nr(n)).deep_link_id;return(r?Cr(Nr(r)).link:null)||r||t||e||n}var To=class n{constructor(e){let t=Cr(Nr(e)),r=t.apiKey??null,i=t.oobCode??null,s=iv(t.mode??null);ue(r&&i&&s,"argument-error"),this.apiKey=r,this.operation=s,this.code=i,this.continueUrl=t.continueUrl??null,this.languageCode=t.lang??null,this.tenantId=t.tenantId??null}static parseLink(e){let t=sv(e);try{return new n(t)}catch{return null}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ir=class n{constructor(){this.providerId=n.PROVIDER_ID}static credential(e,t){return Ji._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let r=To.parseLink(t);return ue(r,"argument-error"),Ji._fromEmailAndCode(e,r.code,r.tenantId)}};ir.PROVIDER_ID="password";ir.EMAIL_PASSWORD_SIGN_IN_METHOD="password";ir.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ou=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Mr=class extends ou{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xi=class n extends Mr{constructor(){super("facebook.com")}static credential(e){return rr._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};Xi.FACEBOOK_SIGN_IN_METHOD="facebook.com";Xi.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zi=class n extends Mr{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return rr._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:r}=e;if(!t&&!r)return null;try{return n.credential(t,r)}catch{return null}}};Zi.GOOGLE_SIGN_IN_METHOD="google.com";Zi.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var es=class n extends Mr{constructor(){super("github.com")}static credential(e){return rr._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};es.GITHUB_SIGN_IN_METHOD="github.com";es.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var ts=class n extends Mr{constructor(){super("twitter.com")}static credential(e,t){return rr._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:r}=e;if(!t||!r)return null;try{return n.credential(t,r)}catch{return null}}};ts.TWITTER_SIGN_IN_METHOD="twitter.com";ts.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var ns=class n{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,r,i=!1){let s=await Sn._fromIdTokenResponse(e,r,i),a=cp(r);return new n({user:s,providerId:a,_tokenResponse:r,operationType:t})}static async _forOperation(e,t,r){await e._updateTokensIfNecessary(r,!0);let i=cp(r);return new n({user:e,providerId:i,_tokenResponse:r,operationType:t})}};function cp(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var au=class n extends pt{constructor(e,t,r,i){super(t.code,t.message),this.operationType=r,this.user=i,Object.setPrototypeOf(this,n.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,t,r,i){return new n(e,t,r,i)}};function Np(n,e,t,r){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(s=>{throw s.code==="auth/multi-factor-auth-required"?au._fromErrorAndOperation(n,s,e,r):s})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */async function ov(n,e,t=!1){let r=await Hi(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return ns._forOperation(n,"link",r)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function av(n,e,t=!1){let{auth:r}=n;if(St(r.app))return Promise.reject(Zn(r));let i="reauthenticate";try{let s=await Hi(n,Np(r,i,e,n),t);ue(s.idToken,r,"internal-error");let a=_u(s.idToken);ue(a,r,"internal-error");let{sub:c}=a;return ue(n.uid===c,r,"user-mismatch"),ns._forOperation(n,i,s)}catch(s){throw s?.code==="auth/user-not-found"&&Zt(r,"user-mismatch"),s}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Dp(n,e,t=!1){if(St(n.app))return Promise.reject(Zn(n));let r="signIn",i=await Np(n,r,e),s=await ns._fromIdTokenResponse(n,r,i);return t||await n._updateCurrentUser(s.user),s}async function xp(n,e){return Dp(Lr(n),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */async function cv(n){let e=Lr(n);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}function vu(n,e,t){return St(n.app)?Promise.reject(Zn(n)):xp(ze(n),ir.credential(e,t)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&cv(n),r})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */function Eu(n){return ze(n).signOut()}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */function up(n,e){return ct(n,"POST","/v2/accounts/mfaEnrollment:start",Xe(n,e))}function uv(n,e){return ct(n,"POST","/v2/accounts/mfaEnrollment:finalize",Xe(n,e))}function lv(n,e){return ct(n,"POST","/v2/accounts/mfaEnrollment:start",Xe(n,e))}function hv(n,e){return ct(n,"POST","/v2/accounts/mfaEnrollment:finalize",Xe(n,e))}var bo="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ao=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(bo,"1"),this.storage.removeItem(bo),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dv=1e3,fv=10,cu=class extends Ao{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=UI(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let r=this.storage.getItem(t),i=this.localCache[t];r!==i&&e(t,i,r)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,c,u)=>{this.notifyListeners(a,u)});return}let r=e.key;t?this.detachListener():this.stopPolling();let i=()=>{let a=this.storage.getItem(r);!t&&this.localCache[r]===a||this.notifyListeners(r,a)},s=this.storage.getItem(r);FI()&&s!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,fv):i()}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let i of Array.from(r))i(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:r}),!0)})},dv)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};cu.type="LOCAL";/**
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
 */var pv=1e3;function Qc(n){let e=n.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),t=RegExp(`${e}=([^;]+)`);return document.cookie.match(t)?.[1]??null}function Jc(n){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${n.split(":")[3]}`}var uu=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:navigator.cookieEnabled??!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=Jc(e);return window.cookieStore?(await window.cookieStore.get(t))?.value:Qc(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let r=Jc(e);document.cookie=`${r}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let r=Jc(e);if(window.cookieStore){let c=(l=>{let g=l.changed.find(b=>b.name===r);g&&t(g.value),l.deleted.find(b=>b.name===r)&&t(null)}),u=()=>window.cookieStore.removeEventListener("change",c);return this.listenerUnsubscribes.set(t,u),window.cookieStore.addEventListener("change",c)}let i=Qc(r),s=setInterval(()=>{let c=Qc(r);c!==i&&(t(c),i=c)},pv),a=()=>clearInterval(s);this.listenerUnsubscribes.set(t,a)}_removeListener(e,t){let r=this.listenerUnsubscribes.get(t);r&&(r(),this.listenerUnsubscribes.delete(t))}};uu.type="COOKIE";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var So=class extends Ao{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};So.type="SESSION";var Tu=So;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function mv(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ro=class n{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(i=>i.isListeningto(e));if(t)return t;let r=new n(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:r,eventType:i,data:s}=t.data,a=this.handlersMap[i];if(!a?.size)return;t.ports[0].postMessage({status:"ack",eventId:r,eventType:i});let c=Array.from(a).map(async l=>l(t.origin,s)),u=await mv(c);t.ports[0].postMessage({status:"done",eventId:r,eventType:i,response:u})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};Ro.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Op(n="",e=10){let t="";for(let r=0;r<e;r++)t+=Math.floor(Math.random()*10);return n+t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var lu=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,r=50){let i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let s,a;return new Promise((c,u)=>{let l=Op("",20);i.port1.start();let g=setTimeout(()=>{u(new Error("unsupported_event"))},r);a={messageChannel:i,onMessage(y){let b=y;if(b.data.eventId===l)switch(b.data.status){case"ack":clearTimeout(g),s=setTimeout(()=>{u(new Error("timeout"))},3e3);break;case"done":clearTimeout(s),c(b.data.response);break;default:clearTimeout(g),clearTimeout(s),u(new Error("invalid_response"));break}}},this.handlers.add(a),i.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:l,data:t},[i.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function lp(){return window}/**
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
 */function Vp(){return typeof lp().WorkerGlobalScope<"u"&&typeof lp().importScripts=="function"}async function gv(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function yv(){return navigator?.serviceWorker?.controller||null}function _v(){return Vp()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Mp="firebaseLocalStorageDb",wv=1,Po="firebaseLocalStorage",Lp="fbase_key",sr=class{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}};function Oo(n,e){return n.transaction([Po],e?"readwrite":"readonly").objectStore(Po)}function Iv(){let n=indexedDB.deleteDatabase(Mp);return new sr(n).toPromise()}function hu(){let n=indexedDB.open(Mp,wv);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{let r=n.result;try{r.createObjectStore(Po,{keyPath:Lp})}catch(i){t(i)}}),n.addEventListener("success",async()=>{let r=n.result;r.objectStoreNames.contains(Po)?e(r):(r.close(),await Iv(),e(await hu()))})})}async function hp(n,e,t){let r=Oo(n,!0).put({[Lp]:e,value:t});return new sr(r).toPromise()}async function vv(n,e){let t=Oo(n,!1).get(e),r=await new sr(t).toPromise();return r===void 0?null:r.value}function dp(n,e){let t=Oo(n,!0).delete(e);return new sr(t).toPromise()}var Ev=800,Tv=3,du=class{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await hu(),this.db)}async _withRetries(e){let t=0;for(;;)try{let r=await this._openDb();return await e(r)}catch(r){if(t++>Tv)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return Vp()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Ro._getInstance(_v()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await gv(),!this.activeServiceWorker)return;this.sender=new lu(this.activeServiceWorker);let e=await this.sender._send("ping",{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||yv()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;let e=await hu();return await hp(e,bo,"1"),await dp(e,bo),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(r=>hp(r,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){let t=await this._withRetries(r=>vv(r,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>dp(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){let e=await this._withRetries(i=>{let s=Oo(i,!1).getAll();return new sr(s).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];let t=[],r=new Set;if(e.length!==0)for(let{fbase_key:i,value:s}of e)r.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(s)&&(this.notifyListeners(i,s),t.push(i));for(let i of Object.keys(this.localCache))this.localCache[i]&&!r.has(i)&&(this.notifyListeners(i,null),t.push(i));return t}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let i of Array.from(r))i(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),Ev)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}};du.type="LOCAL";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function fp(n,e){return ct(n,"POST","/v2/accounts/mfaSignIn:start",Xe(n,e))}function bv(n,e){return ct(n,"POST","/v2/accounts/mfaSignIn:finalize",Xe(n,e))}function Av(n,e){return ct(n,"POST","/v2/accounts/mfaSignIn:finalize",Xe(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ib=GI("rcb"),sb=new tr(3e4,6e4);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fo="recaptcha";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Sv(n,e,t){if(!n._getRecaptchaConfig())try{await WI(n)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let r;if(typeof e=="string"?r={phoneNumber:e}:r=e,"session"in r){let i=r.session;if("phoneNumber"in r){ue(i.type==="enroll",n,"internal-error");let s={idToken:i.credential,phoneEnrollmentInfo:{phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await Wi(n,s,"mfaSmsEnrollment",async(l,g)=>{if(g.phoneEnrollmentInfo.captchaResponse===Ki){ue(t?.type===fo,l,"argument-error");let y=await Yc(l,g,t);return up(l,y)}return up(l,g)},"PHONE_PROVIDER").catch(l=>Promise.reject(l))).phoneSessionInfo.sessionInfo}else{ue(i.type==="signin",n,"internal-error");let s=r.multiFactorHint?.uid||r.multiFactorUid;ue(s,n,"missing-multi-factor-info");let a={mfaPendingCredential:i.credential,mfaEnrollmentId:s,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await Wi(n,a,"mfaSmsSignIn",async(g,y)=>{if(y.phoneSignInInfo.captchaResponse===Ki){ue(t?.type===fo,g,"argument-error");let b=await Yc(g,y,t);return fp(g,b)}return fp(g,y)},"PHONE_PROVIDER").catch(g=>Promise.reject(g))).phoneResponseInfo.sessionInfo}}else{let i={phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await Wi(n,i,"sendVerificationCode",async(u,l)=>{if(l.captchaResponse===Ki){ue(t?.type===fo,u,"argument-error");let g=await Yc(u,l,t);return ap(u,g)}return ap(u,l)},"PHONE_PROVIDER").catch(u=>Promise.reject(u))).sessionInfo}}finally{t?._reset()}}async function Yc(n,e,t){ue(t.type===fo,n,"argument-error");let r=await t.verify();ue(typeof r=="string",n,"argument-error");let i={...e};if("phoneEnrollmentInfo"in i){let s=i.phoneEnrollmentInfo.phoneNumber,a=i.phoneEnrollmentInfo.captchaResponse,c=i.phoneEnrollmentInfo.clientType,u=i.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(i,{phoneEnrollmentInfo:{phoneNumber:s,recaptchaToken:r,captchaResponse:a,clientType:c,recaptchaVersion:u}}),i}else if("phoneSignInInfo"in i){let s=i.phoneSignInInfo.captchaResponse,a=i.phoneSignInInfo.clientType,c=i.phoneSignInInfo.recaptchaVersion;return Object.assign(i,{phoneSignInInfo:{recaptchaToken:r,captchaResponse:s,clientType:a,recaptchaVersion:c}}),i}else return Object.assign(i,{recaptchaToken:r}),i}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rs=class n{constructor(e){this.providerId=n.PROVIDER_ID,this.auth=Lr(e)}verifyPhoneNumber(e,t){return Sv(this.auth,e,ze(t))}static credential(e,t){return Yi._fromVerification(e,t)}static credentialFromResult(e){let t=e;return n.credentialFromTaggedObject(t)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:r}=e;return t&&r?Yi._fromTokenResponse(t,r):null}};rs.PROVIDER_ID="phone";rs.PHONE_SIGN_IN_METHOD="phone";/**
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
 */var is=class extends nr{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Vr(e,this._buildIdpRequest())}_linkToIdToken(e,t){return Vr(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return Vr(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function Rv(n){return Dp(n.auth,new is(n),n.bypassAuthState)}function Pv(n){let{auth:e,user:t}=n;return ue(t,e,"internal-error"),av(t,new is(n),n.bypassAuthState)}async function kv(n){let{auth:e,user:t}=n;return ue(t,e,"internal-error"),ov(t,new is(n),n.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fu=class{constructor(e,t,r,i,s=!1){this.auth=e,this.resolver=r,this.user=i,this.bypassAuthState=s,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){let{urlResponse:t,sessionId:r,postBody:i,tenantId:s,error:a,type:c}=e;if(a){this.reject(a);return}let u={auth:this.auth,requestUri:t,sessionId:r,tenantId:s||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(u))}catch(l){this.reject(l)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return Rv;case"linkViaPopup":case"linkViaRedirect":return kv;case"reauthViaPopup":case"reauthViaRedirect":return Pv;default:Zt(this.auth,"internal-error")}}resolve(e){er(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){er(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Cv=new tr(2e3,1e4);var pu=class n extends fu{constructor(e,t,r,i,s){super(e,t,i,s),this.provider=r,this.authWindow=null,this.pollId=null,n.currentPopupAction&&n.currentPopupAction.cancel(),n.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return ue(e,this.auth,"internal-error"),e}async onExecution(){er(this.filter.length===1,"Popup operations only handle one event");let e=Op();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(Or(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(Or(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,n.currentPopupAction=null}pollUserCancellation(){let e=()=>{if(this.authWindow?.window?.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Or(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,Cv.get())};e()}};pu.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var ob=600*1e3;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var ab=new tr(3e4,6e4);/**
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
 */var cb=new tr(5e3,15e3);/**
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
 */var ub=encodeURIComponent("fac");/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ko=class{constructor(e){this.factorId=e}_process(e,t,r){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,r);case"signin":return this._finalizeSignIn(e,t.credential);default:return jt("unexpected MultiFactorSessionType")}}},mu=class n extends ko{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new n(e)}_finalizeEnroll(e,t,r){return uv(e,{idToken:t,displayName:r,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return bv(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},Co=class{constructor(){}static assertion(e){return mu._fromCredential(e)}};Co.FACTOR_ID="phone";var No=class{static assertionForEnrollment(e,t){return Do._fromSecret(e,t)}static assertionForSignIn(e,t){return Do._fromEnrollmentId(e,t)}static async generateSecret(e){let t=e;ue(typeof t.user?.auth<"u","internal-error");let r=await lv(t.user.auth,{idToken:t.credential,totpEnrollmentInfo:{}});return xo._fromStartTotpMfaEnrollmentResponse(r,t.user.auth)}};No.FACTOR_ID="totp";var Do=class n extends ko{constructor(e,t,r){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=r}static _fromSecret(e,t){return new n(t,void 0,e)}static _fromEnrollmentId(e,t){return new n(t,e)}async _finalizeEnroll(e,t,r){return ue(typeof this.secret<"u",e,"argument-error"),hv(e,{idToken:t,displayName:r,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){ue(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let r={verificationCode:this.otp};return Av(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:r})}},xo=class n{constructor(e,t,r,i,s,a,c){this.sessionInfo=a,this.auth=c,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=r,this.codeIntervalSeconds=i,this.enrollmentCompletionDeadline=s}static _fromStartTotpMfaEnrollmentResponse(e,t){return new n(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){let r=!1;return(lo(e)||lo(t))&&(r=!0),r&&(lo(e)&&(e=this.auth.currentUser?.email||"unknownuser"),lo(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function lo(n){return typeof n>"u"||n?.length===0}var pp="@firebase/auth",mp="1.11.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gu=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(r=>{e(r?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){ue(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Nv(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function Dv(n){bn(new At("auth",(e,{options:t})=>{let r=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),s=e.getProvider("app-check-internal"),{apiKey:a,authDomain:c}=r.options;ue(a&&!a.includes(":"),"invalid-api-key",{appName:r.name});let u={apiKey:a,authDomain:c,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Cp(n)},l=new ru(r,i,s,u);return HI(l,t),l},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider("auth-internal").initialize()})),bn(new At("auth-internal",e=>{let t=Lr(e.getProvider("auth").getImmediate());return(r=>new gu(r))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),Ot(pp,mp,Nv(n)),Ot(pp,mp,"esm2020")}/**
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
 */var xv=300,lb=Cf("authIdTokenMaxAge")||xv;function Ov(){return document.getElementsByTagName("head")?.[0]??document}jI({loadJS(n){return new Promise((e,t)=>{let r=document.createElement("script");r.setAttribute("src",n),r.onload=e,r.onerror=i=>{let s=Or("internal-error");s.customData=i,t(s)},r.type="text/javascript",r.charset="UTF-8",Ov().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});Dv("Browser");var Fp=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},Up={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var en,bu;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(m,d){function f(){}f.prototype=d.prototype,m.F=d.prototype,m.prototype=new f,m.prototype.constructor=m,m.D=function(w,_,v){for(var T=Array(arguments.length-2),R=2;R<arguments.length;R++)T[R-2]=arguments[R];return d.prototype[_].apply(w,T)}}function t(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(r,t),r.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(m,d,f){f||(f=0);let w=Array(16);if(typeof d=="string")for(var _=0;_<16;++_)w[_]=d.charCodeAt(f++)|d.charCodeAt(f++)<<8|d.charCodeAt(f++)<<16|d.charCodeAt(f++)<<24;else for(_=0;_<16;++_)w[_]=d[f++]|d[f++]<<8|d[f++]<<16|d[f++]<<24;d=m.g[0],f=m.g[1],_=m.g[2];let v=m.g[3],T;T=d+(v^f&(_^v))+w[0]+3614090360&4294967295,d=f+(T<<7&4294967295|T>>>25),T=v+(_^d&(f^_))+w[1]+3905402710&4294967295,v=d+(T<<12&4294967295|T>>>20),T=_+(f^v&(d^f))+w[2]+606105819&4294967295,_=v+(T<<17&4294967295|T>>>15),T=f+(d^_&(v^d))+w[3]+3250441966&4294967295,f=_+(T<<22&4294967295|T>>>10),T=d+(v^f&(_^v))+w[4]+4118548399&4294967295,d=f+(T<<7&4294967295|T>>>25),T=v+(_^d&(f^_))+w[5]+1200080426&4294967295,v=d+(T<<12&4294967295|T>>>20),T=_+(f^v&(d^f))+w[6]+2821735955&4294967295,_=v+(T<<17&4294967295|T>>>15),T=f+(d^_&(v^d))+w[7]+4249261313&4294967295,f=_+(T<<22&4294967295|T>>>10),T=d+(v^f&(_^v))+w[8]+1770035416&4294967295,d=f+(T<<7&4294967295|T>>>25),T=v+(_^d&(f^_))+w[9]+2336552879&4294967295,v=d+(T<<12&4294967295|T>>>20),T=_+(f^v&(d^f))+w[10]+4294925233&4294967295,_=v+(T<<17&4294967295|T>>>15),T=f+(d^_&(v^d))+w[11]+2304563134&4294967295,f=_+(T<<22&4294967295|T>>>10),T=d+(v^f&(_^v))+w[12]+1804603682&4294967295,d=f+(T<<7&4294967295|T>>>25),T=v+(_^d&(f^_))+w[13]+4254626195&4294967295,v=d+(T<<12&4294967295|T>>>20),T=_+(f^v&(d^f))+w[14]+2792965006&4294967295,_=v+(T<<17&4294967295|T>>>15),T=f+(d^_&(v^d))+w[15]+1236535329&4294967295,f=_+(T<<22&4294967295|T>>>10),T=d+(_^v&(f^_))+w[1]+4129170786&4294967295,d=f+(T<<5&4294967295|T>>>27),T=v+(f^_&(d^f))+w[6]+3225465664&4294967295,v=d+(T<<9&4294967295|T>>>23),T=_+(d^f&(v^d))+w[11]+643717713&4294967295,_=v+(T<<14&4294967295|T>>>18),T=f+(v^d&(_^v))+w[0]+3921069994&4294967295,f=_+(T<<20&4294967295|T>>>12),T=d+(_^v&(f^_))+w[5]+3593408605&4294967295,d=f+(T<<5&4294967295|T>>>27),T=v+(f^_&(d^f))+w[10]+38016083&4294967295,v=d+(T<<9&4294967295|T>>>23),T=_+(d^f&(v^d))+w[15]+3634488961&4294967295,_=v+(T<<14&4294967295|T>>>18),T=f+(v^d&(_^v))+w[4]+3889429448&4294967295,f=_+(T<<20&4294967295|T>>>12),T=d+(_^v&(f^_))+w[9]+568446438&4294967295,d=f+(T<<5&4294967295|T>>>27),T=v+(f^_&(d^f))+w[14]+3275163606&4294967295,v=d+(T<<9&4294967295|T>>>23),T=_+(d^f&(v^d))+w[3]+4107603335&4294967295,_=v+(T<<14&4294967295|T>>>18),T=f+(v^d&(_^v))+w[8]+1163531501&4294967295,f=_+(T<<20&4294967295|T>>>12),T=d+(_^v&(f^_))+w[13]+2850285829&4294967295,d=f+(T<<5&4294967295|T>>>27),T=v+(f^_&(d^f))+w[2]+4243563512&4294967295,v=d+(T<<9&4294967295|T>>>23),T=_+(d^f&(v^d))+w[7]+1735328473&4294967295,_=v+(T<<14&4294967295|T>>>18),T=f+(v^d&(_^v))+w[12]+2368359562&4294967295,f=_+(T<<20&4294967295|T>>>12),T=d+(f^_^v)+w[5]+4294588738&4294967295,d=f+(T<<4&4294967295|T>>>28),T=v+(d^f^_)+w[8]+2272392833&4294967295,v=d+(T<<11&4294967295|T>>>21),T=_+(v^d^f)+w[11]+1839030562&4294967295,_=v+(T<<16&4294967295|T>>>16),T=f+(_^v^d)+w[14]+4259657740&4294967295,f=_+(T<<23&4294967295|T>>>9),T=d+(f^_^v)+w[1]+2763975236&4294967295,d=f+(T<<4&4294967295|T>>>28),T=v+(d^f^_)+w[4]+1272893353&4294967295,v=d+(T<<11&4294967295|T>>>21),T=_+(v^d^f)+w[7]+4139469664&4294967295,_=v+(T<<16&4294967295|T>>>16),T=f+(_^v^d)+w[10]+3200236656&4294967295,f=_+(T<<23&4294967295|T>>>9),T=d+(f^_^v)+w[13]+681279174&4294967295,d=f+(T<<4&4294967295|T>>>28),T=v+(d^f^_)+w[0]+3936430074&4294967295,v=d+(T<<11&4294967295|T>>>21),T=_+(v^d^f)+w[3]+3572445317&4294967295,_=v+(T<<16&4294967295|T>>>16),T=f+(_^v^d)+w[6]+76029189&4294967295,f=_+(T<<23&4294967295|T>>>9),T=d+(f^_^v)+w[9]+3654602809&4294967295,d=f+(T<<4&4294967295|T>>>28),T=v+(d^f^_)+w[12]+3873151461&4294967295,v=d+(T<<11&4294967295|T>>>21),T=_+(v^d^f)+w[15]+530742520&4294967295,_=v+(T<<16&4294967295|T>>>16),T=f+(_^v^d)+w[2]+3299628645&4294967295,f=_+(T<<23&4294967295|T>>>9),T=d+(_^(f|~v))+w[0]+4096336452&4294967295,d=f+(T<<6&4294967295|T>>>26),T=v+(f^(d|~_))+w[7]+1126891415&4294967295,v=d+(T<<10&4294967295|T>>>22),T=_+(d^(v|~f))+w[14]+2878612391&4294967295,_=v+(T<<15&4294967295|T>>>17),T=f+(v^(_|~d))+w[5]+4237533241&4294967295,f=_+(T<<21&4294967295|T>>>11),T=d+(_^(f|~v))+w[12]+1700485571&4294967295,d=f+(T<<6&4294967295|T>>>26),T=v+(f^(d|~_))+w[3]+2399980690&4294967295,v=d+(T<<10&4294967295|T>>>22),T=_+(d^(v|~f))+w[10]+4293915773&4294967295,_=v+(T<<15&4294967295|T>>>17),T=f+(v^(_|~d))+w[1]+2240044497&4294967295,f=_+(T<<21&4294967295|T>>>11),T=d+(_^(f|~v))+w[8]+1873313359&4294967295,d=f+(T<<6&4294967295|T>>>26),T=v+(f^(d|~_))+w[15]+4264355552&4294967295,v=d+(T<<10&4294967295|T>>>22),T=_+(d^(v|~f))+w[6]+2734768916&4294967295,_=v+(T<<15&4294967295|T>>>17),T=f+(v^(_|~d))+w[13]+1309151649&4294967295,f=_+(T<<21&4294967295|T>>>11),T=d+(_^(f|~v))+w[4]+4149444226&4294967295,d=f+(T<<6&4294967295|T>>>26),T=v+(f^(d|~_))+w[11]+3174756917&4294967295,v=d+(T<<10&4294967295|T>>>22),T=_+(d^(v|~f))+w[2]+718787259&4294967295,_=v+(T<<15&4294967295|T>>>17),T=f+(v^(_|~d))+w[9]+3951481745&4294967295,m.g[0]=m.g[0]+d&4294967295,m.g[1]=m.g[1]+(_+(T<<21&4294967295|T>>>11))&4294967295,m.g[2]=m.g[2]+_&4294967295,m.g[3]=m.g[3]+v&4294967295}r.prototype.v=function(m,d){d===void 0&&(d=m.length);let f=d-this.blockSize,w=this.C,_=this.h,v=0;for(;v<d;){if(_==0)for(;v<=f;)i(this,m,v),v+=this.blockSize;if(typeof m=="string"){for(;v<d;)if(w[_++]=m.charCodeAt(v++),_==this.blockSize){i(this,w),_=0;break}}else for(;v<d;)if(w[_++]=m[v++],_==this.blockSize){i(this,w),_=0;break}}this.h=_,this.o+=d},r.prototype.A=function(){var m=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);m[0]=128;for(var d=1;d<m.length-8;++d)m[d]=0;d=this.o*8;for(var f=m.length-8;f<m.length;++f)m[f]=d&255,d/=256;for(this.v(m),m=Array(16),d=0,f=0;f<4;++f)for(let w=0;w<32;w+=8)m[d++]=this.g[f]>>>w&255;return m};function s(m,d){var f=c;return Object.prototype.hasOwnProperty.call(f,m)?f[m]:f[m]=d(m)}function a(m,d){this.h=d;let f=[],w=!0;for(let _=m.length-1;_>=0;_--){let v=m[_]|0;w&&v==d||(f[_]=v,w=!1)}this.g=f}var c={};function u(m){return-128<=m&&m<128?s(m,function(d){return new a([d|0],d<0?-1:0)}):new a([m|0],m<0?-1:0)}function l(m){if(isNaN(m)||!isFinite(m))return y;if(m<0)return C(l(-m));let d=[],f=1;for(let w=0;m>=f;w++)d[w]=m/f|0,f*=4294967296;return new a(d,0)}function g(m,d){if(m.length==0)throw Error("number format error: empty string");if(d=d||10,d<2||36<d)throw Error("radix out of range: "+d);if(m.charAt(0)=="-")return C(g(m.substring(1),d));if(m.indexOf("-")>=0)throw Error('number format error: interior "-" character');let f=l(Math.pow(d,8)),w=y;for(let v=0;v<m.length;v+=8){var _=Math.min(8,m.length-v);let T=parseInt(m.substring(v,v+_),d);_<8?(_=l(Math.pow(d,_)),w=w.j(_).add(l(T))):(w=w.j(f),w=w.add(l(T)))}return w}var y=u(0),b=u(1),A=u(16777216);n=a.prototype,n.m=function(){if(P(this))return-C(this).m();let m=0,d=1;for(let f=0;f<this.g.length;f++){let w=this.i(f);m+=(w>=0?w:4294967296+w)*d,d*=4294967296}return m},n.toString=function(m){if(m=m||10,m<2||36<m)throw Error("radix out of range: "+m);if(S(this))return"0";if(P(this))return"-"+C(this).toString(m);let d=l(Math.pow(m,6));var f=this;let w="";for(;;){let _=x(f,d).g;f=F(f,_.j(d));let v=((f.g.length>0?f.g[0]:f.h)>>>0).toString(m);if(f=_,S(f))return v+w;for(;v.length<6;)v="0"+v;w=v+w}},n.i=function(m){return m<0?0:m<this.g.length?this.g[m]:this.h};function S(m){if(m.h!=0)return!1;for(let d=0;d<m.g.length;d++)if(m.g[d]!=0)return!1;return!0}function P(m){return m.h==-1}n.l=function(m){return m=F(this,m),P(m)?-1:S(m)?0:1};function C(m){let d=m.g.length,f=[];for(let w=0;w<d;w++)f[w]=~m.g[w];return new a(f,~m.h).add(b)}n.abs=function(){return P(this)?C(this):this},n.add=function(m){let d=Math.max(this.g.length,m.g.length),f=[],w=0;for(let _=0;_<=d;_++){let v=w+(this.i(_)&65535)+(m.i(_)&65535),T=(v>>>16)+(this.i(_)>>>16)+(m.i(_)>>>16);w=T>>>16,v&=65535,T&=65535,f[_]=T<<16|v}return new a(f,f[f.length-1]&-2147483648?-1:0)};function F(m,d){return m.add(C(d))}n.j=function(m){if(S(this)||S(m))return y;if(P(this))return P(m)?C(this).j(C(m)):C(C(this).j(m));if(P(m))return C(this.j(C(m)));if(this.l(A)<0&&m.l(A)<0)return l(this.m()*m.m());let d=this.g.length+m.g.length,f=[];for(var w=0;w<2*d;w++)f[w]=0;for(w=0;w<this.g.length;w++)for(let _=0;_<m.g.length;_++){let v=this.i(w)>>>16,T=this.i(w)&65535,R=m.i(_)>>>16,D=m.i(_)&65535;f[2*w+2*_]+=T*D,k(f,2*w+2*_),f[2*w+2*_+1]+=v*D,k(f,2*w+2*_+1),f[2*w+2*_+1]+=T*R,k(f,2*w+2*_+1),f[2*w+2*_+2]+=v*R,k(f,2*w+2*_+2)}for(m=0;m<d;m++)f[m]=f[2*m+1]<<16|f[2*m];for(m=d;m<2*d;m++)f[m]=0;return new a(f,0)};function k(m,d){for(;(m[d]&65535)!=m[d];)m[d+1]+=m[d]>>>16,m[d]&=65535,d++}function V(m,d){this.g=m,this.h=d}function x(m,d){if(S(d))throw Error("division by zero");if(S(m))return new V(y,y);if(P(m))return d=x(C(m),d),new V(C(d.g),C(d.h));if(P(d))return d=x(m,C(d)),new V(C(d.g),d.h);if(m.g.length>30){if(P(m)||P(d))throw Error("slowDivide_ only works with positive integers.");for(var f=b,w=d;w.l(m)<=0;)f=M(f),w=M(w);var _=I(f,1),v=I(w,1);for(w=I(w,2),f=I(f,2);!S(w);){var T=v.add(w);T.l(m)<=0&&(_=_.add(f),v=T),w=I(w,1),f=I(f,1)}return d=F(m,_.j(d)),new V(_,d)}for(_=y;m.l(d)>=0;){for(f=Math.max(1,Math.floor(m.m()/d.m())),w=Math.ceil(Math.log(f)/Math.LN2),w=w<=48?1:Math.pow(2,w-48),v=l(f),T=v.j(d);P(T)||T.l(m)>0;)f-=w,v=l(f),T=v.j(d);S(v)&&(v=b),_=_.add(v),m=F(m,T)}return new V(_,m)}n.B=function(m){return x(this,m).h},n.and=function(m){let d=Math.max(this.g.length,m.g.length),f=[];for(let w=0;w<d;w++)f[w]=this.i(w)&m.i(w);return new a(f,this.h&m.h)},n.or=function(m){let d=Math.max(this.g.length,m.g.length),f=[];for(let w=0;w<d;w++)f[w]=this.i(w)|m.i(w);return new a(f,this.h|m.h)},n.xor=function(m){let d=Math.max(this.g.length,m.g.length),f=[];for(let w=0;w<d;w++)f[w]=this.i(w)^m.i(w);return new a(f,this.h^m.h)};function M(m){let d=m.g.length+1,f=[];for(let w=0;w<d;w++)f[w]=m.i(w)<<1|m.i(w-1)>>>31;return new a(f,m.h)}function I(m,d){let f=d>>5;d%=32;let w=m.g.length-f,_=[];for(let v=0;v<w;v++)_[v]=d>0?m.i(v+f)>>>d|m.i(v+f+1)<<32-d:m.i(v+f);return new a(_,m.h)}r.prototype.digest=r.prototype.A,r.prototype.reset=r.prototype.u,r.prototype.update=r.prototype.v,bu=Up.Md5=r,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.B,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=l,a.fromString=g,en=Up.Integer=a}).apply(typeof Fp<"u"?Fp:typeof self<"u"?self:typeof window<"u"?window:{});var Vo=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},tn={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Au,Vv,Fr,Su,ss,Mo,Ru,Pu,ku;(function(){var n,e=Object.defineProperty;function t(o){o=[typeof globalThis=="object"&&globalThis,o,typeof window=="object"&&window,typeof self=="object"&&self,typeof Vo=="object"&&Vo];for(var h=0;h<o.length;++h){var p=o[h];if(p&&p.Math==Math)return p}throw Error("Cannot find global object")}var r=t(this);function i(o,h){if(h)e:{var p=r;o=o.split(".");for(var E=0;E<o.length-1;E++){var N=o[E];if(!(N in p))break e;p=p[N]}o=o[o.length-1],E=p[o],h=h(E),h!=E&&h!=null&&e(p,o,{configurable:!0,writable:!0,value:h})}}i("Symbol.dispose",function(o){return o||Symbol("Symbol.dispose")}),i("Array.prototype.values",function(o){return o||function(){return this[Symbol.iterator]()}}),i("Object.entries",function(o){return o||function(h){var p=[],E;for(E in h)Object.prototype.hasOwnProperty.call(h,E)&&p.push([E,h[E]]);return p}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var s=s||{},a=this||self;function c(o){var h=typeof o;return h=="object"&&o!=null||h=="function"}function u(o,h,p){return o.call.apply(o.bind,arguments)}function l(o,h,p){return l=u,l.apply(null,arguments)}function g(o,h){var p=Array.prototype.slice.call(arguments,1);return function(){var E=p.slice();return E.push.apply(E,arguments),o.apply(this,E)}}function y(o,h){function p(){}p.prototype=h.prototype,o.Z=h.prototype,o.prototype=new p,o.prototype.constructor=o,o.Ob=function(E,N,U){for(var Y=Array(arguments.length-2),ye=2;ye<arguments.length;ye++)Y[ye-2]=arguments[ye];return h.prototype[N].apply(E,Y)}}var b=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?o=>o&&AsyncContext.Snapshot.wrap(o):o=>o;function A(o){let h=o.length;if(h>0){let p=Array(h);for(let E=0;E<h;E++)p[E]=o[E];return p}return[]}function S(o,h){for(let E=1;E<arguments.length;E++){let N=arguments[E];var p=typeof N;if(p=p!="object"?p:N?Array.isArray(N)?"array":p:"null",p=="array"||p=="object"&&typeof N.length=="number"){p=o.length||0;let U=N.length||0;o.length=p+U;for(let Y=0;Y<U;Y++)o[p+Y]=N[Y]}else o.push(N)}}class P{constructor(h,p){this.i=h,this.j=p,this.h=0,this.g=null}get(){let h;return this.h>0?(this.h--,h=this.g,this.g=h.next,h.next=null):h=this.i(),h}}function C(o){a.setTimeout(()=>{throw o},0)}function F(){var o=m;let h=null;return o.g&&(h=o.g,o.g=o.g.next,o.g||(o.h=null),h.next=null),h}class k{constructor(){this.h=this.g=null}add(h,p){let E=V.get();E.set(h,p),this.h?this.h.next=E:this.g=E,this.h=E}}var V=new P(()=>new x,o=>o.reset());class x{constructor(){this.next=this.g=this.h=null}set(h,p){this.h=h,this.g=p,this.next=null}reset(){this.next=this.g=this.h=null}}let M,I=!1,m=new k,d=()=>{let o=Promise.resolve(void 0);M=()=>{o.then(f)}};function f(){for(var o;o=F();){try{o.h.call(o.g)}catch(p){C(p)}var h=V;h.j(o),h.h<100&&(h.h++,o.next=h.g,h.g=o)}I=!1}function w(){this.u=this.u,this.C=this.C}w.prototype.u=!1,w.prototype.dispose=function(){this.u||(this.u=!0,this.N())},w.prototype[Symbol.dispose]=function(){this.dispose()},w.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function _(o,h){this.type=o,this.g=this.target=h,this.defaultPrevented=!1}_.prototype.h=function(){this.defaultPrevented=!0};var v=(function(){if(!a.addEventListener||!Object.defineProperty)return!1;var o=!1,h=Object.defineProperty({},"passive",{get:function(){o=!0}});try{let p=()=>{};a.addEventListener("test",p,h),a.removeEventListener("test",p,h)}catch{}return o})();function T(o){return/^[\s\xa0]*$/.test(o)}function R(o,h){_.call(this,o?o.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,o&&this.init(o,h)}y(R,_),R.prototype.init=function(o,h){let p=this.type=o.type,E=o.changedTouches&&o.changedTouches.length?o.changedTouches[0]:null;this.target=o.target||o.srcElement,this.g=h,h=o.relatedTarget,h||(p=="mouseover"?h=o.fromElement:p=="mouseout"&&(h=o.toElement)),this.relatedTarget=h,E?(this.clientX=E.clientX!==void 0?E.clientX:E.pageX,this.clientY=E.clientY!==void 0?E.clientY:E.pageY,this.screenX=E.screenX||0,this.screenY=E.screenY||0):(this.clientX=o.clientX!==void 0?o.clientX:o.pageX,this.clientY=o.clientY!==void 0?o.clientY:o.pageY,this.screenX=o.screenX||0,this.screenY=o.screenY||0),this.button=o.button,this.key=o.key||"",this.ctrlKey=o.ctrlKey,this.altKey=o.altKey,this.shiftKey=o.shiftKey,this.metaKey=o.metaKey,this.pointerId=o.pointerId||0,this.pointerType=o.pointerType,this.state=o.state,this.i=o,o.defaultPrevented&&R.Z.h.call(this)},R.prototype.h=function(){R.Z.h.call(this);let o=this.i;o.preventDefault?o.preventDefault():o.returnValue=!1};var D="closure_listenable_"+(Math.random()*1e6|0),H=0;function $(o,h,p,E,N){this.listener=o,this.proxy=null,this.src=h,this.type=p,this.capture=!!E,this.ha=N,this.key=++H,this.da=this.fa=!1}function re(o){o.da=!0,o.listener=null,o.proxy=null,o.src=null,o.ha=null}function K(o,h,p){for(let E in o)h.call(p,o[E],E,o)}function ee(o,h){for(let p in o)h.call(void 0,o[p],p,o)}function Q(o){let h={};for(let p in o)h[p]=o[p];return h}let Ee="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function ge(o,h){let p,E;for(let N=1;N<arguments.length;N++){E=arguments[N];for(p in E)o[p]=E[p];for(let U=0;U<Ee.length;U++)p=Ee[U],Object.prototype.hasOwnProperty.call(E,p)&&(o[p]=E[p])}}function Ce(o){this.src=o,this.g={},this.h=0}Ce.prototype.add=function(o,h,p,E,N){let U=o.toString();o=this.g[U],o||(o=this.g[U]=[],this.h++);let Y=L(o,h,E,N);return Y>-1?(h=o[Y],p||(h.fa=!1)):(h=new $(h,this.src,U,!!E,N),h.fa=p,o.push(h)),h};function j(o,h){let p=h.type;if(p in o.g){var E=o.g[p],N=Array.prototype.indexOf.call(E,h,void 0),U;(U=N>=0)&&Array.prototype.splice.call(E,N,1),U&&(re(h),o.g[p].length==0&&(delete o.g[p],o.h--))}}function L(o,h,p,E){for(let N=0;N<o.length;++N){let U=o[N];if(!U.da&&U.listener==h&&U.capture==!!p&&U.ha==E)return N}return-1}var O="closure_lm_"+(Math.random()*1e6|0),q={};function B(o,h,p,E,N){if(E&&E.once)return X(o,h,p,E,N);if(Array.isArray(h)){for(let U=0;U<h.length;U++)B(o,h[U],p,E,N);return null}return p=dt(p),o&&o[D]?o.J(h,p,c(E)?!!E.capture:!!E,N):J(o,h,p,!1,E,N)}function J(o,h,p,E,N,U){if(!h)throw Error("Invalid event type");let Y=c(N)?!!N.capture:!!N,ye=me(o);if(ye||(o[O]=ye=new Ce(o)),p=ye.add(h,p,E,Y,U),p.proxy)return p;if(E=te(),p.proxy=E,E.src=o,E.listener=p,o.addEventListener)v||(N=Y),N===void 0&&(N=!1),o.addEventListener(h.toString(),E,N);else if(o.attachEvent)o.attachEvent(ie(h.toString()),E);else if(o.addListener&&o.removeListener)o.addListener(E);else throw Error("addEventListener and attachEvent are unavailable.");return p}function te(){function o(p){return h.call(o.src,o.listener,p)}let h=fe;return o}function X(o,h,p,E,N){if(Array.isArray(h)){for(let U=0;U<h.length;U++)X(o,h[U],p,E,N);return null}return p=dt(p),o&&o[D]?o.K(h,p,c(E)?!!E.capture:!!E,N):J(o,h,p,!0,E,N)}function oe(o,h,p,E,N){if(Array.isArray(h))for(var U=0;U<h.length;U++)oe(o,h[U],p,E,N);else E=c(E)?!!E.capture:!!E,p=dt(p),o&&o[D]?(o=o.i,U=String(h).toString(),U in o.g&&(h=o.g[U],p=L(h,p,E,N),p>-1&&(re(h[p]),Array.prototype.splice.call(h,p,1),h.length==0&&(delete o.g[U],o.h--)))):o&&(o=me(o))&&(h=o.g[h.toString()],o=-1,h&&(o=L(h,p,E,N)),(p=o>-1?h[o]:null)&&se(p))}function se(o){if(typeof o!="number"&&o&&!o.da){var h=o.src;if(h&&h[D])j(h.i,o);else{var p=o.type,E=o.proxy;h.removeEventListener?h.removeEventListener(p,E,o.capture):h.detachEvent?h.detachEvent(ie(p),E):h.addListener&&h.removeListener&&h.removeListener(E),(p=me(h))?(j(p,o),p.h==0&&(p.src=null,h[O]=null)):re(o)}}}function ie(o){return o in q?q[o]:q[o]="on"+o}function fe(o,h){if(o.da)o=!0;else{h=new R(h,this);let p=o.listener,E=o.ha||o.src;o.fa&&se(o),o=p.call(E,h)}return o}function me(o){return o=o[O],o instanceof Ce?o:null}var xe="__closure_events_fn_"+(Math.random()*1e9>>>0);function dt(o){return typeof o=="function"?o:(o[xe]||(o[xe]=function(h){return o.handleEvent(h)}),o[xe])}function Pe(){w.call(this),this.i=new Ce(this),this.M=this,this.G=null}y(Pe,w),Pe.prototype[D]=!0,Pe.prototype.removeEventListener=function(o,h,p,E){oe(this,o,h,p,E)};function Me(o,h){var p,E=o.G;if(E)for(p=[];E;E=E.G)p.push(E);if(o=o.M,E=h.type||h,typeof h=="string")h=new _(h,o);else if(h instanceof _)h.target=h.target||o;else{var N=h;h=new _(E,o),ge(h,N)}N=!0;let U,Y;if(p)for(Y=p.length-1;Y>=0;Y--)U=h.g=p[Y],N=Oe(U,E,!0,h)&&N;if(U=h.g=o,N=Oe(U,E,!0,h)&&N,N=Oe(U,E,!1,h)&&N,p)for(Y=0;Y<p.length;Y++)U=h.g=p[Y],N=Oe(U,E,!1,h)&&N}Pe.prototype.N=function(){if(Pe.Z.N.call(this),this.i){var o=this.i;for(let h in o.g){let p=o.g[h];for(let E=0;E<p.length;E++)re(p[E]);delete o.g[h],o.h--}}this.G=null},Pe.prototype.J=function(o,h,p,E){return this.i.add(String(o),h,!1,p,E)},Pe.prototype.K=function(o,h,p,E){return this.i.add(String(o),h,!0,p,E)};function Oe(o,h,p,E){if(h=o.i.g[String(h)],!h)return!0;h=h.concat();let N=!0;for(let U=0;U<h.length;++U){let Y=h[U];if(Y&&!Y.da&&Y.capture==p){let ye=Y.listener,He=Y.ha||Y.src;Y.fa&&j(o.i,Y),N=ye.call(He,E)!==!1&&N}}return N&&!E.defaultPrevented}function Tt(o,h){if(typeof o!="function")if(o&&typeof o.handleEvent=="function")o=l(o.handleEvent,o);else throw Error("Invalid listener argument");return Number(h)>2147483647?-1:a.setTimeout(o,h||0)}function je(o){o.g=Tt(()=>{o.g=null,o.i&&(o.i=!1,je(o))},o.l);let h=o.h;o.h=null,o.m.apply(null,h)}class nt extends w{constructor(h,p){super(),this.m=h,this.l=p,this.h=null,this.i=!1,this.g=null}j(h){this.h=arguments,this.g?this.i=!0:je(this)}N(){super.N(),this.g&&(a.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function ot(o){w.call(this),this.h=o,this.g={}}y(ot,w);var Sr=[];function Ii(o){K(o.g,function(h,p){this.g.hasOwnProperty(p)&&se(h)},o),o.g={}}ot.prototype.N=function(){ot.Z.N.call(this),Ii(this)},ot.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var Ft=a.JSON.stringify,bt=a.JSON.parse,$n=class{stringify(o){return a.JSON.stringify(o,void 0)}parse(o){return a.JSON.parse(o,void 0)}};function vi(){}function Cd(){}var Ei={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function sc(){_.call(this,"d")}y(sc,_);function oc(){_.call(this,"c")}y(oc,_);var Gn={},Nd=null;function zs(){return Nd=Nd||new Pe}Gn.Ia="serverreachability";function Dd(o){_.call(this,Gn.Ia,o)}y(Dd,_);function Ti(o){let h=zs();Me(h,new Dd(h))}Gn.STAT_EVENT="statevent";function xd(o,h){_.call(this,Gn.STAT_EVENT,o),this.stat=h}y(xd,_);function at(o){let h=zs();Me(h,new xd(h,o))}Gn.Ja="timingevent";function Od(o,h){_.call(this,Gn.Ja,o),this.size=h}y(Od,_);function bi(o,h){if(typeof o!="function")throw Error("Fn must not be null and must be a function");return a.setTimeout(function(){o()},h)}function Ai(){this.g=!0}Ai.prototype.ua=function(){this.g=!1};function k_(o,h,p,E,N,U){o.info(function(){if(o.g)if(U){var Y="",ye=U.split("&");for(let Ne=0;Ne<ye.length;Ne++){var He=ye[Ne].split("=");if(He.length>1){let Ye=He[0];He=He[1];let Bt=Ye.split("_");Y=Bt.length>=2&&Bt[1]=="type"?Y+(Ye+"="+He+"&"):Y+(Ye+"=redacted&")}}}else Y=null;else Y=U;return"XMLHTTP REQ ("+E+") [attempt "+N+"]: "+h+`
`+p+`
`+Y})}function C_(o,h,p,E,N,U,Y){o.info(function(){return"XMLHTTP RESP ("+E+") [ attempt "+N+"]: "+h+`
`+p+`
`+U+" "+Y})}function Rr(o,h,p,E){o.info(function(){return"XMLHTTP TEXT ("+h+"): "+D_(o,p)+(E?" "+E:"")})}function N_(o,h){o.info(function(){return"TIMEOUT: "+h})}Ai.prototype.info=function(){};function D_(o,h){if(!o.g)return h;if(!h)return null;try{let U=JSON.parse(h);if(U){for(o=0;o<U.length;o++)if(Array.isArray(U[o])){var p=U[o];if(!(p.length<2)){var E=p[1];if(Array.isArray(E)&&!(E.length<1)){var N=E[0];if(N!="noop"&&N!="stop"&&N!="close")for(let Y=1;Y<E.length;Y++)E[Y]=""}}}}return Ft(U)}catch{return h}}var $s={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},Vd={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},Md;function ac(){}y(ac,vi),ac.prototype.g=function(){return new XMLHttpRequest},Md=new ac;function Si(o){return encodeURIComponent(String(o))}function x_(o){var h=1;o=o.split(":");let p=[];for(;h>0&&o.length;)p.push(o.shift()),h--;return o.length&&p.push(o.join(":")),p}function gn(o,h,p,E){this.j=o,this.i=h,this.l=p,this.S=E||1,this.V=new ot(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new Ld}function Ld(){this.i=null,this.g="",this.h=!1}var Fd={},cc={};function uc(o,h,p){o.M=1,o.A=Ks(Ut(h)),o.u=p,o.R=!0,Ud(o,null)}function Ud(o,h){o.F=Date.now(),Gs(o),o.B=Ut(o.A);var p=o.B,E=o.S;Array.isArray(E)||(E=[String(E)]),Xd(p.i,"t",E),o.C=0,p=o.j.L,o.h=new Ld,o.g=yf(o.j,p?h:null,!o.u),o.P>0&&(o.O=new nt(l(o.Y,o,o.g),o.P)),h=o.V,p=o.g,E=o.ba;var N="readystatechange";Array.isArray(N)||(N&&(Sr[0]=N.toString()),N=Sr);for(let U=0;U<N.length;U++){let Y=B(p,N[U],E||h.handleEvent,!1,h.h||h);if(!Y)break;h.g[Y.key]=Y}h=o.J?Q(o.J):{},o.u?(o.v||(o.v="POST"),h["Content-Type"]="application/x-www-form-urlencoded",o.g.ea(o.B,o.v,o.u,h)):(o.v="GET",o.g.ea(o.B,o.v,null,h)),Ti(),k_(o.i,o.v,o.B,o.l,o.S,o.u)}gn.prototype.ba=function(o){o=o.target;let h=this.O;h&&wn(o)==3?h.j():this.Y(o)},gn.prototype.Y=function(o){try{if(o==this.g)e:{let ye=wn(this.g),He=this.g.ya(),Ne=this.g.ca();if(!(ye<3)&&(ye!=3||this.g&&(this.h.h||this.g.la()||of(this.g)))){this.K||ye!=4||He==7||(He==8||Ne<=0?Ti(3):Ti(2)),lc(this);var h=this.g.ca();this.X=h;var p=O_(this);if(this.o=h==200,C_(this.i,this.v,this.B,this.l,this.S,ye,h),this.o){if(this.U&&!this.L){t:{if(this.g){var E,N=this.g;if((E=N.g?N.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!T(E)){var U=E;break t}}U=null}if(o=U)Rr(this.i,this.l,o,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,hc(this,o);else{this.o=!1,this.m=3,at(12),Kn(this),Ri(this);break e}}if(this.R){o=!0;let Ye;for(;!this.K&&this.C<p.length;)if(Ye=V_(this,p),Ye==cc){ye==4&&(this.m=4,at(14),o=!1),Rr(this.i,this.l,null,"[Incomplete Response]");break}else if(Ye==Fd){this.m=4,at(15),Rr(this.i,this.l,p,"[Invalid Chunk]"),o=!1;break}else Rr(this.i,this.l,Ye,null),hc(this,Ye);if(Bd(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),ye!=4||p.length!=0||this.h.h||(this.m=1,at(16),o=!1),this.o=this.o&&o,!o)Rr(this.i,this.l,p,"[Invalid Chunked Response]"),Kn(this),Ri(this);else if(p.length>0&&!this.W){this.W=!0;var Y=this.j;Y.g==this&&Y.aa&&!Y.P&&(Y.j.info("Great, no buffering proxy detected. Bytes received: "+p.length),_c(Y),Y.P=!0,at(11))}}else Rr(this.i,this.l,p,null),hc(this,p);ye==4&&Kn(this),this.o&&!this.K&&(ye==4?ff(this.j,this):(this.o=!1,Gs(this)))}else Q_(this.g),h==400&&p.indexOf("Unknown SID")>0?(this.m=3,at(12)):(this.m=0,at(13)),Kn(this),Ri(this)}}}catch{}finally{}};function O_(o){if(!Bd(o))return o.g.la();let h=of(o.g);if(h==="")return"";let p="",E=h.length,N=wn(o.g)==4;if(!o.h.i){if(typeof TextDecoder>"u")return Kn(o),Ri(o),"";o.h.i=new a.TextDecoder}for(let U=0;U<E;U++)o.h.h=!0,p+=o.h.i.decode(h[U],{stream:!(N&&U==E-1)});return h.length=0,o.h.g+=p,o.C=0,o.h.g}function Bd(o){return o.g?o.v=="GET"&&o.M!=2&&o.j.Aa:!1}function V_(o,h){var p=o.C,E=h.indexOf(`
`,p);return E==-1?cc:(p=Number(h.substring(p,E)),isNaN(p)?Fd:(E+=1,E+p>h.length?cc:(h=h.slice(E,E+p),o.C=E+p,h)))}gn.prototype.cancel=function(){this.K=!0,Kn(this)};function Gs(o){o.T=Date.now()+o.H,qd(o,o.H)}function qd(o,h){if(o.D!=null)throw Error("WatchDog timer not null");o.D=bi(l(o.aa,o),h)}function lc(o){o.D&&(a.clearTimeout(o.D),o.D=null)}gn.prototype.aa=function(){this.D=null;let o=Date.now();o-this.T>=0?(N_(this.i,this.B),this.M!=2&&(Ti(),at(17)),Kn(this),this.m=2,Ri(this)):qd(this,this.T-o)};function Ri(o){o.j.I==0||o.K||ff(o.j,o)}function Kn(o){lc(o);var h=o.O;h&&typeof h.dispose=="function"&&h.dispose(),o.O=null,Ii(o.V),o.g&&(h=o.g,o.g=null,h.abort(),h.dispose())}function hc(o,h){try{var p=o.j;if(p.I!=0&&(p.g==o||dc(p.h,o))){if(!o.L&&dc(p.h,o)&&p.I==3){try{var E=p.Ba.g.parse(h)}catch{E=null}if(Array.isArray(E)&&E.length==3){var N=E;if(N[0]==0){e:if(!p.v){if(p.g)if(p.g.F+3e3<o.F)Xs(p),Js(p);else break e;yc(p),at(18)}}else p.xa=N[1],0<p.xa-p.K&&N[2]<37500&&p.F&&p.A==0&&!p.C&&(p.C=bi(l(p.Va,p),6e3));$d(p.h)<=1&&p.ta&&(p.ta=void 0)}else Hn(p,11)}else if((o.L||p.g==o)&&Xs(p),!T(h))for(N=p.Ba.g.parse(h),h=0;h<N.length;h++){let Ne=N[h],Ye=Ne[0];if(!(Ye<=p.K))if(p.K=Ye,Ne=Ne[1],p.I==2)if(Ne[0]=="c"){p.M=Ne[1],p.ba=Ne[2];let Bt=Ne[3];Bt!=null&&(p.ka=Bt,p.j.info("VER="+p.ka));let Qn=Ne[4];Qn!=null&&(p.za=Qn,p.j.info("SVER="+p.za));let In=Ne[5];In!=null&&typeof In=="number"&&In>0&&(E=1.5*In,p.O=E,p.j.info("backChannelRequestTimeoutMs_="+E)),E=p;let vn=o.g;if(vn){let eo=vn.g?vn.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(eo){var U=E.h;U.g||eo.indexOf("spdy")==-1&&eo.indexOf("quic")==-1&&eo.indexOf("h2")==-1||(U.j=U.l,U.g=new Set,U.h&&(fc(U,U.h),U.h=null))}if(E.G){let wc=vn.g?vn.g.getResponseHeader("X-HTTP-Session-Id"):null;wc&&(E.wa=wc,Le(E.J,E.G,wc))}}p.I=3,p.l&&p.l.ra(),p.aa&&(p.T=Date.now()-o.F,p.j.info("Handshake RTT: "+p.T+"ms")),E=p;var Y=o;if(E.na=gf(E,E.L?E.ba:null,E.W),Y.L){Gd(E.h,Y);var ye=Y,He=E.O;He&&(ye.H=He),ye.D&&(lc(ye),Gs(ye)),E.g=Y}else hf(E);p.i.length>0&&Ys(p)}else Ne[0]!="stop"&&Ne[0]!="close"||Hn(p,7);else p.I==3&&(Ne[0]=="stop"||Ne[0]=="close"?Ne[0]=="stop"?Hn(p,7):gc(p):Ne[0]!="noop"&&p.l&&p.l.qa(Ne),p.A=0)}}Ti(4)}catch{}}var M_=class{constructor(o,h){this.g=o,this.map=h}};function jd(o){this.l=o||10,a.PerformanceNavigationTiming?(o=a.performance.getEntriesByType("navigation"),o=o.length>0&&(o[0].nextHopProtocol=="hq"||o[0].nextHopProtocol=="h2")):o=!!(a.chrome&&a.chrome.loadTimes&&a.chrome.loadTimes()&&a.chrome.loadTimes().wasFetchedViaSpdy),this.j=o?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function zd(o){return o.h?!0:o.g?o.g.size>=o.j:!1}function $d(o){return o.h?1:o.g?o.g.size:0}function dc(o,h){return o.h?o.h==h:o.g?o.g.has(h):!1}function fc(o,h){o.g?o.g.add(h):o.h=h}function Gd(o,h){o.h&&o.h==h?o.h=null:o.g&&o.g.has(h)&&o.g.delete(h)}jd.prototype.cancel=function(){if(this.i=Kd(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let o of this.g.values())o.cancel();this.g.clear()}};function Kd(o){if(o.h!=null)return o.i.concat(o.h.G);if(o.g!=null&&o.g.size!==0){let h=o.i;for(let p of o.g.values())h=h.concat(p.G);return h}return A(o.i)}var Wd=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function L_(o,h){if(o){o=o.split("&");for(let p=0;p<o.length;p++){let E=o[p].indexOf("="),N,U=null;E>=0?(N=o[p].substring(0,E),U=o[p].substring(E+1)):N=o[p],h(N,U?decodeURIComponent(U.replace(/\+/g," ")):"")}}}function yn(o){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let h;o instanceof yn?(this.l=o.l,Pi(this,o.j),this.o=o.o,this.g=o.g,ki(this,o.u),this.h=o.h,pc(this,Zd(o.i)),this.m=o.m):o&&(h=String(o).match(Wd))?(this.l=!1,Pi(this,h[1]||"",!0),this.o=Ci(h[2]||""),this.g=Ci(h[3]||"",!0),ki(this,h[4]),this.h=Ci(h[5]||"",!0),pc(this,h[6]||"",!0),this.m=Ci(h[7]||"")):(this.l=!1,this.i=new Di(null,this.l))}yn.prototype.toString=function(){let o=[];var h=this.j;h&&o.push(Ni(h,Hd,!0),":");var p=this.g;return(p||h=="file")&&(o.push("//"),(h=this.o)&&o.push(Ni(h,Hd,!0),"@"),o.push(Si(p).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),p=this.u,p!=null&&o.push(":",String(p))),(p=this.h)&&(this.g&&p.charAt(0)!="/"&&o.push("/"),o.push(Ni(p,p.charAt(0)=="/"?B_:U_,!0))),(p=this.i.toString())&&o.push("?",p),(p=this.m)&&o.push("#",Ni(p,j_)),o.join("")},yn.prototype.resolve=function(o){let h=Ut(this),p=!!o.j;p?Pi(h,o.j):p=!!o.o,p?h.o=o.o:p=!!o.g,p?h.g=o.g:p=o.u!=null;var E=o.h;if(p)ki(h,o.u);else if(p=!!o.h){if(E.charAt(0)!="/")if(this.g&&!this.h)E="/"+E;else{var N=h.h.lastIndexOf("/");N!=-1&&(E=h.h.slice(0,N+1)+E)}if(N=E,N==".."||N==".")E="";else if(N.indexOf("./")!=-1||N.indexOf("/.")!=-1){E=N.lastIndexOf("/",0)==0,N=N.split("/");let U=[];for(let Y=0;Y<N.length;){let ye=N[Y++];ye=="."?E&&Y==N.length&&U.push(""):ye==".."?((U.length>1||U.length==1&&U[0]!="")&&U.pop(),E&&Y==N.length&&U.push("")):(U.push(ye),E=!0)}E=U.join("/")}else E=N}return p?h.h=E:p=o.i.toString()!=="",p?pc(h,Zd(o.i)):p=!!o.m,p&&(h.m=o.m),h};function Ut(o){return new yn(o)}function Pi(o,h,p){o.j=p?Ci(h,!0):h,o.j&&(o.j=o.j.replace(/:$/,""))}function ki(o,h){if(h){if(h=Number(h),isNaN(h)||h<0)throw Error("Bad port number "+h);o.u=h}else o.u=null}function pc(o,h,p){h instanceof Di?(o.i=h,z_(o.i,o.l)):(p||(h=Ni(h,q_)),o.i=new Di(h,o.l))}function Le(o,h,p){o.i.set(h,p)}function Ks(o){return Le(o,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),o}function Ci(o,h){return o?h?decodeURI(o.replace(/%25/g,"%2525")):decodeURIComponent(o):""}function Ni(o,h,p){return typeof o=="string"?(o=encodeURI(o).replace(h,F_),p&&(o=o.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),o):null}function F_(o){return o=o.charCodeAt(0),"%"+(o>>4&15).toString(16)+(o&15).toString(16)}var Hd=/[#\/\?@]/g,U_=/[#\?:]/g,B_=/[#\?]/g,q_=/[#\?@]/g,j_=/#/g;function Di(o,h){this.h=this.g=null,this.i=o||null,this.j=!!h}function Wn(o){o.g||(o.g=new Map,o.h=0,o.i&&L_(o.i,function(h,p){o.add(decodeURIComponent(h.replace(/\+/g," ")),p)}))}n=Di.prototype,n.add=function(o,h){Wn(this),this.i=null,o=Pr(this,o);let p=this.g.get(o);return p||this.g.set(o,p=[]),p.push(h),this.h+=1,this};function Qd(o,h){Wn(o),h=Pr(o,h),o.g.has(h)&&(o.i=null,o.h-=o.g.get(h).length,o.g.delete(h))}function Jd(o,h){return Wn(o),h=Pr(o,h),o.g.has(h)}n.forEach=function(o,h){Wn(this),this.g.forEach(function(p,E){p.forEach(function(N){o.call(h,N,E,this)},this)},this)};function Yd(o,h){Wn(o);let p=[];if(typeof h=="string")Jd(o,h)&&(p=p.concat(o.g.get(Pr(o,h))));else for(o=Array.from(o.g.values()),h=0;h<o.length;h++)p=p.concat(o[h]);return p}n.set=function(o,h){return Wn(this),this.i=null,o=Pr(this,o),Jd(this,o)&&(this.h-=this.g.get(o).length),this.g.set(o,[h]),this.h+=1,this},n.get=function(o,h){return o?(o=Yd(this,o),o.length>0?String(o[0]):h):h};function Xd(o,h,p){Qd(o,h),p.length>0&&(o.i=null,o.g.set(Pr(o,h),A(p)),o.h+=p.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";let o=[],h=Array.from(this.g.keys());for(let E=0;E<h.length;E++){var p=h[E];let N=Si(p);p=Yd(this,p);for(let U=0;U<p.length;U++){let Y=N;p[U]!==""&&(Y+="="+Si(p[U])),o.push(Y)}}return this.i=o.join("&")};function Zd(o){let h=new Di;return h.i=o.i,o.g&&(h.g=new Map(o.g),h.h=o.h),h}function Pr(o,h){return h=String(h),o.j&&(h=h.toLowerCase()),h}function z_(o,h){h&&!o.j&&(Wn(o),o.i=null,o.g.forEach(function(p,E){let N=E.toLowerCase();E!=N&&(Qd(this,E),Xd(this,N,p))},o)),o.j=h}function $_(o,h){let p=new Ai;if(a.Image){let E=new Image;E.onload=g(_n,p,"TestLoadImage: loaded",!0,h,E),E.onerror=g(_n,p,"TestLoadImage: error",!1,h,E),E.onabort=g(_n,p,"TestLoadImage: abort",!1,h,E),E.ontimeout=g(_n,p,"TestLoadImage: timeout",!1,h,E),a.setTimeout(function(){E.ontimeout&&E.ontimeout()},1e4),E.src=o}else h(!1)}function G_(o,h){let p=new Ai,E=new AbortController,N=setTimeout(()=>{E.abort(),_n(p,"TestPingServer: timeout",!1,h)},1e4);fetch(o,{signal:E.signal}).then(U=>{clearTimeout(N),U.ok?_n(p,"TestPingServer: ok",!0,h):_n(p,"TestPingServer: server error",!1,h)}).catch(()=>{clearTimeout(N),_n(p,"TestPingServer: error",!1,h)})}function _n(o,h,p,E,N){try{N&&(N.onload=null,N.onerror=null,N.onabort=null,N.ontimeout=null),E(p)}catch{}}function K_(){this.g=new $n}function Ws(o){this.i=o.Sb||null,this.h=o.ab||!1}y(Ws,vi),Ws.prototype.g=function(){return new Hs(this.i,this.h)};function Hs(o,h){Pe.call(this),this.H=o,this.o=h,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}y(Hs,Pe),n=Hs.prototype,n.open=function(o,h){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=o,this.D=h,this.readyState=1,Oi(this)},n.send=function(o){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;let h={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};o&&(h.body=o),(this.H||a).fetch(new Request(this.D,h)).then(this.Pa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,xi(this)),this.readyState=0},n.Pa=function(o){if(this.g&&(this.l=o,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=o.headers,this.readyState=2,Oi(this)),this.g&&(this.readyState=3,Oi(this),this.g)))if(this.responseType==="arraybuffer")o.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof a.ReadableStream<"u"&&"body"in o){if(this.j=o.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;ef(this)}else o.text().then(this.Oa.bind(this),this.ga.bind(this))};function ef(o){o.j.read().then(o.Ma.bind(o)).catch(o.ga.bind(o))}n.Ma=function(o){if(this.g){if(this.o&&o.value)this.response.push(o.value);else if(!this.o){var h=o.value?o.value:new Uint8Array(0);(h=this.B.decode(h,{stream:!o.done}))&&(this.response=this.responseText+=h)}o.done?xi(this):Oi(this),this.readyState==3&&ef(this)}},n.Oa=function(o){this.g&&(this.response=this.responseText=o,xi(this))},n.Na=function(o){this.g&&(this.response=o,xi(this))},n.ga=function(){this.g&&xi(this)};function xi(o){o.readyState=4,o.l=null,o.j=null,o.B=null,Oi(o)}n.setRequestHeader=function(o,h){this.A.append(o,h)},n.getResponseHeader=function(o){return this.h&&this.h.get(o.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";let o=[],h=this.h.entries();for(var p=h.next();!p.done;)p=p.value,o.push(p[0]+": "+p[1]),p=h.next();return o.join(`\r
`)};function Oi(o){o.onreadystatechange&&o.onreadystatechange.call(o)}Object.defineProperty(Hs.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(o){this.m=o?"include":"same-origin"}});function tf(o){let h="";return K(o,function(p,E){h+=E,h+=":",h+=p,h+=`\r
`}),h}function mc(o,h,p){e:{for(E in p){var E=!1;break e}E=!0}E||(p=tf(p),typeof o=="string"?p!=null&&Si(p):Le(o,h,p))}function Be(o){Pe.call(this),this.headers=new Map,this.L=o||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}y(Be,Pe);var W_=/^https?$/i,H_=["POST","PUT"];n=Be.prototype,n.Fa=function(o){this.H=o},n.ea=function(o,h,p,E){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+o);h=h?h.toUpperCase():"GET",this.D=o,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():Md.g(),this.g.onreadystatechange=b(l(this.Ca,this));try{this.B=!0,this.g.open(h,String(o),!0),this.B=!1}catch(U){nf(this,U);return}if(o=p||"",p=new Map(this.headers),E)if(Object.getPrototypeOf(E)===Object.prototype)for(var N in E)p.set(N,E[N]);else if(typeof E.keys=="function"&&typeof E.get=="function")for(let U of E.keys())p.set(U,E.get(U));else throw Error("Unknown input type for opt_headers: "+String(E));E=Array.from(p.keys()).find(U=>U.toLowerCase()=="content-type"),N=a.FormData&&o instanceof a.FormData,!(Array.prototype.indexOf.call(H_,h,void 0)>=0)||E||N||p.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[U,Y]of p)this.g.setRequestHeader(U,Y);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(o),this.v=!1}catch(U){nf(this,U)}};function nf(o,h){o.h=!1,o.g&&(o.j=!0,o.g.abort(),o.j=!1),o.l=h,o.o=5,rf(o),Qs(o)}function rf(o){o.A||(o.A=!0,Me(o,"complete"),Me(o,"error"))}n.abort=function(o){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=o||7,Me(this,"complete"),Me(this,"abort"),Qs(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Qs(this,!0)),Be.Z.N.call(this)},n.Ca=function(){this.u||(this.B||this.v||this.j?sf(this):this.Xa())},n.Xa=function(){sf(this)};function sf(o){if(o.h&&typeof s<"u"){if(o.v&&wn(o)==4)setTimeout(o.Ca.bind(o),0);else if(Me(o,"readystatechange"),wn(o)==4){o.h=!1;try{let U=o.ca();e:switch(U){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var h=!0;break e;default:h=!1}var p;if(!(p=h)){var E;if(E=U===0){let Y=String(o.D).match(Wd)[1]||null;!Y&&a.self&&a.self.location&&(Y=a.self.location.protocol.slice(0,-1)),E=!W_.test(Y?Y.toLowerCase():"")}p=E}if(p)Me(o,"complete"),Me(o,"success");else{o.o=6;try{var N=wn(o)>2?o.g.statusText:""}catch{N=""}o.l=N+" ["+o.ca()+"]",rf(o)}}finally{Qs(o)}}}}function Qs(o,h){if(o.g){o.m&&(clearTimeout(o.m),o.m=null);let p=o.g;o.g=null,h||Me(o,"ready");try{p.onreadystatechange=null}catch{}}}n.isActive=function(){return!!this.g};function wn(o){return o.g?o.g.readyState:0}n.ca=function(){try{return wn(this)>2?this.g.status:-1}catch{return-1}},n.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.La=function(o){if(this.g){var h=this.g.responseText;return o&&h.indexOf(o)==0&&(h=h.substring(o.length)),bt(h)}};function of(o){try{if(!o.g)return null;if("response"in o.g)return o.g.response;switch(o.F){case"":case"text":return o.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in o.g)return o.g.mozResponseArrayBuffer}return null}catch{return null}}function Q_(o){let h={};o=(o.g&&wn(o)>=2&&o.g.getAllResponseHeaders()||"").split(`\r
`);for(let E=0;E<o.length;E++){if(T(o[E]))continue;var p=x_(o[E]);let N=p[0];if(p=p[1],typeof p!="string")continue;p=p.trim();let U=h[N]||[];h[N]=U,U.push(p)}ee(h,function(E){return E.join(", ")})}n.ya=function(){return this.o},n.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function Vi(o,h,p){return p&&p.internalChannelParams&&p.internalChannelParams[o]||h}function af(o){this.za=0,this.i=[],this.j=new Ai,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=Vi("failFast",!1,o),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=Vi("baseRetryDelayMs",5e3,o),this.Za=Vi("retryDelaySeedMs",1e4,o),this.Ta=Vi("forwardChannelMaxRetries",2,o),this.va=Vi("forwardChannelRequestTimeoutMs",2e4,o),this.ma=o&&o.xmlHttpFactory||void 0,this.Ua=o&&o.Rb||void 0,this.Aa=o&&o.useFetchStreams||!1,this.O=void 0,this.L=o&&o.supportsCrossDomainXhr||!1,this.M="",this.h=new jd(o&&o.concurrentRequestLimit),this.Ba=new K_,this.S=o&&o.fastHandshake||!1,this.R=o&&o.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=o&&o.Pb||!1,o&&o.ua&&this.j.ua(),o&&o.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&o&&o.detectBufferingProxy||!1,this.ia=void 0,o&&o.longPollingTimeout&&o.longPollingTimeout>0&&(this.ia=o.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}n=af.prototype,n.ka=8,n.I=1,n.connect=function(o,h,p,E){at(0),this.W=o,this.H=h||{},p&&E!==void 0&&(this.H.OSID=p,this.H.OAID=E),this.F=this.X,this.J=gf(this,null,this.W),Ys(this)};function gc(o){if(cf(o),o.I==3){var h=o.V++,p=Ut(o.J);if(Le(p,"SID",o.M),Le(p,"RID",h),Le(p,"TYPE","terminate"),Mi(o,p),h=new gn(o,o.j,h),h.M=2,h.A=Ks(Ut(p)),p=!1,a.navigator&&a.navigator.sendBeacon)try{p=a.navigator.sendBeacon(h.A.toString(),"")}catch{}!p&&a.Image&&(new Image().src=h.A,p=!0),p||(h.g=yf(h.j,null),h.g.ea(h.A)),h.F=Date.now(),Gs(h)}mf(o)}function Js(o){o.g&&(_c(o),o.g.cancel(),o.g=null)}function cf(o){Js(o),o.v&&(a.clearTimeout(o.v),o.v=null),Xs(o),o.h.cancel(),o.m&&(typeof o.m=="number"&&a.clearTimeout(o.m),o.m=null)}function Ys(o){if(!zd(o.h)&&!o.m){o.m=!0;var h=o.Ea;M||d(),I||(M(),I=!0),m.add(h,o),o.D=0}}function J_(o,h){return $d(o.h)>=o.h.j-(o.m?1:0)?!1:o.m?(o.i=h.G.concat(o.i),!0):o.I==1||o.I==2||o.D>=(o.Sa?0:o.Ta)?!1:(o.m=bi(l(o.Ea,o,h),pf(o,o.D)),o.D++,!0)}n.Ea=function(o){if(this.m)if(this.m=null,this.I==1){if(!o){this.V=Math.floor(Math.random()*1e5),o=this.V++;let N=new gn(this,this.j,o),U=this.o;if(this.U&&(U?(U=Q(U),ge(U,this.U)):U=this.U),this.u!==null||this.R||(N.J=U,U=null),this.S)e:{for(var h=0,p=0;p<this.i.length;p++){t:{var E=this.i[p];if("__data__"in E.map&&(E=E.map.__data__,typeof E=="string")){E=E.length;break t}E=void 0}if(E===void 0)break;if(h+=E,h>4096){h=p;break e}if(h===4096||p===this.i.length-1){h=p+1;break e}}h=1e3}else h=1e3;h=lf(this,N,h),p=Ut(this.J),Le(p,"RID",o),Le(p,"CVER",22),this.G&&Le(p,"X-HTTP-Session-Id",this.G),Mi(this,p),U&&(this.R?h="headers="+Si(tf(U))+"&"+h:this.u&&mc(p,this.u,U)),fc(this.h,N),this.Ra&&Le(p,"TYPE","init"),this.S?(Le(p,"$req",h),Le(p,"SID","null"),N.U=!0,uc(N,p,null)):uc(N,p,h),this.I=2}}else this.I==3&&(o?uf(this,o):this.i.length==0||zd(this.h)||uf(this))};function uf(o,h){var p;h?p=h.l:p=o.V++;let E=Ut(o.J);Le(E,"SID",o.M),Le(E,"RID",p),Le(E,"AID",o.K),Mi(o,E),o.u&&o.o&&mc(E,o.u,o.o),p=new gn(o,o.j,p,o.D+1),o.u===null&&(p.J=o.o),h&&(o.i=h.G.concat(o.i)),h=lf(o,p,1e3),p.H=Math.round(o.va*.5)+Math.round(o.va*.5*Math.random()),fc(o.h,p),uc(p,E,h)}function Mi(o,h){o.H&&K(o.H,function(p,E){Le(h,E,p)}),o.l&&K({},function(p,E){Le(h,E,p)})}function lf(o,h,p){p=Math.min(o.i.length,p);let E=o.l?l(o.l.Ka,o.l,o):null;e:{var N=o.i;let ye=-1;for(;;){let He=["count="+p];ye==-1?p>0?(ye=N[0].g,He.push("ofs="+ye)):ye=0:He.push("ofs="+ye);let Ne=!0;for(let Ye=0;Ye<p;Ye++){var U=N[Ye].g;let Bt=N[Ye].map;if(U-=ye,U<0)ye=Math.max(0,N[Ye].g-100),Ne=!1;else try{U="req"+U+"_"||"";try{var Y=Bt instanceof Map?Bt:Object.entries(Bt);for(let[Qn,In]of Y){let vn=In;c(In)&&(vn=Ft(In)),He.push(U+Qn+"="+encodeURIComponent(vn))}}catch(Qn){throw He.push(U+"type="+encodeURIComponent("_badmap")),Qn}}catch{E&&E(Bt)}}if(Ne){Y=He.join("&");break e}}Y=void 0}return o=o.i.splice(0,p),h.G=o,Y}function hf(o){if(!o.g&&!o.v){o.Y=1;var h=o.Da;M||d(),I||(M(),I=!0),m.add(h,o),o.A=0}}function yc(o){return o.g||o.v||o.A>=3?!1:(o.Y++,o.v=bi(l(o.Da,o),pf(o,o.A)),o.A++,!0)}n.Da=function(){if(this.v=null,df(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var o=4*this.T;this.j.info("BP detection timer enabled: "+o),this.B=bi(l(this.Wa,this),o)}},n.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,at(10),Js(this),df(this))};function _c(o){o.B!=null&&(a.clearTimeout(o.B),o.B=null)}function df(o){o.g=new gn(o,o.j,"rpc",o.Y),o.u===null&&(o.g.J=o.o),o.g.P=0;var h=Ut(o.na);Le(h,"RID","rpc"),Le(h,"SID",o.M),Le(h,"AID",o.K),Le(h,"CI",o.F?"0":"1"),!o.F&&o.ia&&Le(h,"TO",o.ia),Le(h,"TYPE","xmlhttp"),Mi(o,h),o.u&&o.o&&mc(h,o.u,o.o),o.O&&(o.g.H=o.O);var p=o.g;o=o.ba,p.M=1,p.A=Ks(Ut(h)),p.u=null,p.R=!0,Ud(p,o)}n.Va=function(){this.C!=null&&(this.C=null,Js(this),yc(this),at(19))};function Xs(o){o.C!=null&&(a.clearTimeout(o.C),o.C=null)}function ff(o,h){var p=null;if(o.g==h){Xs(o),_c(o),o.g=null;var E=2}else if(dc(o.h,h))p=h.G,Gd(o.h,h),E=1;else return;if(o.I!=0){if(h.o)if(E==1){p=h.u?h.u.length:0,h=Date.now()-h.F;var N=o.D;E=zs(),Me(E,new Od(E,p)),Ys(o)}else hf(o);else if(N=h.m,N==3||N==0&&h.X>0||!(E==1&&J_(o,h)||E==2&&yc(o)))switch(p&&p.length>0&&(h=o.h,h.i=h.i.concat(p)),N){case 1:Hn(o,5);break;case 4:Hn(o,10);break;case 3:Hn(o,6);break;default:Hn(o,2)}}}function pf(o,h){let p=o.Qa+Math.floor(Math.random()*o.Za);return o.isActive()||(p*=2),p*h}function Hn(o,h){if(o.j.info("Error code "+h),h==2){var p=l(o.bb,o),E=o.Ua;let N=!E;E=new yn(E||"//www.google.com/images/cleardot.gif"),a.location&&a.location.protocol=="http"||Pi(E,"https"),Ks(E),N?$_(E.toString(),p):G_(E.toString(),p)}else at(2);o.I=0,o.l&&o.l.pa(h),mf(o),cf(o)}n.bb=function(o){o?(this.j.info("Successfully pinged google.com"),at(2)):(this.j.info("Failed to ping google.com"),at(1))};function mf(o){if(o.I=0,o.ja=[],o.l){let h=Kd(o.h);(h.length!=0||o.i.length!=0)&&(S(o.ja,h),S(o.ja,o.i),o.h.i.length=0,A(o.i),o.i.length=0),o.l.oa()}}function gf(o,h,p){var E=p instanceof yn?Ut(p):new yn(p);if(E.g!="")h&&(E.g=h+"."+E.g),ki(E,E.u);else{var N=a.location;E=N.protocol,h=h?h+"."+N.hostname:N.hostname,N=+N.port;let U=new yn(null);E&&Pi(U,E),h&&(U.g=h),N&&ki(U,N),p&&(U.h=p),E=U}return p=o.G,h=o.wa,p&&h&&Le(E,p,h),Le(E,"VER",o.ka),Mi(o,E),E}function yf(o,h,p){if(h&&!o.L)throw Error("Can't create secondary domain capable XhrIo object.");return h=o.Aa&&!o.ma?new Be(new Ws({ab:p})):new Be(o.ma),h.Fa(o.L),h}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function _f(){}n=_f.prototype,n.ra=function(){},n.qa=function(){},n.pa=function(){},n.oa=function(){},n.isActive=function(){return!0},n.Ka=function(){};function Zs(){}Zs.prototype.g=function(o,h){return new ft(o,h)};function ft(o,h){Pe.call(this),this.g=new af(h),this.l=o,this.h=h&&h.messageUrlParams||null,o=h&&h.messageHeaders||null,h&&h.clientProtocolHeaderRequired&&(o?o["X-Client-Protocol"]="webchannel":o={"X-Client-Protocol":"webchannel"}),this.g.o=o,o=h&&h.initMessageHeaders||null,h&&h.messageContentType&&(o?o["X-WebChannel-Content-Type"]=h.messageContentType:o={"X-WebChannel-Content-Type":h.messageContentType}),h&&h.sa&&(o?o["X-WebChannel-Client-Profile"]=h.sa:o={"X-WebChannel-Client-Profile":h.sa}),this.g.U=o,(o=h&&h.Qb)&&!T(o)&&(this.g.u=o),this.A=h&&h.supportsCrossDomainXhr||!1,this.v=h&&h.sendRawJson||!1,(h=h&&h.httpSessionIdParam)&&!T(h)&&(this.g.G=h,o=this.h,o!==null&&h in o&&(o=this.h,h in o&&delete o[h])),this.j=new kr(this)}y(ft,Pe),ft.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},ft.prototype.close=function(){gc(this.g)},ft.prototype.o=function(o){var h=this.g;if(typeof o=="string"){var p={};p.__data__=o,o=p}else this.v&&(p={},p.__data__=Ft(o),o=p);h.i.push(new M_(h.Ya++,o)),h.I==3&&Ys(h)},ft.prototype.N=function(){this.g.l=null,delete this.j,gc(this.g),delete this.g,ft.Z.N.call(this)};function wf(o){sc.call(this),o.__headers__&&(this.headers=o.__headers__,this.statusCode=o.__status__,delete o.__headers__,delete o.__status__);var h=o.__sm__;if(h){e:{for(let p in h){o=p;break e}o=void 0}(this.i=o)&&(o=this.i,h=h!==null&&o in h?h[o]:void 0),this.data=h}else this.data=o}y(wf,sc);function If(){oc.call(this),this.status=1}y(If,oc);function kr(o){this.g=o}y(kr,_f),kr.prototype.ra=function(){Me(this.g,"a")},kr.prototype.qa=function(o){Me(this.g,new wf(o))},kr.prototype.pa=function(o){Me(this.g,new If)},kr.prototype.oa=function(){Me(this.g,"b")},Zs.prototype.createWebChannel=Zs.prototype.g,ft.prototype.send=ft.prototype.o,ft.prototype.open=ft.prototype.m,ft.prototype.close=ft.prototype.close,ku=tn.createWebChannelTransport=function(){return new Zs},Pu=tn.getStatEventTarget=function(){return zs()},Ru=tn.Event=Gn,Mo=tn.Stat={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},$s.NO_ERROR=0,$s.TIMEOUT=8,$s.HTTP_ERROR=6,ss=tn.ErrorCode=$s,Vd.COMPLETE="complete",Su=tn.EventType=Vd,Cd.EventType=Ei,Ei.OPEN="a",Ei.CLOSE="b",Ei.ERROR="c",Ei.MESSAGE="d",Pe.prototype.listen=Pe.prototype.J,Fr=tn.WebChannel=Cd,Vv=tn.FetchXmlHttpFactory=Ws,Be.prototype.listenOnce=Be.prototype.K,Be.prototype.getLastError=Be.prototype.Ha,Be.prototype.getLastErrorCode=Be.prototype.ya,Be.prototype.getStatus=Be.prototype.ca,Be.prototype.getResponseJson=Be.prototype.La,Be.prototype.getResponseText=Be.prototype.la,Be.prototype.send=Be.prototype.ea,Be.prototype.setWithCredentials=Be.prototype.Fa,Au=tn.XhrIo=Be}).apply(typeof Vo<"u"?Vo:typeof self<"u"?self:typeof window<"u"?window:{});var Bp="@firebase/firestore",qp="4.9.2";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var lr=new En("@firebase/firestore");function Ur(){return lr.logLevel}function ne(n,...e){if(lr.logLevel<=we.DEBUG){let t=e.map(Ih);lr.debug(`Firestore (${li}): ${n}`,...t)}}function rn(n,...e){if(lr.logLevel<=we.ERROR){let t=e.map(Ih);lr.error(`Firestore (${li}): ${n}`,...t)}}function Kr(n,...e){if(lr.logLevel<=we.WARN){let t=e.map(Ih);lr.warn(`Firestore (${li}): ${n}`,...t)}}function Ih(n){if(typeof n=="string")return n;try{/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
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
 */function ae(n,e,t){let r="Unexpected state";typeof e=="string"?r=e:t=e,Nm(n,r,t)}function Nm(n,e,t){let r=`FIRESTORE (${li}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{r+=" CONTEXT: "+JSON.stringify(t)}catch{r+=" CONTEXT: "+t}throw rn(r),new Error(r)}function be(n,e,t,r){let i="Unexpected state";typeof t=="string"?i=t:r=t,n||Nm(e,i,r)}function de(n,e){return n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var z={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},Z=class extends pt{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var zo=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},Ou=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(Ze.UNAUTHENTICATED)))}shutdown(){}},Vu=class{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable((()=>t(this.token.user)))}shutdown(){this.changeListener=null}},Mu=class{constructor(e){this.t=e,this.currentUser=Ze.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){be(this.o===void 0,42304);let r=this.i,i=u=>this.i!==r?(r=this.i,t(u)):Promise.resolve(),s=new kt;this.o=()=>{this.i++,this.currentUser=this.u(),s.resolve(),s=new kt,e.enqueueRetryable((()=>i(this.currentUser)))};let a=()=>{let u=s;e.enqueueRetryable((async()=>{await u.promise,await i(this.currentUser)}))},c=u=>{ne("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.o&&(this.auth.addAuthTokenListener(this.o),a())};this.t.onInit((u=>c(u))),setTimeout((()=>{if(!this.auth){let u=this.t.getImmediate({optional:!0});u?c(u):(ne("FirebaseAuthCredentialsProvider","Auth not yet detected"),s.resolve(),s=new kt)}}),0),a()}getToken(){let e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then((r=>this.i!==e?(ne("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(be(typeof r.accessToken=="string",31837,{l:r}),new zo(r.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){let e=this.auth&&this.auth.getUid();return be(e===null||typeof e=="string",2055,{h:e}),new Ze(e)}},Lu=class{constructor(e,t,r){this.P=e,this.T=t,this.I=r,this.type="FirstParty",this.user=Ze.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);let e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}},Fu=class{constructor(e,t,r){this.P=e,this.T=t,this.I=r}getToken(){return Promise.resolve(new Lu(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable((()=>t(Ze.FIRST_PARTY)))}shutdown(){}invalidateToken(){}},$o=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},Uu=class{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,St(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){be(this.o===void 0,3512);let r=s=>{s.error!=null&&ne("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${s.error.message}`);let a=s.token!==this.m;return this.m=s.token,ne("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(s.token):Promise.resolve()};this.o=s=>{e.enqueueRetryable((()=>r(s)))};let i=s=>{ne("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=s,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit((s=>i(s))),setTimeout((()=>{if(!this.appCheck){let s=this.V.getImmediate({optional:!0});s?i(s):ne("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.p)return Promise.resolve(new $o(this.p));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((t=>t?(be(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new $o(t.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Mv(n){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let r=0;r<n;r++)t[r]=Math.floor(256*Math.random());return t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fs=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),r="";for(;r.length<20;){let i=Mv(40);for(let s=0;s<i.length;++s)r.length<20&&i[s]<t&&(r+=e.charAt(i[s]%62))}return r}};function Ie(n,e){return n<e?-1:n>e?1:0}function Bu(n,e){let t=Math.min(n.length,e.length);for(let r=0;r<t;r++){let i=n.charAt(r),s=e.charAt(r);if(i!==s)return Cu(i)===Cu(s)?Ie(i,s):Cu(i)?1:-1}return Ie(n.length,e.length)}var Lv=55296,Fv=57343;function Cu(n){let e=n.charCodeAt(0);return e>=Lv&&e<=Fv}function Wr(n,e,t){return n.length===e.length&&n.every(((r,i)=>t(r,e[i])))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jp="__name__",Go=class n{constructor(e,t,r){t===void 0?t=0:t>e.length&&ae(637,{offset:t,range:e.length}),r===void 0?r=e.length-t:r>e.length-t&&ae(1746,{length:r,range:e.length-t}),this.segments=e,this.offset=t,this.len=r}get length(){return this.len}isEqual(e){return n.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof n?e.forEach((r=>{t.push(r)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,r=this.limit();t<r;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let r=Math.min(e.length,t.length);for(let i=0;i<r;i++){let s=n.compareSegments(e.get(i),t.get(i));if(s!==0)return s}return Ie(e.length,t.length)}static compareSegments(e,t){let r=n.isNumericId(e),i=n.isNumericId(t);return r&&!i?-1:!r&&i?1:r&&i?n.extractNumericId(e).compare(n.extractNumericId(t)):Bu(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return en.fromString(e.substring(4,e.length-2))}},Ve=class n extends Go{construct(e,t,r){return new n(e,t,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let r of e){if(r.indexOf("//")>=0)throw new Z(z.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);t.push(...r.split("/").filter((i=>i.length>0)))}return new n(t)}static emptyPath(){return new n([])}},Uv=/^[_a-zA-Z][_a-zA-Z0-9]*$/,gt=class n extends Go{construct(e,t,r){return new n(e,t,r)}static isValidIdentifier(e){return Uv.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),n.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===jp}static keyField(){return new n([jp])}static fromServerFormat(e){let t=[],r="",i=0,s=()=>{if(r.length===0)throw new Z(z.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(r),r=""},a=!1;for(;i<e.length;){let c=e[i];if(c==="\\"){if(i+1===e.length)throw new Z(z.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let u=e[i+1];if(u!=="\\"&&u!=="."&&u!=="`")throw new Z(z.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=u,i+=2}else c==="`"?(a=!a,i++):c!=="."||a?(r+=c,i++):(s(),i++)}if(s(),a)throw new Z(z.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new n(t)}static emptyPath(){return new n([])}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */function Dm(n,e,t){if(!t)throw new Z(z.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function Bv(n,e,t,r){if(e===!0&&r===!0)throw new Z(z.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function zp(n){if(!ce.isDocumentKey(n))throw new Z(z.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function $p(n){if(ce.isDocumentKey(n))throw new Z(z.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function xm(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function ba(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{let e=(function(r){return r.constructor?r.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":ae(12329,{type:typeof n})}function Ct(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new Z(z.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=ba(n);throw new Z(z.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}/**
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
 */function We(n,e){let t={typeString:n};return e&&(t.value=e),t}function Ps(n,e){if(!xm(n))throw new Z(z.INVALID_ARGUMENT,"JSON must be an object");let t;for(let r in e)if(e[r]){let i=e[r].typeString,s="value"in e[r]?{value:e[r].value}:void 0;if(!(r in n)){t=`JSON missing required field: '${r}'`;break}let a=n[r];if(i&&typeof a!==i){t=`JSON field '${r}' must be a ${i}.`;break}if(s!==void 0&&a!==s.value){t=`Expected '${r}' field to equal '${s.value}'`;break}}if(t)throw new Z(z.INVALID_ARGUMENT,t);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Gp=-62135596800,Kp=1e6,ke=class n{static now(){return n.fromMillis(Date.now())}static fromDate(e){return n.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),r=Math.floor((e-1e3*t)*Kp);return new n(t,r)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new Z(z.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new Z(z.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<Gp)throw new Z(z.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new Z(z.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Kp}_compareTo(e){return this.seconds===e.seconds?Ie(this.nanoseconds,e.nanoseconds):Ie(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:n._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Ps(e,n._jsonSchema))return new n(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-Gp;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};ke._jsonSchemaVersion="firestore/timestamp/1.0",ke._jsonSchema={type:We("string",ke._jsonSchemaVersion),seconds:We("number"),nanoseconds:We("number")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var le=class n{static fromTimestamp(e){return new n(e)}static min(){return new n(new ke(0,0))}static max(){return new n(new ke(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};/**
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
 */var ps=-1,qu=class{constructor(e,t,r,i){this.indexId=e,this.collectionGroup=t,this.fields=r,this.indexState=i}};qu.UNKNOWN_ID=-1;function qv(n,e){let t=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,i=le.fromTimestamp(r===1e9?new ke(t+1,0):new ke(t,r));return new hr(i,ce.empty(),e)}function jv(n){return new hr(n.readTime,n.key,ps)}var hr=class n{constructor(e,t,r){this.readTime=e,this.documentKey=t,this.largestBatchId=r}static min(){return new n(le.min(),ce.empty(),ps)}static max(){return new n(le.max(),ce.empty(),ps)}};function zv(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=ce.comparator(n.documentKey,e.documentKey),t!==0?t:Ie(n.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $v="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",ju=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function hi(n){if(n.code!==z.FAILED_PRECONDITION||n.message!==$v)throw n;ne("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var G=class n{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)}),(t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)}))}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&ae(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new n(((r,i)=>{this.nextCallback=s=>{this.wrapSuccess(e,s).next(r,i)},this.catchCallback=s=>{this.wrapFailure(t,s).next(r,i)}}))}toPromise(){return new Promise(((e,t)=>{this.next(e,t)}))}wrapUserFunction(e){try{let t=e();return t instanceof n?t:n.resolve(t)}catch(t){return n.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction((()=>e(t))):n.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction((()=>e(t))):n.reject(t)}static resolve(e){return new n(((t,r)=>{t(e)}))}static reject(e){return new n(((t,r)=>{r(e)}))}static waitFor(e){return new n(((t,r)=>{let i=0,s=0,a=!1;e.forEach((c=>{++i,c.next((()=>{++s,a&&s===i&&t()}),(u=>r(u)))})),a=!0,s===i&&t()}))}static or(e){let t=n.resolve(!1);for(let r of e)t=t.next((i=>i?n.resolve(i):r()));return t}static forEach(e,t){let r=[];return e.forEach(((i,s)=>{r.push(t.call(this,i,s))})),this.waitFor(r)}static mapArray(e,t){return new n(((r,i)=>{let s=e.length,a=new Array(s),c=0;for(let u=0;u<s;u++){let l=u;t(e[l]).next((g=>{a[l]=g,++c,c===s&&r(a)}),(g=>i(g)))}}))}static doWhile(e,t){return new n(((r,i)=>{let s=()=>{e()===!0?t().next((()=>{s()}),i):r()};s()}))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Gv(n){let e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function di(n){return n.name==="IndexedDbTransactionError"}/**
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
 */var vh=-1;function ks(n){return n==null}function ms(n){return n===0&&1/n==-1/0}function Kv(n){return typeof n=="number"&&Number.isInteger(n)&&!ms(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Om="";function Wv(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=Wp(e)),e=Hv(n.get(t),e);return Wp(e)}function Hv(n,e){let t=e,r=n.length;for(let i=0;i<r;i++){let s=n.charAt(i);switch(s){case"\0":t+="";break;case Om:t+="";break;default:t+=s}}return t}function Wp(n){return n+Om+""}/**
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
 */var Qv="remoteDocuments",Vm="owner";var Mm="mutationQueues";var Lm="mutations";/**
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
 */var Fm="documentMutations",Jv="remoteDocumentsV14";var Um="remoteDocumentGlobal";var Bm="targets";var qm="targetDocuments";var jm="targetGlobal",zm="collectionParents";var $m="clientMetadata";var Gm="bundles";var Km="namedQueries";var Yv="indexConfiguration";var Xv="indexState";var Zv="indexEntries";var Wm="documentOverlays";var eE="globals";var tE=[Mm,Lm,Fm,Qv,Bm,Vm,jm,qm,$m,Um,zm,Gm,Km],BA=[...tE,Wm],nE=[Mm,Lm,Fm,Jv,Bm,Vm,jm,qm,$m,Um,zm,Gm,Km,Wm],rE=nE,iE=[...rE,Yv,Xv,Zv];var qA=[...iE,eE];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */function Hp(n){let e=0;for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function Mn(n,e){for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function Hm(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qe=class n{constructor(e,t){this.comparator=e,this.root=t||zt.EMPTY}insert(e,t){return new n(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,zt.BLACK,null,null))}remove(e){return new n(this.comparator,this.root.remove(e,this.comparator).copy(null,null,zt.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let r=this.comparator(e,t.key);if(r===0)return t.value;r<0?t=t.left:r>0&&(t=t.right)}return null}indexOf(e){let t=0,r=this.root;for(;!r.isEmpty();){let i=this.comparator(e,r.key);if(i===0)return t+r.left.size;i<0?r=r.left:(t+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((t,r)=>(e(t,r),!1)))}toString(){let e=[];return this.inorderTraversal(((t,r)=>(e.push(`${t}:${r}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new zr(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new zr(this.root,e,this.comparator,!1)}getReverseIterator(){return new zr(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new zr(this.root,e,this.comparator,!0)}},zr=class{constructor(e,t,r,i){this.isReverse=i,this.nodeStack=[];let s=1;for(;!e.isEmpty();)if(s=t?r(e.key,t):1,t&&i&&(s*=-1),s<0)e=this.isReverse?e.left:e.right;else{if(s===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},zt=class n{constructor(e,t,r,i,s){this.key=e,this.value=t,this.color=r??n.RED,this.left=i??n.EMPTY,this.right=s??n.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,r,i,s){return new n(e??this.key,t??this.value,r??this.color,i??this.left,s??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,r){let i=this,s=r(e,i.key);return i=s<0?i.copy(null,null,null,i.left.insert(e,t,r),null):s===0?i.copy(null,t,null,null,null):i.copy(null,null,null,null,i.right.insert(e,t,r)),i.fixUp()}removeMin(){if(this.left.isEmpty())return n.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let r,i=this;if(t(e,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(e,t),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),t(e,i.key)===0){if(i.right.isEmpty())return n.EMPTY;r=i.right.min(),i=i.copy(r.key,r.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(e,t))}return i.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,n.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,n.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw ae(43730,{key:this.key,value:this.value});if(this.right.isRed())throw ae(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw ae(27949);return e+(this.isRed()?0:1)}};zt.EMPTY=null,zt.RED=!0,zt.BLACK=!1;zt.EMPTY=new class{constructor(){this.size=0}get key(){throw ae(57766)}get value(){throw ae(16141)}get color(){throw ae(16727)}get left(){throw ae(29726)}get right(){throw ae(36894)}copy(e,t,r,i,s){return this}insert(e,t,r){return new zt(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var et=class n{constructor(e){this.comparator=e,this.data=new qe(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((t,r)=>(e(t),!1)))}forEachInRange(e,t){let r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){let i=r.getNext();if(this.comparator(i.key,e[1])>=0)return;t(i.key)}}forEachWhile(e,t){let r;for(r=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new Ko(this.data.getIterator())}getIteratorFrom(e){return new Ko(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach((r=>{t=t.add(r)})),t}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.data.getIterator(),r=e.data.getIterator();for(;t.hasNext();){let i=t.getNext().key,s=r.getNext().key;if(this.comparator(i,s)!==0)return!1}return!0}toArray(){let e=[];return this.forEach((t=>{e.push(t)})),e}toString(){let e=[];return this.forEach((t=>e.push(t))),"SortedSet("+e.toString()+")"}copy(e){let t=new n(this.comparator);return t.data=e,t}},Ko=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var Wo=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var st=class n{constructor(e){this.binaryString=e}static fromBase64String(e){let t=(function(i){try{return atob(i)}catch(s){throw typeof DOMException<"u"&&s instanceof DOMException?new Wo("Invalid base64 string: "+s):s}})(e);return new n(t)}static fromUint8Array(e){let t=(function(i){let s="";for(let a=0;a<i.length;++a)s+=String.fromCharCode(i[a]);return s})(e);return new n(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){let r=new Uint8Array(t.length);for(let i=0;i<t.length;i++)r[i]=t.charCodeAt(i);return r})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return Ie(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};st.EMPTY_BYTE_STRING=new st("");var sE=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function sn(n){if(be(!!n,39018),typeof n=="string"){let e=0,t=sE.exec(n);if(be(!!t,46558,{timestamp:n}),t[1]){let i=t[1];i=(i+"000000000").substr(0,9),e=Number(i)}let r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:Ue(n.seconds),nanos:Ue(n.nanos)}}function Ue(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function on(n){return typeof n=="string"?st.fromBase64String(n):st.fromUint8Array(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qm="server_timestamp",Jm="__type__",Ym="__previous_value__",Xm="__local_write_time__";function Eh(n){return(n?.mapValue?.fields||{})[Jm]?.stringValue===Qm}function Aa(n){let e=n.mapValue.fields[Ym];return Eh(e)?Aa(e):e}function gs(n){let e=sn(n.mapValue.fields[Xm].timestampValue);return new ke(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zu=class{constructor(e,t,r,i,s,a,c,u,l,g){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=i,this.ssl=s,this.forceLongPolling=a,this.autoDetectLongPolling=c,this.longPollingOptions=u,this.useFetchStreams=l,this.isUsingEmulator=g}},Ho="(default)",Qo=class n{constructor(e,t){this.projectId=e,this.database=t||Ho}static empty(){return new n("","")}get isDefaultDatabase(){return this.database===Ho}isEqual(e){return e instanceof n&&e.projectId===this.projectId&&e.database===this.database}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Th="__type__",Zm="__max__",Lo={mapValue:{fields:{__type__:{stringValue:Zm}}}},bh="__vector__",Qr="value";function Dn(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?Eh(n)?4:tg(n)?9007199254740991:eg(n)?10:11:ae(28295,{value:n})}function Gt(n,e){if(n===e)return!0;let t=Dn(n);if(t!==Dn(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return gs(n).isEqual(gs(e));case 3:return(function(i,s){if(typeof i.timestampValue=="string"&&typeof s.timestampValue=="string"&&i.timestampValue.length===s.timestampValue.length)return i.timestampValue===s.timestampValue;let a=sn(i.timestampValue),c=sn(s.timestampValue);return a.seconds===c.seconds&&a.nanos===c.nanos})(n,e);case 5:return n.stringValue===e.stringValue;case 6:return(function(i,s){return on(i.bytesValue).isEqual(on(s.bytesValue))})(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return(function(i,s){return Ue(i.geoPointValue.latitude)===Ue(s.geoPointValue.latitude)&&Ue(i.geoPointValue.longitude)===Ue(s.geoPointValue.longitude)})(n,e);case 2:return(function(i,s){if("integerValue"in i&&"integerValue"in s)return Ue(i.integerValue)===Ue(s.integerValue);if("doubleValue"in i&&"doubleValue"in s){let a=Ue(i.doubleValue),c=Ue(s.doubleValue);return a===c?ms(a)===ms(c):isNaN(a)&&isNaN(c)}return!1})(n,e);case 9:return Wr(n.arrayValue.values||[],e.arrayValue.values||[],Gt);case 10:case 11:return(function(i,s){let a=i.mapValue.fields||{},c=s.mapValue.fields||{};if(Hp(a)!==Hp(c))return!1;for(let u in a)if(a.hasOwnProperty(u)&&(c[u]===void 0||!Gt(a[u],c[u])))return!1;return!0})(n,e);default:return ae(52216,{left:n})}}function ys(n,e){return(n.values||[]).find((t=>Gt(t,e)))!==void 0}function Jr(n,e){if(n===e)return 0;let t=Dn(n),r=Dn(e);if(t!==r)return Ie(t,r);switch(t){case 0:case 9007199254740991:return 0;case 1:return Ie(n.booleanValue,e.booleanValue);case 2:return(function(s,a){let c=Ue(s.integerValue||s.doubleValue),u=Ue(a.integerValue||a.doubleValue);return c<u?-1:c>u?1:c===u?0:isNaN(c)?isNaN(u)?0:-1:1})(n,e);case 3:return Qp(n.timestampValue,e.timestampValue);case 4:return Qp(gs(n),gs(e));case 5:return Bu(n.stringValue,e.stringValue);case 6:return(function(s,a){let c=on(s),u=on(a);return c.compareTo(u)})(n.bytesValue,e.bytesValue);case 7:return(function(s,a){let c=s.split("/"),u=a.split("/");for(let l=0;l<c.length&&l<u.length;l++){let g=Ie(c[l],u[l]);if(g!==0)return g}return Ie(c.length,u.length)})(n.referenceValue,e.referenceValue);case 8:return(function(s,a){let c=Ie(Ue(s.latitude),Ue(a.latitude));return c!==0?c:Ie(Ue(s.longitude),Ue(a.longitude))})(n.geoPointValue,e.geoPointValue);case 9:return Jp(n.arrayValue,e.arrayValue);case 10:return(function(s,a){let c=s.fields||{},u=a.fields||{},l=c[Qr]?.arrayValue,g=u[Qr]?.arrayValue,y=Ie(l?.values?.length||0,g?.values?.length||0);return y!==0?y:Jp(l,g)})(n.mapValue,e.mapValue);case 11:return(function(s,a){if(s===Lo.mapValue&&a===Lo.mapValue)return 0;if(s===Lo.mapValue)return 1;if(a===Lo.mapValue)return-1;let c=s.fields||{},u=Object.keys(c),l=a.fields||{},g=Object.keys(l);u.sort(),g.sort();for(let y=0;y<u.length&&y<g.length;++y){let b=Bu(u[y],g[y]);if(b!==0)return b;let A=Jr(c[u[y]],l[g[y]]);if(A!==0)return A}return Ie(u.length,g.length)})(n.mapValue,e.mapValue);default:throw ae(23264,{he:t})}}function Qp(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return Ie(n,e);let t=sn(n),r=sn(e),i=Ie(t.seconds,r.seconds);return i!==0?i:Ie(t.nanos,r.nanos)}function Jp(n,e){let t=n.values||[],r=e.values||[];for(let i=0;i<t.length&&i<r.length;++i){let s=Jr(t[i],r[i]);if(s)return s}return Ie(t.length,r.length)}function Yr(n){return $u(n)}function $u(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(t){let r=sn(t);return`time(${r.seconds},${r.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(t){return on(t).toBase64()})(n.bytesValue):"referenceValue"in n?(function(t){return ce.fromName(t).toString()})(n.referenceValue):"geoPointValue"in n?(function(t){return`geo(${t.latitude},${t.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(t){let r="[",i=!0;for(let s of t.values||[])i?i=!1:r+=",",r+=$u(s);return r+"]"})(n.arrayValue):"mapValue"in n?(function(t){let r=Object.keys(t.fields||{}).sort(),i="{",s=!0;for(let a of r)s?s=!1:i+=",",i+=`${a}:${$u(t.fields[a])}`;return i+"}"})(n.mapValue):ae(61005,{value:n})}function Bo(n){switch(Dn(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:let e=Aa(n);return e?16+Bo(e):16;case 5:return 2*n.stringValue.length;case 6:return on(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return(function(r){return(r.values||[]).reduce(((i,s)=>i+Bo(s)),0)})(n.arrayValue);case 10:case 11:return(function(r){let i=0;return Mn(r.fields,((s,a)=>{i+=s.length+Bo(a)})),i})(n.mapValue);default:throw ae(13486,{value:n})}}function Yp(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function Gu(n){return!!n&&"integerValue"in n}function Ah(n){return!!n&&"arrayValue"in n}function Xp(n){return!!n&&"nullValue"in n}function Zp(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function qo(n){return!!n&&"mapValue"in n}function eg(n){return(n?.mapValue?.fields||{})[Th]?.stringValue===bh}function cs(n){if(n.geoPointValue)return{geoPointValue:{...n.geoPointValue}};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:{...n.timestampValue}};if(n.mapValue){let e={mapValue:{fields:{}}};return Mn(n.mapValue.fields,((t,r)=>e.mapValue.fields[t]=cs(r))),e}if(n.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=cs(n.arrayValue.values[t]);return e}return{...n}}function tg(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===Zm}var zA={mapValue:{fields:{[Th]:{stringValue:bh},[Qr]:{arrayValue:{}}}}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ut=class n{constructor(e){this.value=e}static empty(){return new n({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let r=0;r<e.length-1;++r)if(t=(t.mapValue.fields||{})[e.get(r)],!qo(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=cs(t)}setAll(e){let t=gt.emptyPath(),r={},i=[];e.forEach(((a,c)=>{if(!t.isImmediateParentOf(c)){let u=this.getFieldsMap(t);this.applyChanges(u,r,i),r={},i=[],t=c.popLast()}a?r[c.lastSegment()]=cs(a):i.push(c.lastSegment())}));let s=this.getFieldsMap(t);this.applyChanges(s,r,i)}delete(e){let t=this.field(e.popLast());qo(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return Gt(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let r=0;r<e.length;++r){let i=t.mapValue.fields[e.get(r)];qo(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},t.mapValue.fields[e.get(r)]=i),t=i}return t.mapValue.fields}applyChanges(e,t,r){Mn(t,((i,s)=>e[i]=s));for(let i of r)delete e[i]}clone(){return new n(cs(this.value))}};function ng(n){let e=[];return Mn(n.fields,((t,r)=>{let i=new gt([t]);if(qo(r)){let s=ng(r.mapValue).fields;if(s.length===0)e.push(i);else for(let a of s)e.push(i.child(a))}else e.push(i)})),new Pt(e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _t=class n{constructor(e,t,r,i,s,a,c){this.key=e,this.documentType=t,this.version=r,this.readTime=i,this.createTime=s,this.data=a,this.documentState=c}static newInvalidDocument(e){return new n(e,0,le.min(),le.min(),le.min(),ut.empty(),0)}static newFoundDocument(e,t,r,i){return new n(e,1,t,le.min(),r,i,0)}static newNoDocument(e,t){return new n(e,2,t,le.min(),le.min(),ut.empty(),0)}static newUnknownDocument(e,t){return new n(e,3,t,le.min(),le.min(),ut.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(le.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=ut.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=ut.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=le.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof n&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new n(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};/**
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
 */var Xr=class{constructor(e,t){this.position=e,this.inclusive=t}};function em(n,e,t){let r=0;for(let i=0;i<n.position.length;i++){let s=e[i],a=n.position[i];if(s.field.isKeyField()?r=ce.comparator(ce.fromName(a.referenceValue),t.key):r=Jr(a,t.data.field(s.field)),s.dir==="desc"&&(r*=-1),r!==0)break}return r}function tm(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!Gt(n.position[t],e.position[t]))return!1;return!0}/**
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
 */var Zr=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function oE(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}/**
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
 */var Jo=class{},Ke=class n extends Jo{constructor(e,t,r){super(),this.field=e,this.op=t,this.value=r}static create(e,t,r){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,r):new Wu(e,t,r):t==="array-contains"?new Ju(e,r):t==="in"?new Yu(e,r):t==="not-in"?new Xu(e,r):t==="array-contains-any"?new Zu(e,r):new n(e,t,r)}static createKeyFieldInFilter(e,t,r){return t==="in"?new Hu(e,r):new Qu(e,r)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(Jr(t,this.value)):t!==null&&Dn(this.value)===Dn(t)&&this.matchesComparison(Jr(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return ae(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},Vt=class n extends Jo{constructor(e,t){super(),this.filters=e,this.op=t,this.Pe=null}static create(e,t){return new n(e,t)}matches(e){return rg(this)?this.filters.find((t=>!t.matches(e)))===void 0:this.filters.find((t=>t.matches(e)))!==void 0}getFlattenedFilters(){return this.Pe!==null||(this.Pe=this.filters.reduce(((e,t)=>e.concat(t.getFlattenedFilters())),[])),this.Pe}getFilters(){return Object.assign([],this.filters)}};function rg(n){return n.op==="and"}function ig(n){return aE(n)&&rg(n)}function aE(n){for(let e of n.filters)if(e instanceof Vt)return!1;return!0}function Ku(n){if(n instanceof Ke)return n.field.canonicalString()+n.op.toString()+Yr(n.value);if(ig(n))return n.filters.map((e=>Ku(e))).join(",");{let e=n.filters.map((t=>Ku(t))).join(",");return`${n.op}(${e})`}}function sg(n,e){return n instanceof Ke?(function(r,i){return i instanceof Ke&&r.op===i.op&&r.field.isEqual(i.field)&&Gt(r.value,i.value)})(n,e):n instanceof Vt?(function(r,i){return i instanceof Vt&&r.op===i.op&&r.filters.length===i.filters.length?r.filters.reduce(((s,a,c)=>s&&sg(a,i.filters[c])),!0):!1})(n,e):void ae(19439)}function og(n){return n instanceof Ke?(function(t){return`${t.field.canonicalString()} ${t.op} ${Yr(t.value)}`})(n):n instanceof Vt?(function(t){return t.op.toString()+" {"+t.getFilters().map(og).join(" ,")+"}"})(n):"Filter"}var Wu=class extends Ke{constructor(e,t,r){super(e,t,r),this.key=ce.fromName(r.referenceValue)}matches(e){let t=ce.comparator(e.key,this.key);return this.matchesComparison(t)}},Hu=class extends Ke{constructor(e,t){super(e,"in",t),this.keys=ag("in",t)}matches(e){return this.keys.some((t=>t.isEqual(e.key)))}},Qu=class extends Ke{constructor(e,t){super(e,"not-in",t),this.keys=ag("not-in",t)}matches(e){return!this.keys.some((t=>t.isEqual(e.key)))}};function ag(n,e){return(e.arrayValue?.values||[]).map((t=>ce.fromName(t.referenceValue)))}var Ju=class extends Ke{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return Ah(t)&&ys(t.arrayValue,this.value)}},Yu=class extends Ke{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&ys(this.value.arrayValue,t)}},Xu=class extends Ke{constructor(e,t){super(e,"not-in",t)}matches(e){if(ys(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!ys(this.value.arrayValue,t)}},Zu=class extends Ke{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!Ah(t)||!t.arrayValue.values)&&t.arrayValue.values.some((r=>ys(this.value.arrayValue,r)))}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var el=class{constructor(e,t=null,r=[],i=[],s=null,a=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=i,this.limit=s,this.startAt=a,this.endAt=c,this.Te=null}};function nm(n,e=null,t=[],r=[],i=null,s=null,a=null){return new el(n,e,t,r,i,s,a)}function Sh(n){let e=de(n);if(e.Te===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map((r=>Ku(r))).join(","),t+="|ob:",t+=e.orderBy.map((r=>(function(s){return s.field.canonicalString()+s.dir})(r))).join(","),ks(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map((r=>Yr(r))).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map((r=>Yr(r))).join(",")),e.Te=t}return e.Te}function Rh(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!oE(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!sg(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!tm(n.startAt,e.startAt)&&tm(n.endAt,e.endAt)}function tl(n){return ce.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dr=class{constructor(e,t=null,r=[],i=[],s=null,a="F",c=null,u=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=i,this.limit=s,this.limitType=a,this.startAt=c,this.endAt=u,this.Ie=null,this.Ee=null,this.de=null,this.startAt,this.endAt}};function cE(n,e,t,r,i,s,a,c){return new dr(n,e,t,r,i,s,a,c)}function Sa(n){return new dr(n)}function rm(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function cg(n){return n.collectionGroup!==null}function us(n){let e=de(n);if(e.Ie===null){e.Ie=[];let t=new Set;for(let s of e.explicitOrderBy)e.Ie.push(s),t.add(s.field.canonicalString());let r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let c=new et(gt.comparator);return a.filters.forEach((u=>{u.getFlattenedFilters().forEach((l=>{l.isInequality()&&(c=c.add(l.field))}))})),c})(e).forEach((s=>{t.has(s.canonicalString())||s.isKeyField()||e.Ie.push(new Zr(s,r))})),t.has(gt.keyField().canonicalString())||e.Ie.push(new Zr(gt.keyField(),r))}return e.Ie}function $t(n){let e=de(n);return e.Ee||(e.Ee=uE(e,us(n))),e.Ee}function uE(n,e){if(n.limitType==="F")return nm(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map((i=>{let s=i.dir==="desc"?"asc":"desc";return new Zr(i.field,s)}));let t=n.endAt?new Xr(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new Xr(n.startAt.position,n.startAt.inclusive):null;return nm(n.path,n.collectionGroup,e,n.filters,n.limit,t,r)}}function nl(n,e){let t=n.filters.concat([e]);return new dr(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function rl(n,e,t){return new dr(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function Ra(n,e){return Rh($t(n),$t(e))&&n.limitType===e.limitType}function ug(n){return`${Sh($t(n))}|lt:${n.limitType}`}function Br(n){return`Query(target=${(function(t){let r=t.path.canonicalString();return t.collectionGroup!==null&&(r+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(r+=`, filters: [${t.filters.map((i=>og(i))).join(", ")}]`),ks(t.limit)||(r+=", limit: "+t.limit),t.orderBy.length>0&&(r+=`, orderBy: [${t.orderBy.map((i=>(function(a){return`${a.field.canonicalString()} (${a.dir})`})(i))).join(", ")}]`),t.startAt&&(r+=", startAt: ",r+=t.startAt.inclusive?"b:":"a:",r+=t.startAt.position.map((i=>Yr(i))).join(",")),t.endAt&&(r+=", endAt: ",r+=t.endAt.inclusive?"a:":"b:",r+=t.endAt.position.map((i=>Yr(i))).join(",")),`Target(${r})`})($t(n))}; limitType=${n.limitType})`}function Pa(n,e){return e.isFoundDocument()&&(function(r,i){let s=i.key.path;return r.collectionGroup!==null?i.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(s):ce.isDocumentKey(r.path)?r.path.isEqual(s):r.path.isImmediateParentOf(s)})(n,e)&&(function(r,i){for(let s of us(r))if(!s.field.isKeyField()&&i.data.field(s.field)===null)return!1;return!0})(n,e)&&(function(r,i){for(let s of r.filters)if(!s.matches(i))return!1;return!0})(n,e)&&(function(r,i){return!(r.startAt&&!(function(a,c,u){let l=em(a,c,u);return a.inclusive?l<=0:l<0})(r.startAt,us(r),i)||r.endAt&&!(function(a,c,u){let l=em(a,c,u);return a.inclusive?l>=0:l>0})(r.endAt,us(r),i))})(n,e)}function lE(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function lg(n){return(e,t)=>{let r=!1;for(let i of us(n)){let s=hE(i,e,t);if(s!==0)return s;r=r||i.field.isKeyField()}return 0}}function hE(n,e,t){let r=n.field.isKeyField()?ce.comparator(e.key,t.key):(function(s,a,c){let u=a.data.field(s),l=c.data.field(s);return u!==null&&l!==null?Jr(u,l):ae(42886)})(n.field,e,t);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return ae(19790,{direction:n.dir})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var an=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r!==void 0){for(let[i,s]of r)if(this.equalsFn(i,e))return s}}has(e){return this.get(e)!==void 0}set(e,t){let r=this.mapKeyFn(e),i=this.inner[r];if(i===void 0)return this.inner[r]=[[e,t]],void this.innerSize++;for(let s=0;s<i.length;s++)if(this.equalsFn(i[s][0],e))return void(i[s]=[e,t]);i.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r===void 0)return!1;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return r.length===1?delete this.inner[t]:r.splice(i,1),this.innerSize--,!0;return!1}forEach(e){Mn(this.inner,((t,r)=>{for(let[i,s]of r)e(i,s)}))}isEmpty(){return Hm(this.inner)}size(){return this.innerSize}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dE=new qe(ce.comparator);function cn(){return dE}var hg=new qe(ce.comparator);function os(...n){let e=hg;for(let t of n)e=e.insert(t.key,t);return e}function dg(n){let e=hg;return n.forEach(((t,r)=>e=e.insert(t,r.overlayedDocument))),e}function ar(){return ls()}function fg(){return ls()}function ls(){return new an((n=>n.toString()),((n,e)=>n.isEqual(e)))}var fE=new qe(ce.comparator),pE=new et(ce.comparator);function ve(...n){let e=pE;for(let t of n)e=e.add(t);return e}var mE=new et(Ie);function gE(){return mE}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ph(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:ms(e)?"-0":e}}function pg(n){return{integerValue:""+n}}function yE(n,e){return Kv(e)?pg(e):Ph(n,e)}/**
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
 */var ei=class{constructor(){this._=void 0}};function _E(n,e,t){return n instanceof fr?(function(i,s){let a={fields:{[Jm]:{stringValue:Qm},[Xm]:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return s&&Eh(s)&&(s=Aa(s)),s&&(a.fields[Ym]=s),{mapValue:a}})(t,e):n instanceof pr?gg(n,e):n instanceof xn?yg(n,e):(function(i,s){let a=mg(i,s),c=im(a)+im(i.Ae);return Gu(a)&&Gu(i.Ae)?pg(c):Ph(i.serializer,c)})(n,e)}function wE(n,e,t){return n instanceof pr?gg(n,e):n instanceof xn?yg(n,e):t}function mg(n,e){return n instanceof ti?(function(r){return Gu(r)||(function(s){return!!s&&"doubleValue"in s})(r)})(e)?e:{integerValue:0}:null}var fr=class extends ei{},pr=class extends ei{constructor(e){super(),this.elements=e}};function gg(n,e){let t=_g(e);for(let r of n.elements)t.some((i=>Gt(i,r)))||t.push(r);return{arrayValue:{values:t}}}var xn=class extends ei{constructor(e){super(),this.elements=e}};function yg(n,e){let t=_g(e);for(let r of n.elements)t=t.filter((i=>!Gt(i,r)));return{arrayValue:{values:t}}}var ti=class extends ei{constructor(e,t){super(),this.serializer=e,this.Ae=t}};function im(n){return Ue(n.integerValue||n.doubleValue)}function _g(n){return Ah(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yo=class{constructor(e,t){this.field=e,this.transform=t}};function IE(n,e){return n.field.isEqual(e.field)&&(function(r,i){return r instanceof pr&&i instanceof pr||r instanceof xn&&i instanceof xn?Wr(r.elements,i.elements,Gt):r instanceof ti&&i instanceof ti?Gt(r.Ae,i.Ae):r instanceof fr&&i instanceof fr})(n.transform,e.transform)}var il=class{constructor(e,t){this.version=e,this.transformResults=t}},mt=class n{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new n}static exists(e){return new n(void 0,e)}static updateTime(e){return new n(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function jo(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}var ni=class{};function wg(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new ri(n.key,mt.none()):new mr(n.key,n.data,mt.none());{let t=n.data,r=ut.empty(),i=new et(gt.comparator);for(let s of e.fields)if(!i.has(s)){let a=t.field(s);a===null&&s.length>1&&(s=s.popLast(),a=t.field(s)),a===null?r.delete(s):r.set(s,a),i=i.add(s)}return new Kt(n.key,r,new Pt(i.toArray()),mt.none())}}function vE(n,e,t){n instanceof mr?(function(i,s,a){let c=i.value.clone(),u=om(i.fieldTransforms,s,a.transformResults);c.setAll(u),s.convertToFoundDocument(a.version,c).setHasCommittedMutations()})(n,e,t):n instanceof Kt?(function(i,s,a){if(!jo(i.precondition,s))return void s.convertToUnknownDocument(a.version);let c=om(i.fieldTransforms,s,a.transformResults),u=s.data;u.setAll(Ig(i)),u.setAll(c),s.convertToFoundDocument(a.version,u).setHasCommittedMutations()})(n,e,t):(function(i,s,a){s.convertToNoDocument(a.version).setHasCommittedMutations()})(0,e,t)}function hs(n,e,t,r){return n instanceof mr?(function(s,a,c,u){if(!jo(s.precondition,a))return c;let l=s.value.clone(),g=am(s.fieldTransforms,u,a);return l.setAll(g),a.convertToFoundDocument(a.version,l).setHasLocalMutations(),null})(n,e,t,r):n instanceof Kt?(function(s,a,c,u){if(!jo(s.precondition,a))return c;let l=am(s.fieldTransforms,u,a),g=a.data;return g.setAll(Ig(s)),g.setAll(l),a.convertToFoundDocument(a.version,g).setHasLocalMutations(),c===null?null:c.unionWith(s.fieldMask.fields).unionWith(s.fieldTransforms.map((y=>y.field)))})(n,e,t,r):(function(s,a,c){return jo(s.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):c})(n,e,t)}function EE(n,e){let t=null;for(let r of n.fieldTransforms){let i=e.data.field(r.field),s=mg(r.transform,i||null);s!=null&&(t===null&&(t=ut.empty()),t.set(r.field,s))}return t||null}function sm(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!(function(r,i){return r===void 0&&i===void 0||!(!r||!i)&&Wr(r,i,((s,a)=>IE(s,a)))})(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}var mr=class extends ni{constructor(e,t,r,i=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}},Kt=class extends ni{constructor(e,t,r,i,s=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=i,this.fieldTransforms=s,this.type=1}getFieldMask(){return this.fieldMask}};function Ig(n){let e=new Map;return n.fieldMask.fields.forEach((t=>{if(!t.isEmpty()){let r=n.data.field(t);e.set(t,r)}})),e}function om(n,e,t){let r=new Map;be(n.length===t.length,32656,{Re:t.length,Ve:n.length});for(let i=0;i<t.length;i++){let s=n[i],a=s.transform,c=e.data.field(s.field);r.set(s.field,wE(a,c,t[i]))}return r}function am(n,e,t){let r=new Map;for(let i of n){let s=i.transform,a=t.data.field(i.field);r.set(i.field,_E(s,a,e))}return r}var ri=class extends ni{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},Xo=class extends ni{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var sl=class{constructor(e,t,r,i){this.batchId=e,this.localWriteTime=t,this.baseMutations=r,this.mutations=i}applyToRemoteDocument(e,t){let r=t.mutationResults;for(let i=0;i<this.mutations.length;i++){let s=this.mutations[i];s.key.isEqual(e.key)&&vE(s,e,r[i])}}applyToLocalView(e,t){for(let r of this.baseMutations)r.key.isEqual(e.key)&&(t=hs(r,e,t,this.localWriteTime));for(let r of this.mutations)r.key.isEqual(e.key)&&(t=hs(r,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let r=fg();return this.mutations.forEach((i=>{let s=e.get(i.key),a=s.overlayedDocument,c=this.applyToLocalView(a,s.mutatedFields);c=t.has(i.key)?null:c;let u=wg(a,c);u!==null&&r.set(i.key,u),a.isValidDocument()||a.convertToNoDocument(le.min())})),r}keys(){return this.mutations.reduce(((e,t)=>e.add(t.key)),ve())}isEqual(e){return this.batchId===e.batchId&&Wr(this.mutations,e.mutations,((t,r)=>sm(t,r)))&&Wr(this.baseMutations,e.baseMutations,((t,r)=>sm(t,r)))}},ol=class n{constructor(e,t,r,i){this.batch=e,this.commitVersion=t,this.mutationResults=r,this.docVersions=i}static from(e,t,r){be(e.mutations.length===r.length,58842,{me:e.mutations.length,fe:r.length});let i=(function(){return fE})(),s=e.mutations;for(let a=0;a<s.length;a++)i=i.insert(s[a].key,r[a].version);return new n(e,t,r,i)}};/**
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
 */var al=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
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
 */var cl=class{constructor(e,t){this.count=e,this.unchangedNames=t}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $e,Te;function vg(n){switch(n){case z.OK:return ae(64938);case z.CANCELLED:case z.UNKNOWN:case z.DEADLINE_EXCEEDED:case z.RESOURCE_EXHAUSTED:case z.INTERNAL:case z.UNAVAILABLE:case z.UNAUTHENTICATED:return!1;case z.INVALID_ARGUMENT:case z.NOT_FOUND:case z.ALREADY_EXISTS:case z.PERMISSION_DENIED:case z.FAILED_PRECONDITION:case z.ABORTED:case z.OUT_OF_RANGE:case z.UNIMPLEMENTED:case z.DATA_LOSS:return!0;default:return ae(15467,{code:n})}}function Eg(n){if(n===void 0)return rn("GRPC error has no .code"),z.UNKNOWN;switch(n){case $e.OK:return z.OK;case $e.CANCELLED:return z.CANCELLED;case $e.UNKNOWN:return z.UNKNOWN;case $e.DEADLINE_EXCEEDED:return z.DEADLINE_EXCEEDED;case $e.RESOURCE_EXHAUSTED:return z.RESOURCE_EXHAUSTED;case $e.INTERNAL:return z.INTERNAL;case $e.UNAVAILABLE:return z.UNAVAILABLE;case $e.UNAUTHENTICATED:return z.UNAUTHENTICATED;case $e.INVALID_ARGUMENT:return z.INVALID_ARGUMENT;case $e.NOT_FOUND:return z.NOT_FOUND;case $e.ALREADY_EXISTS:return z.ALREADY_EXISTS;case $e.PERMISSION_DENIED:return z.PERMISSION_DENIED;case $e.FAILED_PRECONDITION:return z.FAILED_PRECONDITION;case $e.ABORTED:return z.ABORTED;case $e.OUT_OF_RANGE:return z.OUT_OF_RANGE;case $e.UNIMPLEMENTED:return z.UNIMPLEMENTED;case $e.DATA_LOSS:return z.DATA_LOSS;default:return ae(39323,{code:n})}}(Te=$e||($e={}))[Te.OK=0]="OK",Te[Te.CANCELLED=1]="CANCELLED",Te[Te.UNKNOWN=2]="UNKNOWN",Te[Te.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",Te[Te.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",Te[Te.NOT_FOUND=5]="NOT_FOUND",Te[Te.ALREADY_EXISTS=6]="ALREADY_EXISTS",Te[Te.PERMISSION_DENIED=7]="PERMISSION_DENIED",Te[Te.UNAUTHENTICATED=16]="UNAUTHENTICATED",Te[Te.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",Te[Te.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",Te[Te.ABORTED=10]="ABORTED",Te[Te.OUT_OF_RANGE=11]="OUT_OF_RANGE",Te[Te.UNIMPLEMENTED=12]="UNIMPLEMENTED",Te[Te.INTERNAL=13]="INTERNAL",Te[Te.UNAVAILABLE=14]="UNAVAILABLE",Te[Te.DATA_LOSS=15]="DATA_LOSS";/**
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
 */var TE=null;/**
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
 */function bE(){return new TextEncoder}/**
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
 */var AE=new en([4294967295,4294967295],0);function cm(n){let e=bE().encode(n),t=new bu;return t.update(e),new Uint8Array(t.digest())}function um(n){let e=new DataView(n.buffer),t=e.getUint32(0,!0),r=e.getUint32(4,!0),i=e.getUint32(8,!0),s=e.getUint32(12,!0);return[new en([t,r],0),new en([i,s],0)]}var ul=class n{constructor(e,t,r){if(this.bitmap=e,this.padding=t,this.hashCount=r,t<0||t>=8)throw new cr(`Invalid padding: ${t}`);if(r<0)throw new cr(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new cr(`Invalid hash count: ${r}`);if(e.length===0&&t!==0)throw new cr(`Invalid padding when bitmap length is 0: ${t}`);this.ge=8*e.length-t,this.pe=en.fromNumber(this.ge)}ye(e,t,r){let i=e.add(t.multiply(en.fromNumber(r)));return i.compare(AE)===1&&(i=new en([i.getBits(0),i.getBits(1)],0)),i.modulo(this.pe).toNumber()}we(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.ge===0)return!1;let t=cm(e),[r,i]=um(t);for(let s=0;s<this.hashCount;s++){let a=this.ye(r,i,s);if(!this.we(a))return!1}return!0}static create(e,t,r){let i=e%8==0?0:8-e%8,s=new Uint8Array(Math.ceil(e/8)),a=new n(s,i,t);return r.forEach((c=>a.insert(c))),a}insert(e){if(this.ge===0)return;let t=cm(e),[r,i]=um(t);for(let s=0;s<this.hashCount;s++){let a=this.ye(r,i,s);this.Se(a)}}Se(e){let t=Math.floor(e/8),r=e%8;this.bitmap[t]|=1<<r}},cr=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zo=class n{constructor(e,t,r,i,s){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=r,this.documentUpdates=i,this.resolvedLimboDocuments=s}static createSynthesizedRemoteEventForCurrentChange(e,t,r){let i=new Map;return i.set(e,_s.createSynthesizedTargetChangeForCurrentChange(e,t,r)),new n(le.min(),i,new qe(Ie),cn(),ve())}},_s=class n{constructor(e,t,r,i,s){this.resumeToken=e,this.current=t,this.addedDocuments=r,this.modifiedDocuments=i,this.removedDocuments=s}static createSynthesizedTargetChangeForCurrentChange(e,t,r){return new n(r,t,ve(),ve(),ve())}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $r=class{constructor(e,t,r,i){this.be=e,this.removedTargetIds=t,this.key=r,this.De=i}},ea=class{constructor(e,t){this.targetId=e,this.Ce=t}},ta=class{constructor(e,t,r=st.EMPTY_BYTE_STRING,i=null){this.state=e,this.targetIds=t,this.resumeToken=r,this.cause=i}},na=class{constructor(){this.ve=0,this.Fe=lm(),this.Me=st.EMPTY_BYTE_STRING,this.xe=!1,this.Oe=!0}get current(){return this.xe}get resumeToken(){return this.Me}get Ne(){return this.ve!==0}get Be(){return this.Oe}Le(e){e.approximateByteSize()>0&&(this.Oe=!0,this.Me=e)}ke(){let e=ve(),t=ve(),r=ve();return this.Fe.forEach(((i,s)=>{switch(s){case 0:e=e.add(i);break;case 2:t=t.add(i);break;case 1:r=r.add(i);break;default:ae(38017,{changeType:s})}})),new _s(this.Me,this.xe,e,t,r)}qe(){this.Oe=!1,this.Fe=lm()}Qe(e,t){this.Oe=!0,this.Fe=this.Fe.insert(e,t)}$e(e){this.Oe=!0,this.Fe=this.Fe.remove(e)}Ue(){this.ve+=1}Ke(){this.ve-=1,be(this.ve>=0,3241,{ve:this.ve})}We(){this.Oe=!0,this.xe=!0}},ll=class{constructor(e){this.Ge=e,this.ze=new Map,this.je=cn(),this.Je=Fo(),this.He=Fo(),this.Ye=new qe(Ie)}Ze(e){for(let t of e.be)e.De&&e.De.isFoundDocument()?this.Xe(t,e.De):this.et(t,e.key,e.De);for(let t of e.removedTargetIds)this.et(t,e.key,e.De)}tt(e){this.forEachTarget(e,(t=>{let r=this.nt(t);switch(e.state){case 0:this.rt(t)&&r.Le(e.resumeToken);break;case 1:r.Ke(),r.Ne||r.qe(),r.Le(e.resumeToken);break;case 2:r.Ke(),r.Ne||this.removeTarget(t);break;case 3:this.rt(t)&&(r.We(),r.Le(e.resumeToken));break;case 4:this.rt(t)&&(this.it(t),r.Le(e.resumeToken));break;default:ae(56790,{state:e.state})}}))}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.ze.forEach(((r,i)=>{this.rt(i)&&t(i)}))}st(e){let t=e.targetId,r=e.Ce.count,i=this.ot(t);if(i){let s=i.target;if(tl(s))if(r===0){let a=new ce(s.path);this.et(t,a,_t.newNoDocument(a,le.min()))}else be(r===1,20013,{expectedCount:r});else{let a=this._t(t);if(a!==r){let c=this.ut(e),u=c?this.ct(c,e,a):1;if(u!==0){this.it(t);let l=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Ye=this.Ye.insert(t,l)}TE?.lt((function(g,y,b,A,S){let P={localCacheCount:g,existenceFilterCount:y.count,databaseId:b.database,projectId:b.projectId},C=y.unchangedNames;return C&&(P.bloomFilter={applied:S===0,hashCount:C?.hashCount??0,bitmapLength:C?.bits?.bitmap?.length??0,padding:C?.bits?.padding??0,mightContain:F=>A?.mightContain(F)??!1}),P})(a,e.Ce,this.Ge.ht(),c,u))}}}}ut(e){let t=e.Ce.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:r="",padding:i=0},hashCount:s=0}=t,a,c;try{a=on(r).toUint8Array()}catch(u){if(u instanceof Wo)return Kr("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{c=new ul(a,i,s)}catch(u){return Kr(u instanceof cr?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return c.ge===0?null:c}ct(e,t,r){return t.Ce.count===r-this.Pt(e,t.targetId)?0:2}Pt(e,t){let r=this.Ge.getRemoteKeysForTarget(t),i=0;return r.forEach((s=>{let a=this.Ge.ht(),c=`projects/${a.projectId}/databases/${a.database}/documents/${s.path.canonicalString()}`;e.mightContain(c)||(this.et(t,s,null),i++)})),i}Tt(e){let t=new Map;this.ze.forEach(((s,a)=>{let c=this.ot(a);if(c){if(s.current&&tl(c.target)){let u=new ce(c.target.path);this.It(u).has(a)||this.Et(a,u)||this.et(a,u,_t.newNoDocument(u,e))}s.Be&&(t.set(a,s.ke()),s.qe())}}));let r=ve();this.He.forEach(((s,a)=>{let c=!0;a.forEachWhile((u=>{let l=this.ot(u);return!l||l.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)})),c&&(r=r.add(s))})),this.je.forEach(((s,a)=>a.setReadTime(e)));let i=new Zo(e,t,this.Ye,this.je,r);return this.je=cn(),this.Je=Fo(),this.He=Fo(),this.Ye=new qe(Ie),i}Xe(e,t){if(!this.rt(e))return;let r=this.Et(e,t.key)?2:0;this.nt(e).Qe(t.key,r),this.je=this.je.insert(t.key,t),this.Je=this.Je.insert(t.key,this.It(t.key).add(e)),this.He=this.He.insert(t.key,this.dt(t.key).add(e))}et(e,t,r){if(!this.rt(e))return;let i=this.nt(e);this.Et(e,t)?i.Qe(t,1):i.$e(t),this.He=this.He.insert(t,this.dt(t).delete(e)),this.He=this.He.insert(t,this.dt(t).add(e)),r&&(this.je=this.je.insert(t,r))}removeTarget(e){this.ze.delete(e)}_t(e){let t=this.nt(e).ke();return this.Ge.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}Ue(e){this.nt(e).Ue()}nt(e){let t=this.ze.get(e);return t||(t=new na,this.ze.set(e,t)),t}dt(e){let t=this.He.get(e);return t||(t=new et(Ie),this.He=this.He.insert(e,t)),t}It(e){let t=this.Je.get(e);return t||(t=new et(Ie),this.Je=this.Je.insert(e,t)),t}rt(e){let t=this.ot(e)!==null;return t||ne("WatchChangeAggregator","Detected inactive target",e),t}ot(e){let t=this.ze.get(e);return t&&t.Ne?null:this.Ge.At(e)}it(e){this.ze.set(e,new na),this.Ge.getRemoteKeysForTarget(e).forEach((t=>{this.et(e,t,null)}))}Et(e,t){return this.Ge.getRemoteKeysForTarget(e).has(t)}};function Fo(){return new qe(ce.comparator)}function lm(){return new qe(ce.comparator)}var SE={asc:"ASCENDING",desc:"DESCENDING"},RE={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},PE={and:"AND",or:"OR"},hl=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function dl(n,e){return n.useProto3Json||ks(e)?e:{value:e}}function ra(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Tg(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function kE(n,e){return ra(n,e.toTimestamp())}function yt(n){return be(!!n,49232),le.fromTimestamp((function(t){let r=sn(t);return new ke(r.seconds,r.nanos)})(n))}function kh(n,e){return fl(n,e).canonicalString()}function fl(n,e){let t=(function(i){return new Ve(["projects",i.projectId,"databases",i.database])})(n).child("documents");return e===void 0?t:t.child(e)}function bg(n){let e=Ve.fromString(n);return be(Cg(e),10190,{key:e.toString()}),e}function ia(n,e){return kh(n.databaseId,e.path)}function ds(n,e){let t=bg(e);if(t.get(1)!==n.databaseId.projectId)throw new Z(z.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new Z(z.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new ce(Sg(t))}function Ag(n,e){return kh(n.databaseId,e)}function CE(n){let e=bg(n);return e.length===4?Ve.emptyPath():Sg(e)}function pl(n){return new Ve(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function Sg(n){return be(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function hm(n,e,t){return{name:ia(n,e),fields:t.value.mapValue.fields}}function NE(n,e){return"found"in e?(function(r,i){be(!!i.found,43571),i.found.name,i.found.updateTime;let s=ds(r,i.found.name),a=yt(i.found.updateTime),c=i.found.createTime?yt(i.found.createTime):le.min(),u=new ut({mapValue:{fields:i.found.fields}});return _t.newFoundDocument(s,a,c,u)})(n,e):"missing"in e?(function(r,i){be(!!i.missing,3894),be(!!i.readTime,22933);let s=ds(r,i.missing),a=yt(i.readTime);return _t.newNoDocument(s,a)})(n,e):ae(7234,{result:e})}function DE(n,e){let t;if("targetChange"in e){e.targetChange;let r=(function(l){return l==="NO_CHANGE"?0:l==="ADD"?1:l==="REMOVE"?2:l==="CURRENT"?3:l==="RESET"?4:ae(39313,{state:l})})(e.targetChange.targetChangeType||"NO_CHANGE"),i=e.targetChange.targetIds||[],s=(function(l,g){return l.useProto3Json?(be(g===void 0||typeof g=="string",58123),st.fromBase64String(g||"")):(be(g===void 0||g instanceof Buffer||g instanceof Uint8Array,16193),st.fromUint8Array(g||new Uint8Array))})(n,e.targetChange.resumeToken),a=e.targetChange.cause,c=a&&(function(l){let g=l.code===void 0?z.UNKNOWN:Eg(l.code);return new Z(g,l.message||"")})(a);t=new ta(r,i,s,c||null)}else if("documentChange"in e){e.documentChange;let r=e.documentChange;r.document,r.document.name,r.document.updateTime;let i=ds(n,r.document.name),s=yt(r.document.updateTime),a=r.document.createTime?yt(r.document.createTime):le.min(),c=new ut({mapValue:{fields:r.document.fields}}),u=_t.newFoundDocument(i,s,a,c),l=r.targetIds||[],g=r.removedTargetIds||[];t=new $r(l,g,u.key,u)}else if("documentDelete"in e){e.documentDelete;let r=e.documentDelete;r.document;let i=ds(n,r.document),s=r.readTime?yt(r.readTime):le.min(),a=_t.newNoDocument(i,s),c=r.removedTargetIds||[];t=new $r([],c,a.key,a)}else if("documentRemove"in e){e.documentRemove;let r=e.documentRemove;r.document;let i=ds(n,r.document),s=r.removedTargetIds||[];t=new $r([],s,i,null)}else{if(!("filter"in e))return ae(11601,{Rt:e});{e.filter;let r=e.filter;r.targetId;let{count:i=0,unchangedNames:s}=r,a=new cl(i,s),c=r.targetId;t=new ea(c,a)}}return t}function Rg(n,e){let t;if(e instanceof mr)t={update:hm(n,e.key,e.value)};else if(e instanceof ri)t={delete:ia(n,e.key)};else if(e instanceof Kt)t={update:hm(n,e.key,e.data),updateMask:qE(e.fieldMask)};else{if(!(e instanceof Xo))return ae(16599,{Vt:e.type});t={verify:ia(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map((r=>(function(s,a){let c=a.transform;if(c instanceof fr)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof pr)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof xn)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof ti)return{fieldPath:a.field.canonicalString(),increment:c.Ae};throw ae(20930,{transform:a.transform})})(0,r)))),e.precondition.isNone||(t.currentDocument=(function(i,s){return s.updateTime!==void 0?{updateTime:kE(i,s.updateTime)}:s.exists!==void 0?{exists:s.exists}:ae(27497)})(n,e.precondition)),t}function xE(n,e){return n&&n.length>0?(be(e!==void 0,14353),n.map((t=>(function(i,s){let a=i.updateTime?yt(i.updateTime):yt(s);return a.isEqual(le.min())&&(a=yt(s)),new il(a,i.transformResults||[])})(t,e)))):[]}function OE(n,e){return{documents:[Ag(n,e.path)]}}function VE(n,e){let t={structuredQuery:{}},r=e.path,i;e.collectionGroup!==null?(i=r,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(i=r.popLast(),t.structuredQuery.from=[{collectionId:r.lastSegment()}]),t.parent=Ag(n,i);let s=(function(l){if(l.length!==0)return kg(Vt.create(l,"and"))})(e.filters);s&&(t.structuredQuery.where=s);let a=(function(l){if(l.length!==0)return l.map((g=>(function(b){return{field:qr(b.field),direction:FE(b.dir)}})(g)))})(e.orderBy);a&&(t.structuredQuery.orderBy=a);let c=dl(n,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=(function(l){return{before:l.inclusive,values:l.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(l){return{before:!l.inclusive,values:l.position}})(e.endAt)),{ft:t,parent:i}}function ME(n){let e=CE(n.parent),t=n.structuredQuery,r=t.from?t.from.length:0,i=null;if(r>0){be(r===1,65062);let g=t.from[0];g.allDescendants?i=g.collectionId:e=e.child(g.collectionId)}let s=[];t.where&&(s=(function(y){let b=Pg(y);return b instanceof Vt&&ig(b)?b.getFilters():[b]})(t.where));let a=[];t.orderBy&&(a=(function(y){return y.map((b=>(function(S){return new Zr(jr(S.field),(function(C){switch(C){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(S.direction))})(b)))})(t.orderBy));let c=null;t.limit&&(c=(function(y){let b;return b=typeof y=="object"?y.value:y,ks(b)?null:b})(t.limit));let u=null;t.startAt&&(u=(function(y){let b=!!y.before,A=y.values||[];return new Xr(A,b)})(t.startAt));let l=null;return t.endAt&&(l=(function(y){let b=!y.before,A=y.values||[];return new Xr(A,b)})(t.endAt)),cE(e,i,a,s,c,"F",u,l)}function LE(n,e){let t=(function(i){switch(i){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return ae(28987,{purpose:i})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function Pg(n){return n.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":let r=jr(t.unaryFilter.field);return Ke.create(r,"==",{doubleValue:NaN});case"IS_NULL":let i=jr(t.unaryFilter.field);return Ke.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let s=jr(t.unaryFilter.field);return Ke.create(s,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let a=jr(t.unaryFilter.field);return Ke.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return ae(61313);default:return ae(60726)}})(n):n.fieldFilter!==void 0?(function(t){return Ke.create(jr(t.fieldFilter.field),(function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return ae(58110);default:return ae(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(t){return Vt.create(t.compositeFilter.filters.map((r=>Pg(r))),(function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return ae(1026)}})(t.compositeFilter.op))})(n):ae(30097,{filter:n})}function FE(n){return SE[n]}function UE(n){return RE[n]}function BE(n){return PE[n]}function qr(n){return{fieldPath:n.canonicalString()}}function jr(n){return gt.fromServerFormat(n.fieldPath)}function kg(n){return n instanceof Ke?(function(t){if(t.op==="=="){if(Zp(t.value))return{unaryFilter:{field:qr(t.field),op:"IS_NAN"}};if(Xp(t.value))return{unaryFilter:{field:qr(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(Zp(t.value))return{unaryFilter:{field:qr(t.field),op:"IS_NOT_NAN"}};if(Xp(t.value))return{unaryFilter:{field:qr(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:qr(t.field),op:UE(t.op),value:t.value}}})(n):n instanceof Vt?(function(t){let r=t.getFilters().map((i=>kg(i)));return r.length===1?r[0]:{compositeFilter:{op:BE(t.op),filters:r}}})(n):ae(54877,{filter:n})}function qE(n){let e=[];return n.fields.forEach((t=>e.push(t.canonicalString()))),{fieldPaths:e}}function Cg(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ws=class n{constructor(e,t,r,i,s=le.min(),a=le.min(),c=st.EMPTY_BYTE_STRING,u=null){this.target=e,this.targetId=t,this.purpose=r,this.sequenceNumber=i,this.snapshotVersion=s,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=c,this.expectedCount=u}withSequenceNumber(e){return new n(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ml=class{constructor(e){this.yt=e}};function jE(n){let e=ME({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?rl(e,e.limit,"L"):e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var sa=class{constructor(){}Dt(e,t){this.Ct(e,t),t.vt()}Ct(e,t){if("nullValue"in e)this.Ft(t,5);else if("booleanValue"in e)this.Ft(t,10),t.Mt(e.booleanValue?1:0);else if("integerValue"in e)this.Ft(t,15),t.Mt(Ue(e.integerValue));else if("doubleValue"in e){let r=Ue(e.doubleValue);isNaN(r)?this.Ft(t,13):(this.Ft(t,15),ms(r)?t.Mt(0):t.Mt(r))}else if("timestampValue"in e){let r=e.timestampValue;this.Ft(t,20),typeof r=="string"&&(r=sn(r)),t.xt(`${r.seconds||""}`),t.Mt(r.nanos||0)}else if("stringValue"in e)this.Ot(e.stringValue,t),this.Nt(t);else if("bytesValue"in e)this.Ft(t,30),t.Bt(on(e.bytesValue)),this.Nt(t);else if("referenceValue"in e)this.Lt(e.referenceValue,t);else if("geoPointValue"in e){let r=e.geoPointValue;this.Ft(t,45),t.Mt(r.latitude||0),t.Mt(r.longitude||0)}else"mapValue"in e?tg(e)?this.Ft(t,Number.MAX_SAFE_INTEGER):eg(e)?this.kt(e.mapValue,t):(this.qt(e.mapValue,t),this.Nt(t)):"arrayValue"in e?(this.Qt(e.arrayValue,t),this.Nt(t)):ae(19022,{$t:e})}Ot(e,t){this.Ft(t,25),this.Ut(e,t)}Ut(e,t){t.xt(e)}qt(e,t){let r=e.fields||{};this.Ft(t,55);for(let i of Object.keys(r))this.Ot(i,t),this.Ct(r[i],t)}kt(e,t){let r=e.fields||{};this.Ft(t,53);let i=Qr,s=r[i].arrayValue?.values?.length||0;this.Ft(t,15),t.Mt(Ue(s)),this.Ot(i,t),this.Ct(r[i],t)}Qt(e,t){let r=e.values||[];this.Ft(t,50);for(let i of r)this.Ct(i,t)}Lt(e,t){this.Ft(t,37),ce.fromName(e).path.forEach((r=>{this.Ft(t,60),this.Ut(r,t)}))}Ft(e,t){e.Mt(t)}Nt(e){e.Mt(2)}};sa.Kt=new sa;/**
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
 */var gl=class{constructor(){this.Cn=new yl}addToCollectionParentIndex(e,t){return this.Cn.add(t),G.resolve()}getCollectionParents(e,t){return G.resolve(this.Cn.getEntries(t))}addFieldIndex(e,t){return G.resolve()}deleteFieldIndex(e,t){return G.resolve()}deleteAllFieldIndexes(e){return G.resolve()}createTargetIndexes(e,t){return G.resolve()}getDocumentsMatchingTarget(e,t){return G.resolve(null)}getIndexType(e,t){return G.resolve(0)}getFieldIndexes(e,t){return G.resolve([])}getNextCollectionGroupToUpdate(e){return G.resolve(null)}getMinOffset(e,t){return G.resolve(hr.min())}getMinOffsetFromCollectionGroup(e,t){return G.resolve(hr.min())}updateCollectionGroup(e,t,r){return G.resolve()}updateIndexEntries(e,t){return G.resolve()}},yl=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),r=e.popLast(),i=this.index[t]||new et(Ve.comparator),s=!i.has(r);return this.index[t]=i.add(r),s}has(e){let t=e.lastSegment(),r=e.popLast(),i=this.index[t];return i&&i.has(r)}getEntries(e){return(this.index[e]||new et(Ve.comparator)).toArray()}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $A=new Uint8Array(0);/**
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
 */var dm={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},Ng=41943040,Rt=class n{static withCacheSize(e){return new n(e,n.DEFAULT_COLLECTION_PERCENTILE,n.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=r}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */Rt.DEFAULT_COLLECTION_PERCENTILE=10,Rt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,Rt.DEFAULT=new Rt(Ng,Rt.DEFAULT_COLLECTION_PERCENTILE,Rt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),Rt.DISABLED=new Rt(-1,0,0);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Is=class n{constructor(e){this.ar=e}next(){return this.ar+=2,this.ar}static ur(){return new n(0)}static cr(){return new n(-1)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var fm="LruGarbageCollector",zE=1048576;function pm([n,e],[t,r]){let i=Ie(n,t);return i===0?Ie(e,r):i}var _l=class{constructor(e){this.Ir=e,this.buffer=new et(pm),this.Er=0}dr(){return++this.Er}Ar(e){let t=[e,this.dr()];if(this.buffer.size<this.Ir)this.buffer=this.buffer.add(t);else{let r=this.buffer.last();pm(t,r)<0&&(this.buffer=this.buffer.delete(r).add(t))}}get maxValue(){return this.buffer.last()[0]}},wl=class{constructor(e,t,r){this.garbageCollector=e,this.asyncQueue=t,this.localStore=r,this.Rr=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Vr(6e4)}stop(){this.Rr&&(this.Rr.cancel(),this.Rr=null)}get started(){return this.Rr!==null}Vr(e){ne(fm,`Garbage collection scheduled in ${e}ms`),this.Rr=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.Rr=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){di(t)?ne(fm,"Ignoring IndexedDB error during garbage collection: ",t):await hi(t)}await this.Vr(3e5)}))}},Il=class{constructor(e,t){this.mr=e,this.params=t}calculateTargetCount(e,t){return this.mr.gr(e).next((r=>Math.floor(t/100*r)))}nthSequenceNumber(e,t){if(t===0)return G.resolve(Hr.ce);let r=new _l(t);return this.mr.forEachTarget(e,(i=>r.Ar(i.sequenceNumber))).next((()=>this.mr.pr(e,(i=>r.Ar(i))))).next((()=>r.maxValue))}removeTargets(e,t,r){return this.mr.removeTargets(e,t,r)}removeOrphanedDocuments(e,t){return this.mr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(ne("LruGarbageCollector","Garbage collection skipped; disabled"),G.resolve(dm)):this.getCacheSize(e).next((r=>r<this.params.cacheSizeCollectionThreshold?(ne("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),dm):this.yr(e,t)))}getCacheSize(e){return this.mr.getCacheSize(e)}yr(e,t){let r,i,s,a,c,u,l,g=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((y=>(y>this.params.maximumSequenceNumbersToCollect?(ne("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${y}`),i=this.params.maximumSequenceNumbersToCollect):i=y,a=Date.now(),this.nthSequenceNumber(e,i)))).next((y=>(r=y,c=Date.now(),this.removeTargets(e,r,t)))).next((y=>(s=y,u=Date.now(),this.removeOrphanedDocuments(e,r)))).next((y=>(l=Date.now(),Ur()<=we.DEBUG&&ne("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-g}ms
	Determined least recently used ${i} in `+(c-a)+`ms
	Removed ${s} targets in `+(u-c)+`ms
	Removed ${y} documents in `+(l-u)+`ms
Total Duration: ${l-g}ms`),G.resolve({didRun:!0,sequenceNumbersCollected:i,targetsRemoved:s,documentsRemoved:y}))))}};function $E(n,e){return new Il(n,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var vl=class{constructor(){this.changes=new an((e=>e.toString()),((e,t)=>e.isEqual(t))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,_t.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let r=this.changes.get(t);return r!==void 0?G.resolve(r):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var El=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Tl=class{constructor(e,t,r,i){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=r,this.indexManager=i}getDocument(e,t){let r=null;return this.documentOverlayCache.getOverlay(e,t).next((i=>(r=i,this.remoteDocumentCache.getEntry(e,t)))).next((i=>(r!==null&&hs(r.mutation,i,Pt.empty(),ke.now()),i)))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.getLocalViewOfDocuments(e,r,ve()).next((()=>r))))}getLocalViewOfDocuments(e,t,r=ve()){let i=ar();return this.populateOverlays(e,i,t).next((()=>this.computeViews(e,t,i,r).next((s=>{let a=os();return s.forEach(((c,u)=>{a=a.insert(c,u.overlayedDocument)})),a}))))}getOverlayedDocuments(e,t){let r=ar();return this.populateOverlays(e,r,t).next((()=>this.computeViews(e,t,r,ve())))}populateOverlays(e,t,r){let i=[];return r.forEach((s=>{t.has(s)||i.push(s)})),this.documentOverlayCache.getOverlays(e,i).next((s=>{s.forEach(((a,c)=>{t.set(a,c)}))}))}computeViews(e,t,r,i){let s=cn(),a=ls(),c=(function(){return ls()})();return t.forEach(((u,l)=>{let g=r.get(l.key);i.has(l.key)&&(g===void 0||g.mutation instanceof Kt)?s=s.insert(l.key,l):g!==void 0?(a.set(l.key,g.mutation.getFieldMask()),hs(g.mutation,l,g.mutation.getFieldMask(),ke.now())):a.set(l.key,Pt.empty())})),this.recalculateAndSaveOverlays(e,s).next((u=>(u.forEach(((l,g)=>a.set(l,g))),t.forEach(((l,g)=>c.set(l,new El(g,a.get(l)??null)))),c)))}recalculateAndSaveOverlays(e,t){let r=ls(),i=new qe(((a,c)=>a-c)),s=ve();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next((a=>{for(let c of a)c.keys().forEach((u=>{let l=t.get(u);if(l===null)return;let g=r.get(u)||Pt.empty();g=c.applyToLocalView(l,g),r.set(u,g);let y=(i.get(c.batchId)||ve()).add(u);i=i.insert(c.batchId,y)}))})).next((()=>{let a=[],c=i.getReverseIterator();for(;c.hasNext();){let u=c.getNext(),l=u.key,g=u.value,y=fg();g.forEach((b=>{if(!s.has(b)){let A=wg(t.get(b),r.get(b));A!==null&&y.set(b,A),s=s.add(b)}})),a.push(this.documentOverlayCache.saveOverlays(e,l,y))}return G.waitFor(a)})).next((()=>r))}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.recalculateAndSaveOverlays(e,r)))}getDocumentsMatchingQuery(e,t,r,i){return(function(a){return ce.isDocumentKey(a.path)&&a.collectionGroup===null&&a.filters.length===0})(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):cg(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,r,i):this.getDocumentsMatchingCollectionQuery(e,t,r,i)}getNextDocuments(e,t,r,i){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,r,i).next((s=>{let a=i-s.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,r.largestBatchId,i-s.size):G.resolve(ar()),c=ps,u=s;return a.next((l=>G.forEach(l,((g,y)=>(c<y.largestBatchId&&(c=y.largestBatchId),s.get(g)?G.resolve():this.remoteDocumentCache.getEntry(e,g).next((b=>{u=u.insert(g,b)}))))).next((()=>this.populateOverlays(e,l,s))).next((()=>this.computeViews(e,u,l,ve()))).next((g=>({batchId:c,changes:dg(g)})))))}))}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new ce(t)).next((r=>{let i=os();return r.isFoundDocument()&&(i=i.insert(r.key,r)),i}))}getDocumentsMatchingCollectionGroupQuery(e,t,r,i){let s=t.collectionGroup,a=os();return this.indexManager.getCollectionParents(e,s).next((c=>G.forEach(c,(u=>{let l=(function(y,b){return new dr(b,null,y.explicitOrderBy.slice(),y.filters.slice(),y.limit,y.limitType,y.startAt,y.endAt)})(t,u.child(s));return this.getDocumentsMatchingCollectionQuery(e,l,r,i).next((g=>{g.forEach(((y,b)=>{a=a.insert(y,b)}))}))})).next((()=>a))))}getDocumentsMatchingCollectionQuery(e,t,r,i){let s;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,r.largestBatchId).next((a=>(s=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,s,i)))).next((a=>{s.forEach(((u,l)=>{let g=l.getKey();a.get(g)===null&&(a=a.insert(g,_t.newInvalidDocument(g)))}));let c=os();return a.forEach(((u,l)=>{let g=s.get(u);g!==void 0&&hs(g.mutation,l,Pt.empty(),ke.now()),Pa(t,l)&&(c=c.insert(u,l))})),c}))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bl=class{constructor(e){this.serializer=e,this.Lr=new Map,this.kr=new Map}getBundleMetadata(e,t){return G.resolve(this.Lr.get(t))}saveBundleMetadata(e,t){return this.Lr.set(t.id,(function(i){return{id:i.id,version:i.version,createTime:yt(i.createTime)}})(t)),G.resolve()}getNamedQuery(e,t){return G.resolve(this.kr.get(t))}saveNamedQuery(e,t){return this.kr.set(t.name,(function(i){return{name:i.name,query:jE(i.bundledQuery),readTime:yt(i.readTime)}})(t)),G.resolve()}};/**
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
 */var Al=class{constructor(){this.overlays=new qe(ce.comparator),this.qr=new Map}getOverlay(e,t){return G.resolve(this.overlays.get(t))}getOverlays(e,t){let r=ar();return G.forEach(t,(i=>this.getOverlay(e,i).next((s=>{s!==null&&r.set(i,s)})))).next((()=>r))}saveOverlays(e,t,r){return r.forEach(((i,s)=>{this.St(e,t,s)})),G.resolve()}removeOverlaysForBatchId(e,t,r){let i=this.qr.get(r);return i!==void 0&&(i.forEach((s=>this.overlays=this.overlays.remove(s))),this.qr.delete(r)),G.resolve()}getOverlaysForCollection(e,t,r){let i=ar(),s=t.length+1,a=new ce(t.child("")),c=this.overlays.getIteratorFrom(a);for(;c.hasNext();){let u=c.getNext().value,l=u.getKey();if(!t.isPrefixOf(l.path))break;l.path.length===s&&u.largestBatchId>r&&i.set(u.getKey(),u)}return G.resolve(i)}getOverlaysForCollectionGroup(e,t,r,i){let s=new qe(((l,g)=>l-g)),a=this.overlays.getIterator();for(;a.hasNext();){let l=a.getNext().value;if(l.getKey().getCollectionGroup()===t&&l.largestBatchId>r){let g=s.get(l.largestBatchId);g===null&&(g=ar(),s=s.insert(l.largestBatchId,g)),g.set(l.getKey(),l)}}let c=ar(),u=s.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach(((l,g)=>c.set(l,g))),!(c.size()>=i)););return G.resolve(c)}St(e,t,r){let i=this.overlays.get(r.key);if(i!==null){let a=this.qr.get(i.largestBatchId).delete(r.key);this.qr.set(i.largestBatchId,a)}this.overlays=this.overlays.insert(r.key,new al(t,r));let s=this.qr.get(t);s===void 0&&(s=ve(),this.qr.set(t,s)),this.qr.set(t,s.add(r.key))}};/**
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
 */var Sl=class{constructor(){this.sessionToken=st.EMPTY_BYTE_STRING}getSessionToken(e){return G.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,G.resolve()}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vs=class{constructor(){this.Qr=new et(Ge.$r),this.Ur=new et(Ge.Kr)}isEmpty(){return this.Qr.isEmpty()}addReference(e,t){let r=new Ge(e,t);this.Qr=this.Qr.add(r),this.Ur=this.Ur.add(r)}Wr(e,t){e.forEach((r=>this.addReference(r,t)))}removeReference(e,t){this.Gr(new Ge(e,t))}zr(e,t){e.forEach((r=>this.removeReference(r,t)))}jr(e){let t=new ce(new Ve([])),r=new Ge(t,e),i=new Ge(t,e+1),s=[];return this.Ur.forEachInRange([r,i],(a=>{this.Gr(a),s.push(a.key)})),s}Jr(){this.Qr.forEach((e=>this.Gr(e)))}Gr(e){this.Qr=this.Qr.delete(e),this.Ur=this.Ur.delete(e)}Hr(e){let t=new ce(new Ve([])),r=new Ge(t,e),i=new Ge(t,e+1),s=ve();return this.Ur.forEachInRange([r,i],(a=>{s=s.add(a.key)})),s}containsKey(e){let t=new Ge(e,0),r=this.Qr.firstAfterOrEqual(t);return r!==null&&e.isEqual(r.key)}},Ge=class{constructor(e,t){this.key=e,this.Yr=t}static $r(e,t){return ce.comparator(e.key,t.key)||Ie(e.Yr,t.Yr)}static Kr(e,t){return Ie(e.Yr,t.Yr)||ce.comparator(e.key,t.key)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Rl=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.tr=1,this.Zr=new et(Ge.$r)}checkEmpty(e){return G.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,r,i){let s=this.tr;this.tr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let a=new sl(s,t,r,i);this.mutationQueue.push(a);for(let c of i)this.Zr=this.Zr.add(new Ge(c.key,s)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return G.resolve(a)}lookupMutationBatch(e,t){return G.resolve(this.Xr(t))}getNextMutationBatchAfterBatchId(e,t){let r=t+1,i=this.ei(r),s=i<0?0:i;return G.resolve(this.mutationQueue.length>s?this.mutationQueue[s]:null)}getHighestUnacknowledgedBatchId(){return G.resolve(this.mutationQueue.length===0?vh:this.tr-1)}getAllMutationBatches(e){return G.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let r=new Ge(t,0),i=new Ge(t,Number.POSITIVE_INFINITY),s=[];return this.Zr.forEachInRange([r,i],(a=>{let c=this.Xr(a.Yr);s.push(c)})),G.resolve(s)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new et(Ie);return t.forEach((i=>{let s=new Ge(i,0),a=new Ge(i,Number.POSITIVE_INFINITY);this.Zr.forEachInRange([s,a],(c=>{r=r.add(c.Yr)}))})),G.resolve(this.ti(r))}getAllMutationBatchesAffectingQuery(e,t){let r=t.path,i=r.length+1,s=r;ce.isDocumentKey(s)||(s=s.child(""));let a=new Ge(new ce(s),0),c=new et(Ie);return this.Zr.forEachWhile((u=>{let l=u.key.path;return!!r.isPrefixOf(l)&&(l.length===i&&(c=c.add(u.Yr)),!0)}),a),G.resolve(this.ti(c))}ti(e){let t=[];return e.forEach((r=>{let i=this.Xr(r);i!==null&&t.push(i)})),t}removeMutationBatch(e,t){be(this.ni(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.Zr;return G.forEach(t.mutations,(i=>{let s=new Ge(i.key,t.batchId);return r=r.delete(s),this.referenceDelegate.markPotentiallyOrphaned(e,i.key)})).next((()=>{this.Zr=r}))}ir(e){}containsKey(e,t){let r=new Ge(t,0),i=this.Zr.firstAfterOrEqual(r);return G.resolve(t.isEqual(i&&i.key))}performConsistencyCheck(e){return this.mutationQueue.length,G.resolve()}ni(e,t){return this.ei(e)}ei(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Xr(e){let t=this.ei(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Pl=class{constructor(e){this.ri=e,this.docs=(function(){return new qe(ce.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let r=t.key,i=this.docs.get(r),s=i?i.size:0,a=this.ri(t);return this.docs=this.docs.insert(r,{document:t.mutableCopy(),size:a}),this.size+=a-s,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let r=this.docs.get(t);return G.resolve(r?r.document.mutableCopy():_t.newInvalidDocument(t))}getEntries(e,t){let r=cn();return t.forEach((i=>{let s=this.docs.get(i);r=r.insert(i,s?s.document.mutableCopy():_t.newInvalidDocument(i))})),G.resolve(r)}getDocumentsMatchingQuery(e,t,r,i){let s=cn(),a=t.path,c=new ce(a.child("__id-9223372036854775808__")),u=this.docs.getIteratorFrom(c);for(;u.hasNext();){let{key:l,value:{document:g}}=u.getNext();if(!a.isPrefixOf(l.path))break;l.path.length>a.length+1||zv(jv(g),r)<=0||(i.has(g.key)||Pa(t,g))&&(s=s.insert(g.key,g.mutableCopy()))}return G.resolve(s)}getAllFromCollectionGroup(e,t,r,i){ae(9500)}ii(e,t){return G.forEach(this.docs,(r=>t(r)))}newChangeBuffer(e){return new kl(this)}getSize(e){return G.resolve(this.size)}},kl=class extends vl{constructor(e){super(),this.Nr=e}applyChanges(e){let t=[];return this.changes.forEach(((r,i)=>{i.isValidDocument()?t.push(this.Nr.addEntry(e,i)):this.Nr.removeEntry(r)})),G.waitFor(t)}getFromCache(e,t){return this.Nr.getEntry(e,t)}getAllFromCache(e,t){return this.Nr.getEntries(e,t)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Cl=class{constructor(e){this.persistence=e,this.si=new an((t=>Sh(t)),Rh),this.lastRemoteSnapshotVersion=le.min(),this.highestTargetId=0,this.oi=0,this._i=new vs,this.targetCount=0,this.ai=Is.ur()}forEachTarget(e,t){return this.si.forEach(((r,i)=>t(i))),G.resolve()}getLastRemoteSnapshotVersion(e){return G.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return G.resolve(this.oi)}allocateTargetId(e){return this.highestTargetId=this.ai.next(),G.resolve(this.highestTargetId)}setTargetsMetadata(e,t,r){return r&&(this.lastRemoteSnapshotVersion=r),t>this.oi&&(this.oi=t),G.resolve()}Pr(e){this.si.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this.ai=new Is(t),this.highestTargetId=t),e.sequenceNumber>this.oi&&(this.oi=e.sequenceNumber)}addTargetData(e,t){return this.Pr(t),this.targetCount+=1,G.resolve()}updateTargetData(e,t){return this.Pr(t),G.resolve()}removeTargetData(e,t){return this.si.delete(t.target),this._i.jr(t.targetId),this.targetCount-=1,G.resolve()}removeTargets(e,t,r){let i=0,s=[];return this.si.forEach(((a,c)=>{c.sequenceNumber<=t&&r.get(c.targetId)===null&&(this.si.delete(a),s.push(this.removeMatchingKeysForTargetId(e,c.targetId)),i++)})),G.waitFor(s).next((()=>i))}getTargetCount(e){return G.resolve(this.targetCount)}getTargetData(e,t){let r=this.si.get(t)||null;return G.resolve(r)}addMatchingKeys(e,t,r){return this._i.Wr(t,r),G.resolve()}removeMatchingKeys(e,t,r){this._i.zr(t,r);let i=this.persistence.referenceDelegate,s=[];return i&&t.forEach((a=>{s.push(i.markPotentiallyOrphaned(e,a))})),G.waitFor(s)}removeMatchingKeysForTargetId(e,t){return this._i.jr(t),G.resolve()}getMatchingKeysForTargetId(e,t){let r=this._i.Hr(t);return G.resolve(r)}containsKey(e,t){return G.resolve(this._i.containsKey(t))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var oa=class{constructor(e,t){this.ui={},this.overlays={},this.ci=new Hr(0),this.li=!1,this.li=!0,this.hi=new Sl,this.referenceDelegate=e(this),this.Pi=new Cl(this),this.indexManager=new gl,this.remoteDocumentCache=(function(i){return new Pl(i)})((r=>this.referenceDelegate.Ti(r))),this.serializer=new ml(t),this.Ii=new bl(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.li=!1,Promise.resolve()}get started(){return this.li}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new Al,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let r=this.ui[e.toKey()];return r||(r=new Rl(t,this.referenceDelegate),this.ui[e.toKey()]=r),r}getGlobalsCache(){return this.hi}getTargetCache(){return this.Pi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ii}runTransaction(e,t,r){ne("MemoryPersistence","Starting transaction:",e);let i=new Nl(this.ci.next());return this.referenceDelegate.Ei(),r(i).next((s=>this.referenceDelegate.di(i).next((()=>s)))).toPromise().then((s=>(i.raiseOnCommittedEvent(),s)))}Ai(e,t){return G.or(Object.values(this.ui).map((r=>()=>r.containsKey(e,t))))}},Nl=class extends ju{constructor(e){super(),this.currentSequenceNumber=e}},Dl=class n{constructor(e){this.persistence=e,this.Ri=new vs,this.Vi=null}static mi(e){return new n(e)}get fi(){if(this.Vi)return this.Vi;throw ae(60996)}addReference(e,t,r){return this.Ri.addReference(r,t),this.fi.delete(r.toString()),G.resolve()}removeReference(e,t,r){return this.Ri.removeReference(r,t),this.fi.add(r.toString()),G.resolve()}markPotentiallyOrphaned(e,t){return this.fi.add(t.toString()),G.resolve()}removeTarget(e,t){this.Ri.jr(t.targetId).forEach((i=>this.fi.add(i.toString())));let r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,t.targetId).next((i=>{i.forEach((s=>this.fi.add(s.toString())))})).next((()=>r.removeTargetData(e,t)))}Ei(){this.Vi=new Set}di(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return G.forEach(this.fi,(r=>{let i=ce.fromPath(r);return this.gi(e,i).next((s=>{s||t.removeEntry(i,le.min())}))})).next((()=>(this.Vi=null,t.apply(e))))}updateLimboDocument(e,t){return this.gi(e,t).next((r=>{r?this.fi.delete(t.toString()):this.fi.add(t.toString())}))}Ti(e){return 0}gi(e,t){return G.or([()=>G.resolve(this.Ri.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ai(e,t)])}},aa=class n{constructor(e,t){this.persistence=e,this.pi=new an((r=>Wv(r.path)),((r,i)=>r.isEqual(i))),this.garbageCollector=$E(this,t)}static mi(e,t){return new n(e,t)}Ei(){}di(e){return G.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}gr(e){let t=this.wr(e);return this.persistence.getTargetCache().getTargetCount(e).next((r=>t.next((i=>r+i))))}wr(e){let t=0;return this.pr(e,(r=>{t++})).next((()=>t))}pr(e,t){return G.forEach(this.pi,((r,i)=>this.br(e,r,i).next((s=>s?G.resolve():t(i)))))}removeTargets(e,t,r){return this.persistence.getTargetCache().removeTargets(e,t,r)}removeOrphanedDocuments(e,t){let r=0,i=this.persistence.getRemoteDocumentCache(),s=i.newChangeBuffer();return i.ii(e,(a=>this.br(e,a,t).next((c=>{c||(r++,s.removeEntry(a,le.min()))})))).next((()=>s.apply(e))).next((()=>r))}markPotentiallyOrphaned(e,t){return this.pi.set(t,e.currentSequenceNumber),G.resolve()}removeTarget(e,t){let r=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,t,r){return this.pi.set(r,e.currentSequenceNumber),G.resolve()}removeReference(e,t,r){return this.pi.set(r,e.currentSequenceNumber),G.resolve()}updateLimboDocument(e,t){return this.pi.set(t,e.currentSequenceNumber),G.resolve()}Ti(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=Bo(e.data.value)),t}br(e,t,r){return G.or([()=>this.persistence.Ai(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{let i=this.pi.get(t);return G.resolve(i!==void 0&&i>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var xl=class n{constructor(e,t,r,i){this.targetId=e,this.fromCache=t,this.Es=r,this.ds=i}static As(e,t){let r=ve(),i=ve();for(let s of t.docChanges)switch(s.type){case 0:r=r.add(s.doc.key);break;case 1:i=i.add(s.doc.key)}return new n(e,t.fromCache,r,i)}};/**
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
 */var Ol=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vl=class{constructor(){this.Rs=!1,this.Vs=!1,this.fs=100,this.gs=(function(){return Lf()?8:Gv(rt())>0?6:4})()}initialize(e,t){this.ps=e,this.indexManager=t,this.Rs=!0}getDocumentsMatchingQuery(e,t,r,i){let s={result:null};return this.ys(e,t).next((a=>{s.result=a})).next((()=>{if(!s.result)return this.ws(e,t,i,r).next((a=>{s.result=a}))})).next((()=>{if(s.result)return;let a=new Ol;return this.Ss(e,t,a).next((c=>{if(s.result=c,this.Vs)return this.bs(e,t,a,c.size)}))})).next((()=>s.result))}bs(e,t,r,i){return r.documentReadCount<this.fs?(Ur()<=we.DEBUG&&ne("QueryEngine","SDK will not create cache indexes for query:",Br(t),"since it only creates cache indexes for collection contains","more than or equal to",this.fs,"documents"),G.resolve()):(Ur()<=we.DEBUG&&ne("QueryEngine","Query:",Br(t),"scans",r.documentReadCount,"local documents and returns",i,"documents as results."),r.documentReadCount>this.gs*i?(Ur()<=we.DEBUG&&ne("QueryEngine","The SDK decides to create cache indexes for query:",Br(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,$t(t))):G.resolve())}ys(e,t){if(rm(t))return G.resolve(null);let r=$t(t);return this.indexManager.getIndexType(e,r).next((i=>i===0?null:(t.limit!==null&&i===1&&(t=rl(t,null,"F"),r=$t(t)),this.indexManager.getDocumentsMatchingTarget(e,r).next((s=>{let a=ve(...s);return this.ps.getDocuments(e,a).next((c=>this.indexManager.getMinOffset(e,r).next((u=>{let l=this.Ds(t,c);return this.Cs(t,l,a,u.readTime)?this.ys(e,rl(t,null,"F")):this.vs(e,l,t,u)}))))})))))}ws(e,t,r,i){return rm(t)||i.isEqual(le.min())?G.resolve(null):this.ps.getDocuments(e,r).next((s=>{let a=this.Ds(t,s);return this.Cs(t,a,r,i)?G.resolve(null):(Ur()<=we.DEBUG&&ne("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),Br(t)),this.vs(e,a,t,qv(i,ps)).next((c=>c)))}))}Ds(e,t){let r=new et(lg(e));return t.forEach(((i,s)=>{Pa(e,s)&&(r=r.add(s))})),r}Cs(e,t,r,i){if(e.limit===null)return!1;if(r.size!==t.size)return!0;let s=e.limitType==="F"?t.last():t.first();return!!s&&(s.hasPendingWrites||s.version.compareTo(i)>0)}Ss(e,t,r){return Ur()<=we.DEBUG&&ne("QueryEngine","Using full collection scan to execute query:",Br(t)),this.ps.getDocumentsMatchingQuery(e,t,hr.min(),r)}vs(e,t,r,i){return this.ps.getDocumentsMatchingQuery(e,r,i).next((s=>(t.forEach((a=>{s=s.insert(a.key,a)})),s)))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ch="LocalStore",GE=3e8,Ml=class{constructor(e,t,r,i){this.persistence=e,this.Fs=t,this.serializer=i,this.Ms=new qe(Ie),this.xs=new an((s=>Sh(s)),Rh),this.Os=new Map,this.Ns=e.getRemoteDocumentCache(),this.Pi=e.getTargetCache(),this.Ii=e.getBundleCache(),this.Bs(r)}Bs(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new Tl(this.Ns,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Ns.setIndexManager(this.indexManager),this.Fs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(t=>e.collect(t,this.Ms)))}};function KE(n,e,t,r){return new Ml(n,e,t,r)}async function Dg(n,e){let t=de(n);return await t.persistence.runTransaction("Handle user change","readonly",(r=>{let i;return t.mutationQueue.getAllMutationBatches(r).next((s=>(i=s,t.Bs(e),t.mutationQueue.getAllMutationBatches(r)))).next((s=>{let a=[],c=[],u=ve();for(let l of i){a.push(l.batchId);for(let g of l.mutations)u=u.add(g.key)}for(let l of s){c.push(l.batchId);for(let g of l.mutations)u=u.add(g.key)}return t.localDocuments.getDocuments(r,u).next((l=>({Ls:l,removedBatchIds:a,addedBatchIds:c})))}))}))}function WE(n,e){let t=de(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",(r=>{let i=e.batch.keys(),s=t.Ns.newChangeBuffer({trackRemovals:!0});return(function(c,u,l,g){let y=l.batch,b=y.keys(),A=G.resolve();return b.forEach((S=>{A=A.next((()=>g.getEntry(u,S))).next((P=>{let C=l.docVersions.get(S);be(C!==null,48541),P.version.compareTo(C)<0&&(y.applyToRemoteDocument(P,l),P.isValidDocument()&&(P.setReadTime(l.commitVersion),g.addEntry(P)))}))})),A.next((()=>c.mutationQueue.removeMutationBatch(u,y)))})(t,r,e,s).next((()=>s.apply(r))).next((()=>t.mutationQueue.performConsistencyCheck(r))).next((()=>t.documentOverlayCache.removeOverlaysForBatchId(r,i,e.batch.batchId))).next((()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,(function(c){let u=ve();for(let l=0;l<c.mutationResults.length;++l)c.mutationResults[l].transformResults.length>0&&(u=u.add(c.batch.mutations[l].key));return u})(e)))).next((()=>t.localDocuments.getDocuments(r,i)))}))}function xg(n){let e=de(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(t=>e.Pi.getLastRemoteSnapshotVersion(t)))}function HE(n,e){let t=de(n),r=e.snapshotVersion,i=t.Ms;return t.persistence.runTransaction("Apply remote event","readwrite-primary",(s=>{let a=t.Ns.newChangeBuffer({trackRemovals:!0});i=t.Ms;let c=[];e.targetChanges.forEach(((g,y)=>{let b=i.get(y);if(!b)return;c.push(t.Pi.removeMatchingKeys(s,g.removedDocuments,y).next((()=>t.Pi.addMatchingKeys(s,g.addedDocuments,y))));let A=b.withSequenceNumber(s.currentSequenceNumber);e.targetMismatches.get(y)!==null?A=A.withResumeToken(st.EMPTY_BYTE_STRING,le.min()).withLastLimboFreeSnapshotVersion(le.min()):g.resumeToken.approximateByteSize()>0&&(A=A.withResumeToken(g.resumeToken,r)),i=i.insert(y,A),(function(P,C,F){return P.resumeToken.approximateByteSize()===0||C.snapshotVersion.toMicroseconds()-P.snapshotVersion.toMicroseconds()>=GE?!0:F.addedDocuments.size+F.modifiedDocuments.size+F.removedDocuments.size>0})(b,A,g)&&c.push(t.Pi.updateTargetData(s,A))}));let u=cn(),l=ve();if(e.documentUpdates.forEach((g=>{e.resolvedLimboDocuments.has(g)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(s,g))})),c.push(QE(s,a,e.documentUpdates).next((g=>{u=g.ks,l=g.qs}))),!r.isEqual(le.min())){let g=t.Pi.getLastRemoteSnapshotVersion(s).next((y=>t.Pi.setTargetsMetadata(s,s.currentSequenceNumber,r)));c.push(g)}return G.waitFor(c).next((()=>a.apply(s))).next((()=>t.localDocuments.getLocalViewOfDocuments(s,u,l))).next((()=>u))})).then((s=>(t.Ms=i,s)))}function QE(n,e,t){let r=ve(),i=ve();return t.forEach((s=>r=r.add(s))),e.getEntries(n,r).next((s=>{let a=cn();return t.forEach(((c,u)=>{let l=s.get(c);u.isFoundDocument()!==l.isFoundDocument()&&(i=i.add(c)),u.isNoDocument()&&u.version.isEqual(le.min())?(e.removeEntry(c,u.readTime),a=a.insert(c,u)):!l.isValidDocument()||u.version.compareTo(l.version)>0||u.version.compareTo(l.version)===0&&l.hasPendingWrites?(e.addEntry(u),a=a.insert(c,u)):ne(Ch,"Ignoring outdated watch update for ",c,". Current version:",l.version," Watch version:",u.version)})),{ks:a,qs:i}}))}function JE(n,e){let t=de(n);return t.persistence.runTransaction("Get next mutation batch","readonly",(r=>(e===void 0&&(e=vh),t.mutationQueue.getNextMutationBatchAfterBatchId(r,e))))}function YE(n,e){let t=de(n);return t.persistence.runTransaction("Allocate target","readwrite",(r=>{let i;return t.Pi.getTargetData(r,e).next((s=>s?(i=s,G.resolve(i)):t.Pi.allocateTargetId(r).next((a=>(i=new ws(e,a,"TargetPurposeListen",r.currentSequenceNumber),t.Pi.addTargetData(r,i).next((()=>i)))))))})).then((r=>{let i=t.Ms.get(r.targetId);return(i===null||r.snapshotVersion.compareTo(i.snapshotVersion)>0)&&(t.Ms=t.Ms.insert(r.targetId,r),t.xs.set(e,r.targetId)),r}))}async function Ll(n,e,t){let r=de(n),i=r.Ms.get(e),s=t?"readwrite":"readwrite-primary";try{t||await r.persistence.runTransaction("Release target",s,(a=>r.persistence.referenceDelegate.removeTarget(a,i)))}catch(a){if(!di(a))throw a;ne(Ch,`Failed to update sequence numbers for target ${e}: ${a}`)}r.Ms=r.Ms.remove(e),r.xs.delete(i.target)}function mm(n,e,t){let r=de(n),i=le.min(),s=ve();return r.persistence.runTransaction("Execute query","readwrite",(a=>(function(u,l,g){let y=de(u),b=y.xs.get(g);return b!==void 0?G.resolve(y.Ms.get(b)):y.Pi.getTargetData(l,g)})(r,a,$t(e)).next((c=>{if(c)return i=c.lastLimboFreeSnapshotVersion,r.Pi.getMatchingKeysForTargetId(a,c.targetId).next((u=>{s=u}))})).next((()=>r.Fs.getDocumentsMatchingQuery(a,e,t?i:le.min(),t?s:ve()))).next((c=>(XE(r,lE(e),c),{documents:c,Qs:s})))))}function XE(n,e,t){let r=n.Os.get(e)||le.min();t.forEach(((i,s)=>{s.readTime.compareTo(r)>0&&(r=s.readTime)})),n.Os.set(e,r)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var ca=class{constructor(){this.activeTargetIds=gE()}zs(e){this.activeTargetIds=this.activeTargetIds.add(e)}js(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Gs(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}};var Fl=class{constructor(){this.Mo=new ca,this.xo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,r){}addLocalQueryTarget(e,t=!0){return t&&this.Mo.zs(e),this.xo[e]||"not-current"}updateQueryState(e,t,r){this.xo[e]=t}removeLocalQueryTarget(e){this.Mo.js(e)}isLocalQueryTarget(e){return this.Mo.activeTargetIds.has(e)}clearQueryState(e){delete this.xo[e]}getAllActiveQueryTargets(){return this.Mo.activeTargetIds}isActiveQueryTarget(e){return this.Mo.activeTargetIds.has(e)}start(){return this.Mo=new ca,Promise.resolve()}handleUserChange(e,t,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ul=class{Oo(e){}shutdown(){}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gm="ConnectivityMonitor",ua=class{constructor(){this.No=()=>this.Bo(),this.Lo=()=>this.ko(),this.qo=[],this.Qo()}Oo(e){this.qo.push(e)}shutdown(){window.removeEventListener("online",this.No),window.removeEventListener("offline",this.Lo)}Qo(){window.addEventListener("online",this.No),window.addEventListener("offline",this.Lo)}Bo(){ne(gm,"Network connectivity changed: AVAILABLE");for(let e of this.qo)e(0)}ko(){ne(gm,"Network connectivity changed: UNAVAILABLE");for(let e of this.qo)e(1)}static v(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};/**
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
 */var Uo=null;function Bl(){return Uo===null?Uo=(function(){return 268435456+Math.round(2147483648*Math.random())})():Uo++,"0x"+Uo.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Nu="RestConnection",ZE={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"},ql=class{get $o(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.Uo=t+"://"+e.host,this.Ko=`projects/${r}/databases/${i}`,this.Wo=this.databaseId.database===Ho?`project_id=${r}`:`project_id=${r}&database_id=${i}`}Go(e,t,r,i,s){let a=Bl(),c=this.zo(e,t.toUriEncodedString());ne(Nu,`Sending RPC '${e}' ${a}:`,c,r);let u={"google-cloud-resource-prefix":this.Ko,"x-goog-request-params":this.Wo};this.jo(u,i,s);let{host:l}=new URL(c),g=Jn(l);return this.Jo(e,c,u,r,g).then((y=>(ne(Nu,`Received RPC '${e}' ${a}: `,y),y)),(y=>{throw Kr(Nu,`RPC '${e}' ${a} failed with error: `,y,"url: ",c,"request:",r),y}))}Ho(e,t,r,i,s,a){return this.Go(e,t,r,i,s)}jo(e,t,r){e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+li})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach(((i,s)=>e[s]=i)),r&&r.headers.forEach(((i,s)=>e[s]=i))}zo(e,t){let r=ZE[e];return`${this.Uo}/v1/${t}:${r}`}terminate(){}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jl=class{constructor(e){this.Yo=e.Yo,this.Zo=e.Zo}Xo(e){this.e_=e}t_(e){this.n_=e}r_(e){this.i_=e}onMessage(e){this.s_=e}close(){this.Zo()}send(e){this.Yo(e)}o_(){this.e_()}__(){this.n_()}a_(e){this.i_(e)}u_(e){this.s_(e)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var it="WebChannelConnection",zl=class extends ql{constructor(e){super(e),this.c_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}Jo(e,t,r,i,s){let a=Bl();return new Promise(((c,u)=>{let l=new Au;l.setWithCredentials(!0),l.listenOnce(Su.COMPLETE,(()=>{try{switch(l.getLastErrorCode()){case ss.NO_ERROR:let y=l.getResponseJson();ne(it,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(y)),c(y);break;case ss.TIMEOUT:ne(it,`RPC '${e}' ${a} timed out`),u(new Z(z.DEADLINE_EXCEEDED,"Request time out"));break;case ss.HTTP_ERROR:let b=l.getStatus();if(ne(it,`RPC '${e}' ${a} failed with status:`,b,"response text:",l.getResponseText()),b>0){let A=l.getResponseJson();Array.isArray(A)&&(A=A[0]);let S=A?.error;if(S&&S.status&&S.message){let P=(function(F){let k=F.toLowerCase().replace(/_/g,"-");return Object.values(z).indexOf(k)>=0?k:z.UNKNOWN})(S.status);u(new Z(P,S.message))}else u(new Z(z.UNKNOWN,"Server responded with status "+l.getStatus()))}else u(new Z(z.UNAVAILABLE,"Connection failed."));break;default:ae(9055,{l_:e,streamId:a,h_:l.getLastErrorCode(),P_:l.getLastError()})}}finally{ne(it,`RPC '${e}' ${a} completed.`)}}));let g=JSON.stringify(i);ne(it,`RPC '${e}' ${a} sending request:`,i),l.send(t,"POST",g,r,15)}))}T_(e,t,r){let i=Bl(),s=[this.Uo,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=ku(),c=Pu(),u={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},l=this.longPollingOptions.timeoutSeconds;l!==void 0&&(u.longPollingTimeout=Math.round(1e3*l)),this.useFetchStreams&&(u.useFetchStreams=!0),this.jo(u.initMessageHeaders,t,r),u.encodeInitMessageHeaders=!0;let g=s.join("");ne(it,`Creating RPC '${e}' stream ${i}: ${g}`,u);let y=a.createWebChannel(g,u);this.I_(y);let b=!1,A=!1,S=new jl({Yo:C=>{A?ne(it,`Not sending because RPC '${e}' stream ${i} is closed:`,C):(b||(ne(it,`Opening RPC '${e}' stream ${i} transport.`),y.open(),b=!0),ne(it,`RPC '${e}' stream ${i} sending:`,C),y.send(C))},Zo:()=>y.close()}),P=(C,F,k)=>{C.listen(F,(V=>{try{k(V)}catch(x){setTimeout((()=>{throw x}),0)}}))};return P(y,Fr.EventType.OPEN,(()=>{A||(ne(it,`RPC '${e}' stream ${i} transport opened.`),S.o_())})),P(y,Fr.EventType.CLOSE,(()=>{A||(A=!0,ne(it,`RPC '${e}' stream ${i} transport closed`),S.a_(),this.E_(y))})),P(y,Fr.EventType.ERROR,(C=>{A||(A=!0,Kr(it,`RPC '${e}' stream ${i} transport errored. Name:`,C.name,"Message:",C.message),S.a_(new Z(z.UNAVAILABLE,"The operation could not be completed")))})),P(y,Fr.EventType.MESSAGE,(C=>{if(!A){let F=C.data[0];be(!!F,16349);let k=F,V=k?.error||k[0]?.error;if(V){ne(it,`RPC '${e}' stream ${i} received error:`,V);let x=V.status,M=(function(d){let f=$e[d];if(f!==void 0)return Eg(f)})(x),I=V.message;M===void 0&&(M=z.INTERNAL,I="Unknown error status: "+x+" with message "+V.message),A=!0,S.a_(new Z(M,I)),y.close()}else ne(it,`RPC '${e}' stream ${i} received:`,F),S.u_(F)}})),P(c,Ru.STAT_EVENT,(C=>{C.stat===Mo.PROXY?ne(it,`RPC '${e}' stream ${i} detected buffering proxy`):C.stat===Mo.NOPROXY&&ne(it,`RPC '${e}' stream ${i} detected no buffering proxy`)})),setTimeout((()=>{S.__()}),0),S}terminate(){this.c_.forEach((e=>e.close())),this.c_=[]}I_(e){this.c_.push(e)}E_(e){this.c_=this.c_.filter((t=>t===e))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */function Du(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ka(n){return new hl(n,!0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Es=class{constructor(e,t,r=1e3,i=1.5,s=6e4){this.Mi=e,this.timerId=t,this.d_=r,this.A_=i,this.R_=s,this.V_=0,this.m_=null,this.f_=Date.now(),this.reset()}reset(){this.V_=0}g_(){this.V_=this.R_}p_(e){this.cancel();let t=Math.floor(this.V_+this.y_()),r=Math.max(0,Date.now()-this.f_),i=Math.max(0,t-r);i>0&&ne("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.V_} ms, delay with jitter: ${t} ms, last attempt: ${r} ms ago)`),this.m_=this.Mi.enqueueAfterDelay(this.timerId,i,(()=>(this.f_=Date.now(),e()))),this.V_*=this.A_,this.V_<this.d_&&(this.V_=this.d_),this.V_>this.R_&&(this.V_=this.R_)}w_(){this.m_!==null&&(this.m_.skipDelay(),this.m_=null)}cancel(){this.m_!==null&&(this.m_.cancel(),this.m_=null)}y_(){return(Math.random()-.5)*this.V_}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ym="PersistentStream",la=class{constructor(e,t,r,i,s,a,c,u){this.Mi=e,this.S_=r,this.b_=i,this.connection=s,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=c,this.listener=u,this.state=0,this.D_=0,this.C_=null,this.v_=null,this.stream=null,this.F_=0,this.M_=new Es(e,t)}x_(){return this.state===1||this.state===5||this.O_()}O_(){return this.state===2||this.state===3}start(){this.F_=0,this.state!==4?this.auth():this.N_()}async stop(){this.x_()&&await this.close(0)}B_(){this.state=0,this.M_.reset()}L_(){this.O_()&&this.C_===null&&(this.C_=this.Mi.enqueueAfterDelay(this.S_,6e4,(()=>this.k_())))}q_(e){this.Q_(),this.stream.send(e)}async k_(){if(this.O_())return this.close(0)}Q_(){this.C_&&(this.C_.cancel(),this.C_=null)}U_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.Q_(),this.U_(),this.M_.cancel(),this.D_++,e!==4?this.M_.reset():t&&t.code===z.RESOURCE_EXHAUSTED?(rn(t.toString()),rn("Using maximum backoff delay to prevent overloading the backend."),this.M_.g_()):t&&t.code===z.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.K_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.r_(t)}K_(){}auth(){this.state=1;let e=this.W_(this.D_),t=this.D_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([r,i])=>{this.D_===t&&this.G_(r,i)}),(r=>{e((()=>{let i=new Z(z.UNKNOWN,"Fetching auth token failed: "+r.message);return this.z_(i)}))}))}G_(e,t){let r=this.W_(this.D_);this.stream=this.j_(e,t),this.stream.Xo((()=>{r((()=>this.listener.Xo()))})),this.stream.t_((()=>{r((()=>(this.state=2,this.v_=this.Mi.enqueueAfterDelay(this.b_,1e4,(()=>(this.O_()&&(this.state=3),Promise.resolve()))),this.listener.t_())))})),this.stream.r_((i=>{r((()=>this.z_(i)))})),this.stream.onMessage((i=>{r((()=>++this.F_==1?this.J_(i):this.onNext(i)))}))}N_(){this.state=5,this.M_.p_((async()=>{this.state=0,this.start()}))}z_(e){return ne(ym,`close with error: ${e}`),this.stream=null,this.close(4,e)}W_(e){return t=>{this.Mi.enqueueAndForget((()=>this.D_===e?t():(ne(ym,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}},$l=class extends la{constructor(e,t,r,i,s,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,r,i,a),this.serializer=s}j_(e,t){return this.connection.T_("Listen",e,t)}J_(e){return this.onNext(e)}onNext(e){this.M_.reset();let t=DE(this.serializer,e),r=(function(s){if(!("targetChange"in s))return le.min();let a=s.targetChange;return a.targetIds&&a.targetIds.length?le.min():a.readTime?yt(a.readTime):le.min()})(e);return this.listener.H_(t,r)}Y_(e){let t={};t.database=pl(this.serializer),t.addTarget=(function(s,a){let c,u=a.target;if(c=tl(u)?{documents:OE(s,u)}:{query:VE(s,u).ft},c.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){c.resumeToken=Tg(s,a.resumeToken);let l=dl(s,a.expectedCount);l!==null&&(c.expectedCount=l)}else if(a.snapshotVersion.compareTo(le.min())>0){c.readTime=ra(s,a.snapshotVersion.toTimestamp());let l=dl(s,a.expectedCount);l!==null&&(c.expectedCount=l)}return c})(this.serializer,e);let r=LE(this.serializer,e);r&&(t.labels=r),this.q_(t)}Z_(e){let t={};t.database=pl(this.serializer),t.removeTarget=e,this.q_(t)}},Gl=class extends la{constructor(e,t,r,i,s,a){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,r,i,a),this.serializer=s}get X_(){return this.F_>0}start(){this.lastStreamToken=void 0,super.start()}K_(){this.X_&&this.ea([])}j_(e,t){return this.connection.T_("Write",e,t)}J_(e){return be(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,be(!e.writeResults||e.writeResults.length===0,55816),this.listener.ta()}onNext(e){be(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.M_.reset();let t=xE(e.writeResults,e.commitTime),r=yt(e.commitTime);return this.listener.na(r,t)}ra(){let e={};e.database=pl(this.serializer),this.q_(e)}ea(e){let t={streamToken:this.lastStreamToken,writes:e.map((r=>Rg(this.serializer,r)))};this.q_(t)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Kl=class{},Wl=class extends Kl{constructor(e,t,r,i){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=i,this.ia=!1}sa(){if(this.ia)throw new Z(z.FAILED_PRECONDITION,"The client has already been terminated.")}Go(e,t,r,i){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([s,a])=>this.connection.Go(e,fl(t,r),i,s,a))).catch((s=>{throw s.name==="FirebaseError"?(s.code===z.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),s):new Z(z.UNKNOWN,s.toString())}))}Ho(e,t,r,i,s){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([a,c])=>this.connection.Ho(e,fl(t,r),i,a,c,s))).catch((a=>{throw a.name==="FirebaseError"?(a.code===z.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new Z(z.UNKNOWN,a.toString())}))}terminate(){this.ia=!0,this.connection.terminate()}},Hl=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.oa=0,this._a=null,this.aa=!0}ua(){this.oa===0&&(this.ca("Unknown"),this._a=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this._a=null,this.la("Backend didn't respond within 10 seconds."),this.ca("Offline"),Promise.resolve()))))}ha(e){this.state==="Online"?this.ca("Unknown"):(this.oa++,this.oa>=1&&(this.Pa(),this.la(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ca("Offline")))}set(e){this.Pa(),this.oa=0,e==="Online"&&(this.aa=!1),this.ca(e)}ca(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}la(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.aa?(rn(t),this.aa=!1):ne("OnlineStateTracker",t)}Pa(){this._a!==null&&(this._a.cancel(),this._a=null)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gr="RemoteStore",Ql=class{constructor(e,t,r,i,s){this.localStore=e,this.datastore=t,this.asyncQueue=r,this.remoteSyncer={},this.Ta=[],this.Ia=new Map,this.Ea=new Set,this.da=[],this.Aa=s,this.Aa.Oo((a=>{r.enqueueAndForget((async()=>{wr(this)&&(ne(gr,"Restarting streams for network reachability change."),await(async function(u){let l=de(u);l.Ea.add(4),await Cs(l),l.Ra.set("Unknown"),l.Ea.delete(4),await Ca(l)})(this))}))})),this.Ra=new Hl(r,i)}};async function Ca(n){if(wr(n))for(let e of n.da)await e(!0)}async function Cs(n){for(let e of n.da)await e(!1)}function Og(n,e){let t=de(n);t.Ia.has(e.targetId)||(t.Ia.set(e.targetId,e),Oh(t)?xh(t):fi(t).O_()&&Dh(t,e))}function Nh(n,e){let t=de(n),r=fi(t);t.Ia.delete(e),r.O_()&&Vg(t,e),t.Ia.size===0&&(r.O_()?r.L_():wr(t)&&t.Ra.set("Unknown"))}function Dh(n,e){if(n.Va.Ue(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(le.min())>0){let t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}fi(n).Y_(e)}function Vg(n,e){n.Va.Ue(e),fi(n).Z_(e)}function xh(n){n.Va=new ll({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),At:e=>n.Ia.get(e)||null,ht:()=>n.datastore.serializer.databaseId}),fi(n).start(),n.Ra.ua()}function Oh(n){return wr(n)&&!fi(n).x_()&&n.Ia.size>0}function wr(n){return de(n).Ea.size===0}function Mg(n){n.Va=void 0}async function eT(n){n.Ra.set("Online")}async function tT(n){n.Ia.forEach(((e,t)=>{Dh(n,e)}))}async function nT(n,e){Mg(n),Oh(n)?(n.Ra.ha(e),xh(n)):n.Ra.set("Unknown")}async function rT(n,e,t){if(n.Ra.set("Online"),e instanceof ta&&e.state===2&&e.cause)try{await(async function(i,s){let a=s.cause;for(let c of s.targetIds)i.Ia.has(c)&&(await i.remoteSyncer.rejectListen(c,a),i.Ia.delete(c),i.Va.removeTarget(c))})(n,e)}catch(r){ne(gr,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await ha(n,r)}else if(e instanceof $r?n.Va.Ze(e):e instanceof ea?n.Va.st(e):n.Va.tt(e),!t.isEqual(le.min()))try{let r=await xg(n.localStore);t.compareTo(r)>=0&&await(function(s,a){let c=s.Va.Tt(a);return c.targetChanges.forEach(((u,l)=>{if(u.resumeToken.approximateByteSize()>0){let g=s.Ia.get(l);g&&s.Ia.set(l,g.withResumeToken(u.resumeToken,a))}})),c.targetMismatches.forEach(((u,l)=>{let g=s.Ia.get(u);if(!g)return;s.Ia.set(u,g.withResumeToken(st.EMPTY_BYTE_STRING,g.snapshotVersion)),Vg(s,u);let y=new ws(g.target,u,l,g.sequenceNumber);Dh(s,y)})),s.remoteSyncer.applyRemoteEvent(c)})(n,t)}catch(r){ne(gr,"Failed to raise snapshot:",r),await ha(n,r)}}async function ha(n,e,t){if(!di(e))throw e;n.Ea.add(1),await Cs(n),n.Ra.set("Offline"),t||(t=()=>xg(n.localStore)),n.asyncQueue.enqueueRetryable((async()=>{ne(gr,"Retrying IndexedDB access"),await t(),n.Ea.delete(1),await Ca(n)}))}function Lg(n,e){return e().catch((t=>ha(n,t,e)))}async function Na(n){let e=de(n),t=On(e),r=e.Ta.length>0?e.Ta[e.Ta.length-1].batchId:vh;for(;iT(e);)try{let i=await JE(e.localStore,r);if(i===null){e.Ta.length===0&&t.L_();break}r=i.batchId,sT(e,i)}catch(i){await ha(e,i)}Fg(e)&&Ug(e)}function iT(n){return wr(n)&&n.Ta.length<10}function sT(n,e){n.Ta.push(e);let t=On(n);t.O_()&&t.X_&&t.ea(e.mutations)}function Fg(n){return wr(n)&&!On(n).x_()&&n.Ta.length>0}function Ug(n){On(n).start()}async function oT(n){On(n).ra()}async function aT(n){let e=On(n);for(let t of n.Ta)e.ea(t.mutations)}async function cT(n,e,t){let r=n.Ta.shift(),i=ol.from(r,e,t);await Lg(n,(()=>n.remoteSyncer.applySuccessfulWrite(i))),await Na(n)}async function uT(n,e){e&&On(n).X_&&await(async function(r,i){if((function(a){return vg(a)&&a!==z.ABORTED})(i.code)){let s=r.Ta.shift();On(r).B_(),await Lg(r,(()=>r.remoteSyncer.rejectFailedWrite(s.batchId,i))),await Na(r)}})(n,e),Fg(n)&&Ug(n)}async function _m(n,e){let t=de(n);t.asyncQueue.verifyOperationInProgress(),ne(gr,"RemoteStore received new credentials");let r=wr(t);t.Ea.add(3),await Cs(t),r&&t.Ra.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ea.delete(3),await Ca(t)}async function lT(n,e){let t=de(n);e?(t.Ea.delete(2),await Ca(t)):e||(t.Ea.add(2),await Cs(t),t.Ra.set("Unknown"))}function fi(n){return n.ma||(n.ma=(function(t,r,i){let s=de(t);return s.sa(),new $l(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)})(n.datastore,n.asyncQueue,{Xo:eT.bind(null,n),t_:tT.bind(null,n),r_:nT.bind(null,n),H_:rT.bind(null,n)}),n.da.push((async e=>{e?(n.ma.B_(),Oh(n)?xh(n):n.Ra.set("Unknown")):(await n.ma.stop(),Mg(n))}))),n.ma}function On(n){return n.fa||(n.fa=(function(t,r,i){let s=de(t);return s.sa(),new Gl(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)})(n.datastore,n.asyncQueue,{Xo:()=>Promise.resolve(),t_:oT.bind(null,n),r_:uT.bind(null,n),ta:aT.bind(null,n),na:cT.bind(null,n)}),n.da.push((async e=>{e?(n.fa.B_(),await Na(n)):(await n.fa.stop(),n.Ta.length>0&&(ne(gr,`Stopping write stream with ${n.Ta.length} pending writes`),n.Ta=[]))}))),n.fa}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Jl=class n{constructor(e,t,r,i,s){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=r,this.op=i,this.removalCallback=s,this.deferred=new kt,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((a=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,t,r,i,s){let a=Date.now()+r,c=new n(e,t,a,i,s);return c.start(r),c}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new Z(z.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function Vh(n,e){if(rn("AsyncQueue",`${e}: ${n}`),di(n))return new Z(z.UNAVAILABLE,`${e}: ${n}`);throw n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var da=class n{static emptySet(e){return new n(e.comparator)}constructor(e){this.comparator=e?(t,r)=>e(t,r)||ce.comparator(t.key,r.key):(t,r)=>ce.comparator(t.key,r.key),this.keyedMap=os(),this.sortedSet=new qe(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((t,r)=>(e(t),!1)))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;t.hasNext();){let i=t.getNext().key,s=r.getNext().key;if(!i.isEqual(s))return!1}return!0}toString(){let e=[];return this.forEach((t=>{e.push(t.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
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
 */var fa=class{constructor(){this.ga=new qe(ce.comparator)}track(e){let t=e.doc.key,r=this.ga.get(t);r?e.type!==0&&r.type===3?this.ga=this.ga.insert(t,e):e.type===3&&r.type!==1?this.ga=this.ga.insert(t,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.ga=this.ga.insert(t,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.ga=this.ga.insert(t,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.ga=this.ga.remove(t):e.type===1&&r.type===2?this.ga=this.ga.insert(t,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.ga=this.ga.insert(t,{type:2,doc:e.doc}):ae(63341,{Rt:e,pa:r}):this.ga=this.ga.insert(t,e)}ya(){let e=[];return this.ga.inorderTraversal(((t,r)=>{e.push(r)})),e}},ii=class n{constructor(e,t,r,i,s,a,c,u,l){this.query=e,this.docs=t,this.oldDocs=r,this.docChanges=i,this.mutatedKeys=s,this.fromCache=a,this.syncStateChanged=c,this.excludesMetadataChanges=u,this.hasCachedResults=l}static fromInitialDocuments(e,t,r,i,s){let a=[];return t.forEach((c=>{a.push({type:0,doc:c})})),new n(e,t,da.emptySet(t),a,r,i,!0,!1,s)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Ra(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,r=e.docChanges;if(t.length!==r.length)return!1;for(let i=0;i<t.length;i++)if(t[i].type!==r[i].type||!t[i].doc.isEqual(r[i].doc))return!1;return!0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yl=class{constructor(){this.wa=void 0,this.Sa=[]}ba(){return this.Sa.some((e=>e.Da()))}},Xl=class{constructor(){this.queries=wm(),this.onlineState="Unknown",this.Ca=new Set}terminate(){(function(t,r){let i=de(t),s=i.queries;i.queries=wm(),s.forEach(((a,c)=>{for(let u of c.Sa)u.onError(r)}))})(this,new Z(z.ABORTED,"Firestore shutting down"))}};function wm(){return new an((n=>ug(n)),Ra)}async function Mh(n,e){let t=de(n),r=3,i=e.query,s=t.queries.get(i);s?!s.ba()&&e.Da()&&(r=2):(s=new Yl,r=e.Da()?0:1);try{switch(r){case 0:s.wa=await t.onListen(i,!0);break;case 1:s.wa=await t.onListen(i,!1);break;case 2:await t.onFirstRemoteStoreListen(i)}}catch(a){let c=Vh(a,`Initialization of query '${Br(e.query)}' failed`);return void e.onError(c)}t.queries.set(i,s),s.Sa.push(e),e.va(t.onlineState),s.wa&&e.Fa(s.wa)&&Fh(t)}async function Lh(n,e){let t=de(n),r=e.query,i=3,s=t.queries.get(r);if(s){let a=s.Sa.indexOf(e);a>=0&&(s.Sa.splice(a,1),s.Sa.length===0?i=e.Da()?0:1:!s.ba()&&e.Da()&&(i=2))}switch(i){case 0:return t.queries.delete(r),t.onUnlisten(r,!0);case 1:return t.queries.delete(r),t.onUnlisten(r,!1);case 2:return t.onLastRemoteStoreUnlisten(r);default:return}}function hT(n,e){let t=de(n),r=!1;for(let i of e){let s=i.query,a=t.queries.get(s);if(a){for(let c of a.Sa)c.Fa(i)&&(r=!0);a.wa=i}}r&&Fh(t)}function dT(n,e,t){let r=de(n),i=r.queries.get(e);if(i)for(let s of i.Sa)s.onError(t);r.queries.delete(e)}function Fh(n){n.Ca.forEach((e=>{e.next()}))}var Zl,Im;(Im=Zl||(Zl={})).Ma="default",Im.Cache="cache";var Ts=class{constructor(e,t,r){this.query=e,this.xa=t,this.Oa=!1,this.Na=null,this.onlineState="Unknown",this.options=r||{}}Fa(e){if(!this.options.includeMetadataChanges){let r=[];for(let i of e.docChanges)i.type!==3&&r.push(i);e=new ii(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.Oa?this.Ba(e)&&(this.xa.next(e),t=!0):this.La(e,this.onlineState)&&(this.ka(e),t=!0),this.Na=e,t}onError(e){this.xa.error(e)}va(e){this.onlineState=e;let t=!1;return this.Na&&!this.Oa&&this.La(this.Na,e)&&(this.ka(this.Na),t=!0),t}La(e,t){if(!e.fromCache||!this.Da())return!0;let r=t!=="Offline";return(!this.options.qa||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Ba(e){if(e.docChanges.length>0)return!0;let t=this.Na&&this.Na.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}ka(e){e=ii.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.Oa=!0,this.xa.next(e)}Da(){return this.options.source!==Zl.Cache}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var pa=class{constructor(e){this.key=e}},ma=class{constructor(e){this.key=e}},eh=class{constructor(e,t){this.query=e,this.Ya=t,this.Za=null,this.hasCachedResults=!1,this.current=!1,this.Xa=ve(),this.mutatedKeys=ve(),this.eu=lg(e),this.tu=new da(this.eu)}get nu(){return this.Ya}ru(e,t){let r=t?t.iu:new fa,i=t?t.tu:this.tu,s=t?t.mutatedKeys:this.mutatedKeys,a=i,c=!1,u=this.query.limitType==="F"&&i.size===this.query.limit?i.last():null,l=this.query.limitType==="L"&&i.size===this.query.limit?i.first():null;if(e.inorderTraversal(((g,y)=>{let b=i.get(g),A=Pa(this.query,y)?y:null,S=!!b&&this.mutatedKeys.has(b.key),P=!!A&&(A.hasLocalMutations||this.mutatedKeys.has(A.key)&&A.hasCommittedMutations),C=!1;b&&A?b.data.isEqual(A.data)?S!==P&&(r.track({type:3,doc:A}),C=!0):this.su(b,A)||(r.track({type:2,doc:A}),C=!0,(u&&this.eu(A,u)>0||l&&this.eu(A,l)<0)&&(c=!0)):!b&&A?(r.track({type:0,doc:A}),C=!0):b&&!A&&(r.track({type:1,doc:b}),C=!0,(u||l)&&(c=!0)),C&&(A?(a=a.add(A),s=P?s.add(g):s.delete(g)):(a=a.delete(g),s=s.delete(g)))})),this.query.limit!==null)for(;a.size>this.query.limit;){let g=this.query.limitType==="F"?a.last():a.first();a=a.delete(g.key),s=s.delete(g.key),r.track({type:1,doc:g})}return{tu:a,iu:r,Cs:c,mutatedKeys:s}}su(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,r,i){let s=this.tu;this.tu=e.tu,this.mutatedKeys=e.mutatedKeys;let a=e.iu.ya();a.sort(((g,y)=>(function(A,S){let P=C=>{switch(C){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return ae(20277,{Rt:C})}};return P(A)-P(S)})(g.type,y.type)||this.eu(g.doc,y.doc))),this.ou(r),i=i??!1;let c=t&&!i?this._u():[],u=this.Xa.size===0&&this.current&&!i?1:0,l=u!==this.Za;return this.Za=u,a.length!==0||l?{snapshot:new ii(this.query,e.tu,s,a,e.mutatedKeys,u===0,l,!1,!!r&&r.resumeToken.approximateByteSize()>0),au:c}:{au:c}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({tu:this.tu,iu:new fa,mutatedKeys:this.mutatedKeys,Cs:!1},!1)):{au:[]}}uu(e){return!this.Ya.has(e)&&!!this.tu.has(e)&&!this.tu.get(e).hasLocalMutations}ou(e){e&&(e.addedDocuments.forEach((t=>this.Ya=this.Ya.add(t))),e.modifiedDocuments.forEach((t=>{})),e.removedDocuments.forEach((t=>this.Ya=this.Ya.delete(t))),this.current=e.current)}_u(){if(!this.current)return[];let e=this.Xa;this.Xa=ve(),this.tu.forEach((r=>{this.uu(r.key)&&(this.Xa=this.Xa.add(r.key))}));let t=[];return e.forEach((r=>{this.Xa.has(r)||t.push(new ma(r))})),this.Xa.forEach((r=>{e.has(r)||t.push(new pa(r))})),t}cu(e){this.Ya=e.Qs,this.Xa=ve();let t=this.ru(e.documents);return this.applyChanges(t,!0)}lu(){return ii.fromInitialDocuments(this.query,this.tu,this.mutatedKeys,this.Za===0,this.hasCachedResults)}},Uh="SyncEngine",th=class{constructor(e,t,r){this.query=e,this.targetId=t,this.view=r}},nh=class{constructor(e){this.key=e,this.hu=!1}},rh=class{constructor(e,t,r,i,s,a){this.localStore=e,this.remoteStore=t,this.eventManager=r,this.sharedClientState=i,this.currentUser=s,this.maxConcurrentLimboResolutions=a,this.Pu={},this.Tu=new an((c=>ug(c)),Ra),this.Iu=new Map,this.Eu=new Set,this.du=new qe(ce.comparator),this.Au=new Map,this.Ru=new vs,this.Vu={},this.mu=new Map,this.fu=Is.cr(),this.onlineState="Unknown",this.gu=void 0}get isPrimaryClient(){return this.gu===!0}};async function fT(n,e,t=!0){let r=Gg(n),i,s=r.Tu.get(e);return s?(r.sharedClientState.addLocalQueryTarget(s.targetId),i=s.view.lu()):i=await Bg(r,e,t,!0),i}async function pT(n,e){let t=Gg(n);await Bg(t,e,!0,!1)}async function Bg(n,e,t,r){let i=await YE(n.localStore,$t(e)),s=i.targetId,a=n.sharedClientState.addLocalQueryTarget(s,t),c;return r&&(c=await mT(n,e,s,a==="current",i.resumeToken)),n.isPrimaryClient&&t&&Og(n.remoteStore,i),c}async function mT(n,e,t,r,i){n.pu=(y,b,A)=>(async function(P,C,F,k){let V=C.view.ru(F);V.Cs&&(V=await mm(P.localStore,C.query,!1).then((({documents:m})=>C.view.ru(m,V))));let x=k&&k.targetChanges.get(C.targetId),M=k&&k.targetMismatches.get(C.targetId)!=null,I=C.view.applyChanges(V,P.isPrimaryClient,x,M);return Em(P,C.targetId,I.au),I.snapshot})(n,y,b,A);let s=await mm(n.localStore,e,!0),a=new eh(e,s.Qs),c=a.ru(s.documents),u=_s.createSynthesizedTargetChangeForCurrentChange(t,r&&n.onlineState!=="Offline",i),l=a.applyChanges(c,n.isPrimaryClient,u);Em(n,t,l.au);let g=new th(e,t,a);return n.Tu.set(e,g),n.Iu.has(t)?n.Iu.get(t).push(e):n.Iu.set(t,[e]),l.snapshot}async function gT(n,e,t){let r=de(n),i=r.Tu.get(e),s=r.Iu.get(i.targetId);if(s.length>1)return r.Iu.set(i.targetId,s.filter((a=>!Ra(a,e)))),void r.Tu.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(i.targetId),r.sharedClientState.isActiveQueryTarget(i.targetId)||await Ll(r.localStore,i.targetId,!1).then((()=>{r.sharedClientState.clearQueryState(i.targetId),t&&Nh(r.remoteStore,i.targetId),ih(r,i.targetId)})).catch(hi)):(ih(r,i.targetId),await Ll(r.localStore,i.targetId,!0))}async function yT(n,e){let t=de(n),r=t.Tu.get(e),i=t.Iu.get(r.targetId);t.isPrimaryClient&&i.length===1&&(t.sharedClientState.removeLocalQueryTarget(r.targetId),Nh(t.remoteStore,r.targetId))}async function _T(n,e,t){let r=AT(n);try{let i=await(function(a,c){let u=de(a),l=ke.now(),g=c.reduce(((A,S)=>A.add(S.key)),ve()),y,b;return u.persistence.runTransaction("Locally write mutations","readwrite",(A=>{let S=cn(),P=ve();return u.Ns.getEntries(A,g).next((C=>{S=C,S.forEach(((F,k)=>{k.isValidDocument()||(P=P.add(F))}))})).next((()=>u.localDocuments.getOverlayedDocuments(A,S))).next((C=>{y=C;let F=[];for(let k of c){let V=EE(k,y.get(k.key).overlayedDocument);V!=null&&F.push(new Kt(k.key,V,ng(V.value.mapValue),mt.exists(!0)))}return u.mutationQueue.addMutationBatch(A,l,F,c)})).next((C=>{b=C;let F=C.applyToLocalDocumentSet(y,P);return u.documentOverlayCache.saveOverlays(A,C.batchId,F)}))})).then((()=>({batchId:b.batchId,changes:dg(y)})))})(r.localStore,e);r.sharedClientState.addPendingMutation(i.batchId),(function(a,c,u){let l=a.Vu[a.currentUser.toKey()];l||(l=new qe(Ie)),l=l.insert(c,u),a.Vu[a.currentUser.toKey()]=l})(r,i.batchId,t),await Ns(r,i.changes),await Na(r.remoteStore)}catch(i){let s=Vh(i,"Failed to persist write");t.reject(s)}}async function qg(n,e){let t=de(n);try{let r=await HE(t.localStore,e);e.targetChanges.forEach(((i,s)=>{let a=t.Au.get(s);a&&(be(i.addedDocuments.size+i.modifiedDocuments.size+i.removedDocuments.size<=1,22616),i.addedDocuments.size>0?a.hu=!0:i.modifiedDocuments.size>0?be(a.hu,14607):i.removedDocuments.size>0&&(be(a.hu,42227),a.hu=!1))})),await Ns(t,r,e)}catch(r){await hi(r)}}function vm(n,e,t){let r=de(n);if(r.isPrimaryClient&&t===0||!r.isPrimaryClient&&t===1){let i=[];r.Tu.forEach(((s,a)=>{let c=a.view.va(e);c.snapshot&&i.push(c.snapshot)})),(function(a,c){let u=de(a);u.onlineState=c;let l=!1;u.queries.forEach(((g,y)=>{for(let b of y.Sa)b.va(c)&&(l=!0)})),l&&Fh(u)})(r.eventManager,e),i.length&&r.Pu.H_(i),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function wT(n,e,t){let r=de(n);r.sharedClientState.updateQueryState(e,"rejected",t);let i=r.Au.get(e),s=i&&i.key;if(s){let a=new qe(ce.comparator);a=a.insert(s,_t.newNoDocument(s,le.min()));let c=ve().add(s),u=new Zo(le.min(),new Map,new qe(Ie),a,c);await qg(r,u),r.du=r.du.remove(s),r.Au.delete(e),Bh(r)}else await Ll(r.localStore,e,!1).then((()=>ih(r,e,t))).catch(hi)}async function IT(n,e){let t=de(n),r=e.batch.batchId;try{let i=await WE(t.localStore,e);zg(t,r,null),jg(t,r),t.sharedClientState.updateMutationState(r,"acknowledged"),await Ns(t,i)}catch(i){await hi(i)}}async function vT(n,e,t){let r=de(n);try{let i=await(function(a,c){let u=de(a);return u.persistence.runTransaction("Reject batch","readwrite-primary",(l=>{let g;return u.mutationQueue.lookupMutationBatch(l,c).next((y=>(be(y!==null,37113),g=y.keys(),u.mutationQueue.removeMutationBatch(l,y)))).next((()=>u.mutationQueue.performConsistencyCheck(l))).next((()=>u.documentOverlayCache.removeOverlaysForBatchId(l,g,c))).next((()=>u.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(l,g))).next((()=>u.localDocuments.getDocuments(l,g)))}))})(r.localStore,e);zg(r,e,t),jg(r,e),r.sharedClientState.updateMutationState(e,"rejected",t),await Ns(r,i)}catch(i){await hi(i)}}function jg(n,e){(n.mu.get(e)||[]).forEach((t=>{t.resolve()})),n.mu.delete(e)}function zg(n,e,t){let r=de(n),i=r.Vu[r.currentUser.toKey()];if(i){let s=i.get(e);s&&(t?s.reject(t):s.resolve(),i=i.remove(e)),r.Vu[r.currentUser.toKey()]=i}}function ih(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(let r of n.Iu.get(e))n.Tu.delete(r),t&&n.Pu.yu(r,t);n.Iu.delete(e),n.isPrimaryClient&&n.Ru.jr(e).forEach((r=>{n.Ru.containsKey(r)||$g(n,r)}))}function $g(n,e){n.Eu.delete(e.path.canonicalString());let t=n.du.get(e);t!==null&&(Nh(n.remoteStore,t),n.du=n.du.remove(e),n.Au.delete(t),Bh(n))}function Em(n,e,t){for(let r of t)r instanceof pa?(n.Ru.addReference(r.key,e),ET(n,r)):r instanceof ma?(ne(Uh,"Document no longer in limbo: "+r.key),n.Ru.removeReference(r.key,e),n.Ru.containsKey(r.key)||$g(n,r.key)):ae(19791,{wu:r})}function ET(n,e){let t=e.key,r=t.path.canonicalString();n.du.get(t)||n.Eu.has(r)||(ne(Uh,"New document in limbo: "+t),n.Eu.add(r),Bh(n))}function Bh(n){for(;n.Eu.size>0&&n.du.size<n.maxConcurrentLimboResolutions;){let e=n.Eu.values().next().value;n.Eu.delete(e);let t=new ce(Ve.fromString(e)),r=n.fu.next();n.Au.set(r,new nh(t)),n.du=n.du.insert(t,r),Og(n.remoteStore,new ws($t(Sa(t.path)),r,"TargetPurposeLimboResolution",Hr.ce))}}async function Ns(n,e,t){let r=de(n),i=[],s=[],a=[];r.Tu.isEmpty()||(r.Tu.forEach(((c,u)=>{a.push(r.pu(u,e,t).then((l=>{if((l||t)&&r.isPrimaryClient){let g=l?!l.fromCache:t?.targetChanges.get(u.targetId)?.current;r.sharedClientState.updateQueryState(u.targetId,g?"current":"not-current")}if(l){i.push(l);let g=xl.As(u.targetId,l);s.push(g)}})))})),await Promise.all(a),r.Pu.H_(i),await(async function(u,l){let g=de(u);try{await g.persistence.runTransaction("notifyLocalViewChanges","readwrite",(y=>G.forEach(l,(b=>G.forEach(b.Es,(A=>g.persistence.referenceDelegate.addReference(y,b.targetId,A))).next((()=>G.forEach(b.ds,(A=>g.persistence.referenceDelegate.removeReference(y,b.targetId,A)))))))))}catch(y){if(!di(y))throw y;ne(Ch,"Failed to update sequence numbers: "+y)}for(let y of l){let b=y.targetId;if(!y.fromCache){let A=g.Ms.get(b),S=A.snapshotVersion,P=A.withLastLimboFreeSnapshotVersion(S);g.Ms=g.Ms.insert(b,P)}}})(r.localStore,s))}async function TT(n,e){let t=de(n);if(!t.currentUser.isEqual(e)){ne(Uh,"User change. New user:",e.toKey());let r=await Dg(t.localStore,e);t.currentUser=e,(function(s,a){s.mu.forEach((c=>{c.forEach((u=>{u.reject(new Z(z.CANCELLED,a))}))})),s.mu.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await Ns(t,r.Ls)}}function bT(n,e){let t=de(n),r=t.Au.get(e);if(r&&r.hu)return ve().add(r.key);{let i=ve(),s=t.Iu.get(e);if(!s)return i;for(let a of s){let c=t.Tu.get(a);i=i.unionWith(c.view.nu)}return i}}function Gg(n){let e=de(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=qg.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=bT.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=wT.bind(null,e),e.Pu.H_=hT.bind(null,e.eventManager),e.Pu.yu=dT.bind(null,e.eventManager),e}function AT(n){let e=de(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=IT.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=vT.bind(null,e),e}var si=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=ka(e.databaseInfo.databaseId),this.sharedClientState=this.Du(e),this.persistence=this.Cu(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Fu(e,this.localStore),this.indexBackfillerScheduler=this.Mu(e,this.localStore)}Fu(e,t){return null}Mu(e,t){return null}vu(e){return KE(this.persistence,new Vl,e.initialUser,this.serializer)}Cu(e){return new oa(Dl.mi,this.serializer)}Du(e){return new Fl}async terminate(){this.gcScheduler?.stop(),this.indexBackfillerScheduler?.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};si.provider={build:()=>new si};var sh=class extends si{constructor(e){super(),this.cacheSizeBytes=e}Fu(e,t){be(this.persistence.referenceDelegate instanceof aa,46915);let r=this.persistence.referenceDelegate.garbageCollector;return new wl(r,e.asyncQueue,t)}Cu(e){let t=this.cacheSizeBytes!==void 0?Rt.withCacheSize(this.cacheSizeBytes):Rt.DEFAULT;return new oa((r=>aa.mi(r,t)),this.serializer)}};var bs=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>vm(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=TT.bind(null,this.syncEngine),await lT(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new Xl})()}createDatastore(e){let t=ka(e.databaseInfo.databaseId),r=(function(s){return new zl(s)})(e.databaseInfo);return(function(s,a,c,u){return new Wl(s,a,c,u)})(e.authCredentials,e.appCheckCredentials,r,t)}createRemoteStore(e){return(function(r,i,s,a,c){return new Ql(r,i,s,a,c)})(this.localStore,this.datastore,e.asyncQueue,(t=>vm(this.syncEngine,t,0)),(function(){return ua.v()?new ua:new Ul})())}createSyncEngine(e,t){return(function(i,s,a,c,u,l,g){let y=new rh(i,s,a,c,u,l);return g&&(y.gu=!0),y})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){await(async function(t){let r=de(t);ne(gr,"RemoteStore shutting down."),r.Ea.add(5),await Cs(r),r.Aa.shutdown(),r.Ra.set("Unknown")})(this.remoteStore),this.datastore?.terminate(),this.eventManager?.terminate()}};bs.provider={build:()=>new bs};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var As=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Ou(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Ou(this.observer.error,e):rn("Uncaught Error in snapshot listener:",e.toString()))}Nu(){this.muted=!0}Ou(e,t){setTimeout((()=>{this.muted||e(t)}),0)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var oh=class{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new Z(z.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;let t=await(async function(i,s){let a=de(i),c={documents:s.map((y=>ia(a.serializer,y)))},u=await a.Ho("BatchGetDocuments",a.serializer.databaseId,Ve.emptyPath(),c,s.length),l=new Map;u.forEach((y=>{let b=NE(a.serializer,y);l.set(b.key.toString(),b)}));let g=[];return s.forEach((y=>{let b=l.get(y.toString());be(!!b,55234,{key:y}),g.push(b)})),g})(this.datastore,e);return t.forEach((r=>this.recordVersion(r))),t}set(e,t){this.write(t.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,t){try{this.write(t.toMutation(e,this.preconditionForUpdate(e)))}catch(r){this.lastTransactionError=r}this.writtenDocs.add(e.toString())}delete(e){this.write(new ri(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;let e=this.readVersions;this.mutations.forEach((t=>{e.delete(t.key.toString())})),e.forEach(((t,r)=>{let i=ce.fromPath(r);this.mutations.push(new Xo(i,this.precondition(i)))})),await(async function(r,i){let s=de(r),a={writes:i.map((c=>Rg(s.serializer,c)))};await s.Go("Commit",s.serializer.databaseId,Ve.emptyPath(),a)})(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let t;if(e.isFoundDocument())t=e.version;else{if(!e.isNoDocument())throw ae(50498,{Gu:e.constructor.name});t=le.min()}let r=this.readVersions.get(e.key.toString());if(r){if(!t.isEqual(r))throw new Z(z.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),t)}precondition(e){let t=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&t?t.isEqual(le.min())?mt.exists(!1):mt.updateTime(t):mt.none()}preconditionForUpdate(e){let t=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&t){if(t.isEqual(le.min()))throw new Z(z.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return mt.updateTime(t)}return mt.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ah=class{constructor(e,t,r,i,s){this.asyncQueue=e,this.datastore=t,this.options=r,this.updateFunction=i,this.deferred=s,this.zu=r.maxAttempts,this.M_=new Es(this.asyncQueue,"transaction_retry")}ju(){this.zu-=1,this.Ju()}Ju(){this.M_.p_((async()=>{let e=new oh(this.datastore),t=this.Hu(e);t&&t.then((r=>{this.asyncQueue.enqueueAndForget((()=>e.commit().then((()=>{this.deferred.resolve(r)})).catch((i=>{this.Yu(i)}))))})).catch((r=>{this.Yu(r)}))}))}Hu(e){try{let t=this.updateFunction(e);return!ks(t)&&t.catch&&t.then?t:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(t){return this.deferred.reject(t),null}}Yu(e){this.zu>0&&this.Zu(e)?(this.zu-=1,this.asyncQueue.enqueueAndForget((()=>(this.Ju(),Promise.resolve())))):this.deferred.reject(e)}Zu(e){if(e?.name==="FirebaseError"){let t=e.code;return t==="aborted"||t==="failed-precondition"||t==="already-exists"||!vg(t)}return!1}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vn="FirestoreClient",ch=class{constructor(e,t,r,i,s){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=r,this.databaseInfo=i,this.user=Ze.UNAUTHENTICATED,this.clientId=fs.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=s,this.authCredentials.start(r,(async a=>{ne(Vn,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a})),this.appCheckCredentials.start(r,(a=>(ne(Vn,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new kt;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let r=Vh(t,"Failed to shutdown persistence");e.reject(r)}})),e.promise}};async function xu(n,e){n.asyncQueue.verifyOperationInProgress(),ne(Vn,"Initializing OfflineComponentProvider");let t=n.configuration;await e.initialize(t);let r=t.initialUser;n.setCredentialChangeListener((async i=>{r.isEqual(i)||(await Dg(e.localStore,i),r=i)})),e.persistence.setDatabaseDeletedListener((()=>n.terminate())),n._offlineComponents=e}async function Tm(n,e){n.asyncQueue.verifyOperationInProgress();let t=await ST(n);ne(Vn,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener((r=>_m(e.remoteStore,r))),n.setAppCheckTokenChangeListener(((r,i)=>_m(e.remoteStore,i))),n._onlineComponents=e}async function ST(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){ne(Vn,"Using user provided OfflineComponentProvider");try{await xu(n,n._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!(function(i){return i.name==="FirebaseError"?i.code===z.FAILED_PRECONDITION||i.code===z.UNIMPLEMENTED:!(typeof DOMException<"u"&&i instanceof DOMException)||i.code===22||i.code===20||i.code===11})(t))throw t;Kr("Error using user provided cache. Falling back to memory cache: "+t),await xu(n,new si)}}else ne(Vn,"Using default OfflineComponentProvider"),await xu(n,new sh(void 0));return n._offlineComponents}async function qh(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(ne(Vn,"Using user provided OnlineComponentProvider"),await Tm(n,n._uninitializedComponentsProvider._online)):(ne(Vn,"Using default OnlineComponentProvider"),await Tm(n,new bs))),n._onlineComponents}function RT(n){return qh(n).then((e=>e.syncEngine))}function PT(n){return qh(n).then((e=>e.datastore))}async function ga(n){let e=await qh(n),t=e.eventManager;return t.onListen=fT.bind(null,e.syncEngine),t.onUnlisten=gT.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=pT.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=yT.bind(null,e.syncEngine),t}function kT(n,e,t={}){let r=new kt;return n.asyncQueue.enqueueAndForget((async()=>(function(s,a,c,u,l){let g=new As({next:b=>{g.Nu(),a.enqueueAndForget((()=>Lh(s,y)));let A=b.docs.has(c);!A&&b.fromCache?l.reject(new Z(z.UNAVAILABLE,"Failed to get document because the client is offline.")):A&&b.fromCache&&u&&u.source==="server"?l.reject(new Z(z.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):l.resolve(b)},error:b=>l.reject(b)}),y=new Ts(Sa(c.path),g,{includeMetadataChanges:!0,qa:!0});return Mh(s,y)})(await ga(n),n.asyncQueue,e,t,r))),r.promise}function CT(n,e,t={}){let r=new kt;return n.asyncQueue.enqueueAndForget((async()=>(function(s,a,c,u,l){let g=new As({next:b=>{g.Nu(),a.enqueueAndForget((()=>Lh(s,y))),b.fromCache&&u.source==="server"?l.reject(new Z(z.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):l.resolve(b)},error:b=>l.reject(b)}),y=new Ts(c,g,{includeMetadataChanges:!0,qa:!0});return Mh(s,y)})(await ga(n),n.asyncQueue,e,t,r))),r.promise}/**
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
 */function Kg(n){let e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bm=new Map;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Wg="firestore.googleapis.com",Am=!0,ya=class{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new Z(z.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=Wg,this.ssl=Am}else this.host=e.host,this.ssl=e.ssl??Am;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=Ng;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<zE)throw new Z(z.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}Bv("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Kg(e.experimentalLongPollingOptions??{}),(function(r){if(r.timeoutSeconds!==void 0){if(isNaN(r.timeoutSeconds))throw new Z(z.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (must not be NaN)`);if(r.timeoutSeconds<5)throw new Z(z.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (minimum allowed value is 5)`);if(r.timeoutSeconds>30)throw new Z(z.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(r,i){return r.timeoutSeconds===i.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}},oi=class{constructor(e,t,r,i){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new ya({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new Z(z.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new Z(z.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new ya(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(r){if(!r)return new Ou;switch(r.type){case"firstParty":return new Fu(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new Z(z.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){let r=bm.get(t);r&&(ne("ComponentProvider","Removing Datastore"),bm.delete(t),r.terminate())})(this),Promise.resolve()}};function NT(n,e,t,r={}){n=Ct(n,oi);let i=Jn(e),s=n._getSettings(),a={...s,emulatorOptions:n._getEmulatorOptions()},c=`${e}:${t}`;i&&(Sc(`https://${c}`),Rc("Firestore",!0)),s.host!==Wg&&s.host!==c&&Kr("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");let u={...s,host:c,ssl:i,emulatorOptions:r};if(!Yt(u,a)&&(n._setSettings(u),r.mockUserToken)){let l,g;if(typeof r.mockUserToken=="string")l=r.mockUserToken,g=Ze.MOCK_USER;else{l=Nf(r.mockUserToken,n._app?.options.projectId);let y=r.mockUserToken.sub||r.mockUserToken.user_id;if(!y)throw new Z(z.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");g=new Ze(y)}n._authCredentials=new Vu(new zo(l,g))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var yr=class n{constructor(e,t,r){this.converter=t,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new n(this.firestore,e,this._query)}},Qe=class n{constructor(e,t,r){this.converter=t,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Pn(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new n(this.firestore,e,this._key)}toJSON(){return{type:n._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,r){if(Ps(t,n._jsonSchema))return new n(e,r||null,new ce(Ve.fromString(t.referencePath)))}};Qe._jsonSchemaVersion="firestore/documentReference/1.0",Qe._jsonSchema={type:We("string",Qe._jsonSchemaVersion),referencePath:We("string")};var Pn=class n extends yr{constructor(e,t,r){super(e,t,Sa(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new Qe(this.firestore,null,new ce(e))}withConverter(e){return new n(this.firestore,e,this._path)}};function lt(n,e,...t){if(n=ze(n),Dm("collection","path",e),n instanceof oi){let r=Ve.fromString(e,...t);return $p(r),new Pn(n,null,r)}{if(!(n instanceof Qe||n instanceof Pn))throw new Z(z.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(Ve.fromString(e,...t));return $p(r),new Pn(n.firestore,null,r)}}function un(n,e,...t){if(n=ze(n),arguments.length===1&&(e=fs.newId()),Dm("doc","path",e),n instanceof oi){let r=Ve.fromString(e,...t);return zp(r),new Qe(n,null,new ce(r))}{if(!(n instanceof Qe||n instanceof Pn))throw new Z(z.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(Ve.fromString(e,...t));return zp(r),new Qe(n.firestore,n instanceof Pn?n.converter:null,new ce(r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Sm="AsyncQueue",_a=class{constructor(e=Promise.resolve()){this.Xu=[],this.ec=!1,this.tc=[],this.nc=null,this.rc=!1,this.sc=!1,this.oc=[],this.M_=new Es(this,"async_queue_retry"),this._c=()=>{let r=Du();r&&ne(Sm,"Visibility state changed to "+r.visibilityState),this.M_.w_()},this.ac=e;let t=Du();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this._c)}get isShuttingDown(){return this.ec}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.uc(),this.cc(e)}enterRestrictedMode(e){if(!this.ec){this.ec=!0,this.sc=e||!1;let t=Du();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this._c)}}enqueue(e){if(this.uc(),this.ec)return new Promise((()=>{}));let t=new kt;return this.cc((()=>this.ec&&this.sc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise))).then((()=>t.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Xu.push(e),this.lc())))}async lc(){if(this.Xu.length!==0){try{await this.Xu[0](),this.Xu.shift(),this.M_.reset()}catch(e){if(!di(e))throw e;ne(Sm,"Operation failed with retryable error: "+e)}this.Xu.length>0&&this.M_.p_((()=>this.lc()))}}cc(e){let t=this.ac.then((()=>(this.rc=!0,e().catch((r=>{throw this.nc=r,this.rc=!1,rn("INTERNAL UNHANDLED ERROR: ",Rm(r)),r})).then((r=>(this.rc=!1,r))))));return this.ac=t,t}enqueueAfterDelay(e,t,r){this.uc(),this.oc.indexOf(e)>-1&&(t=0);let i=Jl.createAndSchedule(this,e,t,r,(s=>this.hc(s)));return this.tc.push(i),i}uc(){this.nc&&ae(47125,{Pc:Rm(this.nc)})}verifyOperationInProgress(){}async Tc(){let e;do e=this.ac,await e;while(e!==this.ac)}Ic(e){for(let t of this.tc)if(t.timerId===e)return!0;return!1}Ec(e){return this.Tc().then((()=>{this.tc.sort(((t,r)=>t.targetTimeMs-r.targetTimeMs));for(let t of this.tc)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Tc()}))}dc(e){this.oc.push(e)}hc(e){let t=this.tc.indexOf(e);this.tc.splice(t,1)}};function Rm(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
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
 */function Pm(n){return(function(t,r){if(typeof t!="object"||t===null)return!1;let i=t;for(let s of r)if(s in i&&typeof i[s]=="function")return!0;return!1})(n,["next","error","complete"])}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Wt=class extends oi{constructor(e,t,r,i){super(e,t,r,i),this.type="firestore",this._queue=new _a,this._persistenceKey=i?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new _a(e),this._firestoreClient=void 0,await e}}};function Hg(n,e){let t=typeof n=="object"?n:$c(),r=typeof n=="string"?n:e||Ho,i=co(t,"firestore").getImmediate({identifier:r});if(!i._initialized){let s=kf("firestore");s&&NT(i,...s)}return i}function Ds(n){if(n._terminated)throw new Z(z.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||DT(n),n._firestoreClient}function DT(n){let e=n._freezeSettings(),t=(function(i,s,a,c){return new zu(i,s,a,c.host,c.ssl,c.experimentalForceLongPolling,c.experimentalAutoDetectLongPolling,Kg(c.experimentalLongPollingOptions),c.useFetchStreams,c.isUsingEmulator)})(n._databaseId,n._app?.options.appId||"",n._persistenceKey,e);n._componentsProvider||e.localCache?._offlineComponentProvider&&e.localCache?._onlineComponentProvider&&(n._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),n._firestoreClient=new ch(n._authCredentials,n._appCheckCredentials,n._queue,t,n._componentsProvider&&(function(i){let s=i?._online.build();return{_offline:i?._offline.build(s),_online:s}})(n._componentsProvider))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */var nn=class n{constructor(e){this._byteString=e}static fromBase64String(e){try{return new n(st.fromBase64String(e))}catch(t){throw new Z(z.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new n(st.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:n._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(Ps(e,n._jsonSchema))return n.fromBase64String(e.bytes)}};nn._jsonSchemaVersion="firestore/bytes/1.0",nn._jsonSchema={type:We("string",nn._jsonSchemaVersion),bytes:We("string")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ai=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new Z(z.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new gt(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */var kn=class n{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new Z(z.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new Z(z.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return Ie(this._lat,e._lat)||Ie(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:n._jsonSchemaVersion}}static fromJSON(e){if(Ps(e,n._jsonSchema))return new n(e.latitude,e.longitude)}};kn._jsonSchemaVersion="firestore/geoPoint/1.0",kn._jsonSchema={type:We("string",kn._jsonSchemaVersion),latitude:We("number"),longitude:We("number")};/**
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
 */var Cn=class n{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(r,i){if(r.length!==i.length)return!1;for(let s=0;s<r.length;++s)if(r[s]!==i[s])return!1;return!0})(this._values,e._values)}toJSON(){return{type:n._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Ps(e,n._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((t=>typeof t=="number")))return new n(e.vectorValues);throw new Z(z.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};Cn._jsonSchemaVersion="firestore/vectorValue/1.0",Cn._jsonSchema={type:We("string",Cn._jsonSchemaVersion),vectorValues:We("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xT=/^__.*__$/,uh=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return this.fieldMask!==null?new Kt(e,this.data,this.fieldMask,t,this.fieldTransforms):new mr(e,this.data,t,this.fieldTransforms)}},wa=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return new Kt(e,this.data,this.fieldMask,t,this.fieldTransforms)}};function Qg(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw ae(40011,{Ac:n})}}var Ia=class n{constructor(e,t,r,i,s,a){this.settings=e,this.databaseId=t,this.serializer=r,this.ignoreUndefinedProperties=i,s===void 0&&this.Rc(),this.fieldTransforms=s||[],this.fieldMask=a||[]}get path(){return this.settings.path}get Ac(){return this.settings.Ac}Vc(e){return new n({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}mc(e){let t=this.path?.child(e),r=this.Vc({path:t,fc:!1});return r.gc(e),r}yc(e){let t=this.path?.child(e),r=this.Vc({path:t,fc:!1});return r.Rc(),r}wc(e){return this.Vc({path:void 0,fc:!0})}Sc(e){return va(e,this.settings.methodName,this.settings.bc||!1,this.path,this.settings.Dc)}contains(e){return this.fieldMask.find((t=>e.isPrefixOf(t)))!==void 0||this.fieldTransforms.find((t=>e.isPrefixOf(t.field)))!==void 0}Rc(){if(this.path)for(let e=0;e<this.path.length;e++)this.gc(this.path.get(e))}gc(e){if(e.length===0)throw this.Sc("Document fields must not be empty");if(Qg(this.Ac)&&xT.test(e))throw this.Sc('Document fields cannot begin and end with "__"')}},lh=class{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||ka(e)}Cc(e,t,r,i=!1){return new Ia({Ac:e,methodName:t,Dc:r,path:gt.emptyPath(),fc:!1,bc:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function jh(n){let e=n._freezeSettings(),t=ka(n._databaseId);return new lh(n._databaseId,!!e.ignoreUndefinedProperties,t)}function Jg(n,e,t,r,i,s={}){let a=n.Cc(s.merge||s.mergeFields?2:0,e,t,i);zh("Data must be an object, but it was:",a,r);let c=Yg(r,a),u,l;if(s.merge)u=new Pt(a.fieldMask),l=a.fieldTransforms;else if(s.mergeFields){let g=[];for(let y of s.mergeFields){let b=fh(e,y,t);if(!a.contains(b))throw new Z(z.INVALID_ARGUMENT,`Field '${b}' is specified in your field mask but missing from your input data.`);Zg(g,b)||g.push(b)}u=new Pt(g),l=a.fieldTransforms.filter((y=>u.covers(y.field)))}else u=null,l=a.fieldTransforms;return new uh(new ut(c),u,l)}var Ss=class n extends _r{_toFieldTransform(e){if(e.Ac!==2)throw e.Ac===1?e.Sc(`${this._methodName}() can only appear at the top level of your update data`):e.Sc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof n}};function OT(n,e,t){return new Ia({Ac:3,Dc:e.settings.Dc,methodName:n._methodName,fc:t},e.databaseId,e.serializer,e.ignoreUndefinedProperties)}var hh=class n extends _r{_toFieldTransform(e){return new Yo(e.path,new fr)}isEqual(e){return e instanceof n}};var dh=class n extends _r{constructor(e,t){super(e),this.vc=t}_toFieldTransform(e){let t=OT(this,e,!0),r=this.vc.map((s=>pi(s,t))),i=new xn(r);return new Yo(e.path,i)}isEqual(e){return e instanceof n&&Yt(this.vc,e.vc)}};function VT(n,e,t,r){let i=n.Cc(1,e,t);zh("Data must be an object, but it was:",i,r);let s=[],a=ut.empty();Mn(r,((u,l)=>{let g=$h(e,u,t);l=ze(l);let y=i.yc(g);if(l instanceof Ss)s.push(g);else{let b=pi(l,y);b!=null&&(s.push(g),a.set(g,b))}}));let c=new Pt(s);return new wa(a,c,i.fieldTransforms)}function MT(n,e,t,r,i,s){let a=n.Cc(1,e,t),c=[fh(e,r,t)],u=[i];if(s.length%2!=0)throw new Z(z.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let b=0;b<s.length;b+=2)c.push(fh(e,s[b])),u.push(s[b+1]);let l=[],g=ut.empty();for(let b=c.length-1;b>=0;--b)if(!Zg(l,c[b])){let A=c[b],S=u[b];S=ze(S);let P=a.yc(A);if(S instanceof Ss)l.push(A);else{let C=pi(S,P);C!=null&&(l.push(A),g.set(A,C))}}let y=new Pt(l);return new wa(g,y,a.fieldTransforms)}function LT(n,e,t,r=!1){return pi(t,n.Cc(r?4:3,e))}function pi(n,e){if(Xg(n=ze(n)))return zh("Unsupported field value:",e,n),Yg(n,e);if(n instanceof _r)return(function(r,i){if(!Qg(i.Ac))throw i.Sc(`${r._methodName}() can only be used with update() and set()`);if(!i.path)throw i.Sc(`${r._methodName}() is not currently supported inside arrays`);let s=r._toFieldTransform(i);s&&i.fieldTransforms.push(s)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.fc&&e.Ac!==4)throw e.Sc("Nested arrays are not supported");return(function(r,i){let s=[],a=0;for(let c of r){let u=pi(c,i.wc(a));u==null&&(u={nullValue:"NULL_VALUE"}),s.push(u),a++}return{arrayValue:{values:s}}})(n,e)}return(function(r,i){if((r=ze(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return yE(i.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){let s=ke.fromDate(r);return{timestampValue:ra(i.serializer,s)}}if(r instanceof ke){let s=new ke(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:ra(i.serializer,s)}}if(r instanceof kn)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof nn)return{bytesValue:Tg(i.serializer,r._byteString)};if(r instanceof Qe){let s=i.databaseId,a=r.firestore._databaseId;if(!a.isEqual(s))throw i.Sc(`Document reference is for database ${a.projectId}/${a.database} but should be for database ${s.projectId}/${s.database}`);return{referenceValue:kh(r.firestore._databaseId||i.databaseId,r._key.path)}}if(r instanceof Cn)return(function(a,c){return{mapValue:{fields:{[Th]:{stringValue:bh},[Qr]:{arrayValue:{values:a.toArray().map((l=>{if(typeof l!="number")throw c.Sc("VectorValues must only contain numeric values.");return Ph(c.serializer,l)}))}}}}}})(r,i);throw i.Sc(`Unsupported field value: ${ba(r)}`)})(n,e)}function Yg(n,e){let t={};return Hm(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Mn(n,((r,i)=>{let s=pi(i,e.mc(r));s!=null&&(t[r]=s)})),{mapValue:{fields:t}}}function Xg(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof ke||n instanceof kn||n instanceof nn||n instanceof Qe||n instanceof _r||n instanceof Cn)}function zh(n,e,t){if(!Xg(t)||!xm(t)){let r=ba(t);throw r==="an object"?e.Sc(n+" a custom object"):e.Sc(n+" "+r)}}function fh(n,e,t){if((e=ze(e))instanceof ai)return e._internalPath;if(typeof e=="string")return $h(n,e);throw va("Field path arguments must be of type string or ",n,!1,void 0,t)}var FT=new RegExp("[~\\*/\\[\\]]");function $h(n,e,t){if(e.search(FT)>=0)throw va(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new ai(...e.split("."))._internalPath}catch{throw va(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function va(n,e,t,r,i){let s=r&&!r.isEmpty(),a=i!==void 0,c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let u="";return(s||a)&&(u+=" (found",s&&(u+=` in field ${r}`),a&&(u+=` in document ${i}`),u+=")"),new Z(z.INVALID_ARGUMENT,c+n+u)}function Zg(n,e){return n.some((t=>t.isEqual(e)))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ci=class{constructor(e,t,r,i,s){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=i,this._converter=s}get id(){return this._key.path.lastSegment()}get ref(){return new Qe(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new ph(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){let t=this._document.data.field(Gh("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},ph=class extends ci{data(){return super.data()}};function Gh(n,e){return typeof e=="string"?$h(n,e):e instanceof ai?e._internalPath:e._delegate._internalPath}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function UT(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new Z(z.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var Rs=class{},mh=class extends Rs{};function ln(n,e,...t){let r=[];e instanceof Rs&&r.push(e),r=r.concat(t),(function(s){let a=s.filter((u=>u instanceof gh)).length,c=s.filter((u=>u instanceof Ea)).length;if(a>1||a>0&&c>0)throw new Z(z.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(r);for(let i of r)n=i._apply(n);return n}var Ea=class n extends mh{constructor(e,t,r){super(),this._field=e,this._op=t,this._value=r,this.type="where"}static _create(e,t,r){return new n(e,t,r)}_apply(e){let t=this._parse(e);return ey(e._query,t),new yr(e.firestore,e.converter,nl(e._query,t))}_parse(e){let t=jh(e.firestore);return(function(s,a,c,u,l,g,y){let b;if(l.isKeyField()){if(g==="array-contains"||g==="array-contains-any")throw new Z(z.INVALID_ARGUMENT,`Invalid Query. You can't perform '${g}' queries on documentId().`);if(g==="in"||g==="not-in"){Cm(y,g);let S=[];for(let P of y)S.push(km(u,s,P));b={arrayValue:{values:S}}}else b=km(u,s,y)}else g!=="in"&&g!=="not-in"&&g!=="array-contains-any"||Cm(y,g),b=LT(c,a,y,g==="in"||g==="not-in");return Ke.create(l,g,b)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}};function hn(n,e,t){let r=e,i=Gh("where",n);return Ea._create(i,r,t)}var gh=class n extends Rs{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new n(e,t)}_parse(e){let t=this._queryConstraints.map((r=>r._parse(e))).filter((r=>r.getFilters().length>0));return t.length===1?t[0]:Vt.create(t,this._getOperator())}_apply(e){let t=this._parse(e);return t.getFilters().length===0?e:((function(i,s){let a=i,c=s.getFlattenedFilters();for(let u of c)ey(a,u),a=nl(a,u)})(e._query,t),new yr(e.firestore,e.converter,nl(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}};function km(n,e,t){if(typeof(t=ze(t))=="string"){if(t==="")throw new Z(z.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!cg(e)&&t.indexOf("/")!==-1)throw new Z(z.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);let r=e.path.child(Ve.fromString(t));if(!ce.isDocumentKey(r))throw new Z(z.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return Yp(n,new ce(r))}if(t instanceof Qe)return Yp(n,t._key);throw new Z(z.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${ba(t)}.`)}function Cm(n,e){if(!Array.isArray(n)||n.length===0)throw new Z(z.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function ey(n,e){let t=(function(i,s){for(let a of i)for(let c of a.getFlattenedFilters())if(s.indexOf(c.op)>=0)return c.op;return null})(n.filters,(function(i){switch(i){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new Z(z.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new Z(z.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}var Ta=class{convertValue(e,t="none"){switch(Dn(e)){case 0:return null;case 1:return e.booleanValue;case 2:return Ue(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(on(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw ae(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let r={};return Mn(e,((i,s)=>{r[i]=this.convertValue(s,t)})),r}convertVectorValue(e){let t=e.fields?.[Qr].arrayValue?.values?.map((r=>Ue(r.doubleValue)));return new Cn(t)}convertGeoPoint(e){return new kn(Ue(e.latitude),Ue(e.longitude))}convertArray(e,t){return(e.values||[]).map((r=>this.convertValue(r,t)))}convertServerTimestamp(e,t){switch(t){case"previous":let r=Aa(e);return r==null?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp(gs(e));default:return null}}convertTimestamp(e){let t=sn(e);return new ke(t.seconds,t.nanos)}convertDocumentKey(e,t){let r=Ve.fromString(e);be(Cg(r),9688,{name:e});let i=new Qo(r.get(1),r.get(3)),s=new ce(r.popFirst(5));return i.isEqual(t)||rn(`Document ${s} contains a document reference within a different database (${i.projectId}/${i.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),s}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ty(n,e,t){let r;return r=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,r}var yh=class extends Ta{constructor(e){super(),this.firestore=e}convertBytes(e){return new nn(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new Qe(this.firestore,null,t)}};/**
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
 */var Rn=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},Nn=class n extends ci{constructor(e,t,r,i,s,a){super(e,t,r,i,a),this._firestore=e,this._firestoreImpl=e,this.metadata=s}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new Gr(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let r=this._document.data.field(Gh("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new Z(z.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,t={};return t.type=n._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};Nn._jsonSchemaVersion="firestore/documentSnapshot/1.0",Nn._jsonSchema={type:We("string",Nn._jsonSchemaVersion),bundleSource:We("string","DocumentSnapshot"),bundleName:We("string"),bundle:We("string")};var Gr=class extends Nn{data(e={}){return super.data(e)}},ur=class n{constructor(e,t,r,i){this._firestore=e,this._userDataWriter=t,this._snapshot=i,this.metadata=new Rn(i.hasPendingWrites,i.fromCache),this.query=r}get docs(){let e=[];return this.forEach((t=>e.push(t))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach((r=>{e.call(t,new Gr(this._firestore,this._userDataWriter,r.key,r,new Rn(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new Z(z.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(i,s){if(i._snapshot.oldDocs.isEmpty()){let a=0;return i._snapshot.docChanges.map((c=>{let u=new Gr(i._firestore,i._userDataWriter,c.doc.key,c.doc,new Rn(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter);return c.doc,{type:"added",doc:u,oldIndex:-1,newIndex:a++}}))}{let a=i._snapshot.oldDocs;return i._snapshot.docChanges.filter((c=>s||c.type!==3)).map((c=>{let u=new Gr(i._firestore,i._userDataWriter,c.doc.key,c.doc,new Rn(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter),l=-1,g=-1;return c.type!==0&&(l=a.indexOf(c.doc.key),a=a.delete(c.doc.key)),c.type!==1&&(a=a.add(c.doc),g=a.indexOf(c.doc.key)),{type:BT(c.type),doc:u,oldIndex:l,newIndex:g}}))}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new Z(z.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=n._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=fs.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let t=[],r=[],i=[];return this.docs.forEach((s=>{s._document!==null&&(t.push(s._document),r.push(this._userDataWriter.convertObjectMap(s._document.data.value.mapValue.fields,"previous")),i.push(s.ref.path))})),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function BT(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return ae(61501,{type:n})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ur._jsonSchemaVersion="firestore/querySnapshot/1.0",ur._jsonSchema={type:We("string",ur._jsonSchemaVersion),bundleSource:We("string","QuerySnapshot"),bundleName:We("string"),bundle:We("string")};var ui=class extends Ta{constructor(e){super(),this.firestore=e}convertBytes(e){return new nn(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new Qe(this.firestore,null,t)}};function wt(n){n=Ct(n,Qe);let e=Ct(n.firestore,Wt);return kT(Ds(e),n._key,{source:"server"}).then((t=>iy(e,n,t)))}function Nt(n){n=Ct(n,yr);let e=Ct(n.firestore,Wt),t=Ds(e),r=new ui(e);return CT(t,n._query,{source:"server"}).then((i=>new ur(e,r,n,i)))}function ny(n,e,t){n=Ct(n,Qe);let r=Ct(n.firestore,Wt),i=ty(n.converter,e,t);return ry(r,[Jg(jh(r),"setDoc",n._key,i,n.converter!==null,t).toMutation(n._key,mt.none())])}function Kh(n){return ry(Ct(n.firestore,Wt),[new ri(n._key,mt.none())])}function Mt(n,...e){n=ze(n);let t={includeMetadataChanges:!1,source:"default"},r=0;typeof e[r]!="object"||Pm(e[r])||(t=e[r++]);let i={includeMetadataChanges:t.includeMetadataChanges,source:t.source};if(Pm(e[r])){let u=e[r];e[r]=u.next?.bind(u),e[r+1]=u.error?.bind(u),e[r+2]=u.complete?.bind(u)}let s,a,c;if(n instanceof Qe)a=Ct(n.firestore,Wt),c=Sa(n._key.path),s={next:u=>{e[r]&&e[r](iy(a,n,u))},error:e[r+1],complete:e[r+2]};else{let u=Ct(n,yr);a=Ct(u.firestore,Wt),c=u._query;let l=new ui(a);s={next:g=>{e[r]&&e[r](new ur(a,l,u,g))},error:e[r+1],complete:e[r+2]},UT(n._query)}return(function(l,g,y,b){let A=new As(b),S=new Ts(g,A,y);return l.asyncQueue.enqueueAndForget((async()=>Mh(await ga(l),S))),()=>{A.Nu(),l.asyncQueue.enqueueAndForget((async()=>Lh(await ga(l),S)))}})(Ds(a),c,i,s)}function ry(n,e){return(function(r,i){let s=new kt;return r.asyncQueue.enqueueAndForget((async()=>_T(await RT(r),i,s))),s.promise})(Ds(n),e)}function iy(n,e,t){let r=t.docs.get(e._key),i=new ui(n);return new Nn(n,i,e._key,r,new Rn(t.hasPendingWrites,t.fromCache),e.converter)}/**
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
 */var qT={maxAttempts:5};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function as(n,e){if((n=ze(n)).firestore!==e)throw new Z(z.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _h=class{constructor(e,t){this._firestore=e,this._transaction=t,this._dataReader=jh(e)}get(e){let t=as(e,this._firestore),r=new yh(this._firestore);return this._transaction.lookup([t._key]).then((i=>{if(!i||i.length!==1)return ae(24041);let s=i[0];if(s.isFoundDocument())return new ci(this._firestore,r,s.key,s,t.converter);if(s.isNoDocument())return new ci(this._firestore,r,t._key,null,t.converter);throw ae(18433,{doc:s})}))}set(e,t,r){let i=as(e,this._firestore),s=ty(i.converter,t,r),a=Jg(this._dataReader,"Transaction.set",i._key,s,i.converter!==null,r);return this._transaction.set(i._key,a),this}update(e,t,r,...i){let s=as(e,this._firestore),a;return a=typeof(t=ze(t))=="string"||t instanceof ai?MT(this._dataReader,"Transaction.update",s._key,t,r,i):VT(this._dataReader,"Transaction.update",s._key,t),this._transaction.update(s._key,a),this}delete(e){let t=as(e,this._firestore);return this._transaction.delete(t._key),this}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wh=class extends _h{constructor(e,t){super(e,t),this._firestore=e}get(e){let t=as(e,this._firestore),r=new ui(this._firestore);return super.get(e).then((i=>new Nn(this._firestore,r,t._key,i._document,new Rn(!1,!1),t.converter)))}};function Ae(n,e,t){n=Ct(n,Wt);let r={...qT,...t};return(function(s){if(s.maxAttempts<1)throw new Z(z.INVALID_ARGUMENT,"Max attempts must be at least 1")})(r),(function(s,a,c){let u=new kt;return s.asyncQueue.enqueueAndForget((async()=>{let l=await PT(s);new ah(s.asyncQueue,l,c,a,u).ju()})),u.promise})(Ds(n),(i=>e(new wh(n,i))),r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Wh(){return new Ss("deleteField")}function Dt(){return new hh("serverTimestamp")}function sy(...n){return new dh("arrayRemove",n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 */(function(e,t=!0){(function(i){li=i})(Dr),bn(new At("firestore",((r,{instanceIdentifier:i,options:s})=>{let a=r.getProvider("app").getImmediate(),c=new Wt(new Mu(r.getProvider("auth-internal")),new Uu(a,r.getProvider("app-check-internal")),(function(l,g){if(!Object.prototype.hasOwnProperty.apply(l.options,["projectId"]))throw new Z(z.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Qo(l.options.projectId,g)})(a,i),a);return s={useFetchStreams:t,...s},c._setSettings(s),c}),"PUBLIC").setMultipleInstances(!0)),Ot(Bp,qp,e),Ot(Bp,qp,"esm2020")})();var oy=zc({projectId:"trnasfer-2982c",authDomain:"trnasfer-2982c.firebaseapp.com",apiKey:"AIzaSyB8Yla5zv0r2i8pVqVVPB7W78feo69i99c",appId:"1:285593725279:web:a89cd45fadb20817416eea"},"transfer-academy"),he=Hg(oy),xs=Iu(oy,{persistence:Tu}),dn=n=>Ae(he,async e=>(await e.get(n)).data()),Fn=["\uBD80\uD3C9","\uAC15\uB0A8","\uC2E0\uCD0C","\uB178\uC6D0","\uC678\uBD80\uC0DD"],pe=(n,e,t)=>un(he,"academy",n,e,t),Oa=n=>new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Seoul"}).format(n),Re=()=>Oa(new Date),Ln=n=>new Date((n?.toMillis()??Date.now())+324e5).toISOString().slice(0,19);function W(n,e){if(!n)throw Error(e)}var Je=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),e=>e.toString(16).padStart(2,"0")).join("");async function tt(n){let e=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(n));return Array.from(new Uint8Array(e),t=>t.toString(16).padStart(2,"0")).join("")}var ht=n=>String(n||"").normalize("NFC").replace(/\s+/g,"").toLowerCase(),Os=n=>/^\d{4}$/.test(n||"");function Qh(n){let e=r=>Os(r.tail)?"n:"+ht(r.name)+":"+r.tail:null,t=new Map;for(let r of n){let i=e(r);i&&t.set(i,(t.get(i)||0)+1)}return n.map(r=>{let i=e(r);return i&&t.get(i)===1?i:r.pin})}function Vs(n,e,t){let r=t?e:n;return new Map(Qh(r).map((i,s)=>[r[s].id,i]))}var Va=n=>"kiosk|"+n,xt=(n,e)=>tt(n.link?[n.link,n.date,n.code,e].join(":"):n.room+":"+e),_e=null,Fe=new Map,vr=n=>n.since||(n.events.find(e=>e.category==="\uC218\uAC15\uBC18")?.day||n.created||"").slice(0,10),fn=(n,e,t,r)=>n.attendance.find(i=>i.date===r&&i.lesson===t&&i.branch===e),Ma=(n,e,t,r)=>n.attendance.find(i=>i.date===r&&i.branch===e&&i.lesson!==t&&["\uCD9C\uC11D","\uC9C0\uAC01","\uBCF4\uAC15"].includes(i.state));function Jh(n,e,t,r){for(let i of n.attendance)i.date!==r||i.branch!==e||i.lesson===t||i.state!=="\uACB0\uC11D"||!i.auto||(i.state="",delete i.auto,Se(n,"\uCD9C\uACB0",r+" "+i.lesson+" \uC790\uB3D9 \uACB0\uC11D \uC9C0\uC6C0 \xB7 \uAC19\uC740 \uB0A0 "+t+" \uCD9C\uC11D"))}var Da=n=>Array.isArray(n)?n.map(Da):n&&typeof n=="object"?Object.fromEntries(Object.keys(n).sort().map(e=>[e,Da(n[e])])):n,Yh=(n,e)=>JSON.stringify(Da(n))===JSON.stringify(Da(e)),It=(n,e)=>[...Fe.values()].filter(t=>t.branch===n&&t.status==="\uB4F1\uB85D"&&(e===void 0||t.classroom===e)),xa=[];function De(n){return W(Fn.includes(n)&&(_e?.branch===n||_e?.branch==="\uBCF8\uBD80"),"\uB2F4\uB2F9 \uBD84\uC6D0\uC744 \uD655\uC778\uD558\uC138\uC694."),n}function vt(n){let e=Fe.get(n);return W(e,"\uD559\uC0DD \uBA85\uB2E8\uC744 \uB2E4\uC2DC \uD655\uC778\uD574 \uC8FC\uC138\uC694."),De(e.branch),e}function Se(n,e,t){n.events.unshift({category:e,note:t,actor:_e.login,day:Ln(),branch:n.branch})}var mi=null,Hh=!1;globalThis.document?.addEventListener?.("pointerdown",n=>{if(mi||n.button)return;let e;mi=new Promise(s=>{e=()=>{mi=null,s()}});let t=["pointerup","pointercancel"],r=()=>{clearTimeout(i);for(let s of t)document.removeEventListener(s,r,!0);setTimeout(e)},i=setTimeout(r,1e3);for(let s of t)document.addEventListener(s,r,!0)},!0);var ay=()=>mi||Promise.resolve();function La(){mi?Hh||(Hh=!0,mi.then(()=>{Hh=!1,La()})):window.dispatchEvent(new Event("academy-changed"))}function Ir(n){if(n.code==="permission-denied")sessionStorage.setItem("academy-issue","\uC811\uADFC \uAD8C\uD55C\uC774 \uBCC0\uACBD\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uB85C\uADF8\uC778\uD574 \uC8FC\uC138\uC694."),Ms().then(()=>location.replace("./"));else{let e=document.querySelector("#notice,#feedback");e&&(e.textContent="\uB3D9\uAE30\uD654\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694. "+n.message)}}async function jT(n){await Ae(he,async e=>{let t=(await e.get(n)).data();if(!t?.pending)return;let r=n.parent.parent.id,i=pe(r,"students",t.id),s=(await e.get(i)).data(),a=(await e.get(pe(r,"lessons",t.lesson))).data();W(s&&a?.room===t.room,"\uC785\uC2E4\xB7\uC81C\uCD9C \uB0B4\uC5ED\uC758 \uC218\uC5C5\uC744 \uD655\uC778\uD558\uC138\uC694: "+t.name);let c=t.date,u=fn(s,r,t.classroom,c);if(!t.answers.length&&(!u||u.state==="\uACB0\uC11D"||!u.state)){let g={date:c,lesson:t.classroom,branch:r,state:"\uCD9C\uC11D",arrived:Ln(t.arrived)},y=u?.state;u?(delete u.auto,delete u.reason,Object.assign(u,g)):s.attendance.unshift(g),Se(s,"\uCD9C\uC11D",c+" "+t.classroom+(a.link?" \xB7 \uAD50\uC2E4 \uC778\uC99D":" \xB7 \uAC1C\uC778 \uC785\uC2E4\uBC88\uD638")+(y?" \xB7 \uACB0\uC11D\uC5D0\uC11C \uBCC0\uACBD":"")),Jh(s,r,t.classroom,c)}let l={pending:!1,answers:[]};if(t.answers.length){let g=a.bank&&JSON.parse(a.bank),y=tp(t.questions,t.answers,g?{groups:g}:{key:a.key}),b=y.map(C=>C.word),A=Math.round(100*(t.questions.length-b.length)/t.questions.length);t.scores.push(A),g&&A<t.cutoff&&(l.questions=xr(g,t.questions));let S=!!g||A>=t.cutoff;l.review=y.map(C=>({word:C.word,chosen:C.chosen,answer:S?C.answer:null}));let P=Object.fromEntries(y.filter(C=>C.answer).map(C=>[C.word,C.answer]));s.grades.unshift({kind:"\uB370\uC77C\uB9AC",subject:"\uC5B4\uD718",date:c,branch:r,lesson:t.lesson,title:t.classroom+" \uC5B4\uD718 \uB370\uC77C\uB9AC",attempt:t.scores.length,score:A,maximum:100,origin:"\uC790\uB3D9 \uCC44\uC810",submitted:Ln(t.submitted),wrong:b,meanings:P}),Se(s,"\uB370\uC77C\uB9AC",c+" "+t.scores.length+"\uCC28 "+A+"\uC810")}e.set(i,s),e.update(n,{...l,scores:t.scores,canSubmit:!!t.questions.length&&(t.scores.at(-1)??-1)<t.cutoff})})}var cy=[],uy=n=>{cy.push(n)};function zT(n,e){let t=new Map([...Fe].filter(([,i])=>i.branch===n)),r=new Set;for(let i of new Set([...e.keys(),...t.keys()])){let s=e.get(i),a=t.get(i);if(["status","classroom","name","tail"].some(c=>(s?.[c]||"")!==(a?.[c]||"")))for(let c of[s,a])c?.status==="\uB4F1\uB85D"&&c.classroom&&r.add(c.classroom)}for(let i of r)for(let s of cy)s(n,i)}async function $T(n){return new Promise((e,t)=>{let r=!1,i=lt(he,"academy",n,"students");xa.push(Mt(i,{includeMetadataChanges:!0},a=>{if(a.metadata.fromCache||a.metadata.hasPendingWrites)return;let c=new Map([...Fe].filter(([,u])=>u.branch===n));for(let u of c.keys())Fe.delete(u);for(let u of a.docs)Fe.set(u.id,u.data());r&&(La(),zT(n,c)),r=!0,e()},a=>r?Ir(a):t(a)));let s=ln(lt(he,"academy",n,"seats"),hn("pending","==",!0));xa.push(Mt(s,a=>{for(let c of a.docChanges())c.type!=="removed"&&jT(c.doc.ref).catch(Ir)},Ir))})}async function Ms(){for(;xa.length;)xa.pop()();_e=null,Fe.clear(),await Eu(xs)}async function ly({login:n,password:e}){await Ms();try{await vu(xs,n.trim().toLowerCase()+"@transfer-ops.invalid",e)}catch(t){throw Error(t.code==="auth/too-many-requests"?"\uC7A0\uC2DC \uD6C4 \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694.":"\uC544\uC774\uB514\uC640 \uC554\uD638\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.")}}async function hy(){if(await xs.authStateReady(),!xs.currentUser)return{staff:null};try{_e=(await wt(un(he,"academyStaff",xs.currentUser.uid))).data(),W(_e?.active,"\uB4F1\uB85D\uB41C \uACC4\uC815\uC744 \uD655\uC778\uD558\uC138\uC694.");let n=_e.branch==="\uBCF8\uBD80"?Fn:[De(_e.branch)];return await Promise.all(n.map($T)),{staff:{login:_e.login,branch:_e.branch},branches:n,dailyBranches:[]}}catch{throw await Ms(),Error("\uBD84\uC6D0 \uB4F1\uB85D\uACFC \uB124\uD2B8\uC6CC\uD06C \uC5F0\uACB0\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.")}}function dy(n){return new URL("../daily/",location.href).href+"#"+_e.dailyKey+"&scope="+n}globalThis.DiaryExams=(()=>{let n=c=>c.replace(/\s/g,"").replace(/\(예정\)$/,"").replace("\uB300\uD559\uAD50","\uB300").replace("\uC5EC\uC790\uB300","\uC5EC\uB300").replace("\uD55C\uAD6D\uC678\uAD6D\uC5B4\uB300","\uD55C\uAD6D\uC678\uB300").replace("\uC11C\uC6B8\uACFC\uD559\uAE30\uC220\uB300","\uC11C\uC6B8\uACFC\uAE30\uB300").replace(/한양대(?:\(?에리카\)?|\(?ERICA\)?)/i,"\uD55C\uC591\uB300(ERICA)");function e(c,u){let l=n(c.school),g=n(u.name),y=l.split("(")[0],b=(l.match(/\((.+)\)/)?.[1]||c.campus).replace("\uCEA0\uD37C\uC2A4","").trim();if(y!==g.split("(")[0])return!1;let A=g.match(/\((.+)\)/)?.[1];return y==="\uD55C\uC591\uB300"?A===(/에리카|ERICA|안산/i.test(b)?"ERICA":"\uC11C\uC6B8"):y==="\uC0C1\uBA85\uB300"?!!b&&A===b:y==="\uD64D\uC775\uB300"&&b==="\uC138\uC885"&&u.tags.includes("\uD544\uAE30")&&u.detail.includes("\uC11C\uC6B8\uCEA0\uD37C\uC2A4")||y==="\uAC74\uAD6D\uB300"&&/글로컬|충주/.test(b)||y==="\uC5F0\uC138\uB300"&&/미래|원주/.test(b)?!1:!A||A===b||!b&&["\uC11C\uC6B8","\uC8FD\uC804"].includes(A)}let t=c=>Number(c.slice(0,2))*60+Number(c.slice(3)),r=c=>String(Math.floor(c/60)).padStart(2,"0")+":"+String(c%60).padStart(2,"0"),i=([c,u])=>r(c)+"\u2013"+r(u);function s(c,u){let l=n(c.name),g=u.department,y=c.detail,b=u.field;if(!c.tags.some(F=>["\uD544\uAE30","\uBA74\uC811","\uC2E4\uAE30"].includes(F)))return;if(!c.tags.includes("\uD544\uAE30")){if(/군위탁편입|군위탁 편입학|군위탁 면접 영상|북한이탈주민 전형만/.test(y)||/^(의학과|약학과|간호학과|체육학과|ICT디자인학부|음악학과|디자인학과|건축학부 건축학전공)( 면접|\n|$)/.test(y)&&!g.includes(y.split(/[\n ]/)[0].replace(/학[과부]$/,""))||l==="\uC138\uC885\uB300"&&y==="\uCCB4\uC721\uD559\uACFC"&&!g.includes("\uCCB4\uC721")||l==="\uC0BC\uC721\uB300"&&/^(미술|체육|음악)/.test(y)&&!g.includes(y.slice(0,2))||l==="\uD55C\uC131\uB300"&&/동양화·서양화·한국무용/.test(y)&&!/동양화|서양화|한국무용/.test(g)||l==="\uC911\uC559\uB300"&&/약학부·우선선발/.test(y)&&!g.includes("\uC57D\uD559")||l==="\uC544\uC8FC\uB300"&&/자동차특성화/.test(y)&&!/의학|간호|약학|기계/.test(g)||l==="\uC131\uADE0\uAD00\uB300"&&/학사 컴퓨터교육/.test(y)&&u.track==="\uD559\uC0AC"&&!g.includes("\uCEF4\uD4E8\uD130\uAD50\uC721")||l==="\uB355\uC131\uC5EC\uB300"&&/동·서양화/.test(y)&&!/동양화|서양화|미술/.test(g)||l==="\uACBD\uD76C\uB300"&&/의·약학/.test(y)&&!/의학|약학/.test(g)||l==="\uACBD\uD76C\uB300"&&/예술/.test(y)&&!/예술|음악|디자인|미술/.test(g))return;if(!y.startsWith("ICT\uB514\uC790\uC778\uD559\uBD80"))return null}if(l==="\uAC00\uD1A8\uB9AD\uB300"&&y.includes("\uC2E0\uD559\uACFC")&&/신학과 제외/.test(y)===g.includes("\uC2E0\uD559\uACFC")||l==="\uC138\uC885\uB300"&&y.includes("\uCC3D\uC758\uC18C\uD504\uD2B8")&&/창의소프트학부 제외/.test(y)===g.includes("\uCC3D\uC758\uC18C\uD504\uD2B8")||l==="\uB2E8\uAD6D\uB300(\uC8FD\uC804)"&&/^(인문|자연)/.test(y)&&["\uC778\uBB38","\uC790\uC5F0"].includes(b)&&!y.startsWith(b)&&!/체육교육/.test(g))return;if(/예정|미실시 가능/.test(c.name+y))return null;if(l==="\uC131\uADE0\uAD00\uB300"&&["\uC778\uBB38","\uC790\uC5F0"].includes(b)){let F=y.match(/인문\s*(\d\d:\d\d)\s*·\s*자연\s*(\d\d:\d\d)\s*·\s*각\s*(\d+)분/);if(F){let k=t(F[b==="\uC778\uBB38"?1:2]);return[k,k+Number(F[3])]}}let A=y.split(`
`).filter(F=>!/^.*(?:입실|서류|제출|출력|도착|공지)/.test(F.split(/\d\d:\d\d/)[0])&&!/도착 마감|제출 시작|수험표 출력/.test(F));if(l==="\uC11C\uAC15\uB300"&&A.some(F=>F.includes("\uD559\uC0AC")))A=A.filter(F=>F.includes(b)&&F.includes(u.track));else if(A.some(F=>F.startsWith("\uC778\uBB38"))&&A.some(F=>F.startsWith("\uC790\uC5F0"))){let F=l==="\uD55C\uC591\uB300(\uC11C\uC6B8)"&&/간호.*야/.test(g)?"\uC778\uBB38":b;A=A.filter(k=>k.startsWith(F))}let S=A.flatMap(F=>[...F.matchAll(/([01]\d:\d\d|2[0-3]:\d\d)\s*[~–-]\s*([01]\d:\d\d|2[0-3]:\d\d)/g)]);if(S.length!==1||/이내|선택|약학전공 제외/.test(y))return null;let[,P,C]=S[0];return t(P)<t(C)?[t(P),t(C)]:null}function a(c,u){let l=u.map(S=>{let[P,C,F,k,V]=S.split("|");return{school:P,campus:C,department:F,field:k,track:V}}),g=new Set,y=[],b=new Map,A=new Map;for(let S of c){let P=l.filter(V=>e(V,S));if(!P.length)continue;let C=[];for(let V of P){g.add(V);let x=s(S,V);x!==void 0&&C.push({range:x,row:V})}if(S.tags.some(V=>["\uD544\uAE30","\uC2E4\uAE30","\uBA74\uC811"].includes(V))&&!C.length&&S.tags.every(V=>["\uD544\uAE30","\uC2E4\uAE30","\uBA74\uC811"].includes(V)))continue;let k={...S,applications:P,tests:C};y.push(k),C.length&&(b.has(S.date)||b.set(S.date,[]),b.get(S.date).push(k))}for(let[S,P]of b){let C=0,F=new Set,k=new Set;for(let[V,x]of P.entries())for(let M of P.slice(V+1))if(x.name!==M.name){F.add(x.name),F.add(M.name);for(let I of x.tests)for(let m of M.tests){let d=I.range,f=m.range,w=2;if(d&&f){let _=Math.max(d[0],f[0]),v=Math.min(d[1],f[1]);w=_<v?3:1,w===3&&k.add(x.name+" \xB7 "+M.name+" "+i([_,v]))}C=Math.max(C,w);for(let _ of[x,M])_.level=Math.max(_.level||0,w)}}C&&A.set(S,{level:C,names:[...F],overlaps:[...k]})}return{items:y,warnings:A,missing:l.filter(S=>!g.has(S)),rows:l}}return{plan:a,span:i}})();var gi="2027",Fa={directory:"diaryDirectory"+gi,shares:"diaryShares"+gi,views:"diaryViews"+gi},fy=()=>new Date(gi+"-04-01T00:00:00Z");var py=new TextEncoder,GT=n=>Array.from(new Uint8Array(n),e=>e.toString(16).padStart(2,"0")).join(""),my=async n=>GT(await crypto.subtle.digest("SHA-256",py.encode(n)));async function gy(n){let{choices:e,token:t,calendar:r}=n,{events:i,basis:s}=JSON.parse(r),{items:a,warnings:c,missing:u}=globalThis.DiaryExams.plan(i,e),l=a.map(({date:C,name:F,tags:k,detail:V,tests:x,level:M})=>({date:C,name:F,tags:k,detail:V,level:M,times:[...new Set(x.filter(I=>I.range).map(I=>globalThis.DiaryExams.span(I.range)))]})),g=py.encode(JSON.stringify({events:l,warnings:[...c],basis:s,missing:[...new Set(u.map(C=>C.school))]})),y=crypto.getRandomValues(new Uint8Array(12)),b=await crypto.subtle.importKey("raw",Uint8Array.from(t.match(/../g),C=>parseInt(C,16)),"AES-GCM",!1,["encrypt"]),A=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:y},b,g)),S=new Uint8Array(12+A.length);S.set(y),S.set(A,12);let P="";for(let C=0;C<S.length;C+=8192)P+=String.fromCharCode(...S.subarray(C,C+8192));return{body:btoa(P),until:fy()}}var Ua;function yy(){return W(_e,"\uBD84\uC6D0 \uB85C\uADF8\uC778 \uD6C4 \uC774\uC6A9\uD574 \uC8FC\uC138\uC694."),Ua||(Ua=Promise.all((_e.branch==="\uBCF8\uBD80"?["\uAC15\uB0A8","\uBD80\uD3C9","\uC2E0\uCD0C","\uB178\uC6D0","\uC678\uBD80\uC0DD","\uC2DC\uC5F0"]:[_e.branch,"\uC2DC\uC5F0"]).map(async n=>{let e=await wt(un(he,Fa.directory,n));return W(e.exists(),"\uC9C0\uC6D0 \uBA85\uB2E8\uC774 \uC544\uC9C1 \uC900\uBE44\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4."),Object.entries(e.data().members).map(([t,r])=>({id:t,...r,branch:n}))})).then(n=>n.flat().sort((e,t)=>e.name.localeCompare(t.name,"ko"))).catch(n=>{throw Ua=null,n})),Ua}var Xh=n=>ln(lt(he,"cycles",gi,"students",n,"applications"),hn("confirmed","==",!0)),Zh=n=>[...new Set(n.docs.map(e=>{let t=e.data();return[t.school,t.campus,t.department,t.field,t.track].join("|")}))];function KT(n,e,t){return W(_e&&/^[a-f0-9]{64}$/.test(n),"\uD559\uC0DD\uC744 \uB2E4\uC2DC \uC120\uD0DD\uD574 \uC8FC\uC138\uC694."),Mt(Xh(n),{includeMetadataChanges:!0},r=>{!r.metadata.hasPendingWrites&&!r.metadata.fromCache&&e(Zh(r))},t)}async function WT(n,e){W(_e&&n.every(r=>/^[a-f0-9]{64}$/.test(r)),"\uD559\uC0DD\uC744 \uB2E4\uC2DC \uC120\uD0DD\uD574 \uC8FC\uC138\uC694.");let t={};for(let r=0;r<n.length;r+=10)await Promise.all(n.slice(r,r+10).map(async i=>{t[i]=Zh(await Nt(Xh(i)))})),e?.(Math.min(r+10,n.length),n.length);return t}async function HT(n,e,t){W((await yy()).some(s=>s.id===n),"\uB2F4\uB2F9 \uD559\uC0DD\uC744 \uD655\uC778\uD558\uC138\uC694.");let r=un(he,Fa.shares,n),i=async s=>un(he,Fa.views,await my(s));return Ae(he,async s=>{let a=(await s.get(r)).data();if(e==="revoke"){a&&(s.delete(await i(a.token)),s.delete(r));return}let c=Zh(await Nt(Xh(n)));W(c.length,"\uC9C0\uC6D0 \uD655\uC815 \uD6C4 \uBC1C\uAE09\uD558\uC138\uC694.");let u=a?.token||Je(32),l={token:u,choices:c,calendar:JSON.stringify(t)};return s.set(r,l),s.set(await i(u),await gy(l)),new URL("../schedule/#"+u,location.href).href})}var Ba={roster:yy,watch:KT,share:HT,choices:WT};var jy=vc(vy());var nd=3e4,rd=12e4,ja=new Map;function QT(n,e,t){let r=ja.get(n);(!r||r.nonce!==e)&&ja.set(n,{nonce:e,fresh:t,at:Date.now()})}var Er=n=>pe(n,"kiosk","config"),Un=(n,e)=>pe(n,"kiosk",e),ed=(n,e)=>pe(n,"kiosk","pair-"+e),_i=n=>/^[0-9a-f]{32}$/.test(n||""),td=()=>({date:"",code:"",nonce:Je(8),prev:"",prev2:""});function JT(n){let e;do e=String(1e5+parseInt(Je(4),16)%9e5);while(e===n);return e}var yi=new Map;async function Bn(n,{fresh:e=!1}={}){De(n);let t=yi.get(n);if(!e&&t&&Date.now()-t.at<6e4)return t.value;let r;try{r=(await wt(Er(n))).data()||{enabled:!1}}catch(i){if(i.code!=="permission-denied")throw i;r={enabled:!1,unavailable:!0}}return yi.set(n,{value:r,at:Date.now()}),r}async function Ty(n){let e=await Bn(n);return e.unavailable?{enabled:!1,unavailable:!0}:{enabled:!!e.enabled}}async function by(n,e){De(n),W(_e.branch===n,"\uC18C\uC18D \uBD84\uC6D0\uC5D0\uC11C \uC124\uC815\uD558\uC138\uC694.");let t=await Ae(he,async r=>{let i=(await r.get(Er(n))).data()||{},s=_i(i.tablet)?i.tablet:Je(16);s!==i.tablet&&r.set(Un(n,s),{...td(),rotated:Dt()});let a={enabled:!!e,tablet:s,by:_e.login,at:ke.now()};return r.set(Er(n),a),a});return yi.set(n,{value:t,at:Date.now()}),{enabled:t.enabled}}async function Ay(n){return(await Bn(n,{fresh:!0})).enabled?Ae(he,async e=>{let t=(await e.get(Er(n))).data()||{};if(!t.enabled)return null;let r=!_i(t.tablet),i=r?Je(16):t.tablet,s=Un(n,i),a=r?null:(await e.get(s)).data();if(a?.date===Re()&&a.code)return a.code;let c=JT(a?.code);return e.set(s,{date:Re(),code:c,nonce:Je(8),prev:"",prev2:"",rotated:Dt()}),r&&(e.set(Er(n),{...t,tablet:i}),yi.delete(n)),c}):null}async function Sy(n,{renew:e=!1}={}){De(n),W(_e.branch===n,"\uC18C\uC18D \uBD84\uC6D0 \uACC4\uC815\uC73C\uB85C \uC5F0\uACB0\uD558\uC138\uC694.");let t=await Ae(he,async i=>{let s=(await i.get(Er(n))).data();W(s?.enabled,"\uBA3C\uC800 \uC785\uAD6C \uD0DC\uBE14\uB9BF \uC0AC\uC6A9\uC744 \uCF1C\uC138\uC694.");let a=_i(s.tablet),c=a?(await i.get(Un(n,s.tablet))).data():null;if(a&&!e)return c||i.set(Un(n,s.tablet),{...td(),rotated:Dt()}),s.tablet;let u=Je(16);return i.set(Un(n,u),{...c||td(),rotated:Dt()}),i.set(Er(n),{...s,tablet:u,by:_e.login,at:ke.now()}),c&&i.delete(Un(n,s.tablet)),u});yi.delete(n);let r=Je(16);return await ny(ed(n,r),{tablet:t,created:Dt()}),YT(n,r).catch(()=>{}),{token:r,ms:rd}}async function YT(n,e){let t=(await Nt(lt(he,"academy",n,"kiosk"))).docs,r=Date.now()-6e5;await Promise.all(t.filter(i=>i.id.startsWith("pair-")&&i.id!=="pair-"+e&&(i.data().created?.toMillis?.()??0)<r).map(i=>Kh(i.ref)))}async function Ry(n,e){W(Fn.includes(n)&&/^[0-9a-f]{32}$/.test(e||""),"\uC5F0\uACB0 QR\uC744 \uB2E4\uC2DC \uC2A4\uCE94\uD558\uC138\uC694.");let t;try{t=(await wt(ed(n,e))).data()}catch(r){throw r.code==="permission-denied"?Error("\uC5F0\uACB0 QR \uC2DC\uAC04\uC774 \uC9C0\uB0AC\uAC70\uB098 \uC774\uBBF8 \uC0AC\uC6A9\uD55C QR\uC785\uB2C8\uB2E4. \uAD50\uC9C1\uC6D0 \uD654\uBA74\uC5D0\uC11C \uC0C8 \uC5F0\uACB0 QR\uC744 \uB744\uC6CC \uB2E4\uC2DC \uC2A4\uCE94\uD558\uC138\uC694."):r}return W(_i(t?.tablet),"\uC5F0\uACB0 QR\uC744 \uB2E4\uC2DC \uC2A4\uCE94\uD558\uC138\uC694."),await Kh(ed(n,e)).catch(()=>{}),t.tablet}function Py(n,e,t=Ir,r=null){r||W(_e&&(_e.branch===n||_e.branch==="\uBCF8\uBD80"),"\uB2F4\uB2F9 \uBD84\uC6D0\uC744 \uD655\uC778\uD558\uC138\uC694.");let i=null,s="",a,c="",u=!1,l=()=>{let A=Re(),S=a===null?{date:A,missing:!0}:a?.date===A&&a.code?{date:A,code:a.code,nonce:a.nonce}:{date:A},P=[S.date,S.code,S.nonce,S.missing].join("|");P!==c&&(c=P,e(S))},g=A=>{if(u||A===s)return;i?.(),s=A,a=void 0;let S=!0;i=Mt(Un(n,A),{includeMetadataChanges:!0},P=>{P.metadata.fromCache||(a=P.data()||null,a?.nonce&&QT(n,a.nonce,!S),S=!1,l(),!a&&!r&&(yi.delete(n),y()))},P=>{i=null,s="",t(P)})},y=async()=>{if(r)return g(r);try{let A=await Bn(n);_i(A.tablet)&&g(A.tablet)}catch(A){t(A)}};y();let b=setInterval(()=>{l(),r||y()},6e4);return()=>{u=!0,i?.(),clearInterval(b)}}var qa=new Map;async function ky(n,e=null){let t=n+"|"+(e||""),r=qa.get(t);if(r&&Date.now()-r.at<2e4)return;let i={at:Date.now()};qa.set(t,i);try{if(e)return void await Ey(n,e);De(n);for(let s of[!1,!0]){let a=(await Bn(n,{fresh:s})).tablet;if(!_i(a)||await Ey(n,a)!=="missing")return}}finally{qa.get(t)===i&&qa.delete(t)}}async function Ey(n,e){let t=Un(n,e),r=null,i=!1;try{await Ae(he,async s=>{r=null,i=!1;let a=(await s.get(t)).data();if(!a){i=!0;return}if(a.date!==Re())return;let c=ja.get(n);c&&c.fresh&&c.nonce===a.nonce&&Date.now()-c.at<nd-5e3||(r=Je(8),s.update(t,{nonce:r,prev:a.nonce,prev2:a.prev||"",rotated:Dt()}))})}catch(s){if(s.code!=="permission-denied")throw s;return await wt(t),"raced"}return r&&ja.set(n,{nonce:r,fresh:!0,at:Date.now()}),i?"missing":r?"rotated":"skipped"}var ZT=14,Cy=async(n,e,t)=>pe(n,"lessons",await tt(e+"|"+t)),Tr=(n,e)=>e.kiosk?{...e,link:Va(n)}:e,Ht=n=>!!(n?.bank||n?.key?.length);async function Ny(n,e,t){for(let r=0;r<n.length;r+=e)await t(n.slice(r,r+e))}var Ls=null;async function sd(n){let e=pe(De(n),"plans","clock"),t=()=>Oa(new Date(Ls.ms+performance.now()-Ls.at));return Ls&&performance.now()-Ls.at<6e5&&t()===Re()||(await Ae(he,async r=>{r.set(e,{at:Dt()})}),Ls={ms:(await dn(e)).at.toMillis(),at:performance.now()}),t()}async function qn(n){let e=await sd(n);W(e===Re(),"\uC774 PC\uC758 \uB0A0\uC9DC("+Re()+")\uAC00 \uC2E4\uC81C \uB0A0\uC9DC("+e+")\uC640 \uB2E4\uB985\uB2C8\uB2E4. PC \uC2DC\uACC4\uB97C \uB9DE\uCD98 \uB4A4 \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694.")}var e0=["questions","scores","arrived","submitted","review"],t0=n=>Object.fromEntries(e0.filter(e=>n[e]!==void 0).map(e=>[e,n[e]]));function n0(n,e,t){let r=fn(n,n.branch,e.classroom,e.date),i=r?.arrived&&["\uCD9C\uC11D","\uC9C0\uAC01","\uBCF4\uAC15"].includes(r.state),s=n.grades.filter(a=>a.lesson===t&&a.origin==="\uC790\uB3D9 \uCC44\uC810").sort((a,c)=>a.attempt-c.attempt).map(a=>a.score);return i||s.length?{scores:s,arrived:i?ke.fromMillis(Date.parse(r.arrived+"+09:00")):null}:null}function od(n,e,t,{mine:r,old:i,groups:s=[],previous:a=[]}={}){let c=r?.id===n.id?r:null,u={...i?.kept||{},...c?.kept||{}};c&&c.lesson!==t&&(u[c.lesson]=t0(c));let l=c?.lesson===t?c:u[t]||i||n0(n,e,t);delete u[t];let g=l?.scores||[],y=e.key?.length?e.questions:l?.questions?.length?l.questions:xr(s,a);return{id:n.id,name:n.name,room:e.room,classroom:e.classroom,date:e.date,lesson:t,cutoff:e.cutoff,link:e.link||"",questions:y,scores:g,arrived:l?.arrived||null,submitted:l?.submitted||null,pending:!1,answers:[],...l?.review?{review:l.review}:{},...Object.keys(u).length?{kept:u}:{},canSubmit:!!y.length&&(g.at(-1)??-1)<e.cutoff}}var za=(n,e)=>!!n&&n.id!==e.id&&!!n.room,$a=n=>n+" \uD559\uC0DD\uC758 \uC785\uC2E4\xB7\uB2F5\uC548\uC744 \uCC98\uB9AC\uD558\uB294 \uC911\uC785\uB2C8\uB2E4. \uC7A0\uC2DC \uB4A4 \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694.";async function Fs(n,e){let t=new Map;for(let i of e){let s=i.branch+"|"+i.classroom;i.classroom&&!t.has(s)&&t.set(s,{ref:await Cy(i.branch,i.classroom,Re())})}await Promise.all([...t.values()].map(async i=>{i.data=(await n.get(i.ref)).data()}));let r=(await Promise.all(e.map(async i=>{let s=t.get(i.branch+"|"+i.classroom);if(!s?.data)return null;let a=s.data.seatIds?s.data.seatIds[i.id]:await xt(Tr(i.branch,s.data),i.pin);if(!a)return null;let c=pe(i.branch,"seats",a),u=(await n.get(c)).data();return!u||u.id!==i.id||u.lesson!==s.ref.id?null:(W(!u.pending,$a(i.name)),s.data.opened?{l:s,ref:c,id:i.id}:null)}))).filter(Boolean);return()=>{for(let{l:i,ref:s,id:a}of r)n.update(s,{room:"",canSubmit:!1}),i.data.seatIds&&n.update(i.ref,{["seatIds."+a]:Wh(),byName:sy(a)})}}function Dy(n,e,t,r){let i=[...r.values()].filter(a=>a?.branch===n&&a.status==="\uB4F1\uB85D"),s=i.filter(a=>a.classroom===e);return{students:s,creds:Vs(s,i,t.kiosk)}}async function Ga(n,e,t,r=Fe){let{students:i,creds:s}=Dy(n,e,t,r),a=Tr(n,t),c=new Set(i.map(l=>l.id));return[...(await Promise.all(i.map(async l=>t.seatIds[l.id]===await xt(a,s.get(l.id))?null:l.id))).filter(Boolean),...Object.keys(t.seatIds).filter(l=>!c.has(l))]}async function jn(n,e,t=[],r=!1){let i=new Map([...Fe].concat(t.map(l=>[l.id,l]))),s=await Cy(De(n),e,Re()),a={added:[],changed:[]},c=await dn(s);if(!c?.opened||!c.seatIds)return a;let u=new Set(await Ga(n,e,c,i));if(r){let l=await Nt(ln(lt(he,"academy",n,"seats"),hn("lesson","==",s.id))).catch(y=>{if(y.code!=="unavailable")throw y;return null}),g=new Map(l?.docs.map(y=>[y.id,y.data()]));if(l)for(let[y,b]of Object.entries(c.seatIds)){let A=g.get(b);(A?.id!==y||A.room!==c.room)&&u.add(y)}}return u.size?Ae(he,async l=>{let g=(await l.get(s)).data(),y=[],b=[];if(!g?.opened||!g.seatIds)return{added:y,changed:b};let A=new Map(i);for(let d of await Promise.all([...u].map(f=>l.get(pe(n,"students",f)))))A.set(d.id,d.data());let{students:S,creds:P}=Dy(n,e,g,A),C=new Set(S.map(d=>d.id)),F=Tr(n,g),k=async d=>(await l.get(pe(n,"seats",d))).data(),V=(await Promise.all([...u].map(async d=>{let f=A.get(d),w=g.seatIds[d],_=w&&await k(w),v=_?.id===d&&_.lesson===s.id?_:null,T=!!v&&v.room===g.room;if(!C.has(d))return w&&!v?.pending?{leave:d,shut:T?w:""}:null;if(T&&(v.arrived||v.pending))return{p:f,keep:w,old:v};let R=P.get(d),D=await xt(F,R);if(w===D&&T)return null;let H=w===D?_:await k(D);if(za(H,f)&&R!==f.pin){if(R=f.pin,D=await xt(F,R),w===D&&T)return null;H=w===D?_:await k(D)}return W(!za(H,f),f.name+" \uD559\uC0DD\uC758 \uC624\uB298 \uC790\uB9AC\uB97C \uB9CC\uB4E4\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uCD9C\uC11D\uBD80\uC5D0\uC11C \uC218\uC5C5\uC744 \uB9C8\uAC10\uD558\uACE0 \uB2E4\uC2DC \uC5EC\uC138\uC694."),W(!v?.pending&&!(H?.id===d&&H.pending),$a(f.name)),{p:f,have:w,want:D,old:v,mine:H,byName:R.startsWith("n:")}}))).filter(Boolean),x={},M=g.bank?JSON.parse(g.bank):[],I=new Set(g.byName||[]),m=[];for(let{leave:d,shut:f,p:w,keep:_,have:v,want:T,old:R,mine:D,byName:H}of V){if(d){x["seatIds."+d]=Wh(),I.delete(d),f&&l.update(pe(n,"seats",f),{room:"",canSubmit:!1});continue}if(_){R.name!==w.name&&l.update(pe(n,"seats",_),{name:w.name});continue}let $=od(w,g,s.id,{mine:D,old:R,groups:M,previous:m});m=$.questions,l.set(pe(n,"seats",T),$),R&&v!==T&&l.update(pe(n,"seats",v),{room:"",canSubmit:!1}),x["seatIds."+w.id]=T,(v?b:y).push(w.name),H?I.add(w.id):I.delete(w.id)}return Object.keys(x).length&&l.update(s,{...x,byName:[...I]}),{added:y,changed:b}}):a}async function br(n,e,t=[],r=[]){let i={added:[],changed:[],failed:[]},s=new Set(e);for(let a of new Set([...s,...r]))if(a)try{let c=await jn(n,a,t,s.has(a));s.has(a)&&(i.added.push(...c.added),i.changed.push(...c.changed))}catch(c){s.has(a)&&i.failed.push(a+" \xB7 "+c.message)}return i}var id=new Map;uy((n,e)=>{if(_e?.branch===n){let t=n+"|"+e;clearTimeout(id.get(t)),id.set(t,setTimeout(()=>{id.delete(t),jn(n,e).catch(()=>{})},1500+Math.random()*1e3))}});async function xy(n){let e=await Nt(ln(lt(he,"academy",De(n),"lessons"),hn("date","==",Re())));for(let t of e.docs){let r=t.data();r.opened&&r.seatIds&&(await Ga(n,r.classroom,r)).length&&await jn(n,r.classroom).catch(()=>{})}}var r0=(n,e,t,r)=>n.classroom===e?vr(n)<t||!r&&vr(n)===t:!!n.past?.some(i=>i.classroom===e&&i.since<t&&t<i.on);function Oy(n,e,{classroom:t,date:r},i){let s=pe(n,"students",e);return Ae(he,async a=>{let c=(await a.get(s)).data();if(c?.status!=="\uB4F1\uB85D"||!r0(c,t,r,i)||Ma(c,n,t,r))return null;let u=fn(c,n,t,r);return(i?u:u?.state)?null:(u?u.state="\uACB0\uC11D":c.attendance.unshift({date:r,lesson:t,branch:n,state:"\uACB0\uC11D",...i?{auto:!0}:{}}),Se(c,"\uACB0\uC11D",r+" "+t+(i?" \xB7 \uBBF8\uC785\uC2E4 \uC790\uB3D9 \uAE30\uB85D":" \xB7 \uCD9C\uACB0 \uC5C6\uB294 \uD559\uC0DD \uC77C\uAD04 \uAE30\uB85D")),a.set(s,c),c)}).then(a=>a?(Fe.set(a.id,a),a.name):null)}async function Vy(n,e){let t=pe(n,"lessons",e),r=await dn(t),i=Object.keys(r?.seatIds||{}),s={absent:[],waiting:0};if(!r||r.opened)return s;if(i.length){let a=new Map((await Nt(ln(lt(he,"academy",n,"seats"),hn("lesson","==",e)))).docs.map(l=>[l.id,l.data()])),c=i.filter(l=>a.get(r.seatIds[l])?.arrived),u=i.filter(l=>!c.includes(l));c.length&&u.length&&(Ht(r)||c.length>=3&&c.length*2>=i.length?await Ny(u,5,async l=>{s.absent.push(...(await Promise.all(l.map(g=>Oy(n,g,r,!0)))).filter(Boolean))}):s.waiting=u.length)}return r.tally&&await Ae(he,async a=>{let c=(await a.get(t)).data();c?.room===r.room&&!c.opened&&a.update(t,{tally:!1})}),s}async function My(n,e,t){return Vy(De(n),await tt(e+"|"+t))}async function Ly(n){await qn(De(n));let e=lt(he,"academy",n,"lessons"),t=new Map;for(let s of["opened","tally"])for(let a of(await Nt(ln(e,hn(s,"==",!0)))).docs)a.data().date<Re()&&t.set(a.id,a);let r=Oa(new Date(Date.now()-ZT*864e5)),i=[];for(let s of[...t.values()].sort((a,c)=>a.data().date.localeCompare(c.data().date))){let{date:a,classroom:c,room:u}=s.data();await Ae(he,async g=>{let y=(await g.get(s.ref)).data();y?.opened&&y.room===u?g.update(s.ref,{opened:!1,tally:!!y.seatIds&&a>=r}):y?.tally&&a<r&&g.update(s.ref,{tally:!1})});let l=a>=r?await Vy(n,s.id):{absent:[]};l.absent.length&&i.push({date:a,classroom:c,names:l.absent})}return i}async function Fy({branch:n,classroom:e,date:t}){De(n),W(e&&/^20\d\d-\d\d-\d\d$/.test(t)&&t<=Re(),"\uC218\uAC15\uBC18\uACFC \uB0A0\uC9DC\uB97C \uD655\uC778\uD558\uC138\uC694.");let r=[];return await Ny(It(n,e),5,async i=>{r.push(...(await Promise.all(i.map(s=>fn(s,n,e,t)?.state?null:Oy(n,s.id,{date:t,classroom:e},!1)))).filter(Boolean))}),{absent:r,waiting:0}}var Lt="",Uy=null,ad=null,pn=null,Us=null,ud=null,ld=[];function zy(n){let e=(0,jy.default)(0,"M");return e.addData(n),e.make(),e.createDataURL(5,20)}var dd=n=>n.book+" \xB7 "+n.unit+" "+n.start+"~"+n.end;async function By(n,e,t,r){let i=!!r,s=i?!!r.kiosk:(await Bn(n)).enabled,a=Vs(e,t,s),c=i&&Array.isArray(r.byName)?new Set(r.byName):null;return u=>{let l=!!a.get(u.id)?.startsWith("n:"),g=Os(u.tail);return{entry:(c?c.has(u.id):l)?"name":"pin",tail:g,dup:g&&!l}}}function i0(n){let e;do e=String(1e5+parseInt(Je(4),16)%9e5);while(e===n);return e}function hd(n,e){W(n?.format==="eduwill.daily.v1"&&n.groups.includes(e)&&Array.isArray(n.tests),"\uB370\uC77C\uB9AC \uCD9C\uC81C \uD30C\uC77C\uC744 \uD655\uC778\uD558\uC138\uC694.");let t=n.tests.filter(r=>r.group===e);return W(t.length&&t.every(r=>r.day>=n.first&&r.day<=n.last&&r.words.length>0&&r.words.length<=30&&r.words.every(i=>i.length===2&&i.every(s=>typeof s=="string"&&s.trim()))),"\uC2DC\uD5D8\uC9C0\uC758 \uBC18\uACFC \uBB38\uD56D\uC744 \uD655\uC778\uD558\uC138\uC694."),t}function s0(n,e){if(Lt===n.path)return ad.promise;Uy?.(),ad?.resolve(),Lt=n.path,ld=[],Us=null,pn=null,ud=null;let t=[],r=ad={},i=2;return r.promise=new Promise((s,a)=>{r.resolve=s;let c=(u,l)=>{let g=!1;t.push(Mt(u,{includeMetadataChanges:!0},y=>{y.metadata.fromCache||y.metadata.hasPendingWrites||Lt!==n.path||(l(y.data()),g?La():(g=!0,--i||s()))},y=>{g?Ir(y):(Lt===n.path&&(Lt=""),a(y))}))};c(n,u=>pn=u),c(e,u=>Us=u?JSON.parse(u.tests):null)}),Uy=()=>t.forEach(s=>s()),r.promise}async function cd(n,e){let t=Date.now()+2e3;for(;Lt===n.path&&!e(pn)&&Date.now()<t;)await new Promise(i=>setTimeout(i,50));if(Lt!==n.path||e(pn))return;let r=await dn(n);Lt===n.path&&!e(pn)&&(pn=r)}var qy=new Map;async function o0(n,e,t,r){let i=qy.get(t)||{at:0,deep:0,ids:""},s=Date.now(),a=(await Ga(n,e,r)).sort().join(),c=s-i.deep>3e5;!c&&(!a||s-i.at<(a===i.ids?3e5:1e4))||(qy.set(t,{at:s,deep:c?s:i.deep,ids:a}),setTimeout(()=>jn(n,e,[],c).catch(()=>{}),3e3))}var Ka=async(n,e,t)=>pe(n,"lessons",await tt(e+"|"+t)),$y=async(n,e)=>(await tt("class-v2|"+n+"|"+e)).slice(0,40),Gy=n=>W(Number.isInteger(n)&&n>=1&&n<=100,"\uD1B5\uACFC \uAE30\uC900\uC744 \uD655\uC778\uD558\uC138\uC694."),Wa="\uB2E4\uB978 PC\uC5D0\uC11C \uC218\uC5C5 \uC0C1\uD0DC\uAC00 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4.";async function Ky({branch:n,classroom:e,date:t,sections:r,fixed:i,batch:s,cutoff:a}){await qn(n);let c=await Ka(n,e,t),u=Je(20),l=await dn(c);W(It(n,e).length,"\uB4F1\uB85D\uC0DD\uACFC \uC218\uC5C5\uC744 \uD655\uC778\uD558\uC138\uC694.");let g=await Ay(n),y=await $y(n,e),b=Ht(l)?[]:await Kc(r,i?null:s,_e.dailyKey);return await Ae(he,async A=>{let S=(await A.get(c)).data();if(S?.room===u&&S.opened)return;W(!S?.opened,Wa);let P={opened:!0,tally:!0,until:ke.fromMillis(new Date(t+"T00:00:00+09:00").getTime()+864e5),classroom:e,date:t,room:u,cutoff:Ht(S)?S.cutoff:a,ranges:Ht(S)?S.ranges:r.map(dd),link:y,code:g||i0(S?.code)};Gy(P.cutoff),g&&(P.kiosk=!0),S?.key?.length?Object.assign(P,{questions:S.questions,key:S.key}):(S?.bank||b.length)&&(P.bank=S?.bank||JSON.stringify(b));let C=It(n,e),F=Tr(n,P),k=Vs(C,It(n),P.kiosk),V=async f=>(await A.get(pe(n,"seats",f))).data(),x=(await Promise.all(C.map(async f=>{let w=k.get(f.id),_=await xt(F,w),v=S&&(S.seatIds?S.seatIds[f.id]:await xt(Tr(n,S),f.pin)),T=v?await V(v):null,R=v===_?T:P.kiosk?await V(_):null;if(za(R,f)&&w!==f.pin&&(w=f.pin,_=await xt(F,w),R=await V(_)),W(!T?.pending&&!(R?.id===f.id&&R.pending),$a(f.name)),R?.id===f.id&&R.lesson!==c.id){let D=(await A.get(pe(n,"students",f.id))).data();if(D?.status!=="\uB4F1\uB85D"||D.classroom!==e)return null}return{p:f,cred:w,want:_,mine:R,old:T?.lesson===c.id?T:null}}))).filter(Boolean);W(x.length,"\uB4F1\uB85D\uC0DD\uACFC \uC218\uC5C5\uC744 \uD655\uC778\uD558\uC138\uC694.");let M=P.bank?JSON.parse(P.bank):[],I={},m=[],d=[];for(let{p:f,cred:w,want:_,mine:v,old:T}of x){let R=od(f,P,c.id,{mine:v,old:T,groups:M,previous:d});d=R.questions,I[f.id]=_,w.startsWith("n:")&&m.push(f.id),A.set(pe(n,"seats",_),R)}A.set(c,{...P,seatIds:I,byName:m})}),await jn(n,e).catch(()=>{}),u}async function a0({branch:n,classroom:e,date:t,room:r,sections:i,fixed:s,batch:a,cutoff:c}){Gy(c);let u=await Ka(n,e,t),l=await Kc(i,s?null:a,_e.dailyKey),g=JSON.stringify(l);W(l.length,"\uC2DC\uD5D8\uC9C0 \uC5F0\uACB0 \uC0C1\uD0DC\uB97C \uD655\uC778\uD558\uC138\uC694."),await Ae(he,async y=>{let b=(await y.get(u)).data();if(b?.room===r&&b.opened&&b.bank===g&&b.cutoff===c)return;W(b?.opened&&b.room===r&&!Ht(b),Wa);let A=b.seatIds||Object.fromEntries(await Promise.all(It(n,e).map(async C=>[C.id,await xt(Tr(n,b),C.pin)]))),S=await Promise.all(Object.entries(A).map(async([C,F])=>{let k=pe(n,"seats",F);return{id:C,at:k,seat:(await y.get(k)).data()}})),P=[];for(let{id:C,at:F,seat:k}of S){if(k?.id!==C||k.lesson!==u.id)continue;let V=xr(l,P);P=V,y.update(F,{questions:V,cutoff:c,canSubmit:!!V.length&&(k.scores.at(-1)??-1)<c})}y.update(u,{bank:g,cutoff:c,ranges:i.map(dd),...b.seatIds?{}:{seatIds:A,byName:[]}})}),await jn(n,e).catch(()=>{})}async function c0({branch:n,classroom:e,date:t,room:r}){let i=await Ka(n,e,t);await Ae(he,async s=>{let a=(await s.get(i)).data();a?.room===r&&!a.opened||(W(a?.opened&&a.room===r,Wa),s.update(i,{opened:!1,tally:!!a.seatIds}))})}async function Wy({branch:n,classroom:e,plan:t,batch:r}){De(n);let i=Re(),s=await Ka(n,e,i),a=async()=>{let g=await dn(s);return g?.opened&&await jn(n,e).catch(()=>{}),g?{skipped:!0,manual:!!g.opened&&!g.kiosk}:null},c=await a();if(c)return c;let u=await dn(pe(n,"plans",s.id)),l=[];try{t?.branch===n&&(l=hd(t,e).filter(g=>g.day===i))}catch{}try{await Ky({branch:n,classroom:e,date:i,sections:u?JSON.parse(u.tests):l,fixed:!!u,batch:r,cutoff:80})}catch(g){let y=g.message===Wa&&await a();if(y)return y;throw g}return{opened:!0}}async function fd(n,e){let{classroom:t,date:r}=e,i=De(e.branch),s=It(i);if(n==="rooms")return[...new Set(s.map(A=>A.classroom))].sort();let a=s.filter(A=>A.classroom===t);W(t&&r,"\uC218\uAC15\uBC18\uACFC \uB0A0\uC9DC\uB97C \uC120\uD0DD\uD558\uC138\uC694.");let c=await tt(t+"|"+r),u=pe(i,"lessons",c),l=pe(i,"plans",c);if(n==="sync"){W(e.group===t&&e.plan.branch===i,"\uBD84\uC6D0\uACFC \uBC18\uC774 \uC77C\uCE58\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.");let A=hd(e.plan,t);return Lt!==u.path?{state:"current"}:(ld=A.filter(S=>S.day===r),ud=e.batch,{state:Us?"manual":"linked"})}if(n==="plan"){let A=hd(e.plan,e.group),S=[...new Set(A.map(C=>C.day))];W(S.length<=200,"\uD55C \uB2EC \uBD84\uB7C9\uC529 \uC5F0\uACB0\uD558\uC138\uC694.");let P=await Promise.all(S.map(async C=>[pe(i,"plans",await tt(t+"|"+C)),C]));return Ae(he,async C=>{for(let[F,k]of P)C.set(F,{tests:JSON.stringify(A.filter(V=>V.day===k))})})}if(W(n==="board"||r===Re(),"\uC624\uB298 \uC218\uC5C5\uC5D0\uC11C \uC9C4\uD589\uD558\uC138\uC694."),n==="pin"){let A=vt(e.student);W(a.includes(A),"\uBC18\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.");let S=(await By(i,a,s,Lt===u.path&&pn?.opened?pn:null))(A);return{pin:A.pin,tail:A.tail||"",...S}}n==="board"&&await s0(u,l),W(Lt===u.path,"\uC120\uD0DD\uD55C \uBC18\uC744 \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694.");let g=pn,y=Us||ld,b={branch:i,classroom:t,date:r,sections:y,fixed:!!Us,batch:ud,cutoff:e.cutoff,room:g?.room};if(n==="board"){let A=await $y(i,t),S=!!g?.opened&&Re()===r,P=new URL("student.html",location.href),C=S&&!g.link;P.search=new URLSearchParams(C?{branch:i,room:g.room}:{branch:i,room:A,v:"2"}),S&&g.seatIds&&await o0(i,t,u.path,g);let F=await By(i,a,s,S?g:null);return{people:a.map(V=>{let x=fn(V,i,t,r),M=V.grades.filter(m=>m.date===r&&m.kind==="\uB370\uC77C\uB9AC"&&m.subject==="\uC5B4\uD718"&&(m.lesson?m.lesson===c:m.branch===i)).sort((m,d)=>m.attempt-d.attempt).map(m=>100*m.score/m.maximum),I=M.length?M.at(-1)>=(g?.cutoff??80)?"\uD1B5\uACFC":"\uC7AC\uC2DC\uD5D8":Ht(g)?"\uBBF8\uC751\uC2DC":"\uC2DC\uD5D8 \uC804";return{id:V.id,name:V.name,attendance:x?.state,reason:x?.reason||"",arrived:x?.arrived||"",auto:!!x?.auto,since:vr(V),elsewhere:Ma(V,i,t,r)?.lesson||"",state:I,scores:M.map(m=>Math.round(m*10)/10),...F(V)}}),opened:S,today:Re(),entry:P.href,code:S?g.code:null,legacy:C,kiosk:S&&!!g.kiosk,started:!!g&&g.date===r,published:Ht(g),ranges:Ht(g)?g.ranges:y.map(dd),cutoff:g?.cutoff}}if(n==="open"){let A=await Ky(b);return cd(u,S=>!!S?.opened&&S.room===A)}return W(["publish","close"].includes(n),"\uC694\uCCAD\uC744 \uD655\uC778\uD558\uC138\uC694."),W(b.room,"\uBA3C\uC800 \uCD9C\uC11D\uC744 \uC5F4\uC5B4 \uC8FC\uC138\uC694."),n==="publish"?(await a0(b),cd(u,Ht)):(await c0(b),cd(u,A=>!!A&&!A.opened))}var qs=new URLSearchParams(location.search),Ar=qs.get("room"),Ha=qs.get("branch"),zn,Bs=!1;function pd(n){let e=n.scores.length+1,t=sessionStorage.getItem("attempt:"+Ar)===n.room+":"+e;return{id:n.id,name:n.name,day:n.date,classLabel:Ha+" "+n.classroom,title:n.questions.length?"\uC5B4\uD718 \uB370\uC77C\uB9AC":"",room:n.link||Ar,opened:!0,count:n.questions.length,arrived:Ln(n.arrived),submitted:n.submitted?Ln(n.submitted):null,scores:n.scores,cutoff:n.cutoff,pending:n.pending,review:n.pending?[]:n.review||[],attempt:t&&n.canSubmit&&!n.pending?{id:e,number:e,questions:n.questions}:null}}function Hy(n){zn?.(),zn=Mt(n,{includeMetadataChanges:!0},e=>{if(!(e.metadata.fromCache||e.metadata.hasPendingWrites||Bs)){if(!e.data()?.arrived){zn?.(),zn=null,window.dispatchEvent(new CustomEvent("academy-closed",{detail:md}));return}window.dispatchEvent(new CustomEvent("academy-student",{detail:pd(e.data())}))}},()=>{zn=null,setTimeout(async()=>{if(zn||Bs)return;let e=await wt(n).then(t=>t.data(),()=>null);zn||Bs||(e?.arrived?Hy(n):window.dispatchEvent(new CustomEvent("academy-closed",{detail:e?md:""})))},1500)})}var md="\uC218\uC5C5 \uBC18\uC774 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4. \uC0C8 \uBC18 \uC218\uC5C5\uC5D0 \uB4E4\uC5B4\uAC00\uB824\uBA74 \uC785\uAD6C QR\uC744 \uB2E4\uC2DC \uC2A4\uCE94\uD558\uAC70\uB098 \uC0C8 \uBC18 \uB9C1\uD06C\uB85C \uC785\uC2E4\uD558\uC138\uC694.";function u0(n,e){return(String(n?.pin||"").startsWith("n:")?"\uC774\uB984\xB7\uC804\uD654\uBC88\uD638 \uB4B7 4\uC790\uB9AC\uB85C \uC624\uB298 \uC218\uC5C5\uC744 \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uD655\uC778\uD558\uACE0, \uB9DE\uAC8C \uC785\uB825\uD588\uB2E4\uBA74 \uC120\uC0DD\uB2D8\uAED8 \uB9D0\uC500\uD574 \uC8FC\uC138\uC694(\uB4B7\uC790\uB9AC \uBBF8\uB4F1\uB85D\xB7\uBC88\uD638 \uBCC0\uACBD \uB4F1).":"\uC785\uC2E4\uBC88\uD638\uC640 \uAD50\uC2E4 \uC778\uC99D\uBC88\uD638\uB97C \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694.")+(e?" \uC624\uB298 \uBC18\uBCC4 QR\uB85C \uCD9C\uC11D\uC744 \uC5F0 \uBC18\uC774\uBA74 \uAD50\uC2E4 \uD654\uBA74\uC758 QR\uC744 \uC2A4\uCE94\uD558\uC138\uC694.":qs.get("v")==="2"?" \uC785\uAD6C \uD0DC\uBE14\uB9BF\uC744 \uC4F0\uB294 \uBD84\uC6D0\uC740 \uD0DC\uBE14\uB9BF QR\uC744 \uC2A4\uCE94\uD558\uC138\uC694.":"")}async function Qy(n,e,t){let r=n==="join",i=r&&qs.get("v")==="2"&&/^[0-9a-f]{16}$/.test(e?.nonce||"");if(W(Fn.includes(Ha)&&(i||/^[0-9a-f]{40}$/.test(Ar)),"\uC120\uC0DD\uB2D8\uC774 \uC5F0 \uC624\uB298 \uC785\uC2E4 QR\uC744 \uD655\uC778\uD558\uC138\uC694."),r){let a=qs.get("v")==="2";a&&W(/^\d{6}$/.test(e.code),"\uAD50\uC2E4\uC5D0 \uD45C\uC2DC\uB41C \uC778\uC99D\uBC88\uD638 6\uC790\uB9AC\uB97C \uC785\uB825\uD558\uC138\uC694.");let c=i?{link:Va(Ha),date:Re(),code:e.code}:a?{link:Ar,date:Re(),code:e.code}:{room:Ar};t=await xt(c,e.pin.trim().toLowerCase()),sessionStorage.removeItem("attempt:"+Ar)}W(/^[a-f0-9]{64}$/.test(t),"\uB2E4\uC2DC \uC785\uC2E4\uD558\uC138\uC694.");let s=pe(Ha,"seats",t);Bs=!0;try{let a=null;(r||n==="student/submit")&&await Ae(he,async u=>{let l=await u.get(s).then(g=>g.data(),g=>{if(g.code==="permission-denied")return null;throw g});if(!l)throw Error(r?u0(e,i):"\uC624\uB298 \uC785\uC2E4\xB7\uC751\uC2DC\uAC00 \uB9C8\uAC10\uB418\uC5C8\uC2B5\uB2C8\uB2E4.");if(r){l.arrived||u.update(s,{arrived:Dt(),pending:!0,.../^[0-9a-f]{16}$/.test(e.nonce||"")?{nonce:e.nonce}:{}}),a=l.arrived?l:{...l,arrived:ke.now(),pending:!0};return}W(!l.pending&&l.canSubmit&&e.attemptId===l.scores.length+1,"\uC774\uBBF8 \uCC98\uB9AC\uD55C \uB2F5\uC548\uC785\uB2C8\uB2E4."),u.update(s,{answers:e.answers,pending:!0,submitted:Dt()}),a={...l,answers:e.answers,pending:!0,submitted:ke.now()}});let c=a||(await wt(s)).data();return W(c?.arrived,md),n==="student/start"&&(W(!c.pending&&c.canSubmit,"\uC751\uC2DC \uC0C1\uD0DC\uB97C \uD655\uC778\uD558\uC138\uC694."),sessionStorage.setItem("attempt:"+Ar,c.room+":"+(c.scores.length+1))),(!zn||r)&&Hy(s),r?{token:t,state:pd(c)}:pd(c)}catch(a){throw a.code==="permission-denied"?Error(r&&e.nonce?"QR \uC720\uD6A8 \uC2DC\uAC04\uC774 \uC9C0\uB0AC\uC2B5\uB2C8\uB2E4. \uC785\uAD6C \uD0DC\uBE14\uB9BF\uC758 QR\uC744 \uD55C \uBC88 \uB354 \uC2A4\uCE94\uD558\uBA74 \uBC29\uAE08 \uC785\uB825\uD55C \uB0B4\uC6A9\uC73C\uB85C \uBC14\uB85C \uC785\uC2E4\uB429\uB2C8\uB2E4.":"\uC785\uC2E4\uBC88\uD638\uB098 \uAD50\uC2E4 \uC778\uC99D\uBC88\uD638\uAC00 \uB2E4\uB974\uAC70\uB098 \uC218\uC5C5\uC774 \uB9C8\uAC10\uB418\uC5C8\uC2B5\uB2C8\uB2E4."):a}finally{Bs=!1}}var b_=vc(Jy());var Zy=vc(Xy());var{STATES:_d,apply:e_,clean:t_,stateOf:n_}=Zy.default,l0=n=>Number(n.slice(5,7))+"/"+Number(n.slice(8));function r_(n){let e=String(n||"").trim();return W(!e||/^20\d\d-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(e)&&e>=Re(),"\uB2E4\uC74C \uC5F0\uB77D\uC77C\uC740 \uC624\uB298\uC774\uB098 \uADF8 \uB4A4\uB85C \uC815\uD574 \uC8FC\uC138\uC694."),e}function i_(n){let e=t_(n),t=r_(n.next),r=Object.fromEntries(Object.entries(e).filter(([,i])=>i!==""));return{...Object.keys(r).length?{base:r}:{},lead:{state:_d[0],...t?{next:t}:{}}}}var s_=t_,o_=(n,e)=>e_(n,e,!0);function a_(n,e){let t=e_(n,e);t.length&&Se(n,"\uC815\uBCF4 \uC218\uC815","\uC0C1\uB2F4 \uC815\uBCF4 \xB7 "+t.join(", "))}function c_(n,e,t){let r={...n.status==="\uC0C1\uB2F4"?{state:e}:{},...t&&!(n.status==="\uC0C1\uB2F4"&&e==="\uBBF8\uB4F1\uB85D")?{next:t}:{}};Object.keys(r).length?n.lead=r:delete n.lead}function wd(n,e){let t=String(e.note||"").normalize("NFC").trim(),r=n.lead?.next||"",i=n_(n);W(t.length<=2e3,"\uC0C1\uB2F4 \uB0B4\uC6A9\uC740 2,000\uC790\uAE4C\uC9C0 \uC801\uC744 \uC218 \uC788\uC2B5\uB2C8\uB2E4."),W(!e.state||_d.includes(e.state),"\uC9C4\uD589 \uC0C1\uD0DC\uB97C \uD655\uC778\uD558\uC138\uC694.");let s=e.next!==void 0?r_(e.next):t&&r<=Re()?"":r,a=i&&(e.state||i),c=[a!==i?i+" \u2192 "+a:"",e.next!==void 0&&s!==r?s?"\uB2E4\uC74C \uC5F0\uB77D "+l0(s):"\uB2E4\uC74C \uC5F0\uB77D\uC77C \uC9C0\uC6C0":""].filter(Boolean);W(t||c.length,"\uC0C1\uB2F4 \uB0B4\uC6A9\uC744 \uC801\uAC70\uB098 \uB2E4\uC74C \uC5F0\uB77D\uC77C\uC744 \uBC14\uAFD4 \uC8FC\uC138\uC694."),c_(n,a,s),Se(n,"\uC0C1\uB2F4",[t,...c].filter(Boolean).join(" \xB7 "))}function u_(n,e){let t=n_(n);if(!t||t===e)return!1;c_(n,e,n.lead?.next),Se(n,"\uC0C1\uB2F4",t+" \u2192 "+e)}function l_(n){W(_d.includes(n),"\uC9C4\uD589 \uC0C1\uD0DC\uB97C \uACE0\uB974\uC138\uC694.")}var h0=n=>{let e=n&&Fe.get(n);return e?new TextEncoder().encode(JSON.stringify(e)).length:0};async function wi(n,e,t=r=>r){let r=[],i=0;for(let s of n){let a=h0(t(s));r.length&&(r.length===10||i+a>3e6)&&(await e(r),r=[],i=0),r.push(s),i+=a}r.length&&await e(r)}var Id=["\uD734\uC6D0","\uD1F4\uC6D0"],mn=n=>String(n??"").trim().normalize("NFC");function Xa(n){let e=String(n||"").replace(/\D/g,"");return W(!e||e.length>=4,"\uC804\uD654\uBC88\uD638 \uB4B7 4\uC790\uB9AC\uB97C \uD655\uC778\uD558\uC138\uC694."),e.slice(-4)}var f_=n=>(n.normalize("NFKC").match(/\p{Nd}/gu)||[]).length,p_=n=>n.replace(/\p{Nd}/gu,"*");function Za(n){let e=mn(n);return W(e&&e.length<=50,"\uC774\uB984\uC744 50\uC790 \uC774\uB0B4\uB85C \uC785\uB825\uD558\uC138\uC694."),W(f_(e)<4,"\uC774\uB984 \uCE78\uC5D0 \uC804\uD654\uBC88\uD638\uAC00 \uC11E\uC5EC \uC788\uC2B5\uB2C8\uB2E4: "+p_(e)),e}var h_=n=>n.replace(/\s+/g,"").toLowerCase();function ec(n,e,t=new Map){let r=mn(e).replace(/\s+/g," "),i=h_(r);return W(r&&r.length<=60,"\uC218\uAC15\uBC18\uC744 60\uC790 \uC774\uB0B4\uB85C \uC785\uB825\uD558\uC138\uC694."),W(f_(r)<7,"\uC218\uAC15\uBC18 \uCE78\uC5D0 \uC804\uD654\uBC88\uD638\uAC00 \uC11E\uC5EC \uC788\uC2B5\uB2C8\uB2E4: "+p_(r)),t.has(i)||t.set(i,It(n).find(s=>h_(s.classroom)===i)?.classroom||r),t.get(i)}var vd=(n,e,t,r={})=>({id:n,branch:e,name:t,created:Ln(),track:"\uBBF8\uC815",target:"",intake:"",tail:"",classroom:"",status:"\uC0C1\uB2F4",pin:Je(6),attendance:[],grades:[],reports:[],applications:[],events:[],...r});function tc(n,e){let t=Re(),r=vr(n),i=n.past||[];if(n.classroom===e)n.since=n.status==="\uB4F1\uB85D"||n.leave?.date===t?r:t;else{let s=i.find(a=>a.classroom===e&&a.on===t);n.classroom&&r<t&&i.unshift({classroom:n.classroom,since:r,on:t}),n.since=s?s.since:t,n.past=i.filter(a=>a!==s).slice(0,5)}n.status!=="\uB4F1\uB85D"&&delete n.lead,Object.assign(n,{classroom:e,status:"\uB4F1\uB85D"}),delete n.leave}var m_=n=>{for(let e of n)Fe.set(e.id,e);return n};async function g_(n,e,t){try{await t()}catch(r){throw e.length?(await br(n,e.map(i=>i.classroom),e),Error("\uC55E\uC758 "+e.length+"\uBA85\uC740 \uC800\uC7A5\uD588\uACE0 \uB098\uBA38\uC9C0\uB294 \uC800\uC7A5\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. "+r.message)):r}}var Ja=(n,e)=>tt("\uBA85\uBD80|"+ht(n)+":"+e),y_=n=>tt("\uBA85\uBD80|"+n),d0=(n,e,t)=>Promise.all([Ja(n,e),...t?[y_(t)]:[]]),Ya=(n,e)=>pe(n,"plans","roster-"+e);async function __(n,e){let t=Ya(e.branch,"moved"),r=await Promise.all([Ja(e.name,""),Ja(e.name,e.tail||"*"),...e.placement?[y_(e.placement)]:[]]);return()=>n.set(t,{ids:Object.fromEntries(r.map(i=>[i,e.id]))},{merge:!0})}async function w_(n,e,t){let r=Ya(e,"moved"),i=(await n.get(r)).data()?.ids||{},s=Object.entries(i).filter(([,a])=>a!==t);return()=>{s.length<Object.keys(i).length&&n.set(r,{ids:Object.fromEntries(s)})}}var d_=new Map;async function f0(n,e,t){W(Array.isArray(e)&&e.length&&e.length<=500,"\uD55C \uBC88\uC5D0 1\uBA85\uBD80\uD130 500\uBA85\uAE4C\uC9C0 \uB4F1\uB85D\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.");let r=new Map,i=[],s=[...Fe.values()].filter(A=>A.branch===n),a=t&&d_.get(t)||new Map,c=async A=>{for(let[S,P]of e.entries())try{await A(P,S)}catch(C){throw Error((P.row??S+1)+"\uBC88\uC9F8 \uC904: "+C.message)}};await c((A,S)=>{let P=Za(A.name),C=Xa(A.tail),F=ec(n,A.classroom,r),k=A.placement||"",V=(A.row??S)+"|"+ht(P);W(!k||/^[a-f0-9]{64}$/.test(k),"\uBC30\uCE58\uC0C1\uB2F4 \uC5F0\uACB0\uC744 \uD655\uC778\uD558\uC138\uC694."),W(!A.id||Fe.get(A.id)?.branch===n,P+" \uD559\uC0DD\uC758 \uC18C\uC18D\uC744 \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694.");let x=A.info?s_(A.info):null,M=!A.id&&!A.fresh&&(s.find(I=>k&&I.placement===k)||s.find(I=>C&&I.tail===C&&ht(I.name)===ht(P)));i[S]={id:A.id||!A.fresh&&a.get(V)||M?.id||"",name:P,tail:C,classroom:F,placement:k,info:x,line:V}});let u=new Set(i.map(A=>A.id)),l=new Set;await c(async(A,S)=>{let P=i[S],C=F=>ht(F.name)===ht(P.name);W(P.id||A.fresh||!s.some(F=>C(F)&&!u.has(F.id)&&!A.apart?.includes(F.id)),"\uC774\uB984\uC774 \uAC19\uC740 \uD559\uC0DD\uC774 \uC774\uBBF8 \uC788\uC2B5\uB2C8\uB2E4: "+P.name+". \uAC19\uC740 \uD559\uC0DD\uC778\uC9C0 \uC0C8 \uD559\uC0DD\uC778\uC9C0 \uACE8\uB77C \uC8FC\uC138\uC694."),W(P.id||A.fresh||P.tail||P.placement||!i.some(F=>F!==P&&C(F)),"\uC774\uB984\uC774 \uAC19\uC740 \uC904\uC774 \uB610 \uC788\uC2B5\uB2C8\uB2E4: "+P.name+". \uB4B7\uC790\uB9AC\uB97C \uB123\uC5B4 \uAD6C\uBCC4\uD558\uC138\uC694."),P.id||(P.slots=A.fresh?[await tt(["\uBA85\uBD80",t,A.row??S,ht(P.name)].join("|"))]:await d0(P.name,P.tail,P.placement)),!P.id&&!A.fresh&&(P.gone=[...P.slots,...P.tail?[await Ja(P.name,"*")]:[]]),W(!l.has(P.id||P.slots[0]),P.name+" \uD559\uC0DD\uC774 \uBA85\uB2E8\uC5D0 \uB450 \uBC88 \uC788\uC2B5\uB2C8\uB2E4."),l.add(P.id||P.slots[0])});let g={added:0,moved:0,updated:0,same:0,gone:[]},y=[],b=new Set;return t&&d_.set(t,a),await g_(n,y,()=>wi(i,async A=>{let S=new Map,{pairs:P,gone:C}=await Ae(he,async F=>{let k=A.some(v=>!v.id),V=Ya(n,Re()),[x,M]=k?(await Promise.all([F.get(V),F.get(Ya(n,"moved"))])).map(v=>v.data()?.ids||{}):[{},{}],I=await Promise.all(A.map(async v=>{let T=v.id||v.slots.map(R=>x[R]).find(Boolean);return T?(await F.get(pe(n,"students",T))).data():null})),m=A.map((v,T)=>I[T]&&(v.id||ht(I[T].name)===ht(v.name)&&(!v.tail||!I[T].tail||I[T].tail===v.tail))?I[T]:null),d=await Fs(F,m.filter((v,T)=>v?.status==="\uB4F1\uB85D"&&v.classroom!==A[T].classroom)),f=[],w=[],_={};return A.forEach((v,T)=>{if(!m[T]&&(v.id||v.gone?.some(ee=>M[ee]))){w.push(v.name);return}let R=!m[T],D=m[T]||vd("S"+Je(6).toUpperCase(),n,v.name),H=D.status==="\uB4F1\uB85D"?D.classroom:"",$=[];if(R){Se(D,"\uC2E0\uADDC\uB4F1\uB85D","\uBA85\uB2E8\uC73C\uB85C \uB4F1\uB85D");for(let ee of v.slots)_[ee]=D.id}if(v.tail&&D.tail!==v.tail&&(D.tail=v.tail,$.push("\uC804\uD654\uBC88\uD638 \uB4B7\uC790\uB9AC \uB4F1\uB85D")),v.placement&&D.placement!==v.placement&&(D.placement=v.placement,$.push("\uBC30\uCE58\uC0C1\uB2F4 \uBA85\uB2E8 \uC5F0\uACB0")),v.info){let ee=o_(D,v.info);ee.length&&$.push("\uC0C1\uB2F4 \uC815\uBCF4("+ee.join(", ")+")")}let re=H!==v.classroom;if(re){let ee=H||(Id.includes(D.status)?D.status:"");tc(D,v.classroom),Se(D,"\uC218\uAC15\uBC18",(ee?ee+" \u2192 ":"")+v.classroom),b.add(H)}$.length&&!R&&Se(D,"\uC815\uBCF4 \uC218\uC815",$.join(" \xB7 "));let K=R?"added":re?"moved":$.length?"updated":"same";K!=="same"?(F.set(pe(n,"students",D.id),D),S.set(v,K)):S.has(v)||S.set(v,K),f.push([v.line,D])}),Object.keys(_).length&&F.set(V,{ids:{...x,..._}}),d(),{pairs:f,gone:w}});for(let F of S.values())g[F]++;for(let[F,k]of P)a.set(F,k.id);g.gone.push(...C),y.push(...m_(P.map(([,F])=>F)))},A=>A.id)),{...g,today:await br(n,y.map(A=>A.classroom),y,b)}}async function Ed(n,e,t,r){De(n),W(Array.isArray(e)&&e.length&&e.length<=500&&new Set(e).size===e.length,"\uD559\uC0DD\uC744 \uD55C \uBA85 \uC774\uC0C1 \uACE0\uB974\uC138\uC694.");for(let c of e)W(vt(c).branch===n,"\uD55C \uBD84\uC6D0\uC758 \uD559\uC0DD\uB9CC \uD568\uAED8 \uBC14\uAFC0 \uC218 \uC788\uC2B5\uB2C8\uB2E4.");let i=[],s=new Set,a=new Set;return await g_(n,i,()=>wi(e,async c=>{let u=await Ae(he,async l=>{let g=c.map(S=>pe(n,"students",S)),y=(await Promise.all(g.map(S=>l.get(S)))).map(S=>S.data());W(y.every(Boolean),"\uD559\uC0DD \uC18C\uC18D\uC774 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4. \uBA85\uB2E8\uC744 \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694.");let b=y.filter(S=>S.status==="\uB4F1\uB85D"&&t(S)),A=await Fs(l,b);for(let S of b)a.add(S.classroom);return y.forEach((S,P)=>{r(S)!==!1&&(l.set(g[P],S),s.add(S.id))}),A(),y});i.push(...m_(u))})),{rows:i,count:s.size,left:a}}async function Td(n,e,t){await qn(De(n));let r=ec(n,t),{rows:i,count:s,left:a}=await Ed(n,e,c=>c.classroom!==r,c=>{if(c.status==="\uB4F1\uB85D"&&c.classroom===r)return!1;let u=c.status==="\uB4F1\uB85D"?c.classroom:Id.includes(c.status)?c.status:"";tc(c,r),Se(c,"\uC218\uAC15\uBC18",(u?u+" \u2192 ":"")+r)});return{count:s,today:await br(n,[r],i,a)}}async function p0(n,e,t,r){W(Id.includes(t),"\uD734\uC6D0 \uB610\uB294 \uD1F4\uC6D0\uC744 \uACE0\uB974\uC138\uC694.");let i=mn(r).slice(0,200),{count:s}=await Ed(n,e,()=>!0,a=>{if(a.status===t)return!1;a.status=t,delete a.lead,a.leave={state:t,date:Re(),reason:i},Se(a,t,[a.classroom,i].filter(Boolean).join(" \xB7 ")||t)});return{count:s}}async function I_(n){return De(n),(await Ba.roster()).filter(e=>e.branch===n).map(({id:e,name:t,tail:r})=>({id:e,name:t,tail:/^\d{4}$/.test(r||"")?r:""}))}async function bd(n,e){if(n==="roster-directory")return I_(e.branch);let t=De(e.branch);if(await qn(t),n==="roster-save")return f0(t,e.rows,e.request);if(n==="roster-move")return Td(t,e.ids,e.classroom);if(n==="roster-leave")return p0(t,e.ids,e.state,e.reason);if(n==="roster-lead")return l_(e.state),{count:(await Ed(t,e.ids,()=>!1,r=>u_(r,e.state))).count};throw Error("\uC694\uCCAD\uC744 \uD655\uC778\uD558\uC138\uC694.")}function v_(n,e){let t=Za(e.name),r=mn(e.target).slice(0,200),i=e.track,s=[n.name,n.track,n.target||""];W(["\uBBF8\uC815","\uC77C\uBC18","\uD559\uC0AC"].includes(i),"\uC9C0\uC6D0 \uC804\uD615\uC744 \uD655\uC778\uD558\uC138\uC694.");let a=[[s[0],t,"\uC774\uB984"],[s[1],i,"\uC804\uD615"],[s[2],r,"\uD76C\uB9DD \uB300\uD559"]].filter(([c,u])=>c!==u).map(([c,u,l])=>l+" "+(c||"\uC5C6\uC74C")+" \u2192 "+(u||"\uC5C6\uC74C"));a.length&&(Object.assign(n,{name:t,track:i,target:r}),Se(n,"\uC815\uBCF4 \uC218\uC815",a.join(" \xB7 ")))}async function E_(n,e){if(e){let t=(await I_(n.branch)).find(i=>i.id===e);W(t,"\uBC30\uCE58\uC0C1\uB2F4 \uBA85\uB2E8\uC5D0\uC11C \uD559\uC0DD\uC744 \uB2E4\uC2DC \uACE0\uB974\uC138\uC694.");let r=[...Fe.values()].find(i=>i.branch===n.branch&&i.placement===e&&i.id!==n.id);W(!r,"\uC774\uBBF8 "+(r?.name||"\uB2E4\uB978 \uD559\uC0DD")+"("+(r?.id||"")+")\uC5D0\uAC8C \uC5F0\uACB0\uB41C \uBC30\uCE58\uC0C1\uB2F4 \uAE30\uB85D\uC785\uB2C8\uB2E4."),n.placement=e,Se(n,"\uC815\uBCF4 \uC218\uC815","\uBC30\uCE58\uC0C1\uB2F4 \uBA85\uB2E8 \uC5F0\uACB0"+(t.tail?" \xB7 \uB05D "+t.tail:""))}else delete n.placement,Se(n,"\uC815\uBCF4 \uC218\uC815","\uBC30\uCE58\uC0C1\uB2F4 \uC5F0\uACB0 \uD574\uC81C")}var nc=["\uD569\uACA9","\uCD94\uAC00\uD569\uACA9","\uC608\uBE44","\uBD88\uD569\uACA9"],Qt=n=>String(n??"").normalize("NFC").replace(/\s/g,""),Sd=n=>Qt(n).replace(/대학교$/,"\uB300").replace(/여자대$/,"\uC5EC\uB300"),Et=(n,e)=>{if(!n)throw Error(e)};function Rd(n,e){Et(!n||["\uD569\uACA9","\uBD88\uD569\uACA9"].includes(n),"1\uCC28 \uACB0\uACFC\uB97C \uD655\uC778\uD558\uC138\uC694."),Et(!(n==="\uBD88\uD569\uACA9"&&["\uC608\uBE44","\uD569\uACA9","\uCD94\uAC00\uD569\uACA9"].includes(e)),"1\uCC28 \uBD88\uD569\uACA9\uACFC \uCD5C\uC885 \uACB0\uACFC\uAC00 \uCDA9\uB3CC\uD569\uB2C8\uB2E4. \uC6D0\uC11C\xB7\uACB0\uACFC\uC5D0\uC11C \uD655\uC778\uD558\uC138\uC694.")}var Ad=n=>JSON.stringify([n.year,Sd(n.school),Qt(n.department),n.track,Qt(n.campus),Qt(n.field)]);function T_(n,{year:e,branch:t,school:r,stage:i,text:s}){r=r.trim().normalize("NFC"),["\uC774\uD654","\uC774\uD654\uC5EC\uB300"].includes(r)&&(r="\uC774\uD654\uC5EC\uC790\uB300\uD559\uAD50");let a=s.split(/\r?\n/).filter(c=>c.trim());return Et(Number.isInteger(e)&&e>=2e3&&e<=2100&&r&&r.length<=80,"\uD559\uB144\uB3C4\uC640 \uB300\uD559\uC744 \uD655\uC778\uD558\uC138\uC694."),Et(["1\uCC28","\uCD5C\uC885"].includes(i)&&a.length&&a.length<=200,"\uACB0\uACFC\uB97C 1~200\uD589\uC529 \uBD99\uC5EC\uB123\uC5B4 \uC8FC\uC138\uC694."),a.map((c,u)=>{let l=c.split("	").map(k=>k.trim().normalize("NFC")),[g,y,b,A="",S=""]=l,P=u+1+"\uD589 \xB7 ";Et(l.length>=3&&l.length<=5&&g&&y&&y.length<=120&&S.length<=50,P+"\uD559\uC0DD\uBA85, \uBAA8\uC9D1\uB2E8\uC704, \uACB0\uACFC\uB97C \uD0ED\uC73C\uB85C \uAD6C\uBD84\uD558\uC138\uC694."),Et(["","\uBBF8\uD655\uC778","\uC77C\uBC18","\uD559\uC0AC"].includes(A),P+"\uC804\uD615\uC740 \uC77C\uBC18, \uD559\uC0AC \uB610\uB294 \uBBF8\uD655\uC778\uC73C\uB85C \uC785\uB825\uD558\uC138\uC694."),Et((i==="1\uCC28"?["\uD569\uACA9","\uBD88\uD569\uACA9"]:nc).includes(b),P+i+" \uACB0\uACFC\uB97C \uD655\uC778\uD558\uC138\uC694.");let C=n.filter(k=>k.branch===t&&(k.id===g||Qt(k.name)===Qt(g))),F=[];for(let k of C){let V={student:k.id,name:k.name,branch:k.branch,classroom:k.classroom},x=k.applications.filter(M=>M.year===e&&Sd(M.school)===Sd(r)&&Qt(M.department)===Qt(y)&&(!S||Qt(M.campus)===Qt(S)));for(let M of A==="\uC77C\uBC18"||A==="\uD559\uC0AC"?[A]:["\uC77C\uBC18","\uD559\uC0AC"]){let I=x.filter(m=>m.track===M);for(let m of I){if(m.state==="\uCDE8\uC18C")continue;let{campus:d,school:f,field:w,department:_,revision:v,state:T,firstResult:R=""}=m;F.push({...V,year:e,campus:d,school:f,field:w,department:_,revision:v,state:T,firstResult:R,track:M})}!I.length&&!x.length&&F.push({...V,year:e,school:r,campus:S,department:y,track:M,field:"",revision:0})}}return{name:g,department:y,result:b,choices:F,ambiguous:C.length>1,issue:C.length?F.length?"":"\uC804\uD615 \uB610\uB294 \uCDE8\uC18C \uC6D0\uC11C \uD655\uC778":"\uD559\uC0DD \uBBF8\uB4F1\uB85D \xB7 \uBD84\uC6D0 \uD655\uC778"}})}function Pd(n,e,t,r){Et(["1\uCC28","\uCD5C\uC885"].includes(e)&&t.length&&t.length<=200,"\uC785\uB825 \uB2E8\uACC4\uC640 \uAC74\uC218\uB97C \uD655\uC778\uD558\uC138\uC694.");let i=new Map,s=new Set,a=0;for(let c of t){let{student:u,branch:l,year:g,school:y,campus:b,department:A,track:S,field:P,revision:C,result:F}=c,k=n.get(u);Et(k&&k.id===u&&k.branch===l&&k.name===c.name&&k.classroom===c.classroom,"\uD559\uC0DD \uB610\uB294 \uC18C\uC18D\uC774 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uB300\uC870\uD558\uC138\uC694."),Et(Number.isInteger(g)&&g>=2e3&&g<=2100&&y&&A&&["\uC77C\uBC18","\uD559\uC0AC"].includes(S)&&(e==="1\uCC28"?["\uD569\uACA9","\uBD88\uD569\uACA9"]:nc).includes(F),"\uBAA8\uC9D1\uB2E8\uC704\uC640 \uACB0\uACFC\uB97C \uD655\uC778\uD558\uC138\uC694.");let V=u+Ad(c),x=y+" "+A+" "+S;if(Et(!i.has(V)||i.get(V)===F,x+" \xB7 \uAC19\uC740 \uC6D0\uC11C\uC5D0 \uB2E4\uB978 \uACB0\uACFC\uAC00 \uC788\uC2B5\uB2C8\uB2E4."),i.has(V))continue;i.set(V,F);let M=k.applications.filter(d=>Ad(d)===Ad(c)),I=M[0];Et(M.length<=1&&(I?I.revision===C&&I.state!=="\uCDE8\uC18C":C===0),x+" \xB7 \uC6D0\uC11C\uAC00 \uBCC0\uACBD\uB418\uC5C8\uAC70\uB098 \uC911\uBCF5\uB429\uB2C8\uB2E4. \uB2E4\uC2DC \uB300\uC870\uD558\uC138\uC694."),I||(I={year:g,school:y,campus:b,department:A,track:S,field:P,student:u,revision:0,state:"\uC811\uC218 \uC644\uB8CC",band:"\uC9C1\uC811 \uB4F1\uB85D"},k.applications.unshift(I));let m=e==="1\uCC28"?I.firstResult:nc.includes(I.state)?I.state:"";m!==F&&(Et(!m||e==="\uCD5C\uC885"&&m==="\uC608\uBE44",x+" \xB7 \uAE30\uC874 \uACB0\uACFC\uC640 \uB2E4\uB985\uB2C8\uB2E4. \uC6D0\uC11C\xB7\uACB0\uACFC\uC5D0\uC11C \uC815\uC815\uD558\uC138\uC694."),e==="1\uCC28"?(I.firstResult=F,nc.includes(I.state)||(I.state="\uC811\uC218 \uC644\uB8CC")):I.state=F,Rd(I.firstResult,I.state),I.revision++,a++,s.add(u),r(k,"\uC804\uD615 \uACB0\uACFC",g+" "+x+" \xB7 "+e+" "+F))}return{changed:s,saved:a}}var rc=n=>pe(vt(n).branch,"students",n),m0=["\uCD9C\uC11D","\uC9C0\uAC01","\uACB0\uC11D","\uBCF4\uAC15"],g0=["\uD1B5\uBCF4","\uBCD1\uACB0","\uACF5\uACB0","\uAC1C\uC778\uC0AC\uC815","\uC785\uC2DC","\uAE30\uD0C0"],y0=["kind","title","subject","date","attempt","school","year"],A_=(n,e)=>y0.every(t=>String(n[t]??"")===String(e[t]??"")),js=n=>n===""||n==null?null:Number(n);function S_(n){let e=js(n.score),t=js(n.maximum),r=js(n.percentile),i=js(n.population);return W(e!==null&&e>=0&&t>0&&e<=t&&(r===null||r>=0&&r<=100)&&(i===null||Number.isInteger(i)&&i>=1),"\uC810\uC218, \uB9CC\uC810, \uBC31\uBD84\uC704\uC640 \uC751\uC2DC\uC778\uC6D0\uC744 \uD655\uC778\uD558\uC138\uC694."),{score:e,maximum:t,percentile:r,population:i}}function R_(n,e){let t=js(e.attempt)||1,r=mn(e.title);W(n.status==="\uB4F1\uB85D"&&r&&["\uB370\uC77C\uB9AC","\uC8FC\uAC04","\uC6D4\uAC04","\uAE30\uCD9C"].includes(e.kind)&&["\uC5B4\uD718","\uC601\uC5B4","\uC218\uD559"].includes(e.subject)&&/^20\d\d-\d\d-\d\d$/.test(e.date)&&Number.isInteger(t)&&t>0,"\uB4F1\uB85D \uC0C1\uD0DC\uC640 \uC751\uC2DC\uC77C, \uC2DC\uD5D8\uBA85, \uCC28\uC218\uB97C \uD655\uC778\uD558\uC138\uC694.");let{score:i,maximum:s,percentile:a,population:c}=S_(e),u=e.kind==="\uAE30\uCD9C",l=u?mn(e.school):"",g=u?e.year:"";W(!u||l&&/^20\d\d$/.test(g),"\uAE30\uCD9C \uB300\uD559\uACFC \uD559\uB144\uB3C4\uB97C \uD655\uC778\uD558\uC138\uC694.");let y={kind:e.kind,title:r,subject:e.subject,date:e.date,attempt:t,school:l,year:g,score:i,maximum:s,percentile:a,population:c,origin:e.origin||"\uC9C1\uC811 \uC785\uB825",branch:n.branch},b=n.grades.find(A=>A_(A,y));return b?(W(["score","maximum","percentile","population"].every(A=>(b[A]??null)===y[A]),"\uAC19\uC740 \uC2DC\uD5D8\xB7\uCC28\uC218\uC5D0 \uB2E4\uB978 \uC810\uC218\uAC00 \uC774\uBBF8 \uC788\uC2B5\uB2C8\uB2E4. \uC798\uBABB \uC785\uB825\uD55C \uC810\uC218\uB77C\uBA74 \uC131\uC801\uD45C\uC5D0\uC11C [\uACE0\uCE58\uAE30]\uB97C \uB204\uB974\uC138\uC694."),0):(n.grades.unshift(y),Se(n,"\uC131\uC801",e.date+" "+r+" "+i+"/"+s),1)}function _0(n,e){let t=n.grades.findIndex(c=>c.origin!=="\uC790\uB3D9 \uCC44\uC810"&&A_(c,e)),r=n.grades[t],i=r&&r.score+"/"+r.maximum;W(r&&i===e.was,"\uC131\uC801 \uAE30\uB85D\uC774 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4. \uD559\uC0DD\uC744 \uB2E4\uC2DC \uC5F4\uC5B4 \uD655\uC778\uD558\uC138\uC694.");let s=r.date+" "+r.title+" "+(r.attempt||1)+"\uCC28 "+i;if(e.remove){n.grades.splice(t,1),Se(n,"\uC131\uC801 \uC0AD\uC81C",s);return}let a=S_(e);W(["score","maximum","percentile","population"].some(c=>(r[c]??null)!==a[c]),"\uBC14\uB010 \uB0B4\uC6A9\uC774 \uC5C6\uC2B5\uB2C8\uB2E4."),Object.assign(r,a),Se(n,"\uC131\uC801 \uC815\uC815",s+" \u2192 "+a.score+"/"+a.maximum)}function w0(n,e){let t=mn(e.lesson),r=e.state&&e.reason||"";W(n.status==="\uB4F1\uB85D"&&t&&/^20\d\d-\d\d-\d\d$/.test(e.date)&&(!e.state||m0.includes(e.state))&&(!r||e.state==="\uACB0\uC11D"&&g0.includes(r)),"\uC218\uC5C5\uACFC \uCD9C\uACB0\uC744 \uD655\uC778\uD558\uC138\uC694."),W(e.date<=Re()||!e.state||e.state==="\uACB0\uC11D","\uC55E\uB0A0\uC740 \uBBF8\uB9AC \uC5F0\uB77D\uBC1B\uC740 \uACB0\uC11D\uB9CC \uC801\uC744 \uC218 \uC788\uC2B5\uB2C8\uB2E4.");let i=fn(n,n.branch,t,e.date);if(!e.state){if(!i?.state)return;Se(n,"\uCD9C\uACB0",e.date+" "+t+" \uAE30\uB85D \uC9C0\uC6C0("+i.state+")"),i.state="",delete i.auto,delete i.reason,delete i.arrived;return}let s=i||{date:e.date,lesson:t,branch:n.branch};s.state=e.state,delete s.auto,delete s.reason,r&&(s.reason=r),i||n.attendance.unshift(s),Se(n,"\uCD9C\uACB0",e.date+" "+t+" "+e.state+(r?"("+r+")":"")),e.state!=="\uACB0\uC11D"&&Jh(n,n.branch,t,e.date)}async function I0({branch:n,classroom:e,text:t}){De(n);let r=It(n,e);W(r.length,"\uBC18 \uBA85\uB2E8\uC744 \uD655\uC778\uD558\uC138\uC694.");let i=String(t||"").split(/\r?\n/).map(P=>P.trim()).filter(Boolean);W(i.length&&i.length<=200,"\uD55C \uC904\uC5D0 \uD55C \uBA85\uC529, 200\uC904 \uC774\uD558\uB85C \uBD99\uC5EC \uB123\uC73C\uC138\uC694.");let s=new Map,a=[],c=[],u=[];for(let P of i){let C=P.replace(/\D/g,""),F=ht(P.replace(/[0-9+()\-.,\t]/g," "));if(!F||C.length<4){u.push(P.slice(0,20));continue}let k=r.filter(V=>ht(V.name)===F);k.length?k.length>1?c.push(F):s.set(k[0].id,C.slice(-4)):a.push(F)}let l=[];await wi([...s.keys()],async P=>{let C=await Ae(he,async F=>{let V=(await Promise.all(P.map(x=>F.get(pe(n,"students",x))))).map(x=>x.data()).filter(x=>x&&x.classroom===e);for(let x of V){let M=s.get(x.id);x.tail!==M&&(x.tail=M,Se(x,"\uC785\uC2E4 \uD655\uC778","\uC804\uD654\uBC88\uD638 \uB4B7\uC790\uB9AC \uB4F1\uB85D"),F.set(pe(n,"students",x.id),x))}return V});for(let F of C)Fe.set(F.id,F),l.push(F)});let g=await br(n,[e],l),y=It(n),b=(await Bn(n)).enabled?y:y.filter(P=>P.classroom===e),A=Qh(b),S=b.filter((P,C)=>P.classroom===e&&Os(P.tail)&&!A[C].startsWith("n:")).map(P=>P.name);return{saved:l.length,missing:a,ambiguous:c,invalid:u,dup:S,today:g}}async function v0(n){let e=b_.default.parse(n.replace(/^\uFEFF/,""),{skipEmptyLines:"greedy"}),[t,...r]=e.data;W(!e.errors.length&&t?.join(",")==="\uD559\uC0DD\uBC88\uD638,\uD3C9\uAC00\uAD6C\uBD84,\uC751\uC2DC\uC77C,\uC2DC\uD5D8\uBA85,\uACFC\uBAA9,\uCC28\uC218,\uD559\uAD50,\uAE30\uCD9C\uB144\uB3C4,\uC6D0\uC810\uC218,\uB9CC\uC810,\uBC31\uBD84\uC704,\uC751\uC2DC\uC778\uC6D0"&&r.length,"\uACF5\uD1B5 \uC131\uC801\uD45C CSV \uC591\uC2DD\uC744 \uD655\uC778\uD558\uC138\uC694.");let i=[...new Set(r.map(u=>u[0]))];W(i.length<=200,"200\uBA85 \uC774\uD558\uC529 \uB098\uB204\uC5B4 \uC8FC\uC138\uC694.");let s=(u,[,l,g,y,b,A,S,P,C,F,k,V])=>R_(u,{kind:l,date:g,title:y,subject:b,attempt:A,school:S,year:P,score:C,maximum:F,percentile:k,population:V,origin:"\uC131\uC801\uD45C"}),a=new Map(i.map(u=>[u,{...vt(u),grades:[...vt(u).grades],events:[]}]));for(let[u,l]of r.entries())try{s(a.get(l[0]),l)}catch(g){throw Error(u+2+"\uBC88\uC9F8 \uC904: "+g.message)}let c=0;return await wi(i,async u=>{let l=0;await Ae(he,async g=>{let y=await Promise.all(u.map(S=>g.get(rc(S)))),b=new Map(y.map(S=>[S.id,S.data()])),A=0;for(let S of r)b.has(S[0])&&(A+=s(b.get(S[0]),S));if(A)for(let S of y)g.set(S.ref,b.get(S.id));l=Math.max(l,A)}),c+=l}),{saved:c,total:r.length}}async function E0({stage:n,items:e}){W(Array.isArray(e)&&e.length&&e.length<=200,"\uACB0\uACFC\uB97C 1~200\uD589\uC529 \uC120\uD0DD\uD574 \uC8FC\uC138\uC694.");let t=[...new Set(e.map(s=>s.student))],r=s=>e.filter(a=>s.includes(a.student));Pd(new Map(t.map(s=>[s,{...vt(s),applications:structuredClone(vt(s).applications)}])),n,e,()=>{});let i=0;return await wi(t,async s=>{let a=null,c=await Ae(he,async u=>{let l=await Promise.all(s.map(A=>u.get(rc(A)))),g=new Map(l.map(A=>[A.id,A.data()]));if(a?.updates.every(A=>Yh(g.get(A.id),A)))return a;let{changed:y,saved:b}=Pd(g,n,r(s),Se);for(let A of l)y.has(A.id)&&u.set(A.ref,g.get(A.id));return a={updates:[...y].map(A=>g.get(A)),saved:b}});for(let u of c.updates)Fe.set(u.id,u);i+=c.saved}),{saved:i}}async function P_(n,e){if(n==="outcome-preview")return De(e.branch),T_([...Fe.values()],e);if(n==="outcome-save")return E0(e);if(n==="students")return[...Fe.values()].sort((s,a)=>s.name.localeCompare(a.name,"ko"));if(n==="student"&&!e.action){let s=(await wt(rc(e.id))).data();return W(s,"\uD559\uC0DD \uC18C\uC18D\uC744 \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694."),Fe.set(e.id,s),s}if(n==="import")return v0(e.csv);if(n==="tails")return I0(e);if(n.startsWith("roster-"))return bd(n,e);if(n==="intake"){let s=De(e.branch),a="S"+(await tt(e.request)).slice(0,12).toUpperCase(),c=Za(e.name),u=pe(s,"students",a),l=vd(a,s,c,{track:e.track,target:e.target,intake:e.note,tail:Xa(e.tail),...i_(e)});Se(l,"\uC2E0\uADDC\uC0C1\uB2F4",e.note||"\uC811\uC218");let g=await Ae(he,async y=>{let b=await y.get(u);return b.exists()?b.data():(y.set(u,l),l)});return Fe.set(a,g),{id:a}}let t=rc(e.student);if(e.action==="enroll")return Td(vt(e.student).branch,[e.student],e.classroom);if(e.action==="leave")return bd("roster-leave",{branch:vt(e.student).branch,ids:[e.student],state:e.state,reason:e.reason});["profile","tail","transfer"].includes(e.action)&&await qn(vt(e.student).branch);let r=null,i=await Ae(he,async s=>{let a=(await s.get(t)).data();if(r){let l=a?.branch===r.branch?a:(await s.get(pe(r.branch,"students",r.id))).data();if(l&&Yh(l,r))return l}W(a,"\uD559\uC0DD \uC18C\uC18D\uC774 \uBC14\uB00C\uC5C8\uC2B5\uB2C8\uB2E4.");let c=a.branch,u=()=>{};if(n==="grade")R_(a,e);else if(n==="regrade")_0(a,e);else if(n==="application"){let l={...e,year:Number(e.year)},g=a.applications.find(y=>["school","campus","department","track","field","year"].every(b=>y[b]===l[b]));W((g?.revision||0)===l.revision,"\uB2E4\uB978 PC\uC5D0\uC11C \uC6D0\uC11C \uC815\uBCF4\uB97C \uBCC0\uACBD\uD588\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uD655\uC778\uD558\uC138\uC694."),l.firstResult&&["\uC0C1\uB2F4 \uCD94\uCC9C","\uC9C0\uC6D0 \uD655\uC815"].includes(l.state)&&(l.state="\uC811\uC218 \uC644\uB8CC"),Rd(l.firstResult??g?.firstResult,l.state),delete l.report,delete l.from,Object.assign(l,{revision:l.revision+1,band:g?.band||(e.from==="placement"?"\uBC30\uCE58\uC0C1\uB2F4":"\uC9C1\uC811 \uB4F1\uB85D")}),g?Object.assign(g,l):a.applications.unshift(l),Se(a,"\uC9C0\uC6D0",l.school+" "+l.department+(l.firstResult?" \xB7 1\uCC28 "+l.firstResult:"")+" \xB7 "+l.state)}else if(e.action==="attendance")w0(a,e);else if(e.action==="profile")v_(a,e);else if(e.action==="link")await E_(a,e.placement);else if(e.action==="consult")W(e.talk||e.info,"\uBC14\uB010 \uB0B4\uC6A9\uC774 \uC5C6\uC2B5\uB2C8\uB2E4."),e.talk&&wd(a,e.talk),e.info&&a_(a,e.info);else if(e.action==="tail")a.tail=Xa(e.tail),Se(a,"\uC785\uC2E4 \uD655\uC778",a.tail?"\uC804\uD654\uBC88\uD638 \uB4B7\uC790\uB9AC \uB4F1\uB85D":"\uC804\uD654\uBC88\uD638 \uB4B7\uC790\uB9AC \uC0AD\uC81C");else if(e.action==="note")wd(a,{note:e.note});else if(e.action==="transfer"){W(_e.branch==="\uBCF8\uBD80"&&De(e.branch)!==c,"\uBCF8\uBD80\uC5D0\uC11C \uB2E4\uB978 \uBD84\uC6D0\uC73C\uB85C \uC774\uAD00\uD574 \uC8FC\uC138\uC694.");let l=pe(e.branch,"students",a.id),g=mn(e.classroom)?ec(e.branch,e.classroom):"";W(!(await s.get(l)).exists(),"\uC774\uAD00\uD560 \uD559\uC0DD\uBC88\uD638\uB97C \uD655\uC778\uD558\uC138\uC694.");let y=a.status==="\uB4F1\uB85D"?await Fs(s,[a]):()=>{},b=await __(s,a),A=await w_(s,e.branch,a.id);Se(a,"\uBD84\uC6D0 \uC774\uAD00",e.branch+" \xB7 "+e.note),a.placement&&(delete a.placement,Se(a,"\uC815\uBCF4 \uC218\uC815","\uBC30\uCE58\uC0C1\uB2F4 \uC5F0\uACB0 \uD574\uC81C(\uBD84\uC6D0 \uC774\uAD00)")),a.branch=e.branch,a.pin=Je(6),a.classroom="",delete a.past,delete a.since,g?tc(a,g):(a.status="\uC0C1\uB2F4",delete a.leave),Se(a,"\uC218\uAC15\uBC18",g||"\uBBF8\uBC30\uC815"),u=()=>{s.delete(t),y(),b(),A()}}else throw Error("\uC694\uCCAD\uC744 \uD655\uC778\uD558\uC138\uC694.");return s.set(pe(a.branch,"students",a.id),a),u(),r=structuredClone(a)});if(Fe.set(i.id,i),["profile","tail","transfer"].includes(e.action)&&i.status==="\uB4F1\uB85D")return{today:await br(i.branch,[i.classroom],[i])}}var ic=new Map;async function kd(n){let e=await fetch("https://jjsjb88-alt.github.io/transfer-rates-dashboard/"+n);if(!e.ok)throw Error("\uACBD\uC7C1\uB960 \uC790\uB8CC \uC694\uCCAD \uC2E4\uD328");return e.text()}async function T0(n){if(n==="data.js"){let i=await kd("data.js?v=20261217-pools");return JSON.parse(i.slice(i.indexOf("=")+1).trim().replace(/;$/,""))}let t=[...(await kd("")).matchAll(/<script src="(data-2027[\w-]*\.js(?:\?[\w=-]+)?)"/g)].map(i=>i[1]);if(t[0]?.split("?")[0]!==n)throw Error("\uBAA8\uC9D1\uD45C \uD655\uC778 \uD544\uC694");let r={schools:{},records:[]};for(let i of await Promise.all(t.map(kd))){let s=i.indexOf('{"schools":'),{schools:a,records:c}=JSON.parse(i.slice(s,i.indexOf("};",s)+1));if(!c.length||c.some(u=>!a[u.school]))throw Error("\uBAA8\uC9D1\uB2E8\uC704 \uBD88\uC77C\uCE58");r.records=r.records.filter(u=>!a[u.school]).concat(c),Object.assign(r.schools,a)}return r}async function b0({year:n,q:e,track:t,directory:r}){let i=n==="2027"?"data-2027.js":"data.js";ic.has(i)||ic.set(i,T0(i).catch(()=>{throw ic.delete(i),Error("\uACBD\uC7C1\uB960 \uC790\uB8CC\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.")}));let s=await ic.get(i);if(n==="2027"&&!e&&r){let u=[...new Set(s.records.filter(l=>l.track===(t==="\uC77C\uBC18"?"general":"bachelor")).map(l=>l.school))];return{schools:u,totals:Object.fromEntries(u.map(l=>[l,s.schools[l]?.totals]))}}let a=e.replaceAll("\uB300\uD559\uAD50","\uB300").replaceAll("\uC2DD\uC601","\uC2DD\uD488\uC601\uC591").trim().split(/\s+/),c=[];for(let u of s.records){if(u.track!==(t==="\uC77C\uBC18"?"general":"bachelor"))continue;let l=admissionLabels.describe(u.school,u.major,n,t),g=[u.school,u.major,u.division,u.field,l.name,...l.tags].join(" ");if(!a.every(x=>g.includes(x)))continue;let y=n==="2027",b=y?s.schools[u.school]:null,A=y?[u.seats,u.apps,u.rate]:u["y"+n.slice(2)];if(!A)continue;let[S,P,C]=A,F=n==="2026"?s.notices?.[u.notice]:null,k="y"+n.slice(2),V=y?u.seatText||u.kind&&u.kind+" "+S+"\uBA85":u[k+"Text"]||(u.pool?.[k]?"\uACF5\uB3D9 \uCD94\uC815 \xB7 "+S+"\uBA85":u.check?.includes(k)?"\uC120\uBC1C \uBC29\uC2DD \uBBF8\uD655\uC778":"");c.push({school:u.school,major:u.major,seats:S,seatText:V,apps:P,rate:C,asof:b?.asOf||"",guide:b?.guide||F?.source||"",note:y?u.note||b?.note:F?.text})}return{year:n,track:t,total:c.length,rows:c.slice(0,100)}}async function A0(n){let e=["\uC785\uC2DC\uC815\uBCF4","\uAE30\uCD9C\uBD84\uC11D","\uBB38\uC81C\xB7\uD574\uC124","\uC218\uC5C5\uC790\uB8CC","\uBAA8\uC758\uACE0\uC0AC","\uBC30\uCE58\uC0C1\uB2F4","\uBD84\uC6D0\uC6B4\uC601"],t=lt(he,"academyLibrary");if(n.title){W(!n.bytes&&/^https:\/\//i.test(n.url),"\uD30C\uC77C\uC740 \uC0AC\uB0B4 \uB4DC\uB77C\uC774\uBE0C\uC5D0 \uC62C\uB9AC\uACE0 https \uB9C1\uD06C\uB97C \uB4F1\uB85D\uD558\uC138\uC694.");let r=un(t,await tt(n.url));return Ae(he,async i=>(await i.get(r)).exists()?{saved:!1}:(i.set(r,{title:n.title,year:n.year,category:n.category,url:n.url,branch:_e.branch}),{saved:!0}))}return{groups:e,tools:[],rows:(await Nt(t)).docs.map(r=>r.data()).filter(r=>/^https:\/\//.test(r.url))}}async function S0(n,e,t){let[r,i]=n.replace(/^\/api\//,"").split("?"),s=e??Object.fromEntries(new URLSearchParams(i));if(r==="session")return hy();if(r==="login")return ly(s);if(r==="logout")return Ms();if(r==="join"||r.startsWith("student/"))return Qy(r,e,t);if(W(_e,"\uBA3C\uC800 \uB85C\uADF8\uC778\uD558\uC138\uC694."),r==="kiosk-config")return s.enabled===void 0?Ty(s.branch):by(s.branch,s.enabled);if(r==="kiosk-pair")return Sy(s.branch,{renew:s.renew===!0});if(r==="diary"){let a=await fetch("./diary.enc",{cache:"no-cache"});if(!a.ok)throw Error("\uC77C\uC815 \uC790\uB8CC\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.");return Gc(await a.text(),_e.dailyKey)}return r==="daily-settings"?{key:_e.dailyKey}:r==="class/close"?(await fd("close",s),My(s.branch,s.classroom,s.date)):r==="class/absent"?Fy(s):r==="class/sweep"?Ly(s.branch):r==="class/auto"?Wy(s):r==="class/settle"?xy(s.branch):r==="class/day"?{day:await sd(s.branch)}:r.startsWith("class/")?fd(r.slice(6),s):r==="materials"?s.tools?{tools:[]}:A0(s):r==="admissions"?b0(s):P_(r,s)}window.Academy={api:S0,qr:zy,diary:Ba,calm:ay,kiosk:{watch:Py,rotate:ky,claim:Ry,every:nd,pairMs:rd},generator:n=>dy(n||new URLSearchParams({branch:_e.branch==="\uBCF8\uBD80"?Fn[0]:_e.branch}))};window.addEventListener("pageshow",n=>{n.persisted&&location.reload()});})();
