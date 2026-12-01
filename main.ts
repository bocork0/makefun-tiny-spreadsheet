import{mkdirSync as M,readdirSync as R,readFileSync as F,writeFileSync as W}from'node:fs'
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,E=x=>({e:x}),e=v=>v?.e
function N(v){if(K(v)==0)return v;if(v==null)return 0;if(e(v))return v;if(v===!0||v===!1)return v?1:0;let m=/^ *([+-]?(?:\d+\.?\d*|\.\d+)) *(%?) *$/.exec(v);return m?Number(m[1])*(m[2]?0.01:1):E('#VALUE!')}
function T(v){if(K(v)==1)return v;if(v==null)return'';if(e(v))return v;if(v===!0||v===!1)return v?'TRUE':'FALSE';return String(+v.toPrecision(15))}
function B(v){if(v===!0||v===!1)return v;if(e(v))return v;if(v==null)return!1;if(K(v)==0)return v!=0;v=v.toUpperCase();return v=='TRUE'?!0:v=='FALSE'?!1:E('#VALUE!')}
const K=v=>typeof v=='number'?0:typeof v=='string'?1:2
function C(a,b){if(a==null&&b==null)return 0;if(a==null)a=K(b)==0?0:K(b)==1?'':!1;else if(b==null)b=K(a)==0?0:K(a)==1?'':!1;let x=K(a),y=K(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
const U=v=>e(v)?v:v|0
const Y=/ *(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g
const k=v=>[v.charCodeAt(0)-64,+v.slice(1)]
function r(c){let g=c.replaceAll('$','').split(':'),h=k(g[0]);if(!g[1])return[1,h[0],h[1]];let i=k(g[1]);return[2,Math.min(h[0],i[0]),Math.min(h[1],i[1]),Math.max(h[0],i[0]),Math.max(h[1],i[1])]}
function Q(s){let o=[];s.replace(Y,(m,a,b,c,d,f)=>o.push(a?[0,+a]:b?[0,b.slice(1,-1).replaceAll('""','"')]:c?r(c):d?[3,d.toUpperCase()]:[4,f]));return o}
let S,J
const q=v=>S[J]&&S[J][0]==4&&S[J][1]==v
function pr(){let t=S[J++];if(t[0]<3)return t;if(t[0]==3){if(q('(')){J++;let a=[];while(!q(')')){a.push(D());if(q(','))J++;else break}J++;return[4,t[1],a]}return[0,t[1]=='TRUE']}let x=D();J++;return x}
function sg(){return q('-')?(J++,[5,sg()]):q('+')?(J++,sg()):pr()}
function pc(){let x=sg();for(;q('%');){J++;x=[6,x]}return x}
const b=(n,o)=>()=>{let l=n();for(;S[J]&&S[J][0]==4&&o.includes(S[J][1]);)l=[7,S[J++][1],l,n()];return l}
const pw=b(pc,'^'),mu=b(pw,'*/'),ad=b(mu,'+-'),cc=b(ad,'&'),D=b(cc,'= <> < > <= >=')
const P=s=>{S=Q(s);J=0;return D()}
function cf(s){if(s[0]=="'")return s.slice(1);if(s=='TRUE')return!0;if(s=='FALSE')return!1;if(/^-?\d+(\.\d+)?$/.test(s))return+s;return s}
function Z(v){if(e(v))return v.e;if(v===!0||v===!1)return v?'TRUE':'FALSE';if(K(v)==1)return JSON.stringify(v);if(v==null)return'0';return String(v||0)}
function H(s){
let A=new Map(),L=[]
for(let l of s.split('\n')){if(!l)continue;let t=l.indexOf('\t'),p=l.slice(0,t),y=l.slice(t+1),g=+p.slice(1)*32+p.charCodeAt(0)-64;if(y[0]=='='){A.set(g,{a:P(y.slice(1)),z:!1});L.push([g,p])}else A.set(g,{a:null,v:cf(y),z:!1})}
const rt=n=>n[0]==1?[n[1],n[2],n[1],n[2]]:n[0]==2?[n[1],n[2],n[3],n[4]]:null
function dp(n,z){if(n[0]==1){let k=n[2]*32+n[1],x=A.get(k);if(x&&x.a)z.add(k)}else if(n[0]==2){for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++){let k=r*32+c,x=A.get(k);if(x&&x.a)z.add(k)}}else if(n[0]==4){for(let a of n[2])dp(a,z)}else if(n[0]==5||n[0]==6)dp(n[1],z);else if(n[0]==7){dp(n[2],z);dp(n[3],z)}}
for(let x of A.values())if(x.a){let z=new Set;dp(x.a,z);x.g=z}
for(let[g,x]of A)if(x.a){let z=new Set(x.g);for(let j of z)for(let w of A.get(j).g)z.add(w);if(z.has(g))x.z=!0}
function cv(k){let x=A.get(k);if(!x)return null;if(x.z)return E('#CIRC!');if(x.v===void 0){let v=ev(x.a);x.v=v==null?0:v}return x.v}
function cr(q){let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(r*32+c));return o}
function lk(v,l,t){if(v==null)return-1;let f=-1;for(let k of l.keys()){let x=l[k];if(x==null||e(x)||K(x)!=K(v))continue;let o=C(x,v);if(!t){if(!o)return k}else if(t*o<=0)f=k;else break}return f}
function nm(a){let o=[];for(let n of a){let q=rt(n);if(q){for(let v of cr(q)){if(e(v))return v;if(K(v)==0)o.push(v)}}else{let v=N(ev(n));if(e(v))return v;o.push(v)}}return o}
function ag(a,m){let x=nm(a);if(e(x))return x;if(m<2){let s=0;for(let v of x)s+=v;return m?x.length?s/x.length:E('#DIV/0!'):s}if(!x.length)return 0;let w=x[0];for(let v of x)if(m==2?v<w:v>w)w=v;return w}
function sd(a,l){let t=T(ev(a[0]));if(e(t))return t;let n=a[1]?U(N(ev(a[1]))):1;if(e(n))return n;return l?t.slice(0,n):n==0?'':t.slice(-n)}
function pt(a,k){let n=N(ev(a[0]));if(e(n))return n;let d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const G={__proto__:null,
SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
COUNT:a=>{let n=0;for(let x of a){let q=rt(x);if(q){for(let v of cr(q))if(K(v)==0)n++}else{let v=ev(x);if(K(v)==0)n++;else if(v===!0||v===!1||K(v)==1&&!e(N(v)))n++}}return n},
IF:a=>{let c=B(ev(a[0]));if(e(c))return c;return c?ev(a[1]):a[2]?ev(a[2]):!1},
VLOOKUP:a=>{let v=ev(a[0]);if(e(v))return v;let q=rt(a[1]);if(!q)return E('#VALUE!');let n=U(N(ev(a[2])));if(e(n))return n;let p=a[3]?B(ev(a[3])):!0;if(e(p))return p;if(n<1)return E('#VALUE!');if(n>q[2]-q[0]+1)return E('#REF!');let k=lk(v,cr([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?E('#N/A'):cv((q[1]+k)*32+q[0]+n-1)},
INDEX:a=>{let q=rt(a[0]);if(!q)return E('#VALUE!');let r=U(N(ev(a[1])));if(e(r))return r;let c=1;if(a[2]){c=U(N(ev(a[2])));if(e(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return E('#VALUE!');if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E('#REF!');return cv((q[1]+r-1)*32+q[0]+c-1)},
MATCH:a=>{let v=ev(a[0]);if(e(v))return v;let q=rt(a[1]);if(!q)return E('#VALUE!');let t=1;if(a[2]){t=U(N(ev(a[2])));if(e(t))return t;t=Math.sign(t)}let k=lk(v,cr(q),t);return k<0?E('#N/A'):k+1},
CONCAT:a=>{let s='';for(let x of a){let q=rt(x),v=q?cr(q):[ev(x)];for(let w of v){let t=T(w);if(e(t))return t;s+=t}}return s},
LEFT:a=>sd(a,!0),RIGHT:a=>sd(a,!1),
LEN:a=>{let t=T(ev(a[0]));return e(t)?t:t.length},
DATE:a=>{let p=[];for(let x of a){let n=U(N(ev(x)));if(e(n))return n;p.push(n)}if(p[0]<1900||p[0]>9999)return E('#NUM!');return Date.UTC(p[0],p[1]-1,p[2])/864e5+25569},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)}
function ev(n){let k=n[0];if(k==0)return n[1];if(k==1)return cv(n[2]*32+n[1]);if(k==2)return E('#VALUE!');if(k==4){let f=G[n[1]];return f?f(n[2]):E('#NAME?')}if(k==5||k==6){let x=N(ev(n[1]));return e(x)?x:k==5?x==0?0:-x:x/100}return bn(n[1],n[2],n[3])}
function bn(o,l,r){let a=ev(l),b=ev(r);if(o=='&'){let s=T(a);if(e(s))return s;let t=T(b);if(e(t))return t;return s+t}if(o[0]=='='||o[0]=='<'||o[0]=='>'){if(e(a))return a;if(e(b))return b;let c=C(a,b);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}let x=N(a);if(e(x))return x;let y=N(b);if(e(y))return y;if(o=='/')return y==0?E('#DIV/0!'):x/y;if(o=='^'){if(x==0&&y==0)return E('#NUM!');if(x==0&&y<0)return E('#DIV/0!');let p=x**y;return p!=p?E('#NUM!'):p}return o=='+'?x+y:o=='-'?x-y:x*y}
return L.map(([k,p])=>[p,Z(cv(k))])}
for(let d of R(I).sort()){let s=F(I+'/'+d+'/workbook.txt','utf8'),o=H(s);M(O+'/'+d,{recursive:!0});W(O+'/'+d+'/values.txt',o.map(x=>x[0]+'\t'+x[1]+'\n').join(''))}
