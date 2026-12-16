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
 let st=cur<.25?(h>2.1?'وقفة الماية بالسجي':'وقفة الماية بالثبر'):d>0?(h<2.1-.3*amp?'رشة الماية (أول السجي)':'السجي: الماية داخلة'):'الثبر: الماية طالعة';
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
/* أسماء الرياح عند البحارة بالكويت ومن وين تهب (KUNA 2112850 وبيتونة) */
const WFROM={'شمال':'من الشمال الغربي، بارد وناشف','بارح':'شمال الصيف الحار (مايو–يوليو)','نعشي':'من الشمال الشرقي، بارد ويجيب المطر','كوس':'من الجنوب الشرقي، رطب ويرفع الموج','سهيلي':'من الجنوب الغربي، دافي ويسبق الشمال','جنوبي':'من الجنوب، يجيب ضباب الصبح','مطلعي':'من مطلع الشمس (الشرق)','غربي':'من الغرب، نسمة الليل','ياهي':'من الشمال، خفيف'};
function weather(ms){const k=kw(ms),r1=hash(k.y,k.mo,k.d,'w'),r2=hash(k.y,k.mo,k.d,'d'),r3=hash(k.y,k.mo,k.d,'r');
 const aft=Math.max(0,Math.sin(Math.PI*(k.hr-9)/10));const wind=WINDM[k.mo]*(.45+1.15*r1)*(1+.35*aft);
 const WT=[[11,0,1],[[ 'شمال',.55],['نعشي',.15],['جنوبي',.1],['سهيلي',.08],['كوس',.07],['غربي',.05]]],SP=[[2,3,4],[['شمال',.45],['كوس',.25],['سهيلي',.1],['مطلعي',.1],['غربي',.1]]],SU=[[5,6,7],[[k.mo<7?'بارح':'شمال',.65],['كوس',.25],['غربي',.1]]],AU=[[8,9,10],[['شمال',.5],['كوس',.2],['مطلعي',.15],['ياهي',.15]]];
 const tbl=[WT,SP,SU,AU].find(x=>x[0].includes(k.mo))[1];let acc=0,dir=tbl[0][0];for(const [n,p] of tbl){acc+=p;if(r2<acc){dir=n;break}}
 if(dir=='ياهي'&&r1>.5)dir='شمال';
 const A=[5,6,6,7,7,7,7,7,7,6,5,5][k.mo];const air=lerpM(AIRT,k)+A*Math.cos(2*Math.PI*(k.hr-14.5)/24);const sea=lerpM(SEAT,k);
 const sky=[4,5,6].includes(k.mo)&&wind>18?'غبار':[10,11,0,1,2].includes(k.mo)&&r3<.1?'مطر':r3<.25&&[11,0,1,2].includes(k.mo)?'غيم':'صحو';
 const state=wind<8?'رهو (هادي)':wind<14?'خفيف':wind<20?'مرتفع':'خشن';return{wind,dir,from:WFROM[dir],air,sea,sky,state}}

/* ---------- الحالة (تنحفظ بالجهاز) ---------- */
const KEY='hadaq-world-v1';
const NEW=()=>({money:400,xp:0,rep:0,car:'salon',trailer:null,boat:null,boatAt:'none',marina:null,berth:null,loc:'shaab',
 inv:{'h_4':5,'h_1/0':5,'sk_1':3,'sk_2':3},lines:[35],dev:{},lic:{},bait:{khubz_d:6,rob_d:8},box:[],log:[],fines:[],gift:0,impFee:0,
 ch:{name:'بو سالم',h:172,wt:78,build:1,face:0,skin:1,hair:1,beard:2,body:'dish_w',head:'ghutra',over:'nover'},
 wear:{dish_w:1,wzar:1,ghutra:1,qahfiya:1,none:1,nover:1},set:{m:'k',bait:'rob_d',rig:'rakT',line:35,sink:'2',hook:'1/0'},gv:2,
 stats:{caught:0,kg:0,released:0,best:{}},seen:{}});
let S;try{S=Object.assign(NEW(),JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){S=NEW()}
if(Q.has('fresh'))S=NEW();
if(S.box)S.box.forEach(c=>{if(c.f=='jarjur')c.f='yeryur'});   // الجرجور صار «يريور» بقائمة الأسماك
/* ترحيل الحفظ القديم: الميادير والبلد والركب صارت بقياسها الحقيقي */
if(Object.keys(S.inv).some(k=>/^(hook[SMLX]|s\d+)$/.test(k))||!RIGS.some(r=>r.k==S.set.rig)||hookIx(S.set.hook)<0){const HM={hookS:'6',hookM:'1/0',hookL:'4/0',hookX:'8/0'},SM={s50:'2',s100:'4',s250:'8',s500:'8'},RM={mayta:'balad',thra:'rakT',baa:'rakB',baain:'rakB',allaq:'allaq',kharari:'rakS',dariya:'balad',tafahi:'tafahi',baloona:'tafahi'};
 for(const [o,n] of Object.entries(HM))if(S.inv[o]){S.inv['h_'+n]=(S.inv['h_'+n]||0)+S.inv[o];delete S.inv[o]}
 for(const [o,n] of Object.entries(SM))if(S.inv[o]){S.inv['sk_'+n]=(S.inv['sk_'+n]||0)+S.inv[o];delete S.inv[o]}
 S.set.hook=HM[S.set.hook]||S.set.hook;S.set.sink=SM[S.set.sink]||S.set.sink;S.set.rig=RM[S.set.rig]||S.set.rig;S.gv=2}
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
const strength=n=>54*(n/100)**2;              // كغ · 0.50 مم ≈ 13.5 كغ (ديكاثلون الكويت 13.9)
const vis=n=>cl(1.15-n/150,.35,1);
const KN=2.2;                                   // التيار 1 = 2.2 عقدة تقريباً
const rigOf=set=>byId(RIGS,(set||S.set).rig,'k')||RIGS[1];
const sinkOz=set=>{set=set||S.set;const r=rigOf(set);if(r.k=='tafahi'&&(!set.sink||set.sink=='0'))return 0;const s=sinkBy(set.sink);return s?s.oz:0};
/* عمق الييمة: بالطراد وسط عمق المكان، ومن السيف حسب كم ترمي (السنارة توصل أبعد من الخيط باليد) */
function baitDepth(sp,m){if(!sp)return 0;const[a,b]=sp.dep;if(!sp.shore)return(a+b)/2;return m=='s'?b:m=='k'?a+.35*(b-a):(a+b)/2}
/* كم بلد تحتاج الحين (أونصة): سحب الماية على الخيط = ثخنه × العمق × التيار² */
function sinkNeed(sp,set,ms){set=set||S.set;const r=rigOf(set),cur=effCur(ms||now(),sp),D=baitDepth(sp,set.m),dia=set.line/100;
 return .25+.55*dia*Math.max(1,D)*cur*cur*(r.drag||1)*(sp&&sp.shore&&set.m=='s'?1.3:1)}
/* الترديعة لهالسمكة */
function rigFit(f,r,D){let z=(ZONEFIT[f.z]||ZONEFIT.b)[r.pos];if(D<3)z=Math.sqrt(z);   // بالضحل الأماكن تتقارب
 const nat=1+(r.nat-.5)*(f.wary-.2)*1.2;
 const den=f.den?(r.lead==0?1:r.lead<1?1.1:.85):1;              // الهامور: الركة القصيرة تخليك تكرب عليه قبل لا يلحف
 const wire=r.wire?(f.teeth?1.15:1-.5*f.wary):1;
 const hooks=r.hooks>1?(f.w[1]<1.5?1.25:1.05):1;
 return{v:z*nat*wire*hooks*den,z,nat,wire}}
/* الميدار لهالسمكة */
function hookFit(f,ix){const[lo,hi]=f.hk;if(ix>hi)return Math.exp(-.55*(ix-hi));if(ix<lo)return Math.min(1.15,1+.04*(lo-ix));return 1}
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

/* ---------- الاحتمالات: وش ينبر الحين ---------- */
function baitInfo(key){if(!key)return null;const [k,lv]=key.split('_');const b=byId(BAITS,k,'k');return b?{b,k,live:lv=='l'}:null}
function effCur(ms,sp){return cl(tideState(ms).cur*(sp?sp.cur:.5)*(tideAmp(ms)/1.4),0,1)}
function chances(ms,sp,set){
 sp=sp||spot();set=set||S.set;const k=kw(ms),part=dayPart(ms),T=tideState(ms),W=weather(ms),hd=hijriDay(ms),cur=effCur(ms,sp);
 const bi=baitInfo(set.bait),handM=set.m=='k'||set.m=='s',rg=rigOf(set),D=baitDepth(sp,set.m);
 const oz=sinkOz(set),need=sinkNeed(sp,set,ms),ratio=handM&&rg.k!='tafahi'?oz/need:1,hk=hookIx(set.hook);
 const liveOk=bi&&bi.live&&(!atSea()||has('mhaya'));
 const winter=[10,11,0,1,2].includes(k.mo),summer=[4,5,6,7,8,9].includes(k.mo);
 const out=[];
 for(const f of FISH){const why=[],fx={};let c=(f.rare||1);
  /* الطبيعة: الموسم والوقت والماية والقمر */
  const mo=f.mo[k.mo]/1.5;c*=mo;if(mo>=1.4)why.push('+ موسمه');else if(mo<.6)why.push('− مو موسمه');
  const td=f.tod[part];c*=td;if(td>=1.4)why.push('+ '+PARTN[part]);else if(td<.6)why.push('− '+PARTN[part]);
  let tf=1;if(f.tide=='turn')tf=T.cur<.35?1.4:T.cur>.75?.8:1;else if(f.tide=='slack')tf=T.slack?1.4:T.cur>.7?.7:1;else if(f.tide=='flow')tf=cur>.55?1.6:cur<.25?.7:1.1;else if(f.tide=='high')tf=T.high?1.5:T.low?.6:.9;
  c*=tf;fx.tide=tf;if(tf>=1.4)why.push('+ الماية تناسبه');else if(tf<.8)why.push('− الماية ما تناسبه');
  if(f.moon&&hd>=13&&hd<=15){c*=1.4;why.push('+ 13–15 بالشهر العربي')}
  /* العمق: وين توصل ييمتك */
  const off=D<f.dep[0]?f.dep[0]-D:D>f.dep[1]?D-f.dep[1]:0,df=off?Math.max(.06,Math.exp(-off/2.5)):1;c*=df;fx.depth=df;
  if(df<.5)why.push(D<f.dep[0]?(sp.shore&&set.m=='k'?'− الخيط باليد ما يوصل عمقه: السنارة ترمي أبعد':'− الماية ضحلة عليه'):'− أعمق من مكانه');
  const bt=f.bot[sp.bot]||.5;c*=bt;if(bt>=1.4)why.push('+ قاعه');else if(bt<.6)why.push('− القاع مو له');
  /* الطريقة */
  const me=f.me[set.m]||0;c*=me;fx.method=me;if(!me)why.push('− ما ينصاد بهالطريقة');
  /* الييمة وحالتها */
  let be=.1;
  if(set.m=='t'||set.m=='j'){be=bi?(f.b[bi.k]||(bi.b.art?.25:.1)):0}
  else if(bi){be=f.b[bi.k]||(bi.b.art?.15:.08);
   if(bi.live){if(liveOk)be*=f.lv;else be*=.8}else if(bi.b.live&&f.lv>=1.3)be*=.85;
   if(bi.b.sea=='w')be*=winter?1.2:summer?.85:1;if(bi.b.sea=='s')be*=summer?1.25:.8}
  else be=0;
  c*=be;fx.bait=be;if(be>=1.4)why.push('+ الييمة غرامه');else if(be>0&&be<.5)why.push('− الييمة ضعيفة له');
  if(bi&&bi.live&&!liveOk&&f.lv>1.2)why.push('− الحي مات (ما عندك محاياة)');else if(bi&&!bi.live&&bi.b.live&&f.lv>=1.3)why.push('− يبيها حية');else if(bi&&bi.live&&liveOk&&f.lv>=1.3)why.push('+ حية');
  if(handM){
   /* الترديعة */
   const rf=rigFit(f,rg,D);c*=rf.v;fx.rig=rf.v;
   if(rf.z<.6)why.push(`− الترديعة ${ZONEN[rg.pos]} وهو ياكل ${ZONEN[f.z]}`);else if(rf.v>=1.3)why.push('+ الترديعة تناسبه');
   if(rf.nat<.85)why.push('− يبيله ترديعة أطول');if(rg.wire&&!f.teeth&&f.wary>.5)why.push('− يشوف السيم');
   /* الميدار */
   const hf=hookFit(f,hk);c*=hf;fx.hook=hf;if(hf<.6)why.push(`− الميدار ${set.hook} كبير على حلجه`);
   /* البلد */
   let sf=1;
   if(rg.k=='tafahi'){if(f.z=='b'&&cur>.5)sf=.6}
   else if(ratio<.6){sf=f.z=='b'||f.z=='n'?.3+.6*ratio:.9;if(sf<.8)why.push(`− البلد خفيف: الماية شالت الييمة (تبيله ~${fmtOz(need)})`)}
   else if(ratio<1)sf=.85+.15*(ratio-.6)/.4;
   else if(ratio>2.4){sf=1-.3*f.wary*Math.min(1,(ratio-2.4)/3);if(sf<.9)why.push('− البلد ثقيل: الحذر يحس فيه')}
   if(set.m=='s'&&oz>5){sf*=.7;if(!why.some(w=>w.includes('القصبة')))why.push('− القصبة ما ترمي هالبلد')}
   c*=sf;fx.sink=sf}
  /* الخيط: الثخين يبين للحذر */
  const lv=1-f.wary*(1-vis(set.line));c*=lv;fx.line=lv;if(lv<.75)why.push(`− خيط ${set.line} ثخين عليه`);
  if(sp.fav.includes(f.id)){c*=1.8;why.push('+ معروف بهالمكان')}
  if(S.dev.fish3&&atSea()){c*=f.surf&&set.m=='t'?1.4:1.3}else if(S.dev.fish2&&atSea())c*=1.12;else if(S.dev.fish1&&atSea())c*=1.03;
  if(sp.mk&&!(S.dev.gps1||S.dev.gps2||S.dev.gps3)){c*=.5;why.push('− بدون قارمن ما لقيت القطعة بالضبط')}
  if(W.wind>20)c*=.8;if(W.sea>32){c*=.8}if(W.sea<15)c*=.9;
  if(f.net)why.push('صيده بالغزل، بالخيط نادر');
  out.push({f,c:Math.max(0,c),why,fx})}
 if(!sp.shore&&handM){if(sp.bot=='m'||sp.bot=='s')out.push({f:PROTECT[0],c:.05,why:['محمي'],fx:{}});out.push({f:PROTECT[1],c:.015,why:['محمي'],fx:{}})}
 const sum=out.reduce((a,x)=>a+x.c,0);out.forEach(x=>x.p=sum?x.c/sum:0);out.sort((a,b)=>b.c-a.c);
 const rate=cl(.03*sum*(handM&&rg.hooks>1?1.1:1),.006,.25);
 return{list:out,sum,rate,D,cur,kn:cur*KN,need,oz,ratio,label:sum>4?'السمك يضرب بقوة':sum>1.5?'السمك ينبر':sum>.4?'النبر خفيف':'الماية ميتة'}}
const fmtOz=x=>{const s=SINKS.find(z=>z.oz>=x)||SINKS[SINKS.length-1];return'بلد '+s.n};
/* العدة المقترحة لسمكة: أحسن ترديعة وميدار وخيط وبلد وييمة */
function suggest(f,sp,ms){sp=sp||spot();ms=ms||now();const m=f.me.k>=f.me.s||!S.inv.rod_s?'k':'s',D=baitDepth(sp,m);
 const rig=RIGS.filter(r=>!r.wire||f.teeth).map(r=>({r,v:rigFit(f,r,D).v*(f.teeth&&!r.wire?.7:1)})).sort((a,b)=>b.v-a.v)[0].r;
 const Pbig=3.2*(.6+.15*(f.fi||3))*Math.pow(f.w[1],.67)*1.3;let line=LINES.find(n=>strength(n)>=Pbig)||120;if(f.den||f.teeth&&!rig.wire)line=Math.max(line,70);
 const need=rig.k=='tafahi'?0:sinkNeed(sp,{m,rig:rig.k,line},ms);const sk=rig.k=='tafahi'?null:SINKS.find(z=>z.oz>=need)||SINKS[SINKS.length-1];
 const bait=Object.entries(f.b).filter(([k])=>{const b=byId(BAITS,k,'k');return b&&!b.art}).sort((a,b)=>b[1]-a[1]).slice(0,2).map(([k])=>byId(BAITS,k,'k').n);
 return{m,rig,line,hk:[HOOKS[f.hk[0]].n,HOOKS[f.hk[1]].n],sk,need,bait,D}}

/* ---------- القانون: وش المخالفات الحين ---------- */
function violations(){const v=[],sp=spot(),ms=now();
 if(sp&&sp.z&&(atSea()||sp.shore))v.push({k:sp.z,why:sp.zn});
 if(atSea()&&isNight(ms)&&!(sp&&sp.z=='cg'))v.push({k:'night',why:'طراد بالبحر برا ساعات الإبحار (6 الصبح – 6 المغرب)'});
 if(sp&&sp.shore&&!S.lic.lic_hawi&&S.fishing)v.push({k:'shore',why:'تصيد من الساحل بدون تصريح (القرار 1079/2009)'});
 for(const c of S.box){const f=fishById(c.f);if(c.prot)v.push({k:'prot',why:`عندك ${f.n} بالسحارة: ${f.why}`,c});else if(c.closed)v.push({k:'closed',why:`${f.n} بموسم الحظر (1/6 – 15/7)`,c});else if(f.min&&c.cm<f.min)v.push({k:'small',why:`${f.n} طوله ${c.cm} سم والحد الأدنى ${f.min} سم (القرار 222/2020)`,c})}
 return v}
