/* =========================================================
   الرحلة: علاماتي · تجمّع السمك (طيور وفوارة) · السحارة والثلج
   فكرة «حفظ مكان» و«تجمّع سمچ» و«الخن» من لعبة الجون، مطوّرة بطريقتنا:
   العلامة بإحداثياتها وتنتسخ لربعك، والتجمّع بموسمه ووقته وجرة الماية مو عشوائي،
   والسحارة لها سعة بالكيلو وثلج يذوب مع حرارة الجو، وتقدر ترمي أي سمكة.
   ========================================================= */

/* ---------- علاماتي ---------- */
const hasGPS=()=>!!(S.dev.gps1||S.dev.gps2||S.dev.gps3);
const toEn=s=>String(s).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/٫/g,'.');
const coordTxt=(la,lo)=>`${la.toFixed(4)}، ${lo.toFixed(4)}`;
const curMark=()=>S.mark?(S.marks||[]).find(m=>m.id==S.mark):null;
function markHere(fish){if(!hasGPS())return toast('تبيلك قارمن يحفظ العلامة (من الدكان)');const sp=spot();if(!sp)return;
 S.marks=S.marks||[];if(S.marks.length>=40)return toast('القارمن مليان: امسح علامة قديمة');
 // مكانك بالضبط: ضمن ~300 م من وسط المحدق
 const r1=Math.random(),r2=Math.random(),la=sp.lat+(r1-.5)*.006,lo=sp.lon+(r2-.5)*.006;
 const n=S.marks.filter(m=>m.sp==sp.id).length+1,f=fish&&fishById(fish.f);
 const m={id:'m'+Date.now().toString(36),n:`${sp.n.split(' (')[0]} ${n}`,lat:+la.toFixed(5),lon:+lo.toFixed(5),sp:sp.id,t:now(),f:f?f.id:'',w:fish?fish.w:0};
 S.marks.unshift(m);S.mark=m.id;save();toast(`حفظت العلامة «${m.n}» · ${coordTxt(m.lat,m.lon)}`);if(cur=='sea')renderMarks();return m}
function renameMark(id){const m=S.marks.find(x=>x.id==id);const v=prompt('اسم العلامة',m.n);if(v&&v.trim()){m.n=v.trim().slice(0,30);save();renderMarks()}}
function delMark(id){S.marks=S.marks.filter(x=>x.id!=id);if(S.mark==id)S.mark=null;save();renderMarks();drawSpots()}
function markShareTxt(m){const sp=byId(SPOTS,m.sp),f=m.f&&fishById(m.f);return`علامة «${m.n}» ${coordTxt(m.lat,m.lon)} (${sp?sp.n.split(' (')[0]:''})${f?` · صدت فيها ${f.n.split(' (')[0]}${m.w?' '+m.w+' كغ':''}`:''} — عالم الحداق`}
function shareMark(id){const t=markShareTxt(S.marks.find(x=>x.id==id));if(navigator.share)navigator.share({text:t}).catch(()=>{});else if(navigator.clipboard)navigator.clipboard.writeText(t).then(()=>toast('نسخت العلامة: الصقها لربعك'),()=>toast(t,6000));else toast(t,6000)}
/* علامة ربعك: أي نص فيه إحداثيتين (عربي أو إنجليزي)، وتنربط بأقرب محدق إذا قريبة */
function parseMark(txt){const s=toEn(txt),m=s.match(/(2[89]|30)\.(\d{2,6})\s*[،,\s]\s*(4[789])\.(\d{2,6})/);if(!m)return null;
 const la=+(m[1]+'.'+m[2]),lo=+(m[3]+'.'+m[4]);let best=null,bd=1e9;for(const sp of SPOTS){const d=nm({lat:la,lon:lo},sp);if(d<bd){bd=d;best=sp}}
 const nmN=(s.match(/«([^»]{1,30})»/)||[])[1];return{lat:la,lon:lo,sp:best,dist:bd,n:nmN}}
function importMark(){const box=$('mkIn');const p=parseMark(box.value);if(!p)return toast('ما لقيت إحداثيات: لازم مثل 29.1234، 48.5678');
 if(p.dist>2.5)return toast(`العلامة بعيدة ${fmt(p.dist,1)} ميل عن أقرب محدق نعرفه: ما نقدر نوصلها`);
 S.marks=S.marks||[];S.marks.unshift({id:'m'+Date.now().toString(36),n:p.n||`علامة ربعك عند ${p.sp.n.split(' (')[0]}`,lat:p.lat,lon:p.lon,sp:p.sp.id,t:now(),f:'',w:0,from:1});
 box.value='';save();renderMarks();drawSpots();toast(`انحفظت علامة ربعك عند ${p.sp.n.split(' (')[0]}`)}
function goMark(id){const m=S.marks.find(x=>x.id==id);if(!hasGPS())return toast('بدون قارمن ما توصل العلامة بالضبط');
 if(S.loc==m.sp){S.mark=m.id;save();toast(`أنت على العلامة «${m.n}»`);renderMarks();drawSpots();return}
 travel(m.sp);if(S.loc==m.sp){S.mark=m.id;save();renderMarks();drawSpots()}}
/* أثرها: أنت فوق الصخرة بالضبط */
function markBoost(f,sp){const m=curMark();if(!m||m.sp!=sp.id||!hasGPS())return 1;let k=f.lay=='b'||f.lay=='m'?1.15:1;if(m.f==f.id)k*=1.3;return k}
function renderMarks(){const box=$('marks');if(!box)return;const L=S.marks||[];
 box.innerHTML=`<h3>علاماتي <span class="small">${hasGPS()?`${L.length} علامة بالقارمن`:'تبيلك قارمن يحفظها'}</span></h3>
 ${L.length?L.map(m=>{const sp=byId(SPOTS,m.sp),f=m.f&&fishById(m.f),on=S.mark==m.id&&S.loc==m.sp;return`<div class="item"><div class="nm"><b>${esc(m.n)}${on?' <span class="tag ok">أنت عليها</span>':''}${m.from?' <span class="tag">من ربعك</span>':''}</b><span class="small" dir="ltr" style="unicode-bidi:isolate;display:block;text-align:right">${coordTxt(m.lat,m.lon)}</span><span class="small">${sp?esc(sp.n.split(' (')[0]):''}${f?` · صدت فيها ${f.n.split(' (')[0]}${m.w?' '+m.w+' كغ':''}`:''}</span></div><div style="display:flex;gap:4px;flex-wrap:wrap">${on?'':`<button class="btn sm" onclick="goMark('${m.id}')">روح</button>`}<button class="btn sm alt" onclick="shareMark('${m.id}')">انسخ</button><button class="btn sm alt" onclick="renameMark('${m.id}')">سمّ</button><button class="btn sm alt" onclick="delMark('${m.id}')" aria-label="امسح">✕</button></div></div>`}).join(''):'<p class="small">ما عندك علامات. وأنت بالمحدق اضغط «احفظ علامة هني»، أو بعد ما تصيد سمكة زينة.</p>'}
 <div style="display:flex;gap:6px;margin-top:8px"><input id="mkIn" placeholder="الصق علامة ربعك: 29.1234، 48.5678" style="flex:1;min-width:0;padding:8px;border:1px solid var(--line,#ccc);border-radius:10px"><button class="btn sm" onclick="importMark()">أضفها</button></div>
 <p class="small" style="margin:6px 0 0">العلامة مكانك بالضبط فوق الصخرة: سمك القاع يزيد شوي، والسمكة اللي صدتها فيها تزيد أكثر. تبيلها قارمن تحفظها وترجع لها.</p>`}

/* ---------- تجمّع السمك: طيور تغوص وماية تفور ----------
   يطلع بالفجر والمغرب أكثر، على السمك اللي فوق بموسمه (الچنعد والخباط والضلعة والتونا والحمام)،
   ويحب جرة الماية. يقعد 20–40 دقيقة ويمشي مع الماية. كل اللاعبين يشوفون نفس التجمّع بنفس الوقت. */
const SHOAL_F=['chanad','khabbat','dhila','tuna','hamam'];
const SLOT=1200e3;
let SHM={k:-1,v:null};
function shoalsAt(ms){const key=Math.floor(ms/60e3);if(SHM.k==key)return SHM.v;SHM={k:key,v:shoalsCalc(ms)};return SHM.v}
function shoalsCalc(ms){const out=[],s0=Math.floor(ms/SLOT);
 const cand=SPOTS.filter(s=>!s.shore&&!s.z&&s.t>=1&&s.dep[1]>=5);
 for(let s=s0-2;s<=s0;s++){const t0=s*SLOT,part=dayPart(t0+SLOT/2),k=kw(t0);const n=part==0||part==2?3:part==1?1:0;
  for(let i=0;i<n;i++){const sp=cand[Math.floor(hash('shs',s,i)*cand.length)];
   const fl=SHOAL_F.map(id=>fishById(id)).filter(f=>f&&f.mo[k.mo]>=1.1&&sp.dep[1]>=f.dep[0]&&(f.tod[part]||1)>=.9);if(!fl.length)continue;
   const p=.3+.35*effCur(t0,sp)+(part==1?-.1:0);if(hash('shp',s,i)>p)continue;
   let tw=fl.reduce((a,f)=>a+f.mo[k.mo]*(sp.fav.includes(f.id)?2:1),0),r=hash('shf',s,i)*tw,f=fl[0];for(const x of fl){r-=x.mo[k.mo]*(sp.fav.includes(x.id)?2:1);if(r<=0){f=x;break}}
   const st=t0+hash('sht',s,i)*SLOT*.8,dur=(20+20*hash('shd',s,i))*60e3;if(ms<st||ms>st+dur)continue;
   const u=(ms-st)/dur,dx=(hash('shx',s,i)-.5)*.03,dy=(hash('shy',s,i)-.5)*.03,dr=(tideState(ms).d>0?1:-1)*.008*u;
   out.push({id:s+'-'+i,sp,f,st,end:st+dur,u,kind:['tuna','hamam'].includes(f.id)||hash('shk',s,i)>.6?'boil':'birds',lat:sp.lat+dy+dr,lon:sp.lon+dx+dr*.6})}}
 return out}
/* تشوفه إذا قريب: بالطراد ~6 ميل (والرادار ~12)، ومن السيف ~3 */
function seeRange(){return atSea()?(S.dev.gps3?12:6):3}
function myPos(){const sp=spot();if(sp)return sp;const m=marina();return m||{lat:29.37,lon:47.98}}
function visibleShoals(ms){const me=myPos(),R=seeRange();return shoalsAt(ms).map(x=>Object.assign(x,{dist:nm(me,x)})).filter(x=>x.dist<=R||x.sp.id==S.loc)}
const shoalName=x=>x.kind=='boil'?'الماية تفور':'طيور تغوص';
function shoalBoost(f,sp,ms,set){if(sp.shore||!atSea())return null;const x=shoalsAt(ms).find(z=>z.sp.id==sp.id&&z.f.id==f.id);if(!x)return null;
 const bi=baitInfo(set.bait),top=(bi&&bi.art)||rigOf(set).k=='tafahi'||set.m=='t'||set.m=='s';return{k:top?4:1.6,x}}

/* ---------- السحارة والثلج ---------- */
if(has('sahhara')&&!S.iceEnd)S.iceEnd=now()+12*3600e3;   // اللي عنده سحارة من قبل: معبّاة
const boxKg=()=>+S.box.reduce((a,c)=>a+c.w,0).toFixed(2);
function boxCap(){if(!has('sahhara'))return 8;const b=boat();return atSea()&&b?(b.ice||40):25}
const boxName=()=>has('sahhara')?(atSea()&&boat()?'سحارة الطراد':'السحارة'):'السطل';
function iceLeft(ms){ms=ms||now();return has('sahhara')&&S.iceEnd?Math.max(0,(S.iceEnd-ms)/3600e3):0}
function iceHours(){const a=weather(now()).air;return cl(30-.7*a,6,24)}
function buyIce(){if(!has('sahhara'))return toast('اشتر سحارة ثلج أول');if(atSea())return toast('الثلج من البر: المرسى أو المحطة');const p=10;if(S.money<p)return toast('ما تكفي الفلوس');
 S.money-=p;S.iceEnd=now()+iceHours()*3600e3;refresh();toast(`عبيت السحارة ثلج: يكفي ~${Math.round(iceHours())} ساعة بهالحر`)}
/* الطزاجة: على الثلج تنزل شوي، وبدون ثلج تخرب بسرعة (أسرع بالحر) */
function fresh(c){const ms=now(),age=Math.max(0,(ms-c.t)/3600e3),end=has('sahhara')&&S.iceEnd?S.iceEnd:0;
 const on=end>c.t?Math.min(age,(Math.min(ms,end)-c.t)/3600e3):0,off=age-on,heat=cl(weather(ms).air/25,.6,1.8);
 return cl(1-on*.2/24-off*.2*heat,.3,1)}
function bagHTML(){const cap=boxCap(),kg=boxKg(),ice=iceLeft();
 return`<div class="bar ${kg>cap*.85?'warn':''}"><i style="width:${Math.round(cl(kg/cap,0,1)*100)}%"></i></div><p class="small" style="margin:4px 0 8px"><b>${fmt(kg,1)} من ${cap} كغ</b> · ${has('sahhara')?(ice>0?`الثلج يكفي ~${ice<1?Math.round(ice*60)+' دقيقة':Math.round(ice)+' ساعة'}`:'<span class="tag warn">الثلج ذاب</span>'):'<span class="tag warn">بدون ثلج</span>'}</p>`+
 (S.box.length?S.box.map((c,i)=>{const f=fishById(c.f);return`<div class="item"><div class="nm"><b>${fishName(f,c.w)} · ${c.w} كغ</b><span class="small">طازج ${Math.round(fresh(c)*100)}%${illegal(c)?' · <span class="tag bad">ممنوع</span>':''}</span></div><button class="btn sm alt" data-dump="${i}" onclick="bagDump(${i})">ارمها</button></div>`}).join(''):'<p class="small">فاضية.</p>')}
function openBag(msg){alertBox(`${boxName()}`,(msg?`<p>${msg}</p>`:'')+bagHTML(),[['سكّر','']]);$('alert').querySelectorAll('[data-dump]').forEach(el=>el.onclick=()=>bagDump(+el.dataset.dump))}
function bagDump(i){const c=S.box[i];S.box.splice(i,1);save();renderPlayer();if(cur=='market')renderMarket();renderTrip();openBag(`رميت ${fishById(c.f).n.split(' (')[0]}.`)}
/* بطاقة الرحلة بتبويب الحداق: السحارة والتجمّعات القريبة */
function renderTrip(){const box=$('trip');if(!box)return;const ms=now(),sh=visibleShoals(ms),sp=spot();
 box.innerHTML=`<h3>${boxName()} <button class="btn sm alt" style="float:left" onclick="openBag()">افتحها</button></h3>${bagHTML().replace(/<div class="item">[\s\S]*$/,'')}
 ${has('sahhara')&&iceLeft()<2&&!atSea()?`<button class="btn sm" onclick="buyIce()">عبّ ثلج (10 روبية)</button>`:''}
 <h3 style="margin-top:12px">تجمّع السمك ${sh.length?'':'<span class="small">ما شفت شي</span>'}</h3>
 ${sh.length?sh.map(x=>{const here=x.sp.id==S.loc;return`<div class="item"><div class="nm"><b>${shoalName(x)}: ${x.f.n.split(' (')[0]}${here?' <span class="tag ok">عندك</span>':''}</b><span class="small">${esc(x.sp.n.split(' (')[0])}${here?'':` · ${fmt(x.dist,1)} ميل`} · يخلص ~${hhmm(kw(x.end).hr)}</span></div>${here?'':`<button class="btn sm" onclick="travel('${x.sp.id}')">الحقه</button>`}</div>`}).join(''):`<p class="small">${atSea()?'تطلع الطيور وتفور الماية بالفجر والمغرب أكثر، على السمك اللي فوق بموسمه ومع جرة الماية. تشوفها لين ~'+seeRange()+' ميل'+(S.dev.gps3?' بالرادار':'')+'.':'من البر ما تشوف إلا القريب. اطلع بالطراد.'}</p>`}`}
