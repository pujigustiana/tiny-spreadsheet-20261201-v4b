import f from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR||'/input',P=e.MAKEFUN_OUTPUT_DIR||'/output';
const TF={TRUE:true,FALSE:false},A='#VALUE!',S='#DIV/0!',U='#N/A',H='#REF!',M='#NUM!',Z='#CIRC!',J='#NAME?',X=v=>v&&v[0]=='#',W=v=>X(v)?v:Math.trunc(v),fin=x=>isFinite(x)?x:M,K=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const NT=/^\s*([+-]?\d+\.?\d*)\s*(%?)\s*$/;
let m;
const N=v=>typeof v=='number'?v:v==null?0:X(v)?v:typeof v=='boolean'?+v:(m=NT.exec(v))?m[1]/(m[2]?100:1):A;
const T=v=>typeof v=='string'?v:v==null?'':X(v)?v:v===true?'TRUE':v===false?'FALSE':v.toPrecision(15)-0+'';
const B=v=>typeof v=='boolean'?v:X(v)?v:v==null?false:typeof v=='number'?!!v:TF[v]??A;
const G=(v,w)=>v??[0,'',false][K(w)];
const O=(a,b)=>{a=G(a,b);b=G(b,a);const x=K(a),y=K(b);if(x==1&y==1)a=a.toLowerCase(),b=b.toLowerCase();return x-y||(a<b?-1:a>b?1:0);};
const bin=(o,a,b)=>{if(o=='&'){const s=T(a),t=T(b);return X(s)?s:X(t)?t:s+t;}if('<=>'.includes(o[0])){if(X(a)||X(b))return X(a)?a:b;const c=O(a,b);o=o=='<>'?'!=':o=='='?'==':o;return eval('c'+o+'0');}const x=N(a),y=N(b);if(X(x))return x;if(X(y))return y;if(o<'/')return fin(eval(x+o+'('+y+')'));const p=x**y;return o=='/'?y==0?S:fin(x/y):x==0?y==0?M:y<0?S:0:p!=p?M:fin(p);};
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function parse(src){
 const TK=/\s*(?:(\d[\d.]*)|("[^"]*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Z]+)|(<>|<=|>=|[-+*/^&=<>%(),]))/g,ts=[...src.matchAll(TK)];let i=0;
 const op=v=>ts[i]?.[5]==v;
 const bn=(nx,ops)=>()=>{let a=nx();while(ops.includes(ts[i]?.[5]))a=['b',ts[i++][5],a,nx()];return a;};
 const prim=()=>{
  const t=ts[i++];
  if(t[1])return['l',+t[1]];
  if(t[2])return['l',t[2].slice(1,-1)];
  if(t[3]){let[p,r=p]=t[3].replaceAll('$','').split(':').map(at);return['g',p.concat(r),p===r];}
  if(t[4]){if(op('(')){const a=[];for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return['f',t[4],a];}return['l',TF[t[4]]??J];}
  const x=cmp();i++;return x;
 };
 const un=()=>(op('-')||op('+')?['n',ts[i++][5],un()]:prim());
 const pct=()=>{let a=un();for(;op('%');i++)a=['p',a];return a;};
 const cmp=bn(bn(bn(bn(bn(pct,'^'),'*/'),'+-'),'&'),'<>=<=>');
 return cmp();
}
function workbook(text){
 const C={},od=[];
 for(const line of text.split('\n')){
  if(!line)continue;
  const[ref,s]=line.split('\t'),[c,r]=at(ref),x={};
  if(s[0]=='='){x.a=parse(s.slice(1));od.push([ref,r*32+c]);}
  else x.v=s[0]=="'"?s.slice(1):TF[s]??(s==+s?+s:s);
  C[r*32+c]=x;
 }
 const g=k=>{const x=C[k];if(!x)return null;if(!x.a)return x.v;if(x.s)return Z;if(!('v' in x)){x.s=1;x.v=V(x.a)??0;x.s=0;}return x.v;};
 const al=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(g(r*32+c));return o;};
 const Q=n=>n[0]=='g'?n[1]:null;
 const wn=a=>W(N(V(a)));
 const ns=a=>{const o=[];for(const n of a){const q=Q(n);if(q){for(const v of al(q)){if(X(v))return v;v===+v&&o.push(v);}}else{const v=N(V(n));if(X(v))return v;o.push(v);}}return o;};
 const nm=(a,op)=>{const x=ns(a);return X(x)?x:op(x);};
 const lk=(v,l,t)=>{let f=-1;for(const k in l){const x=l[k];if(X(x)||K(x)!=K(v))continue;const o=O(x,v);if(!o&&!t)return+k;if(t){if(o*t<=0)f=+k;else break;}}return f;};
 const sm=x=>x.reduce((s,y)=>s+y,0);
 const pt=(a,k)=>{const n=wn(a[0]);if(X(n))return n;if(n<61|n>2958465)return M;return+new Date((n-25569)*864e5).toISOString().slice(0,10).split('-')[k];};
 const sd=(a,l)=>{const t=T(V(a[0]));if(X(t))return t;const n=a[1]?wn(a[1]):1;return l?t.slice(0,n):t.slice(-n);};
 const FN={
  SUM:a=>nm(a,x=>fin(sm(x))),
  AVERAGE:a=>nm(a,x=>x.length?fin(sm(x)/x.length):S),
  MIN:a=>nm(a,x=>x.length?Math.min(...x):0),
  MAX:a=>nm(a,x=>x.length?Math.max(...x):0),
  COUNT:a=>{let n=0;for(const x of a){const q=Q(x);if(q){for(const v of al(q))v===+v&&n++;continue;}const v=V(x);v===+v||typeof v=='boolean'||typeof v=='string'&&!X(N(v))?n++:0;}return n;},
  IF:a=>{const c=B(V(a[0]));if(X(c))return c;return c?V(a[1]):a[2]?V(a[2]):false;},
  VLOOKUP:a=>{const q=Q(a[1]),c=wn(a[2]),p=a[3]?V(a[3]):true;if(c>q[2]-q[0]+1)return H;q[2]=q[0];const k=lk(V(a[0]),al(q),+p);return k<0?U:g((q[1]+k)*32+q[0]+c-1);},
  INDEX:a=>{const q=Q(a[0]);let r=wn(a[1]);if(X(r))return r;let c=a[2]?wn(a[2]):1;if(r<1)return A;if(r>q[3]-q[1]+1)return H;return g((q[1]+r-1)*32+q[0]+c-1);},
  MATCH:a=>{const v=V(a[0]),q=Q(a[1]),t=a[2]?Math.sign(wn(a[2])):1,k=lk(v,al(q),t);return k<0?U:k+1;},
  CONCAT:a=>{let s='';for(const n of a){const q=Q(n);for(const v of q?al(q):[V(n)]){const t=T(v);if(X(t))return t;s+=t;}}return s;},
  LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
  LEN:a=>{const t=T(V(a[0]));return X(t)?t:t.length;},
  DATE:a=>{const[y,mo,d]=a.map(wn);if(y<1900|y>9999)return M;const t=y*12+mo-1,yy=t/12|0;return Date.UTC(yy,t-yy*12,1)/864e5+25569+d-1;},
  YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2),
 };
 function V(n){
  const k=n[0];
  if(k=='l')return n[1];
  if(k=='g')return n[2]?g(n[1][1]*32+n[1][0]):A;
  if(k=='n'){const v=V(n[2]),x=N(v);return n[1]=='+'?v:X(x)?x:-x;}
  if(k=='p'){const x=N(V(n[1]));return X(x)?x:x/100;}
  if(k=='f')return FN[n[1]]?FN[n[1]](n[2]):J;
  return bin(n[1],V(n[2]),V(n[3]));
 }
 const fm=v=>X(v)?v:typeof v=='string'?'"'+v+'"':v===true?'TRUE':v===false?'FALSE':v==null?'0':v+'';
 return od.map(p=>p[0]+'\t'+fm(g(p[1]))+'\n').join('');
}
for(const d of f.readdirSync(I).sort())f.mkdirSync(P+'/'+d,{recursive:!0}),f.writeFileSync(P+'/'+d+'/values.txt',workbook(f.readFileSync(I+'/'+d+'/workbook.txt','utf8')));
