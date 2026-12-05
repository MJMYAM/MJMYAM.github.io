import re,os
D='/tmp/claude-0/s/483508931157/scratchpad/hlr/'
IMG={n:'data:image/jpeg;base64,'+open(D+n+'.b64').read() for n in ['fight','catch','phone','proto','troll','trollfight','jig']}
base=open('/home/user/MJMYAM.github.io/report-site/aljoun/index.html').read()
css=re.search(r'<style>(.*?)</style>',base,re.S).group(1)
css+='''
.cover{background:linear-gradient(172deg,#0b4a5a 0%,#0e5d6e 44%,#fbf8f2 44.2%)!important}
.cover .hero{margin-top:1mm}
.tag.t{background:#e4e6f7;color:#3c4596}
.cover .card{color:var(--ink)}
.fsm{display:flex;flex-wrap:wrap;gap:1.6mm;align-items:center}
.fsm span{background:var(--teal);color:#fff;border-radius:2.4mm;padding:1.2mm 2.6mm;font-weight:700;font-size:9.6pt}
.fsm span.h{background:var(--coral)} .fsm i{color:var(--muted);font-style:normal}
.formula{background:#0b4a5a;color:#e3f1f3;border-radius:3mm;padding:3mm 4mm;font-family:"IBM Plex Mono",monospace;font-size:8.2pt;direction:ltr;text-align:left;white-space:pre-wrap;line-height:1.6}
.mono{font-family:"IBM Plex Mono",monospace;direction:ltr;unicode-bidi:isolate}
.sec p+p{margin-top:2mm}
.sec .tw+p,.sec p+.tw,.sec .grid2,.sec .grid3,.sec h3{margin-top:3mm}
.cnt{font-family:var(--display);color:var(--teal);font-size:11pt;text-align:center}
.shot2{display:grid;grid-template-columns:1fr 46mm;gap:4mm;align-items:start}
.ok{color:#146c3f;font-weight:700}.bad{color:#b9482a;font-weight:700}.mid{color:#8a6a33;font-weight:700}
'''
page=open('/home/user/MJMYAM.github.io/report-site/handline/index.html').read()
SEC={}
for m in re.finditer(r'<section class="sec" id="(\w+)"><h2>.*?</h2>(.*?)</section>',page,re.S):
    SEC[m.group(1)]=m.group(2).strip()
def tables(k): return re.findall(r'<div class="tw">.*?</div>',SEC[k],re.S)
def paras(k): return re.findall(r'<p[^>]*>.*?</p>',SEC[k],re.S)
TOTAL=13
def foot(n,t): return f'<footer class="ft"><span>ميكانيكية الحداق اليدوي · وثيقة تصميم · {t}</span><span class="pn">{n} / {TOTAL}</span></footer>'
def head(k,h,sub=''): return f'<header class="ph"><p class="kicker">{k}</p><h2>{h}</h2>'+(f'<p class="lede">{sub}</p>' if sub else '')+'</header>'
P=[]
# 1 cover
P.append(f'''<section class="pg cover">
<div><p class="k" style="color:#f3c79a;font-weight:700;font-size:10pt;margin:0">وثيقة تصميم · لعبة الحداقة الكويتية · ديسمبر 2026</p><h1>ميكانيكية الحداق اليدوي</h1></div>
<p class="sub">الخيط في إيدك هو الواجهة: بدون عصا ولا بكرة. تحس العضة بأصابعك، وتلشط بالتوقيت، وتوادع السمكة، وتسايسها لين اليزة. بثلاث أساليب: حداق قاعي، وتشخيط، وجق.</p>
<img class="hero" src="{IMG['fight']}" alt="لقطة من النموذج: هامور معلّق ووضع المصمم">
<div class="stats">
<div class="stat"><b>8</b><span>مراحل من الترديع لدفتر الصيد</span></div>
<div class="stat c"><b>3</b><span>أساليب بنفس الإيد</span></div>
<div class="stat"><b>8</b><span>أسماك بسلوك مختلف</span></div>
<div class="stat"><b>7</b><span>إشارات بالخيط والصوت والاهتزاز</span></div>
<div class="stat"><b>8</b><span>طرق خسارة وكل وحدة تعلّم</span></div>
</div>
<h3 style="margin-top:2mm">ثلاث أفكار تخلي اللعبة مختلفة</h3>
<div class="grid3">
<div class="card"><h4>القبضة بدل البكرة</h4><p style="font-size:9.6pt">أي قوة فوق قبضتك تسحب الخيط من بين أصابعك وتحرّ إيدك. ما في دراق ولا زر بكرة.</p></div>
<div class="card"><h4>اللي ما يمسك ما يحس</h4><p style="font-size:9.6pt">الإشارات تنحس بالخيط والصوت والاهتزاز بس وإصبعك ماسك. الإحساس مهارة تتعلمها.</p></div>
<div class="card"><h4>صيدة بدون سعر</h4><p style="font-size:9.6pt">كرت الصيدة يحتفل بالوزن والمهارة، ودفتر الصيد هو التقدم. احتراماً لقرار 222/2020.</p></div>
</div>
<div style="flex:1"></div>
<p class="meta">مبني على أطلس الحداقة في الكويت (العدّة، الطعوم، المواقع، المصطلحات) وتحليل ألعاب الصيد (RF4، Fishing Planet، COTW، Fishing Clash) وتحليل REA للعبة الجون. النموذج التجريبي ينلعب على الجوال والكمبيوتر. الأرقام الرقمية قيم ضبط للعب، مو بيانات مقاسة.</p>
{foot(1,'الغلاف')}</section>''')
# 2 summary + pillars
pill=re.search(r'<div class="grid3">.*?</div>\s*</div>',SEC['pillars'],re.S).group(0)
P.append(f'''<section class="pg sec">
{head('الخلاصة','الفكرة بصفحة وحدة','ليش الحداق اليدوي، وشنو اللي يخليه مختلف عن أي لعبة صيد ثانية.')}
<div class="callout"><h3>القرار</h3><p>قلب اللعبة هو <b>الحداق اليدوي بالخيط</b>: اللاعب يمسك الخيط بإصبع واحد على الشاشة. القبضة تمسك، الفلتة تعطي خيط، السحب لتحت يجيب ذراع ذراع، والسحبة السريعة لشطة. وكل سمكة كويتية لها إشارة وسلوك مختلف، والعدّة الصح من الواقع تعطي أفضلية.</p></div>
<h3>أعمدة التصميم</h3>
{pill}
<div class="grid2">
<div class="card"><h4>ليش هذا بالذات؟</h4><ul><li>ما لقينا لعبة مشهورة مبنية على حداق يدوي بدون عصا <span class="tag v">من بحثنا</span>. مساحة فاضية.</li><li>لاعبين الجون طلبوه بالاسم: «حداق الخيط بدون السنانير» <span class="tag v">مراجعات المتجر</span>.</li><li>أكبر نقطة ضعف بالجون (6.2/10) كانت إن الحداق نفسه ما يبين، والمحتوى ينخلص بيوم.</li></ul></div>
<div class="card alt"><h4>شنو تسلّمنا</h4><ul><li><b>وثيقة تصميم</b> فيها 12 قسم: المراحل، التحكم، الإشارات، نموذج القتال، السمك، العدّة، الخسارة، الواجهة، الضبط، والخطوات الجاية.</li><li><b>نموذج تجريبي ينلعب</b> بالمتصفح بثلاث أساليب (حداق قاعي، تشخيط، جق)، وفيه «وضع المصمم» يرسم الأرقام حية.</li><li><b>اختبار آلي</b>: روبوت لعب 18 طلعة وكشف خلل في سرعة السحب وانصلح.</li></ul></div>
</div>
<div class="card hot"><h4>اللي ما نسويه</h4><p>ما في سعر بيع للصيدة، لأن قرار 222/2020 يمنع الهاوي يبيع صيده. التقدم يكون بدفتر الصيد والأرقام القياسية والسمعة بدل الفلوس.</p></div>
{foot(2,'الخلاصة')}</section>''')
# 3 fsm
fsm=re.search(r'<div class="fsm">.*?</div>',SEC['fsm'],re.S).group(0)
P.append(f'''<section class="pg sec">
{head('القسم 2','المراحل (State Machine)','كل طلعة تمر بهالمراحل بالترتيب. المرحلتين بالبرتقالي هم قلب المهارة.')}
{fsm}
{tables('fsm')[0]}
<div class="grid2">
<div class="card"><h4>مدة الطلعة الوحدة <span class="tag t">هدف تصميم</span></h4><p>من التشويح للصيدة: دقيقة لين ثلاث دقايق حسب السمكة. أطول جزء هو الانتظار وقراءة الإشارات، والموادع من ربع دقيقة للشعم لين دقيقتين للهامور الكبير.</p></div>
<div class="card"><h4>الييمة تنقص</h4><p>وقت الانتظار، نقرات الصغار والجم تاكل الييمة شوي شوي. لو خلصت ما في عضة، واللاعب لازم يحس ويرفع ويغيرها. الشريب ما يجيه سرّاق، والخثاق يصمد أطول.</p></div>
<div class="card"><h4>الرجوع للترديع</h4><p>لو سحبت الخيط وأنت تنتظر لين صار أقل من 60% من العمق، ترجع للترديع وتشوّح من جديد. ولشطة بدري ممكن تشيل الييمة (45%).</p></div>
<div class="card"><h4>الحلقة الأكبر</h4><p>طلعة ← دفتر الصيد ← معرفة (أي ييمة لأي سمكة، وأي ماية) ← عدّة أنسب ← سمك أكبر وأصعب. المعرفة نفسها هي التقدم، مو الفلوس.</p></div>
</div>
{foot(3,'المراحل')}</section>''')
# 4 controls + cues
ip=paras('input'); fp=paras('feel')
P.append(f'''<section class="pg sec">
{head('القسمين 3 و4','التحكم وقاموس الإشارات','إصبع واحد للتحكم، و4 قنوات للإحساس.')}
<h3>التحكم</h3>
{tables('input')[0]}
{ip[0]}
<h3>قاموس الإشارات</h3>
{fp[0]}
{tables('feel')[0]}
{fp[1]}
{foot(4,'التحكم والإحساس')}</section>''')
# 5 fight
fg=SEC['fight']
formula=re.search(r'<div class="formula">.*?</div>',fg,re.S).group(0)
cards=re.search(r'<div class="grid2".*?</div>\s*</div>\s*$',fg,re.S).group(0)
rows=''
for n in [25,35,50,70,120]:
    st=65*(n/100)**2; vis=max(0.35,min(1,1.15-n/150))
    use={25:'شعم صغير بالرملي',35:'شعم ونويبي ونقرور',50:'سبيطي (ما يقصه بالغلصمة)',70:'هامور متوسط بالقوع',120:'هامور كبير بالطبعانات'}[n]
    rows+=f'<tr><th>{n}</th><td class="num">{n/100:.2f} مم</td><td class="num">{st:.1f} كجم</td><td class="num">{vis*100:.0f}%</td><td>{use}</td></tr>'
P.append(f'''<section class="pg sec">
{head('القسم 5','نموذج القتال (الموادع)','أربعة أرقام تحكم كل شي: شد الخيط T، وقوة السمكة F، وقبضة الإيد G، وطاقة السمكة S.')}
{paras('fight')[0]}
{formula}
<h3>رقم الخيط: قوته وفرصة العضة <span class="tag t">قيم ضبط</span></h3>
<div class="tw"><table><thead><tr><th>الرقم</th><th>السمك</th><th>يتحمل تقريباً</th><th>فرصة العضة</th><th>يصلح لـ</th></tr></thead><tbody>{rows}</tbody></table></div>
<p style="font-size:9.6pt;color:var(--muted)">الخيط الرفيع يجيب عضات أكثر (السمكة ما تشوفه) بس ينقطع أسرع. هذي المقايضة الأساسية بالترديع. والسبيطي يقص أي خيط أرق من 50 بغلصمته.</p>
{cards}
{foot(5,'نموذج القتال')}</section>''')
# 6 fish
P.append(f'''<section class="pg sec">
{head('القسم 6','سلوك كل سمكة','كل سمكة لها إشارة، ونافذة لشطة، وأسلوب قتال. والييمة الصح تفرق.')}
{paras('fish')[0]}
{tables('fish')[0]}
<h3>أي ييمة لأي سمكة (0–3، من قسم الطعوم بالأطلس)</h3>
{tables('fish')[1]}
{paras('fish')[1]}
<div class="grid3" style="font-size:9.6pt">
<div class="card"><h4>الهامور</h4><p>ضربة بلا مقدمات وأقصر نافذة. أول 3 ثواني يغوص للطبعانة. لو دخلها: فلّت الخيط وانتظر 2.5 ثانية، وبنسبة 65% يطلع.</p></div>
<div class="card"><h4>السبيطي</h4><p>حذر من الخيط الغليظ، ويجر الخيط للصخر. لازم تسحبه بقوة أول الجري، والعلاق يقلل الاحتكاك.</p></div>
<div class="card"><h4>النويبي</h4><p>فمه طري: أي قفزة بالشد فوق الحد تشرم الشفة. المسايسة الهادية هي المهارة هنا.</p></div>
</div>
{foot(6,'سلوك السمك')}</section>''')
# 7 rig + fail
P.append(f'''<section class="pg sec">
{head('القسمين 7 و8','الترديع والماية، وطرق الخسارة','العدّة والماية يغيرون الإحساس، وكل خسارة لها سبب واضح ودرس.')}
{tables('rig')[0]}
{paras('rig')[0]}
<h3>طرق الخسارة</h3>
{tables('fail')[0]}
<div class="card alt"><h4>القاعدة</h4><p>ما في خسارة عشوائية. كل خسارة تطلع للاعب بكلمة من لغة البحر وسبب يفهمه («انشرم: شد مفاجئ على فم طري. سايسه بالراحة»)، عشان الطلعة الجاية يسويها صح.</p></div>
{foot(7,'العدّة والخسارة')}</section>''')
# 8 UI
ux=re.search(r'<div class="grid2">.*?</div>\s*</div>',SEC['ux'],re.S).group(0)
P.append(f'''<section class="pg sec">
{head('القسم 9','الواجهة وكرت الصيدة','الأرقام داخل المشهد قدر الإمكان، وكرت الصيدة يحتفل بالمهارة مو بالسعر.')}
<figure><img class="shot" style="width:86%;margin:0 auto" src="{IMG['catch']}" alt="كرت الصيدة في النموذج"><figcaption>كرت الصيدة في النموذج: الوزن، والطول بالسنتي وبالشبر، والعمق بالباع، ومدة الموادع، وسطر بلغة البحر. وعلى اليسار لوحة العدّة ودفتر الصيد.</figcaption></figure>
{ux}
<div class="shot2">
<div class="card"><h4>الجوال</h4><ul><li>التحكم كله بإيماءة وحدة على المشهد، واليد الثانية حرة.</li><li>الأزرار 44 نقطة وفوق، والتعليمات تحت المشهد مو فوقه.</li><li>الاهتزاز على أندرويد، وعلى آيفون الصوت والحركة يشيلون الإحساس لين النسخة الأصلية (Core Haptics).</li></ul></div>
<figure><img class="shot" src="{IMG['phone']}" alt="النموذج على الجوال"><figcaption>على الجوال (390 نقطة)</figcaption></figure>
</div>
{foot(8,'الواجهة')}</section>''')
# 9 tuning + bot test
tune=re.search(r'<div class="grid3">.*?</div>\s*</div>\s*</div>',SEC['tune'],re.S)
P.append(f'''<section class="pg sec">
{head('القسم 10','الضبط والاختبار الآلي','روبوت يلعب بسياسة بسيطة: يمسك، ويلشط بأول النافذة، ويفلّت لو الشد قرب الحد، ويسحب وقت ما تجري السمكة.')}
<div class="grid3">
<div class="card"><h4>صعوبات</h4><ul><li><b>هاوي:</b> نافذة ×1.5، قبضة +30%، تظهر النافذة.</li><li><b>حداق:</b> القيم الأساسية.</li><li><b>نوخذة:</b> بدون مساعدة، والسمكة تتعافى أسرع.</li></ul></div>
<div class="card"><h4>أهداف القياس</h4><ul><li>اللشطة الصح بعد 10 محاولات: 60–75%.</li><li>الموادع: شعم 8–20 ث، هامور كبير 45–120 ث.</li><li>الخسارة بالقطع: 15–25% بالعدّة المناسبة.</li></ul></div>
<div class="card"><h4>وضع المصمم</h4><p>يرسم T وF وG وS حية فوق المشهد، عشان الضبط يصير بالأرقام بدل التخمين.</p></div>
</div>
<h3>الخلل اللي كشفه الاختبار</h3>
<div class="grid2">
<div class="card hot"><h4>قبل الضبط</h4><p>السحب ما له حد سرعة: الروبوت يجيب حوالي 7 باع بالثانية حتى والسمكة تجري. <b>هامور 4.5 كجم انصاد بـ7 ثواني</b>، والموادع كلها 6–10 ثواني.</p></div>
<div class="card"><h4>بعد الضبط</h4><p>حد للسحب يد على يد (0.6 باع/ث ≈ 1.1 م/ث)، والسمكة اللي تجري تاكل 75% من السحبة، والسحب يضعف كل ما قربت قوة السمكة من القبضة.</p></div>
</div>
<h3>النتايج بعد الضبط (18 طلعة)</h3>
<div class="tw"><table><thead><tr><th>العدّة والمكان</th><th>طلعات</th><th>النتيجة</th></tr></thead><tbody>
<tr><th>شريب · قوع · 35 · ركة ميتة · صيف وجرّة</th><td class="num">3</td><td><span class="ok">3 شعم انصادت</span> بـ25–35 ث</td></tr>
<tr><th>صلاخة · طين · 35 · خراري · وقفة</th><td class="num">3</td><td><span class="ok">نقرور 1.6 كجم (23 ث) ونويبي 1.2 كجم (14 ث)</span>، و<span class="bad">نويبي انشرم</span></td></tr>
<tr><th>ييمة حية · قوع · 70 · علاق · وقفة</th><td class="num">9</td><td><span class="ok">6 انصادت</span>: هامور 6 كجم (50 ث)، سبيطي 4–4.2 كجم (28–44 ث)، سبيطي 1.8 (47 ث)، شعمتين. و<span class="mid">3 هوامير بعدها تقاتل</span> لما وقف الاختبار، منها هامور 12 كجم بعد 90 ث وطاقته 10%</td></tr>
<tr><th>ربيان · قوع · 25 · ركة · بلد 1 · زلازل</th><td class="num">3</td><td><span class="bad">3 مرات انقطع الخيط</span> مع سبيطي 2.8–5 كجم بأول ثانية، لأن الروبوت ما فلّت بعد اللشطة. هذا مقصود: الخيط الرفيع لازم تفلّته</td></tr>
</tbody></table></div>
<p style="font-size:9.6pt;color:var(--muted)">المجموع: 11 انصادت، 4 خسارة لها سبب واضح، 3 بعدها تقاتل. ولا خطأ برمجي ولا طلعة علقت. الشعم كان أطول شوي من الهدف (25–35 ث بدل 8–20). وبعد ضبط ثاني للسحب على السمكة التعبانة (القسم 11) صار الشعم 17–25 ث والهامور 27–32 ث.</p>
{foot(9,'الضبط والاختبار')}</section>''')
# methods pages
M=SEC['methods']; MT=re.findall(r'<div class="tw">.*?</div>',M,re.S); MP=re.findall(r'<p>.*?</p>',M,re.S)
MC=re.findall(r'<div class="card"><h4>.*?</ul></div>',M,re.S)
P.append(f'''<section class="pg sec">
{head('القسم 11','التشخيط والجق بنفس نظام الإيد','أسلوبين جداد بنفس التحكم، وكل واحد يفتح سمك ما يجي بغيره.')}
{MP[0]}
{MT[0]}
<div class="grid2">
<figure><img class="shot" src="{IMG['troll']}" alt="التشخيط في النموذج"><figcaption>التشخيط: الخيط 20 باع ورا الطراد، والقفشة الحمرا على 5 م، والطراد 5 عقد.</figcaption></figure>
<figure><img class="shot" src="{IMG['trollfight']}" alt="موادع على التشخيط"><figcaption>موادع چنعد على التشخيط، وزر «وقّف الطراد» يخفف الشد.</figcaption></figure>
</div>
<div style="font-size:9.4pt">{MC[0]}</div>
{foot(10,'التشخيط')}</section>''')
P.append(f'''<section class="pg sec">
{head('القسم 11 (تكملة)','الجق، والأسماك الجديدة، والاختبار','الضربة تجي والجق نازل، وتنحس كثقل بالسحبة اللي بعدها.')}
<div class="shot2" style="grid-template-columns:1fr 1fr">
<figure><img class="shot" src="{IMG['jig']}" alt="الجق في النموذج"><figcaption>الجق: عداد الإيقاع والارتفاع عن القاع. والرسالة لما سمكة تضرب والجق نازل واللاعب ما حس.</figcaption></figure>
<div style="font-size:9.6pt">{MC[1]}</div>
</div>
<h3>أسماك جديدة</h3>
{MT[1]}
{MP[1]}
<div class="card alt"><h4>كيف يختار اللاعب</h4><p>كل أسلوب يفتح سمك ما يجي بغيره: الچنعد ما يجي إلا بالتشخيط أو الجق، والشماهي بالجق بالأرياق والطبعانات. وكرت الصيدة ودفتر الصيد يكتبون الأسلوب، فيصير الدفتر نفسه خريطة معرفة: أي سمكة بأي أسلوب وأي موسم.</p></div>
{foot(11,'الجق والأسماك')}</section>''')
P.append(f'''<section class="pg sec">
{head('القسم 11 (تكملة)','الاختبار الآلي، وقرار التصميم','روبوت لعب الأسلوبين بنفس سياسة الحداق، وبعدها أعدنا اختبار الحداق القاعي.')}
{MT[2]}
{MP[2]}
<div class="grid2">
<div class="card"><h4>ليش نظام الإيد مو القصبة؟</h4><ul><li>المصادر تقول إن التشخيط والجق اليوم غالباً بالقصبة والمكينة وخيط حرير وليدر <span class="tag v">مصدر</span>.</li><li>إحنا نحولهم لنظام الإيد عشان اللعبة كلها تنلعب بنفس الإحساس وبإصبع واحد <span class="tag i">تصميم</span>.</li><li>نسأل الحداقة: هل في أحد يشخط أو يجق بالخيط باليد؟ ولو القصبة لازمة، تنضاف كعدّة تغيّر قبضة G مو كنظام تحكم ثاني.</li></ul></div>
<div class="card"><h4>شنو تغيّر بالنموذج</h4><ul><li>خانة «الأسلوب» باللوحة، والإعدادات تتغير حسبه.</li><li>سرعة الطراد، والقفشة الحمرا والصفرا والخضرا، والميرور، والبورد رقم 9، ووزن الجق.</li><li>زر «وقّف الطراد» بالموادع، وعداد الإيقاع وارتفاع الجق بالمشهد.</li><li>السحب يد على يد أسرع لما السمكة تعبانة (0.9 باع/ث بدل 0.6).</li></ul></div>
</div>
<div class="card hot"><h4>حدود</h4><p>أرقام العمق والسرعة والارتفاع والأوزان قيم ضبط للعب، مو قياسات. و«أسنان الچنعد تقص الخيط» استنتاج يحتاج تأكيد. والروبوت يقيس سلامة النظام والتوازن، مو المتعة.</p></div>
{foot(12,'الاختبار والقرار')}</section>''')
# 10 next
nx=re.search(r'<div class="grid2">.*?</div>\s*</div>',SEC['next'],re.S).group(0)
P.append(f'''<section class="pg sec">
{head('القسم 12','الخطوات الجاية','اللي نتحقق منه مع حداقة حقيقيين، واللي نبنيه بعدين.')}
{nx}
<h3>خطة الأسابيع الجاية</h3>
<div class="tw"><table><thead><tr><th>#</th><th>الخطوة</th><th>الناتج</th></tr></thead><tbody>
<tr><td class="cnt">1</td><th>جلسة مع 3–5 حداقة</th><td>نخليهم يلعبون النموذج ويوصفون الفرق عن الواقع، ونسجل كلماتهم للإشارات</td></tr>
<tr><td class="cnt">2</td><th>اختبار مع 10 لاعبين</th><td>نقيس نسبة اللشطة الصح ومدة الموادع ونسبة القطع مقابل الأهداف</td></tr>
<tr><td class="cnt">3</td><th>صوت حقيقي</th><td>تسجيل خيط نايلون وأصابع وبلد يلمس القاع بدل الأصوات المولّدة</td></tr>
<tr><td class="cnt">4</td><th>نقل للمحرك</th><td>نفس النموذج الرياضي بالمحرك مع Core Haptics واهتزاز أندرويد</td></tr>
<tr><td class="cnt">5</td><th>توسيع السمك</th><td>من 5 إلى 20 سمكة من الأطلس، مع المواسم والماية</td></tr>
</tbody></table></div>
<div class="card alt"><h4>حدود هذي الوثيقة</h4><p>الأرقام الرقمية (قوة السمك، قوة الخيط، القبضة، النوافذ) قيم ضبط للعب، مو بيانات مقاسة. السلوكيات اللي عليها «مصدر» من الأطلس، واللي عليها «استنتاج» تحتاج تأكيد من حداقة. والاختبار الآلي يقيس سلامة النظام والتوازن العام، مو متعة اللعب.</p></div>
<div class="card"><h4>المصادر</h4><p class="src">أطلس الحداقة في الكويت (العدّة والترديع، الطعوم، المواقع، المصطلحات، قرار 222/2020) · تحليل ألعاب الصيد: Russian Fishing 4، Fishing Planet، Call of the Wild: The Angler، Fishing Clash · تفكيك وتحليل REA للعبة الجون (App Store الكويت، 26 مراجعة) · إرشادات Apple للواجهات (44 نقطة) · Vibration API وCore Haptics · النموذج التجريبي واختباره الآلي (5 ديسمبر 2026)</p></div>
{foot(13,'الخطوات الجاية')}</section>''')
html=f'''<!DOCTYPE html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>تقرير الحداق اليدوي</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;700&family=IBM+Plex+Mono:wght@500&family=Reem+Kufi:wght@500;700&display=swap">
<style>{css}</style></head><body>{''.join(P)}</body></html>'''
os.makedirs('/home/user/MJMYAM.github.io/report-site/handline-report',exist_ok=True)
open('/home/user/MJMYAM.github.io/report-site/handline-report/index.html','w').write(html)
print(len(P),'pages',len(html)//1024,'KB', sorted(SEC))
