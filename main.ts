import*as F from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',D=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const K=/\s*(?:(\d+(?:\.\d+)?)|("[^"]*")|([A-Z]\d+(?::[A-Z]\d+)?)|([A-Za-z_]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const e=c=>({e:c}),q=v=>v&&typeof v=='object'&&v.e;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)],fin=x=>Number.isFinite(x)?x:e('#NUM!');
function P(s){s=s.replaceAll('$','');const t=[...s.matchAll(K)];let i=0;
const o=v=>t[i]?.[5]==v,bin=(n,a)=>()=>{let x=n();while(t[i]&&a.includes(t[i][5]))x=['b',t[i++][5],x,n()];return x};
const pr=()=>{const g=t[i++];
if(g[1]||g[2])return['l',g[1]?+g[1]:g[2].slice(1,-1)];
if(g[3]){const p=g[3].split(':').map(at),a=p[0],b=p[1]||p[0];return[p[1]?'g':'r',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}
if(g[4]){const w=g[4].toUpperCase();if(o('(')){const A=[];for(i++;!o(')');o(',')&&i++)A.push(cm());i++;return['f',w,A]}return w=='TRUE'||w=='FALSE'?['l',w=='TRUE']:['m',w]}
const x=cm();i++;return x};
const un=()=>{let a=o('-')||o('+')?['u',t[i++][5],un()]:pr();while(o('%')){i++;a=['p',a]}return a};
const cm=bin(bin(bin(bin(bin(un,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return cm()}
const EP=Date.UTC(1899,11,30);
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v==null?0:q(v)?v:typeof v=='boolean'?(v?1:0):(m=>m?m[2]?+m[1]/100:+m[1]:e('#VALUE!'))(NT.exec(v));
const S=v=>typeof v=='string'?v:v==null?'':q(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const B=v=>typeof v=='boolean'?v:q(v)?v:v==null?false:typeof v=='number'?v!=0:(u=>u=='TRUE'?true:u=='FALSE'?false:e('#VALUE!'))(v.toUpperCase());
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const Z=(a,b)=>{const x=R(a)-R(b);if(x)return x<0?-1:1;if(R(a)==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
function W(t){const C=[],st=[];
for(const l of t.split('\n')){if(!l)continue;const[f,s]=l.split('\t'),[c,n]=at(f),x={c,r:n,f};
if(s[0]=='=')x.a=P(s.slice(1));else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
C[n*32+c]=x}
const fs=C.filter(x=>x&&x.a);
const gt=(c,r)=>{const x=C[r*32+c];if(!x)return null;if(!x.a)return x.v;if(x.v!=null)return x.v;if(st.includes(x))return e('#CIRC!');st.push(x);x.v=ev(x.a)??0;st.pop();return x.v};
const al=n=>{const o=[];for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)o.push(gt(c,r));return o};
const nm=A=>{const o=[];for(const a of A)for(const v of a[0]=='r'||a[0]=='g'?al(a):[N(ev(a))]){if(q(v))return v;if(typeof v=='number')o.push(v)}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||q(x)||R(x)!=R(v))continue;const o=Z(x,v);if(t?t>0?o<=0:o>=0:!o){if(!t)return k;f=k}else if(t)break}return f};
const tn=a=>{const x=N(ev(a));return q(x)?x:Math.trunc(x)};
const sd=(A,L)=>{const t=S(ev(A[0]));if(q(t))return t;let n=1;if(A.length>1){n=tn(A[1]);if(q(n))return n}return L?t.slice(0,n):n?t.slice(-n):''};
const pt=(A,k)=>{const x=N(ev(A[0]));if(q(x))return x;const d=new Date(EP+Math.floor(x)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const G={SUM:A=>{const x=nm(A);return q(x)?x:fin(x.reduce((s,y)=>s+y,0))},AVERAGE:A=>{const x=nm(A);return q(x)?x:x.length?fin(x.reduce((s,y)=>s+y,0)/x.length):e('#DIV/0!')},MIN:A=>{const x=nm(A);return q(x)?x:x.length?Math.min(...x):0},MAX:A=>{const x=nm(A);return q(x)?x:x.length?Math.max(...x):0},COUNT:A=>{let n=0;for(const a of A){const g=a[0]=='r'||a[0]=='g';for(const v of g?al(a):[ev(a)])if(typeof v=='number'||!g&&(typeof v=='boolean'||typeof v=='string'&&!q(N(v))))n++}return n},IF:A=>{const c=B(ev(A[0]));return q(c)?c:c?ev(A[1]):A.length>2?ev(A[2]):false},VLOOKUP:A=>{const v=ev(A[0]);if(q(v))return v;const Q=A[1];const c=tn(A[2]);if(q(c))return c;const p=A.length>3?B(ev(A[3])):true;if(q(p))return p;if(c<1||c>Q[3]-Q[1]+1)return e(c<1?'#VALUE!':'#REF!');const k=lk(v,al(['g',Q[1],Q[2],Q[1],Q[4]]),p?1:0);return k<0?e('#N/A'):gt(Q[1]+c-1,Q[2]+k)},INDEX:A=>{const Q=A[0];let r=tn(A[1]);if(q(r))return r;let c=1;if(A.length>2){c=tn(A[2]);if(q(c))return c}return r<1||c<1?e('#VALUE!'):r>Q[4]-Q[2]+1||c>Q[3]-Q[1]+1?e('#REF!'):gt(Q[1]+c-1,Q[2]+r-1)},MATCH:A=>{const v=ev(A[0]);if(q(v))return v;const Q=A[1];let t=1;if(A.length>2){const x=tn(A[2]);if(q(x))return x;t=Math.sign(x)}const k=lk(v,al(Q),t);return k<0?e('#N/A'):k+1},CONCAT:A=>{let s='';for(const a of A)for(const v of a[0]=='r'||a[0]=='g'?al(a):[ev(a)]){const t=S(v);if(q(t))return t;s+=t}return s},LEFT:A=>sd(A,1),RIGHT:A=>sd(A,0),LEN:A=>{const t=S(ev(A[0]));return q(t)?t:t.length},DATE:A=>{const p=A.map(tn),x=p.find(q);if(x)return x;const[y,m,d]=p;if(y<1900||y>9999)return e('#NUM!');return(Date.UTC(y,m-1,d)-EP)/864e5},YEAR:A=>pt(A,0),MONTH:A=>pt(A,1),DAY:A=>pt(A,2)};
const bn=(o,a,b)=>{if(o=='&'){const s=S(a);if(q(s))return s;const t=S(b);return q(t)?t:s+t}if('<=><>='.includes(o)){if(q(a))return a;if(q(b))return b;if(a==null)a=typeof b=='number'?0:typeof b=='string'?'':false;else if(b==null)b=typeof a=='number'?0:typeof a=='string'?'':false;const r=Z(a,b);return{'=':r==0,'<>':r!=0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o]}const x=N(a);if(q(x))return x;const y=N(b);if(q(y))return y;if(o=='/')return y==0?e('#DIV/0!'):fin(x/y);if(o=='^'){if(x==0&&y==0)return e('#NUM!');if(x==0&&y<0)return e('#DIV/0!');const p=Math.pow(x,y);return Number.isNaN(p)?e('#NUM!'):fin(p)}return fin(o=='+'?x+y:o=='-'?x-y:x*y)};
function ev(n){switch(n[0]){case'l':return n[1];case'r':return gt(n[1],n[2]);case'g':case'm':return e(n[0]=='g'?'#VALUE!':'#NAME?');case'u':{const v=ev(n[2]);if(n[1]=='+')return v;const x=N(v);return q(x)?x:-x||0}case'p':{const x=N(ev(n[1]));return q(x)?x:x/100}case'f':{const f=G[n[1]];return f?f(n[2]):e('#NAME?')}default:return bn(n[1],ev(n[2]),ev(n[3]))}}
const fm=v=>q(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v==null?'0':''+v;
return fs.map(x=>x.f+'\t'+fm(gt(x.c,x.r))+'\n').join('')}
for(const id of F.readdirSync(I)){const p=D+'/'+id;F.mkdirSync(p,{recursive:true});F.writeFileSync(p+'/values.txt',W(F.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
