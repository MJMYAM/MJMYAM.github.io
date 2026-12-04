# Core Fishing Mechanics Teardown: RF4, Fishing Planet, Call of the Wild: The Angler (+ UFS2)

Scope note: public sources only (official user guides/dev pages, fan wikis, Steam guides/discussions, reviews). No decompiling. Labels used below: **[OFFICIAL]** = developer-published text; **[COMMUNITY]** = player guides, forum posts, fan wikis, trackers (treat numbers as player-derived, may be outdated); **[REVIEW]** = press/user reviews. Research date: Dec 2026.

Status context relevant to a designer (2026):
- Call of the Wild: The Angler (COTW) — Expansive Worlds published "An Important Development Update" on 14 Jan 2025 [OFFICIAL, title only seen] — [cotwtheangler.com news listing](https://cotwtheangler.com/pl/news/japan-reserve-out-now/); players quote the dev blog as "It's with a heavy heart that we announce the end of development for Call of the Wild: The Angler" and report the Discord was shut down [COMMUNITY] — [Steam thread, Apr 2025](https://steamcommunity.com/app/1408610/discussions/0/600775554275298521/). A Facebook group post still references a "Summer Event 2026" ending [COMMUNITY] — [Facebook group](https://www.facebook.com/groups/cotw.angler.xbox/posts/1758105749653861/) — so live-ops events may still rotate even without new development (unverified).
- UFS2 left Early Access ("released") 9 May 2025 and the publisher had a UFS3 demo by June 2025 [REVIEW/COMMUNITY] — [Steam reviews UFS2](https://steamcommunity.com/app/1136380/reviews/?browsefilter=toprated).
- RF4 and Fishing Planet remain live (community trackers show RF4 Norwegian Sea spot posts dated Nov 2026) — [rf4-posts.com](https://rf4-posts.com/en/spots/438c3178-0a18-41a4-8f70-fdaebaaa05c1).

---

## 1. Fish behaviour / AI (activity drivers, spots & depth layers, feeding tables, spawning, weights, trophies)

### Takeaway
All three games model fish as species with per-water-body preferences (time window, depth layer, bait/lure, habitat) modulated by weather/temperature; the strongest publicly documented drivers are time of day and weather relative to the location's "norm", while pressure and moon are weak or undocumented. In practice players experience fish as spawning in fixed or rotating "spots/hotspots", which the community reverse-engineers into bite tables (coordinates + time + depth/clip + bait), making spot knowledge the dominant meta.

### Cited Findings
**RF4 (official user guide)**
- Each location has "its own fish species, plants, weather"; "each fish has its own preferences, behavior, daily activity and habitats… the same fish species may behave differently in different water bodies." [OFFICIAL] — [RF4 User Guide](https://rf4game.com/userguide/)
- Each fish has "a particular advantageous period of daily activity. During this period the chance of catching a trophy specimen increases significantly." Fish are "most active at sunset and before dawn"; nocturnal species feed at night and hold "in the deep water or in holes during the daytime." [OFFICIAL] — [RF4 User Guide](https://rf4game.com/userguide/)
- Weather effect is *relative to the location's normal temperature*: in warm locations, cloud/rain/cooler temps increase activity and above-average heat decreases it; "in case of northern locations, the weather may produce a reverse effect, as when cold water is warmed, the fish… becomes more active." Players are told to track "temperature deviation from the daily norm." 7-day forecast exists and "the real weather may differ from the forecast." [OFFICIAL] — [RF4 User Guide](https://rf4game.com/userguide/)
- Noise/movement matters: "any movement or extraneous noises have negative impact on the bite of sensitive fish"; hand-thrown groundbait and rocket feeders make noise "that can scare off fish." [OFFICIAL] — [RF4 User Guide](https://rf4game.com/userguide/)
- Bait theft: "it may happen that a clever fish has already stolen the bait" — recast if no bites. [OFFICIAL] — [RF4 User Guide](https://rf4game.com/userguide/)
- Sea (Norwegian Sea) habitat rules: banks/underwater shoals and slopes "almost always attract fish"; coastal cod anywhere (moderate size, even from shore), skrei on "remote banks at a depth from 40 to 50 meters"; halibut on "banks and plateaus, bordering on slopes, at depths from 60 to 70 meters"; wolffish in "holes with a depth of 70 meters or more"; redfish shoals on sloping deep areas. "The larger the bait, the larger the catch… bites will be rare" (trophy rigs trade bite rate for size). [OFFICIAL text, reposted by a community author] — [RF4 User Guide](https://rf4game.com/userguide/); [Steam: RF4 Sea Fishing Guideline (Levo)](https://steamcommunity.com/sharedfiles/filedetails/?id=2967820945)
- Community bite tables take the form "Time 06:00–20:00; coordinates 70:87; depth 18 cm; hook S20–S18; baits: bloodworm" (float) or "Time 20:00–06:00; clip 8 m; hook…; baits: redworm" (bottom). A game day lasts one real hour. [COMMUNITY] — [Steam: RF4 Beginner guide (Kirtis, based on streamer dobryi_tigra)](https://steamcommunity.com/sharedfiles/filedetails/?id=3252048013)
- Community trackers publish live catch databases and spot posts: rf4-stat ("updated every 10 minutes"; e.g. Norwegian Sea weekly record Atlantic halibut 71,387 g) and rf4-posts (e.g. Norwegian Sea: "Tackle: Vertical Jigging. Clip: 120. Depth: 120. Atlantic halibut", Nov 2026). [COMMUNITY] — [rf4-stat](https://rf4-stat.com/fishing/?location=Norwegian+Sea); [rf4-posts](https://rf4-posts.com/en/spots/438c3178-0a18-41a4-8f70-fdaebaaa05c1); also [LOVEC bite-spots guide](https://lovec.wtf/en/guides/rf4-fishing-spots-guide)
- Trophies are visually flagged: "sometimes you'll get the big trophies that have specific skins, are flagged and are worth way more than others." [COMMUNITY] — [Steam: RF4 Beginner guide](https://steamcommunity.com/sharedfiles/filedetails/?id=3252048013)

**Fishing Planet (FP)**
- Fandom: "many species of fish with various AI… seasons and weather change, time of day changes. Fish behavior is also affected by time of day and weather"; typically "3+ bait/lures… will attract any given fish" and lure selection can filter toward more lucrative fish. [COMMUNITY wiki] — [FP Fandom: Gameplay](https://fishing-planet.fandom.com/wiki/Gameplay)
- Barometer: "Generally high pressure on barometer means bite is off and you need to move to smaller lures and/or slower retrieves… With float fishing it is just plain slower"; "Peak times are simply different for different weather patterns"; some uniques (e.g. Alberta) bite better on sunny high-pressure days, walleye the opposite. (2016) [COMMUNITY] — [Steam FP discussion: Barometer & temp](https://steamcommunity.com/app/380600/discussions/0/350540974004641276/)
- Uniques "are typically a certain window of time within a day in a specific location(s) and require specific bait." [COMMUNITY] — [Steam FP discussion: UNIQUE, TROPHY etc](https://steamcommunity.com/app/380600/discussions/0/528398719795991497/); "Trophy vs Unique isn't just based on weight/size" [COMMUNITY] — [FB FP group](https://www.facebook.com/groups/fishingplanetofficial/posts/434448566152132/)
- Fish strength appears randomized independently of weight ("You can fight a strong trophy and think it's a unique or be surprised to catch a weak unique"); players note unrealistically dense "hotspots" ("you will not catch 20 big fishes in a single square meter and nothing else 10 meters away"). (2016) [COMMUNITY] — [Steam FP Theorycraft thread](https://steamcommunity.com/app/380600/discussions/0/364039531224785849/)
- On the FP ocean map, hotspots "are all over the map… These spots do change so you can hunt all day"; "Birds = fish even if sonar says no" (bird activity as a surface-school tell). [COMMUNITY] — [Steam FP discussion: sonar](https://steamcommunity.com/app/380600/discussions/0/4343239957175891996/)

**COTW The Angler**
- Official trait system per species: Aggressive ("goes directly for a strike without nibbling"), Bottom Lurker, Easily Spooked ("scared by human presence"), Hard Fighter, Jumper, Keen Senses ("can sense food from a great distance and will respond well to lures"), Last Stand ("when close to getting caught it fights with renewed vigor"), Night Owl, Sun Lover. Each species also lists Habitats (e.g. Shallow Pond, Deep Pond, Lake Shore, Shallow/Deep Lake, Upstream) and 3 bait/lure preferences. [OFFICIAL] — [Expansive Worlds: Fish Species of Golden Ridge Reserve](https://cotwtheangler.com/de/guides/fish-species-golden-ridge-reserve/)
- Fish quality tiers (Bronze/Silver/Gold/Diamond) and Legendary named fish (e.g. Sidewinder, Goldstein) that rotate weekly across a few grouped spawn locations. [COMMUNITY] — [Reddit r/CallOfTheWildAngler](https://www.reddit.com/r/CallOfTheWildAngler/comments/170kxc7/legendary_fish/); [theangler.org](https://theangler.org/)
- Fan wiki publishes per-species "Hotspots" maps (e.g. Zander, Pike, Channel Catfish hotspot maps). [COMMUNITY] — [The Angler Wiki](https://theangler.org/)
- Players believe fishing out bronze/silver fish improves odds of gold/diamond "replacement spawns" (folk theory, unverified). [COMMUNITY] — [FB group](https://www.facebook.com/groups/cotw.angler.xbox/posts/1150613727069736/)
- Legendary hunts can exceed 12 hours of effort. [COMMUNITY] — [Reddit r/COTWTheAngler](https://www.reddit.com/r/COTWTheAngler/comments/1739p7b/how_long_can_it_take_for_a_legendary_fish_to_bite/)
- Critics characterise COTW's model as "You cast, a random fish spawns depending on hook size and bait, then you just reel it in." [COMMUNITY, hostile] — [Steam thread](https://steamcommunity.com/app/1408610/discussions/0/600775554275298521/)

### Inferences
- A practical fish-activity model consistent with all three games: `activity = f(species time-window) × f(weather delta vs location norm) × f(pressure trend) × spot multiplier`, with trophy probability boosted inside the species' peak window (RF4 states this explicitly).
- For a Gulf/saltwater handline game, RF4's sea structure (banks, slopes, holes; depth bands per species; bigger bait = rarer but larger fish) is the closest existing template.
- Making the weather effect *relative to local norm* (RF4) is an elegant way to make the same rule work across hot and cold maps — highly relevant to a hot-climate Gulf setting where cooler/overcast days should be the "good" days.
- "Spot meta" emerges whenever fish density is concentrated in small hidden zones; community bite tables then replace exploration. Rotating/drifting schools (FP ocean) and visible tells (birds) are the counter-design.

### Gaps
- No public, official numeric formulas for bite probability, spawn rates or weight distributions were found for any of the three games; RF4 trophy/super-trophy weight thresholds per species were not retrieved (they exist on community sites, but no page was successfully read).
- Moon phase: no source found indicating any of these games models lunar phase; treat as absent/undocumented.
- Tides: no source found for tidal modelling in RF4's Norwegian Sea or FP ocean maps.
- How often RF4 spots "shift" (e.g. weekly patch cycles) — not confirmed from a primary source.

---

## 2. Bite system (detection, bite types, strike timing, bait vs lure, groundbait/attractants)

### Takeaway
RF4 has the most explicit bite grammar: a two-phase float bite (nibble → take) with a strike window of unpredictable length, auto-hooking for predators on lures and for bottom rigs, and bite detection through float, rod tip + bell, and slack line. COTW simplifies via species traits (Aggressive = no nibble). Attraction layers include groundbait (RF4), line visibility/thickness, rig noise/colour/glow (RF4 sea), and lure action requiring motion (drift or retrieve).

### Cited Findings
- **Two-phase float bite (RF4):** phase 1 "induces the float to twitch chaotically"; duration depends on species wariness (roach nibble long; perch grab abruptly). Phase 2: float "may start sinking, go aside or even tilt where it ends up flat on the surface. That is the correct moment to set the hook. The duration of this phase is unpredictable, as the fish may smell trouble and let go… The sooner the player recognizes the phase… the higher the probability of success." Some species give "misleading movements" (take and release). [OFFICIAL] — [RF4 User Guide](https://rf4game.com/userguide/)
- **Strike mechanics (RF4):** telescopic rod strike is automatic as you lift; Bolognese/match require manual strike (RMB); slack line absorbs the strike ("not to have the line too loose"). [OFFICIAL] — [RF4 User Guide](https://rf4game.com/userguide/)
- **Predator lure bites (RF4):** "Predators attack dashingly… a strong hit and bending of the rod. You don't need to strike, as the fish gets hooked by itself." [OFFICIAL] — [RF4 User Guide](https://rf4game.com/userguide/)
- **Bottom rig bites (RF4):** line must be tightened after placing the rod on a pod; watch rod tip with a bell: small careful fish = "trembling of the bells or a slack line", large fish = "strong bending of the rod and a shrill ringing"; hook is set automatically when you grab the rod. Multi-rod play (2–3 rods; slots 1–5, +2 with premium) [OFFICIAL/COMMUNITY] — [RF4 User Guide](https://rf4game.com/userguide/); [Steam RF4 Beginner guide](https://steamcommunity.com/sharedfiles/filedetails/?id=3252048013)
- **Sea bite detection (RF4):** braid recommended "as it enables more sensitive bite detection and a better strike." [OFFICIAL] — [RF4 User Guide](https://rf4game.com/userguide/)
- **Attraction elements (RF4 sea):** bright beads, "firefly lures", fillet tipping, luminous weights/tubes at depth, rattling weights ("wolffish… aggressively react to the sound"). Lure action requires motion: "Motion is necessary for the proper lure action" (drift or retrieve). [OFFICIAL] — [RF4 User Guide](https://rf4game.com/userguide/)
- **Line/leader visibility (RF4):** "Thinner line almost always results in more bites" (exception: catfish/pike); fluorocarbon "zero visibility"; "Don't use a leader if possible. Any extra element in the rig may deter wary fish"; oversize floats "can scare away cautious fish". But at sea "Saltwater fish pay much less attention to the thickness of the fishing line." [OFFICIAL] — [RF4 User Guide](https://rf4game.com/userguide/)
- **Groundbait (RF4):** base + additives + attractants crafted from recipes; delivery by hand balls (noisy, short), feeder, Spomb (closed rocket, tight spot), Spod (open, trail), PVA stick/string, slingshot, cobra. "The more components a mixture contains, the more different fish species it will attract." Dosing guidance: start with 10 balls, repeat "in about 7 to 9 in-game hours" with fewer; carp scenarios repeat "in 15 to 20 hours"; 4–5 slingshot shots or 25 boilies on PVA. Groundbait "may increase bites and draw larger fish". [OFFICIAL] — [RF4 User Guide](https://rf4game.com/userguide/)
- **COTW:** "Aggressive: Goes directly for a strike without nibbling" (implies other species nibble first); "Keen Senses… respond well to lures"; COTW has a bait-feeding feature ("Introducing Bait Feeding" listed in the wiki). [OFFICIAL/COMMUNITY] — [Expansive Worlds guide](https://cotwtheangler.com/de/guides/fish-species-golden-ridge-reserve/); [theangler.org Golden Ridge](https://theangler.org/reserves/golden-ridge-reserve)
- **FP:** bobber fishing = "watching for the appropriate moment to set the hook"; lure retrieves Stop&Go, Lift&Drop, Twitching, Popping, Walking. [COMMUNITY wiki] — [FP Fandom: Gameplay](https://fishing-planet.fandom.com/wiki/Gameplay)

### Inferences
- For a handline game (no rod), the "rod tip" channel disappears: bite detection must come through the line in the hand (haptics/controller rumble, line twitch animation, audio). RF4's grammar (tremble vs. slack-line vs. hard pull) maps naturally onto handline "feel" states.
- A two-phase bite with a variable-length phase 2 and a species-specific "fake take" is a skill test that is legible and realistic; auto-hooking for aggressive predators keeps action species accessible.
- Chumming in a Gulf handline context can borrow RF4's groundbait time-decay (re-dose every N game-hours) and noise penalty.

### Gaps
- No public numeric strike-window durations (ms) or hook-set probability formulas for any game.
- Fishing Planet's exact hook-set rules (e.g., line slack thresholds) not found in a primary source.

---

## 3. Fight physics (tension, drag, rod load, breaking strengths, fish stamina, runs/head-shakes, wear, twist)

### Takeaway
RF4 computes a single "stress" indicator relative to the weakest component (rod, reel, line, leader, hook); exceeding it risks breaking one or more parts and accelerates wear, and drag (friction) is the primary cushion. Fishing Planet exposes drag as discrete notches (max drag ÷ notches) and a tension meter with red zone; COTW uses a drag circle + rod lift and fish that run, tire, and (by trait) jump or "last stand". UFS2 splits feedback into three tension bars (rod, line, reel) plus a drag meter.

### Cited Findings
- **RF4 stress model:** "The indicator displays a relative stress; the critical level of which depends on the robustness of the weakest component… the rod, the reel, the fishing line, the leader and the hook. If the critical stress level is exceeded, there is a chance of breaking the weakest component or even several components at once if the load was exceeded significantly. Also, a higher stress increases tackle wear." Bar turns orange then red. [OFFICIAL] — [RF4 User Guide](https://rf4game.com/userguide/)
- **RF4 fight technique:** reel first; if reel power insufficient use "pumping and reeling" (hold RMB to lift until stress drops, then LMB to reel); "loosen the friction [scroll wheel] in case of high load"; big fish must be worn down "to and fro"; "Don't try forceful reeling in under high stress". Telescopic rods have no drag, so maximum rod stress is critical; last resort is walking along the shore. Landing net needed for big fish; net and reel cannot be used simultaneously (both hands). [OFFICIAL] — [RF4 User Guide](https://rf4game.com/userguide/)
- **RF4 drag spec:** "Max Drag… indicates the maximum stress under which the brake can operate letting out the line, before it gets tightened completely." Friction discs "may wear off under critical stress" — replace to avoid losing a trophy. [OFFICIAL] — [RF4 User Guide](https://rf4game.com/userguide/)
- **RF4 wear & repair:** almost any component wears; broken reel mechanism or rod blank is "fatal, repair is impossible"; guides/bearings/spools are replaced not repaired; repair quality/price varies by location workshop; instant repair for gold has 100% success (implying normal repair can fail). Saltwater: unprotected reels wear faster; "braids and mono fishing lines get worn out in salty water faster than usual." "True characteristics of tackle… may differ from the declared ones." [OFFICIAL] — [RF4 User Guide](https://rf4game.com/userguide/)
- **RF4 player-state coupling:** casting distance depends on "Angler's energy"; heavy rods "exhaust the player"; "Degree of drunkenness" affects casting accuracy. [OFFICIAL] — [RF4 User Guide](https://rf4game.com/userguide/)
- **RF4 saltwater fish strength:** "A hooked mackerel, even a small one, behaves like a much larger pike." [OFFICIAL] — [RF4 User Guide](https://rf4game.com/userguide/)
- **FP drag maths:** drag per notch = max drag ÷ number of drag settings (e.g. 8.0 kg / 8 = 1.0 kg per notch; 5.0 kg / 8 = 0.625 kg); balance rules: reel max drag > line test; line test < rod max line weight; "line should always be the weakest link" because a line break costs the terminal tackle plus "3 metres of line off your spool", while broken rods/reels stop fishing. Author's optimum: drag within 0.5 kg under line test; tension peaks into red are survivable — line usually only breaks when fish "pulls the line out to maximum length". (2016) [COMMUNITY] — [Steam guide: How To Build A Balanced Setup (IxianMace)](https://steamcommunity.com/sharedfiles/filedetails/?id=656004801); [FP wiki: Building a balanced tackle setup](https://wiki.fishingplanet.com/wiki/Building_a_balanced_tackle_setup)
- **FP fight critique (design lessons):** fish strength random vs weight; proposal that pull should scale with size² while weight scales with size³ ("If a 2 kg fish… pulls with 2 kg… a 16 kg fish… will pull with 8 kg, not 16 kg"); "In the game both average and max strength of the fish decrease with fatigue"; real challenge is the last ~10 m (head shakes, low line stretch, spool inertia) but the game under-models it; drag notches too coarse ("Reels with 6 notches are a joke"); a reel turn completes after releasing the button; spooling by giant fish. Devs reportedly hadn't finished "fatigue and fatigue recovery" stats at the time. (Apr 2016) [COMMUNITY] — [Steam FP Theorycraft thread](https://steamcommunity.com/app/380600/discussions/0/364039531224785849/)
- **COTW fight:** players manage drag and rod lift ("Z and X lifting the rod… lifting will add more drag… if in the red it will snap line"); "Fish will kick and run several times before it starts to tire but will still have small runs"; a 50 kg legendary on 25 kg gear took 18 minutes with runs to 50 m; complaint that small fish on starter gear (0.5 kg line) "kept following the same aggressive pattern" for 5–10 min. [COMMUNITY] — [Steam COTW thread: Fish don't tire out?](https://steamcommunity.com/app/1408610/discussions/0/3774617156473205884/)
- **COTW official traits affecting fights:** Hard Fighter, Jumper, Last Stand (renewed vigor near capture). [OFFICIAL] — [Expansive Worlds guide](https://cotwtheangler.com/de/guides/fish-species-golden-ridge-reserve/)
- **UFS2:** "there are three tension bars and a drag meter, so you'll be paying attention to how your rod, line, and reel tension is, all while trying to keep the drag in the sweet spot." [REVIEW] — [MKAU Gaming UFS2 review](https://www.mkaugaming.com/all-review-list/ultimate-fishing-simulator-2-review/). Player balancing rule: rod strength > reel strength > line > leader [COMMUNITY]; known bug: big fish with "endless stamina" and teleporting out of the landing zone (2023) [COMMUNITY] — [Steam UFS2 reviews](https://steamcommunity.com/app/1136380/reviews/?browsefilter=toprated)

### Inferences
- A handline game removes rod and reel: the "weakest link" becomes line/leader/hook/knot vs. the player's hands. The equivalent of drag is the player letting line slip through gloved fingers (with a heat/abrasion cost) — a natural translation of RF4's friction cushion and wear model.
- The size²/size³ scaling proposal and "last 10 m" emphasis are actionable: make shock loads (head shakes, surges near the boat) the main break risk at short line length where there is little stretch, rather than raw sustained pull.
- Single consolidated stress meter (RF4) is more readable than UFS2's three bars; a handline game can use one "line/hand stress" meter plus diegetic cues.

### Gaps
- No official numeric fish-stamina or fatigue-recovery formulas found for any game.
- Line twist: no public source found describing a line-twist mechanic in RF4, FP or COTW.
- COTW's exact tension/drag model (numbers) not publicly documented.

---

## 4. Tackle system (rods, reels, lines, leaders, hooks, sinkers, rigs, compatibility, effect on presentation)

### Takeaway
RF4 has the deepest rig system: rod type gates available rigs, each rig is a slot template (float/hook/bait/leader or leader/weight/hook/lure), and the docs explain how each component changes presentation (stiffness, visibility, sink rate, castability). Its sea rigs (pilker, jig with fillet, giant jig, classic marine bottom rig, rattle-weight rig, marine paternoster, dead-fish rig, flying collar) are the most directly reusable reference for a saltwater handline design.

### Cited Findings
- **Rig assembly (RF4):** open rod, choose rig (only rigs suited to rod type and unlocked by skill), fill required slots; optional components allowed. Simplest float rig = line + float + hook + bait. [OFFICIAL] — [RF4 User Guide](https://rf4game.com/userguide/)
- **RF4 freshwater rig catalogue:** fixed float, Bolognese, slider, waggler, baitfish, carp hair/pop-up, sbirolino; spinning: classic, jerkbait, jig, three-way, drop-shot (snag-resistant), Texas, Carolina (sinker away from lure so it "glides"), wacky, sbirolino. Steel/thick fluoro leaders protect against pike teeth. [OFFICIAL] — [RF4 User Guide](https://rf4game.com/userguide/)
- **Carp hair leader trade-offs (RF4):** soft braid leader = natural behaviour, less resistance; stiff mono/fluoro = better strike but may alert fish; short leader = good striking but scares cautious fish; long leader = more natural. [OFFICIAL] — [RF4 User Guide](https://rf4game.com/userguide/)
- **Hooks (RF4):** sizes "24 is the smallest, 4/0 is the biggest" (freshwater); carp #4+, bream #10–6, crucian/roach #16–10, small fish #24–18; small baits need hooks up to ~#16–14; cheap hooks likely low quality. Sea: "Use 5/0–6/0 hooks for hooking small dead fish… for a big bait… 12/0 or 16/0"; Aberdeen long-shank for flying collar. [OFFICIAL] — [RF4 User Guide](https://rf4game.com/userguide/)
- **Lines (RF4):** nylon = nearly invisible, elastic (cushions jerks) but poor for predators; braid = strong, stiff, visible; fluorocarbon = near-zero visibility, low stretch, abrasion/teeth resistant, but expensive with "somewhat low breaking strength"; fluoro is heavy, helps lures run deeper when trolling. [OFFICIAL] — [RF4 User Guide](https://rf4game.com/userguide/)
- **Reels/rods (RF4):** reel size vs rig weight (6000+ for heavy rigs; don't cast >30 g on small reels); rod "test" (lure-weight range) must match rig; stiff fast-action rods hook hard jaws but cast worse and can tear soft mouths; high-quality guides reduce line wear; light-class rods (UL/L/ML) grant XP bonuses. [OFFICIAL] — [RF4 User Guide](https://rf4game.com/userguide/)
- **RF4 sea rigs & presentation rules:** pilker (100–150 g in shallows; lift 1–2 m and free-fall; fall speed controlled by slowing the reel); jig with bait/fillet (lift-and-drop; from drifting boat just lift the rod); giant jig (sink, lift 2–3 m, hold with twitches, repeat up to pelagic/upper layers; rare but big); classic marine bottom rig (dragged along bottom by drift); rattle-weight rig (wolffish); marine paternoster (multi-hook, for shoaling mackerel/redfish); dead-fish rig (leaders up to 2–2.5 m at fast drift); flying collar (bottom or midwater). Rule: "Leader length depends on the drifting speed. The higher the speed, the longer the leader." Rigs at sea weigh "over one kilogram". [OFFICIAL] — [RF4 User Guide](https://rf4game.com/userguide/); [Steam: RF4 Sea Fishing Guideline](https://steamcommunity.com/sharedfiles/filedetails/?id=2967820945)
- **Clip (RF4):** reel line clip limits cast distance (e.g. 8 m) for repeatable bottom placement; resets when reel or line is changed. [COMMUNITY] — [Steam RF4 Beginner guide](https://steamcommunity.com/sharedfiles/filedetails/?id=3252048013)
- **FP balance rules:** as above (reel max drag > line test < rod max line weight); FP line choices were criticised as too few (braid 5.5/9.7/13.6 kg in 2016). [COMMUNITY] — [Steam guide IxianMace](https://steamcommunity.com/sharedfiles/filedetails/?id=656004801); [FP Theorycraft thread](https://steamcommunity.com/app/380600/discussions/0/364039531224785849/)
- **FP saltwater baits:** wiki page lists saltwater natural baits, e.g. "small herring-like fish, native to the Gulf of Mexico… perfect choice of bait when going after vicious predators." [COMMUNITY wiki] — [FP wiki: Saltwater Baits](https://wiki.fishingplanet.com/wiki/Saltwater_Baits)
- **COTW:** each species has 3 listed bait/lure preferences (e.g. Lake Trout: Liver, Eggs, Redworm; Kokanee: Crankbait, Jerkbait, Grub). [OFFICIAL] — [Expansive Worlds guide](https://cotwtheangler.com/de/guides/fish-species-golden-ridge-reserve/)
- **UFS2:** customise rod, reel, line, sinkers, bait, lure, hooks; float depth and drag controlled directly; reviewer calls progression gear-cost steep ("$1,000 reels that may require 50–75 fish to catch"). [REVIEW/COMMUNITY] — [MKAU review](https://www.mkaugaming.com/all-review-list/ultimate-fishing-simulator-2-review/); [Steam UFS2 reviews](https://steamcommunity.com/app/1136380/reviews/?browsefilter=toprated)

### Inferences
- For a Gulf handline (يد/خيط) design, a slot template like RF4's works well: Line → (Swivel) → Sinker type/weight → Leader length/material → Hook size/type → Bait (cut fish, shrimp, squid…) + optional attractor (bead/glow). Key presentation variables: sinker weight vs current/drift, leader length vs drift speed, hook size vs bait size vs target mouth.
- RF4's explicit trade-off statements (thin = more bites but weaker; stiff = better hookset but spookier; big bait = fewer but bigger fish) are the best design "rules of thumb" to encode as multipliers.

### Gaps
- No official numeric multipliers for how rig/leader/visibility alter catch rates in any game.
- FP's current (2026) rig and leader system details (e.g., Carolina/paternoster availability on saltwater maps) not verified.

---

## 5. Environment (weather, wind, waves, currents, bathymetry, sonar/fishfinder, boats, saltwater maps)

### Takeaway
Wind, weather and currents are gameplay inputs (cast flight, drift, rig motion), boats are rentals/purchases with drift as the key sea mechanic in RF4, and fishfinders/echo sounders reveal depth and fish marks—RF4 recommends one as essential at sea, while FP's ocean sonar is described by players as showing *where fish can spawn* (reliable on the ocean map, weak on lakes).

### Cited Findings
- **Wind (RF4):** strong wind slows, deflects or accelerates rig flight; light lures (wobblers/poppers) most affected; storms bring wind that makes open-water boating unpleasant. [OFFICIAL] — [RF4 User Guide](https://rf4game.com/userguide/)
- **Currents (RF4):** river float fishing lets the float drift with the bail open. [OFFICIAL] — [RF4 User Guide](https://rf4game.com/userguide/)
- **Drift as core sea mechanic (RF4):** "the angler is in a drifting boat, thus the rig is kept in constant motion. The speed of the drift is the most important factor in saltwater plumb line fishing. The drift ensures proper lure action and allows you to fish a wide water area." Far banks need "a high-speed boat to avoid getting exhausted on the way." Beginners start in the fjord or "casting directly from the pier." [OFFICIAL] — [RF4 User Guide](https://rf4game.com/userguide/)
- **Fishfinder (RF4):** "Be sure to obtain a fishfinder… help you find assemblages of fish. When fishing for pelagic fish, a fishfinder will indicate the depth where fish occurs… try any spots where assemblages of fish are displayed." Sensitive jig rods "read" the bottom (slopes, bulges). [OFFICIAL] — [RF4 User Guide](https://rf4game.com/userguide/)
- **Boats (RF4):** boat rental tickets bought at a base's boat station. [OFFICIAL] — [RF4 User Guide](https://rf4game.com/userguide/)
- **FP ocean sonar/echo sounder:** sonar plot around boat (triangle = boat orientation; can "only fish from the rear"); outline fish = topwater, lined = mid-water, solid = bottom; rings ≈ cast distance; echo sounder gives specific depth and size; "really just giving you spots where fish can spawn"; on the ocean map, "If you see fish on the sonar they are there"; on lakes weather dominates and the sonar is mostly a depth gauge. Sonar/fish-finder came as paid DLC and lacked in-game documentation. (Jun 2024) [COMMUNITY] — [Steam FP discussion: sonar](https://steamcommunity.com/app/380600/discussions/0/4343239957175891996/)
- **FP saltwater content:** ocean map "Kaiji No Ri" with echo sounder missions and tuna trolling; unique amberjack/albacore hotspots. [COMMUNITY video titles] — [YouTube](https://www.youtube.com/watch?v=96XBr2E1yec); [YouTube](https://www.youtube.com/watch?v=IRBPB0QU3fk). Gulf of Mexico baitfish referenced in FP wiki. — [FP wiki: Saltwater Baits](https://wiki.fishingplanet.com/wiki/Saltwater_Baits)
- **FP weather/visuals:** "water graphics affected by weather, seasons and weather change, time of day changes." [COMMUNITY wiki] — [FP Fandom: Gameplay](https://fishing-planet.fandom.com/wiki/Gameplay)
- **UFS2:** underwater camera and "actual currents to contend with"; water mechanics "mimic the movement of real water". [COMMUNITY/REVIEW] — [Steam UFS2 reviews](https://steamcommunity.com/app/1136380/reviews/?browsefilter=toprated); [GameIndustry review](https://www.gameindustry.com/reviews/modern-gamer/casting-a-line-and-a-spell-with-ultimate-fishing-simulator-2/)
- **COTW maps:** reserves include Golden Ridge (USA), Aguas Claras (Spain), Trollsporet (Norway), Izilo Zasendulo (South Africa), Kamuibetsu (Japan); fan wiki provides lookout towers, trailheads, hotspot maps. [COMMUNITY] — [The Angler Wiki](https://theangler.org/)

### Inferences
- A handline Gulf game should make drift speed (wind + current) the central environmental variable, as RF4 does at sea: it sets rig motion, required sinker weight, and leader length.
- Fishfinder design choice: show "schools" that genuinely correspond to bite-able fish (FP ocean, RF4) — players punish sonars that are decorative.
- Birds as a free, diegetic fish signal (FP ocean) suits Gulf surface-feeding scenes.

### Gaps
- Wave height simulation and its gameplay effects (e.g., boat motion affecting bite detection) not documented publicly for any game.
- Anchoring mechanics (anchor vs drift choice) for RF4/FP not found in primary sources.
- RF4 Norwegian Sea map specifics (zones, depths beyond those quoted, boat types/speeds) not retrieved in detail.

---

## 6. Realism vs fun choices (assists, meters, difficulty, complaints: grind, RNG, dead spots)

### Takeaway
All three lean on explicit UI meters (stress/tension, drag circle, weather forecast) as assists; realism depth correlates with grind and knowledge-gating, which communities "solve" with spot tables and trackers. The recurring complaints are grind/monetised progression (FP DLC, UFS2 gear costs), opaque RNG (FP fish strength, COTW random spawns), dense farmable spots vs dead water, and long trophy waits.

### Cited Findings
- **Meters/assists:** RF4 stress indicator (orange → red) and 7-day forecast [OFFICIAL] — [RF4 User Guide](https://rf4game.com/userguide/); FP drag rings in HUD, +/- notch adjustments [COMMUNITY] — [Steam guide IxianMace](https://steamcommunity.com/sharedfiles/filedetails/?id=656004801); COTW drag "circle" watched in fights [COMMUNITY] — [Steam COTW thread](https://steamcommunity.com/app/1408610/discussions/0/3774617156473205884/); UFS2 three tension bars + drag meter [REVIEW] — [MKAU review](https://www.mkaugaming.com/all-review-list/ultimate-fishing-simulator-2-review/)
- **RPG layers (RF4):** skills (float/spin/bottom + groundbait/bait crafting/lure crafting/cooking), limited ability points; "Premium subscription"; gold coins for instant 100% repair. [OFFICIAL] — [RF4 User Guide](https://rf4game.com/userguide/)
- **Patience as a cost (RF4 official):** trophy sea fishing "can be frustrating for those who are not ready to spend several game hours waiting for a rare bite… you need the most powerful tackle, which is expensive." [OFFICIAL] — [RF4 User Guide](https://rf4game.com/userguide/)
- **Grind/monetisation (FP):** "I wouldn't still be grinding this game with it's deliberate gate keeping if I didn't purchase dlcs… I absolutely despise their business model"; another player levelled via "sturgeon farming" over 300 hours. [COMMUNITY] — [Steam FP sonar thread](https://steamcommunity.com/app/380600/discussions/0/4343239957175891996/)
- **Dead time vs farm spots (FP):** on lakes "its really just one spot people farm… when its not peak time you advance time"; "go here pluck em outta ah barrel and forward time." [COMMUNITY] — [Steam FP sonar thread](https://steamcommunity.com/app/380600/discussions/0/4343239957175891996/)
- **RNG/skill (FP):** "you don't need skills to play, you just need luck"; strength randomness; giant fish spooling; time-accelerated multi-hour fights ("5 game-hours = 1 and quarter real-hour"). [COMMUNITY] — [FP Theorycraft thread](https://steamcommunity.com/app/380600/discussions/0/364039531224785849/)
- **COTW:** praised as engaging for legendary fights ("Catching Legendaries is the ultimate goal… engaging fights"), criticised as "arcade" / "fully scripted mini-game"; lost "roughly 95% of its playerbase on Steam" (claim by a critic, unverified). [COMMUNITY] — [Steam COTW tire thread](https://steamcommunity.com/app/1408610/discussions/0/3774617156473205884/); [Steam COTW end-of-dev thread](https://steamcommunity.com/app/1408610/discussions/0/600775554275298521/)
- **UFS2:** praised for "great mechanics", control over float depth/drag, relaxing atmosphere; criticised as "very grindy", "extremely basic tutorial", bugs (bait falling under map; fish stuck; endless-stamina bug). [REVIEW/COMMUNITY] — [MKAU review](https://www.mkaugaming.com/all-review-list/ultimate-fishing-simulator-2-review/); [Steam UFS2 reviews](https://steamcommunity.com/app/1136380/reviews/?browsefilter=toprated)
- **What realism fans want (FP critique):** finer drag control (labelled values), more line choices with thinner = more bites but harder fights, landing-net endgame, spot depletion ("when you catch a trophy in one spot you have to find another spot"). [COMMUNITY] — [FP Theorycraft thread](https://steamcommunity.com/app/380600/discussions/0/364039531224785849/)
- **Social/economy loops (RF4):** cafe orders pay above market for minimum-weight fish (players sell smallest qualifying fish), keepnet capacity 100 fish early. [COMMUNITY] — [Steam RF4 Beginner guide](https://steamcommunity.com/sharedfiles/filedetails/?id=3252048013)

### Inferences
- Design levers to avoid the observed pain points: local spot depletion/rotation to kill "farm one spot + fast-forward time"; legible (not hidden) fish strength tied to visible size with a sub-linear pull curve; documented sonar; fine-grained drag (or, for handline, continuous hand-slip control); short, readable tutorial that explains bite phases and the stress meter.
- Offer difficulty as assist toggles (bite cue highlight, stress meter detail, sonar fidelity) rather than separate rule sets, mirroring how all three games rely on meters as their main accessibility layer.

### Gaps
- None of the three games' formal difficulty modes were confirmed from primary sources (no evidence found of RF4/FP difficulty settings; COTW's hint/assist toggles not verified).
- No quantitative player-retention or satisfaction data by mechanic was found.
- Reddit content could not be scraped (blocked), so recent (2025–2026) Reddit sentiment on RF4/FP is under-represented.
