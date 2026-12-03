import{readdirSync as Rd,readFileSync as Rf,writeFileSync as Wr,mkdirSync as Mk}from'node:fs';
let E=c=>{throw c},A=Array.isArray,Js=JSON.stringify,{trunc:Tr,sign:Sg,floor:Fl,min:Mn,max:Mx,pow:Pw}=Math,D,S,L,s,p,Rx,W,
V=v=>A(v)&&!v[0]?v[5]?E(1):H(v[1],v[2]):v,
Z=v=>{v=V(typeof v=='function'?v():v);if(A(v))throw v[0];return v},
N=v=>{v=Z(v);let t=typeof v;return v==null?0:t=='boolean'?+v:t=='number'?v:/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)? ?%?$/i.test(v=v.trim())?parseFloat(v)/100**v.includes('%'):E(1)},
T=v=>{v=Z(v);let t=typeof v;return v==null?'':t=='boolean'?(''+v).toUpperCase():t=='number'?v?''+(+v.toPrecision(15)):'0':v},
B=v=>{v=Z(v);let t=typeof v;return t=='boolean'?v:t=='number'?!!v:v==null?false:(v=v.toLowerCase())=='true'?true:v=='false'?false:E(1)},
R=v=>'nsb'.indexOf((typeof v)[0]),Df=[0,'',false],
P=(a,b)=>{a=a??Df[R(b)];b=b??Df[R(a)];if(typeof a=='string')a=a.toLowerCase();if(typeof b=='string')b=b.toLowerCase();return R(a)-R(b)||(a>b)-(a<b)},
G=q=>q in D?D[q]:q in S?D[q]=(()=>{try{return V(eval(S[q]))}catch(e){return[e]}})():null,
H=(c,r)=>G(String.fromCharCode(64+c)+r),
Dd=n=>{let a=[];for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)a.push(H(c,r));return a},
Lk=(v,a,t)=>{let k=-1;for(let i=0;i<a.length;i++){let u=a[i];if(u==null||A(u)||typeof u!=typeof v)continue;let c=P(u,v);if(!t){if(!c)return i}else if(c*t>0)break;else k=i}return k},
J=v=>Tr(N(v)),
FL='SUM,AVERAGE,MIN,MAX,COUNT,IF,VLOOKUP,INDEX,MATCH,CONCAT,LEFT,RIGHT,LEN,DATE,YEAR,MONTH,DAY'.split(','),
Y=()=>{let c=s[p];if(c=='('){p++;let e=Q(1);p++;return e}
let m=s.slice(p).match(/^"((?:[^"]|"")*)"|(\d+(\.\d+)?)|\$?([A-Za-z]+)(\$?)(\d*)/);p+=m[0].length;
if(m[1]!=null)return[Js(m[1].replace(/""/g,'"')),0];if(m[2])return[m[2],0];
let nm=m[4],dg=m[6];
if(s[p]=='('&&!dg&&!m[5]){p++;let a=[];if(s[p]!=')')for(;;){let e=Q(1);a.push(e[1]?e[0]:'()=>'+e[0]);if(s[p]!=',')break;p++}p++;let id=FL.indexOf(nm.toUpperCase());return[id<0?'E(6)':`F(${id}${a.length?','+a.join(','):''})`,0]}
let rf=()=>nm.length<2&&nm>='A'&&nm<='Z'&&dg&&dg[0]!='0'&&dg.length<4?[nm.charCodeAt(0)-64,+dg]:0,r1=rf();
if(!r1)return[!dg&&/^(true|false)$/i.test(nm)?nm.toLowerCase():'E(6)',0];
if(s[p]==':'){p++;m=s.slice(p).match(/^\$?([A-Za-z]+)(\$?)(\d*)/);p+=m[0].length;nm=m[1];dg=m[3];let r2=rf();if(!r2)return['E(6)',0];let q=[Mn(r1[0],r2[0]),Mn(r1[1],r2[1]),Mx(r1[0],r2[0]),Mx(r1[1],r2[1])];Rx.push(q);return[`[0,${q},1]`,1]}
Rx.push([r1[0],r1[1],r1[0],r1[1]]);return[`[0,${r1},${r1},0]`,1]},
U=()=>{let c=s[p];if(c=='-'||c=='+'){p++;return[`O('${c}',()=>${U()[0]})`,0]}let l=Y();while(s[p]=='%'){p++;l=[`O('%',()=>${l[0]})`,0]}return l},
Q=m=>{let l=U();for(;;){let o=s.substr(p,2);if(o[1]!='='&&o!='<>')o=o[0]||')';let i='=<>&+-*/^'.indexOf(o[0]),t=+'111233445'[i];if(i<0||t<m)return l;p+=o.length;let r=Q(t+1);l=[`O('${o}',()=>${l[0]},()=>${r[0]})`,0]}},
O=(o,l,r)=>{if(r===undefined)return o=='+'?V(l()):o=='%'?N(l)/100:-N(l);
if(o=='&')return T(l)+T(r);
if('=<>'.includes(o[0])){let c=P(Z(l),Z(r));return o=='='?!c:o=='<>'?!!c:o=='<'?c<0:o=='>'?c>0:o=='<='?c<1:c>-1}
let a=N(l),b=N(r);if(o=='/'&&!b)E(2);if(o=='^'&&!a&&b<=0)E(b?2:3);
let z=o=='+'?a+b:o=='-'?a-b:o=='*'?a*b:o=='/'?a/b:a**b;return isFinite(z)?z:E(3)},
F=(id,...a)=>{
if(id<5||id==9){let v=[],t='';for(let g of a){
if(A(g))for(let u of Dd(g))id==9?t+=T(u):typeof u=='number'?v.push(u):id<4&&A(u)&&E(u[0]);
else if(id==4){try{let u=g();if(u!=null)v.push(N(u))}catch{}}
else if(id==9)t+=T(g);else v.push(N(g))}
if(id==9)return t;if(id==4)return v.length;let z=v.reduce((q,w)=>q+w,0);
return id==0?isFinite(z)?z:E(3):id==1?v.length?isFinite(z/v.length)?z/v.length:E(3):E(2):id==2?v.length?Mn(...v):0:v.length?Mx(...v):0}
if(a.length<'232201113111'[id-5]||a.length>'343302213111'[id-5])E(1);
if(id==5)return B(a[0])?V(typeof a[1]=='function'?a[1]():a[1]):a.length>2?V(typeof a[2]=='function'?a[2]():a[2]):false;
if(id>9&&id<13){let x=T(a[0]);if(id==12)return x.length;let m=a.length>1?J(a[1]):1;if(m<0)E(1);return id==10?x.slice(0,m):m?x.slice(-m):''}
if(id==13){let y=J(a[0]),m=J(a[1]),d=J(a[2]);if(y<1900||y>9999)E(3);let z=Date.UTC(y,m-1,d)/864e5+25569;return z>=61&&z<=2958465?z:E(3)}
if(id>13){let x=Fl(N(a[0]));if(x<61||x>2958465)E(3);let d=new Date((x-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][id-14]}
let t=id==7?a[0]:a[1],v;if(id!=7){v=Z(a[0]);if(v==null)E(4)}if(!A(t))E(1);
if(id==7){let r=J(a[1]),c=1;if(a.length>2)c=J(a[2]);else if(t[2]==t[4]&&t[3]>t[1]){c=r;r=1}if(r<1||c<1)E(1);if(r>t[4]-t[2]+1||c>t[3]-t[1]+1)E(5);return H(t[1]+c-1,t[2]+r-1)}
if(id==6){let c=J(a[2]),ap=a.length>3?B(a[3]):true;if(c<1)E(1);if(c>t[3]-t[1]+1)E(5);let k=Lk(v,Dd([0,t[1],t[2],t[1],t[4]]),ap?1:0);return k<0?E(4):H(t[1]+c-1,t[2]+k)}
let ty=a.length>2?J(a[2]):1;if(t[3]>t[1]&&t[4]>t[2])E(4);let k=Lk(v,Dd(t),Sg(ty));return k<0?E(4):k+1},
Nb=x=>{let a=[];for(let q of W[x])for(let g of L){let c=g.charCodeAt(0)-64,r=+g.slice(1);if(c>=q[0]&&c<=q[2]&&r>=q[1]&&r<=q[3])a.push(g)}return a},
In=process.env.MAKEFUN_INPUT_DIR||'/input',Ou=process.env.MAKEFUN_OUTPUT_DIR||'/output',
Cd=['#VALUE!','#DIV/0!','#NUM!','#N/A','#REF!','#NAME?','#CIRC!'];
for(let id of Rd(In).sort()){D={};S={};L=[];W={};
for(let[,q,t]of Rf(In+'/'+id+'/workbook.txt','utf8').matchAll(/^(\w+)\t(.*)/gm)){
if(t[0]=='='){L.push(q);s=t.slice(1).replace(/"([^"]|"")*"| /g,m=>m==' '?'':m);p=0;Rx=[];S[q]=Q(1)[0];W[q]=Rx}
else D[q]=t=='TRUE'?true:t=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(t)?+t:t[0]=="'"?t.slice(1):t}
for(let f of L){let st=Nb(f),seen={};while(st.length){let x=st.pop();if(x==f){D[f]=[7];break}if(!seen[x]){seen[x]=1;st.push(...Nb(x))}}}
Mk(Ou+'/'+id,{recursive:true});
Wr(Ou+'/'+id+'/values.txt',L.map(f=>{let v=G(f);return f+'\t'+(A(v)?Cd[v[0]-1]:v==null?0:typeof v=='boolean'?(''+v).toUpperCase():typeof v=='string'?Js(v):v)+'\n'}).join(''))}
