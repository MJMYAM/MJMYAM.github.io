/* ===================== الواجهة ===================== */
let toastT;function toast(m,ms=3200){const t=$('toast');t.innerHTML=m;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),ms)}
function alertBox(title,html,btns){const a=$('alert');a.innerHTML=`<h4>${title}</h4><div>${html}</div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">${(btns||[['تمام','']]).map((b,i)=>`<button class="btn ${b[2]||''}" data-i="${i}">${b[0]}</button>`).join('')}</div>`;a.hidden=false;
 a.querySelectorAll('button').forEach(el=>el.onclick=()=>{a.hidden=true;const f=(btns||[])[+el.dataset.i];if(f&&typeof f[1]=='function')f[1]()})}
const ROU=n=>`<span class="coins">${fmt(Math.round(n))} روبية</span>`;
const BOTN={r:'صخر',c:'قطعة (مرجان وصخر)',w:'طبعانة (غارقة)',m:'طين',s:'رمل'};
function addLog(by,items){const total=items.reduce((a,x)=>a+(x.fine||0),0);S.log.unshift({t:now(),by,items,total});S.log=S.log.slice(0,40)}
function gainXP(n){const r0=rank();S.xp=Math.max(0,S.xp+n);const r1=rank();if(r1>r0)setTimeout(()=>alertBox('ترقية!',`صرت <b>${RANKS[r1].n}</b>: ${RANKS[r1].m}.<br>انفتحت مواقع وعدّة جديدة.`,[['يا سلام','']]),300)}

/* ---------- السما والساعة ---------- */
function skyColor(alt){const st=[[-18,'#061525','#0c2a44'],[-6,'#14305a','#3c4f86'],[0,'#6b4f8a','#e8875a'],[6,'#d0784f','#f2c27b'],[15,'#2f86b5','#8ccbe2'],[90,'#1f7fb8','#7fc6e6']];
 let i=0;while(i<st.length-2&&alt>st[i+1][0])i++;const a=st[i],b=st[i+1],f=cl((alt-a[0])/(b[0]-a[0]),0,1);
 const mix=(x,y)=>{const p=s=>[1,3,5].map(j=>parseInt(s.slice(j,j+2),16)),c1=p(x),c2=p(y);return'#'+c1.map((v,j)=>Math.round(v+(c2[j]-v)*f).toString(16).padStart(2,'0')).join('')};
 return[mix(a[1],b[1]),mix(a[2],b[2])]}
function tideSpark(ms){const w=600,h=58,t0=ms-6*3600e3,pts=[];for(let i=0;i<=96;i++){const t=t0+i*15*6e4;pts.push([i/96*w,h-4-(tideH(t)/4.2)*(h-8)])}
 const nx=6/24*w;return`<svg class="tidechart" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><path d="M${pts.map(p=>p.map(v=>v.toFixed(1)).join(',')).join('L')}L${w},${h}L0,${h}Z" fill="rgba(255,255,255,.18)"/><path d="M${pts.map(p=>p.map(v=>v.toFixed(1)).join(',')).join('L')}" fill="none" stroke="#fff" stroke-width="2"/><line x1="${nx}" x2="${nx}" y1="0" y2="${h}" stroke="#f2c14e" stroke-width="2"/></svg>`}
let lastMin=-1;
function tickHeader(){const ms=now(),k=kw(ms),s=sun(ms),alt=sunAlt(ms),T=tideState(ms),W=weather(ms),age=moonAge(ms),ta=tali(ms),hd=hijriDay(ms);
 $('clock').textContent=`${String(k.h).padStart(2,'0')}:${String(k.mi).padStart(2,'0')}:${String(k.s).padStart(2,'0')}`;
 if(k.mi===lastMin&&!tickHeader.force)return;lastMin=k.mi;tickHeader.force=0;
 $('dG').textContent=fG.format(ms)+(PREV||OFF?' · (معاينة)':'');$('dH').textContent=(fH?fH.format(ms):'')+' · توقيت الكويت';
 $('dT').textContent=`طالع ${ta.n} · اليوم ${ta.day} من ${ta.len} · ${ta.note}${ta.ok?'':' (تاريخه تقريبي)'}`;
 const [c1,c2]=skyColor(alt);$('sky').style.background=`linear-gradient(180deg,${c1},${c2})`;
 const sd=$('sunDot'),dayFrac=cl((k.hr-s.rise)/(s.set-s.rise),0,1),night=alt<-6;
 sd.style.left=(4+dayFrac*36)+'%';sd.style.top=(night?8:cl(30-alt*.5,4,30))+'%';sd.style.background=night?'#f4f1e6':alt<6?'#ffb347':'#ffe27a';sd.style.boxShadow=night?'0 0 18px 4px rgba(255,255,255,.35)':'0 0 30px 10px rgba(255,220,120,.45)';
 const nt=nextTides(ms).slice(0,2).map(x=>`${x[0]} ${hhmm(kw(x[1]).hr)} (${x[2].toFixed(1)} م)`).join(' · ');
 $('chips').innerHTML=[
  ['الشمس',`تشرق ${hhmm(s.rise)} · تغيب ${hhmm(s.set)}`],
  ['الوقت',PARTN[dayPart(ms)]],
  ['القمر',`${moonName(age)} · ${Math.round(moonIllum(age)*100)}% · ${hd} بالشهر العربي`],
  ['الماية (تقريبي)',`${T.st} · ${T.h.toFixed(1)} م · ${T.kind}`],
  ['الجاي',nt],
  ['الريح',`${W.dir} ${Math.round(W.wind)} عقدة · البحر ${W.state}`,W.from],
  ['الحرارة',`الجو ${Math.round(W.air)}° · البحر ${Math.round(W.sea)}° · ${W.sky}`]
 ].map(c=>`<div class="chip" ${c[2]?`title="${c[2]}"`:''}><small>${c[0]}</small><b>${c[1]}</b></div>`).join('')+`<div class="chip" style="flex:1 1 300px"><small>الماية: 6 ساعات قبل ← 18 ساعة بعد (الخط الأصفر الحين)</small>${tideSpark(ms)}</div>`;
 if(cur=='fish'&&FS.st=='idle')renderFish();if(cur=='sea')renderSpot();if(cur=='boat')renderBoat();if(cur=='market')renderMarket()}

/* ---------- شريط اللاعب ---------- */
function renderPlayer(){const r=rank(),nx=RANKS[r+1],b=boat(),sp=spot(),m=marina();
 const where=S.loc&&S.loc[0]=='@'?byId(MARINAS,S.loc.slice(1)).n:sp?sp.n:'—';
 const bst={none:'ما عنده طراد',home:'بالبيت على التريله',water:'بالماية',berth:'بالمرسى',impound:'محجوز'}[S.boatAt]||'';
 $('player').innerHTML=`<svg class="av" viewBox="0 0 200 260">${avatarSVG(S.ch,1)}</svg>
 <div class="st"><b>${esc(S.ch.name)}</b><br>${RANKS[r].n}${nx?` <div class="xpbar"><i style="width:${cl((S.xp-RANKS[r].xp)/(nx.xp-RANKS[r].xp)*100,0,100)}%"></i></div>`:''}</div>
 <div class="st">الخبرة<br><b>${fmt(S.xp)}</b>${nx?` / ${fmt(nx.xp)}`:''}</div>
 <div class="st">الفلوس<br>${ROU(S.money)}</div>
 <div class="st">الطراد<br><b>${b?b.n:'—'}</b> ${bst}</div>
 <div class="st">السيارة<br><b>${car().n}</b></div>
 <div class="st">وين أنت<br><b>${esc(where)}</b></div>
 <button class="btn warm sm" onclick="openIAP()">+ روبيات</button>`}

/* ---------- الخريطة ---------- */
const PJ=(lon,lat)=>{const[W0,,,N0,K,C]=MAP.b;return[(lon-W0)*C*K,(N0-lat)*K]};
let SEL=null;
function buildMap(){const m=$('map');m.setAttribute('viewBox',`0 0 ${MAP.w} ${MAP.h}`);
 let h=`<defs><pattern id="hz" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="rgba(194,59,42,.10)"/><line x1="0" y1="0" x2="0" y2="8" stroke="rgba(194,59,42,.35)" stroke-width="2"/></pattern></defs>
 <rect width="${MAP.w}" height="${MAP.h}" fill="#bfe0e6"/><path d="${MAP.nb}" fill="#e6dcc8" stroke="#cbbd9f"/><path d="${MAP.land}" fill="#f3e7cf" stroke="#c9a46a" stroke-width="1.2"/>${MAP.isl.map(d=>`<path d="${d}" fill="#f3e7cf" stroke="#c9a46a"/>`).join('')}
 ${MAP.zones.map(z=>`<path d="${z.d}" fill="${z.bay?'rgba(232,115,79,.16)':'url(#hz)'}" stroke="${z.bay?'#e8734f':'#c23b2a'}" stroke-dasharray="5 4" stroke-width="1.3"><title>${esc(z.n)}</title></path>`).join('')}
 ${MAP.lines.map(z=>`<path d="${z.d}" fill="none" stroke="#c23b2a" stroke-dasharray="6 4" stroke-width="2"><title>${esc(z.n)}</title></path>`).join('')}
 <g id="rangeG"></g>`;
 [['مدينة الكويت',47.97,29.33],['فيلكا',48.34,29.43],['بوبيان',48.3,29.8],['عوهة',48.44,29.36],['كبر',48.49,29.05],['قاروه',48.78,28.8],['أم المرادم',48.65,28.66],['الخيران',48.3,28.66],['السعودية',47.9,28.6],['العراق',47.75,30.06]].forEach(([n,lo,la])=>{const[x,y]=PJ(lo,la);h+=`<text x="${x}" y="${y}" font-size="13" fill="#7a6a4a" text-anchor="middle">${n}</text>`});
 h+='<g id="spotsG"></g>';m.innerHTML=h;drawSpots()}
function drawSpots(){const g=$('spotsG');if(!g)return;let h='';const b=boat();
 if(atSea()&&marina()){const[x,y]=PJ(marina().lon,marina().lat);$('rangeG').innerHTML=`<circle cx="${x}" cy="${y}" r="${b.range/2*10}" fill="rgba(27,138,154,.07)" stroke="#1b8a9a" stroke-dasharray="3 4"/>`}else $('rangeG').innerHTML='';
 for(const m of MARINAS){const[x,y]=PJ(m.lon,m.lat);h+=`<rect class="spot" data-m="${m.id}" x="${x-5}" y="${y-5}" width="10" height="10" rx="2" fill="#14262b" stroke="#fff" stroke-width="1.5"><title>${esc(m.n)}</title></rect>`}
 for(const s of SPOTS){const[x,y]=PJ(s.lon,s.lat),g2=canGo(s);const col=s.z?'#c23b2a':s.shore?'#c9a46a':g2.ok?'#1b8a9a':'#a7a7a7';const here=S.loc==s.id,sel=SEL==s.id;
  h+=`<g class="spot" data-s="${s.id}"><circle cx="${x}" cy="${y}" r="${sel?9:6.5}" fill="${col}" stroke="${here?'#f2c14e':'#fff'}" stroke-width="${here?4:1.6}"/>${s.z?`<path d="M${x-3},${y-3}L${x+3},${y+3}M${x+3},${y-3}L${x-3},${y+3}" stroke="#fff" stroke-width="1.6"/>`:''}<title>${esc(s.n)}</title></g>`;
  if(sel||here)h+=`<text x="${x}" y="${y-12}" font-size="13" font-weight="700" fill="#0b4a5a" text-anchor="middle">${esc(s.n.split(' (')[0])}</text>`}
 for(const x of visibleShoals(now())){const[x0,y0]=PJ(x.lon,x.lat);h+=`<g class="spot shoal" data-s="${x.sp.id}" transform="translate(${x0},${y0}) scale(1.7)"><circle r="10" fill="rgba(255,255,255,.75)" stroke="#0b4a5a" stroke-width="1" stroke-dasharray="2 2"/>${x.kind=='birds'?'<path d="M-7,-1q3.5,-4 7,0q3.5,-4 7,0M-4,5q2,-3 4,0q2,-3 4,0" fill="none" stroke="#14262b" stroke-width="1.5"/>':'<path d="M-6,3l2,-6l2,4l2,-7l2,6l2,-4" fill="none" stroke="#14262b" stroke-width="1.5"/>'}<title>${shoalName(x)}: ${esc(x.f.n)}</title></g>`}
 for(const m of S.marks||[]){const[x0,y0]=PJ(m.lon,m.lat);h+=`<g class="spot" data-s="${m.sp}"><path d="M${x0},${y0-6}L${x0+5},${y0}L${x0},${y0+6}L${x0-5},${y0}Z" fill="#f2c14e" stroke="${S.mark==m.id?'#c23b2a':'#14262b'}" stroke-width="1.4"/><title>${esc(m.n)}</title></g>`}
 g.innerHTML=h;g.querySelectorAll('.spot').forEach(el=>el.onclick=()=>{SEL=el.dataset.s||('@'+el.dataset.m);drawSpots();renderSpot()})}
function renderSpot(){const p=$('spotPanel');const id=SEL||S.loc;
 if(id&&id[0]=='@'){const m=byId(MARINAS,id.slice(1)),T=tideState(now());p.innerHTML=`<h2>${esc(m.n)}</h2><p>${m.ramp?'<span class="tag">مسنة إنزال</span> ':''}${m.berth?'<span class="tag">مرسى بالإيجار</span>':''}</p><p>${esc(m.m)}</p><dl class="kv"><dt>رسوم الإنزال</dt><dd>${m.fee?ROU(m.fee):'مجاني'}</dd><dt>إيجار المرسى</dt><dd>${m.berth?ROU(m.bfee)+' / 30 يوم':'—'}</dd><dt>الماية المطلوبة للإنزال</dt><dd>${m.ramp?m.minT+' م (الحين '+T.h.toFixed(1)+' م)':'—'}</dd><dt>أكبر طراد</dt><dd>${m.maxFt} قدم</dd></dl><p><button class="btn" onclick="go('boat')">الطراد والمرسى</button></p><p class="small">رسوم المراسي ومستوى الماية المطلوب تقديرية للعب (~). الموجود رسمياً: خدمة تأجير مراسي من مؤسسة الموانئ ومشروع مراسي الفنطاس.</p>`;return}
 const s=byId(SPOTS,id)||SPOTS[0],g=canGo(s),ms=now();const set=Object.assign({},S.set);if(s.shore&&(set.m=='t'||set.m=='j'))set.m='k';
 const c=chances(ms,s,set);const top=c.list.filter(x=>x.c>0&&!x.f.by).slice(0,5);
 p.innerHTML=`<h2>${esc(s.n)}</h2>
 <p>${s.shore?'<span class="tag">سيف</span>':'<span class="tag">بالطراد</span>'} <span class="tag">${['السيف','قريب','فيلكا والوسط','كبر والجنوب','قاروه وأم المرادم'][s.t]}</span> ${s.z?`<span class="tag bad">${s.z=='cg'?'خفر السواحل: منع تواجد':s.z=='bay'?'الثروة السمكية: ممنوع لقوارب النزهة':'البيئة: ممنوع الصيد'}</span>`:'<span class="tag ok">مسموح</span>'} ${s.mk?'<span class="tag">قطعة: تحتاج قارمن</span>':''}</p>
 ${s.z?`<div class="note">${esc(s.zn)}. تقدر تروح، بس إذا لزمتك دورية فيه غرامة${s.z!='cg'||!s.shore?' وحجز':''}.</div>`:''}${s.note?`<p class="small">${esc(s.note)}</p>`:''}
 <dl class="kv"><dt>العمق</dt><dd>${s.dep[0]}–${s.dep[1]} م</dd><dt>القاع</dt><dd>${BOTN[s.bot]}</dd><dt>التيار الحين</dt><dd>${Math.round(effCur(ms,s)*100)}%</dd>${g.ok&&g.dist?`<dt>المسافة</dt><dd>${fmt(g.dist,1)} ميل · ${g.mins} دقيقة · ديزل ${ROU(g.cost)}</dd>`:''}<dt>الحين</dt><dd>${c.label} (${METHODS[set.m].n})</dd></dl>
 ${shoalsAt(ms).filter(x=>x.sp.id==s.id&&(x.sp.id==S.loc||visibleShoals(ms).some(v=>v.id==x.id))).map(x=>`<div class="note"><b>${shoalName(x)}</b> على ${x.f.n.split(' (')[0]} هني الحين، يخلص ~${hhmm(kw(x.end).hr)}. الييمة اللي فوق (ميرور، جق، طفاحي، تشخيط) تلحقه.</div>`).join('')}
 <h3>وش ينبر الحين هني</h3><table>${top.map(x=>`<tr><td><b>${x.f.n}</b></td><td style="width:90px"><div class="bar"><i style="width:${Math.round(x.p*100)}%"></i></div></td><td class="small">${Math.round(x.p*100)}%</td></tr>`).join('')||'<tr><td class="small">ما في شي يعض بهالعدة</td></tr>'}</table>
 <p style="margin-top:10px">${S.loc==s.id?`<button class="btn" onclick="go('fish')">احدق هني</button> <button class="btn alt" onclick="markHere()">احفظ علامة هني</button>`:g.ok?`<button class="btn" onclick="travel('${s.id}')">${s.shore?'روح بالسيارة':'روح بالطراد'}</button>`:`<span class="tag lock">${esc(g.why)}</span>`}</p>`}
function travel(id){const s=byId(SPOTS,id),g=canGo(s);if(S.loc==id){if(cur!='sea')go('fish');return}if(!g.ok)return toast(g.why);if(g.cost){if(S.money<g.cost)return toast('ما عندك فلوس ديزل');S.money-=g.cost}
 S.loc=id;S.mark=null;if(cur=='fish')renderTrip();S.fishing=false;resetFS();save();toast(s.shore?`وصلت ${s.n} بالسيارة`:`وصلت ${s.n} · ${fmt(g.dist,1)} ميل`);renderPlayer();drawSpots();renderSpot();if(s.z)patrolRoll(.45)}

/* ---------- التبويبات ---------- */
let cur='sea';
function go(t){cur=t;document.querySelectorAll('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.t==t));document.querySelectorAll('section.tab').forEach(s=>s.classList.toggle('on',s.id=='t-'+t));renderTab()}
$('tabs').onclick=e=>{const b=e.target.closest('button');if(b)go(b.dataset.t)};
function renderTab(){({sea:()=>{drawSpots();renderSpot();renderMarks()},fish:()=>{renderFish();renderTrip()},species:renderSpecies,bait:renderBait,boat:renderBoat,shop:renderShop,market:renderMarket,char:renderChar,law:renderLaw,design:renderDesign})[cur]()}
function refresh(){save();renderPlayer();renderTab()}

/* ---------- الحداقة ---------- */
const FS={st:'idle'};
function resetFS(){FS.st='idle';FS.msg='';cancelAnimationFrame(FS.raf)}
function methodsAvail(){const sp=spot(),o=[];o.push('k');if(S.inv.rod_s)o.push('s');if(atSea()&&sp&&!sp.shore){if(S.inv.rod_t)o.push('t');if(S.inv.rod_j)o.push('j')}return o}
/* الييم المتوفرة لكل طريقة: الخيط طبيعي بس · السنارة طبيعي وميرور وجق · التشخيط ميرور · الجق جق */
function baitsAvail(m){const o=[];
 if(m=='k'||m=='s')for(const b of BAITS.filter(b=>!b.art))for(const lv of ['l','d','c']){if(lv=='l'&&!b.live||lv=='d'&&!b.dead||lv=='c'&&!b.cut)continue;const k=b.k+'_'+lv;if(baitStock(k)>0)o.push(k)}
 for(const [k,n] of Object.entries(S.bait)){if(n<=0)continue;const bi=baitInfo(k);if(!bi||!bi.art)continue;if(m=='t'&&bi.k!='mir'||m=='j'&&bi.k!='jig'||m=='k')continue;o.push(k)}
 return o}
const lureTxt=bi=>bi.k=='mir'?`ميرور ${bi.sz} سم · ${(byId(LCOL,bi.col,'k')||{n:''}).n} · ${(byId(MIR_DV,bi.dv,'k')||{n:''}).n}`:`جق ${bi.g} غ · ${bi.sz} سم · ${(byId(LCOL,bi.col,'k')||{n:''}).n}`;
const baitName=k=>{const bi=baitInfo(k);if(!bi)return'—';const b=bi.b;if(b.art)return lureTxt(bi);if(bi.live)return b.nl||b.n+' (حي)';if(bi.cut)return b.nc||b.n+' (مقطع)';return b.nd||(b.live?b.n+' (ميت)':b.n)};
/* رسمة الميرور والجق والبورد بمقاسهم (سم → px) */
function lureSVG(bi,px){const c=byId(LCOL,bi.col,'k')||LCOL[0],id='g'+Math.random().toString(36).slice(2,7);
 const tr=(x,y)=>`<g stroke="#8a949a" stroke-width="1.2" fill="none"><path d="M${x} ${y} v5"/><path d="M${x-3} ${y+5} q3 5 6 0 M${x} ${y+5} v4"/></g>`;
 if(bi.k=='mir'){const L=bi.sz*px,H=L*.24,lip=(.08+bi.dv*.02)*L,ang=bi.dv<=1?62:bi.dv<=3?45:bi.dv<=6?32:22,w=L+lip+10,h=H+lip*Math.sin(ang*Math.PI/180)+16,x0=4,y0=6;
  const lx=x0+L+lip*Math.cos(ang*Math.PI/180),ly=y0+H*.65+lip*Math.sin(ang*Math.PI/180);
  return`<svg width="${w.toFixed(0)}" height="${h.toFixed(0)}" viewBox="0 0 ${w.toFixed(1)} ${h.toFixed(1)}" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.b}"/><stop offset=".55" stop-color="${c.a}"/><stop offset="1" stop-color="${c.a}"/></linearGradient></defs>
  <path d="M${x0+L*.98} ${y0+H*.62} L${lx} ${ly} L${lx-4} ${ly-3} Z" fill="rgba(220,235,240,.55)" stroke="#9fb3bb"/>
  <path d="M${x0} ${y0+H*.5} L${x0+L*.12} ${y0+H*.15} Q${x0+L*.6} ${y0-H*.05} ${x0+L} ${y0+H*.45} Q${x0+L*.6} ${y0+H*1.05} ${x0+L*.12} ${y0+H*.85} Z" fill="url(#${id})" stroke="#2b3238" stroke-width=".8"/>
  <circle cx="${x0+L*.86}" cy="${y0+H*.4}" r="${Math.max(1.6,H*.13)}" fill="#fff" stroke="#222" stroke-width=".6"/><circle cx="${x0+L*.865}" cy="${y0+H*.4}" r="${Math.max(.8,H*.06)}" fill="#111"/>
  ${tr(x0+L*.62,y0+H*.92)}${tr(x0+L*.18,y0+H*.8)}</svg>`}
 const L=bi.sz*px,H=Math.max(5,L*.15*Math.sqrt(bi.g/(bi.sz*6))),w=L+14,h=H+24,x0=10,y0=12;
 return`<svg width="${w.toFixed(0)}" height="${h.toFixed(0)}" viewBox="0 0 ${w.toFixed(1)} ${h.toFixed(1)}" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.b}"/><stop offset="1" stop-color="${c.a}"/></linearGradient></defs>
  <path d="M${x0} ${y0+H/2} Q${x0+L*.15} ${y0} ${x0+L*.55} ${y0} Q${x0+L} ${y0+H*.1} ${x0+L} ${y0+H/2} Q${x0+L} ${y0+H*.9} ${x0+L*.55} ${y0+H} Q${x0+L*.15} ${y0+H} ${x0} ${y0+H/2} Z" fill="url(#${id})" stroke="#2b3238" stroke-width=".8"/>
  <circle cx="${x0+L*.88}" cy="${y0+H*.42}" r="${Math.max(1.4,H*.18)}" fill="#fff" stroke="#222" stroke-width=".5"/>
  <path d="M${x0+L} ${y0+H/2} h4" stroke="#bbb"/><path d="M${x0+L+4} ${y0+H/2} q-6 6 -2 12 q4 3 6 -2" stroke="#c9ced2" stroke-width="1.3" fill="none"/></svg>`}
function boardSVG(b){const s=b.k=='S'?.7:b.k=='M'?1:1.35,W=Math.round(70*s),H=Math.round(34*s);
 return`<svg width="${W+10}" height="${H+10}" viewBox="0 0 ${W+10} ${H+10}" aria-hidden="true"><g transform="translate(5 5) rotate(-12 ${W/2} ${H/2})"><rect x="0" y="${H*.25}" width="${W}" height="${H*.5}" rx="${H*.25}" fill="#e2533b" stroke="#7a2416"/><rect x="${W*.2}" y="${H*.25}" width="${W*.6}" height="${H*.1}" fill="#ffd34d"/><circle cx="${W*.15}" cy="${H/2}" r="2.4" fill="#fff" stroke="#333"/><circle cx="${W*.85}" cy="${H/2}" r="2.4" fill="#fff" stroke="#333"/></g></svg>`}
/* رسمة الميدار بمقاسه (mm → px) */
function hookSVG(mm,px,col){const L=mm*px,g=L*.42,w=g+L*.16+6,h=L+6,x=w-g-L*.08-3,y=3+L*.08;
 return`<svg width="${w.toFixed(0)}" height="${h.toFixed(0)}" viewBox="0 0 ${w.toFixed(1)} ${h.toFixed(1)}" aria-hidden="true"><g fill="none" stroke="${col||'#3a4750'}" stroke-width="${Math.max(1.1,L*.045).toFixed(2)}" stroke-linecap="round"><circle cx="${x}" cy="${y}" r="${(L*.06+.8).toFixed(1)}"/><path d="M${x} ${y+L*.07} V${(3+L*.72).toFixed(1)} A${g/2} ${g/2} 0 0 0 ${x+g} ${(3+L*.72).toFixed(1)} V${(3+L*.5).toFixed(1)}"/><path d="M${x+g} ${(3+L*.5).toFixed(1)} l${(-L*.07).toFixed(1)} ${(L*.09).toFixed(1)}"/></g></svg>`}
/* رسمة الترديعة */
function rigSVG(r){const W=128,H=150,bed=138,C=64;let g='';const line=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c||'#e8eef0'}" stroke-width="${w||1.4}" stroke-linecap="round"/>`;
 const sink=(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="5" ry="8" fill="#6b7780" stroke="#2b3238"/>`;
 const hook=(x,y,c)=>`<path d="M${x} ${y} v7 a4 4 0 0 0 8 0 v-3" fill="none" stroke="${c||'#d9dde0'}" stroke-width="1.6"/><circle cx="${x+4}" cy="${y+10}" r="3.4" fill="#f2a07b"/>`;
 const wireC='#9aa6ad',ldr=r.wire?wireC:'#e8eef0';
 if(r.k=='tafahi'){g+=line(`M${C} 0 Q ${C+10} 50 ${C+30} 92`)+hook(C+28,90)+`<path d="M18 60 h26 m-6 -4 l6 4 l-6 4" stroke="#7fd3e0" fill="none" stroke-width="1.4"/><text x="31" y="54" fill="#7fd3e0" font-size="10" text-anchor="middle">الماية</text>`}
 else if(r.k=='allaq'||r.k=='msymA'){g+=line(`M${C} 0 V${bed-9}`)+sink(C,bed-8);[70,100].forEach(y=>{g+=line(`M${C} ${y} h22`,ldr,r.wire?2:1.4)+hook(C+22,y)})}
 else{const sy=bed-8;if(r.lead==0){g+=line(`M${C} 0 V${sy-8}`)+sink(C,sy-10)+line(`M${C} ${sy-2} V${sy+2}`)+hook(C,sy+1)}
  else{const L=r.lead<.3?22:r.lead<1?44:84,ey=r.lead>1?sy-34:sy-6;g+=line(`M${C-34} 0 V${sy-8}`)+sink(C-34,sy-6)+`<circle cx="${C-34}" cy="${sy-18}" r="2.4" fill="#f2c14e"/>`;
   g+=line(`M${C-34} ${sy-18} Q ${C-34+L*.55} ${r.lead>1?sy-14:sy-16} ${C-34+L} ${ey}`,ldr,r.wire?2:1.4)+hook(C-34+L,ey)}}
 return`<svg class="rigsvg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${r.n}"><rect width="${W}" height="${bed}" fill="#0f5566"/><rect y="${bed}" width="${W}" height="${H-bed}" fill="#c9b48a"/>${g}</svg>`}
const ozTxt=s=>s?`رقم ${s.n} (~${s.g} غ)`:'بدون';
function renderFish(){const sp=spot(),st=$('setup');
 if(!sp){$('fishWhere').textContent='أنت بالمرسى';st.innerHTML='<p>اختار مكان من الخريطة وروح له.</p>';$('fc').innerHTML='';$('stage').innerHTML='';$('gearRead').innerHTML='';return}
 $('fishWhere').textContent='الحداقة: '+sp.n;sceneStart();renderDaily();
 const ms=methodsAvail();if(!ms.includes(S.set.m))S.set.m='k';const bs=baitsAvail(S.set.m);if(!bs.includes(S.set.bait))S.set.bait=bs[0]||'';
 if(!S.lines.includes(S.set.line))S.set.line=S.lines[0];
 const biS=baitInfo(S.set.bait),art=!!(biS&&biS.art),handM=(S.set.m=='k'||S.set.m=='s')&&!art;
 const boards=BOARDS.filter(b=>S.inv['bd_'+b.k]>0);if(S.set.board&&!boards.some(b=>b.k==S.set.board))S.set.board='';if(S.set.wire&&!has('sim'))S.set.wire=0;
 const rigs=RIGS.filter(r=>!r.wire||has('sim'));if(!rigs.some(r=>r.k==S.set.rig))S.set.rig='rakT';const rg=rigOf();
 const hooks=HOOKS.filter(h=>S.inv['h_'+h.n]>0);if(!hooks.some(h=>h.n==S.set.hook))S.set.hook=hooks.length?hooks[Math.floor(hooks.length/2)].n:'';
 const sinks=SINKS.filter(z=>S.inv['sk_'+z.k]>0&&z.oz>=rg.sink[0]&&z.oz<=rg.sink[1]);
 if(rg.k=='tafahi'){if(S.set.sink!='0'&&!sinks.some(z=>z.k==S.set.sink))S.set.sink='0'}else if(!sinks.some(z=>z.k==S.set.sink))S.set.sink=sinks.length?sinks[0].k:'';
 const dis=FS.st!='idle'?'disabled':'';
 const sel=(id,lab,opts,v)=>`<div><label>${lab}</label><select id="${id}" ${dis}>${opts.map(o=>`<option value="${o[0]}" ${o[0]==v?'selected':''}>${o[1]}</option>`).join('')}</select></div>`;
 const seg=`<div class="seg" role="group" aria-label="طريقة الحداق">${ms.map(k=>`<button class="${S.set.m==k?'on':''}" data-m="${k}" ${dis}><b>${k=='k'?'الخيط اليدوي':METHODS[k].n}</b><span>${METHODS[k].d}</span></button>`).join('')}</div>`;
 const c=chances(now(),sp);
 const hk=byId(HOOKS,S.set.hook,'n');
 st.innerHTML=seg+`<div class="setgrid">`
  +sel('sB',S.set.m=='t'||S.set.m=='j'?'الييمة الصناعية':'الييمة',bs.length?bs.map(k=>[k,baitName(k)+' ×'+baitStock(k)]):[['','ما عندك']],S.set.bait)
  +(art&&S.set.m=='t'?sel('sD','البورد',[['','بدون بورد']].concat(boards.map(b=>[b.k,`${b.n} · ينزّل ~${b.dv} م`])),S.set.board||''):'')
  +(art&&has('sim')?sel('sW','القايد',[['0','نايلون'],['1','سيم (للسمك اللي يقص)']],S.set.wire?'1':'0'):'')
  +(handM?sel('sR','الترديعة',rigs.map(r=>[r.k,r.n]),S.set.rig):'')
  +sel('sL','الخيط (نمرة)',S.lines.slice().sort((a,b)=>a-b).map(n=>[n,`${n} · ${(n/100).toFixed(2)} مم · يشيل ${Math.round(strength(n))} كغ`]),S.set.line)
  +(handM?sel('sH','الميدار',hooks.length?hooks.map(h=>[h.n,`${h.n} · ${h.mm} مم ×${S.inv['h_'+h.n]}`]):[['','ما عندك']],S.set.hook):'')
  +(handM?sel('sS','البلد',(rg.k=='tafahi'?[['0','بدون']]:[]).concat(sinks.map(z=>[z.k,ozTxt(z)+' ×'+S.inv['sk_'+z.k]])).concat(sinks.length||rg.k=='tafahi'?[]:[['','ما عندك وزن يناسب']]),S.set.sink):'')
  +`</div>`
  +(handM?`<div class="rigview">${rigSVG(rg)}<div><b>${rg.n}</b><p class="small" style="margin:2px 0 6px">${rg.d}. الييمة ${ZONEN[rg.pos]}${rg.hooks>1?` · ${rg.hooks} ميادير`:''}${rg.wire?' · سيم عند الميدار':''}</p>${hk?(()=>{const px=Math.min(2.6,120/hk.mm);return`<div class="hookbox">${hookSVG(hk.mm,px)}<div class="small"><b>ميدار ${hk.n}</b><br>طوله ~${hk.mm} مم<br>يتحمل ~${Math.round(hk.str)} كغ<div class="ruler"><i style="width:${(10*px).toFixed(1)}px"></i>1 سم</div></div></div>`})():''}</div></div>`:'')
  +(art?(()=>{const px=Math.min(9,150/biS.sz),run=lureRun(sp,S.set,biS),bd=S.set.board&&byId(BOARDS,S.set.board,'k');return`<div class="rigview" style="flex-wrap:wrap"><div class="hookbox" style="flex-direction:column;align-items:flex-start;max-width:100%;overflow:hidden">${lureSVG(biS,px)}<div class="ruler"><i style="width:${px.toFixed(1)}px"></i>1 سم</div></div><div style="min-width:0;flex:1 1 180px"><b>${lureTxt(biS)}</b><p class="small" style="margin:2px 0 6px">${biS.k=='mir'?`${S.set.m=='t'?'ورا الطراد':'ترميها وتلفها'}: تمشي على ~${fmt(run.R,1)} م${bd?` (اللسان ${biS.dv} + ${bd.n} ${bd.dv})`:''} والقاع ~${fmt(run.D,1)} م${run.hit?' · <b>تضرب القاع</b>':''}`:`ينزل للقاع ${fmt(run.D,1)} م وترقّصه`}</p>${bd?`<div class="hookbox">${boardSVG(bd)}<div class="small"><b>${bd.n}</b><br>يبيله خيط ${bd.line} وفوق</div></div>`:''}</div></div>`})():'')
  +`<div class="cond"><span>العمق عند ييمتك <b>~${fmt(c.D,1)} م</b></span><span>جرة الماية <b>${fmt(c.kn,1)} عقدة</b></span>${art&&biS.k=='jig'?(()=>{const need=jigNeed(sp),r=biS.g/need;return`<span>الجق المطلوب <b>~${Math.round(need/10)*10} غ</b> · عندك <b>${biS.g} غ</b> <i class="${r<.6?'bad':r>3.5?'warn':'ok'}">${r<.6?'خفيف':r<1?'على الحد':r>3.5?'ثقيل':'مضبوط'}</i></span>`})():''}${handM&&rg.k!='tafahi'?`<span>البلد المطلوب <b>~${fmtOz(c.need).replace('بلد ','رقم ')}</b> · عندك <b>${c.oz?sinkBy(S.set.sink).n:'بدون'}</b> <i class="${c.ratio<.6?'bad':c.ratio>2.4?'warn':'ok'}">${c.ratio<.6?'خفيف':c.ratio<1?'على الحد':c.ratio>2.4?'ثقيل':'مضبوط'}</i></span>`:''}</div>`;
 st.querySelectorAll('select').forEach(el=>el.onchange=()=>{const v=el.value;({sB:()=>S.set.bait=v,sD:()=>S.set.board=v,sW:()=>S.set.wire=+v,sR:()=>S.set.rig=v,sL:()=>S.set.line=+v,sH:()=>S.set.hook=v,sS:()=>S.set.sink=v})[el.id]();save();renderFish()});
 st.querySelectorAll('.seg button').forEach(b=>b.onclick=()=>{S.set.m=b.dataset.m;save();renderFish()});
 $('setupNote').innerHTML=(S.set.m=='k'?'الخيط اليدوي: تحس بالنبرة على صبعك وتلحق تشبك أسرع، بس من السيف ما ترميه بعيد. ':S.set.m=='s'?'السنارة: ترمي أبعد من السيف وتوصل الغزير، والقصبة تمتص الضربة، بس النبرة توصلك أخف وما ترمي بلد فوق 5. ':'')+(S.set.m=='t'?'التشخيط: الطراد يمشي 5–6 عقدة (10–12 كم/س) والميرور وراه. رقم لسانه يحدد كم يغوص، والبورد ينزّله أعمق. والچنعد كل سنة يضرب على لون. ':'')+(S.set.m=='j'?'الجق: نزّله للقاع وارفعه بإيقاع، والضربة على النزلة. وزنه لازم يغلب العمق والماية. ':'')+(S.set.m=='s'&&art?'ترمي الييمة الصناعية وتلفها. ':'')+(baitInfo(S.set.bait)&&baitInfo(S.set.bait).live&&atSea()&&!has('mhaya')?'<b>الييمة الحية بتموت بالطراد بدون محاياة.</b> ':'')+(sp.shore&&!S.lic.lic_hawi?'<b>ما عندك تصريح صيد من الساحل</b> (مجاني من الدكان، والدورية تخالف بدونه). ':'')+(!has('sim')?'المسيم يبيله سيم من الدكان. ':'');
 $('fcTime').textContent=`· ${c.label}`;
 $('fc').innerHTML='<tr><th>السمكة</th><th>الاحتمال</th><th>ليش</th></tr>'+c.list.filter(x=>x.c>0).slice(0,12).map(x=>`<tr><td><b>${x.f.n}</b></td><td class="c"><div class="bar"><i style="width:${Math.max(2,Math.round(x.p*100))}%"></i></div><span class="small">${(x.p*100).toFixed(x.p<.01?1:0)}%</span></td><td class="why">${x.why.slice(0,4).join(' · ')}</td></tr>`).join('')+(c.list.filter(x=>x.c>0).length?'':'<tr><td colspan="3">ما في سمك ينبر على هالعدة هني. غيّر الييمة أو الطريقة.</td></tr>');
 renderGearRead(c,sp);renderStage()}
/* قراءة العدة لسمكة وحدة: كل عامل وكم يأثر */
function renderGearRead(c,sp){const box=$('gearRead');if(!box)return;
 if(!S.target||!FISH.some(f=>f.id==S.target))S.target=(c.list.find(x=>x.c>0&&!x.f.by)||{f:FISH[0]}).f.id;
 const f=byId(FISH,S.target),x=c.list.find(y=>y.f.id==f.id)||{fx:{},p:0},biS=baitInfo(S.set.bait),art=!!(biS&&biS.art),handM=(S.set.m=='k'||S.set.m=='s')&&!art,sg=suggest(f,sp);
 const ix=FISH.slice().sort((a,b)=>a.n.localeCompare(b.n,'ar'));
 const row=(lab,v,txt)=>{if(v==null)return'';const cls=v>=1.15?'ok':v>=.8?'':v>=.5?'warn':'bad';const w=Math.round(cl(v/1.6,0,1)*100);
  return`<tr><td>${lab}</td><td style="width:84px"><div class="bar ${cls}"><i style="width:${Math.max(3,w)}%"></i></div></td><td class="small">×${fmt(v,2)} ${txt||''}</td></tr>`};
 const hk=hookIx(S.set.hook),lo=f.hk[0],hi=f.hk[1];
 box.innerHTML=`<h3>قراءة العدّة</h3><div class="setgrid" style="grid-template-columns:1fr"><div><label>السمكة اللي تبيها</label><select id="tgt">${ix.map(y=>`<option value="${y.id}" ${y.id==f.id?'selected':''}>${y.n}</option>`).join('')}</select></div></div>
 <p class="small" style="margin:6px 0">نصيبها من كل نبرة الحين: <b>${(x.p*100).toFixed(x.p<.01?1:0)}%</b>. الحسبة كلها من عدتك ومكانك ووقتك، والحظ بس بالأخير.</p>
 <table class="fc">${row('الطريقة',x.fx.method)}${handM?row('الترديعة',x.fx.rig,`${ZONEN[rigOf().pos]} · هي تاكل ${ZONEN[f.z]}`):''}${row('الخيط',x.fx.line,`نمرة ${S.set.line}`)}${handM?row('الميدار',x.fx.hook,`${S.set.hook} · المناسب ${HOOKS[lo].n}–${HOOKS[hi].n}`):''}${handM?row('البلد',x.fx.sink,rigOf().k=='tafahi'?'طفاحي':`رقم ${c.oz?sinkBy(S.set.sink).n:'0'} · يبيله ${fmtOz(c.need).replace('بلد ','رقم ')}`):''}${row('الييمة',x.fx.bait,baitName(S.set.bait))}${art?row('حجم الييمة',x.fx.size,`${biS.sz} سم · يناسبها ~${Math.round(Math.max(4,(f.L?f.L[1]:60)*.11))} سم`)+row('اللون',x.fx.color,`${byId(LCOL,biS.col,'k').n} · ${clarity(sp,weather(now()))=='m'?'ماية عكرة':'ماية صافية'} · ${PARTN[dayPart(now())]}`)+(biS.k=='mir'?row('عمق الغوص',x.fx.layer,`تمشي ~${fmt(lureRun(sp,S.set,biS).R,1)} م · هي ${f.lay=='s'?'فوق (0–5 م)':f.lay=='u'?'من 2 لين 10 م':f.lay=='m'?'بنص الماية':'عند القاع'}`):row('وزن الجق',x.fx.wt,`${biS.g} غ`)):(x.fx.size!=null&&x.fx.size<1?row('حجم الييمة',x.fx.size,`${fmt(biS.sz,0)} سم`):'')}${row('العمق',x.fx.depth,`ييمتك ~${fmt(c.D,1)} م · هي ${f.dep[0]}–${f.dep[1]} م`)}${row('الماية',x.fx.tide,`جرة ${fmt(c.kn,1)} عقدة`)}</table>
 <div class="note" style="margin-top:8px"><b>العدّة المقترحة لـ${f.n}:</b> ${sg.m=='k'?'الخيط اليدوي':'السنارة'} · ${sg.rig.n} · خيط ${sg.line} · ميدار ${sg.hk[0]}–${sg.hk[1]} · ${sg.sk?`بلد رقم ${sg.sk.n}`:'بدون بلد'} · ${sg.bait.join(' أو ')||'—'}${f.lv>=1.3?' (حية أحسن)':''}${sg.lure?`<br><b>أو</b> ${sg.lure.txt}`:''}</div>`;
 $('tgt').onchange=e=>{S.target=e.target.value;save();renderFish()}}
function renderStage(){const g=$('stage');
 const snd=`<button class="snd" onclick="sndToggle()" aria-label="الصوت">${S.mute?'🔇 بدون صوت':'🔊 صوت'}</button>`;
 if(FS.st=='idle'){g.innerHTML=snd+(S.seen&&S.seen.guide?'':`<div class="note" style="color:#333;margin:30px 0 8px"><b>النوخذة يقول لك:</b> ١. اختار الييمة والترديعة، و«قراءة العدّة» تقول لك وش ناقص. ٢. نزّل وانطر النبرة: الخيط يرجف وتسمع طقة. ٣. اشبك على طول. ٤. اكرب عليه، وإذا ركضت فك إيدك. <button class="btn sm" onclick="S.seen.guide=1;save();renderStage()">فهمت</button></div>`)+`<div class="big">جاهز</div><p style="text-align:center;opacity:.85">${FS.msg||'جهّز عدتك ونزّل الخيط.'}</p><button class="pull" id="drop">نزّل الخيط</button>`;$('drop').onclick=startDrop;return}
 if(FS.st=='wait'){g.innerHTML=`<div class="big">ننطر النبرة…</div><p style="text-align:center;opacity:.85" id="wt">${FS.note||''}</p><button class="btn alt" id="lift" style="display:block;margin:20px auto 0">شيل الخيط</button>`;$('lift').onclick=()=>{endSession('شلت الخيط.')};return}
 if(FS.st=='bite'){g.innerHTML=`<div class="big" style="color:#f2c14e">${FS.big||'نبرة!'}</div><p style="text-align:center">${FS.cue}</p><button class="pull" id="strike">اشبك!</button>`;$('strike').onpointerdown=strike;return}
 if(FS.st=='fight'){g.innerHTML=`<div class="big" id="fmsg">مشبوكة!</div><div class="small" style="color:#cfe">الشد على الخيط (الخط الأبيض = يشيل ${Math.round(FS.G)} كغ)</div><div class="meter t"><i id="mT"></i><b style="right:${100/1.3}%"></b></div><div class="small" style="color:#cfe">الخيط بالماية: <span id="mLn"></span></div><div class="meter"><i id="mL"></i></div><div class="small" style="color:#cfe">تعب السمكة</div><div class="meter"><i id="mS" style="background:#f2c14e"></i></div><button class="pull" id="pull">اكرب عليه (اضغط وخلّك ماسك)</button><p class="small" style="color:#cfe;text-align:center">إذا ركضت خلّها تاخذ (فك إيدك). إذا الخيط ارتخى وايد تفلت.</p>`;
  const b=$('pull');const on=e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(_){};FS.hold=1;b.classList.add('on')},off=()=>{FS.hold=0;b.classList.remove('on')};b.onpointerdown=on;b.onpointerup=off;b.oncontextmenu=e=>e.preventDefault();b.onpointercancel=off;return}
 if(FS.st=='result')g.innerHTML=FS.html}
function startDrop(){const sp=spot(),set=S.set;if(!sp)return;
 if(!sp.shore&&!atSea())return toast('هذا مكان بحر: تحتاج طرادك بالماية');
 if(sp.shore&&atSea())return toast('أنت بالطراد');
 const bi=baitInfo(set.bait);if(!bi||!baitStock(set.bait))return toast('ما عندك ييمة: من تبويب الييم');
 const art=bi.art,handM=(set.m=='k'||set.m=='s')&&!art,rg=rigOf();
 const bd=art&&set.m=='t'&&set.board&&byId(BOARDS,set.board,'k');if(bd&&set.line<bd.line)return toast(`${bd.n} يبيله خيط ${bd.line} وفوق: الخيط ${set.line} ينقطع من جرته`);
 if(handM&&(S.inv['h_'+set.hook]||0)<rg.hooks)return toast(rg.hooks>1?`العلاق يبيله ${rg.hooks} ميادير ${set.hook}: من الدكان`:'خلصت الميادير: من الدكان');
 if(handM&&rg.k!='tafahi'&&!S.inv['sk_'+set.sink])return toast('ما عندك بلد يناسب هالترديعة: من الدكان');
 if(handM&&rg.wire&&!has('sim'))return toast('المسيم يبيله سيم: من الدكان');
 if(atSea()&&weather(now()).wind>boat().maxW)return toast('البحر خشن: ارجع');
 sndInit();sfx('drop');SC.seed=Math.random()*10;S.fishing=true;const c=chances(now(),sp);FS.c=c;FS.st='wait';FS.t0=performance.now();FS.wait=Math.min(-Math.log(Math.random()+1e-9)/c.rate,95)*1000;FS.note=c.label;
 const rocky=['r','c','w'].includes(sp.bot);FS.snag=handM&&rocky?.006*rg.snag*(c.ratio<.6?1.7:c.ratio>3?1.4:1):art?(bi.k=='mir'?(lureRun(sp,set,bi).hit?(rocky?.02:.006):0):rocky?.004:0):0;
 renderFish();loop()}
function pick(list){let r=Math.random()*list.reduce((a,x)=>a+x.c,0);for(const x of list){r-=x.c;if(r<=0)return x.f}return list[0].f}
function useBait(){const k=S.set.bait,bi=baitInfo(k);if(bi&&!bi.art)baitTake(k)}
function loseRig(art){if((S.set.m=='k'||S.set.m=='s')&&!art){const rg=rigOf(),hk='h_'+S.set.hook,sk='sk_'+S.set.sink;S.inv[hk]=Math.max(0,(S.inv[hk]||0)-rg.hooks);if(sinkOz())S.inv[sk]=Math.max(0,(S.inv[sk]||0)-1)}if(art)S.bait[S.set.bait]=Math.max(0,(S.bait[S.set.bait]||0)-1)}
function loop(){cancelAnimationFrame(FS.raf);let last=performance.now();
 const step=t=>{const dt=Math.min(.05,(t-last)/1000);last=t;
  if(FS.st=='wait'){const el=(t-FS.t0)/1000;const w=$('wt');if(w)w.textContent=`${FS.note} · ${Math.round(el)} ث`;
   if(FS.snag&&Math.random()<dt*FS.snag){const ab=baitInfo(S.set.bait);loseRig(ab.art);useBait();if(ab.art)return endSession(ab.k=='mir'?`${lureTxt(ab)} ضرب القاع وعلق بالصخر وانقطع. خفّف الغوص أو شيل البورد.`:`الجق علق بالصخر وانقطع.`);const r=rigOf();return endSession(`علقت الترديعة بالقاع وانقطع الخيط. ${FS.c.ratio<.6?'البلد خفيف والماية دحرجته على الصخر.':r.lead>1?'ركة الباع على الصخر تعلق: الركة الصغيرة أسلم.':FS.c.ratio>3?'البلد الثقيل يغرز بالصخر.':'الصخر ياكل العدة.'}`)}
   if(t-FS.t0>FS.wait){if(FS.wait>=95000){useBait();return endSession('ما في نبر. غيّر الييمة أو الترديعة أو المكان، أو انطر الماية.')}
    FS.f=pick(FS.c.list.filter(x=>x.c>0));FS.st='bite';FS.bt=t;FS.win=(FS.f.wary>.7?.9:1.3)*1000*(S.set.m=='k'?1.25:1)*(FS.c.ratio>3?.8:1);const strong=FS.f.wary<=.7;FS.big=strong?'يضرب!':'ينبر!';FS.cue=S.set.m=='j'?'ثقل على النزلة!':S.set.m=='t'||baitInfo(S.set.bait).art?'القصبة انحنت!':strong?(S.set.m=='k'?'ضربة قوية على صبعك!':'القصبة انحنت!'):(S.set.m=='k'?'نبرة خفيفة على الخيط…':'رأس القصبة يرجف…');
    sfx(strong?'bite':'tick');buzz(strong?[60,40,90]:25);
    if(S.set.m=='t'&&Math.random()<.55){return hook()}renderStage()}}
  else if(FS.st=='bite'){if(t-FS.bt>FS.win){useBait();FS.st='wait';FS.t0=t;FS.wait=Math.min(-Math.log(Math.random()+1e-9)/FS.c.rate,95)*1000;FS.note=baitInfo(S.set.bait).art?'ضرب وما شبك. كمّل':'سرق الييمة وراح. نزّلنا غيرها';if(!baitStock(S.set.bait))return endSession('سرق الييمة وخلصت ييمتك.');renderStage()}}
  else if(FS.st=='fight')fightStep(dt);
  if(FS.st!='idle'&&FS.st!='result')FS.raf=requestAnimationFrame(step)};
 FS.raf=requestAnimationFrame(step)}
function strike(){if(FS.st!='bite')return;hook()}
/* الحجم: الطول أول، والوزن منه. كل ما قرب من الأقصى صار أندر، والميدار الكبير يطفّش الصغير */
function sampleSize(f){if(f.by){const w=+(f.w[0]+Math.random()*(f.w[1]-f.w[0])).toFixed(1);return{W:w,L:0}}
 if(!f.L){const w=sampleW0(f);return{W:w,L:Math.round(Math.cbrt(w*1000/(f.a||.012)))}}
 let u0=0;const bi=baitInfo(S.set.bait);
 if(bi&&bi.art)u0=cl(Math.log(bi.sz/(.2*f.L[0]))/Math.log(4),0,1)*.45;           // الييمة الصناعية الكبيرة تجيب الكبير
 else{if(f.hk&&(S.set.m=='k'||S.set.m=='s')){const ix=hookIx(S.set.hook),[lo,hi]=f.hk;u0=cl((ix-lo)/Math.max(1,hi-lo),0,1)*.45}
  if(bi&&bi.sz)u0=Math.max(u0,cl(Math.log(bi.sz/(.15*f.L[0]))/Math.log(4),0,1)*.3)}   // والطبيعية الكبيرة بعد
 const r=Math.random(),u=u0+(1-u0)*(1-Math.pow(1-r,1/3.2));             // كثافة تنزل لين الأقصى
 const L=f.L[0]+u*(f.L[1]-f.L[0]);let W=f.la*Math.pow(L,f.lb)*(1+(Math.random()-.5)*.1);W=cl(W,f.W[0],f.W[1]);
 return{L:Math.round(L),W:+W.toFixed(W<1?3:2)}}
const fishName=(f,W)=>f.stage&&W<f.stage[0]?f.stage[1]:f.n.split(' (')[0];
function sampleW0(f){let w=Math.sqrt(f.w[0]*f.w[1])*Math.exp((Math.random()+Math.random()+Math.random()-1.5)*.6);return+cl(w,f.w[0]*.3,f.w[2]).toFixed(2)}
function hook(){const f=FS.f;useBait();const SZ=sampleSize(f),W=SZ.W,k=.6+.15*(f.fi||3),sp=spot();
 const rg=rigOf(),bi=baitInfo(S.set.bait),art=!!(bi&&bi.art),handM=(S.set.m=='k'||S.set.m=='s')&&!art;
 Object.assign(FS,{st:'fight',W,L:SZ.L,P:3.2*k*Math.pow(W,.67),G:strength(S.set.line),rod:S.set.m=='s'?1.12:1,S:1,run:0,ln:S.set.m=='t'?30+lureRun(sp,S.set,bi).R:Math.max(4,baitDepth(sp,S.set.m)+4+(sp.shore&&S.set.m=='s'?25:0)+(art&&S.set.m=='s'?20:0)),slack:0,over:0,hov:0,ft:0,hold:0,cut:0});
 FS.ln0=FS.ln;FS.hs=handM?(byId(HOOKS,S.set.hook,'n')||HOOKS[7]).str:art?(bi.k=='jig'?6+.12*bi.g:3+1.4*bi.sz):999;FS.teeth=f.teeth&&!(handM&&rg.wire)&&!(art&&S.set.wire)&&S.set.line<70;FS.den=f.den&&['r','c','w'].includes(sp.bot)?(rg.lead==0?.7:rg.lead>1?1.5:rg.lead<.3?.8:1):0;renderStage()}
function fightStep(dt){const F0=FS;F0.ft+=dt;
 const sz=cl(Math.sqrt(F0.W/3),.3,1.4);if(F0.run>0)F0.run-=dt;else if(F0.S>.15&&Math.random()<dt*(.12+.33*F0.S)*cl(sz,.5,1.2))F0.run=(.5+1.6*Math.random()*F0.S)*cl(sz,.5,1.3);
 const F=F0.P*(.35+.65*F0.S)*(F0.run>0?1.15:1)*(.9+.2*Math.random());let T;
 if(F0.hold){T=F*(F0.run>0?1.25:.9);const reel=S.inv.reel_e&&atSea()?1.5:1;const inr=1.1*reel*(F0.run>0?.15:1)*cl(1-F/(.95*F0.G),.06,1)*(F0.S<.3?1.3:1);F0.ln-=inr*dt;F0.S=Math.max(0,F0.S-dt*.055*(T/F0.P+.3));F0.slack=0}
 else{T=.08*F;if(F0.run>0)F0.ln+=(.8+1.6*F0.S)*sz*dt;else F0.slack+=dt;F0.S=Math.min(1,F0.S+.012*dt)}
 if(F0.teeth&&F0.run>0&&Math.random()<dt*.6)return lost(`${F0.f.n} قص الخيط بأسنانه. ${baitInfo(S.set.bait).art?'تبيله قايد سيم قدام الييمة (السيم من الدكان)':'تبيله مسيم (ركة أو علاق)'} أو خيط 70 وفوق.`,1);
 if(F0.den&&F0.ft<5&&F0.run>0&&!F0.hold&&Math.random()<dt*1.2*F0.den){if(S.set.line<70)return lost(`لحف بالصخر وخيّش الخيط. لازم تكرب عليه أول ما يشبك، وخيط 70 وفوق${rigOf().lead>1?'، وركة الباع تعطيه مجال: الركة الصغيرة أحسن':''}.`,1);F0.den=0;toast('لحف بالصخر… خيطك ثخين وطلّعته')}
 F0.lastT=T;
 if(T>F0.G*F0.rod){F0.over+=dt;if(F0.over>.25)return lost(`انقطع الخيط! السمكة شدّت ${Math.round(T)} كغ وخيط ${S.set.line} يشيل ${Math.round(F0.G)}${F0.rod>1?' (والقصبة تمتص شوي)':''}.`,1)}else F0.over=Math.max(0,F0.over-dt);
 if(T>F0.hs){F0.hov+=dt;if(F0.hov>.35&&Math.random()<dt*2)return lost(baitInfo(S.set.bait).art?`ميدار الييمة انفتح: يتحمل ~${Math.round(F0.hs)} كغ والسمكة شدّت ${Math.round(T)}. تبيله ييمة أكبر بميدار أقوى.`:`الميدار ${S.set.hook} انفتح: يتحمل ~${Math.round(F0.hs)} كغ والسمكة شدّت ${Math.round(T)}. تبيله ميدار أكبر.`,1)}else F0.hov=Math.max(0,F0.hov-dt);
 if(F0.slack>3.5&&Math.random()<dt*.35)return lost('الخيط ارتخى وايد وفلتت السمكة.');
 if(F0.ln>F0.ln0+55)return lost('سحبت الخيط كله وقطعته.',1);
 if(F0.ln<=1.2){if(F0.W>3&&!has('yaza')&&Math.random()<.5)return lost('وصلت الطراد وطاحت! السمكة فوق 3 كيلو تبيلها اليزة.');return landed()}
 const mT=$('mT');if(mT){mT.style.width=cl(T/F0.G/1.3*100,0,100)+'%';$('mL').style.width=cl(F0.ln/(F0.ln0+20)*100,0,100)+'%';$('mLn').textContent=Math.max(0,F0.ln).toFixed(1)+' م';$('mS').style.width=Math.round((1-F0.S)*100)+'%';$('fmsg').textContent=F0.run>0?'تركض! فك إيدك':T>.85*F0.G*F0.rod?'انتبه! الخيط بينقطع':T>.85*F0.hs?'انتبه! الميدار بينفتح':F0.S<.3?'تعبت… اكرب عليه':'اسحب بهدوء'}}
function lost(msg,cut){if(cut){sfx('snap');buzz(120)}if(cut)loseRig(baitInfo(S.set.bait)&&baitInfo(S.set.bait).b.art);FS.st='result';FS.html=`<div class="big">راحت</div><p style="text-align:center">${msg}</p><button class="pull" id="again">نزّل مرة ثانية</button>`;renderStage();$('again').onclick=()=>{resetFS();renderFish();startDrop()};save();renderPlayer()}
function landed(){const f=FS.f,W=FS.W,cm=FS.L||Math.round(Math.cbrt(W*1000/(f.a||.012))),nm=fishName(f,W),ml=f.meas||'الطول';FS.st='result';sceneSplash();buzz([30,30,30]);
 const AL=albumAdd(f,W,cm)||{},shr=`<button class="btn alt" id="share" title="شارك الصيدة مع ربعك">شارك العلامة</button>`;
 if(f.by||f.prot){FS.catch={f:f.id,w:W,cm,t:now(),prot:1,spot:S.loc};FS.html=`<div class="ccard"><h3 style="margin:0">${nm} · ${W} كغ${cm?` · ${cm} سم`:''}</h3><p>${esc(f.why)}. لازم ترجّعها البحر.</p><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" id="rel">رجّعها للبحر</button><button class="btn red" id="keep">خذها (مخالفة)</button>${shr}</div></div>`;renderStage();$('share').onclick=shareCatch;$('rel').onclick=()=>{gainXP(15);S.stats.released++;dailyHit('rel',f);endSession(`رجّعت ${nm} للبحر. هذا الصح (+15 خبرة).`)};$('keep').onclick=()=>{if(S.box.length&&boxKg()+W>boxCap())return openBag(`${boxName()} ما تشيل ${W} كغ زيادة: ارمِ شي أو رجّعها.`);S.box.push(FS.catch);save();endSession(`خليت ${nm} بالسحارة. إذا فتشوك: ${f.by||'البيئة'}.`);patrolRoll(.5)};return}
 const closed=inSeason(f,now()),small=f.min&&cm<f.min,price=W*f.kd*10;
 FS.catch={f:f.id,w:W,cm,t:now(),closed:closed?1:0,spot:S.loc};
 const xp=Math.round(W*(f.fi||2)*6+5),big=f.W&&W>=f.W[1]*.8;
 const bk=f.bait?(f.bait===1?'meed':f.bait):null,bb=bk&&byId(BAITS,bk,'k'),bForm=bb?(bb.live&&(!atSea()||has('mhaya'))?'_l':bb.dead?'_d':'_l'):'';
 FS.html=`<div class="ccard"><h3 style="margin:0;font-family:var(--display);font-size:22px">${nm}${big?' <span class="tag warm">نادرة بهالحجم</span>':''}${AL.first?' <span class="tag ok">أول مرة تصيدها</span>':''}${AL.rec?' <span class="tag warm">رقمك القياسي الجديد</span>':''}</h3><p class="small" style="margin:0">${nm!=f.n.split(' (')[0]?`${f.n.split(' (')[0]} صغير · `:''}${f.sci}</p>
 <dl class="kv" style="margin:8px 0"><dt>الوزن</dt><dd><b>${W} كغ</b></dd><dt>${ml}</dt><dd><b>${cm} سم</b> · ${f.min?`الحد الأدنى ${f.min} سم ${small?'<span class="tag bad">صغيرة</span>':'<span class="tag ok">قانونية</span>'}`:'ما لها حد أدنى بالقرار'}</dd>${f.L?`<dt>حجمها</dt><dd>من ${f.L[0]} لين ${f.L[1]} سم · ${f.W[0]}–${f.W[1]} كغ</dd>`:''}<dt>القتال</dt><dd>${Math.round(FS.ft)} ثانية</dd><dt>تقريباً بالسوق</dt><dd>${f.kd?ROU(price):'ما تنباع'}</dd><dt>الخبرة</dt><dd>+${small?0:xp}</dd></dl>
 ${closed?`<div class="note">${nm} بموسم الحظر: لازم يرجع.</div>`:''}${small?`<div class="note">صغيرة على الحد القانوني: رجّعها (القرار 222/2020).</div>`:''}<p class="small">${f.say||''}</p>
 <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn ${small||closed?'red':''}" id="keep">خلّها بالسحارة</button><button class="btn alt" id="rel">رجّعها للبحر</button>${bb?`<button class="btn alt" id="asbait">خلّها ييمة${bForm=='_l'?' حية':''}</button>`:''}${shr}${hasGPS()?'<button class="btn alt" id="mkc">احفظ العلامة</button>':''}</div><p class="small" style="margin:6px 0 0">${boxName()}: ${fmt(boxKg(),1)} من ${boxCap()} كغ</p></div>`;
 renderStage();$('share').onclick=shareCatch;if($('mkc'))$('mkc').onclick=()=>{if(markHere(FS.catch))$('mkc').remove()};
 $('keep').onclick=()=>{if(S.box.length&&boxKg()+W>boxCap())return openBag(`${boxName()} ما تشيل ${W} كغ زيادة (${fmt(boxKg(),1)} من ${boxCap()}): ارمِ شي أو رجّعها.`);S.box.push(FS.catch);if(!small&&!closed){gainXP(xp);dailyHit('land',f,W)}S.stats.caught++;S.stats.kg+=W;if(!S.stats.best[f.id]||S.stats.best[f.id]<W)S.stats.best[f.id]=W;endSession(`${nm} ${W} كغ بالسحارة.`);if(small||closed)patrolRoll(.12)};
 $('rel').onclick=()=>{gainXP(small||closed?10:4);S.stats.released++;dailyHit('land',f,W);dailyHit('rel',f);endSession(`رجّعت ${nm} للبحر.`)};
 if(bb)$('asbait').onclick=()=>{dailyHit('land',f,W);const k=bk+bForm;S.bait[k]=(S.bait[k]||0)+1;gainXP(2);endSession(`صار عندك ${baitName(k)} ييمة.`)}}
function endSession(msg){FS.st='idle';FS.msg=msg;S.fishing=false;cancelAnimationFrame(FS.raf);save();renderPlayer();if(cur=='fish')renderFish()}

/* ---------- الأسماك ---------- */
const MON=['ينا','فبر','مار','أبر','ماي','يون','يول','أغس','سبت','أكت','نوف','ديس'];
function renderSpecies(){const k=kw(now()),ms=now(),AB=S.album||{},TR=S.trophy||{};
 $('albumHead').innerHTML=`<b>ألبومك: صدت ${albumCount()} من ${FISH.length}</b>${Object.keys(TR).length?` · ${Object.keys(TR).length} كأس`:''} <span class="small">· الكأس للسمكة اللي توصل 80% من أكبر حجم لها</span>`;
 $('species').innerHTML=FISH.map(f=>{const a=AB[f.id];const best=Object.entries(f.b).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([b])=>byId(BAITS,b,'k').n).join('، ');
  const meth=Object.entries(f.me).filter(x=>x[1]>=.7).map(x=>METHODS[x[0]].n).join('، ');
  const bots=Object.entries(f.bot).filter(x=>x[1]>=1.2).map(x=>BOTN[x[0]]).join('، ');
  return`<div class="card fish"><h4>${f.n}${TR[f.id]?' <span class="tag warm">🏆 كأس</span>':''}</h4><div class="small" style="margin-bottom:2px">${a?`<span class="tag ok">صدتها ${a.n} مرة</span> أكبر وحدة ${a.best} كغ${a.cm?` · ${a.cm} سم`:''}`:'<span class="tag">ما صدتها بعد</span>'}</div><div class="small">${f.sci}${f.unk?' · <span class="tag warn">ما تأكد وش هي</span>':f.est?' · <span class="tag warn">الموسم والييمة تقديري</span>':''}${f.prot?' · <span class="tag bad">محمي: يرجع</span>':''}${f.net?' · <span class="tag warn">صيده بالغزل</span>':''}${inSeason(f,ms)?' <span class="tag bad">محظور الحين</span>':''}</div>
  <div class="months">${f.mo.map((v,i)=>`<i class="${i==k.mo?'now':''}" style="opacity:${(.15+v/2.8).toFixed(2)}" title="${MON[i]}"></i>`).join('')}${MON.map(m=>`<span>${m}</span>`).join('')}</div>
  <dl class="kv"><dt>متى</dt><dd>${f.when}</dd><dt>العمق</dt><dd>${f.dep[0]}–${f.dep[1]} م · ${bots||'أي قاع'}</dd><dt>الطريقة</dt><dd>${meth}</dd><dt>الييمة</dt><dd>${best}${f.lv>=1.3?' · <b>الحي أحسن</b>':''}</dd><dt>الحجم</dt><dd>${f.L?`${f.L[0]}–${f.L[1]} سم${f.meas?` (${f.meas})`:''} · ${f.W[0]}–${f.W[1]} كغ`:`عادي ${f.w[0]}–${f.w[1]} كغ`}${f.stage?` · تحت ${f.stage[0]} كغ اسمه <b>${f.stage[1]}</b>`:''}${f.old?' <span class="tag warn">مو بقائمتك</span>':''}</dd><dt>الحد الأدنى</dt><dd>${f.min?f.min+' سم':'—'}</dd><dt>الخيط</dt><dd>${f.w[1]>6?'70 وفوق':f.w[1]>2.5?'50–60':f.wary>.7?'30–40 رفيع':'35–50'}${f.teeth?' · مسيم':''}</dd><dt>الميدار</dt><dd>${HOOKS[f.hk[0]].n} – ${HOOKS[f.hk[1]].n} · ياكل ${ZONEN[f.z]}</dd><dt>السعر</dt><dd>${f.kd} د.ك/كغ تقريباً</dd></dl><p class="small" style="margin:6px 0 0">${f.say}</p></div>`}).join('')}

/* ---------- الييم ---------- */
function renderBait(){const sp=spot(),T=tideState(now());const canShreeb=sp&&sp.shore&&sp.rocks&&!atSea()&&(T.low||T.h<2.1&&T.d<0);
 S.lb=S.lb||{msz:11,mcol:'sil',mdv:3,jg:60,jsz:11,jcol:'sil'};const lb=S.lb;if(!JIG_SZ[lb.jg].includes(lb.jsz))lb.jsz=JIG_SZ[lb.jg][0];
 const sel=(id,opts,v)=>`<select id="${id}">${opts.map(o=>`<option value="${o[0]}" ${o[0]==v?'selected':''}>${o[1]}</option>`).join('')}</select>`;
 const cols=LCOL.map(c=>[c.k,c.n]),mb={k:'mir',sz:lb.msz,col:lb.mcol,dv:lb.mdv},jb={k:'jig',g:lb.jg,sz:lb.jsz,col:lb.jcol};
 const owned=Object.entries(S.bait).filter(([k,n])=>n>0&&baitInfo(k)&&baitInfo(k).art);
 $('baitList').innerHTML=`<h3>طبيعي <span class="small">18 ييمة</span></h3>`+BAITS.filter(b=>!b.art).map(baitRow).join('')
  +`<div class="note">الشريب: ${canShreeb?'<button class="btn sm" onclick="collect(\'shreeb\')">اجمع شريب الحين</button> الماية ثابرة والصخر مكشوف.':'ينجمع من الصخر على السيف وقت الثبر بس. روح مكان صخري (الشعب، المسيلة، الفنطاس…) والماية واطية.'}<br>الحي تقدر تستخدمه ميت، والخثاق تقطّعه، والميدة واليوافة تصلخها: كلها من نفس اللي عندك.</div>`
  +`<h3 style="margin-top:14px">صناعي <span class="small">الميرور والجق</span></h3>
  <div class="lurebox"><div><b>الميرور</b><p class="small">${byId(BAITS,'mir','k').m}</p><div class="setgrid"><div><label>الحجم</label>${sel('lmS',MIR_SZ.map(z=>[z,z+' سم']),lb.msz)}</div><div><label>اللون</label>${sel('lmC',cols,lb.mcol)}</div><div><label>الغوص (اللسان)</label>${sel('lmD',MIR_DV.map(d=>[d.k,d.n]),lb.mdv)}</div></div>
   <div class="lureprev">${lureSVG(mb,Math.min(9,150/lb.msz))}</div><button class="btn sm" onclick="buyLure('mir')">اشتري · ${ROU(mirPrice(lb.msz,lb.mdv))}</button></div>
  <div><b>الجق</b><p class="small">${byId(BAITS,'jig','k').m}</p><div class="setgrid"><div><label>الوزن</label>${sel('ljG',JIG_G.map(g=>[g,g+' غ']),lb.jg)}</div><div><label>الحجم</label>${sel('ljS',JIG_SZ[lb.jg].map(z=>[z,z+' سم']),lb.jsz)}</div><div><label>اللون</label>${sel('ljC',cols,lb.jcol)}</div></div>
   <div class="lureprev">${lureSVG(jb,Math.min(9,150/lb.jsz))}</div><button class="btn sm" onclick="buyLure('jig')">اشتري · ${ROU(jigPrice(lb.jg,lb.jsz))}</button></div></div>
  ${owned.length?`<p class="small" style="margin:8px 0 0"><b>عندك:</b> ${owned.map(([k,n])=>`${baitName(k)} ×${n}`).join(' · ')}</p>`:''}
  <h3 style="margin-top:14px">أداة التشخيط: البورد</h3><p class="small">ينربط بين الخيط والميرور ويغوص فيه أعمق من لسانه. الكبير ينزّل أكثر بس جرته أقوى ويبيله خيط أثخن.${S.inv.rod_t?'':' <b>يبيله عدة تشخيط من الدكان.</b>'}</p>`
  +BOARDS.map(b=>`<div class="item"><div class="nm" style="display:flex;gap:8px;align-items:center">${boardSVG(b)}<div><b>${b.n}</b><span>ينزّل الميرور ~${b.dv} م زيادة · خيط ${b.line} وفوق${S.inv['bd_'+b.k]?` · عندك ${S.inv['bd_'+b.k]}`:''}</span></div></div><button class="btn sm" onclick="buyBoard('${b.k}')">${ROU(b.p)}</button></div>`).join('');
 const bind=(id,f)=>{$(id).onchange=e=>{f(e.target.value);save();renderBait()}};
 bind('lmS',v=>lb.msz=+v);bind('lmC',v=>lb.mcol=v);bind('lmD',v=>lb.mdv=+v);bind('ljG',v=>{lb.jg=+v;lb.jsz=JIG_SZ[lb.jg][0]});bind('ljS',v=>lb.jsz=+v);bind('ljC',v=>lb.jcol=v);
 const fl=FISH;$('baitMatrix').innerHTML='<h3>أي ييمة لأي سمكة</h3><div style="overflow:auto"><table><tr><th></th>'+BAITS.map(b=>`<th style="writing-mode:vertical-rl;font-size:11px">${b.n.split(' (')[0]}</th>`).join('')+'</tr>'+fl.map(f=>`<tr><td><b>${f.n}</b></td>${BAITS.map(b=>{const v=f.b[b.k]||0;return`<td style="background:${v?`rgba(27,138,154,${(v/1.7).toFixed(2)})`:'transparent'};color:${v>1.1?'#fff':'#333'};text-align:center;font-size:11px">${v?v.toFixed(1):''}</td>`}).join('')}</tr>`).join('')+'</table></div><p class="small">الرقم قوة الييمة لهالسمكة (1 = عادي). وفوقه: <b>الحالة</b> (الحي يرفعها حسب السمكة، والميت ينقصها للي يبي الحي، والمقطع يفوح ريحته)، و<b>الحجم</b> (الييمة الكبيرة على حلج صغير ما ينبر عليها، والكبيرة تجيب الكبير). وبالصناعي: الحجم واللون (حسب صفاء الماية والضو) وعمق الغوص أو وزن الجق. المنشوسة والألوان تأثيرها تقديري، والبربوج نعرف استخدامه بس ما عرفنا وش هو بالضبط.</p>'}
function baitRow(b){const own=['l','d','c'].reduce((a,lv)=>a+(S.bait[b.k+'_'+lv]||0),0);
 const buy=[];if(b.live&&b.pl)buy.push(`<button class="btn sm" onclick="buyBait('${b.k}_l',${b.pl})">${b.nl?b.nl.split(' (')[0]:'حي'} ×5 · ${b.pl*5}</button>`);
 if(b.dead&&b.pd!=null)buy.push(`<button class="btn sm alt" onclick="buyBait('${b.k}_d',${b.pd})">${b.cut||b.live?'ميت ':''}×5 · ${b.pd*5}</button>`);
 if(b.cut&&b.pc!=null)buy.push(`<button class="btn sm alt" onclick="buyBait('${b.k}_c',${b.pc})">مقطع ×5 · ${b.pc*5}</button>`);
 return`<div class="item"><div class="nm"><b>${b.n} ${b.ok?'':'<span class="tag warn">يتأكد</span>'}${b.est?'<span class="tag warn">تأثيرها تقديري</span>':''} <span class="tag">${b.st}</span></b><span>${b.m} · ${b.get}${own?` · عندك ${own}`:''}</span></div><div style="display:flex;gap:4px;flex-wrap:wrap">${b.ok?buy.join(''):''}</div></div>`}
function buyBait(k,p){const n=5,c=p*n;if(S.money<c)return toast('ما تكفي الفلوس');S.money-=c;S.bait[k]=(S.bait[k]||0)+n;refresh();toast(`اشتريت ${baitName(k)} ×${n}`)}
function buyLure(t){const lb=S.lb,k=t=='mir'?`mir_${lb.msz}-${lb.mcol}-${lb.mdv}`:`jig_${lb.jg}-${lb.jsz}-${lb.jcol}`,p=t=='mir'?mirPrice(lb.msz,lb.mdv):jigPrice(lb.jg,lb.jsz);
 if(S.money<p)return toast('ما تكفي الفلوس');S.money-=p;S.bait[k]=(S.bait[k]||0)+1;refresh();toast(`اشتريت ${baitName(k)}`)}
function buyBoard(k){const b=byId(BOARDS,k,'k');if(S.money<b.p)return toast('ما تكفي الفلوس');S.money-=b.p;S.inv['bd_'+k]=(S.inv['bd_'+k]||0)+1;refresh();toast(`اشتريت ${b.n}`)}
function collect(k){S.bait.shreeb_l=(S.bait.shreeb_l||0)+6;gainXP(2);refresh();toast('جمعت 6 شريب من الصخر')}

/* ---------- الطراد والمرسى ---------- */
S.flow=S.flow||{};
function renderBoat(){const b=boat(),c=car(),T=tideState(now()),W=weather(now());let h='';
 if(!b){h=`<h3>ما عندك طراد</h3><p>تبدأ حداق على السيف. اجمع فلوس من سوق السمك (برخصة الصياد) أو من الديوانية، واشتر طرادك من الدكان.</p><p>أول طراد: <b>${BOATS[0].n}</b> ب${ROU(BOATS[0].price)}، ينسحب بتريله ورا وانيت.</p><button class="btn" onclick="go('shop')">الدكان</button>`}
 else if(S.boatAt=='impound')h=`<h3>${b.n}: محجوز</h3><p>حجزوه بسبب مخالفة. تفك الحجز برسوم ${ROU(S.impFee)}.</p><button class="btn" onclick="unImpound()">ادفع وفك الحجز</button>`;
 else if(S.boatAt=='water'){const m=marina(),sp=spot();h=`<h3>${b.n}: بالماية</h3><p>${sp?`أنت عند <b>${sp.n}</b>.`:`أنت عند <b>${m.n}</b>. اختار محدق من الخريطة.`} الريح ${Math.round(W.wind)} عقدة وطرادك يتحمل ${b.maxW}.</p>
  <div style="display:flex;gap:8px;flex-wrap:wrap">${sp?`<button class="btn alt" onclick="backToMarina()">ارجع ${esc(m.n)}</button>`:`<button class="btn" onclick="go('sea')">الخريطة</button><button class="btn alt" onclick="haulOut()">${b.tow?'طلّع الطراد على التريله':'اربطه بالمرسى'}</button>`}</div>${b.tow&&!sp?`<p class="small">الطلعة من المسنة تبي الماية ${m.minT} م وفوق (الحين ${T.h.toFixed(1)} م).</p>`:''}`}
 else if(S.boatAt=='berth'){const ok=S.berth&&S.berth.until>now();const m=byId(MARINAS,S.berth?S.berth.m:'');h=`<h3>${b.n}: بالمرسى</h3><p>${m?esc(m.n):''} · الإيجار ${ok?'لين '+new Date(S.berth.until).toLocaleDateString('ar-KW-u-nu-latn',{timeZone:'Asia/Kuwait'}):'<b>منتهي</b>'}</p><button class="btn" onclick="fromBerth()" ${ok?'':'disabled'}>شغّل وطلع</button>`}
 else{// home: خطوات السحب والإنزال
  const f=S.flow,trOk=S.trailer&&(b.ft<=16||S.trailer=='trl_l'),carOk=c.tow>=b.wt,rm=f.ramp?byId(MARINAS,f.ramp):null;
  const ramps=MARINAS.filter(m=>m.ramp&&m.maxFt>=b.ft&&rank()>=m.rank);
  const tOk=rm&&T.h>=rm.minT,wt=rm&&!tOk?whenTide(now(),rm.minT):null;
  h=`<h3>${b.n}: بالبيت</h3><p class="small">ربط · سحب · إنزال. كل خطوة لازم تخلص قبل اللي بعدها.</p><ol class="steps">
  <li class="${f.tied?'done':'cur'}"><div><b>اربط الطراد بالتريله</b><br><span class="small">${trOk?'تريلتك تناسب':'تحتاج '+(b.ft<=16?'تريله صغيرة أو كبيرة':'تريله كبيرة')+' من الدكان'}</span></div>${f.tied?'':`<button class="btn sm" ${trOk?'':'disabled'} onclick="S.flow.tied=1;refresh()">اربط</button>`}</li>
  <li class="${f.hitched?'done':f.tied?'cur':''}"><div><b>شبك التريله بالسيارة</b><br><span class="small">${c.n} ${carOk?'تسحب':'ما تسحب '+b.wt+' طن: تبي '+(b.wt>1.6?'جيب':'وانيت أو جيب')}</span></div>${f.hitched?'':`<button class="btn sm" ${f.tied&&carOk?'':'disabled'} onclick="S.flow.hitched=1;refresh()">شبك</button>`}</li>
  <li class="${rm?'done':f.hitched?'cur':''}"><div><b>اسحب للمسنة</b><br><select id="rampSel" ${f.hitched&&!rm?'':'disabled'}>${ramps.map(m=>`<option value="${m.id}" ${f.ramp==m.id?'selected':''}>${m.n} · ${m.tow} كم · ${m.fee?m.fee+' روبية':'مجاني'}</option>`).join('')}</select></div>${rm?'':`<button class="btn sm" ${f.hitched?'':'disabled'} onclick="S.flow.ramp=$('rampSel').value;refresh();toast('وصلت المسنة')">اسحب</button>`}</li>
  <li class="${rm?'cur':''}"><div><b>نزّل الطراد</b><br><span class="small">${rm?`الماية الحين ${T.h.toFixed(1)} م والمسنة تبي ${rm.minT} م. ${tOk?'تمام.':wt?`انطر: الماية توصل الساعة <b>${hhmm(kw(wt).hr)}</b>.`:'ما بتوصل اليوم.'} · الريح ${Math.round(W.wind)} عقدة (يتحمل ${b.maxW})${isNight(now())?' · <b>الحين ليل: برا ساعات الإبحار، خفر السواحل يخالف</b>':''}`:'—'}</span></div><button class="btn sm" ${rm&&tOk&&W.wind<=b.maxW?'':'disabled'} onclick="launch()">نزّل</button></li></ol>
  ${rm?`<p><button class="btn sm alt" onclick="S.flow={};refresh()">رجّع البيت</button></p>`:''}`}
 $('boatFlow').innerHTML='<h2 style="margin-top:0">طرادك</h2>'+h;
 const bs=b&&!b.tow;$('marinaList').innerHTML='<h3>المراسي والمسنات</h3>'+MARINAS.map(m=>{const ok=T.h>=m.minT;return`<div class="item"><div class="nm"><b>${m.n} ${rank()<m.rank?`<span class="tag lock">${RANKS[m.rank].n}</span>`:''}</b><span>${[m.ramp?`مسنة: تبي ماية ${m.minT} م ${ok?'<span class="tag ok">الحين تمام</span>':'<span class="tag warn">الحين واطية</span>'} · إنزال ${m.fee?m.fee+' روبية':'مجاني'}`:'',m.berth?`مرسى ${m.bfee} روبية/30 يوم`:'',`لين ${m.maxFt} قدم`,esc(m.m)].filter(Boolean).join(' · ')}</span></div>${m.berth&&bs?`<button class="btn sm" onclick="rentBerth('${m.id}')" ${rank()<m.rank||m.maxFt<b.ft?'disabled':''}>استأجر</button>`:''}</div>`}).join('')+'<p class="small">الرسوم ومستوى الماية لكل مسنة تقديرية للعب (~). الطراريد 26 قدم وفوق ما تنسحب: تبيلها مرسى.</p>'}
function launch(){const rm=byId(MARINAS,S.flow.ramp),b=boat();if(S.money<rm.fee)return toast('ما تكفي رسوم الإنزال');S.money-=rm.fee;S.boatAt='water';S.marina=rm.id;S.loc='@'+rm.id;S.flow={};gainXP(5);refresh();toast(`نزل ${b.n} بالماية من ${rm.n}`)}
function backToMarina(){const m=marina(),sp=spot(),b=boat();const c=Math.round(nm(sp,m)*b.fuel);S.money-=c;S.loc='@'+m.id;resetFS();refresh();toast(`رجعت ${m.n} · ديزل ${c}`)}
function haulOut(){const m=marina(),b=boat(),T=tideState(now());if(b.tow){if(!m.ramp)return toast('هذا مرسى بدون مسنة');if(T.h<m.minT){const w=whenTide(now(),m.minT);return toast(`الماية واطية على المسنة. ${w?'توصل '+hhmm(kw(w).hr):''}`)}S.boatAt='home';S.loc='shaab';S.marina=null;toast('طلّعت الطراد ورجعت البيت')}else{S.boatAt='berth';S.loc='shaab';toast('ربطت الطراد بالمرسى')}refresh()}
function fromBerth(){const b=boat();if(weather(now()).wind>b.maxW)return toast('البحر خشن الحين');S.boatAt='water';S.marina=S.berth.m;S.loc='@'+S.berth.m;refresh();toast('طلعت من المرسى')}
function rentBerth(id){const m=byId(MARINAS,id);if(S.money<m.bfee)return toast('ما تكفي الفلوس');S.money-=m.bfee;S.berth={m:id,until:now()+30*864e5};if(S.boatAt=='home'||S.boatAt=='none'&&S.boat)S.boatAt='berth';refresh();toast(`استأجرت مرسى ${m.n} 30 يوم`)}
function unImpound(){if(S.money<S.impFee)return toast('ما تكفي الفلوس: بيع أو اشتر روبيات');S.money-=S.impFee;S.impFee=0;S.boatAt=boat().tow?'home':'berth';refresh();toast('انفك الحجز')}

/* ---------- الدكان ---------- */
function lockInfo(it){const r=rank();if(it.rank&&r<it.rank)return{lock:1,t:`برتبة ${RANKS[it.rank].n}`};return{lock:0}}
function shopRow(it,owned,act){const l=lockInfo(it);return`<div class="item"><div class="nm"><b>${it.n} ${l.lock?`<span class="tag lock">${l.t}</span>`:''} ${owned?'<span class="tag ok">عندك</span>':''}</b><span>${it.m||''}</span></div><div style="display:flex;gap:4px;flex-wrap:wrap;justify-content:flex-end">${owned&&!act?'':l.lock?(it.iap?`<button class="btn sm warm" onclick="${act||`buy('${it.k}',1)`}">فتح مبكر · ${fmt(Math.round(it.p*1.6))}</button>`:''):`<button class="btn sm" onclick="${act||`buy('${it.k}')`}">${it.p?fmt(it.p):'مجاني'}</button>`}</div></div>`}
function renderShop(){const b=boat();
 const gear=SHOP.filter(x=>x.c=='gear').map(it=>shopRow(it,S.inv[it.k])).join('');
 const r=rank(),hooksC=`<div class="card" style="margin-top:12px"><h3>الميادير: القياس الحقيقي</h3><p class="small">العادي من 12 لين 1: كل ما <b>نزل</b> الرقم كبر الميدار. وبعده قياسات الصفر من 1/0 لين 19/0: كل ما <b>زاد</b> الرقم كبر. الرسم بمقاسه تقريباً (المصانع تختلف شوي). الحبة بالباكيت 5.</p><div class="hookchart">${HOOKS.map(h=>`<button class="hk ${S.inv['h_'+h.n]?'own':''}" onclick="buyHook('${h.n}')" ${h.rank>r?'disabled title="برتبة سكوني"':''}><span class="hs">${hookSVG(h.mm,.95)}</span><b>${h.n}</b><small>${h.mm} مم</small><small>${S.inv['h_'+h.n]?'عندك '+S.inv['h_'+h.n]:h.rank>r?'سكوني':fmt(h.p)}</small></button>`).join('')}</div></div>
 <div class="card" style="margin-top:12px"><h3>البلد</h3><p class="small">من ربع لين 8. الوزن يعتمد على العمق وجرة الماية وثخن الخيط والترديعة والطريقة: السنارة ما ترمي فوق 5، والطفاحي بدون بلد أو بلد خفيف. الباكيت 3.</p><div class="hookchart">${SINKS.map(z=>`<button class="hk ${S.inv['sk_'+z.k]?'own':''}" onclick="buySink('${z.k}')" ${z.rank>r?'disabled title="برتبة سكوني"':''}><span class="hs"><svg width="${Math.round(10+Math.cbrt(z.g)*3)}" height="${Math.round(16+Math.cbrt(z.g)*5)}" viewBox="0 0 20 32" aria-hidden="true"><ellipse cx="10" cy="18" rx="8" ry="12" fill="#6b7780" stroke="#2b3238"/><circle cx="10" cy="4" r="2.4" fill="none" stroke="#2b3238"/></svg></span><b>${z.n}</b><small>~${z.g} غ</small><small>${S.inv['sk_'+z.k]?'عندك '+S.inv['sk_'+z.k]:z.rank>r?'سكوني':fmt(z.p)}</small></button>`).join('')}</div></div>`;
 const lines=`<div class="item"><div class="nm"><b>بكرات الخيط</b><span>الثخين يشيل أكثر بس السمك الحذر يشوفه. عندك: ${S.lines.slice().sort((a,b)=>a-b).join('، ')}</span></div><div style="display:flex;flex-wrap:wrap;gap:4px;max-width:330px;justify-content:flex-end">${LINES.filter(n=>!S.lines.includes(n)).map(n=>`<button class="btn sm alt" onclick="buyLine(${n})" ${n>=100&&rank()<1?'disabled title="برتبة سكوني"':''}>${n} · ${5+Math.round(n*.4)}</button>`).join('')}</div></div>`;
 $('shopA').innerHTML=`<div class="card"><h3>العدة</h3>${lines}${gear}</div>${hooksC}<div class="card" style="margin-top:12px"><h3>الأجهزة (للطراد)</h3>${SHOP.filter(x=>x.c=='dev').map(it=>shopRow(it,S.dev[it.k])+(it.fit&&(!b||b.ft<it.fit)?`<div class="small" style="margin:-6px 0 6px">يبيله طراد ${it.fit} قدم وفوق</div>`:'')).join('')}</div>`;
 $('shopB').innerHTML=`<div class="card"><h3>الطراريد</h3>${BOATS.map(x=>shopRow({k:x.k,n:x.n,p:x.price,rank:x.rank,m:`${x.kt} عقدة · مدى ${x.range} ميل · ${x.m}`},S.boat==x.k,`buyBoat('${x.k}')`)).join('')}<p class="small">لما تشتري طراد جديد ينباع القديم بـ60% من سعره. الأسعار للعب (~): المرجع الوحيد اللي لقيناه طراد 28 قدم مستعمل ب10,000 د.ك.</p></div>
 <div class="card" style="margin-top:12px"><h3>السيارات والتريلات</h3>${CARS.filter(x=>x.price).map(x=>shopRow({k:x.k,n:x.n,p:x.price,rank:x.rank,m:x.m},S.car==x.k,`buyCar('${x.k}')`)).join('')}${SHOP.filter(x=>x.c=='tow').map(it=>shopRow(it,S.trailer==it.k||S.trailer=='trl_l'&&it.k=='trl_s',`buyTrailer('${it.k}')`)).join('')}</div>
 <div class="card" style="margin-top:12px"><h3>الرخص</h3>${SHOP.filter(x=>x.c=='lic').map(it=>shopRow(it,S.lic[it.k])).join('')}</div>
 <div class="card" style="margin-top:12px"><h3>متجر الروبيات</h3><p class="small">نموذج بدون دفع: باللعبة الحقيقية يصير الشراء من متجر أبل أو قوقل. الروبيات تشتري عدة وأجهزة ولبس، وما تشتري سمك ولا قوة صيد.</p><div style="display:flex;gap:8px;flex-wrap:wrap">${IAP.map((p,i)=>`<button class="btn warm" onclick="iap(${i})">${p.n}: ${fmt(p.r)} روبية · ${p.price}</button>`).join('')}</div></div>`}
function pay(c){if(S.money<c){toast('ما تكفي الفلوس');return false}S.money-=c;return true}
function buy(k,early){const it=SHOP.find(x=>x.k==k),l=lockInfo(it);if(l.lock&&!early)return toast(l.t);const b=boat();
 if(it.c=='dev'&&it.fit&&(!b||b.ft<it.fit))return toast(`يبيله طراد ${it.fit} قدم وفوق`);
 const p=early?Math.round(it.p*1.6):it.p;if(!pay(p))return;
 if(it.c=='dev')S.dev[k]=1;else if(it.c=='lic')S.lic[k]=1;else S.inv[k]=1;if(k=='sahhara')S.iceEnd=now()+iceHours()*3600e3;
 refresh();toast('اشتريت '+it.n+(k=='sahhara'?' ومعها ثلج':''))}
function buyHook(n){const h=byId(HOOKS,n,'n');if(h.rank>rank())return toast('برتبة سكوني');if(!pay(h.p))return;S.inv['h_'+n]=(S.inv['h_'+n]||0)+5;refresh();toast(`باكيت ميادير ${n} ×5`)}
function buySink(k){const z=sinkBy(k);if(z.rank>rank())return toast('برتبة سكوني');if(!pay(z.p))return;S.inv['sk_'+k]=(S.inv['sk_'+k]||0)+3;refresh();toast(`بلد رقم ${z.n} ×3`)}
function buyLine(n){if(!pay(5+Math.round(n*.4)))return;S.lines.push(n);refresh();toast(`بكرة خيط ${n}`)}
function buyBoat(k){const x=byId(BOATS,k,'k');if(rank()<x.rank)return toast(`برتبة ${RANKS[x.rank].n}`);if(atSea())return toast('ارجع البر أول');
 if(!x.tow&&!(S.berth&&S.berth.until>now()&&byId(MARINAS,S.berth.m).maxFt>=x.ft))return toast('هالطراد ما ينسحب: استأجر مرسى يناسبه أول (الطراد والمرسى)');
 const old=boat(),credit=old?Math.round(old.price*.6):0;if(S.money+credit<x.price)return toast('ما تكفي الفلوس');S.money+=credit-x.price;S.boat=k;S.boatAt=x.tow?'home':'berth';S.flow={};refresh();toast(`مبروك ${x.n}${old?` · بعت القديم ب${fmt(credit)}`:''}`)}
function buyCar(k){const x=byId(CARS,k,'k');if(x.rank&&rank()<x.rank)return toast(`برتبة ${RANKS[x.rank].n}`);if(!pay(x.price))return;S.car=k;refresh();toast('سيارتك الجديدة: '+x.n)}
function buyTrailer(k){const it=SHOP.find(x=>x.k==k);if(it.rank&&rank()<it.rank)return toast(`برتبة ${RANKS[it.rank].n}`);if(!pay(it.p))return;S.trailer=k;refresh();toast(it.n)}
function iap(i){const p=IAP[i];alertBox('متجر الروبيات (نموذج)',`هذا نموذج: ما في دفع حقيقي. باللعبة الحقيقية تنفتح صفحة الشراء من متجر الجهاز.<br>تبي تضيف <b>${fmt(p.r)} روبية</b> للتجربة؟`,[['أضف للتجربة',()=>{S.money+=p.r;refresh();toast(`+${fmt(p.r)} روبية (تجربة)`)},'warm'],['لا','','alt']])}
function openIAP(){go('shop');setTimeout(()=>$('shopB').lastElementChild.scrollIntoView({behavior:'smooth',block:'center'}),50)}

/* ---------- سوق السمك ---------- */
const marketOpen=ms=>{const h=kw(ms).hr;return(h>=5&&h<12)||(h>=16&&h<21)};
function priceOf(c){const f=fishById(c.f),k=kw(now());return c.w*f.kd*10*(.85+.3*hash(k.y,k.mo,k.d,f.id))*fresh(c)}
function illegal(c){const f=fishById(c.f);return c.prot||c.closed||(f.min&&c.cm<f.min)}
function renderMarket(){const open=marketOpen(now());
 $('box').innerHTML=`<h3>${boxName()} ${has('sahhara')?'':'<span class="tag warn">بدون ثلج: السمك يخرب بسرعة</span>'}</h3>${bagHTML().replace(/<div class="item">[\s\S]*$/,'').replace('<p class="small">فاضية.</p>','')}${has('sahhara')&&!atSea()?`<p><button class="btn sm" onclick="buyIce()">عبّ ثلج (10 روبية)</button></p>`:''}`+(S.box.length?S.box.map((c,i)=>{const f=fishById(c.f),bad=illegal(c);return`<div class="item"><div class="nm"><b>${f.n} · ${c.w} كغ · ${c.cm} سم ${bad?'<span class="tag bad">ممنوع</span>':''}</b><span>طازج ${Math.round(fresh(c)*100)}% · ${bad?'ما ينباع ولا ينهدى':'تقريباً '+fmt(Math.round(priceOf(c)))+' روبية'}</span></div><div style="display:flex;gap:4px">${bad?`<button class="btn sm alt" onclick="dump(${i})">ارمها</button>`:`<button class="btn sm" onclick="sell(${i})" ${open&&S.lic.lic_pro?'':'disabled'}>بيع</button><button class="btn sm alt" onclick="gift(${i})">للديوانية</button>`}</div></div>`}).join(''):'<p class="small">السحارة فاضية. روح احدق.</p>')+
 `<div class="note">${S.lic.lic_pro?'عندك رخصة صياد: تقدر تبيع.':'البيع يبيله <b>رخصة صياد</b> (برتبة سكوني): القرار 222/2020 يمنع الهاوي من بيع صيده. قبلها اهدِ صيدك للديوانية: تاخذ خبرة وسمعة.'} السوق ${open?'<b>فاتح الحين</b>':'<b>مسكّر</b>'} (الصبح 5–12 والعصر 4–9، تقريبي).</div>`;
 const k=kw(now());$('prices').innerHTML='<h3>أسعار سوق السمك اليوم (للكيلو)</h3><table><tr><th>السمكة</th><th>الحين</th><th>متوسط</th></tr>'+FISH.map(f=>{const v=f.kd*10*(.85+.3*hash(k.y,k.mo,k.d,f.id));return`<tr><td>${f.n}</td><td><b>${fmt(Math.round(v))}</b></td><td class="small">${f.kd} د.ك</td></tr>`}).join('')+'</table><p class="small">السعر يتغير كل يوم حسب الوارد. المتوسطات من مزاد 2019 ومنشورات بيع (روبية لعب = 10 أضعاف الدينار للكيلو).</p>'+`<h3>الديوانية</h3><p>هديت ${S.gift} سمكة · سمعتك ${S.rep}</p>`}
function sell(i){const c=S.box[i];if(!S.lic.lic_pro)return toast('تبيلك رخصة صياد');if(!marketOpen(now()))return toast('السوق مسكّر');const v=Math.round(priceOf(c));S.money+=v;S.box.splice(i,1);gainXP(2);refresh();toast(`بعت ${fishById(c.f).n} ب${fmt(v)} روبية`)}
function gift(i){const c=S.box[i],f=fishById(c.f);S.box.splice(i,1);S.gift++;S.rep+=Math.ceil(c.w*2);gainXP(Math.round(c.w*4+3));refresh();toast(`هديت ${f.n} للديوانية: «الله يعطيك العافية»`)}
function dump(i){S.box.splice(i,1);refresh()}

/* ---------- الحسبة ---------- */
const SKIN=['#f2d2b0','#d9a77a','#b07a52','#7d5236'],HAIRC='#1d1a17';
function avatarSVG(c,mini){const hs=cl((c.h-150)/50,0,1),ws=cl((c.wt-50)/80,0,1),bw=[.85,1,1.18][c.build]||1;
 const H=150+hs*70,top=250-H,bodyW=(46+ws*34)*bw,cx=100,headR=18,hy=top+headR+4,sk=SKIN[c.skin]||SKIN[1];
 const bodyCol={dish_w:'#ffffff',dish_g:'#8e9497',wzar:'#2f6f6a',shamshool:'#222',nokhatha:'#f4efe3'}[c.body]||'#fff';
 let s='';s+=`<ellipse cx="${cx}" cy="252" rx="${bodyW*.6}" ry="5" fill="rgba(0,0,0,.12)"/>`;
 const sh=hy+headR+4,legs=250;
 if(c.body=='wzar'){s+=`<path d="M${cx-bodyW/2},${sh+8} L${cx+bodyW/2},${sh+8} L${cx+bodyW/2-4},${sh+(legs-sh)*.45} L${cx-bodyW/2+4},${sh+(legs-sh)*.45}Z" fill="#f0f0ea" stroke="#ccc"/><path d="M${cx-bodyW/2+3},${sh+(legs-sh)*.45} L${cx+bodyW/2-3},${sh+(legs-sh)*.45} L${cx+bodyW/2+2},${legs-6} L${cx-bodyW/2-2},${legs-6}Z" fill="#2f6f6a"/><path d="M${cx-bodyW/2+6},${sh+(legs-sh)*.55}h${bodyW-12}" stroke="#d8c27a" stroke-width="3"/>`}
 else if(c.body=='shamshool'){s+=`<path d="M${cx-bodyW/2},${sh+8} L${cx+bodyW/2},${sh+8} L${cx+bodyW/2-4},${sh+(legs-sh)*.45} L${cx-bodyW/2+4},${sh+(legs-sh)*.45}Z" fill="${sk}"/><path d="M${cx-bodyW/2+4},${sh+(legs-sh)*.45} h${bodyW-8} l2,${(legs-sh)*.22} h-${bodyW-4}Z" fill="#222"/><rect x="${cx-bodyW/3}" y="${sh+(legs-sh)*.67}" width="${bodyW/5}" height="${(legs-sh)*.33-6}" fill="${sk}"/><rect x="${cx+bodyW/3-bodyW/5}" y="${sh+(legs-sh)*.67}" width="${bodyW/5}" height="${(legs-sh)*.33-6}" fill="${sk}"/>`}
 else s+=`<path d="M${cx-bodyW/2},${sh+8} Q${cx},${sh-2} ${cx+bodyW/2},${sh+8} L${cx+bodyW/2+6},${legs-6} L${cx-bodyW/2-6},${legs-6}Z" fill="${bodyCol}" stroke="#cfcac0"/><path d="M${cx},${sh+6}v${(legs-sh)*.25}" stroke="#d6d0c4" stroke-width="2"/>`;
 if(c.body=='nokhatha'||c.over=='sidiri')s+=`<path d="M${cx-bodyW/2+2},${sh+10} L${cx-6},${sh+8} L${cx-6},${sh+(legs-sh)*.5} L${cx-bodyW/2+3},${sh+(legs-sh)*.5}Z M${cx+bodyW/2-2},${sh+10} L${cx+6},${sh+8} L${cx+6},${sh+(legs-sh)*.5} L${cx+bodyW/2-3},${sh+(legs-sh)*.5}Z" fill="#3b3a5a"/>`;
 if(c.over=='bisht')s+=`<path d="M${cx-bodyW/2-8},${sh+10} Q${cx},${sh-4} ${cx+bodyW/2+8},${sh+10} L${cx+bodyW/2+14},${legs-10} L${cx+10},${legs-10} L${cx+4},${sh+12} L${cx-4},${sh+12} L${cx-10},${legs-10} L${cx-bodyW/2-14},${legs-10}Z" fill="#4a3424" opacity=".95"/><path d="M${cx-4},${sh+12}L${cx-10},${legs-10}M${cx+4},${sh+12}L${cx+10},${legs-10}" stroke="#d8b25a" stroke-width="2.5"/>`;
 s+=`<rect x="${cx-6}" y="${hy+headR-4}" width="12" height="10" fill="${sk}"/>`;
 const fr=[[18,20],[17,21],[19,18]][c.face]||[18,20];s+=`<ellipse cx="${cx}" cy="${hy}" rx="${fr[0]}" ry="${fr[1]}" fill="${sk}"/>`;
 if(c.head=='none'||c.head=='cap'){if(c.hair==1)s+=`<path d="M${cx-fr[0]},${hy-4} Q${cx},${hy-fr[1]-10} ${cx+fr[0]},${hy-4} Q${cx},${hy-fr[1]+2} ${cx-fr[0]},${hy-4}Z" fill="${HAIRC}"/>`;if(c.hair==2)s+=`<path d="M${cx-fr[0]-2},${hy} Q${cx-fr[0]},${hy-fr[1]-12} ${cx},${hy-fr[1]-6} Q${cx+fr[0]},${hy-fr[1]-12} ${cx+fr[0]+2},${hy} Q${cx},${hy-fr[1]+4} ${cx-fr[0]-2},${hy}Z" fill="${HAIRC}"/>`;if(c.hair==3)s+=`<path d="M${cx-fr[0]-2},${hy+14} Q${cx-fr[0]-4},${hy-fr[1]-8} ${cx},${hy-fr[1]-4} Q${cx+fr[0]+4},${hy-fr[1]-8} ${cx+fr[0]+2},${hy+14} L${cx+fr[0]-3},${hy} Q${cx},${hy-fr[1]+3} ${cx-fr[0]+3},${hy}Z" fill="${HAIRC}"/>`}
 s+=`<circle cx="${cx-6}" cy="${hy-2}" r="1.8" fill="#222"/><circle cx="${cx+6}" cy="${hy-2}" r="1.8" fill="#222"/><path d="M${cx-4},${hy+9}q4,2 8,0" stroke="#8a4a3a" stroke-width="1.5" fill="none"/>`;
 const by=hy+6;if(c.beard==1)s+=`<path d="M${cx-fr[0]+3},${by} Q${cx},${hy+fr[1]+4} ${cx+fr[0]-3},${by}" stroke="${HAIRC}" stroke-width="2.5" fill="none" opacity=".7"/>`;if(c.beard==2)s+=`<path d="M${cx-5},${hy+6}q5,-2 10,0" stroke="${HAIRC}" stroke-width="2.5" fill="none"/><path d="M${cx-4},${hy+13} Q${cx},${hy+fr[1]+6} ${cx+4},${hy+13}Z" fill="${HAIRC}"/>`;if(c.beard==3)s+=`<path d="M${cx-fr[0]+1},${hy+2} Q${cx-fr[0]+2},${hy+fr[1]+2} ${cx},${hy+fr[1]+3} Q${cx+fr[0]-2},${hy+fr[1]+2} ${cx+fr[0]-1},${hy+2} L${cx+fr[0]-5},${hy+6} Q${cx},${hy+16} ${cx-fr[0]+5},${hy+6}Z" fill="${HAIRC}"/>`;if(c.beard==4)s+=`<path d="M${cx-fr[0]},${hy} Q${cx-fr[0]},${hy+fr[1]+14} ${cx},${hy+fr[1]+16} Q${cx+fr[0]},${hy+fr[1]+14} ${cx+fr[0]},${hy} L${cx+fr[0]-5},${hy+6} Q${cx},${hy+15} ${cx-fr[0]+5},${hy+6}Z" fill="${HAIRC}"/>`;
 if(c.head=='ghutra'||c.head=='shmagh'){const col=c.head=='ghutra'?'#fff':'#c8312b';s+=`<path d="M${cx-fr[0]-3},${hy+2} Q${cx-fr[0]-4},${hy-fr[1]-8} ${cx},${hy-fr[1]-8} Q${cx+fr[0]+4},${hy-fr[1]-8} ${cx+fr[0]+3},${hy+2} L${cx+fr[0]+9},${sh+26} L${cx+fr[0]-1},${sh+12} L${cx+fr[0]-2},${hy} Q${cx},${hy-fr[1]+3} ${cx-fr[0]+2},${hy} L${cx-fr[0]+1},${sh+12} L${cx-fr[0]-9},${sh+26}Z" fill="${col}" stroke="#d9d4c8"/>`;if(c.head=='shmagh')s+=`<path d="M${cx-fr[0]},${hy-8}h${fr[0]*2}M${cx-fr[0]+2},${hy-14}h${fr[0]*2-4}" stroke="#fff" stroke-width="1" stroke-dasharray="2 3"/>`;s+=`<ellipse cx="${cx}" cy="${hy-fr[1]+1}" rx="${fr[0]+2}" ry="4.5" fill="none" stroke="#151515" stroke-width="4"/>`}
 if(c.head=='qahfiya')s+=`<path d="M${cx-fr[0]+1},${hy-6} Q${cx},${hy-fr[1]-8} ${cx+fr[0]-1},${hy-6}Z" fill="#fff" stroke="#ddd"/>`;
 if(c.head=='cap')s+=`<path d="M${cx-fr[0]},${hy-5} Q${cx},${hy-fr[1]-10} ${cx+fr[0]},${hy-5}Z" fill="#0b4a5a"/><path d="M${cx-fr[0]},${hy-5}h-12" stroke="#0b4a5a" stroke-width="4" stroke-linecap="round"/>`;
 return s}
function renderChar(){const c=S.ch;$('avBig').innerHTML=avatarSVG(c);
 const opt=(key,arr)=>`<div class="opts">${arr.map((n,i)=>`<button class="${c[key]==i?'on':''}" onclick="S.ch.${key}=${i};refresh()">${n}</button>`).join('')}</div>`;
 const wopt=slot=>`<div class="opts">${WEAR.filter(w=>w.s==slot).map(w=>{const own=S.wear[w.k],lk=w.rank&&rank()<w.rank;return`<button class="${c[slot]==w.k?'on':''}" title="${esc(w.m)}" onclick="wearIt('${w.k}')" ${!own&&lk&&!w.iap?'disabled':''}>${w.n}${own?'':lk?` · ${RANKS[w.rank].n}${w.iap?' / فتح '+fmt(Math.round(w.p*1.6)):''}`:` · ${w.p}`}</button>`}).join('')}</div>`;
 $('ccForm').innerHTML=`<label>الاسم</label><input id="cName" value="${esc(c.name)}" maxlength="20" style="font-family:inherit;font-size:15px;padding:5px 8px;border:1px solid var(--rule);border-radius:8px">
 <label>الطول: ${c.h} سم</label><input type="range" min="150" max="200" value="${c.h}" oninput="S.ch.h=+this.value;renderChar()" onchange="refresh()">
 <label>الوزن: ${c.wt} كغ</label><input type="range" min="50" max="130" value="${c.wt}" oninput="S.ch.wt=+this.value;renderChar()" onchange="refresh()">
 <label>البنية</label>${opt('build',['نحيف','متوسط','عريض'])}<label>الوجه</label>${opt('face',['بيضاوي','مدوّر','طويل'])}<label>لون البشرة</label>${opt('skin',['فاتح','حنطي','أسمر','داكن'])}
 <label>الشعر (يبين بدون غترة)</label>${opt('hair',['أصلع','قصير','مجعد','طويل'])}<label>اللحية</label>${opt('beard',['بدون','خفيفة','سكسوكة','عارضين','كثّة'])}
 <label>اللبس</label>${wopt('body')}<label>الراس</label>${wopt('head')}<label>فوق اللبس</label>${wopt('over')}
 <p class="small">الشمشول: سروال الغوص الأسود القديم. السديري: صدرية بدون أكمام. البشت: للديوانية والمناسبات. القحفية: طاقية بيضا تنلبس تحت الغترة. اللبس شكل بس، ما يأثر على الصيد.</p>`;
 $('cName').onchange=e=>{S.ch.name=e.target.value.trim()||'بو سالم';refresh()}}
function wearIt(k){const w=byId(WEAR,k,'k');if(!S.wear[k]){const lk=w.rank&&rank()<w.rank,p=lk?Math.round(w.p*1.6):w.p;if(lk&&!w.iap)return toast(`برتبة ${RANKS[w.rank].n}`);if(!pay(p))return;S.wear[k]=1;toast('اشتريت '+w.n)}S.ch[w.s]=k;refresh()}

/* ---------- الدوريات ---------- */
let PAT=null;
function patrolTick(){if(PAT||!$('alert').hidden||document.hidden)return;const sp=spot();if(!sp)return;if(!atSea()&&!sp.shore)return;if(!atSea()&&!S.fishing&&!sp.z)return;
 let p=sp.z=='cg'?.3:sp.z?.22:.03;if(atSea()&&isNight(now()))p+=.1;if(Math.random()<p)patrolRoll(1)}
function patrolRoll(p){if(PAT||Math.random()>p)return;const sp=spot();if(!sp)return;
 const v=violations();const zone=v.find(x=>['cg','bay','epa'].includes(x.k));const by=zone?PEN[zone.k].by:v.some(x=>x.k=='prot')?'الهيئة العامة للبيئة':v.some(x=>x.k=='night')?'خفر السواحل':'الثروة السمكية';
 const radar=atSea()&&(S.dev.radar1||S.dev.radar2);
 if(radar){const secs=S.dev.radar2?20:12;PAT={by,t:Date.now()+secs*1000};
  alertBox('الرادار: زورق يقرّب',`${S.dev.radar2?`<b>${by}</b> `:'زورق '}على بعد ${S.dev.radar2?6:3} ميل. يوصلك خلال ${secs} ثانية.${v.length?'<br>عندك مخالفات: '+v.map(x=>esc(x.why)).join('، '):'<br>ما عندك مخالفة ظاهرة.'}`,[['انسحب للمرسى',()=>{PAT=null;backToMarina();if(zone)gainXP(0)},'warm'],['خلني',()=>{setTimeout(()=>{PAT=null;inspect(by)},Math.max(0,PAT.t-Date.now()))}]]);return}
 PAT={by};inspect(by)}
function inspect(by){PAT=null;const v=violations();
 if(!v.length){gainXP(5);addLog(by,[{why:'تفتيش روتيني: كل شي سليم',fine:0}]);save();renderPlayer();return alertBox(`تفتيش: ${by}`,'شيّكوا على السحارة والعدة والمكان: كل شي سليم. «الله يعطيك العافية» (+5 خبرة).')}
 const items=[];let fine=0,xp=0,imp=0;const conf=new Set();
 for(const x of v){const pen=PEN[x.k];fine+=pen.fine;xp+=pen.xp;if(pen.imp&&atSea())imp=Math.max(imp,pen.imp);items.push({why:x.why,fine:pen.fine,by:pen.by,real:pen.real||''});if(x.c)conf.add(x.c);if(['cg','bay','epa'].includes(x.k))S.box.forEach(c=>conf.add(c))}
 S.box=S.box.filter(c=>!conf.has(c));S.money-=fine;gainXP(-xp);if(imp){S.boatAt='impound';S.impFee=imp;S.loc='shaab';S.marina=null;resetFS()}
 S.fines.push({t:now(),fine});addLog([...new Set(items.map(i=>i.by))].join(' و'),items);save();refresh();
 alertBox(`مخالفة: ${[...new Set(items.map(i=>i.by))].join(' و')}`,items.map(i=>`<p style="margin:4px 0"><b>${esc(i.why)}</b><br>غرامة ${ROU(i.fine)} · ${esc(i.by)}${i.real?`<br><span class="small">${esc(i.real)}</span>`:''}</p>`).join('')+`<p>المجموع: ${ROU(fine)} · نقصت خبرتك ${xp}${conf.size?` · صادروا ${conf.size} سمكة`:''}${imp?` · <b>حجزوا الطراد</b> (فك الحجز ${ROU(imp)})`:''}</p>`,[['فهمت','','red']])}

/* ---------- القوانين ---------- */
function renderLaw(){
 $('lawRules').innerHTML=`<h3>المناطق</h3><table><tr><th>المكان</th><th>منو يراقب</th><th>ليش</th></tr>${SPOTS.filter(s=>s.z).map(s=>`<tr><td>${s.n}</td><td>${PEN[s.z].by}</td><td class="small">${esc(s.zn)}</td></tr>`).join('')}</table>
 <h3>الحد الأدنى للطول (القرار 222/2020)</h3><p>${FISH.filter(f=>f.min).map(f=>`${f.n} ${f.min} سم`).join(' · ')}. اللي أصغر يرجع البحر فوراً.</p>
 <h3>الحظر والحماية</h3><p>الزبيدي: محظور صيده وتداوله من 1 يونيو لين 15 يوليو (القرار 788/2017). الجرجور واللخمة والدلافين والسلاحف: ممنوعة على الهواة وترجع البحر. الهاوي يصيد بالخيط والسنارة بس، وما يبيع صيده (222/2020). ساعات الإبحار من 6 الصبح لين 6 المغرب (مصدر قديم).</p>
 <h3>الدوريات بهاللعبة</h3><table><tr><th>الجهة</th><th>تراقب</th><th>العقوبة باللعبة</th></tr><tr><td>خفر السواحل</td><td>مناطق منع التواجد (A–G، العكاز – عشيرج) والحدود وساعات الإبحار</td><td>غرامة + حجز الطراد</td></tr><tr><td>الثروة السمكية</td><td>الأماكن الممنوعة، الحد الأدنى، مواسم الحظر</td><td>غرامة + مصادرة الصيد</td></tr><tr><td>الهيئة العامة للبيئة</td><td>الحيوانات المحمية والمحميات (المادة 100)</td><td>غرامة + مصادرة + حجز</td></tr></table>
 <p class="small">الرادار ينبّهك قبل ما توصل الدورية: تقدر تنسحب. كل غرامة تبيّن سببها. المبالغ باللعبة مو المبالغ الحقيقية؛ الحقيقي المنشور مكتوب تحت كل مخالفة إذا لقيناه.</p>`;
 $('lawLog').innerHTML='<h3>سجلك ويا الدوريات</h3>'+(S.log.length?S.log.map(l=>`<div class="item"><div class="nm"><b>${l.by} · ${new Date(l.t).toLocaleString('ar-KW-u-nu-latn',{timeZone:'Asia/Kuwait',dateStyle:'short',timeStyle:'short'})}</b><span>${l.items.map(i=>esc(i.why)).join(' · ')}</span></div><div>${l.total?ROU(-l.total):'<span class="tag ok">سليم</span>'}</div></div>`).join(''):'<p class="small">نظيف لين الحين.</p>')+`<p style="margin-top:14px"><button class="btn sm alt" onclick="if(confirm('تبي تبدأ من جديد؟')){localStorage.removeItem(KEY);location.search=''}">ابدأ من الصفر</button></p>`}

/* ---------- التصميم: 21 نقطة ---------- */
const D21=[
 ['التقدّم من السيف لطراد وعدة متقدمة','انبنى','6 رتب، 5 طراريد، والقرارات تأثر على الصيد والفلوس والعدة'],
 ['وقت اللعبة = وقت الكويت بالدقيقة (ليل، جو، بحر، ماية، سجي وثبر، قمر)','انبنى، والماية والجو تقريبي','الساعة والتاريخ الهجري والشمس والقمر حقيقية. الماية نموذج فلكي، والجو متوسطات شهرية: لازم تنربط بجداول المد الرسمية والأرصاد'],
 ['خريطة واقعية للمحادق والجزر بمسافات حقيقية، والبعيد ينفتح بعدين، وتنقّل سريع','انبنى','ساحل حقيقي و42 محدق بإحداثيات من الأطلس، والمسافة بالميل البحري، والتنقل يكلّف ديزل'],
 ['من السيف، لطراد ينسحب بالسيارة، لطراد أكبر ومرسى من بيع السمك','انبنى','سيارة صالون ← وانيت ← جيب، وطراد 16 ← 40 قدم'],
 ['تربط الطراد بالتريله وتسحبه وتنزّله','انبنى','4 خطوات: ربط، شبك، سحب، إنزال'],
 ['مراسي برسوم، والإنزال على حسب الماية، وأحياناً تنطر','انبنى (الرسوم تقديرية)','كل مسنة لها ماية مطلوبة، واللعبة تقولك الساعة كم توصل'],
 ['سعر الطراد وحجمه وسرعته حسب التقدّم، والكبير يبيله مرسى ومصاريف','انبنى','مدى وسرعة وديزل ورياح يتحملها، و26 قدم وفوق يبيله مرسى'],
 ['سوق تبيع فيه، وعملة تنشرى من المتجر','انبنى (الشراء نموذج)','البيع يبيله رخصة صياد بسبب القرار 222/2020، وقبلها تهدي للديوانية'],
 ['السمك الكبير يبيله عدة تناسبه وإلا يفلت أو ينقطع الخيط','انبنى','قوة الخيط، وتحمّل الميدار بقياسه، واليزة، والمسيم، واللحف بالصخر'],
 ['دكان بعدة وأجهزة مقفولة بالرتبة: سيب، سكوني، مجدمي، نوخذة، كابتن، قبطان','انبنى','«سيب سكوني» فصلناها رتبتين لأنها دورين مختلفين بالسفينة'],
 ['أجهزة الطراد (القارمن، البلاد، الرادار) بأسعار وقدرات حسب حجم الطراد','انبنى','كل جهاز يبيله طراد بحجم معين'],
 ['القارمن للمواقع والطرق، والرادار ينبه من خفر السواحل والبيئة والثروة','انبنى','بدون قارمن ما تلقى القطعة بالضبط، والرادار يعطيك وقت تنسحب'],
 ['3 أنواع بلاد: عمق، عمق وقاع، متطور يبيّن السمك والسطّاح','انبنى','كل نوع يرفع الاحتمال بشكل مختلف'],
 ['خفر السواحل: مناطق ممنوعة وحدود، وحجز أو غرامة','انبنى','مناطق القرار 1907/2024 مرسومة على الخريطة'],
 ['البيئة: الحيوانات الممنوعة، غرامة ومصادرة','انبنى','جرجور ولخمة وحمسة تطلع صيد عرضي ولازم ترجع'],
 ['الثروة السمكية: الأماكن الممنوعة، والعقوبة تبيّن السبب وتأثر على الفلوس والعدة والتقدم','انبنى','الجون والحيشان والرشدان، والحد الأدنى، وموسم حظر الزبيدي'],
 ['لبس وسكنات من التراث البحري الكويتي','انبنى','دشداشة، وزار، شمشول، ثوب النوخذة، غترة وعقال، شماغ، قحفية، سديري، بشت'],
 ['الحسبة: طول، وزن، بنية، وجه، شعر، لحية، ومصطلحات تراثية بمعانيها','انبنى','الرتب والعدة والترديعات كلها بمعانيها'],
 ['طرق الصيد: سنارة، خيط، تشخيط، جق، وكل سمكة لها ظروفها','انبنى','43 سمكة لكل وحدة شهر ووقت وماية وعمق وقاع وطريقة وييمة'],
 ['الييم الطبيعي والصناعي وفعاليته حسب السمكة والموسم والمكان والطريقة، والحي والميت','انبنى، والمنشوسة تقديري','31 ييمة: الحاسوم طلع سمكة البياض، والمنشوسة ما لقينا مصدر يوصفها'],
 ['نوع الخيط وثخنه يأثر على الاحتمال والسحب، وترتيب الترديعة (البلد والميدار والمسافة بينهم)','انبنى','8 ترديعات، 10 نمر خيط، 9 أوزان بلد، 26 قياس ميدار']];
/* ملف «أسماك لعبة حداق» */
const DF=[
 ['43 سمكة بالطول والوزن','انبنى','40 نوع من ملفك (المزيزي والبالول والطريجعي أسماء أحجام) · والزبيدي والميد والبياح من القائمة القديمة بعلامة «مو بقائمتك»'],
 ['السبيطي الصغير مزيزي، والهامور الصغير بالول، والنقرور تحت الكيلو طريجعي','انبنى','الاسم يتغير بوزن السمكة اللي صدتها: تحت 0.35 مزيزي، تحت 1.4 بالول، تحت 1 طريجعي'],
 ['الشعم والقرقفان أقصاهم 2 كغ، والنقرور من كيلو','انبنى','من جدولك مباشرة'],
 ['القبقب ينقاس بعرض الصدفة، والخثاق بطول جسمه بدون الأذرع','انبنى','بطاقة الصيد تكتب وش انقاس'],
 ['الوزن يتناسب مع الطول والنوع','انبنى','و = a × ط^b محسوبة لكل سمكة من أصغر وأكبر حجم بجدولك'],
 ['الاحتمال يقل كل ما قربت السمكة من حجمها الأقصى','انبنى','أكبر 20% من الحجم تطلع أقل من 1 من كل 400، والميدار الكبير يطفّش الصغير'],
 ['استبعاد البزيمي والكاسور والحف','انبنى','ما هم باللعبة'],
 ['التعرّف على الأسماك الجديدة','انبنى (2 تقديري)','18 تأكدت بمصدر · العظيمي والجليجل ما تأكدنا · اليريور قرش محمي بالقرار 222/2020: ينصاد ولازم يرجع']];
/* جدول الييم ومعدات التشخيط (16 ديسمبر) */
const DB=[
 ['18 ييمة طبيعية بحالاتها: حي / ميت / مقطع / مقطعة / مجهز / طبيعي','انبنى','الربيان، الشريب، الخثاق، الزورية، الميدة، اليوافة، السلس، المنشوسة، الحاسوم، النغاقة، البربوج، الجم، اليمامة، صلاخة ميد، صلاخة يوافة، المصير (مصران الدجاج)، العجينة، الخبز'],
 ['الخثاق حي أو ميت أو مقطع','انبنى','الحي يرفع للهامور والشيمة، والكامل يجيب الأكبر، والمقطع صغير ويفوح: أحسن للنقرور والنويبي والشعري'],
 ['الحالة من نفس اللي عندك','انبنى','الحي تقدر تستخدمه ميت، والخثاق تقطّعه، والميدة واليوافة تصلخها · الشريب الميت من الحي'],
 ['الميرور: أحجام وألوان وأعماق غوص','انبنى (اللون تقديري)','6 أحجام (7–18 سم) × 7 ألوان × 6 غوص (1–12 م بأرقام اللسان مثل رابالا 10–40) · مرسوم بمقاسه ولسانه · للتشخيط والرمي بالسنارة · «الچنعدة كل سنة تضرب على لون ميرور»: لون السنة يرفعه ×1.3'],
 ['الجق: أحجام وألوان وأوزان','انبنى','7 أوزان (20–200 غ) بأحجامها · الوزن لازم يغلب العمق والماية مثل البلد، والخفيف ما يوصل القاع'],
 ['البورد: أداة تشخيط بأحجام وأعماق','انبنى (العمق تقريبي)','صغير ~3 م، وسط ~6 م، كبير ~10 م زيادة على لسان الميرور · الكبير يبيله خيط أثخن · إذا غاص أكثر من القاع يعلق'],
 ['الاحتمال حسب نوع الييمة وحجمها وحالتها ومناسبتها','انبنى','الحجم: الكبيرة ما ينبر عليها الصغير وتجيب الكبير · اللون: حسب صفاء الماية والضو · العمق: السمك اللي فوق والي بنص الماية والي عند القاع · كلها تبين بقراءة العدّة'],
 ['اللور والقفشة طلعت من القائمة','انبنى','اللي عنده منها صار ميرور بنفس اللون تقريباً']];
/* من فكرة الجون (17 ديسمبر): ثلاث أفكار مطورة بطريقتنا */
const DJ=[
 ['علاماتي: تحفظ محدقك وتنسخ علامة ربعك','انبنى','بالقارمن تحفظ مكانك بالضبط بإحداثياته (من زر «احفظ علامة هني» أو بعد ما تصيد) وتسميها · تنسخها لربعك، وتلصق علامتهم بالأرقام العربية أو الإنجليزية وتنربط بأقرب محدق · وأنت عليها سمك القاع يزيد شوي، والسمكة اللي صدتها فيها تزيد أكثر · مكان «حفظ مكان» بالجون، وطلب الإحداثيات بالأرقام اللي ما انسوى عندهم'],
 ['تجمّع السمك: طيور تغوص والماية تفور','انبنى (التوقيت تقريبي)','يطلع على الچنعد والخباط والضلعة والتونا والحمام بموسمهم، بالفجر والمغرب أكثر، ويحب جرة الماية · يقعد 20–40 دقيقة ويمشي مع الماية · تشوفه لين 6 أميال بالطراد (12 بالرادار) و3 من السيف · على الخريطة وبالمشهد · بالييمة اللي فوق يضرب أكثر بأربع مرات · مو عشوائي مثل الجون: نفس التجمّع لكل اللاعبين بنفس الوقت'],
 ['السحارة لها سعة وثلج وتقدر ترمي','انبنى','السطل 8 كغ · السحارة 25 بالبر، وبالطراد من 40 (16 قدم) لين 300 (لنش 40) · الثلج يكفي 6–24 ساعة حسب حرارة الجو، وبعده السمك يخرب أسرع بالحر · إذا امتلت تفتحها وترمي اللي ما تبيه أو ترجّع السمكة · بدال مصادرة الدورية بالجون: الحد هني حجم السحارة مو قانون مخترع']];
/* من الألعاب للعبتنا (17 ديسمبر): نقاط قوتهم مطورة، ونقاط ضعفهم متجنبة */
const DG=[
 ['بحر حي بدل الأزرار (Dredge وBarents يزيفون الماية بذكاء)','انبنى','مشهد مرسوم فوق المسرح: السما حسب الفجر والنهار والمغرب والليل والقمر، والموج حسب الريح، والماية الكويتية العكرة، والقاع حسب نوعه (صخر، مرجان، غارق، طين، رمل) · الطراد يتمايل وله انعكاس، والنوخذة بالغترة، وعلى السيف تشوفه واقف'],
 ['النبرة بثلاث قنوات: الخيط والصوت والاهتزاز (Ace Fishing وRussian Fishing 4)','انبنى (الاهتزاز بالأندرويد بس)','الخيط يرجف بالمشهد، وصوت طقة للنبرة الخفيفة وضربة للقوية، واهتزاز بالأندرويد · سفاري الآيفون ما يسمح بالاهتزاز للصفحات'],
 ['صوت بدون ملفات (Web Audio)','انبنى','صوت البحر يتغير مع الريح، وصفير الخيط يوم تركض السمكة، وطقطقة المكينة يوم تكرب، وانقطاع الخيط، والطرطشة · زر يسكته'],
 ['لون الخيط يقول لك الشد (Russian Fishing 4)','انبنى','الخيط بالمشهد يحمر كل ما قرب من حد القطع'],
 ['السونار يرسم أقواس السمك (Fishing Planet)','انبنى','حسب جهازك: الفش الأول عمق بس، والثاني القاع، والثالث أقواس السمك'],
 ['ألبوم وأرقام قياسية وكؤوس (Fishing Clash)','انبنى','«صدت كذا من 43» · أكبر وحدة لكل نوع · «أول مرة تصيدها» و«رقمك القياسي الجديد» · كأس للي توصل 80% من أقصى حجم'],
 ['مهمة اليوم بدون طاقة ولا صناديق حظ','انبنى','وحدة كل يوم بتوقيت الكويت من سمك الموسم: صيد نوع، صيد بالحي، رجّع سمك، سمكة فوق 3 كغ، 3 أنواع · الجايزة ثابتة'],
 ['تبادل العلامات (لاعبين الجون يتبادلونها)','انبنى','زر «شارك العلامة»: السمكة والوزن والطول والمكان بإحداثياته والييمة والخيط'],
 ['أول رحلة: النوخذة يعلمك','انبنى','أربع خطوات قصار ويختفي'],
 ['النبر صار يتغير بالوقت والماية','انبنى','قبل كان كل 4 ثواني أي ساعة وأي مكان · الحين بالعدة الصح ووقت السمك ~8 ثواني، والعادي ~20، والخفيف دقيقة، والماية الميتة دقايق'],
 ['تجنبنا: القمار وصناديق الحظ والطاقة','انبنى','Fishing Clash وLet\'s Fish وFish of Fortune عليهم علامة «قمار محاكى» · عندنا الصيد بالعدة والمعرفة بس'],
 ['تجنبنا: ضياع الصيد وارتفاع الأسعار (شكاوى الجون)','انبنى','الحفظ على جهازك، والأسعار ثابتة'],
 ['تجنبنا: ما فيه زر ترجيع والسحارة تمتلي زبالة (الجون)','انبنى','الترجيع دايماً موجود وله خبرة، وما ينحط شي بالسحارة غصب'],
 ['تجنبنا: ماية صافية زرقا مو مال الكويت، ونهار بس (الجون)','انبنى','ماية الخليج العكرة بلونها، والليل والفجر والمغرب كلها'],
 ['تجنبنا: صورة المتجر غير اللعبة','انبنى','اللي بالصور هو اللي باللعبة']];
/* التعديلات الثمانية (16 ديسمبر) */
const D8=[
 ['المصطلحات البحرية الكويتية، والرياح بأسمائها، و«ينبر/يضرب» بدال «يعض»','انبنى','الرياح: شمال، بارح، نعشي، كوس، سهيلي (من الجنوب الغربي)، جنوبي، مطلعي، غربي، ياهي · جرة الماية · السجي والثبر والرشة · اكرب عليه · لحف وخيّش'],
 ['اختيار الطريقة: الخيط اليدوي أو السنارة','انبنى','الخيط باليد تحس بالنبرة وتلحق تشبك أسرع، والسنارة ترمي أبعد من السيف وتمتص الضربة وما ترمي بلد فوق 5'],
 ['الترديعة بدال الركة، 8 أنواع تأثر على الصيد','انبنى','بلد وميدار، ركة صغيرة، ركة ذراع، ركة باع، علاق، طفاحي، مسيم ركة، مسيم علاق · لكل وحدة مكان الييمة وطول الهدّة والعلقة'],
 ['الخيط من 25 لين 120، يأثر على الاحتمال والتحمل وينقطع','انبنى','النمرة = الثخن بالمليمتر ×100 (35 = 0.35 مم) · 0.50 مم يشيل ~13.5 كغ · الثخين يبين للحذر ويزيد جرة الماية على البلد'],
 ['الميادير بقياسها الحقيقي: 12 لين 1، و1/0 لين 19/0، مرسومة','انبنى (المقاس بالمم تقريبي)','26 قياس · لكل سمكة مدى يناسب حلجها · الكبير يطفّش الصغير ويجيب الكبير · الصغير ينفتح مع السمكة الكبيرة'],
 ['البلد من ربع لين 8 حسب العمق والتيار والترديعة والطريقة','انبنى (رقم 1 ≈ أونصة تقديري)','البلد المطلوب = ثخن الخيط × العمق × جرة الماية² · الخفيف يشيل الييمة ويتدحرج على الصخر، والثقيل يحس فيه الحذر ويغرز'],
 ['17 ييمة جديدة، والحي والميت يفرق','انبنى (المنشوسة تقديري)','خثاق، زورية، صلاخة ميد، صلاخة يوافة، عجينة، مصير، بربوج، حاسوم، سلس، نغاقة، جم، يمامة، ميدة ميتة، منشوسة'],
 ['الصيد يعتمد على العدة مو على الحظ','انبنى','«قراءة العدّة»: كل عامل ورقمه لسمكتك، والعدة المقترحة لها']];
function renderDesign(){const T=(rows,h)=>`<table><tr><th>#</th><th>${h}</th><th>الحالة</th><th>كيف</th></tr>`+rows.map((r,i)=>`<tr><td>${i+1}</td><td>${r[0]}</td><td><span class="tag ${/تقديري|يتأكد|تقريبي|نموذج/.test(r[1])?'warn':'ok'}">${r[1]}</span></td><td class="small">${r[2]}</td></tr>`).join('')+'</table>';
 $('design21').innerHTML='<h3>من فكرة الجون</h3>'+T(DJ,'الفكرة')+'<h3 style="margin-top:18px">من الألعاب للعبتنا</h3>'+T(DG,'نقطة القوة أو الضعف')+'<h3 style="margin-top:18px">جدول الييم ومعدات التشخيط</h3>'+T(DB,'البند')+'<h3 style="margin-top:18px">ملف أسماك حداق</h3>'+T(DF,'ملاحظتك')+'<h3 style="margin-top:18px">التعديلات الثمانية</h3>'+T(D8,'التعديل')+'<h3 style="margin-top:18px">التعليمات الـ21</h3>'+T(D21,'تعليمتك')}

/* ---------- تشغيل ---------- */
$('prev').onchange=e=>{PREV=+e.target.value;tickHeader.force=1;lastMin=-1;tickHeader();renderTab()};
buildMap();renderPlayer();go('sea');tickHeader.force=1;tickHeader();
setInterval(tickHeader,1000);setInterval(patrolTick,15000);
document.addEventListener('keydown',e=>{if(e.code=='Space'&&FS.st=='fight'){e.preventDefault();FS.hold=1}if(e.code=='Space'&&FS.st=='bite'){e.preventDefault();strike()}});
document.addEventListener('keyup',e=>{if(e.code=='Space')FS.hold=0});
if(Q.has('test'))window.__W={S,FS,chances,suggest,sinkNeed,rigFit,hookFit,buyHook,buySink,renderFish,tideState,tideH,sun,moonAge,tali,weather,canGo,travel,startDrop,hook,landed,inspect,violations,go,refresh,patrolRoll,launch,nextTides,hijriDay};

/* ---------- الآيفون: تثبيت على الشاشة الرئيسية وشغل بدون نت ---------- */
(function(){const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1);
 const standalone=window.navigator.standalone||matchMedia('(display-mode: standalone)').matches;let seen=0;try{seen=localStorage.getItem('hw-inst')}catch(e){}
 if((ios||Q.has('ios'))&&!standalone&&!seen)$('install').classList.add('on');
 if('serviceWorker' in navigator&&location.protocol=='https:'&&!/claude\.ai|claudeusercontent/.test(location.host)){try{navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}}
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){tickHeader.force=1;lastMin=-1;tickHeader()}});
 document.addEventListener('gesturestart',e=>{if(FS.st=='fight')e.preventDefault()});})();
