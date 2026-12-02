import fs from'node:fs';
const D=process.env.MAKEFUN_INPUT_DIR||'/input',U=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const E=c=>({e:c}),Y=E('#VALUE!'),Q=E('#N/A'),J=E('#NUM!'),K=E('#REF!'),O=E('#DIV/0!'),X=E('#CIRC!'),Z=E('#NAME?');
const er=v=>v&&v.e!==undefined,fin=x=>isFinite(x)?x:J,W=v=>er(v)?v:Math.trunc(v);
const nn=v=>typeof v=='number',ss=v=>typeof v=='string',bb=v=>typeof v=='boolean';
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/yg;
const xy=s=>[s.charCodeAt(0)-64,+s.slice(1)],lv=o=>o==='&'?2:o==='^'?5:'+-'.includes(o)?3:'*/'.includes(o)?4:o&&'<=>'.includes(o[0])?1:0;
function P(s){const t=[...s.matchAll(TR)];let i=0;const at=v=>t[i]&&t[i][5]===v;
const ex=p=>{let a;if(at('-')||at('+'))a=['u',t[i++][5],ex(6)];else a=pm();for(;;){while(at('%')){i++;a=['p',a]}const o=t[i]&&t[i][5],l=lv(o);if(!l||l<p)break;i++;a=['b',o,a,ex(l+1)]}return a};
const pm=()=>{const x=t[i++];if(x[1])return['n',+x[1]];if(x[2])return['n',x[2].slice(1,-1).replace(/""/g,'"')];if(x[3]){const y=x[3].replace(/\$/g,'').split(':'),a=xy(y[0]),b=y[1]?xy(y[1]):a;return y[1]?['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]:['r',a[0],a[1]]}if(x[4]){const w=x[4].toUpperCase();if(at('(')){i++;const a=[];if(!at(')'))for(;;){a.push(ex(0));if(!at(','))break;i++}i++;return['f',w,a]}return['n',w==='TRUE'?true:w==='FALSE'?false:Z]}const y=ex(0);i++;return y};
return ex(0)}
function wb(s){
const G=new Map(),L=[];
for(const ln of s.split('\n')){if(!ln)continue;const t=ln.indexOf('\t'),f=ln.slice(0,t),c=f.charCodeAt(0)-64,r=+f.slice(1),b=ln.slice(t+1),x={};if(b[0]==='='){x.p=P(b.slice(1));L.push([f,c,r])}else x.v=b[0]==="'"?b.slice(1):b==='TRUE'?true:b==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(b)?+b:b;G.set(r*32+c,x)}
const N=v=>nn(v)?v:v==null?0:er(v)?v:bb(v)?v?1:0:(m=>m?+m[1]/(m[2]?100:1):Y)(v.match(NT)),
T=v=>ss(v)?v:v==null?'':er(v)?v:bb(v)?v?'TRUE':'FALSE':''+(+v.toPrecision(15)),
B=v=>bb(v)?v:er(v)?v:v==null?false:nn(v)?v!==0:(u=>u==='TRUE'?true:u==='FALSE'?false:Y)(v.toUpperCase()),
rk=v=>nn(v)?0:ss(v)?1:2,
cm=(a,b)=>{if(a==null)a=b==null?false:nn(b)?0:ss(b)?'':false;if(b==null)b=nn(a)?0:ss(a)?'':false;const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return a<b?-1:a>b?1:0},
V=(c,r)=>{const x=G.get(r*32+c);if(!x)return null;if(x.v!==undefined)return x.v;if(x.d)return X;x.d=1;try{x.v=ev(x.p)??0}catch(t){x.v=t}x.d=0;return x.v},
cs=q=>{const a=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++){if(G.get(r*32+c)?.d)throw X;a.push(V(c,r))}return a},
qt=n=>n[0]==='g'?n:n[0]==='r'?[0,n[1],n[2],n[1],n[2]]:null,
wn=x=>W(N(ev(x))),
ns=a=>{const o=[];for(const x of a){const q=qt(x);if(q)for(const v of cs(q)){if(er(v))return v;if(nn(v))o.push(v)}else{const v=N(ev(x));if(er(v))return v;o.push(v)}}return o},
lk=(v,l,t)=>{if(v==null)return -1;let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||er(x)||rk(x)!==rk(v))continue;const o=cm(x,v);if(t===0&&o===0)return k;if(t!==0){if(t===1?o<=0:o>=0)f=k;else break}}return f},
ac=(a,l,h)=>a.length>=l&&a.length<=h,
pt=(a,k)=>{if(!ac(a,1,1))return Y;let n=N(ev(a[0]));if(er(n))return n;n=Math.floor(n);if(n<61||n>2958465)return J;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]},
sd=(a,l)=>{if(!ac(a,1,2))return Y;const t=T(ev(a[0]));if(er(t))return t;let n=1;if(a.length>1){n=wn(a[1]);if(er(n))return n}if(n<0)return Y;return l?t.slice(0,n):n===0?'':t.slice(-n)},
sm=x=>x.reduce((s,y)=>s+y,0),
mm=(a,h)=>{const x=ns(a);if(er(x))return x;let m=x.length?x[0]:0;for(const y of x)if(h?y>m:y<m)m=y;return m};
const F={
SUM:a=>{const x=ns(a);return er(x)?x:fin(sm(x))},
AVERAGE:a=>{const x=ns(a);return er(x)?x:x.length?fin(sm(x)/x.length):O},
MIN:a=>mm(a,0),MAX:a=>mm(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=qt(x);if(q){for(const v of cs(q))if(nn(v))n++;continue}const v=ev(x);if(nn(v)||bb(v))n++;else if(ss(v)&&!er(N(v)))n++}return n},
IF:a=>{if(!ac(a,2,3))return Y;const c=B(ev(a[0]));if(er(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{if(!ac(a,3,4))return Y;const v=ev(a[0]);if(er(v))return v;if(v==null)return Q;const q=qt(a[1]);if(!q)return Y;const c=wn(a[2]);if(er(c))return c;const p=a.length===4?B(ev(a[3])):true;if(er(p))return p;if(c<1)return Y;if(c>q[3]-q[1]+1)return K;const k=lk(v,cs([0,q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return Q;return V(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(!ac(a,2,3))return Y;const q=qt(a[0]);if(!q)return Y;let r=wn(a[1]);if(er(r))return r;let c=1;if(a.length===3){c=wn(a[2]);if(er(c))return c}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return Y;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return K;return V(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(!ac(a,2,3))return Y;const v=ev(a[0]);if(er(v))return v;if(v==null)return Q;const q=qt(a[1]);if(!q)return Y;let t=1;if(a.length===3){t=wn(a[2]);if(er(t))return t;t=Math.sign(t)}if(q[2]!==q[4]&&q[1]!==q[3])return Q;const k=lk(v,cs(q),t);return k<0?Q:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=qt(x);for(const v of q?cs(q):[ev(x)]){const t=T(v);if(er(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(!ac(a,1,1))return Y;const t=T(ev(a[0]));return er(t)?t:t.length},
DATE:a=>{if(!ac(a,3,3))return Y;const p=[];for(const x of a){const n=wn(x);if(er(n))return n;p.push(n)}if(p[0]<1900||p[0]>9999)return J;const s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return s<61||s>2958465||s!==s?J:s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function bn(o,a,b){
if(o==='&'){const s=T(a),t=T(b);return er(s)?s:er(t)?t:s+t}
if(o[0]==='<'||o[0]==='>'||o[0]==='='){if(er(a))return a;if(er(b))return b;const c=cm(a,b);return o==='='?c===0:o==='<>'?c!==0:o==='<'?c<0:o==='>'?c>0:o==='<='?c<=0:c>=0}
const x=N(a);if(er(x))return x;const y=N(b);if(er(y))return y;
if(o==='/')return y===0?O:fin(x/y);
if(o==='^'){if(x===0&&y===0)return J;if(x===0&&y<0)return O;const p=Math.pow(x,y);return p!==p?J:fin(p)}
return fin(o==='+'?x+y:o==='-'?x-y:x*y)}
function ev(n){
if(n[0]==='n')return n[1];
if(n[0]==='r')return V(n[1],n[2]);
if(n[0]==='g')return Y;
if(n[0]==='u'){const v=ev(n[2]);if(n[1]==='+')return v;const x=N(v);return er(x)?x:x===0?0:-x}
if(n[0]==='p'){const x=N(ev(n[1]));return er(x)?x:x/100}
if(n[0]==='f'){const f=F[n[1]];return f?f(n[2]):Z}
return bn(n[1],ev(n[2]),ev(n[3]))}
const ft=v=>er(v)?v.e:bb(v)?v?'TRUE':'FALSE':ss(v)?JSON.stringify(v):''+v;
return L.map(([f,c,r])=>f+'\t'+ft(V(c,r))+'\n').join('')}
for(const id of fs.readdirSync(D)){const o=U+'/'+id;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',wb(fs.readFileSync(D+'/'+id+'/workbook.txt','utf8')))}
