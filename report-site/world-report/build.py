import re, os, json
D='/tmp/claude-0/s/483508931157/scratchpad/wr/'
IMG={n:'data:image/jpeg;base64,'+open(D+n+'.b64').read() for n in ['sky','map','fish','species','boat','alert','spot','av1','av2','av3','ph1','ph2','ph3','ph4']}
J=json.load(open(D+'data.json'))
base=open('/home/user/MJMYAM.github.io/report-site/aljoun/index.html').read()
css=re.search(r'<style>(.*?)</style>',base,re.S).group(1)
css+='''
.cover{background:linear-gradient(172deg,#0b4a5a 0%,#0e5d6e 40%,#fbf8f2 40.2%)!important}
.cover .card{color:var(--ink)}
.cover h1{font-size:31pt!important}
.formula{background:#0b4a5a;color:#e3f1f3;border-radius:3mm;padding:3mm 4mm;font-size:8.6pt;line-height:1.75}
.formula b{color:#f2c14e}
.sec .grid2,.sec .grid3,.sec h3{margin-top:3mm}
.cnt{font-family:var(--display);color:var(--teal);font-size:11pt;text-align:center}
.ok{color:#146c3f;font-weight:700}.bad{color:#b9482a;font-weight:700}.mid{color:#8a6a33;font-weight:700}
table.sm th,table.sm td{font-size:8pt;padding:1.1mm 1.4mm}
.phones{display:grid;grid-template-columns:repeat(4,1fr);gap:3mm}
.phones img{width:100%;border-radius:4mm;border:1.2mm solid #14262b}
.avs{display:grid;grid-template-columns:repeat(3,1fr);gap:3mm}
.avs img{width:100%;border-radius:3mm;border:1px solid var(--rule)}
.chain{display:flex;flex-wrap:wrap;gap:1.4mm;align-items:center;font-size:9pt}
.chain span{background:var(--teal);color:#fff;border-radius:2.4mm;padding:1mm 2.4mm;font-weight:700}
.chain span.h{background:var(--coral)}.chain i{color:var(--muted);font-style:normal}
'''
TOTAL=12
def foot(n,t): return f'<footer class="ft"><span>عالم الحداق · تقرير النموذج · {t}</span><span class="pn">{n} / {TOTAL}</span></footer>'
def head(k,h,sub=''): return f'<header class="ph"><p class="kicker">{k}</p><h2>{h}</h2>'+(f'<p class="lede">{sub}</p>' if sub else '')+'</header>'
def tbl(heads,rows,cls=''): return f'<table class="{cls}"><thead><tr>'+''.join(f'<th>{h}</th>' for h in heads)+'</tr></thead><tbody>'+''.join('<tr>'+''.join(f'<td>{c}</td>' for c in r)+'</tr>' for r in rows)+'</tbody></table>'
MON=['ينا','فبر','مار','أبر','ماي','يون','يول','أغس','سبت','أكت','نوف','ديس']
BOTN={'r':'صخر','c':'قطعة','w':'طبعانة','m':'طين','s':'رمل'}
ME={'k':'خيط','s':'سنارة','t':'تشخيط','j':'جق'}
BN={b['k']:b['n'] for b in J['BAITS']}
P=[]
# 1 الغلاف
P.append(f'''<section class="pg cover">
<div><p class="k" style="color:#f3c79a;font-weight:700;font-size:10pt;margin:0">تقرير نموذج · لعبة الحداقة الكويتية · ديسمبر 2026</p><h1>عالم الحداق: الكويت بالوقت الحقيقي</h1>
<p class="sub">لعبة تمشي على ساعة الكويت بالدقيقة. الليل والنهار، والطالع، والقمر، والماية تتحكم بعشرين سمكة. تبدأ حداق على السيف بدشداشتك، وتجمع لين تصير قبطان عنده طراد ومرسى.</p></div>
<img class="hero" src="{IMG['sky']}" alt="رأس اللعبة: ساعة الكويت والطالع والقمر والماية">
<div class="stats">
<div class="stat"><b>20</b><span>سمكة بشروطها</span></div>
<div class="stat c"><b>42</b><span>محدق بإحداثيات</span></div>
<div class="stat"><b>14</b><span>طالع بحساب العجيري</span></div>
<div class="stat"><b>6</b><span>رتب من السيب للقبطان</span></div>
<div class="stat c"><b>21</b><span>تعليمة كلها انبنت</span></div>
</div>
<h3 style="margin-top:2mm">ثلاث أفكار تخلي العالم مختلف</h3>
<div class="grid3">
<div class="card"><h4>الوقت حقيقي</h4><p style="font-size:9.6pt">الفجر بالكويت فجر باللعبة. الشماهي يطلع بالسجي، والهامور أحسن أيامه 13–15 بالشهر العربي، والمسنة ما تنزّل إلا والماية عالية.</p></div>
<div class="card"><h4>القرار عليك</h4><p style="font-size:9.6pt">تقدر تروح الحيشان أو الجون المسكّر، بس الدورية تخالف وتبيّن السبب. الرادار يعطيك وقت تنسحب.</p></div>
<div class="card"><h4>من الأطلس</h4><p style="font-size:9.6pt">الساحل والمحادق والمناطق الممنوعة والحد الأدنى للطول والطوالع، كلها من البحث. واللي ما تأكد مكتوب عليه.</p></div>
</div>
<div style="flex:1"></div>
<p class="meta">النموذج ينلعب على المتصفح وعلى الآيفون. مختبر آلياً بالمتصفح: صيد وقتال وإنزال طراد ودوريات، بدون أخطاء.</p>
{foot(1,'الغلاف')}</section>''')
# 2 الخلاصة والحلقة
P.append(f'''<section class="pg sec">
{head('الخلاصة','الحلقة بصفحة وحدة','وش يسوي اللاعب كل يوم، وكيف يتقدّم.')}
<div class="callout"><h3>القرار</h3><p>العالم يمشي على <b>وقت الكويت الحقيقي</b>، وكل قرار له ثمن: المكان والوقت والييمة والعدة تحدد وش يعض، والطراد والمرسى والماية تحدد وين توصل، والقانون يحدد وش تقدر تاخذ.</p></div>
<h3>الحلقة اليومية</h3>
<div class="chain"><span>تشوف الوقت والماية</span><i>←</i><span>تختار المحدق</span><i>←</i><span>تجهّز الييمة والركة والخيط</span><i>←</i><span class="h">تحدق وتقاتل</span><i>←</i><span>ترجّع الصغير</span><i>←</i><span>تبيع أو تهدي</span><i>←</i><span>تشتري عدة أو طراد</span></div>
<h3>التقدّم</h3>
{tbl(['المرحلة','وين','وش تحتاج'],[
 ['سيب','السيف: الشعب، المسيلة، الفنطاس، الخيران…','خيط وييمة وتصريح صيد من الساحل (مجاني)'],
 ['سكوني','القريب بطراد 16 قدم: الدردور، الونانة، القطع','طراد + تريله + وانيت · ورخصة صياد للبيع'],
 ['مجدمي','فيلكا وعوهة ومسكان بطراد 21 قدم','جيب يسحب 3.5 طن · بلاد عمق وقاع'],
 ['نوخذة','كبر وأم العيش والجنوب بطراد 26 قدم','مرسى بإيجار شهري · رادار'],
 ['كابتن وقبطان','قاروه وأم المرادم بطراد 32 أو لنش 40','مرسى كبير · أجهزة متطورة']])}
<div class="grid2">
<div class="card"><h4>وش يخلي اللاعب يرجع</h4><p>الوقت يتغير: الطالع الجديد يجيب سمك جديد، والماية كل ست ساعات تقلب. اللي ما صاده الفجر يمكن يصيده المغرب.</p></div>
<div class="card alt"><h4>الفلوس</h4><p>الروبية عملة اللعبة. تجي من سوق السمك (برخصة صياد) أو من المتجر. ما تشتري سمك ولا قوة صيد: عدة وأجهزة ولبس وفتح مبكر بس.</p></div>
</div>
{foot(2,'الخلاصة')}</section>''')
# 3 الوقت الحقيقي
tw=[]
for i,t in enumerate(J['TAWALI']):
    nx=J['TAWALI'][(i+1)%len(J['TAWALI'])]
    tw.append([f"<b>{t[2]}</b>",f"{t[1]}/{t[0]}",t[3],'<span class="ok">مؤكد</span>' if t[4] else '<span class="mid">محسوب</span>'])
P.append(f'''<section class="pg sec">
{head('الوقت','ساعة الكويت هي ساعة اللعبة','UTC+3 بدون توقيت صيفي. كل شي يتحسب من الوقت الحين.')}
{tbl(['اللي يتحسب','كيف','دقته'],[
 ['التاريخ الهجري','تقويم أم القرى من المتصفح','<span class="ok">حقيقي</span>'],
 ['الشروق والغروب والفجر والمغرب','معادلة الشمس (NOAA) لإحداثيات الكويت','<span class="ok">حقيقي ±2 دقيقة</span>'],
 ['وجه القمر ويوم الشهر العربي','دورة القمر 29.53 يوم','<span class="ok">حقيقي</span>'],
 ['الطالع','جدول العجيري: 14 طالع مجموعها 365 يوم','<span class="ok">مؤكد</span> (المرزم محسوب)'],
 ['المد والجزر، والحمل والفساد','نموذج فلكي: نصف يومي، أقوى بالمحاق والبدر','<span class="mid">تقريبي</span>'],
 ['الريح والحرارة والبحر','متوسطات شهرية + تذبذب ثابت لكل يوم','<span class="mid">تقريبي</span>']],'sm')}
<h3>الطوالع</h3>
{tbl(['الطالع','يبدأ','السمك والجو','المصدر'],tw,'sm')}
<p style="font-size:9pt;margin-top:2mm">تحقق: سهيل 24/8 (53 يوم)، الوسم 16/10 (52)، المربعانية 7/12 (39)، الشبط 15/1، الكليبين 11/8 بمصادر، ومجموعها 365 بالضبط.</p>
{foot(3,'الوقت الحقيقي')}</section>''')
# 4 الخريطة
tiers=['السيف','قريب','فيلكا والوسط','كبر والجنوب','قاروه وأم المرادم']
cnt=lambda t:sum(1 for s in J['SPOTS'] if s['t']==t and not s['z'])
zz=[s for s in J['SPOTS'] if s['z']]
P.append(f'''<section class="pg sec">
{head('الخريطة','42 محدق على ساحل حقيقي','الساحل من geoBoundaries وOpenStreetMap، والمحادق والمناطق الممنوعة من أطلس الحداقة.')}
<div class="grid2" style="grid-template-columns:1.35fr 1fr;align-items:start">
<figure><img class="shot" src="{IMG['map']}" alt="الخريطة"><figcaption>المربع الأسود مرسى، والأصفر سيف، والأزرق يوصله طرادك، والرمادي مقفول، والأحمر محظور. الدائرة مدى الطراد.</figcaption></figure>
<div>
{tbl(['الطبقة','مسموح','تفتح'],[[tiers[i],cnt(i),['من البداية','طراد','سكوني','مجدمي','نوخذة'][i]] for i in range(5)],'sm')}
<h3>المحظور ({len(zz)})</h3>
{tbl(['المكان','الجهة'],[[s['n'],{'cg':'خفر السواحل','bay':'الثروة السمكية','epa':'البيئة'}[s['z']]] for s in zz],'sm')}
<p style="font-size:9pt;margin-top:2mm">المسافة بالميل البحري من المرسى. التنقل سريع لكنه يكلّف ديزل، والمدى لازم يكفي رايح جاي. القطع والطبعانات تبيلها قارمن، وبدونه احتمال الصيد ينزل للنص.</p>
</div></div>
{foot(4,'الخريطة')}</section>''')
# 5 السمك
fr=[]
for f in J['FISH']:
    peak=[MON[i] for i,v in enumerate(f['mo']) if v>=max(f['mo'])*.9]
    best=sorted(f['b'].items(),key=lambda x:-x[1])[:2]
    fr.append([f"<b>{f['n']}</b>",'، '.join(peak[:4]),f"{f['dep'][0]}–{f['dep'][1]}",'، '.join(ME[k] for k,v in f['me'].items() if v>=.7),'، '.join(BN[k].split(' (')[0] for k,_ in best),f"{f['w'][0]}–{f['w'][1]}",f"{f['min']}" if f['min'] else '—',f"{f['kd']}"])
P.append(f'''<section class="pg sec">
{head('السمك','العشرين سمكة وشروطها','كل سمكة لها شهر ووقت وماية وعمق وقاع وطريقة وييمة. الحد الأدنى من القرار 222/2020.')}
{tbl(['السمكة','الذروة','العمق م','الطريقة','أحسن ييمة','عادي كغ','أدنى سم','د.ك/كغ'],fr,'sm')}
<p style="font-size:8.8pt;margin-top:2mm">الزبيدي صيده بالغزل وبالخيط نادر، ومحظور من 1/6 لين 15/7. الجرجور واللخمة والحمسة تطلع صيد عرضي ولازم ترجع. الأسعار متوسط مزاد 2019 أو منشورات بيع، والأوزان الكبيرة عليها «~» لأنها ما تأكدت بسجلات كويتية.</p>
{foot(5,'السمك العشرين')}</section>''')
# 6 شاشة الحداقة + كروت السمك
P.append(f'''<section class="pg sec">
{head('الحداقة','وش يعض الحين، وليش','الجدول يتحسب كل دقيقة، ويقولك سبب كل احتمال.')}
<figure><img class="shot" src="{IMG['fish']}" alt="شاشة الحداقة"><figcaption>الشعب البحري، 15 ديسمبر 6:40 الفجر: الشعم 27% «+ موسمه · + الفجر · + الييمة غرامه · + معروف بهالمكان».</figcaption></figure>
<figure style="margin-top:3mm"><img class="shot" src="{IMG['species']}" alt="كروت السمك"><figcaption>كروت السمك: الشهور (المحدد هو الشهر الحين)، والوقت، والعمق، والطريقة، والييمة، والحد الأدنى، والخيط المناسب.</figcaption></figure>
{foot(6,'شاشة الحداقة')}</section>''')
# 7 الاحتمال والقتال
P.append(f'''<section class="pg sec">
{head('المحرك','كيف ينحسب الاحتمال والقتال','أرقام ضبط للعب، مو قياسات. كل عامل يطلع للاعب بكلمة.')}
<div class="formula">احتمال السمكة = الندرة × <b>الشهر</b> × <b>الوقت</b> (فجر، نهار، مغرب، ليل) × <b>الماية</b> (قبل الوقفة، وقفة، تيار، سجي) × <b>القمر</b> (الهامور 13–15 ×1.4)<br>× العمق (برا عمقه ×0.12) × <b>القاع</b> × <b>الطريقة</b> × <b>الييمة</b> (الحي ×1.1–1.5 · الربيان شتاء ×1.2 · الشريب صيف ×1.25)<br>× <b>الركة</b> (9 أنواع) × ثخن الخيط للحذر × البلد على التيار (خفيف ×0.45) × الميدار × المكان المعروف ×1.8 × البلاد × القارمن × الجو<br>سرعة العض = 0.03 × مجموع الاحتمالات · بالثانية</div>
<h3>القتال</h3>
<div class="formula">شد السمكة = 3.2 × قوة القتال × الوزن<sup>0.67</sup> · قوة الخيط = 65 × (النمرة ÷ 100)²<br>اسحب = تكسب خيط وتتعب السمكة · فك = السمكة تاخذ خيط وترتاح · الشد فوق قوة الخيط ربع ثانية = ينقطع<br>الخيط مرتخي 3.5 ثانية = تفلت · الهامور يدخل الغار أول 5 ثواني · الچنعد يقص بأسنانه بدون سيم · فوق 3 كغ بدون يزة = 50% تطيح</div>
<h3>نتايج البوت (12 قتال)</h3>
{tbl(['السمكة','الخيط','الوزن','المدة','النتيجة'],[
 ['شعم','35','0.61 كغ','7 ث','<span class="ok">انصاد</span>'],['سبيطي','35 / 60','0.93 / 1.04','10 / 6 ث','<span class="ok">انصاد</span>'],['نويبي','40','1.77','14 ث','<span class="ok">انصاد</span>'],
 ['هامور','35','4.89','0.5 ث','<span class="bad">دخل الغار وقص الخيط</span>'],['هامور','70','5.82','31 ث','<span class="ok">انصاد</span>'],['شيم','50 / 70','4.19 / 4.37','19 / 23 ث','<span class="ok">انصاد</span>'],
 ['چنعد','50 بدون سيم','4.77','6 ث','<span class="bad">قص بأسنانه</span>'],['شماهي','60 / 100','6.61 / 11.66','65 / 37 ث','<span class="ok">انصاد</span>'],['بياح','30','0.29','6 ث','<span class="ok">انصاد</span>']],'sm')}
{foot(7,'المحرك')}</section>''')
# 8 الييم والعدة
br=[[f"<b>{b['n']}</b>",('صناعي' if b.get('art') else ('حي أو ميت' if b.get('live') and b.get('dead') else 'حي' if b.get('live') else 'ميت')),b['get'],b['m'],'<span class="ok">مؤكد</span>' if b['ok'] else '<span class="bad">ما لقينا مصدر</span>'] for b in J['BAITS']]
P.append(f'''<section class="pg sec">
{head('الييم والعدة','الطبيعي والصناعي، والخيط والركة','الحي غالباً يرفع الاحتمال، والفرق يختلف حسب السمكة.')}
{tbl(['الييمة','النوع','من وين','الاستخدام','التحقق'],br,'sm')}
<div class="grid2">
<div><h3>الركب (9)</h3><p style="font-size:9pt">{'، '.join(r['n'] for r in J['RIGS'])}. الحذر (شعم، سبيطي) يحب الركة الطويلة والخراري، والمفترس يحب العلاق والدرية، والسطّاح يحب الطفاحي والبلونة. الركة الطويلة على الصخر تعلق.</p></div>
<div><h3>الخيط</h3><p style="font-size:9pt">10 نمر من 25 لين 120: 35 يشيل 8 كغ، و50 يشيل 16، و70 يشيل 32، و100 يشيل 65. الثخين ينقص العض عند السمك الحذر. والبلد 4 أوزان: الخفيف بالتيار القوي ما يثبت.</p></div>
</div>
{foot(8,'الييم والعدة')}</section>''')
# 9 الطراد والمرسى والدكان
P.append(f'''<section class="pg sec">
{head('التقدّم','الطراد والمرسى والأجهزة','من صالون ما تسحب، لجيب يسحب طراد 21 قدم، لمرسى للطراد الكبير.')}
<figure><img class="shot" style="width:78%;margin:0 auto" src="{IMG['boat']}" alt="خطوات الإنزال"><figcaption>ربط ← شبك ← سحب ← إنزال. الماية الحين أقل من المطلوب، واللعبة تقولك الساعة كم توصل.</figcaption></figure>
<div class="grid2">
<div>{tbl(['الطراد','السعر','مدى ميل','ريح يتحملها','ينسحب؟'],[[b['n'],f"{b['price']:,}",b['range'],b['maxW'],'نعم' if b['tow'] else 'مرسى'] for b in J['BOATS']],'sm')}</div>
<div>{tbl(['الجهاز','وش يسوي','طراد من'],[[d['n'],d['m'],f"{d['fit']} قدم" if d['fit'] else 'أي'] for d in J['SHOP']],'sm')}</div>
</div>
{foot(9,'الطراد والمرسى')}</section>''')
# 10 القوانين
P.append(f'''<section class="pg sec">
{head('القانون','الدوريات والمخالفات','كل عقوبة تبيّن سببها، وتأثر على الفلوس والعدة والتقدّم.')}
<figure><img class="shot" style="width:72%;margin:0 auto" src="{IMG['alert']}" alt="مخالفة"><figcaption style="text-align:center">بالحيشان ومعه هامور 38 سم: شرطة البيئة والثروة السمكية، غرامة، مصادرة، وحجز الطراد.</figcaption></figure>
<div style="margin-top:3mm">{tbl(['المخالفة','الجهة','باللعبة','الحقيقي المنشور'],[
 ['منطقة منع تواجد (1907/2024)','خفر السواحل','غرامة + حجز','ما لقيناه'],
 ['الجون المسكّر لقوارب النزهة','شرطة البيئة','غرامة + حجز','1,250 د.ك + حجز الطراد'],
 ['الحيشان والرشدان','البيئة','غرامة + حجز','نفسه (المادة 100)'],
 ['سمكة أصغر من الحد','الثروة السمكية','غرامة + مصادرة','القرار 222/2020'],
 ['زبيدي بموسم الحظر','الثروة السمكية','غرامة + مصادرة','القرار 788/2017'],
 ['حيوان محمي','البيئة','غرامة + مصادرة','تصل 5,000 (المادة 100)'],
 ['برا ساعات الإبحار','خفر السواحل','غرامة','6 ص – 6 م (مصدر قديم)']],'sm')}</div>
<div class="callout" style="margin-top:3mm"><h3>الرادار</h3><p>الرادار الصغير ينبهك قبل 12 ثانية، والكبير قبل 20 ويقولك منو الجهة. تقدر تنسحب للمرسى قبل ما يوصلون. بدون رادار التفتيش يصير على طول.</p></div>
{foot(10,'القوانين')}</section>''')
# 11 الحسبة والآيفون
P.append(f'''<section class="pg sec">
{head('الشخصية والجهاز','الحسبة، وعالم الحداق على الآيفون','لبس من التراث البحري، وينلعب باللمس من الشاشة الرئيسية.')}
<div>
<div><div class="avs" style="width:62%;margin:0 auto"><img src="{IMG['av1']}" alt=""><img src="{IMG['av2']}" alt=""><img src="{IMG['av3']}" alt=""></div><p style="font-size:8.8pt;margin-top:2mm">ثوب النوخذة وبشت وشماغ · الشمشول (سروال الغوص) · وزار وفانيلة وكاب. الطول والوزن والبنية والوجه والبشرة والشعر واللحية تتغير. اللبس شكل بس، ما يأثر على الصيد.</p></div>
<div style="margin-top:3mm"><div class="phones"><img src="{IMG['ph1']}" alt=""><img src="{IMG['ph2']}" alt=""><img src="{IMG['ph3']}" alt=""><img src="{IMG['ph4']}" alt=""></div><p style="font-size:8.8pt;margin-top:2mm">على آيفون 15: الرأس، والقتال باللمس (اضغط وخلّك ماسك)، وكرت الصيدة، والخريطة.</p></div></div>
{tbl(['الآيفون','كيف'],[
 ['يفتح مثل التطبيق','«إضافة إلى الشاشة الرئيسية» من سفاري: أيقونة وشاشة كاملة بدون شريط المتصفح'],
 ['يشتغل بدون نت','بعد أول فتحة من رابط الموقع (يحتاج الموقع على GitHub Pages)'],
 ['اللمس','الضغط يبقى ماسك لو زحلق الإصبع، وما يكبّر الشاشة لما تضغط القوائم'],
 ['الحفظ','التقدّم ينحفظ بالجهاز نفسه'],
 ['تطبيق متجر أبل','يبيله Xcode وماك وحساب مطوّر: الخطوة الجاية إذا تبي تنزل المتجر']],'sm')}
{foot(11,'الحسبة والآيفون')}</section>''')
# 12 الـ21 نقطة واللي يتأكد
P.append(f'''<section class="pg sec">
{head('الحالة','تعليماتك الـ21، واللي يبيله تأكيد','كل التعليمات انبنت بالنموذج. اللي تحت يبيله قرار أو تحقق قبل الإطلاق.')}
{tbl(['#','التعليمة','الحالة'],[[i+1,t,s] for i,(t,s) in enumerate([
 ('التقدّم من السيف للطراد','<span class="ok">انبنى</span>'),('الوقت الحقيقي بالدقيقة','<span class="mid">انبنى · الماية والجو تقريبي</span>'),('خريطة واقعية وتنقل سريع','<span class="ok">انبنى</span>'),('من السيف لطراد ينسحب لطراد ومرسى','<span class="ok">انبنى</span>'),('ربط وسحب وإنزال','<span class="ok">انبنى</span>'),('مراسي برسوم وانتظار الماية','<span class="mid">انبنى · الرسوم تقديرية</span>'),('الطراد حسب التقدم والمصاريف','<span class="ok">انبنى</span>'),('سوق وعملة من المتجر','<span class="mid">انبنى · الشراء نموذج</span>'),('السمك الكبير يبيله عدة','<span class="ok">انبنى</span>'),('دكان مقفول بالرتب','<span class="ok">انبنى</span>'),('القارمن والبلاد والرادار','<span class="ok">انبنى</span>'),
 ('القارمن والرادار ينبه','<span class="ok">انبنى</span>'),('3 أنواع بلاد','<span class="ok">انبنى</span>'),('خفر السواحل','<span class="ok">انبنى</span>'),('البيئة','<span class="ok">انبنى</span>'),('الثروة السمكية بالسبب','<span class="ok">انبنى</span>'),('لبس تراثي','<span class="ok">انبنى</span>'),('الحسبة والمصطلحات','<span class="ok">انبنى</span>'),('سنارة وخيط وتشخيط وجق','<span class="ok">انبنى</span>'),('الييم الطبيعي والصناعي','<span class="mid">انبنى · 2 يتأكدون</span>'),('الخيط والركة','<span class="ok">انبنى</span>')])],'sm')}
<div class="grid2">
<div class="card hot"><h4>يبيله قرارك</h4><p style="font-size:9pt">1. البيع يتعارض ويا القرار 222/2020: خليناه برخصة صياد، ويبيله مراجعة قانونية. 2. «سيب سكوني» فصلناها رتبتين. 3. المنشوسة والحاسوم: وش هم؟</p></div>
<div class="card alt"><h4>قبل الإطلاق</h4><p style="font-size:9pt">ربط الماية بجداول المد الرسمية والجو بمحطة أرصاد. تأكيد رسوم المراسي وأسعار الطراريد ومبالغ الغرامات. نقل المحرك لـUnity أو تطبيق آيفون أصلي.</p></div>
</div>
{foot(12,'الحالة')}</section>''')
assert len(P)==TOTAL
html=f'''<!DOCTYPE html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>تقرير عالم الحداق</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;700&family=Reem+Kufi:wght@500;700&display=swap">
<style>{css}</style></head><body>{''.join(P)}</body></html>'''
os.makedirs('/home/user/MJMYAM.github.io/report-site/world-report',exist_ok=True)
open('/home/user/MJMYAM.github.io/report-site/world-report/index.html','w').write(html)
print(len(P),'pages',len(html)//1024,'KB')
