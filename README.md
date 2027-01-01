# MalPop Italian — it.malpop.com (v2.1 · 16,000 items)

Real Italian one pop at a time — a mobile-first, zero-build static web app for **10 learner UI languages**
(`en · ko · ja · zh · es · vi · th · fr · de · pt`).

## Tabs (12)

| # | Tab | Items | Notes |
|---|-----|-------|-------|
| 1 | 🔤 Sounds — pronunciation · stress · double consonants | 45 | 5 groups × 9 · 1.0x / 0.8x / 🔁 3x TTS |
| 2 | 📚 Vocab | **6,600** | 36 categories = 10 × 50 + 10 × 450 + 10 × 100 (cook · pets · weather · drive · music · sport · garden · science · beauty · school) + 6 × 100 (🌍 world · 🤝 business & deals · 🏠 home & housing · 🏖️ beach & swimming · 🛵 delivery & takeaway · 📱 social media & SNS) · 130 SAMPLE / 6,470 PRO · 10-language meanings · lazy chunks `data-vocab-2.js … data-vocab-14.js` (13 × 500, loaded on first Vocab open / global search) |
| 3 | 🌡️ Vibe + 💘 Rizz + Vibe Lab Quiz | 100 + 200 | Vibe: 10 categories × 10 trios (300 lines) · Love & Rizz: 5 groups × 40 (Cute · Smooth · Classy · Crush · Couple) |
| 4 | 🧩 Core Patterns | **5,200** | Beginner 1,000 · Travel/Daily 1,000 · Polite/Business 1,000 · 10,400 examples · base 300 + lazy `data-patterns-ext.js` (+2,700) + `data-patterns-ext2.js` (+2,200 · 11 new levels × 200: 🏦 money & banking · 🏠 home & housing · 🩺 clinic · 🏖️ beach · 📦 delivery · 🐶 pets · 📱 social media · 🏋️ sport · 🌤️ weather · 📚 study · ⚖️ papers) · 140 SAMPLE / 5,060 PRO |
| 5 | 🧳 Travel Survival | **2,500** | 23 situations: 11 original (airport 120 · immigration 110 · hotel 130 · restaurant 130 · taxi 100 · café 110 · shopping 130 · hospital 120 · emergency 100 · transport 120 · phone 130) + 10 × 100 (bank · tour · car · lost · rent · night · post · tickets · salon · gym, lazy `data-survival-2.js`) + 2 × 100 (🏖️ beach · 🛵 delivery, lazy `data-survival-3.js`, 10 SAMPLE / 190 PRO) + 🚨 `tel:` bar 112 · 113 · 118 · 9:16 emergency wallpaper · Klook card |
| 6 | 🌍 Standard Italian vs Rome · Milan · Naples · Sicily | 400 | 4 regions × 100 |
| 7 | 📚 Textbook vs Real | 300 | 60 existing + 240 (8 situations × 30 things) |
| 8 | 💼 Business Italian | **140** | lazy `data-business-140.js` · 5 categories × 28 (email · meeting · schedule · negotiation · titles) · 20 SAMPLE / 120 PRO |
| 9 | 😂 Humor & Hidden Meaning | **100** | lazy `data-humor-100.js` · 5 categories × 20 (soft no · understatement · irony · banter · idioms) |
| 10 | 🔄 Literal → Natural | **100** | lazy `data-literal-100.js` · 5 categories × 20 (grammar · word order · word choice · idioms · politeness) |
| 11 | 🔗 Glue Words | **315** | lazy `data-connectors-100.js` · 5 categories × 63 (connectors · adverbs · fillers · tu↔Lei pairs · linking phrases) · easy meaning in 10 languages |
| 12 | 🎮 Survival Quiz | 5 levels × 8 Q | vocabulary → café & shopping → travel & hotel → regional Italian → textbook vs real |

Plus: 🔥 Daily 3-Min Quest + flame calendar · 🔁 Review Notebook (SRS 1·3·7·14 days) · 🎧 Hands-free listening ·
🔍 Global instant search (**16,000** items = 45 + 6,600 + 100 + 200 + 5,200 + 2,500 + 400 + 300 + 140 + 100 + 100 + 315) ·
🎙️ Pro mic voice search · cream `#FBF5EA` light-only theme · `← MalPop` hub link · notranslate.

## Files

- `index.html`, `styles.css`, `app.js` — UI + logic (vanilla JS, no CDN, Web Speech API only; `?v=20` cache tails)
- Base (script-tagged): `data-pron.js` (45) · `data-vocab.js` (500 base + meta for 6,600 · 36 categories) · `data-vibe.js` (100) · `data-rizz.js` (200) · `data-patterns.js` (300 base + meta for 5,200) · `data-survival.js` (1,300) · `data-regional.js` (400) · `data-textbook.js` (300)
- Lazy (injected on first need): `data-vocab-2.js … data-vocab-14.js` (6,100 · chunks 13–14 = 16k world · business & deals · home & housing · beach & swimming · delivery & takeaway · social media & SNS) · `data-patterns-ext.js` (2,700) · `data-patterns-ext2.js` (2,200) · `data-survival-2.js` (1,000) · `data-survival-3.js` (200 · beach · delivery) · `data-business-140.js` (140) · `data-humor-100.js` (100) · `data-literal-100.js` (100) · `data-connectors-100.js` (315)
- ☁️ **Backblaze B2 PRO MP3 — 14,570 clips** (`italian/audio/b2/<id>.mp3` · it-IT-ElsaNeural · edge-tts · 24 kHz mono 48 kbps · loudnorm −16 LUFS · 20/60 ms trim · no ID3) = wave 1 500 + wave 2 1,000 + Rizz 70 + wave 3 1,000 + wave 4 1,000 + wave 5 1,000 + wave 6 1,000 + wave 7 1,000 + wave 8 1,000 + wave 9 1,000 + wave 10 1,000 + wave 11 1,000 + wave 12 1,000 + wave 13 1,000 + wave 14 1,000 (Patterns theme finale 175 → **Patterns PRO 100%** · Literal PRO 49 → **Literal PRO 100%** · Connectors PRO 593 → **Connectors PRO 100%** · Regional PRO 183) + wave 15 1,000 (Regional PRO 357 → **Regional PRO 100%** · Textbook PRO 509 → **Textbook PRO 100%** · Vocab PRO 134 = first 72 items voc-greet-06 … voc-time-33-ex · 다음 커서 voc-time-34 「mille」 · no data fix) · `B2_AUDIO_MAP` 14,570 keys + `audio/b2_map.json` mirror · playback order: local `audio/sample` (369) → B2 stream → smart it-IT TTS · total spoken clips **14,939** (369 local + 14,570 B2 · **0 MP3 in the repo for B2 clips**) · QA `qa/verify_b2pro14939.py` (B2 requests intercepted + aborted · 0 Class B) · 🔧 교과서 vs 현실 🐢 0.8x → 현실(it.real) 문장 수리 · 🔄 literal 탭 en 「Literal→Natural」 통일
- `audio/sample/` — **369 native Italian MP3** (Kore · 24 kHz mono 48 kbps · loudnorm −16 LUFS · 20/60 ms trim · no ID3). **169 v2.1** first-exposure SAMPLE cards: Sounds 17 · Vocab 20 SAMPLE categories × (word + example) 40 · Survival 19 SAMPLE situations × 2 = 38 · Patterns 3 levels × 4 × 2 = 24 · Vibe 6 · Rizz 6 · Regional 4 regions × (standard + local) 8 · Textbook 4 · Glue 30 (5 categories × 3 SAMPLE words × word + example) (173 rows → 169 unique keys) **+ 200 core-200 (2026-12-30)**: Survival +100 (all 76 remaining SAMPLE phrases → every SAMPLE card in all 21 situations now has MP3 incl. beach · delivery + front PRO sv-airport-07…30 = 24) · Patterns +100 (beginner #5–#21 · travel #5–#21 · polite #5–#20 = 50 patterns × 2 examples) → Survival 138 · Patterns 124 · other 107 (**373 rows → 369 unique keys**). `app.js` `SAMPLE_AUDIO_MAP` + `sampleAudioFile` / `sampleAudioPlay` / `stopSampleAudio` → **MP3-first** (`playbackRate` 1.0x / 0.8x / 0.75x, 🔁 3x 1.0→0.8→1.0) → Web Speech smart-voice fallback for unmapped/failed text. QA hooks: `window.MalPopIT.sampleAudioMap / sampleAudioFile / sampleAudioPlay / stopSampleAudio / sampleAudioState`
- `assets/` — 3D Italian-flag Malpopi (WebP 256/512/mascot), favicons, PWA icons, `og-card.png` (1200×630, v2.1 · 16,000)
- `privacy.html` (10 UI languages) · `manifest.json` · `capacitor.config.json` · `CNAME` (`it.malpop.com`) · `robots.txt` · `sitemap.xml`
- `qa/verify_16000.py` — Playwright QA (local + live; 1280×900 + 390×844 · 16,000 · 6,600 vocab (36 categories) · 5,200 patterns (14 levels) · 2,500 survival (23 situations) · smart voice · Pro lock · 369 sample MP3)
- `qa/verify_core200.py` — +200 core MP3 QA (local + live, 31 checks: 369 MP3 HTTP 200 · map 369 keys · legacy 169 intact · Survival sv-airport-03 1.0x/0.8x/🔁 3x + beach svy-beach-001 + PRO sv-airport-07 guest lock · Patterns pt-b-05 ex1/ex2 · pt-t-05 · pt-p-20 · PRO pt-b-11 lock→unlock · 16,000 preserved · 1280 + 390/360/320 overflow 0 · console 0)
- `qa/verify_sample_mp3.py` — free-sample MP3 QA (local + live, 31 checks: 169 MP3 HTTP 200 · map 173 keys · 1.0x/0.8x/0.75x · 🔁 3x · UI Sounds/Vocab/Survival/Patterns/Vibe/Rizz/Regional/Textbook/Glue · unmapped fallback · 16,000 preserved · overflow 0 · composite proof screenshot) · `qa/sample_mp3_manifest.json`
- `qa/verify_b2pro2570.py` — ☁️ B2 PRO MP3 QA (wave 3 · 2,570 B2 keys · B2 requests intercepted + aborted in the browser · 0 Class B · local-first · guest Pro lock · wave-3 Survival/Patterns playback · desktop 1280 + mobile 390/360 overflow 0 · 24 checks)
- `qa/verify_b2pro3570.py` — ☁️ B2 PRO MP3 QA (wave 4 · 3,570 B2 keys · B2 requests intercepted + aborted in the browser · 0 Class B · local-first · guest lock · wave-4 Survival/Patterns playback · 교과서 vs 현실 🐢 0.8x → real 검증 · literal 탭 en 라벨 · desktop + mobile overflow 0 · 30 checks)
- `qa/verify_b2pro4570.py` — ☁️ B2 PRO MP3 QA (wave 5 · 4,570 B2 keys · B2 requests intercepted + aborted in the browser · 0 Class B · local-first · guest lock · wave-5 Survival/Patterns playback · 교과서 vs 현실 🐢 0.8x → real 검증 · literal 탭 en 라벨 · desktop + mobile overflow 0 · 30 checks)
- `qa/verify_b2pro5570.py` — ☁️ B2 PRO MP3 QA (wave 6 · 5,570 B2 keys · B2 requests intercepted + aborted in the browser · 0 Class B · local-first · guest lock · wave-6 Survival/Patterns playback · 교과서 vs 현실 🐢 0.8x → real 검증 · literal 탭 en 라벨 · desktop + mobile overflow 0 · 33 checks)
- `qa/verify_b2pro6570.py` — ☁️ B2 PRO MP3 QA (wave 7 · 6,570 B2 keys · B2 requests intercepted + aborted in the browser · 0 Class B · local-first · guest lock · wave-7 Patterns playback · 교과서 vs 현실 🐢 0.8x → real 검증 · literal 탭 en 라벨 · desktop + mobile overflow 0 · 35 checks)
- `qa/verify_b2pro7570.py` — ☁️ B2 PRO MP3 QA (wave 8 · 7,570 B2 keys · B2 requests intercepted + aborted in the browser · 0 Class B · local-first · guest lock · wave-8 Patterns playback + data-fix pt-p-720 verified · 교과서 vs 현실 🐢 0.8x → real 검증 · literal 탭 en 라벨 · desktop + mobile overflow 0 · 38 checks)
- `qa/verify_b2pro8570.py` — ☁️ B2 PRO MP3 QA (wave 9 · 8,570 B2 keys · B2 requests intercepted + aborted in the browser · 0 Class B · local-first · guest lock · wave-9 Patterns / Survival svy-delivery-100 / Rizz / Vibe / Business / Humor / Literal playback + data-fix sv-phone-048 verified · 교과서 vs 현실 🐢 0.8x → real 검증 · literal 탭 en 라벨 · desktop + mobile overflow 0 · 37 checks)
- `qa/verify_b2pro9570.py` — ☁️ B2 PRO MP3 QA (wave 10 · 9,570 B2 keys · B2 requests intercepted + aborted in the browser · 0 Class B · local-first · guest lock · wave-10 theme Patterns pt2-bn-011 / pt2-ho-011 / pt2-cl-011 / pt2-be-011 / pt2-dl-011 / pt2-pa-011 / pt2-sm-011 / pt2-sp-011 / pt2-na-011 / pt2-ed-011 / pt2-lg-011 playback + data-fix pt2-bn-037 「Il bancomat non funziona più.」 verified · 교과서 vs 현실 🐢 0.8x → real 검증 · literal 탭 en 라벨 · desktop + mobile overflow 0 · 37 checks)
- `qa/verify_b2pro10570.py` — ☁️ B2 PRO MP3 QA (wave 11 · 10,570 B2 keys · B2 requests intercepted + aborted in the browser · 0 Class B · local-first · guest lock · wave-11 theme Patterns pt2-bn-057 / pt2-ho-057 / pt2-cl-057 / pt2-be-057 / pt2-dl-057 / pt2-pa-056 / pt2-sm-056 / pt2-sp-056 / pt2-na-056 / pt2-ed-056 / pt2-lg-056 playback + wave-10 pt2-bn-011 / pt2-bn-037 regression · Hermes MORE tab regression (More ▾ · 7 extra tabs) · 교과서 vs 현실 🐢 0.8x → real 검증 · literal 탭 en 라벨 · desktop + mobile overflow 0 · 51 checks)
- `qa/verify_b2pro11570.py` — ☁️ B2 PRO MP3 QA (wave 12 · 11,570 B2 keys · B2 requests intercepted + aborted in the browser · 0 Class B · local-first · guest lock · wave-12 theme Patterns pt2-bn-103 / pt2-ho-103 / pt2-cl-104 / pt2-be-104 / pt2-dl-103 / pt2-pa-101 / pt2-sm-101 / pt2-sp-101 / pt2-na-101 / pt2-ed-102 / pt2-lg-102 playback + wave-11 pt2-bn-057 / pt2-bn-102 regression · Hermes MORE tab regression (More ▾ · 7 extra tabs) · 교과서 vs 현실 🐢 0.8x → real 검증 · literal 탭 en 라벨 · desktop + mobile overflow 0 · 57 checks)
- `qa/verify_b2pro14939.py` — ☁️ B2 PRO MP3 QA (wave 15 · 14,570 B2 keys · B2 requests intercepted + aborted in the browser · 0 Class B · local-first · guest lock · wave-15 Regional rg-rome-45-other / rg-sicily-100-other + Textbook tb-13-textbook / tb-300-real + Vocab voc-greet-06 word+ex / voc-time-33 + wave-14 pt2-bn-195 regression · Hermes MORE tab regression (More ▾ · 7 extra tabs) · 교과서 vs 현실 🐢 0.8x → real 검증 · literal 탭 en 라벨 · desktop + mobile overflow 0)
- `qa/verify_b2pro13939.py` — ☁️ B2 PRO MP3 QA (wave 14 · 13,570 B2 keys · B2 requests intercepted + aborted in the browser · 0 Class B · local-first · guest lock · wave-14 Patterns theme finale pt2-bn-195 / pt2-lg-200 + 5 singles + Literal lt-038 / lt-100 + Connectors gw-004 / gw-064 / gw-315 + Regional rg-rome-07-other / rg-rome-45-us playback + wave-13 pt2-bn-149 regression · Hermes MORE tab regression (More ▾ · 7 extra tabs) · 교과서 vs 현실 🐢 0.8x → real 검증 · literal 탭 en 라벨 · desktop + mobile overflow 0 · 86 checks)
- `qa/verify_b2pro12939.py` — ☁️ B2 PRO MP3 QA (wave 13 · 12,570 B2 keys · B2 requests intercepted + aborted in the browser · 0 Class B · local-first · guest lock · wave-13 theme Patterns pt2-bn-149 / pt2-ho-149 / pt2-cl-150 / pt2-be-150 / pt2-dl-149 / pt2-pa-146 / pt2-sm-146 / pt2-sp-146 / pt2-na-146 / pt2-ed-147 / pt2-lg-147 playback + wave-12 pt2-bn-103 / pt2-bn-148 regression · Hermes MORE tab regression (More ▾ · 7 extra tabs) · 교과서 vs 현실 🐢 0.8x → real 검증 · literal 탭 en 라벨 · desktop + mobile overflow 0 · 57 checks)
- `qa/verify_smart_voice.py` — smart voice picker QA (local + live, 20/22 checks; clicks a visible `[data-speak]` without an MP3 so the Web-Speech picker is exercised on the fallback path)
- `qa/verify_v2.py` — legacy QA from the previous content release (kept for history)

## Local run & QA

```bash
python3 -m http.server 8790                      # http://127.0.0.1:8790/
python3 qa/verify_16000.py --target local        # → qa/out/report_16000_local.txt
python3 qa/verify_16000.py --target live         # same against https://it.malpop.com/ + evidence screenshot
                                                 # → downloads/malpop-it-16k-live-2026-12-30.png
python3 qa/verify_sample_mp3.py                  # sample MP3 QA (local · 31 checks · qa/out/report_sample_mp3.txt)
python3 qa/verify_core200.py                     # +200 core MP3 QA (local · 31 checks · qa/out/report_core200.txt)
python3 qa/verify_core200.py --live              # same against https://it.malpop.com/ + live report
python3 qa/verify_sample_mp3.py --live           # same against https://it.malpop.com/ + composite evidence screenshot
                                                 # → downloads/it-sample-mp3-live-2026-12-30.png
python3 qa/verify_smart_voice.py [--live]        # smart voice picker regression (20 local / 22 live)
```

## 16,000 = 45 + 6,600 + 100 + 200 + 5,200 + 2,500 + 400 + 300 + 140 + 100 + 100 + 315

Deploy target: GitHub Pages (`main` push) + custom domain `it.malpop.com` (CNAME).
