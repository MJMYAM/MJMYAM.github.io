# إحداثيات المعالم البحرية ومحادق الحداقة في مياه الكويت (Gazetteer with coordinates)

> Confidence labels in this file:
> - **[V]** a source that gives coordinates: GeoNames (read through Wikidata/cebwiki with QLever), OpenStreetMap (QLever osm-planet), Wikipedia/Wikidata, or the text of an official decision.
> - **[S]** a single source describes the location in words (for example "in front of the Salmiya fire station"). I turned that description into a coordinate.
> - **[E]** my own inference from a landmark. The reasoning is given in the `note` field of the JSON.
> - **[U]** still unknown. `lat`/`lon` are `null` in the JSON.
>
> Coordinates are approximate and must not be used for navigation. Decision 1907/2024 itself (Art. 3) bans taking photographs or making maps of the restricted zones. The game map should present them as stylised areas.
>
> Files produced:
> - `report-site/data/kuwait_spots.json`: 154 entries.
> - `report-site/data/kuwait_coast.geojson`: 21 features, about 94 KB.
>
> The build scripts are in the session scratchpad (`scripts/spots_data.py`, `scripts/build.py`).

## Q1. Which data sources worked, and which named marine features in Kuwait waters have coordinates?

### Takeaway
The GeoNames dump and the Overpass API were blocked from this environment. I reached the same data by other routes:
- **GeoNames features through Wikidata.** Lsjbot/cebwiki imported GeoNames into Wikidata, and the QLever SPARQL endpoint serves it.
- **OpenStreetMap through QLever's osm-planet endpoint.**
- **The geoBoundaries KWT ADM0 coastline**, via the GitHub LFS media host.
- **Natural Earth 10m land**, via raw.githubusercontent.

Together these gave verified coordinates for about 80 features. That includes several "lost" fishing names: البنية, عريفجان, العكاز, حد الحمارة, دوحة الزور, رأس عشيرج, and a probable أم ديرة.

### Cited Findings

**Access log (method → result)**
- `download.geonames.org/export/dump/KW.zip` → **blocked**: proxy 403 from the shell. The www.geonames.org search page loaded via Firecrawl, but it is a JavaScript UI with no data.
- `overpass-api.de` via Firecrawl → **HTTP 502 (server at capacity)**. A second try timed out after 60 s. `overpass.private.coffee` → its database was missing. `maps.mail.ru` → 504. **Overpass did not work.**
- **QLever Wikidata** (`qlever.dev/api/wikidata?action=tsv_export`) via Firecrawl → **worked**. I ran a bbox query (28.4–30.2N, 47.6–49.0E) for items whose class matched reef, shoal, cape, point, bay, channel, island, port and similar. This returned GeoNames-derived items with GeoNames ids (P1566).
- **QLever OSM** (`qlever.dev/api/osm-planet`) via Firecrawl → **worked**. I queried for features contained in OSM relation 305099 (Kuwait). It returned named islands, capes, marinas and piers. It also returned full WKT outlines of Kubbar, Qaruh, Umm al-Maradim, Miskan, Auhah, Umm an-Namil and the causeway's southern artificial island.
- **geoBoundaries gbOpen KWT ADM0** (`media.githubusercontent.com/.../geoBoundaries-KWT-ADM0.geojson`, 393 KB) → **worked**. It covers the mainland, Failaka, Bubiyan, Warbah and the small Bubiyan islets. It does **not** include the small southern islands, which I added from OSM.
- **Natural Earth 10m land / minor islands** (raw.githubusercontent nvkelso/natural-earth-vector) → **worked**. I used it only for neighbouring land (Iraq, Iran, Saudi Arabia). It contains no small Kuwaiti islands.
- GitHub `Abdullah201x/osm-x-wikidata/data/kw.json` → worked. It gives Wikidata coordinates for Kuwait landmarks: power stations, ports, Kuwait Towers, lighthouses and Jaber Causeway.

**Verified marine features (GeoNames via Wikidata; ids in the JSON)** [V]

| Feature | Arabic name (used in JSON) | Coordinates |
| --- | --- | --- |
| Qit'at 'Urayfijan (عريفجان reef) | قطعة عريفجان | 28.99639N 48.25556E |
| Qit'at al-Bunayyah (البنية reef) | قطعة البنية | 28.61667N 48.42917E |
| Qit'at Salamah | قطعة سلامة | 28.79583N 48.38944E |
| Qit'at Funaytis | قطعة فنيطيس | 29.22722N 48.11528E |
| Qit'at Bida' | قطعة البدع | 29.29194N 48.10611E |
| Qit'at Abu Talhah | قطعة أبو طلحة | 29.39806N 47.80861E |
| Qit'atayn 'Ushayrij | قطعتين عشيرج | 29.40083N 47.81556E |
| **Al-'Akaz** (reef) | العكاز | 29.36778N 47.91000E |
| Fasht al-Hadibah | فشت الحديبة | 29.41667N 47.96667E |
| Fasht Qushayr (reef) | فشت قشير | 29.45000N 47.81667E |
| Fasht Qushayr (shoal; Arabic label from Wikidata) | فَشْت قُشَيْر | 29.37306N 47.76750E |
| Fasht al-Jathir | فشت الجثير | 29.38944N 47.73361E |
| Kola Patch | كولا باتش | 29.28333N 48.10000E |
| **Kasr Mudayrah** | قصر مديرة | 28.93056N 48.77500E |
| Umm al-'Aysh | أم العيش | 29.02556N 48.57583E |
| Ra's al-Yahi reef | رأس اليهي | 29.38333N 48.46667E |
| **Hadd al-Himarah** (shoal) | حد الحمارة | 28.56111N 48.41750E |
| Kadd Atlasi | حد أطلسي | 29.9N 48.35E |
| Fisht al-'Eij (Arabic label from Wikidata) | فشت العيج | 29.75N 48.5E |

Source: QLever Wikidata query over GeoNames-imported items (Q27345588 … Q27347200).

- **Capes and points [V]** (same source):

  | Cape / point | Coordinates |
  | --- | --- |
  | رأس عشيرج | 29.38528N 47.84444E |
  | رأس عجوزة | 29.39167N 48.00444E |
  | رأس الأرض | 29.35083N 48.09778E |
  | رأس الصبية | 29.51306N 48.16417E |
  | رأس الزور | 28.74333N 48.39639E |
  | رأس كاظمة | 29.3975N 47.74306E |
  | رأس المنقف | 29.10444N 48.13917E |
  | رأس القليعة | 28.875N 48.29167E |
  | تست | 28.74861N 48.30528E |
  | النقع | 28.63472N 48.39278E |
  | رأس الحمارة | 28.58083N 48.40139E |
  | Failaka capes: رأس القحة، الرويسية، اليهي، الليوان، الراس | see JSON |
  | رأس البرشة | 29.58357N 48.20047E |
  | رأس القيد | 29.79778N 48.36583E |
  | لسان وربة | 30.00556N 48.18528E |

- **Bays and khors [V]:**

  | Bay / khor | Coordinates |
  | --- | --- |
  | دوحة الزور | 28.80833N 48.31667E |
  | دوحة أبو طلحة | 29.36333N 47.83306E |
  | الدوحة الكبيرة (Failaka) | 29.42694N 48.38056E |
  | خور الصبية | 29.64167N 48.15056E |
  | خور بوبيان | 29.99528N 48.1625E |
  | خور القد | 29.73111N 48.36944E |
  | خور الملح | 29.96694N 48.09778E |
  | خور الشيتانة | 30.02917N 48.07556E |

- **Islands [V]:** OSM outlines (ways 12864107, 12864147, 12864284, 12864285, 604626719, 12864276, 687403820) agree with the Wikipedia island list already in the earlier notes.
- **Landmarks [V]** — [osm-x-wikidata kw.json](https://raw.githubusercontent.com/Abdullah201x/osm-x-wikidata/HEAD/data/kw.json); [Wikidata via QLever](https://qlever.dev):

  | Landmark | Coordinates |
  | --- | --- |
  | Subiya power station | 29.56613N 48.16935E |
  | Doha power station | 29.36765N 47.79059E |
  | Shuwaikh power station | 29.35113N 47.93990E |
  | Az-Zour N/S stations | 28.713N 48.380E / 28.707N 48.371E |
  | Kuwait Towers | 29.39000N 48.00306E |
  | Jaber Causeway start | 29.37119N 47.91015E |
  | Doha Port | 29.35944N 47.78417E |
  | Mina Al-Ahmadi | 29.0639N 48.1419E |
  | Shuaiba Port | 29.045N 48.154E |
  | Mina Abdullah | 29.0169N 48.1603E |
  | Mubarak Al-Kabeer Port | 29.86197N 48.31803E |
  | Shuwaikh lighthouse | 29.35834N 47.93178E |
  | Auhah lighthouse | 29.37747N 48.44003E |

### Inferences
- **أم ديرة = "Kasr Mudayrah" [E]**. GeoNames puts that reef about 12 km due north of Qaruh. Royal Marine says Umm Daira reef is "north of Qaruh". "قصر" is a Gulf chart word for a reef head. I treat them as the same place, but the identification is my inference.
- **العكاز** really is a GeoNames reef ("Al 'Akaz") at the Shuwaikh end of Jaber Causeway. This matches the Coast Guard phrase «العكاز بداية جسر جابر» [V].
- **حد الحمارة** is a GeoNames shoal off Nuwaiseeb by Ras al-Himarah. **دوحة الزور** is a GeoNames bay north of Ras az-Zour. Both names were previously known only from the Fishbox app; now they have [V] coordinates.
- **شعاب عريفجان** (GeoNames 28.996N 48.256E) lies **inside restricted zone C** of Decision 1907/2024. The Kuwait Dive Team works there, but recreational fishers probably cannot.

### Gaps
- GeoNames alternate Arabic names (the alternatenames column) could not be read because the dump and the API were blocked. Arabic spellings of several reefs are back-transliterations (فشت الحديبة، فشت الجثير، كولا باتش، حد أطلسي) and should be checked by a Kuwaiti reader.
- OSM seamarks (wrecks, buoys) could not be pulled because Overpass failed. QLever returned no wreck or buoy objects inside the Kuwait relation.
- GeoNames coverage through Wikidata is partial. Some GeoNames KW features (for example any "Hayr …" pearl banks) may exist in the dump but were not visible.

---

## Q2. Where are the colloquial handline (حداقة) marks?

### Takeaway
Al-Anba's «بحري» page interviews describe many northern marks relative to landmarks:
- **المداخن** = the Subiya power-station stacks (also «مداخن الدوحة»).
- **الونانة** = in front of the Salmiya fire station.
- **الدردور** = «دردور السالمية», a strong-current whirl (there is also «دردور الحيشان»).
- **البويه الصفرا** = near the Subiya stacks toward Jaber Causeway, at 35 ft.
- **أم الغاز** = a tiny old artificial islet opposite Aqua Park in Sharq.
- **الحيشان** = the water between the Subiya arm and the Doha arm of Jaber Causeway, now banned.
- **الرشدان/الخيوسة** = by Ras Ushairij.
- **الجونة** = Kuwait Bay itself.

Still without any position: **الركسة** ("named for its depth", north and south parts), **الدفان** (inside Kuwait Bay, with «مزارع الدفان»), **أقواع 25/60/90**, **القفص البري** and **الطبقة**.

### Cited Findings
- Yousef Salim (2019) names many marks [S] — [الأنباء 25-10-2019](https://www.alanba.com.kw/ar/variety-news/marine/931346/):
  - He went to «الحيشان والرشدان والخيوسة، والركسة والونانة ومداخن الصبية والفنطاس وعوهة…».
  - نقرور is in «الأماكن الصخرية العميقة مثل الركسة والونانة ومجرى البواخر من الشويخ الى السالمية».
  - «أمام مطافي السالمية… ودردور السالمية فيه شيم».
  - Sobaity: «ما بين البوية الصفرا لمداخن الصبية وجسر جابر عمق 35 قدما، والجزيرة الصناعية القديمة جدا والصغيرة (أم الغاز) الواقعة امام اكوابارك شارع الخليج العربي بشرق».
  - Sha'am: «في الرشدان والحيشان وقرب مداخن الصبية عمق 3-5 أقدام وعند جزيرة ام النمل».
  - Shaim: «دردور السالمية، ودردور الحيشان، وبجانب الاقفاص مقابل مستشفى الاميري بشرق».
  - Nuwaibi: «الركسه الشمالية والجنوبية والونانة امام مطافي السالمية وبجانب البويه الصفرا عند مداخن الصبية».
  - Best trip: «بين مزارع الصبية والدوحة ومداخن الدوحة».
- Al-Adwani (2026) [S] — [الأنباء 27-11-2026](https://www.alanba.com.kw/1386835):
  - Best grounds now are «الجسر والدفان… والركسة الشمالية والجنوبية». الحيشان and الرشدان are closed.
  - نقرور's range runs «جنوبا من جزيرة قاروه إلى جزيرة كبر مرورا بالفنطاس وصولا إلى آخر محطاته في جون الكويت بمنطقة الدفان».
  - Shaim is at «الدردور ورأس الأرض وجسر الشيخ جابر… التي تشهد تيارات مائية قوية».
  - Shamahi is at «خور الصبية وجزيرة عوهة والركسة… أقفاص سوق شرق».
  - Slipways: «لا تتوافر فيها سوى مسنة الوطية» (between Messila and Kazma).
- Al-Eidi (2026) [S] — [الأنباء 16-10-2026](https://www.alanba.com.kw/1380898):
  - Northern grounds: «الركسة وعوهة والدفان والطبعانات وجسر جابر».
  - Southern grounds: «الفنطاس وجليعة والزور… أقواع كبر وقاروه وأم المرادم».
  - Shaim: «الدردور وعوهة والركسة وبعض الطبعانات وعارض الأبراج».
- Al-Haishan's extent [S], described from a map in a video — [TikTok @khalidkwt31, 24-02-2025](https://www.tiktok.com/@khalidkwt31/video/7475063928901438728):
  - The area lies between «جسر جابر اللي يوديك الصبية» and «جسر اللي يوديك الدوحة».
  - The ban runs «من… بداية الجزيرة الجنوبية مرورا في ام النمل وراس ام النمل الى راس دوحه… كلها ممنوعة».
- A dead whale was recovered «في منطقة الحيشان بالقرب من جسر الشيخ جابر الأحمد» — [abyantoday](https://www.abyantoday.net/7436) [S].
- «تغيرت تضاريس جون الكويت خصوصا منطقة الخيوسة ومنطقة الرشدان بعد إزالة منطقة عشيرج وبالأخص تصميم راس منطقة عشيرج» — [X @Waleed__khan_](https://x.com/Waleed__khan_) [F/S].
- «افضل المحادق الشمالية وبالاخص جون الكويت مثل الدفان والركسة والدوحة والرشدان وغيرها من المحادق في الجونة» — [الوطن 2012](http://alwatan.kuwait.tt/articledetails.aspx?id=211837&yearquarter=20123) [S]. In this usage, الجونة = the Bay.
- الركسة «سميت بهذا الاسم نسبة الى عمق مياهها» — [الجندول/القبس](https://aljendool.com/forum/threads/12/page-9) [S].
- «النقرور مكانه «الركسة» و«مزارع الدفان»» — [Instagram, Al-Anba al-Dhaher](https://www.instagram.com/p/DeRWY5AG3sQ/) [F].
- «حداق الدفان شمال الكويت» — [YouTube](https://www.youtube.com/watch?v=Yykoj3fvTYk) [F].
- Aqwa' 90 [S] — [القبس 2006](https://www.alqabas.com/article/300693/):
  - It is a northern ground of rock and «نخشره» at «30 الى 35 قدم».
  - It is about 1.5 h from Ras al-Ard. «اقرب جزيرة للاقواع هي جزيرة عوهة حيث تبعد عنها بحدود 13 ميل».
  - It also mentions «أقواع الركسه فيها خير» and «نيوة كبر».
- «الركسه وعارض الابراج والقفص البري وجسر جابر من الجزيرة الجنوبية إلى الجزيرة…» — [الأنباء، بوشاهين](https://www.alanba.com.kw/1361700) [S, snippet].
- «الدفان وجسر جابر والركسة وقطعة الدعية» — [Instagram, al-Khalifi](https://www.instagram.com/p/DTk0hKHiPho/) [F].

### Inferences
Coordinates assigned in the JSON [S/E]. The reasoning for each is in its `note` field.

| Mark | Coordinates | Basis |
| --- | --- | --- |
| مداخن الصبية | 29.5634N 48.1852E | offshore of the Subiya plant |
| مداخن الدوحة | 29.380N 47.792E | off the Doha plant |
| البويه الصفرا | 29.53N 48.13E | between the stacks and the causeway |
| الونانة | 29.356N 48.08E | off N Salmiya |
| الدردور | 29.36N 48.105E | off the Ras al-Ard tip |
| أم الغاز | 29.396N 47.998E | |
| أقفاص شرق | 29.394N 47.985E | |
| عارض الأبراج | 29.396N 48.006E | |
| الحيشان | 29.392N 47.89E | between the causeway arms, near Umm an-Namil |
| الرشدان | 29.395N 47.825E [E, low] | by Ras Ushairij |
| الخيوسة | 29.385N 47.835E [E, low] | by Ras Ushairij |
| الدوحة | 29.375N 47.804E | off Doha |
| الجسر | 29.44N 47.985E | mid-span |
| قطعة الدعية | 29.385N 48.015E | |
| الشعب البحري | 29.3585N 48.0315E | |
| مجرى البواخر | 29.385N 48.04E (mid-point) | |

- **Computed from distances given in the source [S]:** قطعة الحفرة at 28.613N 48.652E (4 nm due S of Umm al-Maradim). قطعة العقيلة at 29.17N 48.255E (7 nm off Egaila, bearing assumed E).
- **الدفان** must be inside Kuwait Bay: Adwani calls it the Bay end of the نقرور run, and it has "farms". A likely candidate is the fish-cage/landfill area near the Subiya side or Shuwaikh. The evidence is too thin to place it, so it is [U].
- **الركسة** appears always with Failaka/Auhah and is "deep", so it is probably in the deeper water between the Bay mouth and Failaka. I left it [U] rather than invent a point.

### Gaps
- No published position exists for الركسة (north and south), الدفان, مزارع الدفان, أقواع 25/60/90, الطبقة, القفص البري, ركسة ناصر, قطعة النهاش, or the wrecks of Kubbar, Fintas and Auhah. The wreck points in the JSON are placeholders [E].
- The exact Salmiya fire-station location was not verified, so الونانة is approximate.
- The Jaber Al-Kuwait marine reserve and the Bneider reserve have no published coordinates. Only "southern Kuwait" is stated — [الوسط 2026](https://www.alwasat.com.kw/ArticleDetail.aspx?id=173075).

---

## Q3. What are the restricted zones, with coordinates?

### Takeaway
**Ministerial Decision 1907/2024**, which amends 517/1997, publishes vertex coordinates for seven no-presence zones:
- **A** Bubiyan, Khor Abdullah, Khor Bubiyan, Khor Shetana, Khor as-Subiya and Subiya station
- **B** Seif Palace, Shuwaikh port, Doha port and Doha station
- **C** oil facilities and the Sabah Al-Ahmad Coast Guard base
- **D** the deep navigation channel
- **E** Mohammed Al-Ahmad naval base
- **F** Az-Zour port
- **G** "أرياق الحوت"

**PAAF Decision 222/2020** closes Kuwait Bay west of the line Ras as-Subiya (N29.525417 E48.158750) – Ras Ajuzah (N29.385333 E48.002417). All of these zones are drawn in the GeoJSON.

### Cited Findings
- Decision 1907/2024 text [V] — [lawskw.com, القرار الوزاري 1907/2024](https://lawskw.com/section/%D9%82%D8%B1%D8%A7%D8%B1-%D9%88%D8%B2%D8%A7%D8%B1%D9%8A-%D8%B1%D9%82%D9%85-1907-%D9%84%D8%B3%D9%86%D8%A9-2024-%D8%A8%D8%B4%D8%A3%D9%86-%D8%AA%D8%B9%D8%AF%D9%8A%D9%84-%D8%A8%D8%B9%D8%B6-%D8%A7%D8%AD%D9%83%D8%A7%D9%85-%D8%A7%D9%84%D9%82%D8%B1%D8%A7%D8%B1-%D8%A7%D9%84%D9%88%D8%B2%D8%A7%D8%B1%D9%8A-%D8%B1%D9%82%D9%85-517---1997-%D8%A8%D8%B4%D8%A3%D9%86-%D8%AA%D8%AD%D8%AF%D9%8A%D8%AF-%D8%A7%D9%84%D9%85%D9%86%D8%A7%D8%B7%D9%82-%D8%A7%D9%84%D9%85%D8%AD%D8%B8%D9%88%D8%B1-%D8%A7%D9%84%D8%A7%D9%82%D8%A7%D9%85%D8%A9-%D8%A7%D9%88-%D8%A7%D9%84%D8%AA%D9%88%D8%A7%D8%AC%D8%AF-%D9%81%D9%8A%D9%87%D8%A7-.). Vertices (degrees° minutes):
  - **A:** 29°43.60N 48°22.20E; 29°29.70N 48°33.80E; 29°26.60N 48°35.00E; 29°23.50N 48°35.30E; 29°23.50N 48°41.40E. It extends to navigation mark 7 at 29°46.80N 48°03.40E and to the Subiya station at 29°33.00N 48°12.60E and 29°33.00N 48°09.40E.
  - **B:** 29°23.80N 47°46.70E; 29°23.80N 47°58.90E; 29°22.20N 47°46.70E; 29°23.40N 47°58.90E; 29°19.15N 47°50.91E; 29°19.73N 47°49.20E.
  - **C:** 29°10.40N 48°07.40E; 29°10.40N 48°22.50E; 28°59.40N 48°22.50E; 28°59.40N 48°10.20E.
  - **D:** 29°06.30N 48°22.60E; 28°56.00N 48°48.10E; 28°59.20N 48°54.40E; 28°56.90N 48°56.80E; 28°53.00N 48°48.90E; 29°03.50N 48°22.60E.
  - **E:** 28°53.80–28°49.80N × 48°16.80–48°20.40E.
  - **F:** 28°44.25N 48°23.54E; 28°43.03N 48°22.95E; 28°45.53N 48°32.71E; 28°45.50N 48°35.51E; 28°39.20N 48°35.49E; 28°39.21N 48°32.70E.
  - **G (أرياق الحوت):** 28°54.10N 49°00.00E; 28°54.10N 48°58.90E; 28°46.10N 48°55.20E.
  - Art. 2: presence requires written Coast Guard permission. Art. 3: «يحظر أخذ صور أو رسوم أو خرائط للمناطق المشار إليها».
- Decision 222/2020 bans pleasure-boat fishing in «جون الكويت المنطقة الواقعة غرب الخط الواصل من راس الصبية الى راس عجوزة… راس الصبية: N29 525 417 E48 158 750. راس عجوزة: N29 385 333 E48 002 417». It also bans «المنطقة التي تبدأ من خور عبدالله حتى نهاية المنطقة الواقعة بين جزيرتي وربة وبوبيان» — [الأنباء](https://www.alanba.com.kw/1169066) [V].
- The Coast Guard (2024) bans presence from «العكاز (بداية جسر جابر) إلى رأس عشيرج، ومنطقة الحيشان والدوحة والصليبيخات» — [MOI](https://www.moi.gov.kw/main/News/Index/111226); [Instagram repost](https://www.instagram.com/p/C_si7LHKj4m/) [V]. No coordinates are published.
- The EPA (2026) says «منطقتي الحيشان والرشدان من المناطق المحظور الصيد فيها وممنوع منعا باتا» — [kuwaitnews](https://kuwaitnews.com/128784/); [السياسة](https://alseyassah.com/article/464330/) [V].

### Inferences
- The 222/2020 coordinates are decimal degrees written without dots. They match GeoNames Ras as-Subiyah (29.513, 48.164) and Ras Ajuzah (29.392, 48.004) to within about 1.5 km.
- Zone B's listed vertex order self-intersects. I closed it 1-2-4-5-6-3. Zone F I closed 1-3-4-5-6-2. Zone A's text does not define a closed polygon, so the GeoJSON gives it as boundary lines.
- The Coast Guard strip from العكاز to رأس عشيرج plus الحيشان is drawn as an **inferred** polygon (`kind: restricted_zone_inferred`). Its vertices are العكاز (GeoNames), the causeway's southern island (OSM), Umm an-Namil (OSM) and Ras Ushairij (GeoNames), following the TikTok map description.
- The 3-nautical-mile pleasure-boat band (Decision 1079/2009) is a generated buffer (`coastal_3nm_band`). As the earlier notes say, enforcement is unclear.

### Gaps
- The Al-Rushdan, Doha and Sulaibikhat ban areas have no published polygons.
- The EPA's 2025 map of closed Bay sub-areas exists only as images on Instagram, which could not be read.

---

## Q4. Coastline data for the map

### Takeaway
`kuwait_coast.geojson` is about 94 KB. It contains:
- `land_kuwait`: geoBoundaries ADM0, simplified to about 60 m. It covers the mainland, Failaka, Bubiyan, Warbah and the Bubiyan islets.
- 7 `island` polygons from OSM: Kubbar, Qaruh, Umm al-Maradim, Miskan, Auhah, Umm an-Namil and the Jaber Causeway southern island.
- `land_neighbour` from Natural Earth 10m.
- The restricted zones and lines described in Q3.
- The 3-nm band.

### Cited Findings
- geoBoundaries KWT ADM0 (gbOpen), 14 polygons, 10,086 vertices before simplification — [geoBoundaries](https://www.geoboundaries.org/) (file from media.githubusercontent.com/wmgeolab/geoBoundaries).
- OSM island outlines (ODbL) via [QLever osm-planet](https://qlever.dev). Vertices were thinned by hand to about 15–40 per island.
- Natural Earth 10m land — [naturalearthdata.com](https://www.naturalearthdata.com/) (GitHub mirror nvkelso/natural-earth-vector).

### Inferences
- Several GeoNames khor points (خور القد، خور الملح, the inner Khiran lagoon) fall on "land" at this simplification. These are narrow creeks; the map builder should not snap them to water.
- Attribution needed: "© OpenStreetMap contributors (ODbL)", "geoBoundaries (CC BY 4.0)", "Natural Earth (public domain)", and "GeoNames (CC BY 4.0)" for the GeoNames-derived points.

### Gaps
- There is no OSM coastline for the mainland, because Overpass was unavailable. The geoBoundaries coast is good at bay scale but generalised for harbours and breakwaters.
