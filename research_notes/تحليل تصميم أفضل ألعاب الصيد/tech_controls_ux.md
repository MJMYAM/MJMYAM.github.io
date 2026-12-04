# Technology, Controls and UX of Leading Fishing Games: Implications for a Small-Team Kuwait Saltwater Boat/Handline Fishing Game (research as of Dec 2026)

Scope note: public sources only. Russian Fishing 4 (RF4), Fishing Planet, Call of the Wild: The Angler (COTW), Ultimate Fishing Simulator 2 (UFS2), Fishing Sim World (FSW), Fishing Clash, Fishing Strike, Dredge, plus indie references (Webfishing, Cat Goes Fishing, Fishing: North Atlantic). Research budget was limited (~28 tool calls), so many deep technical questions (GDC talks, server costs, budgets) are flagged in Gaps. Figures marked "estimate" or "unverified" should not be quoted as fact.

## 1. Engines, tech stack, team sizes, timelines, budgets

### Takeaway
The genre splits into proprietary-engine AAA-ish sims (COTW on Avalanche's Apex) and a large majority built on commercial engines: Unity dominates (Fishing Planet, Dredge, Fishing Clash, likely UFS2), Unreal was used by Dovetail, and Godot shipped the 2024 indie hit Webfishing. The most successful indie fishing games were made by 1–6 people in 5 months to about 2 years. Budgets and server costs are almost never published.

### Cited Findings
- **Call of the Wild: The Angler**: made by Expansive Worlds (an Avalanche Studios Group division). Avalanche says its games "are made possible by our proprietary tech, Apex - Avalanche Open World Engine", and lists The Angler among them. — [Avalanche About](https://avalanchestudios.com/about); [Cision press release](https://news.cision.com/avalanche-studios/r/first-major-game-update-for-call-of-the-wild--the-angler-is-out-now,c3659217) ("Expansive Worlds develops games using the proprietary Apex engine")
- **Fishing Planet** (Fishing Planet LLC, Ukraine): uses the Unity engine ("Fishing Planet has been using the Unity engine…"). Launched in 2015 and still updated, about 30 million users, free-to-play with in-game purchases. Ocean fishing was added in 2024. The team mentioned possible future engine updates. — [Mezha interview, Jan 2025](https://mezha.ua/en/articles/interview-with-fishing-planet-a-conversation-about-one-of-the-most-popular-ukrainian-games-that-few-people-know-about/)
- **Dredge** (Black Salt Games, NZ): built in Unity with "Unity's built-in physics". — [Game Developer postmortem interview](https://www.gamedeveloper.com/design/trawling-in-the-deep-how-black-salt-games-made-spooky-fishing-rpg-i-dredge-i-). Four core developers plus two audio contractors (music and sound design), so six in total. About two years of development, and Dredge was "one of a number of prototypes". — [Boiling Steam BitSummit 2023 interview](https://boilingsteam.com/interview-with-the-developers-of-dredge-black-salt-games-at-the-bitsummit-2023/)
- **Fishing Clash** (Ten Square Games, Poland): mobile, Unity-based (TSG hires "Senior Unity Developer" roles citing Fishing Clash). — [gamejobs.co listing](https://gamejobs.co/Senior-Unity-Developer-f-m-d-at-Ten-Square-Games). More than 145 million players. The Live Ops team made more than 1,500 events in 2023. The game was ported to web browsers via WebGL, with a backend developer noting that "mobile platforms differ a lot from WebGL in terms of available resources, textures optimisations". The work is split into separate Live Ops, Content (art) and Feature Stream (tech) teams. — [Ten Square Games blog, Mar 2024](https://tensquaregames.com/2024/03/13/fishing-clash-a-deep-dive-into-the-worlds-leading-fishing-simulator/). In Nov 2026 TSG announced a further fishing title, "Fishing Trip", for slower-paced play. — [TSG news, Nov 2026](https://tensquaregames.com/2026/11/09/ten-square-games-expands-its-fishing-portfolio-with-fishing-trip-a-new-way-to-fish-at-your-own-pace/)
- **Dovetail Games Fishing (predecessor of Fishing Sim World)**: built in Unreal Engine 4. The developer said Epic changed UE4's water rendering at their request so it became see-through and could show surface detail. — [PCGamesN "Making it in Unreal" (sponsored by Epic), 2015](https://www.pcgamesn.com/dovetail-games-fishing/making-it-in-unreal-living-the-bream-with-dovetail-games-fishing)
- **Webfishing**: Godot engine, solo developer "lamedeveloper", released 11 Oct 2024, online co-op. — [TheGamer](https://www.thegamer.com/webfishing-adds-straight-title-for-9999-after-player-complains/). The developer said total development time was only 5 months and that "the launch product was rushed and a bit of a mess". — [Rock Paper Shotgun](https://www.rockpapershotgun.com/some-guy-complained-this-fishing-game-only-caters-to-queer-players-so-the-dev-added-a-straight-title-it-costs-9999)
- **Cat Goes Fishing** (Cat5Games, 2015): third-party estimate of 439k–2.2M Steam copies and $1.1M–$5.3M net revenue (**estimate**, wide range). — [Markan estimate](https://markan.games/games/343780-cat-goes-fishing/)
- **Ultimate Fishing Simulator (1)**: developed by Bit Golem, published by Ultimate Games S.A., released 2018. — [TV Tropes](https://tvtropes.org/pmwiki/pmwiki.php/VideoGame/UltimateFishingSimulator). A secondary source says a remastered version uses "a new Unity Engine that supports HDRP". — [Baidu Baike (low reliability)](https://baike.baidu.com/en/item/Ultimate%20Fishing%20Simulator/3258937). PCGamingWiki's Ultimate Games company page lists UFS2 in a Unity-heavy catalogue. — [PCGamingWiki](https://www.pcgamingwiki.com/wiki/Company:Ultimate_Games) (**UFS2 engine unverified**)
- **Fishing: North Atlantic**: Misc Games is an "independent game studio from Norway" that makes ship-simulator games (Ships At Sea, Fishing: North Atlantic, Fishing: Barents Sea). — [miscgames.com](https://miscgames.com/)
- **Russian Fishing 4**: developed and published by FishSoft LLC. — [Wikipedia](https://en.wikipedia.org/wiki/Russian_Fishing_4); [Steam developer page](https://store.steampowered.com/developer/FishSoft/). I found no public statement of its engine.

### Inferences
- A 2026 small team should use Unity (most fishing-game precedent, many water and rope assets, easy mobile/WebGL ports, as Fishing Clash and Fishing Planet show) or Unreal 5 (built-in Water plugin and buoyancy component, stronger out-of-the-box realism, heavier on mobile). Godot is viable for stylised or low-fidelity games (Webfishing), but a "realistic" saltwater look will need far more custom water work there.
- Live-service fishing giants (Fishing Clash, Fishing Planet, RF4) are content and live-ops machines with dedicated teams. A small team should not compete on content volume. Dredge-style focus on one strong loop is the realistic model.

### Gaps
- No public engine confirmation for RF4, UFS2 or Fishing Strike (Netmarble). No public team sizes or budgets for RF4, Fishing Planet, COTW, UFS2 or FSW.
- No public Fishing Sim World (2018) engine statement was retrieved directly. UE4 is inferred from its UE4-based predecessor.
- No GDC Vault talks specific to fishing-game tech were found in this pass.

## 2. Water rendering, underwater view, line/rope physics, boat buoyancy, fish AI

### Takeaway
Shipped games favour controllable, "fake-but-readable" simulation over raw physics. Dredge used sine waves, painted wave-height masks and heavy damping, and its water did not push the boat. Dovetail used a hidden underwater fish-needs simulation (temperature, feeding) and surfaced it through visible cues. Off-the-shelf solutions now cover most of the hard parts: Crest/KWS/HDRP Water/Unreal Water for oceans, simple probe buoyancy, and Obi Rope (or a custom Verlet line) with runtime length control for the fishing line.

### Cited Findings
- Dredge water: "there was a period of probably at least six months where we'd be tweaking the water every week". The team decided "we didn't want the water physics to move the boat". Steep waves plus fast boats made ramps and launched the boat, so they capped max speed, which also set island spacing. They "ended up just going with simple sine wave shapes", added extra speed damping in big waves, and painted a texture that sets maximum wave height to zero near islands so waves can't beach the boat. They used Unity's built-in physics but had to "wrangle with that system… to create something more controlled". — [Game Developer](https://www.gamedeveloper.com/design/trawling-in-the-deep-how-black-salt-games-made-spooky-fishing-rpg-i-dredge-i-)
- Dovetail fish AI: "We have an AI system that lives under the water… It wants to be 21 degrees, it wants to be fed. No other fishing games do that – they all have a little computer that goes, 'Oh, there's fish here'". Players read the simulation through jumping and feeding fish. — [PCGamesN](https://www.pcgamesn.com/dovetail-games-fishing/making-it-in-unreal-living-the-bream-with-dovetail-games-fishing)
- Real VR Fishing distributes fish "in three levels of depths based on real data, so that players can target specific fish that live in specific" depths. — [Meta blog](https://www.meta.com/blog/free-year-2-edition-update-in-real-vr-fishing-for-the-oculus-quest-platform/)
- COTW: fish battles "are based on tension, which is usually determined by factors such as a fish's…" (size and behaviour). — [Epic Games Store news](https://store.epicgames.com/news/discover-open-world-fishing-in-call-of-the-wild-the-angler-out-now). Community footage describes a system that spawns fish relative to water depth. — [YouTube first look](https://www.youtube.com/watch?v=EBkRsIqR58M) (secondary)
- **Unity HDRP Water System**: adds buoyancy via scripts that query water surface height (`FindWaterSurfaceHeight`), with a Burst/Jobs batch version for many probe points. — [Unity HDRP docs](https://docs.unity3d.com/Packages/com.unity.render-pipelines.high-definition@14.0/manual/WaterSystem-scripting.html). An open-source helper batches height queries for many floating objects. — [GitHub sinanata/Unity-HDRP-Water-Buoyancy-Handler](https://github.com/sinanata/Unity-HDRP-Water-Buoyancy-Handler)
- **Unreal Engine Water**: has a built-in Buoyancy Component to make objects float on water surfaces. — [Epic docs](https://dev.epicgames.com/documentation/unreal-engine/water-buoyancy-component-in-unreal-engine?lang=en-US)
- **Crest Water (Unity, by Wave Harmonic)**: Crest 4 HDRP covers ocean, rivers and lakes. — [Unity Asset Store](https://assetstore.unity.com/packages/tools/particles-effects/crest-water-4-hdrp-ocean-rivers-lakes-164158). Its "Floating Object" component handles buoyancy and drag with two models, "Align Normal" (simple) and "Probes". — [Crest docs](https://docs.crest.waveharmonic.com/Manual/Basics/FloatingObjects.html). Older docs warn "Buoyancy physics for boats is not a core focus of Crest". — [Crest watercraft docs](https://crest.readthedocs.io/en/latest/user/watercraft.html)
- **KWS / KWS2 Dynamic Water System (Unity)**: an asset-store water system used for high-end Unity water, with demos of real-time interaction. — [r/Unity3D KWS2](https://www.reddit.com/r/Unity3D/comments/1ow9cia/realtime_water_bullet_impacts_kws2_dynamic_water/); [YouTube review](https://www.youtube.com/watch?v=8_NSuJBELus)
- **Obi Rope (Unity)**: particle-based rope. The `ObiRopeCursor` component "modify[ies] the length of a rope at runtime", which maps directly onto paying out and retrieving line. — [Obi manual](https://obi.virtualmethodstudio.com/manual/7.1/ropecursor.html). Stability depends on iterations and substeps. — [Obi forum](https://obi.virtualmethodstudio.com/forum/thread-2379.html). Developers also build rope without rigidbodies (custom Verlet-style). — [Grelath devlog](https://www.youtube.com/watch?v=F9GUNp41RLQ); [r/Unity3D fishing line](https://www.reddit.com/r/Unity3D/comments/13rs3fe/just_added_a_brand_new_fishing_line_to_the_rod_in/)

### Inferences
- For a boat/handline game, the line is mostly vertical from boat to seabed (drop fishing), which is far easier than long casts. A short Verlet chain, or Obi Rope with a cursor, plus a hidden "logical" tension model (fish pull vs. drag/hand grip) is enough. Render the visible line from the physics. Drive gameplay from the simple tension model, as all the sims do with a tension meter.
- Copy Dredge on boat physics: probe-based buoyancy on a gentle Gulf swell (the Kuwait Gulf is shallow and usually mild), with the boat anchored or drifting under player control rather than shoved by waves. Fake drift with a simple current vector.
- For fish AI, a Dovetail-style "needs" model (preferred depth/temperature/time of day/structure) feeding spawn probability around the hook, with visible cues (birds, sonar marks), gives depth cheaply. Fish only need full animation near the hook or camera.
- An underwater view is optional. A sonar/fish-finder screen can stand in for underwater visuals, which suits murky Gulf water.

### Gaps
- No public technical write-ups were found on RF4's or COTW's line physics, or on how fish animation is done (procedural spine vs. baked) in these titles.
- No public data on which water asset specific commercial fishing games use (e.g., whether any shipped title uses Crest or KWS).

## 3. Controls and input: PC, gamepad, mobile, haptics, VR, and handline

### Takeaway
Realistic sims use mouse buttons for cast/reel, a separate rod-lift or "pump" input, modifier keys for hook-set and drag, and HUD warnings when drag or line is overloaded. Mobile reduces this to a single hold-to-reel button or a slider that keeps a tension needle centred, rewarding precision with a combo. VR leans on physical gestures. I found no mainstream game with a dedicated handline (no rod) mechanic, which is an open design space.

### Cited Findings
- **RF4 (PC)**: aim the cast with the mouse, hold LMB to build casting force, release to cast, and hold SHIFT for maximum distance. Wind affects flight. Zoom with Z. With telescopic rods the strike is automatic as you lift the rod with LMB. With Bolognese and match rods you strike manually with RMB. Slack line absorbs the strike, so line must not be too loose. — [RF4 official user guide](https://rf4game.com/userguide/)
- RF4 fish fight: hook-set is Ctrl+RMB ("do not spam"). Holding LMB on a telescopic rod raises the rod to pull the fish. For sea fishing you may need to "close the reel and slowly reel in", loosening drag as needed. When the reel's brake icon turns from orange to red, loosen it. Use the lower gear ratio for big fish. Keep "energy" in the green. Don't reel while the fish is spooling you. Trolling mode can't be re-enabled mid-fight. — [RF4 official forum, "The basics of fish fighting"](https://rf4game.com/forum/index.php?/topic/31048-the-basics-of-fish-fighting/)
- RF4 sea jigging (pilker): let the lure sink to the bottom, lift it 1–2 m by sweeping the rod or reeling, then let it free-fall, with fall speed controlled by slowing the reel manually. Players are told to "obtain a fishfinder". — [RF4 user guide](https://rf4game.com/userguide/)
- **Fishing Clash (mobile)**: a HOOK button on bite, then two selectable control schemes. "Button Way": press or hold REEL IN while watching the tension bar, and the fish escapes if tension is too low or too high. "Slider": touch-and-hold and move the slider up and down to keep tension centred, which needs "a steady hand and precision" but no repeated tapping. Keeping tension centred builds a **Combo %** that adds points. In Fishing Clash the bite is instant once the lure lands. — [Fishing Clash Help Center](https://tensquaregames.helpshift.com/hc/en/3-fishing-clash/faq/42-casting-the-line-and-catching-fish/?faq_id=tensquaregames_faq_20200617074221285-7f41380158f4dc9&app_id=tensquaregames_app_20200616054222923-5f85a89e87b8dce&is_preview=false&platform_type=ios&platform_id=tensquaregames_platform_20200615182925778-425ec9912bd1d3c&language=sv&is_sdkx=false&p=web)
- Players of a similar mobile game describe a directional rule: hold reel when the fish faces the boat, release immediately when it turns away. — [r/Castnchill](https://www.reddit.com/r/Castnchill/comments/1ptmtkj/reeling_tips/)
- Fishing Planet community technique for big fish: "reel in, stop reeling in, strike (in the opposite direction as the fish is going), hold it…". This shows the sims reward rod-direction input during the fight. — [Fishing Planet forum](https://forum.fishingplanet.com/topic/19801-help-best-way-to-play-a-big-fish/)
- **Fishing Strike (Netmarble, mobile)**: "dynamic gameplay between the angler and fish, where the angler's unique skills and equipment play an important role", with VR support at launch (2018). — [Digital Chumps](https://digitalchumps.com/2018/02/05/fishing-strike-mobile-fishing-game-supports-vr-coming-mobile-devices-march/). Reviews mention AR/VR features and complaints about pay-to-win. — [Hive review](https://hive.blog/gaming/@ikwal.wal/review-netmarble-fishing-strike-exclaiming-fishing-and-maintaining-sharks-up-whales-with-ar-and-vr-features-8505dd23f03e6); [Facebook summary](https://www.facebook.com/fb-answers/netmarble-fishing-strike-reviews/) (low-quality sources)
- **VR (Real VR Fishing)**: cast by releasing the trigger "while sweeping the controller downward toward the water". "Don't reel in too quickly. A slow, steady motion will make your bait look more" natural, so physical reel speed acts as lure action. — [PICO blog](https://www.picoxr.com/uk/blog/fishing-vr-game). The wiki tutorial covers line tension, bait/lure choice and fish behaviour. — [Real VR Fishing wiki](https://real-vr-fishing.fandom.com/wiki/Getting_Started). Single-controller players reorient by holding the system button. — [Real VR Fishing FB group](https://www.facebook.com/groups/realvrfishing/posts/2629898584156465/)
- **Taxonomy of fishing mini-games** (Game Developer blog): three phases, Approach/Lure, Bite and Catch. Catch mechanics fall into macro-categories: Hidden-Auto, Visible-Auto, Button Mashing and Threshold Fight. In the Threshold Fight "you increase the tension of the fishing line, you release tension, you tire the fish and you try to not break the line". — [Game Developer, "Taxonomy of Fishing Mini-games"](https://www.gamedeveloper.com/game-platforms/taxonomy-of-fishing-mini-games)
- r/gamedev discussion on preferred fishing mechanics ranges from simple "cast, wait for a bob, tap" (Pokémon-style) to skill mini-games. — [r/gamedev thread](https://www.reddit.com/r/gamedev/comments/npzg9f/what_is_the_bestyour_most_preferred_type_of/)
- Dredge's harpoon idea was cut because first-person aiming "wouldn't be easy to use or implement – especially on rough seas", and switching genres mid-game felt wrong. — [Game Developer](https://www.gamedeveloper.com/design/trawling-in-the-deep-how-black-salt-games-made-spooky-fishing-rpg-i-dredge-i-)
- **Handline**: searching for handline (no-rod) game mechanics found no mainstream fishing game built around it. The only hit was an unrelated arcade "Hand Fishing" claw-style app. — [Google Play "Hand Fishing"](https://play.google.com/store/apps/details?id=com.buxu.fishcatcher)

### Inferences
- **Proposed handline control model** (design inference, not from a shipped game). A handline has no reel drag and no rod flex, so the hand is the drag and the arms are the "pump":
  - PC/mouse: hold LMB = grip/haul hand-over-hand (each mouse pull-down = one arm-length of line). Release = let line slip through fingers (the drag substitute). RMB or a sharp mouse flick = strike/set hook. Scroll = free-spool line to drop the sinker to the bottom. A "finger feel" bar replaces the reel-drag bar, and gripping too hard at peak tension risks line cuts or "hand burn" (stamina).
  - Gamepad: alternate RT/LT presses to pull hand-over-hand (a rhythm input), release the triggers to let line run, right stick down flick to strike. Rumble pulses for nibbles vs. a hard take. Adaptive triggers (DualSense), where supported, can resist in proportion to tension.
  - Mobile: vertical swipe-down = haul line, lift finger = let it slip, quick tap/flick on bite = strike. Keep Fishing Clash's "keep the needle centred" tension gauge as the readable abstraction, and offer a one-thumb "hold" alternative as Fishing Clash does (button vs. slider choice).
  - Bite detection is the core skill of real handline fishing: nibbles felt through the line. Use rumble, a subtle line-twitch animation, a camera-free "finger" UI pulse and a distinct audio tick so players learn to tell small bait-stealers from a proper take.
- Offer Dredge-style assist modes (auto-catch, with the skill check only improving the outcome) for accessibility, alongside a "sim" mode with RF4-style penalties.

### Gaps
- No primary-source documentation of gamepad mappings or haptics (DualSense adaptive triggers/rumble) in COTW, FSW or UFS2 was retrieved. I found no public statement on what "feels good" for haptics in fishing games.
- No shipped game with a true handline mechanic was found. Kuwaiti/Gulf traditional handline technique references were out of scope here.
- Bait! (VR) control details not retrieved.

## 4. UI/HUD: tension meters, line-out, sonar, maps, journals, trophies, onboarding and accessibility

### Takeaway
A shared HUD vocabulary has emerged: a line-tension bar (sometimes with a "perfect" centre zone), drag/brake overload icons with colour states, a stamina or "energy" indicator, a casting-force meter, a fish-finder/sonar for sea fishing, a map, and catch/trophy records. Good onboarding mixes a guided first catch (instant bite on mobile), optional assist settings, and social learning in multiplayer.

### Cited Findings
- RF4 HUD elements: casting force indicator, zoom, reel-brake icon going from orange to red when overloaded, fish/angler "energy" indicator to keep in green, and a fishfinder for sea fishing. — [RF4 user guide](https://rf4game.com/userguide/); [RF4 forum fight guide](https://rf4game.com/forum/index.php?/topic/31048-the-basics-of-fish-fighting/)
- RF4 time pacing: one game day lasts one real hour. Daily tasks repeat each game day. The map opens with "M". — [RF4 Beginner Guide (forum)](https://rf4game.com/forum/index.php?/topic/32278-russian-fishing-4-beginner-guide/)
- Fishing Clash: the tension bar is at the top of the screen. Combo % for staying centred, choice of Button or Slider control. The first session starts at a fixed location ("Florida Coast") with gear provided and an instant bite. — [Fishing Clash Help Center](https://tensquaregames.helpshift.com/hc/en/3-fishing-clash/faq/42-casting-the-line-and-catching-fish/?faq_id=tensquaregames_faq_20200617074221285-7f41380158f4dc9&app_id=tensquaregames_app_20200616054222923-5f85a89e87b8dce&is_preview=false&platform_type=ios&platform_id=tensquaregames_platform_20200615182925778-425ec9912bd1d3c&language=sv&is_sdkx=false&p=web)
- Fishing Clash moved from mobile to desktop/web and had to adapt UI/UX for the larger screen and sync progress across platforms. — [TSG blog](https://tensquaregames.com/2024/03/13/fishing-clash-a-deep-dive-into-the-worlds-leading-fishing-simulator/)
- Dredge accessibility: mini-games are optional ("if you do nothing it'll still complete itself") plus "an accessibility setting that removes some penalties from the mini-games". The design pillar was "fishing should not be frustrating", citing Stardew Valley fishing as "too finicky". Dredge replaced a plain inventory list with a spatial (grid) inventory because the list "didn't really contribute to gameplay". — [Game Developer](https://www.gamedeveloper.com/design/trawling-in-the-deep-how-black-salt-games-made-spooky-fishing-rpg-i-dredge-i-)
- Dovetail onboarding: an in-game "Academy" for basics (netting, baiting). Multiplayer turned out to be "the perfect tutorial" because players mentored newcomers. Visual cues (fish jumping and feeding) guide where to cast. — [PCGamesN](https://www.pcgamesn.com/dovetail-games-fishing/making-it-in-unreal-living-the-bream-with-dovetail-games-fishing)
- Webfishing: fishing on water "ripples" gives better odds, a visible-spot cue. The patch also reworked inventory menus and added multiple save slots. — [Rock Paper Shotgun](https://www.rockpapershotgun.com/some-guy-complained-this-fishing-game-only-caters-to-queer-players-so-the-dev-added-a-straight-title-it-costs-9999)

### Inferences
- Minimum HUD for a Kuwait boat/handline vertical slice: (1) hand-tension gauge with safe/danger zones, (2) line-out depth readout in metres or fathoms (critical for bottom fishing, e.g. for hamour), (3) simple echo-sounder/sonar panel showing depth, bottom structure and fish marks (diegetic on the boat's console), (4) GPS-style map with marked spots (Kuwaiti reef/wreck "marks"), (5) catch card with species name in Arabic and English, weight, length and photo, feeding a journal/collection.
- Bilingual RTL UI (Arabic first) is a differentiator. Test tension and sonar readouts for colour-blind safety by using shape/position plus colour, not colour alone like RF4's orange-to-red icon.
- Onboarding: guaranteed first bite (Fishing Clash), an optional assist mode (Dredge), and a short guided "nokhada" (captain) mentor tutorial would mirror the social teaching Dovetail observed.

### Gaps
- No primary sources were retrieved on COTW's or Fishing Planet's journal/trophy/photo-mode UI, or on UI accessibility settings beyond Dredge.

## 5. Audio: ambient sea, reel sounds, bite cues

### Takeaway
Little public, citable material exists on fishing-game audio design. The one concrete data point is that even a tiny team (Dredge) contracted dedicated audio people, which shows how much audio matters to atmosphere.

### Cited Findings
- Dredge contracted David Mason and Michaela Cornelius for all music and sound design, outside the four-person core team. — [Boiling Steam interview](https://boilingsteam.com/interview-with-the-developers-of-dredge-black-salt-games-at-the-bitsummit-2023/)
- Dredge's team refused multiplayer foghorn-style features because they "would ruin the atmosphere of the game". — [Black Salt Games launch interview](https://www.blacksaltgames.com/dredge-launch-interview-with-development-team/)

### Inferences
- For a handline game, audio is a primary feedback channel. Distinct layered cues: line "tick" or twang for nibbles, a deeper thump for a strike, line hiss when slipping through fingers, creak or strain as tension nears breaking, splash on surfacing. Add ambient Gulf layers (engine idle of a Kuwaiti boat, gulls, distant adhan at dawn/dusk, radio chatter in Kuwaiti dialect) for place identity.
- Budget a contract sound designer early, following Dredge.

### Gaps
- No GDC talks, dev blogs or interviews on fishing-game audio (reel/line SFX, bite cues) were found in this pass.

## 6. Multiplayer and netcode approaches; server costs

### Takeaway
Fishing multiplayer is mostly social co-presence (small lobbies, chat, seeing others' catches) plus asynchronous competition (tournaments, leaderboards, live-ops events). Live-service mobile titles run server-authoritative economies with cross-platform sync. No public server-cost figures were found.

### Cited Findings
- Dovetail Games Fishing multiplayer launched in Early Access supporting 5 anglers per lake, targeting 10, with chat and visibility of friends' catches. Tournaments were requested next. — [PCGamesN](https://www.pcgamesn.com/dovetail-games-fishing/making-it-in-unreal-living-the-bream-with-dovetail-games-fishing)
- Fishing Clash: competitive layer of duels, clans and more than 1,500 live-ops events in 2023, MLF-branded daily events, cross-platform (mobile and WebGL) synchronisation handled by backend developers. — [TSG blog](https://tensquaregames.com/2024/03/13/fishing-clash-a-deep-dive-into-the-worlds-leading-fishing-simulator/)
- Webfishing: online co-op social lobbies, later 18+ lobbies with an opt-in popup. — [TheGamer](https://www.thegamer.com/webfishing-adds-straight-title-for-9999-after-player-complains/); [Rock Paper Shotgun](https://www.rockpapershotgun.com/some-guy-complained-this-fishing-game-only-caters-to-queer-players-so-the-dev-added-a-straight-title-it-costs-9999)
- COTW: "Ride the open waters on your own or with friends". — [cotwtheangler.com](https://cotwtheangler.com/)
- Dredge deliberately stayed single-player for atmosphere. — [Black Salt Games launch interview](https://www.blacksaltgames.com/dredge-launch-interview-with-development-team/)

### Inferences
- For a small team: ship single-player first, then add peer-hosted co-op (2–4 players on one boat) using engine-standard relay/P2P (e.g., Steam networking, Unity Netcode for GameObjects with a relay, Unreal's built-in replication). Fishing is low-bandwidth: replicate the boat transform, line endpoints and fish-fight state at a low tick rate, and resolve catches on the host.
- Async competition (daily biggest-catch leaderboards per Kuwaiti spot, seasonal events tied to real seasons such as zubaidi or hamour season) gives social value with minimal server cost compared with live dedicated servers.

### Gaps
- No public netcode architecture details (dedicated vs. P2P) for RF4, Fishing Planet, COTW or Webfishing. Webfishing's use of Steam P2P is widely assumed but not confirmed here.
- No public server-cost figures for any fishing game.

## 7. Scope advice for a small team: what to build first (vertical slice)

### Takeaway
Indie successes show a pattern: prototype several ideas, lock one tight core loop early, choose a production-friendly art style, scope every feature by time cost, make fishing non-frustrating, and release a public demo. A realistic Kuwait handline game should start with one boat, one fishing spot, 4–6 species, the handline fight and sonar, not an open world.

### Cited Findings
- Dredge: core loop from the first prototype was "Go Out > Get Fish > Sell > Upgrade > Go Out > Get Caught At Night". In the original prototype, players "simply held a button down" to reel. Mini-games came later. Fuel management was prototyped and cut as "tedious busywork", replaced with time as the resource. — [Game Developer](https://www.gamedeveloper.com/design/trawling-in-the-deep-how-black-salt-games-made-spooky-fishing-rpg-i-dredge-i-)
- Dredge scope: no crunch. Every feature was scoped by time ("How long is this going to take? And is this feature actually worth the time investment"). The painterly art style was chosen partly because it was "production friendly", and "fully 3D characters" would have cost far more. — [Game Developer](https://www.gamedeveloper.com/design/trawling-in-the-deep-how-black-salt-games-made-spooky-fishing-rpg-i-dredge-i-)
- Dredge: "our PC demo was actually a huge factor in growing the game's fanbase and raising our profile". — [Black Salt Games launch interview](https://www.blacksaltgames.com/dredge-launch-interview-with-development-team/). About two years of development with 4 core developers plus 2 audio contractors. Dredge was one of several prototypes. — [Boiling Steam](https://boilingsteam.com/interview-with-the-developers-of-dredge-black-salt-games-at-the-bitsummit-2023/)
- Webfishing: about 5 months of solo development in Godot. The developer later called the launch "rushed and a bit of a mess" and shipped a large "housecleaning" patch. — [Rock Paper Shotgun](https://www.rockpapershotgun.com/some-guy-complained-this-fishing-game-only-caters-to-queer-players-so-the-dev-added-a-straight-title-it-costs-9999)
- Dovetail grew its game through phased Early Access (multiplayer arrived in the sixth phase) and modelled a real licensed venue from thousands of reference photos. — [PCGamesN](https://www.pcgamesn.com/dovetail-games-fishing/making-it-in-unreal-living-the-bream-with-dovetail-games-fishing)
- Cat Goes Fishing (2015, small studio Cat5Games): commercially significant per third-party **estimates** (439k–2.2M copies). — [Markan](https://markan.games/games/343780-cat-goes-fishing/); [Fandom](https://cat-goes-fishing.fandom.com/wiki/Cat_Goes_Fishing)

### Inferences
- **Suggested vertical slice (about 3–6 months for 2–4 people; this is an estimate):**
  1. One Kuwaiti boat (e.g., a small fibreglass "tarrad" or "lansh"-style boat) on a gentle Gulf swell with probe buoyancy, anchoring and drift.
  2. Handline fight system: drop to bottom, nibble vs. take detection, strike, hand-over-hand haul, line-slip as drag, line break/cut, assist mode.
  3. Diegetic echo-sounder plus one reef/wreck mark, 4–6 Gulf species with distinct fight profiles (e.g., hamour pulls hard to structure; sheri and zubaidi lighter), and a simple needs-based spawn (depth, time of day, tide).
  4. Catch card and journal (Arabic/English) and one dawn/dusk lighting cycle.
  5. Audio pass for line, bite and ambience.
  Then: sell/upgrade loop, more spots on a Kuwait map, then co-op.
- Pick a production-friendly realistic-lite art direction (stylised-realistic water and boats, low-detail characters, first-person hands only). This avoids the costliest assets, as Dredge's advice suggests.
- Release a demo (Steam Next Fest) early. Dredge credits its demo heavily.

### Gaps
- No public postmortem from Misc Games (Fishing: North Atlantic) or Cat5Games covering team size, timeline or tech was retrieved.
- No public budgets for any indie fishing game were found. All revenue figures found are third-party estimates.
