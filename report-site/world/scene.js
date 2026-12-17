/* =====================================================================
   مشهد الحداقة الحي + الصوت + الألبوم + مهمة اليوم + المشاركة
   مأخوذ من أقوى ما بألعاب الصيد (visual_presentation.md · aljoun_visual_teardown.md · store_scan_*.md):
   - الماية مزيفة بذكاء مثل Dredge: موجتين جيب، لمعة شمس، انعكاس الطراد مقلوب وباهت، أثر ورا الطراد
   - النبرة على ثلاث قنوات مع بعض: الخيط يرجف + صوت + اهتزاز (Ace Fishing وRF4)
   - الخيط لونه وانحناءه يبين الشد (RF4)
   - البلاد يبين السمك أقواس فوق القاع (RF4 بحر النرويج، Fishing Planet) بس إذا عندك الجهاز
   - الألبوم والأرقام القياسية (Fishing Clash) بدون صناديق حظ ولا طاقة تنتظرها
   ===================================================================== */

/* ---------- الصوت: يتولّد بالمتصفح بدون ملفات ---------- */
const SND={ctx:null,master:null,zing:null,noise:null,last:0};
function sndInit(){if(SND.ctx||S.mute)return;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
 try{const c=new AC();SND.ctx=c;SND.master=c.createGain();SND.master.gain.value=.55;SND.master.connect(c.destination);
  const len=c.sampleRate*2,buf=c.createBuffer(1,len,c.sampleRate),d=buf.getChannelData(0);let b=0;for(let i=0;i<len;i++){const w=Math.random()*2-1;b=.97*b+.03*w;d[i]=w*.6+b*2.5}SND.noise=buf;
  // البحر: ضجيج من تحت الفلتر وموجة بطيئة تعلّيه وتنزّله
  const src=c.createBufferSource();src.buffer=buf;src.loop=true;const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=520;
  const g=c.createGain();g.gain.value=.11;const lfo=c.createOscillator(),lg=c.createGain();lfo.frequency.value=.13;lg.gain.value=.07;lfo.connect(lg);lg.connect(g.gain);
  src.connect(lp);lp.connect(g);g.connect(SND.master);src.start();lfo.start();SND.sea=g;
  // صفير الخيط لما السمكة تركض
  const z=c.createBufferSource();z.buffer=buf;z.loop=true;const bp=c.createBiquadFilter();bp.type='bandpass';bp.frequency.value=2800;bp.Q.value=4;const zg=c.createGain();zg.gain.value=0;
  z.connect(bp);bp.connect(zg);zg.connect(SND.master);z.start();SND.zing=zg;SND.zbp=bp}catch(e){SND.ctx=null}}
function sndToggle(){S.mute=S.mute?0:1;save();if(S.mute&&SND.ctx){SND.ctx.close();SND.ctx=null}else sndInit();renderStage()}
function tone(f,dur,vol,type,f2){const c=SND.ctx;if(!c)return;const o=c.createOscillator(),g=c.createGain(),t=c.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);
 g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0008,t+dur);o.connect(g);g.connect(SND.master);o.start(t);o.stop(t+dur+.02)}
function burst(dur,vol,ft,f0,f1){const c=SND.ctx;if(!c)return;const s=c.createBufferSource(),fl=c.createBiquadFilter(),g=c.createGain(),t=c.currentTime;s.buffer=SND.noise;fl.type=ft||'lowpass';
 fl.frequency.setValueAtTime(f0,t);if(f1)fl.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0008,t+dur);s.connect(fl);fl.connect(g);g.connect(SND.master);s.start(t,Math.random());s.stop(t+dur+.02)}
const buzz=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};   // الأندرويد بس: سفاري الآيفون ما يدعم الاهتزاز
function sfx(k,x){if(!SND.ctx)return;
 if(k=='tick'){tone(1100,.05,.18,'triangle');burst(.03,.12,'highpass',3000)}
 else if(k=='bite'){tone(140,.22,.5,'sine',70);tone(1200,.04,.18,'triangle');setTimeout(()=>tone(1000,.04,.14,'triangle'),90)}
 else if(k=='snap'){burst(.18,.5,'highpass',2500);tone(700,.25,.25,'sawtooth',90)}
 else if(k=='splash'){burst(.7,.55,'lowpass',2200,260);setTimeout(()=>burst(.35,.25,'lowpass',1200,300),180)}
 else if(k=='drop'){burst(.25,.25,'lowpass',900,200);tone(300,.12,.12,'sine',160)}
 else if(k=='ratchet'){burst(.018,.08,'highpass',4200)}}

/* ---------- المشهد ---------- */
const SC={raf:0,twitch:0,splash:[],seed:1,lastFish:null};
function sceneStart(){if(SC.raf)return;const step=t=>{SC.raf=requestAnimationFrame(step);if(cur!='fish'||document.hidden)return;try{drawScene(t/1000)}catch(e){}};SC.raf=requestAnimationFrame(step)}
const lerp=(a,b,u)=>a+(b-a)*u;
function mixHex(a,b,u){const p=x=>[1,3,5].map(i=>parseInt(x.substr(i,2),16));const A=p(a),B=p(b);return'rgb('+A.map((v,i)=>Math.round(lerp(v,B[i],u))).join(',')+')'}
function drawScene(t){const cv=$('scene');if(!cv)return;const sp=spot();
 const Wc=cv.clientWidth||600,H=200,dpr=Math.min(2,window.devicePixelRatio||1);if(cv.width!=Math.round(Wc*dpr)){cv.width=Math.round(Wc*dpr);cv.height=Math.round(H*dpr)}
 const g=cv.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,Wc,H);
 if(!sp){g.fillStyle='#0d3d4a';g.fillRect(0,0,Wc,H);return}
 const ms=now(),part=dayPart(ms),Wt=weather(ms),set=S.set,bi=baitInfo(set.bait),art=!!(bi&&bi.art),sea=atSea()&&!sp.shore;
 const cur0=effCur(ms,sp),wind=Wt.wind,troll=set.m=='t'&&art,jig=set.m=='j'&&art;
 /* السما حسب الوقت الحقيقي */
 const SK=[['#f3b98a','#9cc3d4'],['#8fcde6','#e3f3f7'],['#ee8a5c','#6a6aa6'],['#0a1430','#1d2b4b']][part];
 const y0=58,yb=H-16;let sg=g.createLinearGradient(0,0,0,y0);sg.addColorStop(0,SK[1]);sg.addColorStop(1,SK[0]);if(part==1||part==3){sg=g.createLinearGradient(0,0,0,y0);sg.addColorStop(0,SK[0]);sg.addColorStop(1,SK[1])}
 g.fillStyle=sg;g.fillRect(0,0,Wc,y0+2);
 const sunX=Wc*.78;if(part==3){g.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<26;i++){const sx=(i*97.3)%Wc,sy=(i*37.1)%(y0-14)+3;g.fillRect(sx,sy,1.2,1.2)}g.fillStyle='#f3f1dd';g.beginPath();g.arc(sunX,18,7,0,7);g.fill()}
 else{g.fillStyle=part==1?'rgba(255,250,220,.95)':'rgba(255,214,150,.95)';g.beginPath();g.arc(sunX,part==1?16:y0-6,9,0,7);g.fill()}
 if(Wt.sky=='غبار'){g.fillStyle='rgba(214,180,120,.35)';g.fillRect(0,0,Wc,y0)}
 // الساحل البعيد: خط ضبابي
 g.fillStyle=part==3?'rgba(40,50,70,.8)':'rgba(120,130,120,.45)';g.fillRect(0,y0-5,Wc,4);
 /* العمق: القاع تحت، وكل متر بمقياس */
 const Dbot=sea?(sp.dep[0]+sp.dep[1])/2:Math.max(1.5,baitDepth(sp,set.m)+1),sc=(yb-y0-6)/Dbot;
 const A=1+wind*.09,speed=troll?3.2:1;
 const wave=x=>y0+A*Math.sin(x*.045-t*1.6*speed)+A*.5*Math.sin(x*.11+t*2.1*speed);
 // الماية: لون جون الكويت (عكر بالطين) وتغمق بالعمق وبالليل
 const murky=sp.bot=='m'||wind>18,top=part==3?'#1a3c45':murky?'#5f8a6c':'#3d8f8c',deep=part==3?'#06161c':'#0a3138';
 const wg=g.createLinearGradient(0,y0,0,yb);wg.addColorStop(0,top);wg.addColorStop(1,deep);g.fillStyle=wg;g.beginPath();g.moveTo(0,H);for(let x=0;x<=Wc;x+=6)g.lineTo(x,wave(x));g.lineTo(Wc,H);g.fill();
 // لمعة الشمس على الماية
 if(part!=3){g.fillStyle='rgba(255,248,220,.55)';for(let i=0;i<22;i++){const px=sunX+Math.sin(i*12.9+t*.7)*42*(1+i%3*.3),py=wave(px)+2+(i%5)*2.2;const a=(Math.sin(t*3+i*1.7)+1)/2;if(a>.55)g.fillRect(px,py,2+a*3,1)}}
 // القاع
 const bcol={r:'#5b5a55',c:'#6c5f55',w:'#3b3a37',m:'#3f4a34',s:'#b9a678'}[sp.bot]||'#7d6f55';
 g.fillStyle=bcol;g.beginPath();g.moveTo(0,H);for(let x=0;x<=Wc;x+=8)g.lineTo(x,yb-3*Math.sin(x*.05)-(sp.bot=='r'||sp.bot=='c'?6*Math.abs(Math.sin(x*.13)):0));g.lineTo(Wc,H);g.fill();
 if(sp.bot=='c'){for(let i=0;i<9;i++){g.fillStyle=['#c96b55','#e0a15a','#8f6fa6'][i%3];g.beginPath();g.arc((i*61+20)%Wc,yb-7,3+i%3,0,7);g.fill()}}
 if(sp.bot=='w'){g.fillStyle='#2b2a28';g.beginPath();g.moveTo(Wc*.6,yb-2);g.lineTo(Wc*.63,yb-20);g.lineTo(Wc*.85,yb-16);g.lineTo(Wc*.88,yb-2);g.fill()}
 /* البلاد: يبين العمق، والقاع، والسمك أقواس (مثل الحقيقي) حسب جهازك */
 const dv=S.dev.fish3?3:S.dev.fish2?2:S.dev.fish1?1:0;
 if(dv&&sea){const c=FS.c||chances(ms,sp);if(dv==3){const n=Math.min(9,Math.round(c.sum/4));for(let i=0;i<n;i++){const fx=Wc*.4+((i*53.7+SC.seed*31)%(Wc*.55)),fy=lerp(yb-10,y0+14,((i*0.37+SC.seed*.11)%1)*.85);g.strokeStyle='rgba(255,214,90,.85)';g.lineWidth=2;g.beginPath();g.arc(fx,fy+4,5+(i%3)*2,Math.PI*1.15,Math.PI*1.85);g.stroke()}}
  g.fillStyle='rgba(0,20,25,.62)';g.fillRect(Wc-94,y0+4,90,dv>1?30:18);g.fillStyle='#9ff0c8';g.font='bold 11px system-ui';g.textAlign='right';g.fillText(`العمق ${fmt(Dbot,1)} م`,Wc-8,y0+16);if(dv>1)g.fillText(BOTN[sp.bot]||'',Wc-8,y0+29)}
 /* الطراد أو السيف */
 const bx=Wc*.3,roll=.035*Math.sin(t*1.3)*(1+wind/12),by=wave(bx)-2;let hx,hy;
 if(sea){g.save();g.translate(bx,by);g.rotate(roll);
  // انعكاس الطراد مقلوب وباهت
  g.save();g.scale(1,-1);g.globalAlpha=.16;g.fillStyle='#ffffff';g.beginPath();g.moveTo(-46,-2);g.lineTo(42,-2);g.lineTo(34,-12);g.lineTo(-40,-12);g.fill();g.restore();
  g.fillStyle='#f4f5f2';g.strokeStyle='#33424a';g.lineWidth=1;g.beginPath();g.moveTo(-46,-14);g.lineTo(46,-16);g.lineTo(36,2);g.lineTo(-40,2);g.closePath();g.fill();g.stroke();
  g.fillStyle='#1f6fa8';g.fillRect(-42,-6,80,3);g.fillStyle='#2c2f33';g.fillRect(-52,-12,7,16);g.fillStyle='#d9dde0';g.fillRect(-6,-26,16,12);g.fillStyle='#2b4a5a';g.fillRect(-4,-25,12,5);
  g.fillStyle='#c33';g.fillRect(28,-34,1.5,20);g.fillRect(29.5,-34,9,6);    // علم صغير
  // الحداق: قاعد على الطرف، غترة بيضا
  g.fillStyle='#ededea';g.beginPath();g.arc(22,-26,5,0,7);g.fill();g.fillRect(18,-22,9,9);g.fillStyle='#c9a27a';g.beginPath();g.arc(23,-26,3,0,7);g.fill();
  g.restore();hx=bx+Math.cos(roll)*30-Math.sin(roll)*(-20);hy=by+Math.sin(roll)*30+Math.cos(roll)*(-20);
  if(troll){g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=1.2;for(let i=0;i<4;i++){const k=(t*40+i*30)%120;g.beginPath();g.moveTo(bx-46-k,wave(bx-46-k)-2*Math.sin(k*.1));g.lineTo(bx-46-k*1.05,wave(bx-46-k)+2+k*.08);g.stroke()}}}
 else{ // السيف: صخر أو رمل والحداق واقف
  g.fillStyle=sp.rocks?'#6e6a63':'#d5c39a';g.beginPath();g.moveTo(0,y0-16);g.lineTo(Wc*.22,y0-12);g.lineTo(Wc*.3,yb);g.lineTo(0,yb);g.fill();
  g.fillStyle='#ededea';g.fillRect(Wc*.17,y0-40,8,22);g.beginPath();g.arc(Wc*.17+4,y0-44,5,0,7);g.fill();g.fillStyle='#c9a27a';g.beginPath();g.arc(Wc*.17+5,y0-44,3,0,7);g.fill();
  if(set.m=='s'||art){g.strokeStyle='#2b2b2b';g.lineWidth=2;g.beginPath();g.moveTo(Wc*.17+6,y0-30);const rt=Math.max(14,y0-58);g.lineTo(Wc*.27,rt);g.stroke();hx=Wc*.27;hy=rt}else{hx=Wc*.17+8;hy=y0-28}}
 /* الخيط والييمة */
 const fight=FS.st=='fight',ten=fight?cl((FS.lastT||0)/FS.G,0,1.3):FS.st=='bite'?.35:.12;
 let D=sea?(art&&!jig?lureRun(sp,set,bi).R:Dbot-.3):Math.max(.6,baitDepth(sp,set.m));
 let ex=troll?bx-60:sea?bx+40:Wc*.42+(set.m=='s'?Wc*.18:0);
 let tx=ex+cur0*38*(troll?0:1),ty=y0+D*sc;if(troll){tx=bx-150-(D*4);ex=bx-70}
 if(jig)ty=y0+(D-1.2-1.2*Math.abs(Math.sin(t*1.7)))*sc;
 if(FS.st=='wait'||FS.st=='idle'){tx+=Math.sin(t*1.1)*2;ty+=Math.sin(t*.9)*1.2}
 if(FS.st=='bite'){SC.twitch=Math.max(SC.twitch,.6)}SC.twitch=Math.max(0,SC.twitch-.016);const tw=SC.twitch>0?Math.sin(t*60)*3*SC.twitch:0;
 if(fight){const u=cl(FS.ln/(FS.ln0||1),0,1.4);ty=y0+Math.max(.3,Math.min(D,D*u))*sc;tx=ex+(FS.run>0?Math.sin(t*5)*26:Math.sin(t*1.5)*10)+cur0*20}
 const lc=fight?(ten<.6?mixHex('#ffffff','#f2c14e',ten/.6):mixHex('#f2c14e','#e8734f',cl((ten-.6)/.5,0,1))):'rgba(255,255,255,.85)';
 g.strokeStyle=lc;g.lineWidth=fight?1.6:1.1;g.beginPath();g.moveTo(hx,hy);const sy=wave(ex);
 g.quadraticCurveTo((hx+ex)/2,Math.max(4,Math.min(hy,sy)-(fight?0:6))+tw,ex,sy);
 const bow=fight?(1-cl(ten,0,1))*10:22*cur0+6;g.quadraticCurveTo(lerp(ex,tx,.5)+bow+tw,lerp(sy,ty,.55),tx+tw,ty);g.stroke();
 // الترديعة أو الييمة الصناعية
 if(!fight){if(art){g.fillStyle=(byId(LCOL,bi.col,'k')||LCOL[0]).b;g.beginPath();g.ellipse(tx,ty,jig?5:8,jig?2:3,troll?Math.PI:0,0,7);g.fill()}
  else{g.fillStyle='#6b7780';g.beginPath();g.ellipse(tx,ty+(rigOf().pos=='b'?0:-6),3,5,0,0,7);g.fill();g.strokeStyle='#d9dde0';g.lineWidth=1;g.beginPath();g.moveTo(tx,ty-4);g.lineTo(tx+12,ty-2+(rigOf().pos=='b'?4:-10));g.stroke();g.fillStyle='#f2a07b';g.beginPath();g.arc(tx+13,ty-1+(rigOf().pos=='b'?4:-10),2.6,0,7);g.fill()}}
 else{ // السمكة على الخيط: حجمها من وزنها
  const L=10+Math.sqrt(FS.W)*9,dir=FS.run>0?-1:1;g.save();g.translate(tx,ty);g.scale(dir,1);g.rotate(Math.sin(t*(FS.run>0?14:6))*.12);g.fillStyle='rgba(30,40,45,.85)';g.beginPath();g.ellipse(0,0,L/2,L/5,0,0,7);g.fill();g.beginPath();g.moveTo(-L/2+2,0);g.lineTo(-L/2-L/4,-L/5);g.lineTo(-L/2-L/4,L/5);g.fill();g.restore()}
 // دواير على الماية وقت النبرة، ورشاش وقت ما تطلع
 if(SC.twitch>.3){g.strokeStyle='rgba(255,255,255,'+(SC.twitch*.8)+')';g.beginPath();g.ellipse(ex,sy,8+(.6-SC.twitch)*30,2+(.6-SC.twitch)*5,0,0,7);g.stroke()}
 SC.splash=SC.splash.filter(p=>(p.l-=.016)>0);for(const p of SC.splash){p.x+=p.vx;p.y+=p.vy;p.vy+=.25;g.fillStyle='rgba(235,250,255,'+p.l+')';g.fillRect(p.x,p.y,2.4,2.4)}
 // تجمّع السمك: طيور تغوص والماية تفور فوق الييم الصغير
 const shx=sea&&shoalsAt(ms).find(z=>z.sp.id==sp.id);
 if(shx){const cx=Wc*.64;if(shx.kind=='birds'){g.strokeStyle='#26302f';g.lineWidth=1.3;for(let i=0;i<8;i++){const ph=t*1.2+i*1.7,bx2=cx+Math.sin(ph*.6+i)*70,dv=((ph*.35+i*.13)%1),dive=dv>.82,by2=dive?y0-30+(dv-.82)/.18*28:y0-24-Math.cos(ph+i)*9,s2=4.5;g.beginPath();if(dive){g.moveTo(bx2-2,by2-5);g.lineTo(bx2,by2);g.lineTo(bx2+2,by2-5)}else{const fl=Math.sin(t*9+i)*2;g.moveTo(bx2-s2,by2-fl);g.quadraticCurveTo(bx2-s2/2,by2-3,bx2,by2);g.quadraticCurveTo(bx2+s2/2,by2-3,bx2+s2,by2-fl)}g.stroke()}}
  g.fillStyle='rgba(240,250,255,.85)';for(let i=0;i<18;i++){const xx=cx-70+((i*41.3+t*26)%140),hop=Math.max(0,Math.sin(t*5+i*1.3));g.fillRect(xx,wave(xx)-hop*5,2,2)}
  g.fillStyle='rgba(220,235,240,.55)';for(let i=0;i<10;i++){const xx=cx-50+((i*29+t*40)%100),yy=y0+6+(i%3)*4+Math.sin(t*3+i)*2;g.fillRect(xx,yy,4,1.4)}}
 // مقياس العمق
 g.fillStyle='rgba(255,255,255,.55)';g.font='10px system-ui';g.textAlign='left';const stp=Dbot>12?5:Dbot>5?2:1;for(let m=stp;m<Dbot;m+=stp){const yy=y0+m*sc;g.fillRect(2,yy,5,1);g.fillText(m+' م',9,yy+3)}
 // صوت: صفير الخيط لما تركض، وطقطقة المكينة لما تكرب
 if(SND.ctx){const z=fight&&FS.run>0?.18+.25*cl(ten,0,1):0;SND.zing.gain.setTargetAtTime(z,SND.ctx.currentTime,.05);if(fight&&FS.hold&&t-SND.last>.075){SND.last=t;sfx('ratchet')}}}
function sceneSplash(){const sp=spot();const cv=$('scene');if(!cv||!sp)return;const Wc=cv.clientWidth||600;const x=atSea()?Wc*.3+40:Wc*.42;for(let i=0;i<34;i++)SC.splash.push({x,y:56,vx:(Math.random()-.5)*4,vy:-2-Math.random()*4,l:1});sfx('splash')}

/* ---------- الألبوم والأرقام القياسية ---------- */
function albumAdd(f,W,cm){if(f.by||f.prot&&!f.L)return;S.album=S.album||{};const a=S.album[f.id]||{n:0,best:0,cm:0,first:now()};a.n++;if(W>a.best){a.best=W;a.cm=cm}S.album[f.id]=a;
 const isRec=a.n>1&&a.best==W;if(f.W&&W>=f.W[1]*.8){S.trophy=S.trophy||{};S.trophy[f.id]=Math.max(S.trophy[f.id]||0,W)}return{first:a.n==1,rec:isRec}}
const albumCount=()=>Object.keys(S.album||{}).filter(id=>FISH.some(f=>f.id==id)).length;

/* ---------- مهمة اليوم: وحدة كل يوم بتوقيت الكويت، بدون حظ ولا طاقة ---------- */
function dailyMission(ms){ms=ms||now();const k=kw(ms),key=`${k.y}-${k.mo+1}-${k.d}`;let h=0;for(const ch of key)h=(h*31+ch.charCodeAt(0))>>>0;
 const ins=FISH.filter(f=>!f.by&&!f.prot&&!f.old&&!f.net&&f.mo[k.mo]>=1.3&&(f.rare||1)>=.5);const pick=ins.length?ins[h%ins.length]:FISH[0];
 const T=[{k:'sp',f:pick.id,need:2,txt:`صيد ${pick.n.split(' (')[0]} مرتين (موسمه الحين)`},{k:'live',need:3,txt:'صيد 3 سمكات بييمة حية'},{k:'rel',need:2,txt:'رجّع سمكتين للبحر (الصغير يكبر)'},{k:'kg',need:1,w:3,txt:'صيد سمكة فوق 3 كيلو'},{k:'kinds',need:3,txt:'صيد 3 أنواع مختلفة اليوم'}];
 return Object.assign({key,rw:150,xp:40},T[(h>>3)%T.length])}
function dailyHit(ev,f,W){const m=dailyMission();S.daily=S.daily&&S.daily.key==m.key?S.daily:{key:m.key,n:0,kinds:[],done:0};const d=S.daily;if(d.done)return;
 let hit=0;if(m.k=='sp'&&ev=='land'&&f.id==m.f)hit=1;else if(m.k=='live'&&ev=='land'&&baitInfo(S.set.bait)&&baitInfo(S.set.bait).live)hit=1;else if(m.k=='rel'&&ev=='rel')hit=1;else if(m.k=='kg'&&ev=='land'&&W>=m.w)hit=1;
 else if(m.k=='kinds'&&ev=='land'&&!d.kinds.includes(f.id)){d.kinds.push(f.id);hit=1}
 if(hit){d.n++;if(d.n>=m.need){d.done=1;S.money+=m.rw;gainXP(m.xp);setTimeout(()=>toast(`خلّصت مهمة اليوم: ${m.txt} · +${m.rw} روبية و${m.xp} خبرة`,4500),600)}}renderDaily()}
function renderDaily(){const box=$('daily');if(!box)return;const m=dailyMission(),d=S.daily&&S.daily.key==m.key?S.daily:{n:0,done:0};
 box.innerHTML=`<h3>مهمة اليوم <span class="small">تتغير الساعة 12 بالليل</span></h3><p style="margin:4px 0">${m.txt}</p><div class="bar ${d.done?'ok':''}"><i style="width:${Math.round(cl(d.n/m.need,0,1)*100)}%"></i></div><p class="small" style="margin:4px 0 0">${d.done?'<b>خلصت ✓</b>':`${d.n} من ${m.need}`} · الجايزة ${m.rw} روبية و${m.xp} خبرة · الألبوم: <b>${albumCount()} من ${FISH.length}</b></p>`}

/* ---------- مشاركة الصيدة والعلامة (لاعبين الجون يتبادلون العلامات بلغة البحر) ---------- */
function shareCatch(){const c=FS.catch;if(!c)return;const f=fishById(c.f),sp=byId(SPOTS,c.spot)||spot(),nm=fishName(f,c.w);
 const txt=`صدت ${nm} ${c.w} كغ${c.cm?` · ${c.cm} سم`:''} ب${sp.n} (${sp.lat.toFixed(3)}، ${sp.lon.toFixed(3)}) · ${baitName(S.set.bait)} · خيط ${S.set.line} — عالم الحداق`;
 if(navigator.share)navigator.share({text:txt}).catch(()=>{});else if(navigator.clipboard)navigator.clipboard.writeText(txt).then(()=>toast('نسخت الصيدة: الصقها لربعك'),()=>toast(txt,6000));else toast(txt,6000)}
