'use strict';
/* ===================== المحرك: الوقت والبيئة والقوانين ===================== */
const Q=new URLSearchParams(location.search);
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const R=d=>d*Math.PI/180, D=r=>r*180/Math.PI;
const LAT=29.37, LON=47.98, HWI=7.5; // HWI: فاصل المد بعد عبور القمر (ساعات) — تقديري
const fmt=(n,d=0)=>Number(n).toLocaleString('en-US',{maximumFractionDigits:d,minimumFractionDigits:d});

/* ---------- الوقت: ساعة الكويت (UTC+3، بدون توقيت صيفي) ---------- */
let OFF=0;
if(Q.get('t')){const p=Date.parse(Q.get('t')+'+03:00');if(!isNaN(p))OFF=p-Date.now();}
let PREV=0;
const now=()=>Date.now()+OFF+PREV*3600e3;
function kw(ms){const d=new Date(ms+3*3600e3);return{y:d.getUTCFullYear(),mo:d.getUTCMonth(),d:d.getUTCDate(),h:d.getUTCHours(),mi:d.getUTCMinutes(),s:d.getUTCSeconds(),hr:d.getUTCHours()+d.getUTCMinutes()/60+d.getUTCSeconds()/3600}}
const fG=new Intl.DateTimeFormat('ar-KW-u-nu-latn',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Kuwait'});
let fH,fHd;
try{fH=new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura-nu-latn',{day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Kuwait'});fHd=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn',{day:'numeric',timeZone:'Asia/Kuwait'});}catch(e){}
const hijriDay=ms=>fHd?parseInt(fHd.format(ms)):Math.round(moonAge(ms))+1;
const hhmm=h=>{h=((h%24)+24)%24;const H=Math.floor(h),M=Math.round((h-H)*60);return (M==60?H+1:H).toString().padStart(2,'0')+':'+(M==60?0:M).toString().padStart(2,'0')};

/* ---------- الشمس (معادلة NOAA المبسطة) ---------- */
function sun(ms){const jd=ms/864e5+2440587.5,n=jd-2451545;const L=((280.46+.9856474*n)%360+360)%360,g=R(((357.528+.9856003*n)%360+360)%360);
 const lam=R(L+1.915*Math.sin(g)+.02*Math.sin(2*g)),eps=R(23.439-4e-7*n);const dec=Math.asin(Math.sin(eps)*Math.sin(lam));
 const ra=(D(Math.atan2(Math.cos(eps)*Math.sin(lam),Math.cos(lam)))+360)%360;let e=L-ra;e=((e+540)%360)-180;
 const noon=12-4*e/60-(LON-45)/15,lat=R(LAT);const ch=(Math.sin(R(-.833))-Math.sin(lat)*Math.sin(dec))/(Math.cos(lat)*Math.cos(dec));const H=D(Math.acos(cl(ch,-1,1)))/15;
 return{noon,rise:noon-H,set:noon+H,dec}}
function sunAlt(ms){const s=sun(ms),h=kw(ms).hr,lat=R(LAT);return D(Math.asin(Math.sin(lat)*Math.sin(s.dec)+Math.cos(lat)*Math.cos(s.dec)*Math.cos(R((h-s.noon)*15))))}
function dayPart(ms){const s=sun(ms),h=kw(ms).hr;if(Math.abs(h-s.rise)<1.2)return 0;if(Math.abs(h-s.set)<1.2)return 2;return h>s.rise&&h<s.set?1:3} // 0 فجر 1 نهار 2 مغرب 3 ليل
const PARTN=['الفجر','النهار','المغرب','الليل'];

/* ---------- القمر ---------- */
const SYN=29.530588853;
function moonAge(ms){const jd=ms/864e5+2440587.5;return((((jd-2451550.1)/SYN)%1)+1)%1*SYN}
function moonName(a){const p=a/SYN;return p<.03||p>.97?'محاق':p<.22?'هلال':p<.28?'تربيع أول':p<.47?'أحدب متزايد':p<.53?'بدر':p<.72?'أحدب متناقص':p<.78?'تربيع ثاني':'هلال أخير'}
const moonIllum=a=>(1-Math.cos(2*Math.PI*a/SYN))/2;

/* ---------- الماية: نموذج فلكي تقريبي (نصف يومي + يومي، الحمل بالمحاق والبدر) ----------
   ارتفاع فوق صفر الخريطة (م). يحتاج معايرة بجداول المد الرسمية لميناء الشويخ. */
function tideH(ms){const age=moonAge(ms),el=2*Math.PI*age/SYN;const amp=1.25+.45*Math.cos(2*el);
 const hU=((ms/3600e3)%24+24)%24,HAs=2*Math.PI*(hU+LON/15-12)/24,HAm=HAs-el,lag=2*Math.PI*HWI/12.42;
 return 2.1+amp*Math.cos(2*HAm-lag)+.18*Math.cos(HAm-.5*lag)}
function tideAmp(ms){const el=2*Math.PI*moonAge(ms)/SYN;return 1.25+.45*Math.cos(2*el)}
function tideState(ms){const h=tideH(ms),d=tideH(ms+6e5)-tideH(ms-6e5),amp=tideAmp(ms);
 const cur=cl(Math.abs(d)/(amp*2*Math.PI/12.42/3),0,1);
 let st=cur<.25?(h>2.1?'سجي (وقفة الماية عالية)':'ثبر (وقفة الماية واطية)'):d>0?'الماية داخلة (مد)':'الماية طالعة (جزر)';
 const kind=amp>1.5?'حمل':amp<1.0?'فساد':'بين الحمل والفساد';
 return{h,d,cur,st,kind,amp,high:h>2.1+.55*amp,low:h<2.1-.55*amp,slack:cur<.25}}
function nextTides(ms){const out=[];let pd=tideH(ms+3e5)-tideH(ms-3e5);for(let t=ms+36e4;t<ms+26*3600e3&&out.length<4;t+=36e4){const d=tideH(t+3e5)-tideH(t-3e5);if(pd>0&&d<=0)out.push(['سجي',t,tideH(t)]);if(pd<0&&d>=0)out.push(['ثبر',t,tideH(t)]);pd=d}return out}
function whenTide(ms,minH){if(tideH(ms)>=minH)return ms;for(let t=ms;t<ms+14*3600e3;t+=3e5)if(tideH(t)>=minH)return t;return null}

/* ---------- الطالع ---------- */
function tali(ms){const k=kw(ms);const doy=(y,m,d)=>Date.UTC(y,m-1,d);const today=Date.UTC(k.y,k.mo,k.d);
 let best=null;for(let yo=-1;yo<=0;yo++)for(let i=0;i<TAWALI.length;i++){const s=doy(k.y+yo,TAWALI[i][0],TAWALI[i][1]);if(s<=today&&(!best||s>best.s))best={s,i}}
 const i=best.i,nx=TAWALI[(i+1)%TAWALI.length];let e=doy(k.y,nx[0],nx[1]);if(e<=best.s)e=doy(k.y+1,nx[0],nx[1]);
 return{n:TAWALI[i][2],note:TAWALI[i][3],ok:TAWALI[i][4],day:Math.round((today-best.s)/864e5)+1,len:Math.round((e-best.s)/864e5),next:nx[2]}}

/* ---------- الجو: متوسطات شهرية + تذبذب يومي ثابت لكل تاريخ (تقريبي) ---------- */
function hash(...a){let h=2166136261;for(const c of a.join('|')){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return((h>>>0)%100000)/100000}
function lerpM(arr,k){const f=(k.d-15)/30,i=k.mo,j=(i+(f>=0?1:11))%12;return arr[i]+(arr[j]-arr[i])*Math.abs(f)}
function weather(ms){const k=kw(ms),r1=hash(k.y,k.mo,k.d,'w'),r2=hash(k.y,k.mo,k.d,'d'),r3=hash(k.y,k.mo,k.d,'r');
 const aft=Math.max(0,Math.sin(Math.PI*(k.hr-9)/10));const wind=WINDM[k.mo]*(.45+1.15*r1)*(1+.35*aft);
 const spring=[2,3,4,9,10].includes(k.mo);const dir=spring&&r2<.3?'كوس (جنوب شرقي)':r2<.8?'شمال (شمالي غربي)':'سهيلي (جنوبي)';
 const A=[5,6,6,7,7,7,7,7,7,6,5,5][k.mo];const air=lerpM(AIRT,k)+A*Math.cos(2*Math.PI*(k.hr-14.5)/24);const sea=lerpM(SEAT,k);
 const sky=[4,5,6].includes(k.mo)&&wind>18?'غبار':[10,11,0,1,2].includes(k.mo)&&r3<.1?'مطر':r3<.25&&[11,0,1,2].includes(k.mo)?'غيم':'صحو';
 const state=wind<8?'رهو (هادي)':wind<14?'خفيف':wind<20?'مرتفع':'خشن';return{wind,dir,air,sea,sky,state}}

/* ---------- الحالة (تنحفظ بالجهاز) ---------- */
const KEY='hadaq-world-v1';
const NEW=()=>({money:400,xp:0,rep:0,car:'salon',trailer:null,boat:null,boatAt:'none',marina:null,berth:null,loc:'shaab',
 inv:{hookS:3,hookM:3,s50:2,s100:2},lines:[35],dev:{},lic:{},bait:{khubz_d:6,rob_d:8},box:[],log:[],fines:[],gift:0,impFee:0,
 ch:{name:'بو سالم',h:172,wt:78,build:1,face:0,skin:1,hair:1,beard:2,body:'dish_w',head:'ghutra',over:'nover'},
 wear:{dish_w:1,wzar:1,ghutra:1,qahfiya:1,none:1,nover:1},set:{m:'k',bait:'rob_d',rig:'thra',line:35,sink:'s100',hook:'hookM'},
 stats:{caught:0,kg:0,released:0,best:{}},seen:{}});
let S;try{S=Object.assign(NEW(),JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){S=NEW()}
if(Q.has('fresh'))S=NEW();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};

/* ---------- مساعدات ---------- */
const byId=(arr,k,f='id')=>arr.find(x=>x[f]==k);
const fishById=id=>byId(FISH,id)||byId(PROTECT,id);
const rankIx=xp=>{let r=0;RANKS.forEach((x,i)=>{if(xp>=x.xp)r=i});return r};
const rank=()=>rankIx(S.xp);
const TIERMAX=[1,2,3,4,4,4];
const boat=()=>S.boat?byId(BOATS,S.boat,'k'):null;
const car=()=>byId(CARS,S.car,'k');
const spot=()=>byId(SPOTS,S.loc);
const marina=()=>S.marina?byId(MARINAS,S.marina):null;
const has=k=>!!(S.inv[k]||S.dev[k]||S.lic[k]);
const strength=n=>65*(n/100)**2;              // كغ
const vis=n=>cl(1.15-n/150,.35,1);
const SINKCAP={s50:.2,s100:.45,s250:.75,s500:1};
const HOOKC={hookS:0,hookM:1,hookL:2,hookX:3};
const fishClass=w=>w<.6?0:w<2?1:w<6?2:3;
function nm(a,b){const r=R,dLat=r(b.lat-a.lat),dLon=r(b.lon-a.lon);const x=Math.sin(dLat/2)**2+Math.cos(r(a.lat))*Math.cos(r(b.lat))*Math.sin(dLon/2)**2;return 2*3440.065*Math.asin(Math.sqrt(x))}
const atSea=()=>S.boatAt=='water';
const isNight=ms=>{const h=kw(ms).hr;return h<6||h>=18};
const inSeason=(f,ms)=>{if(!f.closed)return false;const k=kw(ms),md=(k.mo+1)*100+k.d,[a,b]=f.closed;return md>=a[0]*100+a[1]&&md<=b[0]*100+b[1]};

/* هل يقدر يروح المكان؟ يرجع {ok, why} */
function canGo(sp){
 if(sp.shore){if(atSea())return{ok:false,why:'أنت بالبحر: ارجع للمرسى وطلّع الطراد أول'};return{ok:true,why:'بالسيارة',cost:0}}
 if(!atSea())return{ok:false,why:S.boat?'نزّل الطراد بالماية أول (الطراد والمرسى)':'تحتاج طراد: ابدأ من السيف واجمع'};
 const b=boat(),m=marina();if(sp.t>TIERMAX[rank()])return{ok:false,why:`يفتح برتبة ${RANKS[TIERMAX.findIndex(x=>x>=sp.t)].n}`,lock:1};
 const from=spot()&&!spot().shore?spot():m,dist=nm(from,sp),dm=nm(m,sp);
 if(dm*2>b.range)return{ok:false,lock:1,why:`بعيد: ${fmt(dm,1)} ميل من ${m.n} ومدى طرادك ${b.range} ميل رايح جاي`};
 if(weather(now()).wind>b.maxW)return{ok:false,why:'البحر خشن على طرادك الحين'};
 return{ok:true,dist,cost:Math.round(dist*b.fuel),mins:Math.round(dist/b.kt*60)}}

/* ---------- الاحتمالات: وش يعض الحين ---------- */
function baitInfo(key){if(!key)return null;const [k,lv]=key.split('_');const b=byId(BAITS,k,'k');return b?{b,k,live:lv=='l'}:null}
function effCur(ms,sp){return cl(tideState(ms).cur*(sp?sp.cur:.5)*(tideAmp(ms)/1.4),0,1)}
function chances(ms,sp,set){
 sp=sp||spot();set=set||S.set;const k=kw(ms),part=dayPart(ms),T=tideState(ms),W=weather(ms),hd=hijriDay(ms),cur=effCur(ms,sp);
 const bi=baitInfo(set.bait),rg=byId(RIGS,set.rig,'k'),bottom=rg&&rg.bot&&(set.m=='k'||set.m=='s');
 const liveOk=bi&&bi.live&&(!atSea()||has('mhaya'));
 const winter=[10,11,0,1,2].includes(k.mo),summer=[4,5,6,7,8,9].includes(k.mo);
 const out=[];
 for(const f of FISH){const why=[];let c=(f.rare||1);
  const mo=f.mo[k.mo]/1.5;c*=mo;if(mo>=1.4)why.push('+ موسمه');else if(mo<.6)why.push('− مو موسمه');
  const td=f.tod[part];c*=td;if(td>=1.4)why.push('+ '+PARTN[part]);else if(td<.6)why.push('− '+PARTN[part]);
  let tf=1;if(f.tide=='turn')tf=T.cur<.35?1.4:T.cur>.75?.8:1;else if(f.tide=='slack')tf=T.slack?1.4:T.cur>.7?.7:1;else if(f.tide=='flow')tf=cur>.55?1.6:cur<.25?.7:1.1;else if(f.tide=='high')tf=T.high?1.5:T.low?.6:.9;
  c*=tf;if(tf>=1.4)why.push('+ الماية تناسبه');else if(tf<.8)why.push('− الماية ما تناسبه');
  if(f.moon&&hd>=13&&hd<=15){c*=1.4;why.push('+ 13–15 بالشهر العربي')}
  const ov=sp.dep[1]>=f.dep[0]&&sp.dep[0]<=f.dep[1];if(!ov){c*=.12;why.push('− العمق مو عمقه')}
  const bt=f.bot[sp.bot]||.5;c*=bt;if(bt>=1.4)why.push('+ قاعه');else if(bt<.6)why.push('− القاع مو له');
  const me=f.me[set.m]||0;if(!me){c=0}c*=me;
  let be=.1;
  if(set.m=='t'||set.m=='j'){be=bi?(f.b[bi.k]||(bi.b.art?.25:.1)):0}
  else if(bi){be=f.b[bi.k]||(bi.b.art?.15:.08);if(liveOk)be*=f.lv;if(bi.k=='rob')be*=winter?1.2:summer?.85:1;if(bi.k=='shreeb')be*=summer?1.25:.8;if(bi.k=='masran')be*=winter?1.2:.9;}
  else be=0;
  c*=be;if(be>=1.4)why.push('+ الييمة غرامه');else if(be>0&&be<.5)why.push('− الييمة ضعيفة له');if(bi&&bi.live&&!liveOk&&f.lv>1.2)why.push('− الحي مات (ما عندك محاياة)');
  if(set.m=='k'||set.m=='s'){const rf=(RIGFIT[f.rig]||{})[set.rig]||1;c*=rf;if(rf>=1.3)why.push('+ الركة تناسبه');else if(rf<.6)why.push('− الركة ما تناسبه')}
  const lv=1-f.wary*(1-vis(set.line));c*=lv;if(lv<.75)why.push('− الخيط ثخين عليه');
  if(bottom&&f.rig!='float'){const cap=SINKCAP[set.sink]||.45;if(cap<cur-.15){c*=.45;why.push('− البلد خفيف على التيار')}else if(cap>cur+.5&&f.wary>.6){c*=.8;why.push('− البلد ثقيل')}}
  if(set.m=='k'||set.m=='s'){const hc=HOOKC[set.hook]??1,fc=fishClass(f.w[0]);if(hc>fc+1){c*=.4;why.push('− الميدار كبير عليه')}}
  if(sp.fav.includes(f.id)){c*=1.8;why.push('+ معروف بهالمكان')}
  if(S.dev.fish3&&atSea()){c*=f.surf&&set.m=='t'?1.4:1.3}else if(S.dev.fish2&&atSea())c*=1.12;else if(S.dev.fish1&&atSea())c*=1.03;
  if(sp.mk&&!(S.dev.gps1||S.dev.gps2||S.dev.gps3)){c*=.5;why.push('− بدون قارمن ما لقيت القطعة بالضبط')}
  if(W.wind>20)c*=.8;if(W.sea>32){c*=.8}if(W.sea<15)c*=.9;
  if(f.net)why.push('صيده بالغزل، بالخيط نادر');
  out.push({f,c:Math.max(0,c),why})}
 if(!sp.shore&&(set.m=='k'||set.m=='s')){out.push({f:PROTECT[0],c:.04,why:['محمي']});if(sp.bot=='m'||sp.bot=='s')out.push({f:PROTECT[1],c:.05,why:['محمي']});out.push({f:PROTECT[2],c:.015,why:['محمي']})}
 const sum=out.reduce((a,x)=>a+x.c,0);out.forEach(x=>x.p=sum?x.c/sum:0);out.sort((a,b)=>b.c-a.c);
 const rate=cl(.03*sum,.006,.25);
 return{list:out,sum,rate,label:sum>4?'العض قوي':sum>1.5?'العض وسط':sum>.4?'العض ضعيف':'الماية ميتة'}}

/* ---------- القانون: وش المخالفات الحين ---------- */
function violations(){const v=[],sp=spot(),ms=now();
 if(sp&&sp.z&&(atSea()||sp.shore))v.push({k:sp.z,why:sp.zn});
 if(atSea()&&isNight(ms)&&!(sp&&sp.z=='cg'))v.push({k:'night',why:'طراد بالبحر برا ساعات الإبحار (6 الصبح – 6 المغرب)'});
 if(sp&&sp.shore&&!S.lic.lic_hawi&&S.fishing)v.push({k:'shore',why:'تصيد من الساحل بدون تصريح (القرار 1079/2009)'});
 for(const c of S.box){const f=fishById(c.f);if(c.prot)v.push({k:'prot',why:`عندك ${f.n} بالسحارة: ${f.why}`,c});else if(c.closed)v.push({k:'closed',why:`${f.n} بموسم الحظر (1/6 – 15/7)`,c});else if(f.min&&c.cm<f.min)v.push({k:'small',why:`${f.n} طوله ${c.cm} سم والحد الأدنى ${f.min} سم (القرار 222/2020)`,c})}
 return v}
